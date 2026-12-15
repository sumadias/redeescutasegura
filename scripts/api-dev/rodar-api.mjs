/* Sobe o back-end PHP local em http://127.0.0.1:8787 (o Vite faz proxy de /api).
 * Uso: npm run api      (em outro terminal: npm run dev)
 * Requer PHP 8.1+ com pdo_sqlite, openssl e mbstring. A configuração de dev
 * fica em scripts/api-dev/config.php (fora do git) — veja config.exemplo.php.
 */
import { spawn, execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const raiz = path.resolve(aqui, "../..");
const config = path.join(aqui, "config.php");
if (!existsSync(config)) {
  console.error("Falta scripts/api-dev/config.php — copie de config.exemplo.php e use 'modo' => 'dev' com SQLite.");
  process.exit(1);
}

function acharPhp() {
  if (process.env.PHP && existsSync(process.env.PHP)) return process.env.PHP;
  try {
    execFileSync("php", ["-v"], { stdio: "ignore" });
    return "php";
  } catch {}
  const winget = path.join(process.env.LOCALAPPDATA || "", "Microsoft", "WinGet", "Packages");
  if (existsSync(winget)) {
    for (const d of readdirSync(winget)) {
      const p = path.join(winget, d, "php.exe");
      if (d.startsWith("PHP.PHP") && existsSync(p)) return p;
    }
  }
  console.error("PHP não encontrado. Instale (ex.: winget install PHP.PHP.NTS.8.3) ou defina a variável PHP.");
  process.exit(1);
}

const php = acharPhp();
const args = [];
const exe = php === "php" ? execFileSync("php", ["-r", "echo PHP_BINARY;"]).toString() : php;
const ext = path.join(path.dirname(exe), "ext");
if (existsSync(ext)) {
  args.push("-n", "-d", `extension_dir=${ext}`);
  for (const e of ["openssl", "mbstring", "pdo_sqlite", "pdo_mysql"]) args.push("-d", `extension=${e}`);
}
args.push("-d", "date.timezone=UTC", "-d", "display_errors=Off", "-d", "log_errors=On");
args.push("-S", "127.0.0.1:8787", path.join(raiz, "public", "api", "index.php"));

const p = spawn(php, args, { cwd: raiz, stdio: "inherit", env: { ...process.env, RES_CONFIG: config } });
console.log("API local em http://127.0.0.1:8787 (Ctrl+C para parar)");
p.on("exit", (c) => process.exit(c ?? 0));
