/* Encerra a sessão e devolve a pessoa a uma página nossa.
 *
 * Desde dez/2026 a sessão é um cookie HttpOnly da nossa API (/api). O
 * JavaScript não consegue apagá-lo — quem invalida é o servidor, em
 * POST /api/auth/sair. Usamos keepalive para a chamada terminar mesmo com a
 * página sendo trocada logo em seguida (saída rápida).
 *
 * Também apagamos chaves de sessão da versão anterior do site que possam ter
 * ficado no localStorage do aparelho.
 *
 * Usamos replace() para o "voltar" do navegador não devolver a tela logada.
 */
/* chaves de sessão e de configuração deixadas pela versão anterior do site:
   apagadas pelo formato, sem depender do nome do fornecedor antigo */
const EH_CHAVE_ANTIGA = (k) => k === "token" || /_(access_token|app_id|app_base_url|from_url|functions_version|analytics_session_id)$/.test(k);

function avisarServidor() {
  try {
    fetch("/api/auth/sair", {
      method: "POST",
      credentials: "same-origin",
      keepalive: true,
      headers: { "X-Requested-With": "RES", "Content-Type": "application/json" },
      body: "{}",
    }).catch(() => {});
  } catch {
    /* sem rede: a sessão expira sozinha no servidor */
  }
}

/* Apaga do aparelho o que a versão anterior do site deixou no localStorage
   (token e configurações antigas). Não encerra a sessão atual. Roda sozinho
   ao abrir o site, para limpar também o celular de quem nunca clicou em Sair. */
export function apagarRestosDaVersaoAnterior() {
  try {
    Object.keys(window.localStorage).filter(EH_CHAVE_ANTIGA).forEach((k) => window.localStorage.removeItem(k));
  } catch {
    /* navegador com storage bloqueado */
  }
}

/* Encerra a sessão sem sair da página (ex.: sessão expirada, com aviso). */
export function limparSessao() {
  avisarServidor();
  apagarRestosDaVersaoAnterior();
  try {
    window.sessionStorage.clear();
  } catch {}
}

export function sairDaConta(destino = "/app/meu-espaco") {
  limparSessao();
  window.location.replace(destino);
}
