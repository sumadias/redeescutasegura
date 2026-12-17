<?php
/* Base do back-end próprio da Rede Escuta Segura.
 *
 * Configuração: um arquivo PHP que devolve um array, procurado nesta ordem
 *   1. variável de ambiente RES_CONFIG (caminho completo)
 *   2. "redeescutasegura-config.php" subindo pastas a partir daqui — no
 *      servidor ele fica FORA da pasta pública (ex.: /home/usuario/)
 * Em desenvolvimento, RES_CONFIG aponta para scripts/api-dev/config.php
 * (fora de public/, para nunca entrar no build publicado).
 * Nunca versionar senhas de banco nem a chave de criptografia.
 *
 * Chave de criptografia: se a configuração não trouxer 'chave_cripto', o
 * servidor gera uma sozinho na primeira execução e grava em
 * "redeescutasegura-chave.key", na MESMA pasta da configuração (fora da área
 * pública, permissão 0600). Ninguém precisa digitar a chave. Faça uma cópia
 * de segurança desse arquivo: sem ele os dados cifrados não abrem.
 */

declare(strict_types=1);

function config(): array {
    static $cfg = null;
    if ($cfg !== null) return $cfg;
    global $RES_CONFIG_DIR;
    $candidatos = [];
    if (getenv('RES_CONFIG')) $candidatos[] = getenv('RES_CONFIG');
    $dir = __DIR__;
    for ($i = 0; $i < 7; $i++) {
        $dir = dirname($dir);
        $candidatos[] = $dir . '/redeescutasegura-config.php';
    }
    foreach ($candidatos as $c) {
        if (is_file($c)) { $RES_CONFIG_DIR = dirname($c); $cfg = require $c; return $cfg; }
    }
    responder(503, ['message' => 'Servidor sem configuração.']);
}

function modoDev(): bool { return (config()['modo'] ?? 'prod') === 'dev'; }

function agora(): string {
    $t = microtime(true);
    return gmdate('Y-m-d\TH:i:s', (int)$t) . sprintf('.%03dZ', (int)(($t - floor($t)) * 1000));
}

function novoId(): string { return bin2hex(random_bytes(12)); }

function responder(int $status, $dados = null): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function erro(int $status, string $mensagem): never {
    responder($status, ['message' => $mensagem]);
}

function corpo(): array {
    $bruto = file_get_contents('php://input', false, null, 0, 300000) ?: '';
    if ($bruto === '') return [];
    $dados = json_decode($bruto, true);
    if (!is_array($dados)) erro(400, 'Requisição inválida.');
    return $dados;
}

function ip(): string { return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'; }

/* ---------------- banco ---------------- */

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = config()['db'];
    $pdo = new PDO($c['dsn'], $c['usuario'] ?? null, $c['senha'] ?? null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    if (str_starts_with($c['dsn'], 'mysql')) $pdo->exec("SET NAMES utf8mb4");
    migrar($pdo);
    return $pdo;
}

/* Estrutura mínima e portátil (MySQL na HostGator, SQLite no desenvolvimento).
   Todas as chaves são texto aleatório — nada de auto-incremento, que muda de
   sintaxe entre os bancos. */
function migrar(PDO $pdo): void {
    $tabelas = [
        "CREATE TABLE IF NOT EXISTS usuarios (
            id VARCHAR(32) PRIMARY KEY,
            email VARCHAR(190) NOT NULL UNIQUE,
            senha_hash VARCHAR(255) NOT NULL,
            full_name VARCHAR(190) NULL,
            role VARCHAR(30) NOT NULL DEFAULT 'user',
            anonymous_id VARCHAR(64) NULL,
            verificado INTEGER NOT NULL DEFAULT 0,
            safe_mode_enabled INTEGER NOT NULL DEFAULT 0,
            criado_em VARCHAR(32) NOT NULL,
            atualizado_em VARCHAR(32) NOT NULL
        )",
        "CREATE TABLE IF NOT EXISTS sessoes (
            token_hash VARCHAR(64) PRIMARY KEY,
            usuario_id VARCHAR(32) NOT NULL,
            criado_em VARCHAR(32) NOT NULL,
            expira_em INTEGER NOT NULL
        )",
        "CREATE TABLE IF NOT EXISTS codigos (
            id VARCHAR(32) PRIMARY KEY,
            email VARCHAR(190) NOT NULL,
            tipo VARCHAR(20) NOT NULL,
            codigo_hash VARCHAR(64) NOT NULL,
            expira_em INTEGER NOT NULL,
            tentativas INTEGER NOT NULL DEFAULT 0,
            usado INTEGER NOT NULL DEFAULT 0
        )",
        "CREATE TABLE IF NOT EXISTS registros (
            id VARCHAR(32) PRIMARY KEY,
            entidade VARCHAR(40) NOT NULL,
            dono_id VARCHAR(32) NULL,
            dados MEDIUMTEXT NOT NULL,
            cifrado INTEGER NOT NULL DEFAULT 0,
            criado_em VARCHAR(32) NOT NULL,
            atualizado_em VARCHAR(32) NOT NULL
        )",
        "CREATE TABLE IF NOT EXISTS limites (
            chave VARCHAR(190) NOT NULL,
            momento INTEGER NOT NULL
        )",
    ];
    foreach ($tabelas as $sql) $pdo->exec($sql);
    foreach ([
        "CREATE INDEX idx_reg_ent ON registros (entidade, dono_id)",
        "CREATE INDEX idx_ses_usr ON sessoes (usuario_id)",
        "CREATE INDEX idx_cod_email ON codigos (email, tipo)",
        "CREATE INDEX idx_lim ON limites (chave, momento)",
    ] as $sql) {
        try { $pdo->exec($sql); } catch (Throwable $e) { /* já existe */ }
    }
    semearSeVazio($pdo);
}

/* Diretório da rede: na primeira execução carrega o cadastro verificado pela
   equipe (sem endereço de abrigo). */
function semearSeVazio(PDO $pdo): void {
    $n = (int)$pdo->query("SELECT COUNT(*) FROM registros WHERE entidade = 'Servico'")->fetchColumn();
    if ($n > 0) { corrigirServicos($pdo); return; }
    $arq = __DIR__ . '/semente_servicos.json';
    if (!is_file($arq)) return;
    $itens = json_decode((string)file_get_contents($arq), true) ?: [];
    $st = $pdo->prepare("INSERT INTO registros (id, entidade, dono_id, dados, cifrado, criado_em, atualizado_em)
                         VALUES (?, 'Servico', NULL, ?, 0, ?, ?)");
    foreach ($itens as $it) {
        $id = $it['id'] ?? novoId();
        $criado = $it['created_date'] ?? agora();
        unset($it['id'], $it['created_date'], $it['updated_date'], $it['created_by_id'], $it['created_by']);
        $st->execute([$id, json_encode($it, JSON_UNESCAPED_UNICODE), $criado, agora()]);
    }
}

/* Correções do cadastro já gravado (correcoes_servicos.json), aplicadas uma única vez.
   Campo a campo, só troca o valor antigo conhecido: o que a equipe editou no painel fica. */
function corrigirServicos(PDO $pdo): void {
    $marca = 'correcao-servicos-2026-12-15';
    $ja = $pdo->prepare("SELECT 1 FROM registros WHERE id = ?");
    $ja->execute([$marca]);
    if ($ja->fetchColumn()) return;
    $itens = json_decode((string)@file_get_contents(__DIR__ . '/correcoes_servicos.json'), true);
    if (!is_array($itens)) return;

    $pdo->beginTransaction();
    try {
        /* a marca vai primeiro: se dois pedidos chegarem juntos, o segundo falha aqui */
        $pdo->prepare("INSERT INTO registros (id, entidade, dono_id, dados, cifrado, criado_em, atualizado_em)
                       VALUES (?, '_correcao', NULL, '{}', 0, ?, ?)")->execute([$marca, agora(), agora()]);
        $ler = $pdo->prepare("SELECT dados FROM registros WHERE id = ? AND entidade = 'Servico'");
        $gravar = $pdo->prepare("UPDATE registros SET dados = ?, atualizado_em = ? WHERE id = ?");
        foreach ($itens as $it) {
            $ler->execute([$it['id']]);
            $d = json_decode((string)$ler->fetchColumn(), true);
            $ler->closeCursor();
            if (!is_array($d)) continue;
            $mudou = false;
            foreach ($it['depois'] as $campo => $novo) {
                if (($d[$campo] ?? null) !== $it['antes'][$campo]) continue;
                $d[$campo] = $novo;
                $mudou = true;
            }
            if ($mudou) $gravar->execute([json_encode($d, JSON_UNESCAPED_UNICODE), agora(), $it['id']]);
        }
        $pdo->commit();
    } catch (Throwable $e) {
        $pdo->rollBack();
    }
}

/* ---------------- limite de tentativas ---------------- */

function limitar(string $chave, int $maximo, int $janelaSeg): void {
    $pdo = db();
    $t = time();
    $pdo->prepare("DELETE FROM limites WHERE momento < ?")->execute([$t - 86400]);
    $st = $pdo->prepare("SELECT COUNT(*) FROM limites WHERE chave = ? AND momento > ?");
    $st->execute([$chave, $t - $janelaSeg]);
    if ((int)$st->fetchColumn() >= $maximo) {
        erro(429, 'Muitas tentativas. Aguarde alguns minutos e tente de novo.');
    }
    $pdo->prepare("INSERT INTO limites (chave, momento) VALUES (?, ?)")->execute([$chave, $t]);
}

/* ---------------- criptografia em repouso ---------------- */

function chaveCripto(): string {
    static $k = null;
    if ($k !== null) return $k;
    $cfg = config();
    if (!empty($cfg['chave_cripto'])) {
        $k = base64_decode($cfg['chave_cripto'], true);
    } else {
        global $RES_CONFIG_DIR;
        $arq = ($cfg['arquivo_chave'] ?? '') ?: $RES_CONFIG_DIR . '/redeescutasegura-chave.key';
        if (!is_file($arq)) {
            /* criação exclusiva: se duas requisições chegarem juntas, só uma grava */
            $h = @fopen($arq, 'x');
            if ($h) {
                fwrite($h, base64_encode(random_bytes(32)));
                fclose($h);
                @chmod($arq, 0600);
            }
        }
        $k = base64_decode(trim((string)@file_get_contents($arq)), true);
    }
    if ($k === false || strlen((string)$k) !== 32) erro(503, 'Servidor sem chave de criptografia.');
    return $k;
}

function cifrar(string $texto): string {
    $iv = random_bytes(12);
    $tag = '';
    $c = openssl_encrypt($texto, 'aes-256-gcm', chaveCripto(), OPENSSL_RAW_DATA, $iv, $tag);
    return base64_encode($iv . $tag . $c);
}

function decifrar(string $blob): ?string {
    $b = base64_decode($blob, true);
    if ($b === false || strlen($b) < 28) return null;
    $t = openssl_decrypt(substr($b, 28), 'aes-256-gcm', chaveCripto(), OPENSSL_RAW_DATA, substr($b, 0, 12), substr($b, 12, 16));
    return $t === false ? null : $t;
}
