import { useEffect, useMemo, useState } from "react";
import { base44 } from "@/api/base44Client";
import { MUNICIPIOS } from "@/data/redePB";
import { SERVICOS_LOCAIS } from "@/data/redeSaudePB";
import { SERVICOS_ESPECIALIZADOS } from "@/data/redeEspecializadaPB";

/* Serviços de um município, reunidos das três fontes que o app usa:
 *
 *   1. rede especializada (DEAM, Defensoria, CREAS) — arquivo versionado
 *   2. rede de saúde (CNES) — arquivo versionado
 *   3. cadastro da equipe — entidade Servico no Base44
 *
 * Este módulo existe porque a tela "Buscar ajuda" do aplicativo mostra a mesma
 * informação que o mapa do site, com outro desenho. As regras de negócio não
 * podem divergir entre as duas, e a mais importante delas é o sigilo de
 * abrigo: casa de acolhimento NUNCA tem endereço exibido. Há um teste que
 * falha se essa regra cair.
 */

export const TIPOS_SIGILOSOS = ["casa_acolhimento"];

export const TEXTO_SIGILO =
  "Endereço sigiloso por segurança — acesso somente mediante encaminhamento do CRAM, DEAM ou da Justiça.";

const TIPO_ROTULO = {
  delegacia: "Delegacia / DEAM",
  casa_acolhimento: "Abrigo",
  cram: "CRAM",
  creas: "CREAS",
  upa: "UPA / Saúde",
  hospital: "Hospital",
  defensoria: "Defensoria",
  ministerio_publico: "Ministério Público",
  ong: "ONG / Coletivo",
  universidade: "Universidade",
  orgao_gestao: "Órgão gestor",
  pericia: "Perícia / Sala Lilás",
  policiamento: "Patrulha Maria da Penha",
};

/* Ordem de relevância para quem está em situação de violência: primeiro quem
   protege, depois quem orienta, depois quem cuida. */
const ORDEM = [
  "Delegacia / DEAM",
  "Patrulha Maria da Penha",
  "CRAM",
  "Abrigo",
  "Defensoria",
  "Ministério Público",
  "CREAS",
  "Perícia / Sala Lilás",
  "Hospital",
  "UPA / Saúde",
  "CAPS",
  "Saúde",
];

function posicao(categoria) {
  const i = ORDEM.indexOf(categoria);
  return i === -1 ? ORDEM.length : i;
}

function semAcento(t) {
  return String(t || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/* O cadastro guarda endereço em texto livre, sem código de município. A cidade
   é deduzida do endereço; em nome ambíguo vence o mais longo, para "Campina
   Grande" não ser confundida com "Campina". */
export function detectarCidade(texto, municipios = MUNICIPIOS) {
  const t = semAcento(texto);
  if (!t) return null;
  let achado = null;
  for (const m of municipios) {
    const n = semAcento(m.nome);
    if (n.length > 2 && t.includes(n)) {
      if (!achado || n.length > semAcento(achado.nome).length) achado = m;
    }
  }
  return achado;
}

/* Converte uma linha do cadastro no formato usado nas telas. O sigilo é
   aplicado aqui, uma vez só, antes de qualquer componente ver o endereço. */
export function normalizarCadastro(linha) {
  const sigiloso = TIPOS_SIGILOSOS.includes(linha.type);
  /* a cidade é detectada ANTES de o endereço ser substituído pelo aviso */
  const cidade = detectarCidade(`${linha.address || ""} ${linha.name || ""}`);
  return {
    id: `loc-${linha.id}`,
    categoria: TIPO_ROTULO[linha.type] || "Outros serviços",
    servico: linha.name,
    telefone: linha.phone || "",
    horario: linha.hours || "",
    descricao: linha.inclusion_notes || "",
    endereco: sigiloso ? TEXTO_SIGILO : linha.address || "",
    sigiloso,
    cidadeIbge: cidade ? cidade.ibge : null,
    local: true,
  };
}

export function ordenarPorRelevancia(lista) {
  return [...lista].sort((a, b) => posicao(a.categoria) - posicao(b.categoria));
}

/* Municípios que têm pelo menos um serviço em arquivo versionado. O cadastro
   do Base44 pode acrescentar outros depois que carregar. */
export function municipiosComServico() {
  const ibges = new Set([
    ...Object.keys(SERVICOS_ESPECIALIZADOS),
    ...Object.keys(SERVICOS_LOCAIS),
  ]);
  return MUNICIPIOS.filter((m) => ibges.has(m.ibge));
}

export function useServicosDoMunicipio(ibge) {
  const [cadastrados, setCadastrados] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let vivo = true;
    base44.entities.Servico.filter({ active: true })
      .then((linhas) => {
        if (!vivo) return;
        setCadastrados((linhas || []).map(normalizarCadastro));
      })
      .catch(() => {
        /* sem rede ou sem sessão: as fontes versionadas continuam valendo */
      })
      .finally(() => {
        if (vivo) setCarregando(false);
      });
    return () => {
      vivo = false;
    };
  }, []);

  const servicos = useMemo(() => {
    if (!ibge) return [];
    return ordenarPorRelevancia([
      ...(SERVICOS_ESPECIALIZADOS[ibge] || []),
      ...(SERVICOS_LOCAIS[ibge] || []),
      ...cadastrados.filter((s) => s.cidadeIbge === ibge),
    ]);
  }, [ibge, cadastrados]);

  return { servicos, carregando };
}
