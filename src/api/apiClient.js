/* Cliente da API própria da Rede Escuta Segura (/api, PHP na HostGator).
 *
 *   api.entities.X.filter/list/get/create/update/delete
 *   api.auth.*                         (conta e sessão)
 *   api.integrations.Core.SendEmail    (e-mail pelo nosso servidor)
 *
 * Sessão: cookie HttpOnly definido pelo servidor. O JavaScript não guarda nem
 * lê token nenhum.
 */

const BASE = "/api";

async function chamar(metodo, caminho, corpo) {
  const opcoes = {
    method: metodo,
    credentials: "same-origin",
    headers: { Accept: "application/json" },
  };
  if (metodo !== "GET") {
    /* cabeçalho exigido pelo servidor em toda escrita (proteção contra CSRF) */
    opcoes.headers["X-Requested-With"] = "RES";
    opcoes.headers["Content-Type"] = "application/json";
    opcoes.body = JSON.stringify(corpo ?? {});
  }
  let resp;
  try {
    resp = await fetch(BASE + caminho, opcoes);
  } catch {
    const e = new Error("Sem conexão com o servidor. Verifique sua internet.");
    e.status = 0;
    throw e;
  }
  let dados = null;
  try {
    dados = await resp.json();
  } catch {
    /* resposta vazia */
  }
  if (!resp.ok) {
    const e = new Error(dados?.message || "Não foi possível concluir. Tente novamente.");
    e.status = resp.status;
    e.data = dados;
    throw e;
  }
  return dados;
}

function consulta(filtro, sort, limit, skip) {
  const p = new URLSearchParams();
  if (filtro && Object.keys(filtro).length) p.set("q", JSON.stringify(filtro));
  if (sort) p.set("sort", sort);
  if (limit) p.set("limit", String(limit));
  if (skip) p.set("skip", String(skip));
  const s = p.toString();
  return s ? `?${s}` : "";
}

function entidade(nome) {
  const raiz = `/entidades/${encodeURIComponent(nome)}`;
  return {
    list: (sort, limit, skip) => chamar("GET", raiz + consulta(null, sort, limit, skip)),
    filter: (filtro, sort, limit, skip) => chamar("GET", raiz + consulta(filtro, sort, limit, skip)),
    get: (id) => chamar("GET", `${raiz}/${encodeURIComponent(id)}`),
    create: (dados) => chamar("POST", raiz, dados),
    bulkCreate: (lista) => Promise.all((lista || []).map((d) => chamar("POST", raiz, d))),
    update: (id, dados) => chamar("PUT", `${raiz}/${encodeURIComponent(id)}`, dados),
    delete: (id) => chamar("DELETE", `${raiz}/${encodeURIComponent(id)}`),
  };
}

const auth = {
  me: () => chamar("GET", "/auth/eu"),
  updateMe: (dados) => chamar("PUT", "/auth/eu", dados),
  isAuthenticated: async () => {
    try {
      await chamar("GET", "/auth/eu");
      return true;
    } catch {
      return false;
    }
  },
  register: ({ email, password }) => chamar("POST", "/auth/cadastro", { email, password }),
  verifyOtp: ({ email, otpCode }) => chamar("POST", "/auth/verificar", { email, otpCode }),
  resendOtp: (email) => chamar("POST", "/auth/reenviar", { email }),
  loginViaEmailPassword: (email, password) => chamar("POST", "/auth/entrar", { email, password }),
  resetPasswordRequest: (email) => chamar("POST", "/auth/esqueci", { email }),
  resetPassword: ({ resetToken, newPassword }) => chamar("POST", "/auth/redefinir", { resetToken, newPassword }),
  logout: async (destino) => {
    try {
      await chamar("POST", "/auth/sair");
    } finally {
      if (destino) window.location.replace(destino);
    }
  },
  /* a sessão é o cookie do servidor; nada a guardar no navegador */
  setToken: () => {},
  redirectToLogin: (voltarPara) => {
    const alvo = voltarPara ? `?from_url=${encodeURIComponent(voltarPara)}` : "";
    window.location.assign(`/login${alvo}`);
  },
};

const integrations = {
  Core: {
    SendEmail: ({ to, subject, body }) => chamar("POST", "/integracoes/email", { to, subject, body }),
  },
};

/* Cursos, mentorias e teste dos aplicativos (public/api/lib/formacao.php) */
const formacao = {
  inicio: () => chamar("GET", "/formacao/inicio"),
  sala: () => chamar("GET", "/formacao/sala"),
  aula: (id) => chamar("GET", `/formacao/aula/${encodeURIComponent(id)}`),
  marcar: (aula_id, feita) => chamar("POST", "/formacao/feita", { aula_id, feita }),
  pedirMentoria: (pedido) => chamar("POST", "/formacao/mentoria", pedido),
  cancelarMentoria: () => chamar("DELETE", "/formacao/mentoria"),
  meus: () => chamar("GET", "/formacao/meus"),
  apagarMeus: () => chamar("DELETE", "/formacao/meus"),
  testarApps: (dados) => chamar("POST", "/formacao/teste", dados),
  painel: () => chamar("GET", "/admin/formacao"),
  painelAgir: (acao, dados) => chamar("POST", "/admin/formacao", { acao, ...dados }),
};

export const api = {
  formacao,
  entities: new Proxy({}, { get: (_alvo, nome) => entidade(String(nome)) }),
  auth,
  integrations,
};
