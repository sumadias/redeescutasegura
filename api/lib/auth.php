<?php
/* Contas e sessões.
 *
 * Sessão: cookie HttpOnly + SameSite=Lax (o JavaScript da página não lê o
 * cookie — um XSS não consegue roubar a sessão). No banco fica só o hash do token.
 */
declare(strict_types=1);

const COOKIE = 'res_sessao';
const VALIDADE_SESSAO = 7 * 86400;
const PAPEIS_EQUIPE = ['profissional', 'professional', 'manager', 'gestor', 'admin'];
const PAPEIS_GESTAO = ['manager', 'gestor', 'admin'];

function normalizarEmail($e): string { return strtolower(trim((string)$e)); }

function usuarioPublico(array $u): array {
    return [
        'id' => $u['id'],
        'email' => $u['email'],
        'full_name' => $u['full_name'],
        'role' => $u['role'],
        'anonymous_id' => $u['anonymous_id'],
        'safe_mode_enabled' => (bool)$u['safe_mode_enabled'],
        'created_date' => $u['criado_em'],
    ];
}

function usuarioAtual(): ?array {
    static $u = false;
    if ($u !== false) return $u;
    $u = null;
    $token = $_COOKIE[COOKIE] ?? '';
    if (strlen($token) < 40) return null;
    $st = db()->prepare("SELECT u.* FROM sessoes s JOIN usuarios u ON u.id = s.usuario_id
                         WHERE s.token_hash = ? AND s.expira_em > ?");
    $st->execute([hash('sha256', $token), time()]);
    $u = $st->fetch() ?: null;
    return $u;
}

function exigirLogin(): array {
    $u = usuarioAtual();
    if (!$u) erro(401, 'Faça login para continuar.');
    return $u;
}

function ehEquipe(?array $u): bool { return $u && in_array($u['role'], PAPEIS_EQUIPE, true); }
function ehGestao(?array $u): bool { return $u && in_array($u['role'], PAPEIS_GESTAO, true); }

function definirCookie(string $valor, int $expira): void {
    setcookie(COOKIE, $valor, [
        'expires' => $expira,
        'path' => '/',
        'secure' => !modoDev(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function abrirSessao(string $usuarioId): void {
    $token = bin2hex(random_bytes(32));
    $exp = time() + VALIDADE_SESSAO;
    $pdo = db();
    $pdo->prepare("DELETE FROM sessoes WHERE expira_em < ?")->execute([time()]);
    $pdo->prepare("INSERT INTO sessoes (token_hash, usuario_id, criado_em, expira_em) VALUES (?, ?, ?, ?)")
        ->execute([hash('sha256', $token), $usuarioId, agora(), $exp]);
    definirCookie($token, $exp);
}

function senhaValida($s): bool { return is_string($s) && strlen($s) >= 8 && strlen($s) <= 200; }

/* ---------- códigos de 6 dígitos (verificação de e-mail) e links de redefinição ---------- */

function criarCodigo(string $email, string $tipo, int $validadeSeg, bool $longo = false): string {
    $codigo = $longo ? bin2hex(random_bytes(24)) : (string)random_int(100000, 999999);
    $pdo = db();
    $pdo->prepare("UPDATE codigos SET usado = 1 WHERE email = ? AND tipo = ?")->execute([$email, $tipo]);
    $pdo->prepare("INSERT INTO codigos (id, email, tipo, codigo_hash, expira_em) VALUES (?, ?, ?, ?, ?)")
        ->execute([novoId(), $email, $tipo, hash('sha256', $codigo), time() + $validadeSeg]);
    return $codigo;
}

function conferirCodigo(string $email, string $tipo, string $codigo): bool {
    $pdo = db();
    $st = $pdo->prepare("SELECT * FROM codigos WHERE email = ? AND tipo = ? AND usado = 0 AND expira_em > ?
                         ORDER BY expira_em DESC LIMIT 1");
    $st->execute([$email, $tipo, time()]);
    $c = $st->fetch();
    if (!$c) return false;
    if ($c['tentativas'] >= 5) return false;
    if (!hash_equals($c['codigo_hash'], hash('sha256', trim($codigo)))) {
        $pdo->prepare("UPDATE codigos SET tentativas = tentativas + 1 WHERE id = ?")->execute([$c['id']]);
        return false;
    }
    $pdo->prepare("UPDATE codigos SET usado = 1 WHERE id = ?")->execute([$c['id']]);
    return true;
}

function enviarCodigoVerificacao(string $email): void {
    $codigo = criarCodigo($email, 'verificacao', 15 * 60);
    enviarEmail($email, 'Seu código de verificação — Rede Escuta Segura',
        "Seu código de verificação é: {$codigo}\n\nEle vale por 15 minutos.\n\n" .
        "Se você não pediu este código, ignore esta mensagem.");
}

/* ---------- rotas ---------- */

function rotaAuth(string $acao, string $metodo): void {
    $pdo = db();
    switch ("$metodo $acao") {

        case 'POST cadastro': {
            $d = corpo();
            $email = normalizarEmail($d['email'] ?? '');
            limitar('cadastro:' . ip(), 10, 3600);
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) erro(400, 'Informe um e-mail válido.');
            if (!senhaValida($d['password'] ?? null)) erro(400, 'A senha precisa ter no mínimo 8 caracteres.');
            $st = $pdo->prepare("SELECT * FROM usuarios WHERE email = ?");
            $st->execute([$email]);
            $u = $st->fetch();
            if ($u && $u['verificado']) erro(409, 'Já existe uma conta com este e-mail. Use "Entrar" ou "Esqueci minha senha".');
            $hash = password_hash($d['password'], PASSWORD_DEFAULT);
            if ($u) {
                $pdo->prepare("UPDATE usuarios SET senha_hash = ?, atualizado_em = ? WHERE id = ?")->execute([$hash, agora(), $u['id']]);
            } else {
                $admin = normalizarEmail(config()['admin_inicial'] ?? '');
                $pdo->prepare("INSERT INTO usuarios (id, email, senha_hash, role, anonymous_id, verificado, criado_em, atualizado_em)
                               VALUES (?, ?, ?, ?, ?, 0, ?, ?)")
                    ->execute([novoId(), $email, $hash, ($admin && $admin === $email) ? 'admin' : 'user',
                               'anon_' . bin2hex(random_bytes(8)), agora(), agora()]);
            }
            enviarCodigoVerificacao($email);
            responder(200, ['ok' => true]);
        }

        case 'POST verificar': {
            $d = corpo();
            $email = normalizarEmail($d['email'] ?? '');
            limitar('verificar:' . ip(), 20, 900);
            if (!conferirCodigo($email, 'verificacao', (string)($d['otpCode'] ?? ''))) erro(400, 'Código inválido ou expirado.');
            $st = $pdo->prepare("SELECT * FROM usuarios WHERE email = ?");
            $st->execute([$email]);
            $u = $st->fetch();
            if (!$u) erro(400, 'Código inválido ou expirado.');
            $pdo->prepare("UPDATE usuarios SET verificado = 1, atualizado_em = ? WHERE id = ?")->execute([agora(), $u['id']]);
            abrirSessao($u['id']);
            /* access_token só por compatibilidade com as telas: a sessão real é o cookie */
            responder(200, ['ok' => true, 'access_token' => 'cookie']);
        }

        case 'POST reenviar': {
            $email = normalizarEmail(corpo()['email'] ?? '');
            limitar('reenviar:' . $email, 3, 900);
            $st = $pdo->prepare("SELECT verificado FROM usuarios WHERE email = ?");
            $st->execute([$email]);
            $u = $st->fetch();
            if ($u && !$u['verificado']) enviarCodigoVerificacao($email);
            responder(200, ['ok' => true]);
        }

        case 'POST entrar': {
            $d = corpo();
            $email = normalizarEmail($d['email'] ?? '');
            limitar('entrar:' . ip(), 30, 900);
            limitar('entrar:' . $email, 8, 900);
            $st = $pdo->prepare("SELECT * FROM usuarios WHERE email = ?");
            $st->execute([$email]);
            $u = $st->fetch();
            if (!$u || !password_verify((string)($d['password'] ?? ''), $u['senha_hash'])) erro(401, 'E-mail ou senha inválidos.');
            if (!$u['verificado']) {
                enviarCodigoVerificacao($email);
                erro(403, 'Confirme seu e-mail: enviamos um novo código de verificação.');
            }
            if (password_needs_rehash($u['senha_hash'], PASSWORD_DEFAULT)) {
                $pdo->prepare("UPDATE usuarios SET senha_hash = ? WHERE id = ?")
                    ->execute([password_hash((string)$d['password'], PASSWORD_DEFAULT), $u['id']]);
            }
            abrirSessao($u['id']);
            responder(200, ['ok' => true]);
        }

        case 'POST sair': {
            $token = $_COOKIE[COOKIE] ?? '';
            if ($token) $pdo->prepare("DELETE FROM sessoes WHERE token_hash = ?")->execute([hash('sha256', $token)]);
            definirCookie('', time() - 3600);
            responder(200, ['ok' => true]);
        }

        case 'GET eu':
            responder(200, usuarioPublico(exigirLogin()));

        case 'PUT eu': {
            $u = exigirLogin();
            $d = corpo();
            $nome = array_key_exists('full_name', $d) ? mb_substr(trim((string)$d['full_name']), 0, 190) : $u['full_name'];
            $seguro = array_key_exists('safe_mode_enabled', $d) ? (int)(bool)$d['safe_mode_enabled'] : (int)$u['safe_mode_enabled'];
            $pdo->prepare("UPDATE usuarios SET full_name = ?, safe_mode_enabled = ?, atualizado_em = ? WHERE id = ?")
                ->execute([$nome, $seguro, agora(), $u['id']]);
            $st = $pdo->prepare("SELECT * FROM usuarios WHERE id = ?");
            $st->execute([$u['id']]);
            responder(200, usuarioPublico($st->fetch()));
        }

        case 'POST esqueci': {
            $email = normalizarEmail(corpo()['email'] ?? '');
            limitar('esqueci:' . ip(), 10, 3600);
            limitar('esqueci:' . $email, 3, 3600);
            $st = $pdo->prepare("SELECT id FROM usuarios WHERE email = ?");
            $st->execute([$email]);
            if ($st->fetch()) {
                $token = criarCodigo($email, 'redefinir', 3600, true);
                $link = siteUrl() . '/reset-password?token=' . urlencode($email . '.' . $token);
                enviarEmail($email, 'Redefinir sua senha — Rede Escuta Segura',
                    "Para criar uma nova senha, abra o link abaixo (vale por 1 hora):\n\n{$link}\n\n" .
                    "Se você não pediu isso, ignore esta mensagem — sua senha continua a mesma.");
            }
            /* sempre a mesma resposta: não revela se o e-mail tem conta */
            responder(200, ['ok' => true]);
        }

        case 'POST redefinir': {
            $d = corpo();
            limitar('redefinir:' . ip(), 10, 900);
            $bruto = (string)($d['resetToken'] ?? '');
            $pos = strrpos($bruto, '.');
            if ($pos === false) erro(400, 'Link inválido ou expirado.');
            $email = normalizarEmail(substr($bruto, 0, $pos));
            if (!senhaValida($d['newPassword'] ?? null)) erro(400, 'A senha precisa ter no mínimo 8 caracteres.');
            if (!conferirCodigo($email, 'redefinir', substr($bruto, $pos + 1))) erro(400, 'Link inválido ou expirado.');
            $st = $pdo->prepare("SELECT id FROM usuarios WHERE email = ?");
            $st->execute([$email]);
            $u = $st->fetch();
            if (!$u) erro(400, 'Link inválido ou expirado.');
            $pdo->prepare("UPDATE usuarios SET senha_hash = ?, verificado = 1, atualizado_em = ? WHERE id = ?")
                ->execute([password_hash((string)$d['newPassword'], PASSWORD_DEFAULT), agora(), $u['id']]);
            /* derruba sessões antigas (alguém pode ter a senha anterior) */
            $pdo->prepare("DELETE FROM sessoes WHERE usuario_id = ?")->execute([$u['id']]);
            responder(200, ['ok' => true]);
        }
    }
    erro(404, 'Rota não encontrada.');
}
