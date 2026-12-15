<?php
/* Formação da Rede: cursos próprios, mentorias e inscrição para testar os aplicativos.
 *
 * Quem entra: só pessoas cadastradas em projeto aprovado e ativo. A equipe inclui o e-mail no projeto;
 * a conta do site com esse MESMO e-mail (já confirmado por código) abre as aulas e o pedido de mentoria.
 * A conferência é sempre aqui, no servidor — a tela só mostra o resultado.
 *
 *   GET    /api/formacao/inicio          público: cursos publicados (só título e texto) e se há mentoria aberta
 *   GET    /api/formacao/sala            com login: diz se participa e, se sim, cursos, progresso e pedido
 *   GET    /api/formacao/aula/{id}       participante: conteúdo da aula
 *   POST   /api/formacao/feita           participante: marca ou desmarca aula concluída
 *   POST   /api/formacao/mentoria        participante: pede mentoria     DELETE cancela o próprio pedido
 *   GET    /api/formacao/meus            com login: quantos registros a conta tem aqui
 *   DELETE /api/formacao/meus            com login: apaga progresso e pedidos da própria conta
 *   POST   /api/formacao/teste           público: inscrição para testar os aplicativos
 *   GET e POST /api/admin/formacao       só admin
 *
 * Estar matriculada aqui já pode revelar uma situação de violência. Por isso nome e e-mail ficam cifrados e
 * a busca por e-mail usa um resumo com chave (HMAC): nem quem abrir o banco lê a lista.
 */
declare(strict_types=1);

const APPS_TESTE = ['sos', 'rede', 'dias'];
const MENTORIA_OPCOES = [
    'tema' => ['carreira', 'negocio', 'estudos'],
    'formato' => ['individual', 'grupo'],
    'contato' => ['plataforma', 'email'],
];
const MENTORIA_STATUS = ['aguardando', 'combinada', 'encerrada'];
const TESTE_STATUS = ['novo', 'convidado'];
const CAPAS_CURSO = ['celular', 'balanca', 'banca', 'caderno'];

/* Só roda quando uma rota daqui é chamada: a página de ajuda não paga por isso. */
function migrarFormacao(PDO $pdo): void {
    foreach ([
        "CREATE TABLE IF NOT EXISTS ajustes (chave VARCHAR(60) PRIMARY KEY, valor VARCHAR(255) NOT NULL)",
        "CREATE TABLE IF NOT EXISTS formacao_projetos (
            id VARCHAR(32) PRIMARY KEY, nome VARCHAR(190) NOT NULL, ativo INTEGER NOT NULL DEFAULT 1, criado_em VARCHAR(32) NOT NULL)",
        "CREATE TABLE IF NOT EXISTS formacao_participantes (
            id VARCHAR(32) PRIMARY KEY, projeto_id VARCHAR(32) NOT NULL, email_resumo VARCHAR(64) NOT NULL,
            dados TEXT NOT NULL, criado_em VARCHAR(32) NOT NULL, UNIQUE (projeto_id, email_resumo))",
        "CREATE TABLE IF NOT EXISTS formacao_cursos (
            id VARCHAR(32) PRIMARY KEY, titulo VARCHAR(190) NOT NULL, texto TEXT NOT NULL, capa VARCHAR(20) NOT NULL,
            publicado INTEGER NOT NULL DEFAULT 0, criado_em VARCHAR(32) NOT NULL)",
        "CREATE TABLE IF NOT EXISTS formacao_aulas (
            id VARCHAR(32) PRIMARY KEY, curso_id VARCHAR(32) NOT NULL, titulo VARCHAR(190) NOT NULL, texto MEDIUMTEXT NOT NULL,
            video VARCHAR(20) NOT NULL DEFAULT '', ordem INTEGER NOT NULL DEFAULT 0, criado_em VARCHAR(32) NOT NULL)",
        "CREATE TABLE IF NOT EXISTS formacao_progresso (
            usuario_id VARCHAR(32) NOT NULL, aula_id VARCHAR(32) NOT NULL, criado_em VARCHAR(32) NOT NULL, PRIMARY KEY (usuario_id, aula_id))",
        "CREATE TABLE IF NOT EXISTS formacao_mentorias (
            id VARCHAR(32) PRIMARY KEY, usuario_id VARCHAR(32) NOT NULL, dados TEXT NOT NULL,
            situacao VARCHAR(20) NOT NULL, criado_em VARCHAR(32) NOT NULL)",
        "CREATE TABLE IF NOT EXISTS testes_aplicativos (
            id VARCHAR(32) PRIMARY KEY, email_resumo VARCHAR(64) NOT NULL UNIQUE, dados TEXT NOT NULL,
            situacao VARCHAR(20) NOT NULL, criado_em VARCHAR(32) NOT NULL)",
    ] as $sql) $pdo->exec($sql);
}

/* ---------- miudezas ---------- */

function resumoEmail(string $email): string { return hash_hmac('sha256', 'email:' . normalizarEmail($email), chaveCripto()); }
function cifrarDados(array $d): string { return cifrar(json_encode($d, JSON_UNESCAPED_UNICODE)); }
function abrirDados(string $blob): array { return json_decode(decifrar($blob) ?? '', true) ?: []; }

/* texto de formulário: aceita só string, corta no limite de letras (não de bytes) e tira controles */
function textoCampo($v, int $max): string {
    if (!is_string($v)) return '';
    $t = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', str_replace("\r\n", "\n", trim($v)));
    if ($t === null) return '';
    return preg_match('/^.{0,' . $max . '}/us', $t, $m) ? $m[0] : '';
}
function emailValido(string $e): bool { return strlen($e) <= 190 && filter_var($e, FILTER_VALIDATE_EMAIL) !== false; }

/* código de 11 caracteres do vídeo, a partir de qualquer forma de link do YouTube; '' se vazio; null se inválido */
function codigoVideo($v): ?string {
    $v = textoCampo($v, 300);
    if ($v === '' || preg_match('/^[\w-]{11}$/', $v)) return $v;
    $ok = preg_match('#^https?://(?:www\.|m\.)?(?:youtu\.be/|youtube(?:-nocookie)?\.com/(?:watch\?(?:[^\#]*&)?v=|embed/|shorts/))([\w-]{11})(?![\w-])#', $v, $m);
    return $ok ? $m[1] : null;
}

function mentoriasAbertas(): bool {
    return db()->query("SELECT valor FROM ajustes WHERE chave = 'mentorias_abertas'")->fetchColumn() === '1';
}

/* ---------- quem participa ---------- */

function projetosDe(array $u): array {
    $st = db()->prepare("SELECT p.nome FROM formacao_participantes x JOIN formacao_projetos p ON p.id = x.projeto_id
                         WHERE x.email_resumo = ? AND p.ativo = 1 ORDER BY p.nome");
    $st->execute([resumoEmail($u['email'])]);
    return $st->fetchAll(PDO::FETCH_COLUMN);
}
/* a administração entra para conferir como ficou; não precisa estar num projeto */
function podeEstudar(array $u): bool { return $u['role'] === 'admin' || projetosDe($u) !== []; }
function exigirParticipante(): array {
    $u = exigirLogin();
    if (!podeEstudar($u)) erro(403, 'As aulas e mentorias são para pessoas cadastradas nos projetos da Rede.');
    return $u;
}

/* ---------- rotas do site ---------- */

function rotaFormacao(string $acao, ?string $id, string $metodo): void {
    $pdo = db();
    migrarFormacao($pdo);
    switch ("$metodo $acao") {
        case 'GET inicio':
            responder(200, [
                'cursos' => array_map(fn($c) => ['aulas' => (int)$c['aulas']] + $c, $pdo->query(
                    "SELECT c.id, c.titulo, c.texto, c.capa, COUNT(a.id) AS aulas FROM formacao_cursos c
                     JOIN formacao_aulas a ON a.curso_id = c.id WHERE c.publicado = 1
                     GROUP BY c.id, c.titulo, c.texto, c.capa, c.criado_em ORDER BY c.criado_em")->fetchAll()),
                'mentorias_abertas' => mentoriasAbertas(),
            ]);

        case 'GET sala': {
            $u = exigirLogin();
            if (!podeEstudar($u)) responder(200, ['participa' => false]);
            $st = $pdo->prepare("SELECT aula_id FROM formacao_progresso WHERE usuario_id = ?");
            $st->execute([$u['id']]);
            $feitas = array_flip($st->fetchAll(PDO::FETCH_COLUMN));
            $cursos = [];
            foreach ($pdo->query("SELECT id, titulo, texto, capa FROM formacao_cursos WHERE publicado = 1 ORDER BY criado_em") as $c) {
                $st = $pdo->prepare("SELECT id, titulo FROM formacao_aulas WHERE curso_id = ? ORDER BY ordem, criado_em");
                $st->execute([$c['id']]);
                $c['aulas'] = array_map(fn($a) => $a + ['feita' => isset($feitas[$a['id']])], $st->fetchAll());
                if ($c['aulas']) $cursos[] = $c;
            }
            responder(200, [
                'participa' => true, 'projetos' => projetosDe($u), 'cursos' => $cursos,
                'mentorias_abertas' => mentoriasAbertas(), 'mentoria' => pedidoAtual($u['id']),
            ]);
        }

        case 'GET aula': {
            exigirParticipante();
            $st = $pdo->prepare("SELECT a.id, a.curso_id, a.titulo, a.texto, a.video FROM formacao_aulas a
                                 JOIN formacao_cursos c ON c.id = a.curso_id WHERE a.id = ? AND c.publicado = 1");
            $st->execute([(string)$id]);
            $a = $st->fetch();
            if (!$a) erro(404, 'Esta aula não está disponível.');
            responder(200, $a);
        }

        case 'POST feita': {
            $u = exigirParticipante();
            $d = corpo();
            $st = $pdo->prepare("SELECT a.id FROM formacao_aulas a JOIN formacao_cursos c ON c.id = a.curso_id WHERE a.id = ? AND c.publicado = 1");
            $st->execute([textoCampo($d['aula_id'] ?? '', 32)]);
            $aula = $st->fetchColumn();
            if (!$aula) erro(404, 'Esta aula não está disponível.');
            $pdo->prepare("DELETE FROM formacao_progresso WHERE usuario_id = ? AND aula_id = ?")->execute([$u['id'], $aula]);
            $feita = ($d['feita'] ?? true) === true;
            if ($feita) $pdo->prepare("INSERT INTO formacao_progresso (usuario_id, aula_id, criado_em) VALUES (?, ?, ?)")->execute([$u['id'], $aula, agora()]);
            responder(200, ['ok' => true, 'feita' => $feita]);
        }

        case 'POST mentoria': {
            $u = exigirParticipante();
            if (!mentoriasAbertas()) erro(409, 'As mentorias ainda não abriram. Avisaremos na sua sala.');
            $d = corpo();
            $pedido = [];
            foreach (MENTORIA_OPCOES as $campo => $opcoes) {
                if (!in_array($d[$campo] ?? null, $opcoes, true)) erro(400, 'Escolha uma opção em cada pergunta.');
                $pedido[$campo] = $d[$campo];
            }
            $atual = pedidoAtual($u['id']);
            if ($atual && $atual['situacao'] !== 'encerrada') erro(409, 'Você já tem um pedido em andamento.');
            limitar('mentoria:' . $u['id'], 5, 86400);
            $pdo->prepare("INSERT INTO formacao_mentorias (id, usuario_id, dados, situacao, criado_em) VALUES (?, ?, ?, 'aguardando', ?)")
                ->execute([novoId(), $u['id'], cifrarDados($pedido), agora()]);
            responder(201, pedidoAtual($u['id']));
        }

        case 'DELETE mentoria': {
            $u = exigirLogin();
            $pdo->prepare("DELETE FROM formacao_mentorias WHERE usuario_id = ?")->execute([$u['id']]);
            responder(200, ['ok' => true]);
        }

        case 'GET meus': {
            $u = exigirLogin();
            $n = 0;
            foreach (['formacao_progresso', 'formacao_mentorias'] as $t) {
                $st = $pdo->prepare("SELECT COUNT(*) FROM $t WHERE usuario_id = ?");
                $st->execute([$u['id']]);
                $n += (int)$st->fetchColumn();
            }
            responder(200, ['registros' => $n]);
        }

        case 'DELETE meus': {
            $u = exigirLogin();
            foreach (['formacao_progresso', 'formacao_mentorias'] as $t) $pdo->prepare("DELETE FROM $t WHERE usuario_id = ?")->execute([$u['id']]);
            responder(200, ['ok' => true]);
        }

        case 'POST teste': inscreverNoTeste();
    }
    erro(404, 'Rota não encontrada.');
}

function pedidoAtual(string $usuarioId): ?array {
    $st = db()->prepare("SELECT id, dados, situacao, criado_em FROM formacao_mentorias WHERE usuario_id = ? ORDER BY criado_em DESC LIMIT 1");
    $st->execute([$usuarioId]);
    $m = $st->fetch();
    return $m ? ['id' => $m['id'], 'situacao' => $m['situacao'], 'criado_em' => $m['criado_em']] + abrirDados($m['dados']) : null;
}

/* Inscrição repetida atualiza a anterior e responde igual: ninguém descobre por aqui se um e-mail já está na lista. */
function inscreverNoTeste(): never {
    $d = corpo();
    $nome = textoCampo($d['nome'] ?? '', 80);
    $email = normalizarEmail(textoCampo($d['email'] ?? '', 190));
    $apps = array_values(array_intersect(APPS_TESTE, is_array($d['apps'] ?? null) ? $d['apps'] : []));
    if ($nome === '') erro(400, 'Escreva seu nome ou um apelido.');
    if (!emailValido($email)) erro(400, 'Confira o e-mail.');
    if (!$apps) erro(400, 'Escolha pelo menos um aplicativo.');
    if (($d['aceite'] ?? false) !== true) erro(400, 'Precisamos da sua autorização para enviar o convite.');
    /* 40 por hora: numa oficina, a turma inteira sai pelo mesmo Wi-Fi */
    limitar('teste:' . ip(), 40, 3600);
    $pdo = db();
    $r = resumoEmail($email);
    $pdo->prepare("DELETE FROM testes_aplicativos WHERE email_resumo = ?")->execute([$r]);
    $pdo->prepare("INSERT INTO testes_aplicativos (id, email_resumo, dados, situacao, criado_em) VALUES (?, ?, ?, 'novo', ?)")
        ->execute([novoId(), $r, cifrarDados(['nome' => $nome, 'email' => $email, 'apps' => $apps, 'aceite_em' => agora()]), agora()]);
    responder(201, ['ok' => true]);
}

/* ---------- administração ---------- */

function rotaAdminFormacao(string $metodo): void {
    $u = exigirLogin();
    if ($u['role'] !== 'admin') erro(403, 'Somente administração.');
    migrarFormacao(db());
    if ($metodo === 'GET') responder(200, painelFormacao());
    if ($metodo !== 'POST') erro(404, 'Rota não encontrada.');

    $pdo = db();
    $d = corpo();
    $id = textoCampo($d['id'] ?? '', 32);
    $apagar = function (string $sql, array $v) use ($pdo) { $pdo->prepare($sql)->execute($v); };

    switch ($d['acao'] ?? '') {
        case 'projeto.salvar': {
            $nome = textoCampo($d['nome'] ?? '', 180);
            if ($nome === '') erro(400, 'Escreva o nome do projeto.');
            $ativo = ($d['ativo'] ?? true) === true ? 1 : 0;
            if ($id) $pdo->prepare("UPDATE formacao_projetos SET nome = ?, ativo = ? WHERE id = ?")->execute([$nome, $ativo, $id]);
            else $pdo->prepare("INSERT INTO formacao_projetos (id, nome, ativo, criado_em) VALUES (?, ?, ?, ?)")->execute([novoId(), $nome, $ativo, agora()]);
            break;
        }
        case 'projeto.apagar':
            $apagar("DELETE FROM formacao_participantes WHERE projeto_id = ?", [$id]);
            $apagar("DELETE FROM formacao_projetos WHERE id = ?", [$id]);
            break;

        case 'participantes.incluir': {
            $st = $pdo->prepare("SELECT COUNT(*) FROM formacao_projetos WHERE id = ?");
            $st->execute([$id]);
            if (!$st->fetchColumn()) erro(404, 'Projeto não encontrado.');
            /* uma pessoa por linha: "e-mail" ou "Nome, e-mail" */
            $certas = []; $erradas = [];
            foreach (preg_split('/\n+/', textoCampo($d['lista'] ?? '', 40000)) as $linha) {
                if (trim($linha) === '') continue;
                $p = array_map('trim', preg_split('/[,;\t]/', $linha));
                $email = normalizarEmail(array_pop($p));
                if (!emailValido($email)) { $erradas[] = textoCampo($linha, 80); continue; }
                $certas[$email] = textoCampo(implode(' ', $p), 80);
            }
            if ($erradas) erro(400, 'Confira estas linhas: ' . implode(' | ', array_slice($erradas, 0, 5)));
            if (!$certas) erro(400, 'Escreva pelo menos um e-mail.');
            foreach ($certas as $email => $nome) {
                $r = resumoEmail((string)$email);
                $apagar("DELETE FROM formacao_participantes WHERE projeto_id = ? AND email_resumo = ?", [$id, $r]);
                $pdo->prepare("INSERT INTO formacao_participantes (id, projeto_id, email_resumo, dados, criado_em) VALUES (?, ?, ?, ?, ?)")
                    ->execute([novoId(), $id, $r, cifrarDados(['nome' => $nome, 'email' => (string)$email]), agora()]);
            }
            break;
        }
        case 'participante.apagar': $apagar("DELETE FROM formacao_participantes WHERE id = ?", [$id]); break;

        case 'curso.salvar': {
            $titulo = textoCampo($d['titulo'] ?? '', 180);
            $texto = textoCampo($d['texto'] ?? '', 400);
            $capa = in_array($d['capa'] ?? '', CAPAS_CURSO, true) ? $d['capa'] : 'caderno';
            $pub = ($d['publicado'] ?? false) === true ? 1 : 0;
            if ($titulo === '' || $texto === '') erro(400, 'Preencha o título e a descrição do curso.');
            if ($pub) {
                $st = $pdo->prepare("SELECT COUNT(*) FROM formacao_aulas WHERE curso_id = ?");
                $st->execute([$id]);
                if (!$st->fetchColumn()) erro(400, 'Inclua pelo menos uma aula antes de publicar o curso.');
            }
            if ($id) $pdo->prepare("UPDATE formacao_cursos SET titulo = ?, texto = ?, capa = ?, publicado = ? WHERE id = ?")->execute([$titulo, $texto, $capa, $pub, $id]);
            else $pdo->prepare("INSERT INTO formacao_cursos (id, titulo, texto, capa, publicado, criado_em) VALUES (?, ?, ?, ?, 0, ?)")->execute([novoId(), $titulo, $texto, $capa, agora()]);
            break;
        }
        case 'curso.apagar':
            $apagar("DELETE FROM formacao_progresso WHERE aula_id IN (SELECT id FROM formacao_aulas WHERE curso_id = ?)", [$id]);
            $apagar("DELETE FROM formacao_aulas WHERE curso_id = ?", [$id]);
            $apagar("DELETE FROM formacao_cursos WHERE id = ?", [$id]);
            break;

        case 'aula.salvar': {
            $titulo = textoCampo($d['titulo'] ?? '', 180);
            $texto = textoCampo($d['texto'] ?? '', 40000);
            $video = codigoVideo($d['video'] ?? '');
            if ($titulo === '') erro(400, 'Escreva o título da aula.');
            if ($video === null) erro(400, 'O vídeo precisa ser um link do YouTube.');
            if ($texto === '' && $video === '') erro(400, 'A aula precisa de um vídeo ou de um texto.');
            $ordem = max(0, min(999, (int)($d['ordem'] ?? 0)));
            if ($id) $pdo->prepare("UPDATE formacao_aulas SET titulo = ?, texto = ?, video = ?, ordem = ? WHERE id = ?")->execute([$titulo, $texto, $video, $ordem, $id]);
            else {
                $curso = textoCampo($d['curso_id'] ?? '', 32);
                $st = $pdo->prepare("SELECT COUNT(*) FROM formacao_cursos WHERE id = ?");
                $st->execute([$curso]);
                if (!$st->fetchColumn()) erro(404, 'Curso não encontrado.');
                $pdo->prepare("INSERT INTO formacao_aulas (id, curso_id, titulo, texto, video, ordem, criado_em) VALUES (?, ?, ?, ?, ?, ?, ?)")
                    ->execute([novoId(), $curso, $titulo, $texto, $video, $ordem, agora()]);
            }
            break;
        }
        case 'aula.apagar':
            $apagar("DELETE FROM formacao_progresso WHERE aula_id = ?", [$id]);
            $apagar("DELETE FROM formacao_aulas WHERE id = ?", [$id]);
            /* curso sem nenhuma aula sai do ar */
            $pdo->exec("UPDATE formacao_cursos SET publicado = 0 WHERE id NOT IN (SELECT curso_id FROM formacao_aulas)");
            break;

        case 'mentorias.abrir': {
            $apagar("DELETE FROM ajustes WHERE chave = 'mentorias_abertas'", []);
            $pdo->prepare("INSERT INTO ajustes (chave, valor) VALUES ('mentorias_abertas', ?)")->execute([($d['abertas'] ?? false) === true ? '1' : '0']);
            break;
        }
        case 'mentoria.responder': {
            $sit = $d['situacao'] ?? '';
            if (!in_array($sit, MENTORIA_STATUS, true)) erro(400, 'Situação inválida.');
            $st = $pdo->prepare("SELECT dados FROM formacao_mentorias WHERE id = ?");
            $st->execute([$id]);
            $atual = $st->fetchColumn();
            if ($atual === false) erro(404, 'Pedido não encontrado.');
            $dados = ['resposta' => textoCampo($d['resposta'] ?? '', 2000)] + abrirDados($atual);
            $pdo->prepare("UPDATE formacao_mentorias SET dados = ?, situacao = ? WHERE id = ?")->execute([cifrarDados($dados), $sit, $id]);
            break;
        }

        case 'teste.situacao':
            if (!in_array($d['situacao'] ?? '', TESTE_STATUS, true)) erro(400, 'Situação inválida.');
            $pdo->prepare("UPDATE testes_aplicativos SET situacao = ? WHERE id = ?")->execute([$d['situacao'], $id]);
            break;
        case 'teste.apagar': $apagar("DELETE FROM testes_aplicativos WHERE id = ?", [$id]); break;

        default: erro(400, 'Ação desconhecida.');
    }
    responder(200, painelFormacao());
}

function painelFormacao(): array {
    $pdo = db();
    $projetos = $pdo->query("SELECT id, nome, ativo FROM formacao_projetos ORDER BY nome")->fetchAll();
    $pessoas = $pdo->query("SELECT id, projeto_id, dados FROM formacao_participantes ORDER BY criado_em")->fetchAll();
    $cursos = $pdo->query("SELECT id, titulo, texto, capa, publicado FROM formacao_cursos ORDER BY criado_em")->fetchAll();
    $aulas = $pdo->query("SELECT id, curso_id, titulo, texto, video, ordem FROM formacao_aulas ORDER BY ordem, criado_em")->fetchAll();
    $doGrupo = fn(array $lista, string $campo, string $id) => array_values(array_filter($lista, fn($x) => $x[$campo] === $id));
    /* a equipe só vê o e-mail de quem escolheu ser respondida por e-mail; nos outros casos, o código anônimo */
    $mentorias = array_map(function ($m) {
        $d = abrirDados($m['dados']);
        return ['id' => $m['id'], 'situacao' => $m['situacao'], 'criado_em' => $m['criado_em'],
                'quem' => ($d['contato'] ?? '') === 'email' ? $m['email'] : ($m['anonymous_id'] ?: 'Participante')] + $d;
    }, $pdo->query("SELECT m.id, m.dados, m.situacao, m.criado_em, u.email, u.anonymous_id FROM formacao_mentorias m
                    JOIN usuarios u ON u.id = m.usuario_id ORDER BY m.criado_em DESC")->fetchAll());
    return [
        'projetos' => array_map(fn($p) => ['ativo' => (bool)$p['ativo'], 'participantes' =>
            array_map(fn($x) => ['id' => $x['id']] + abrirDados($x['dados']), $doGrupo($pessoas, 'projeto_id', $p['id']))] + $p, $projetos),
        'cursos' => array_map(fn($c) => ['publicado' => (bool)$c['publicado'], 'aulas' => $doGrupo($aulas, 'curso_id', $c['id'])] + $c, $cursos),
        'mentorias_abertas' => mentoriasAbertas(),
        'mentorias' => $mentorias,
        'testes' => array_map(fn($t) => ['id' => $t['id'], 'situacao' => $t['situacao'], 'criado_em' => $t['criado_em']] + abrirDados($t['dados']),
            $pdo->query("SELECT id, dados, situacao, criado_em FROM testes_aplicativos ORDER BY criado_em DESC")->fetchAll()),
    ];
}
