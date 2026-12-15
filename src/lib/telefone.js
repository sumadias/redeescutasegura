/* Número para o botão "Ligar".
 *
 * Muitos serviços têm mais de um telefone no mesmo campo ("(83) 3310-9300 / (83)
 * 3310-9303"). Juntar todos os dígitos gerava um número que não existe. Aqui vale
 * só o PRIMEIRO telefone do texto: fixo, celular, 0800 ou número curto (180, 190...).
 * Devolve "" quando não há telefone (rede social, "consulta interna"). */
const TELEFONE = /0800[\s.-]?\d{3}[\s.-]?\d{4}|(?:\(\d{2}\)\s*|\b\d{2}\s+)?\b\d{4,5}[\s.-]?\d{4}\b|\b1\d{2}\b/;

export function numeroParaLigar(texto) {
  const achado = String(texto || "").match(TELEFONE);
  return achado ? achado[0].replace(/\D/g, "") : "";
}
