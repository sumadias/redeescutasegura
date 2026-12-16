/* Estados da rede de apoio e seus municípios (IBGE).
   Nomes gerados por scripts/gerar_redeApoio.py a partir do banco. */
import MUNICIPIOS_REDE from "@/data/municipiosRede.json";

export const ESTADOS = [
  { uf: "PB", nome: "Paraíba", todo: "Toda a Paraíba", em: "na Paraíba" },
  { uf: "PE", nome: "Pernambuco", todo: "Todo o estado de Pernambuco", em: "em Pernambuco" },
  { uf: "RN", nome: "Rio Grande do Norte", todo: "Todo o Rio Grande do Norte", em: "no Rio Grande do Norte" },
  { uf: "CE", nome: "Ceará", todo: "Todo o Ceará", em: "no Ceará" },
];

const UF_DO_IBGE = { 25: "PB", 26: "PE", 24: "RN", 23: "CE" };
export const ufDoIbge = (ibge) => UF_DO_IBGE[String(ibge || "").slice(0, 2)] || "PB";
export const estadoDe = (uf) => ESTADOS.find((e) => e.uf === uf) || ESTADOS[0];

const POR_UF = Object.fromEntries(
  Object.entries(MUNICIPIOS_REDE).map(([uf, lista]) => [uf, lista.map(([ibge, nome]) => ({ ibge, nome, uf }))])
);
export const municipiosDe = (uf) => POR_UF[uf] || [];
export const TODOS_MUNICIPIOS = ESTADOS.flatMap((e) => municipiosDe(e.uf));
