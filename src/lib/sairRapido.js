const URL_NEUTRA_PADRAO = "https://www.google.com/search?q=previsao+do+tempo+hoje";

/* Para onde a saida rapida leva. Configuravel por quem instala o app num
   aparelho compartilhado: basta gravar quick_exit_url no armazenamento. */
export function getQuickExitUrl() {
  try {
    return localStorage.getItem("quick_exit_url") || URL_NEUTRA_PADRAO;
  } catch {
    return URL_NEUTRA_PADRAO;
  }
}

/* Saída rápida: limpa o que é sensível e troca a página por uma neutra.
 *
 * Vive num módulo próprio porque três lugares precisam dela — o botão
 * flutuante do site, o cabeçalho do aplicativo e o herói da Início. Duplicar a
 * limpeza seria arriscado: bastaria alguém acrescentar uma chave nova em um
 * dos lugares e esquecer dos outros para o dado ficar para trás.
 *
 * O que esta função NÃO faz, e não tem como fazer: apagar o histórico do
 * navegador. O `replaceState` tira a página atual da pilha, mas visitas
 * anteriores continuam lá. Isso precisa estar dito na tela de segurança.
 */
export function sairRapido() {
  try {
    localStorage.removeItem("esc_anon_id");
    localStorage.removeItem("diary_master_key");
    localStorage.removeItem("chat_session_key");
    sessionStorage.clear();
  } catch {
    /* janela privada ou armazenamento bloqueado: sair continua valendo */
  }
  try {
    window.history.replaceState(null, "", "/");
  } catch {
    /* histórico indisponível: o replace abaixo ainda troca a página */
  }
  window.location.replace(getQuickExitUrl());
}

export default sairRapido;
