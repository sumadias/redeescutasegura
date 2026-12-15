<?php
/* Configuração de PRODUÇÃO — fica em /home/<usuario>/redeescutasegura-config.php
 * (FORA de public_html). Nunca versionar este arquivo preenchido.
 *
 * A chave de criptografia NÃO vai aqui: o servidor gera sozinho, na primeira
 * execução, o arquivo redeescutasegura-chave.key nesta mesma pasta. Faça uma
 * cópia de segurança dele (sem ele os dados cifrados não abrem).
 */
return [
    'modo' => 'prod',
    'db' => [
        'dsn' => 'mysql:host=localhost;dbname=NOME_DO_BANCO;charset=utf8mb4',
        'usuario' => 'USUARIO_DO_BANCO',
        'senha' => 'COLE_AQUI_A_SENHA_DO_BANCO',
    ],
    'site_url' => 'https://redeescutasegura.com.br',
    'email_remetente' => 'nao-responda@redeescutasegura.com.br',
    // e-mail que vira administração ao criar a conta no site (só na primeira vez)
    'admin_inicial' => 'COLE_AQUI_SEU_EMAIL',
];
