<?php
/* Administração da equipe: quem tem acesso ao painel. Só a lista da EQUIPE é exposta — nunca a lista de
 * usuárias, que segue anônima.
 */
declare(strict_types=1);

const PAPEIS_VALIDOS = ['user', 'profissional', 'manager', 'admin'];

function rotaAdmin(string $acao, string $metodo): void {
    $u = exigirLogin();
    if ($u['role'] !== 'admin') erro(403, 'Somente administração.');
    $pdo = db();

    if ($metodo === 'GET' && $acao === 'equipe') {
        $marcas = implode(',', array_fill(0, count(PAPEIS_EQUIPE), '?'));
        $st = $pdo->prepare("SELECT email, full_name, role, criado_em FROM usuarios WHERE role IN ($marcas) ORDER BY email");
        $st->execute(PAPEIS_EQUIPE);
        responder(200, $st->fetchAll());
    }

    if ($metodo === 'PUT' && $acao === 'papel') {
        $d = corpo();
        $email = normalizarEmail($d['email'] ?? '');
        $papel = (string)($d['role'] ?? '');
        if (!in_array($papel, PAPEIS_VALIDOS, true)) erro(400, 'Papel inválido.');
        if ($email === $u['email']) erro(400, 'Você não pode mudar o seu próprio papel.');
        $st = $pdo->prepare("SELECT id FROM usuarios WHERE email = ? AND verificado = 1");
        $st->execute([$email]);
        $alvo = $st->fetch();
        if (!$alvo) erro(404, 'Não há conta confirmada com este e-mail. A pessoa precisa se cadastrar primeiro.');
        $pdo->prepare("UPDATE usuarios SET role = ?, atualizado_em = ? WHERE id = ?")->execute([$papel, agora(), $alvo['id']]);
        /* derruba as sessões abertas para o novo papel valer já */
        $pdo->prepare("DELETE FROM sessoes WHERE usuario_id = ?")->execute([$alvo['id']]);
        responder(200, ['ok' => true, 'email' => $email, 'role' => $papel]);
    }
    erro(404, 'Rota não encontrada.');
}
