<?php
/* API própria da Rede Escuta Segura — ponto único de entrada.
 *
 *   GET    /api/saude
 *   POST   /api/auth/{cadastro|verificar|reenviar|entrar|sair|esqueci|redefinir}
 *   GET    /api/auth/eu          PUT /api/auth/eu
 *   GET    /api/entidades/{Entidade}[/{id}]?q={json}&sort=-campo&limit=&skip=
 *   POST   /api/entidades/{Entidade}
 *   PUT    /api/entidades/{Entidade}/{id}
 *   DELETE /api/entidades/{Entidade}/{id}
 *   POST   /api/integracoes/email
 *   GET    /api/admin/equipe     PUT /api/admin/papel   (só admin)
 *   /api/formacao/*  e  /api/admin/formacao             (ver lib/formacao.php)
 */
declare(strict_types=1);

require __DIR__ . '/lib/base.php';
require __DIR__ . '/lib/email.php';
require __DIR__ . '/lib/auth.php';
require __DIR__ . '/lib/entidades.php';
require __DIR__ . '/lib/admin.php';
require __DIR__ . '/lib/formacao.php';

set_exception_handler(function (Throwable $e) {
    error_log('[api] ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    responder(500, ['message' => modoDev() ? $e->getMessage() : 'Erro interno. Tente novamente em instantes.']);
});

$metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$caminho = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$caminho = preg_replace('#^.*?/api(?=/|$)#', '', $caminho);
$partes = array_values(array_filter(explode('/', $caminho), 'strlen'));

/* Proteção contra requisição forjada (CSRF): toda escrita precisa do cabeçalho
   próprio — formulários de outros sites não conseguem enviá-lo — e, se vier
   Origin, ele tem de ser o nosso. */
if ($metodo !== 'GET') {
    if (($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') !== 'RES') erro(403, 'Requisição recusada.');
    $origem = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origem !== '') {
        $host = parse_url($origem, PHP_URL_HOST);
        $permitidos = array_merge([parse_url(siteUrl(), PHP_URL_HOST)], modoDev() ? ['localhost', '127.0.0.1'] : []);
        if (!in_array($host, $permitidos, true)) erro(403, 'Origem não permitida.');
    }
}

$rota = $partes[0] ?? '';
if ($rota === 'saude') responder(200, ['ok' => true, 'servico' => 'rede-escuta-segura-api']);
if ($rota === 'auth' && isset($partes[1])) rotaAuth($partes[1], $metodo);
if ($rota === 'entidades' && isset($partes[1])) {
    if (!preg_match('/^[A-Za-z]{2,40}$/', $partes[1])) erro(404, 'Entidade desconhecida.');
    rotaEntidades($partes[1], isset($partes[2]) ? (string)$partes[2] : null, $metodo);
}
if ($rota === 'formacao' && isset($partes[1])) rotaFormacao($partes[1], isset($partes[2]) ? (string)$partes[2] : null, $metodo);
if ($rota === 'admin' && ($partes[1] ?? '') === 'formacao') rotaAdminFormacao($metodo);
if ($rota === 'admin' && isset($partes[1])) rotaAdmin($partes[1], $metodo);
if ($rota === 'integracoes' && ($partes[1] ?? '') === 'email' && $metodo === 'POST') rotaEmail();
erro(404, 'Rota não encontrada.');
