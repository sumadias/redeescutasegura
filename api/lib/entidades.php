<?php
/* Entidades e regras de acesso — aplicadas NO SERVIDOR, no código, com teste.
 *
 *   publico        qualquer pessoa lê; só gestão (manager/admin) escreve
 *   dono           só a própria conta lê e escreve (dados do Meu Espaço)
 *   dono_ou_equipe a dona vê o que é dela; a equipe (profissional/gestão) vê tudo
 *
 * Dados de entidades não públicas ficam CRIPTOGRAFADOS no banco (AES-256-GCM).
 * Endereço e coordenadas de abrigo NUNCA são gravados nem devolvidos.
 */
declare(strict_types=1);

const POLITICAS = [
    'Servico'        => ['acesso' => 'publico'],
    'Profissional'   => ['acesso' => 'publico'],
    'DiarioEmocao'   => ['acesso' => 'dono'],
    'PlanoSeguranca' => ['acesso' => 'dono'],
    'CartaPessoal'   => ['acesso' => 'dono'],
    'ItemSalvo'      => ['acesso' => 'dono'],
    'ChatSessao'     => ['acesso' => 'dono_ou_equipe', 'protegidos' => ['profissional_id', 'profissional_nome', 'profissional_especialidade']],
    'Consulta'       => ['acesso' => 'dono_ou_equipe', 'protegidos' => ['profissional_id', 'lembrete_enviado']],
    'ChatMensagem'   => ['acesso' => 'mensagem'],
];

const TIPOS_SIGILOSOS = ['casa_acolhimento'];

function politica(string $ent): array {
    if (!isset(POLITICAS[$ent])) erro(404, 'Entidade desconhecida.');
    return POLITICAS[$ent];
}

function cifra(string $ent): bool { return politica($ent)['acesso'] !== 'publico'; }

/* Remove o que nunca pode sair do servidor. */
function sanear(string $ent, array $d): array {
    if ($ent === 'Servico' && in_array($d['type'] ?? '', TIPOS_SIGILOSOS, true)) {
        $d['address'] = '';
        unset($d['latitude'], $d['longitude']);
    }
    return $d;
}

function linhaParaRegistro(array $r): ?array {
    $json = $r['cifrado'] ? decifrar($r['dados']) : $r['dados'];
    if ($json === null) return null;
    $d = json_decode($json, true) ?: [];
    $d = sanear($r['entidade'], $d);
    $d['id'] = $r['id'];
    $d['created_date'] = $r['criado_em'];
    $d['updated_date'] = $r['atualizado_em'];
    if ($r['dono_id'] !== null) $d['created_by_id'] = $r['dono_id'];
    return $d;
}

function buscarLinha(string $ent, string $id): ?array {
    $st = db()->prepare("SELECT * FROM registros WHERE entidade = ? AND id = ?");
    $st->execute([$ent, $id]);
    return $st->fetch() ?: null;
}

/* Linhas que esta pessoa pode ver. */
function linhasVisiveis(string $ent, ?array $u, array $filtro): array {
    $p = politica($ent)['acesso'];
    $pdo = db();
    if ($p === 'publico' || ($p === 'dono_ou_equipe' && ehEquipe($u))) {
        $st = $pdo->prepare("SELECT * FROM registros WHERE entidade = ?");
        $st->execute([$ent]);
        return $st->fetchAll();
    }
    if (!$u) erro(401, 'Faça login para continuar.');
    if ($p === 'mensagem') {
        $sessaoId = (string)($filtro['sessao_id'] ?? '');
        if ($sessaoId === '') erro(400, 'Informe a conversa.');
        exigirAcessoConversa($u, $sessaoId);
        $st = $pdo->prepare("SELECT * FROM registros WHERE entidade = 'ChatMensagem'");
        $st->execute();
        return $st->fetchAll(); /* o filtro por sessao_id é aplicado depois de decifrar */
    }
    $st = $pdo->prepare("SELECT * FROM registros WHERE entidade = ? AND dono_id = ?");
    $st->execute([$ent, $u['id']]);
    return $st->fetchAll();
}

function exigirAcessoConversa(array $u, string $sessaoId): array {
    $l = buscarLinha('ChatSessao', $sessaoId);
    if (!$l) erro(404, 'Conversa não encontrada.');
    if (!ehEquipe($u) && $l['dono_id'] !== $u['id']) erro(403, 'Sem acesso a esta conversa.');
    return $l;
}

function igual($a, $b): bool {
    if (is_array($b)) {
        if (isset($b['$in']) && is_array($b['$in'])) { foreach ($b['$in'] as $x) if (igual($a, $x)) return true; return false; }
        return $a == $b;
    }
    if (is_bool($b) || is_bool($a)) return (bool)$a === (bool)$b;
    return (string)$a === (string)$b;
}

function aplicarFiltro(array $regs, array $filtro): array {
    return array_values(array_filter($regs, function ($r) use ($filtro) {
        foreach ($filtro as $k => $v) if (!igual($r[$k] ?? null, $v)) return false;
        return true;
    }));
}

function ordenar(array $regs, ?string $sort): array {
    if (!$sort) return $regs;
    $desc = str_starts_with($sort, '-');
    $campo = ltrim($sort, '-+');
    usort($regs, function ($a, $b) use ($campo, $desc) {
        $x = $a[$campo] ?? null; $y = $b[$campo] ?? null;
        $c = (is_numeric($x) && is_numeric($y)) ? ($x <=> $y) : strcmp((string)$x, (string)$y);
        return $desc ? -$c : $c;
    });
    return $regs;
}

/* posição na fila calculada aqui: a usuária não precisa (nem pode) ler a fila inteira */
function completarSessoes(array $regs): array {
    $st = db()->query("SELECT dados, cifrado, criado_em FROM registros WHERE entidade = 'ChatSessao'");
    $aguardando = [];
    foreach ($st->fetchAll() as $l) {
        $d = json_decode(($l['cifrado'] ? decifrar($l['dados']) : $l['dados']) ?? '', true) ?: [];
        if (($d['status'] ?? '') === 'aguardando') $aguardando[] = $l['criado_em'];
    }
    foreach ($regs as &$r) {
        if (($r['status'] ?? '') === 'aguardando') {
            $r['posicao_fila'] = 1 + count(array_filter($aguardando, fn($c) => $c < $r['created_date']));
        }
    }
    return $regs;
}

function gravar(string $ent, ?string $id, ?string $dono, array $dados, ?string $criado = null): array {
    $dados = sanear($ent, $dados);
    foreach (['id', 'created_date', 'updated_date', 'created_by_id', 'created_by', 'posicao_fila'] as $k) unset($dados[$k]);
    $json = json_encode($dados, JSON_UNESCAPED_UNICODE);
    if (strlen($json) > 250000) erro(413, 'Conteúdo grande demais.');
    $cif = cifra($ent);
    $valor = $cif ? cifrar($json) : $json;
    $pdo = db();
    if ($id === null) {
        $id = novoId();
        $pdo->prepare("INSERT INTO registros (id, entidade, dono_id, dados, cifrado, criado_em, atualizado_em) VALUES (?, ?, ?, ?, ?, ?, ?)")
            ->execute([$id, $ent, $dono, $valor, $cif ? 1 : 0, $criado ?? agora(), agora()]);
    } else {
        $pdo->prepare("UPDATE registros SET dados = ?, cifrado = ?, atualizado_em = ? WHERE id = ? AND entidade = ?")
            ->execute([$valor, $cif ? 1 : 0, agora(), $id, $ent]);
    }
    return linhaParaRegistro(buscarLinha($ent, $id));
}

function rotaEntidades(string $ent, ?string $id, string $metodo): void {
    $pol = politica($ent);
    $acesso = $pol['acesso'];
    $u = usuarioAtual();

    if ($metodo === 'GET') {
        $filtro = [];
        if (!empty($_GET['q'])) {
            $filtro = json_decode((string)$_GET['q'], true);
            if (!is_array($filtro)) erro(400, 'Filtro inválido.');
        }
        if ($id !== null) $filtro['id'] = $id;
        $regs = [];
        foreach (linhasVisiveis($ent, $u, $filtro) as $l) {
            $r = linhaParaRegistro($l);
            if ($r) $regs[] = $r;
        }
        $regs = ordenar(aplicarFiltro($regs, $filtro), $_GET['sort'] ?? null);
        if ($ent === 'ChatSessao') $regs = completarSessoes($regs);
        $skip = max(0, (int)($_GET['skip'] ?? 0));
        $limit = (int)($_GET['limit'] ?? 0);
        $regs = array_slice($regs, $skip, $limit > 0 ? min($limit, 1000) : null);
        if ($id !== null) { if (!$regs) erro(404, 'Registro não encontrado.'); responder(200, $regs[0]); }
        responder(200, $regs);
    }

    $u = exigirLogin();

    if ($metodo === 'POST' && $id === null) {
        $d = corpo();
        if ($acesso === 'publico' && !ehGestao($u)) erro(403, 'Sem permissão.');
        if ($acesso === 'mensagem') {
            exigirAcessoConversa($u, (string)($d['sessao_id'] ?? ''));
            if (!ehEquipe($u)) $d['remetente'] = 'usuaria';
        }
        if (!ehEquipe($u) && !empty($pol['protegidos'])) foreach ($pol['protegidos'] as $k) unset($d[$k]);
        if ($ent === 'ChatSessao' && !ehEquipe($u)) $d['status'] = 'aguardando';
        $dono = $acesso === 'publico' ? null : $u['id'];
        $reg = gravar($ent, null, $dono, $d);
        if ($ent === 'ChatSessao') $reg = completarSessoes([$reg])[0];
        responder(201, $reg);
    }

    if ($id === null) erro(405, 'Método não permitido.');
    $linha = buscarLinha($ent, $id);
    if (!$linha) erro(404, 'Registro não encontrado.');

    /* quem pode alterar/apagar este registro */
    $podeEscrever = match ($acesso) {
        'publico' => ehGestao($u),
        'dono' => $linha['dono_id'] === $u['id'],
        'dono_ou_equipe' => ehEquipe($u) || $linha['dono_id'] === $u['id'],
        'mensagem' => ehEquipe($u) || $linha['dono_id'] === $u['id'],
        default => false,
    };
    if (!$podeEscrever) erro(403, 'Sem permissão.');

    if ($metodo === 'PUT' || $metodo === 'PATCH') {
        $atual = linhaParaRegistro($linha) ?? [];
        $novo = corpo();
        if (!ehEquipe($u) && !empty($pol['protegidos'])) foreach ($pol['protegidos'] as $k) unset($novo[$k]);
        /* a usuária só pode encerrar a própria conversa ou cancelar a própria consulta */
        if (!ehEquipe($u) && isset($novo['status'])) {
            $permitido = ['ChatSessao' => 'encerrada', 'Consulta' => 'cancelada'][$ent] ?? null;
            if ($permitido !== null && $novo['status'] !== $permitido) unset($novo['status']);
        }
        $mesclado = array_merge($atual, $novo);
        responder(200, gravar($ent, $id, $linha['dono_id'], $mesclado));
    }

    if ($metodo === 'DELETE') {
        if (in_array($acesso, ['dono_ou_equipe', 'mensagem'], true) && !ehGestao($u) && $linha['dono_id'] !== $u['id']) erro(403, 'Sem permissão.');
        db()->prepare("DELETE FROM registros WHERE id = ? AND entidade = ?")->execute([$id, $ent]);
        responder(200, ['ok' => true]);
    }
    erro(405, 'Método não permitido.');
}

/* E-mail disparado pelas telas (confirmação de agendamento, lembretes):
   só com login e com limite diário. */
function rotaEmail(): void {
    $u = exigirLogin();
    limitar('email:' . $u['id'], ehEquipe($u) ? 200 : 10, 86400);
    $d = corpo();
    $ok = enviarEmail((string)($d['to'] ?? ''), mb_substr((string)($d['subject'] ?? ''), 0, 200), mb_substr((string)($d['body'] ?? ''), 0, 20000));
    if (!$ok) erro(400, 'Não foi possível enviar o e-mail.');
    responder(200, ['ok' => true]);
}
