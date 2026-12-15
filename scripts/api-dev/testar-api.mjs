/* Teste de ponta a ponta da API própria (rodar com a API local no ar: npm run api).
 * Uso: npm run test:api
 * Cada execução cria contas novas (e-mails únicos), então pode rodar quantas vezes quiser.
 */
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const BASE = process.env.API_BASE || "http://127.0.0.1:8787/api";
const aqui = path.dirname(fileURLToPath(import.meta.url));
const LOG = path.join(aqui, "dados", "emails.log");
const BANCO = path.join(aqui, "dados", "dev.sqlite");

let falhas = 0, ok = 0;
function confere(cond, msg) {
  if (cond) { ok++; console.log("  ✓", msg); } else { falhas++; console.log("  ✗ FALHOU:", msg); }
}

function cliente() {
  let cookie = "";
  return async function req(metodo, caminho, corpo, { semCabecalho = false } = {}) {
    const headers = { Accept: "application/json" };
    if (cookie) headers.Cookie = cookie;
    if (metodo !== "GET") {
      headers["Content-Type"] = "application/json";
      if (!semCabecalho) headers["X-Requested-With"] = "RES";
    }
    const r = await fetch(BASE + caminho, { method: metodo, headers, body: metodo === "GET" ? undefined : JSON.stringify(corpo ?? {}) });
    const sc = r.headers.getSetCookie?.() || [];
    for (const c of sc) {
      const [par] = c.split(";");
      const [nome, valor] = par.split("=");
      if (nome === "res_sessao") cookie = valor ? `res_sessao=${valor}` : "";
    }
    let dados = null;
    try { dados = await r.json(); } catch {}
    return { status: r.status, dados };
  };
}

function ultimoEmail(para) {
  if (!existsSync(LOG)) return null;
  const linhas = readFileSync(LOG, "utf8").trim().split("\n").map((l) => JSON.parse(l));
  return linhas.reverse().find((l) => l.para === para) || null;
}

async function criarConta(req, email, senha = "senha-forte-123") {
  const r = await req("POST", "/auth/cadastro", { email, password: senha });
  if (r.status === 409) return req("POST", "/auth/entrar", { email, password: senha });
  const cod = ultimoEmail(email)?.corpo.match(/\b(\d{6})\b/)?.[1];
  return req("POST", "/auth/verificar", { email, otpCode: cod });
}

/* Só no banco LOCAL de desenvolvimento: zera os contadores de tentativas,
   senão rodar o teste várias vezes seguidas esbarra no limite (que é o
   comportamento certo em produção). */
if (existsSync(BANCO)) new DatabaseSync(BANCO).exec("DELETE FROM limites");

const sufixo = Date.now().toString(36);
const A = cliente(), B = cliente(), ADM = cliente(), ANON = cliente();
const emailA = `ana.${sufixo}@teste.local`, emailB = `bia.${sufixo}@teste.local`;

console.log("\n1. Público e proteções básicas");
confere((await ANON("GET", "/saude")).dados?.ok === true, "API no ar");
const servicos = (await ANON("GET", "/entidades/Servico")).dados || [];
confere(servicos.length > 0, `diretório público responde (${servicos.length} serviços)`);
const abrigos = servicos.filter((s) => s.type === "casa_acolhimento");
confere(abrigos.length > 0 && abrigos.every((s) => !s.address && s.latitude === undefined), "abrigos SEM endereço e SEM coordenadas");
confere((await ANON("GET", "/entidades/DiarioEmocao")).status === 401, "diário exige login");
confere((await ANON("POST", "/auth/entrar", { email: "x@x.com", password: "x" }, { semCabecalho: true })).status === 403, "escrita sem cabeçalho próprio é recusada (CSRF)");
confere((await ANON("GET", "/entidades/Inexistente")).status === 404, "entidade desconhecida → 404");

console.log("\n2. Cadastro com código por e-mail e login");
confere((await A("POST", "/auth/cadastro", { email: emailA, password: "curta" })).status === 400, "senha curta recusada");
const vA = await criarConta(A, emailA);
confere(vA.status === 200, "conta A criada e verificada pelo código");
const meA = (await A("GET", "/auth/eu")).dados;
confere(meA?.email === emailA && meA.role === "user", "A logada com papel 'user'");
confere((await criarConta(B, emailB)).status === 200, "conta B criada");
const errada = await cliente()("POST", "/auth/entrar", { email: emailA, password: "errada-123" });
confere(errada.status === 401, "senha errada → 401");

console.log("\n3. Dados pessoais: só a dona vê, e ficam cifrados no banco");
const diario = (await A("POST", "/entidades/DiarioEmocao", { emocao: "ansiosa", texto: "TEXTO-SECRETO-" + sufixo })).dados;
confere(diario?.id && diario.created_by_id === meA.id, "A grava no diário");
confere(((await A("GET", "/entidades/DiarioEmocao")).dados || []).some((d) => d.id === diario.id), "A lê o próprio diário");
confere(((await B("GET", "/entidades/DiarioEmocao")).dados || []).length === 0, "B não vê o diário de A");
confere((await B("GET", `/entidades/DiarioEmocao/${diario.id}`)).status === 404, "B não abre o registro de A pelo id");
confere((await B("PUT", `/entidades/DiarioEmocao/${diario.id}`, { texto: "invadido" })).status === 403, "B não altera o registro de A");
confere((await B("DELETE", `/entidades/DiarioEmocao/${diario.id}`)).status === 403, "B não apaga o registro de A");
if (existsSync(BANCO)) {
  const bruto = new DatabaseSync(BANCO, { readOnly: true }).prepare("SELECT dados, cifrado FROM registros WHERE id = ?").get(diario.id);
  confere(bruto.cifrado === 1 && !String(bruto.dados).includes("TEXTO-SECRETO"), "no banco o diário está cifrado (texto não aparece)");
}

console.log("\n4. Chat: fila, isolamento e equipe");
const sessao = (await A("POST", "/entidades/ChatSessao", { anonymous_id: meA.anonymous_id, tipo_atendimento: "psicologico", status: "ativa", profissional_id: "falso" })).dados;
confere(sessao?.status === "aguardando" && !sessao.profissional_id, "usuária não força status nem profissional");
confere(Number.isInteger(sessao.posicao_fila) && sessao.posicao_fila >= 1, `posição na fila calculada no servidor (${sessao.posicao_fila})`);
confere(((await B("GET", "/entidades/ChatSessao")).dados || []).every((s) => s.id !== sessao.id), "B não vê a conversa de A");
confere((await B("POST", "/entidades/ChatMensagem", { sessao_id: sessao.id, conteudo: "oi" })).status === 403, "B não escreve na conversa de A");
const msgA = (await A("POST", "/entidades/ChatMensagem", { sessao_id: sessao.id, conteudo: "Preciso de ajuda", remetente: "profissional" })).dados;
confere(msgA?.remetente === "usuaria", "remetente da usuária é sempre 'usuaria'");
confere((await criarConta(ADM, "admin@teste.local", "admin-senha-123")).status === 200, "conta de gestão (admin inicial) entra");
confere((await ADM("GET", "/auth/eu")).dados?.role === "admin", "papel admin");
const fila = (await ADM("GET", "/entidades/ChatSessao?q=" + encodeURIComponent(JSON.stringify({ status: "aguardando" })))).dados || [];
confere(fila.some((s) => s.id === sessao.id), "equipe vê a fila");
confere((await ADM("PUT", `/entidades/ChatSessao/${sessao.id}`, { status: "ativa", profissional_id: "prof-1", profissional_nome: "Equipe" })).dados?.status === "ativa", "equipe aceita o atendimento");
await ADM("POST", "/entidades/ChatMensagem", { sessao_id: sessao.id, conteudo: "Olá, estou aqui.", remetente: "profissional" });
const msgs = (await A("GET", "/entidades/ChatMensagem?sort=created_date&q=" + encodeURIComponent(JSON.stringify({ sessao_id: sessao.id })))).dados || [];
confere(msgs.length === 2 && msgs[1].remetente === "profissional", "A lê as duas mensagens na ordem");
confere((await A("PUT", `/entidades/ChatSessao/${sessao.id}`, { status: "aguardando" })).dados?.status === "ativa", "usuária não reabre a fila (só pode encerrar)");
confere((await A("PUT", `/entidades/ChatSessao/${sessao.id}`, { status: "encerrada" })).dados?.status === "encerrada", "usuária encerra a própria conversa");

console.log("\n5. Diretório: só gestão escreve; abrigo nunca grava endereço");
confere((await A("POST", "/entidades/Servico", { name: "x" })).status === 403, "usuária não cadastra serviço");
const novo = (await ADM("POST", "/entidades/Servico", { name: "Abrigo teste " + sufixo, type: "casa_acolhimento", address: "Rua Secreta, 1", latitude: -7.2, longitude: -35.8, active: false })).dados;
confere(novo?.id && !novo.address && novo.latitude === undefined, "abrigo cadastrado sem endereço nem coordenadas");
if (existsSync(BANCO)) {
  const bruto = new DatabaseSync(BANCO, { readOnly: true }).prepare("SELECT dados FROM registros WHERE id = ?").get(novo.id);
  confere(!String(bruto.dados).includes("Rua Secreta"), "o endereço do abrigo nem chega ao banco");
}
await ADM("DELETE", `/entidades/Servico/${novo.id}`);

console.log("\n6. E-mail só com login, e redefinição de senha");
confere((await ANON("POST", "/integracoes/email", { to: emailA, subject: "x", body: "x" })).status === 401, "visitante não dispara e-mail");
confere((await A("POST", "/integracoes/email", { to: emailA, subject: "Teste", body: "Corpo" })).status === 200, "usuária logada envia confirmação");
await ANON("POST", "/auth/esqueci", { email: emailA });
const link = ultimoEmail(emailA)?.corpo.match(/token=([^\s]+)/)?.[1];
confere(!!link, "link de redefinição enviado");
confere((await ANON("POST", "/auth/redefinir", { resetToken: decodeURIComponent(link), newPassword: "nova-senha-456" })).status === 200, "senha redefinida");
confere((await A("GET", "/auth/eu")).status === 401, "sessões antigas derrubadas após redefinir");
confere((await A("POST", "/auth/entrar", { email: emailA, password: "nova-senha-456" })).status === 200, "login com a senha nova");
confere((await ANON("POST", "/auth/redefinir", { resetToken: decodeURIComponent(link), newPassword: "outra-senha-789" })).status === 400, "o mesmo link não vale duas vezes");

console.log("\n7. Papéis da equipe (só admin)");
confere((await B("GET", "/admin/equipe")).status === 403, "usuária comum não vê a equipe");
confere((await B("PUT", "/admin/papel", { email: emailB, role: "admin" })).status === 403, "usuária comum não se promove");
confere((await ADM("PUT", "/admin/papel", { email: "admin@teste.local", role: "user" })).status === 400, "admin não rebaixa a si mesma (evita trancar o painel)");
confere((await ADM("PUT", "/admin/papel", { email: emailB, role: "profissional" })).status === 200, "admin dá papel de profissional a B");
confere((await B("GET", "/auth/eu")).status === 401, "a sessão antiga de B cai para o papel novo valer");
await B("POST", "/auth/entrar", { email: emailB, password: "senha-forte-123" });
confere((await B("GET", "/auth/eu")).dados?.role === "profissional", "B entra de novo como profissional");
confere(((await B("GET", "/entidades/ChatSessao")).dados || []).some((s) => s.id === sessao.id), "profissional vê as conversas da fila");
confere(((await B("GET", "/entidades/DiarioEmocao")).dados || []).every((d) => d.id !== diario.id), "profissional continua SEM acesso ao diário de A");
confere(((await ADM("GET", "/admin/equipe")).dados || []).some((m) => m.email === emailB), "B aparece na lista da equipe");

console.log("\n8. Sair");
await A("POST", "/auth/sair");
confere((await A("GET", "/auth/eu")).status === 401, "depois de sair, a sessão não vale mais");

console.log(`\n${ok} ok, ${falhas} falha(s)\n`);
process.exit(falhas ? 1 : 0);
