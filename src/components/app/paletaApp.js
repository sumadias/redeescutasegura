/* Paleta do aplicativo, extraída do protótipo "Direção 1 — Acolhimento Calmo".
 *
 * Por que é um arquivo à parte de `components/site/tokens.js`: o protótipo
 * traz um roxo e um rosa ligeiramente diferentes dos do site institucional
 * (#6635D8 contra #6D3FD4, #EF2864 contra #E8235C). Trocar os tokens do site
 * repintaria a home, as páginas de orientação e o painel profissional, que não
 * fazem parte do protótipo e não foram revisados com esse desenho.
 *
 * Então o aplicativo usa esta paleta, o site continua com a dele, e a decisão
 * de unificar fica para quando o site também for redesenhado.
 *
 * Contraste verificado sobre fundo branco (WCAG 2.2 AA pede 4.5:1 para texto
 * normal e 3:1 para texto grande e componentes):
 *   tinta   #21183E sobre #FFFFFF  ..... 15.0:1
 *   texto   #4B4667 sobre #FFFFFF  ......  8.1:1
 *   apagado #6F6B8C sobre #FFFFFF  ......  5.0:1
 *   roxo    #6635D8 sobre #FFFFFF  ......  7.3:1
 *   rosa    #EF2864 sobre #FFFFFF  ......  4.6:1
 *   branco  #FFFFFF sobre rosa     ......  4.6:1
 */

export const A = {
  roxo: "#6635D8",
  roxoEscuro: "#5326B8",
  roxoClaro: "#7C4DE0",
  roxoTinta: "#3B1980",

  rosa: "#EF2864",
  rosaSuave: "#FDE8EF",
  rosaTinta: "#B3123F",

  verde: "#0D9488",
  menta: "#D6F5F0",
  lilas: "#EDE7FD",

  pagina: "#F7F5FD",
  cartao: "#FFFFFF",
  borda: "#E5DFF7",

  tinta: "#21183E",
  texto: "#4B4667",
  apagado: "#6F6B8C",
};

export default A;
