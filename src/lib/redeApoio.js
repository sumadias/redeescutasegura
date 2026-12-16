/* Rede de apoio da Paraíba, de Pernambuco, do Rio Grande do Norte e do Ceará, por município.
 *
 * Os dados vêm de src/data/redeApoio<UF>.json, gerados do banco da rede de apoio por
 * scripts/gerar_redeApoio.py (as regras do que entra estão lá). Os arquivos são grandes
 * e cada um só é baixado quando a tela precisa daquele estado: `carregarRede(uf)` antes
 * de consultar.
 */
import { ufDoIbge } from "@/lib/estados";

const ARQUIVOS = {
  PB: () => import("@/data/redeApoioPB.json"),
  PE: () => import("@/data/redeApoioPE.json"),
  RN: () => import("@/data/redeApoioRN.json"),
  CE: () => import("@/data/redeApoioCE.json"),
};
const dados = {};
const pedidos = {};

export function carregarRede(uf = "PB") {
  if (!pedidos[uf]) {
    pedidos[uf] = ARQUIVOS[uf]()
      .then((m) => { dados[uf] = m.default; return true; })
      .catch((e) => { delete pedidos[uf]; throw e; });
  }
  return pedidos[uf];
}

const GRATUITO = "Atendimento gratuito.";
/* código do banco -> categoria das telas, texto padrão, `geral` = não é especializado
   em violência contra a mulher */
const TIPOS = {
  DEAM: ["Delegacia / DEAM", "Registra a ocorrência e encaminha o pedido de medida protetiva à Justiça."],
  DELEGACIA: ["Delegacia comum", "Onde não há Delegacia da Mulher, a delegacia comum também registra a ocorrência e encaminha o pedido de medida protetiva."],
  DELEGACIA_TEMA: ["Delegacia comum", "Delegacia especializada no assunto que está no nome.", true],
  CASA_MULHER: ["Casa da Mulher", `Acolhe e orienta mulheres, inclusive em situação de violência. ${GRATUITO}`],
  PROCURADORIA_MULHER: ["Procuradoria da Mulher", "Setor da Câmara de Vereadores que ouve, orienta e encaminha mulheres."],
  CONSELHO_MULHER: ["Órgão gestor", "Conselho que acompanha as políticas para as mulheres."],
  NUCLEO_JURIDICO: ["Universidade", "Atendimento jurídico de universidade. Pergunte antes os dias e quem pode ser atendida."],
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
const CANAIS_PB = [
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
];
const CANAIS_PE = [
  {
    id: "canal-pe-ouvidoria-mp", categoria: "Ministério Público", servico: "Ouvidoria da Mulher do Ministério Público",
    telefone: "(81) 99316-2600", whatsapp: "(81) 99679-0221", horario: "Telefone: 8h às 14h. WhatsApp: 24 horas",
    descricao: "Recebe denúncia e pedido de medida protetiva.",
  },
  {
    id: "canal-pe-ouvidoria-estado", categoria: "Órgão gestor", servico: "Ouvidoria da Mulher de Pernambuco",
    telefone: "0800 281 8187 / (81) 3183-2963", whatsapp: "(81) 98885-0633", horario: "Consultar por telefone",
    descricao: "Orienta mulheres e recebe denúncias. Se não atender, ligue 180.",
  },
  {
    id: "canal-pe-197mulher", categoria: "Delegacia comum", servico: "197 Mulher, da Polícia Civil",
    telefone: "", horario: "Pela internet", site: "https://197mulher.pe.gov.br/app/",
    descricao: "Registro de ocorrência pela internet, sem sair de casa.",
  },
  {
    id: "canal-pe-disque", categoria: "Delegacia comum", servico: "Disque-Denúncia Pernambuco",
    telefone: "(81) 3421-9595", horario: "Consultar por telefone",
    descricao: "Recebe denúncia sem você se identificar. Em perigo imediato, ligue 190.",
  },
];
const CANAIS_RN = [
  {
    id: "canal-rn-sos", categoria: "Delegacia comum", servico: "SOS Mulher e Idoso",
    telefone: "0800 281 2336", horario: "24 horas",
    descricao: "Disque-denúncia do governo do estado. Em perigo imediato, ligue 190.",
  },
  {
    id: "canal-rn-virtual", categoria: "Delegacia comum", servico: "Delegacia Virtual",
    telefone: "", horario: "24 horas, pela internet", site: "https://delegaciavirtual.sinesp.gov.br/portal/",
    descricao: "Registro de boletim de ocorrência pela internet.",
  },
  {
    id: "canal-rn-181", categoria: "Delegacia comum", servico: "Disque-Denúncia 181, da Polícia Civil",
    telefone: "181", horario: "Consultar por telefone",
    descricao: "Recebe denúncia sem você se identificar. Em perigo imediato, ligue 190.",
  },
  {
    id: "canal-rn-127", categoria: "Ministério Público", servico: "Disque 127, do Ministério Público",
    telefone: "127", whatsapp: "(84) 99972-2389", horario: "Consultar por telefone",
    descricao: "Recebe denúncia e informa sobre os serviços do Ministério Público.", geral: true,
  },
];
const CANAIS_CE = [
  {
    id: "canal-ce-medida", categoria: "Delegacia comum", servico: "Medida Protetiva Virtual, da Polícia Civil",
    telefone: "", horario: "Pela internet", site: "https://mulher.policiacivil.ce.gov.br/solicitante",
    descricao: "Pedido de medida protetiva pela internet, sem sair de casa.",
  },
  {
    id: "canal-ce-129", categoria: "Defensoria", servico: "Alô Defensoria 129",
    telefone: "129", whatsapp: "(85) 98982-5576", horario: "8h às 17h",
    descricao: "Orientação e agendamento com a Defensoria Pública, por telefone.",
  },
  {
    id: "canal-ce-155", categoria: "Órgão gestor", servico: "Ouvidoria da Mulher do Ceará 155",
    telefone: "155 / (85) 3125-8913", horario: "Consultar por telefone",
    descricao: "Recebe denúncias e orienta mulheres. O 155 é gratuito.",
  },
  {
    id: "canal-ce-181", categoria: "Delegacia comum", servico: "Disque-Denúncia 181",
    telefone: "181", whatsapp: "(85) 3101-0181", horario: "Consultar por telefone",
    descricao: "Recebe denúncia sem você se identificar. Em perigo imediato, ligue 190.",
  },
];
const CANAIS = Object.fromEntries(
  Object.entries({ PB: CANAIS_PB, PE: CANAIS_PE, RN: CANAIS_RN, CE: CANAIS_CE }).map(([uf, lista]) => [
    uf, lista.map((c) => ({ endereco: "", orientacao: "", sigiloso: false, local: false, uf, ...c })),
  ])
);

/* Cadastros da equipe (API) que o banco também traz: vale a versão do banco. */
const JA_NO_BANCO = new Set([
  "6a4687c7c73da360ad49c274", "6a4687c7c73da360ad49c275", "6a4687c7c73da360ad49c276",
  "6a4687c7c73da360ad49c278", "6a4687c7c73da360ad49c279", "6a4687c7c73da360ad49c27a",
  "6a4687c7c73da360ad49c27b", "6a4687c7c73da360ad49c27c", "6a4687c7c73da360ad49c27e",
  "6a4687c7c73da360ad49c27f", "6a4687c7c73da360ad49c282", "6a4687c7c73da360ad49c283",
  "6a4687c7c73da360ad49c284", "6a4687c7c73da360ad49c285",
].map((id) => `loc-${id}`));

function doBanco(ibge, uf) {
  return (dados[uf]?.[ibge] || []).map(([tipo, servico, endereco, telefone, horario, whatsapp, descricao, orientacao], i) => {
    const [categoria, padrao, geral] = TIPOS[tipo];
    return {
      id: `rede-${ibge}-${i}`,
      categoria,
      servico,
      endereco: endereco || "",
      telefone: telefone || "",
      horario: horario || (telefone || whatsapp ? "Consultar por telefone" : "Horário não informado"),
      whatsapp: whatsapp || "",
      descricao: [padrao, descricao].filter(Boolean).join(" "),
      orientacao: orientacao || "",
      geral: Boolean(geral),
      sigiloso: false,
      local: true,
      uf,
    };
  });
}

/* Serviços do município: banco + o que só existe no cadastro da equipe + canais. */
export function servicosDaCidade(ibge, cadastrados = []) {
  const uf = ufDoIbge(ibge);
  if (!dados[uf]) return [];
  return [
    ...doBanco(ibge, uf),
    ...cadastrados.filter((s) => s.cidadeIbge === ibge && !JA_NO_BANCO.has(s.id)),
    ...CANAIS[uf],
  ];
}
