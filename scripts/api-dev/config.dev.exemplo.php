<?php
/* Configuração de DESENVOLVIMENTO, pronta para usar:
 *   copie este arquivo para scripts/api-dev/config.php (fica fora do git).
 *
 * Banco SQLite, chave e e-mails ficam em scripts/api-dev/dados/, também fora do
 * git. Nenhum e-mail sai da máquina: eles são gravados em dados/emails.log.
 * Para o servidor, o modelo é config.exemplo.php.
 */
$dados = __DIR__ . '/dados';
if (!is_dir($dados)) mkdir($dados, 0700, true);

return [
    'modo' => 'dev',
    'db' => ['dsn' => 'sqlite:' . $dados . '/dev.sqlite'],
    'arquivo_chave' => $dados . '/chave.key',
    'dir_dados' => $dados,
    'site_url' => 'http://localhost:5173',
    'admin_inicial' => 'admin@teste.local',
];
