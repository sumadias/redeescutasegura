/* Rede de apoio da Paraíba, por município.
 *
 * Os dados vêm de src/data/redeApoioPB.json, gerado do banco da rede de apoio por
 * scripts/gerar_redeApoioPB.py (as regras do que entra estão lá). O arquivo é grande
 * e só é baixado quando uma tela precisa dele: `carregarRede()` antes de consultar.
 */
let dados = null;
let pedido = null;

export function carregarRede() {
  if (!pedido) {
    pedido = import("@/data/redeApoioPB.json")
      .then((m) => { dados = m.default; return true; })
      .catch((e) => { pedido = null; throw e; });
  }
  return pedido;
}

const GRATUITO = "Atendimento gratuito.";
/* código do banco -> categoria das telas, texto padrão, `geral` = não é especializado
   em violência contra a mulher */
const TIPOS = {
  DEAM: ["Delegacia / DEAM", "Registra a ocorrência e encaminha o pedido de medida protetiva à Justiça."],
  DELEGACIA: ["Delegacia comum", "Onde não há Delegacia da Mulher, a delegacia comum também registra a ocorrência e encaminha o pedido de medida protetiva."],
  SALA_LILAS: ["Perícia / Sala Lilás", "Espaço reservado para atender mulheres vítimas de violência."],
  IML: ["Perícia / Sala Lilás", "Faz o exame de corpo de delito, pedido pela delegacia."],
  CRAM: ["CRAM", `Apoio psicológico, social e jurídico para mulheres em situação de violência. ${GRATUITO}`],
  OPM: ["Órgão gestor", "Órgão público que cuida das políticas para as mulheres e orienta sobre os serviços da cidade."],
  LGBT: ["Centro de referência", `Orientação e acolhimento para a população LGBT. ${GRATUITO}`],
  OUTRO: ["Centro de referência", ""],
  DEFENSORIA: ["Defensoria", "Advogado público de graça, inclusive para pedir medida protetiva."],
  DEFENSORIA_MULHER: ["Defensoria", "Núcleo da Defensoria especializado nos direitos da mulher. Advogado público de graça."],
  MP_MULHER: ["Ministério Público", `Recebe denúncias de violência doméstica e pode pedir medida protetiva à Justiça. ${GRATUITO}`],
  MP: ["Ministério Público", `Recebe denúncias, inclusive de violência doméstica. ${GRATUITO}`, true],
  JUIZADO_MULHER: ["Justiça", "Cuida dos processos de violência doméstica e das medidas protetivas."],
  FORUM: ["Justiça", "Fórum da comarca.", true],
  OAB: ["OAB", "Ordem dos Advogados do Brasil.", true],
  PATRULHA_MP: ["Patrulha Maria da Penha", "Acompanha mulheres com medida protetiva. Em perigo imediato, ligue 190."],
  CREAS: ["CREAS", `Acompanha pessoas que sofreram violência ou tiveram direitos violados. ${GRATUITO}`],
  CRAS: ["CRAS", "Porta de entrada da assistência social: Cadastro Único, benefícios e encaminhamento para a rede de proteção."],
  ASSISTENCIA_SOCIAL: ["Assistência social", "Secretaria que cuida do CRAS, do CREAS e dos benefícios da cidade."],
  CENTRO_POP: ["Centro POP", "Atende pessoas em situação de rua."],
  ACOLHIMENTO_ADULTO: ["Acolhimento de adultos", "Acolhimento temporário de adultos e famílias."],
  HOSPITAL: ["Hospital", ""],
  MATERNIDADE: ["Hospital", "Maternidade."],
  PRONTO_ATENDIMENTO: ["UPA / Saúde", ""],
  CAPS: ["CAPS", "Cuidado em saúde mental pelo SUS."],
  SAUDE_MULHER: ["Saúde", "Serviço de saúde da mulher."],
  POLICLINICA: ["Saúde", ""],
  UBS: ["Posto de saúde", ""],
  SAUDE_INDIGENA: ["Posto de saúde", "Atende a população indígena."],
};

/* Canais que atendem o estado inteiro: aparecem em qualquer cidade. 180, 190 e 100
   já estão no alto da página. */
const CANAIS = [
  {
    id: "canal-alo-defensoria", categoria: "Defensoria", servico: "Alô, Defensoria",
    telefone: "(83) 3116-1020", horario: "segunda a sexta, 8h às 14h",
    descricao: "Orientação e agendamento com a Defensoria Pública, por telefone.",
  },
  {
    id: "canal-197", categoria: "Delegacia comum", servico: "Disque 197 — Polícia Civil",
    telefone: "197", horario: "Consultar por telefone",
    descricao: "Recebe denúncia sem você se identificar. Em perigo imediato, ligue 190.",
  },
].map((c) => ({ endereco: "", orientacao: "", sigiloso: false, local: false, ...c }));

/* Cadastros da equipe (API) que o banco também traz: vale a versão do banco. */
const JA_NO_BANCO = new Set([
  "6a4687c7c73da360ad49c274", "6a4687c7c73da360ad49c275", "6a4687c7c73da360ad49c276",
  "6a4687c7c73da360ad49c278", "6a4687c7c73da360ad49c279", "6a4687c7c73da360ad49c27a",
  "6a4687c7c73da360ad49c27b", "6a4687c7c73da360ad49c27c", "6a4687c7c73da360ad49c27e",
  "6a4687c7c73da360ad49c27f", "6a4687c7c73da360ad49c282", "6a4687c7c73da360ad49c283",
  "6a4687c7c73da360ad49c284", "6a4687c7c73da360ad49c285",
].map((id) => `loc-${id}`));

function doBanco(ibge) {
  return (dados?.[ibge] || []).map(([tipo, servico, endereco, telefone, horario, whatsapp, descricao, orientacao], i) => {
    const [categoria, padrao, geral] = TIPOS[tipo];
    return {
      id: `rede-${ibge}-${i}`,
      categoria,
      servico,
      endereco: endereco || "",
      telefone: telefone || "",
      horario: horario || (telefone ? "Consultar por telefone" : "Horário não informado"),
      whatsapp: whatsapp || "",
      descricao: [padrao, descricao].filter(Boolean).join(" "),
      orientacao: orientacao || "",
      geral: Boolean(geral),
      sigiloso: false,
      local: true,
    };
  });
}

/* Serviços do município: banco + o que só existe no cadastro da equipe + canais. */
export function servicosDaCidade(ibge, cadastrados = []) {
  if (!dados) return [];
  return [
    ...doBanco(ibge),
    ...cadastrados.filter((s) => s.cidadeIbge === ibge && !JA_NO_BANCO.has(s.id)),
    ...CANAIS,
  ];
}
