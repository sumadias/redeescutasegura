<?php
/* Envio de e-mail pelo próprio servidor.
 * Desenvolvimento: grava em dados/emails.log (nada sai da máquina).
 * Produção: mail() da hospedagem, com remetente do próprio domínio.
 */
declare(strict_types=1);

function enviarEmail(string $para, string $assunto, string $corpo): bool {
    if (!filter_var($para, FILTER_VALIDATE_EMAIL)) return false;
    $assunto = trim(preg_replace('/[\r\n]+/', ' ', $assunto));
    if (modoDev()) {
        $dir = config()['dir_dados'] ?? (dirname(__DIR__) . '/dados');
        if (!is_dir($dir)) mkdir($dir, 0700, true);
        file_put_contents($dir . '/emails.log',
            json_encode(['quando' => agora(), 'para' => $para, 'assunto' => $assunto, 'corpo' => $corpo],
                JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND);
        return true;
    }
    $de = config()['email_remetente'] ?? 'nao-responda@redeescutasegura.com.br';
    $html = $corpo !== strip_tags($corpo);
    $cab = [
        'From: Rede Escuta Segura <' . $de . '>',
        'Reply-To: ' . $de,
        'MIME-Version: 1.0',
        'Content-Type: ' . ($html ? 'text/html' : 'text/plain') . '; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ];
    return @mail($para, '=?UTF-8?B?' . base64_encode($assunto) . '?=', $corpo, implode("\r\n", $cab), '-f' . $de);
}

function siteUrl(): string {
    return rtrim(config()['site_url'] ?? 'https://redeescutasegura.com.br', '/');
}
