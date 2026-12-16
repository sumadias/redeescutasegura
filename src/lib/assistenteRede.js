/* Motor de respostas do assistente da Rede Escuta Segura.
 *
 * DECISÃO DE PROJETO: isto é determinístico, não é um modelo de linguagem.
 * O assistente só devolve dado que existe nos arquivos verificados — ele não
 * consegue inventar um telefone nem "lembrar" um endereço. Num serviço de
 * emergência, um número alucinado é pior que nenhuma resposta: a pessoa liga,
 * ninguém atende, e ela perde tempo que pode não ter.
 *
 * Quando não sabemos, dizemos que não sabemos e mandamos para o 180.
 */

import { MUNICIPIOS, SERVICOS_ESTADUAIS } from "@/data/redePB";
import { servicosDaCidade } from "@/lib/redeApoio";
import { TODOS_MUNICIPIOS } from "@/lib/estados";

export const TEXTO_SIGILO =
  "O endereço é sigiloso, por segurança. O acesso acontece por encaminhamento do CRAM, da DEAM ou da Justiça — ligue no número acima que elas fazem o encaminhamento.";

export function semAcento(t) {
  return String(t || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

/* ---------- detecção de cidade ---------- */
/* Nome escrito de um jeito só: sem acento, sem hífen e sem apóstrofo. */
const simples = (t) => ` ${semAcento(t).replace(/[^a-z0-9]+/g, " ").trim()} `;

/* Cidades cujo nome também é palavra do dia a dia ("sinto solidão", "guarda e custódia").
   Só valem com "em", "cidade de"..., com a sigla do estado ao lado, junto de um serviço
   ou sozinhas na mensagem. */
const PALAVRA_COMUM = new Set([
  "amparo", "aparecida", "areia", "assuncao", "conceicao", "conde", "congo", "desterro", "diamante", "emas",
  "esperanca", "imaculada", "lagoa", "lastro", "livramento", "logradouro", "malta", "marcacao", "passagem",
  "paulista", "pilar", "prata", "sobrado", "soledade", "serraria", "boa vista", "bom sucesso", "capim", "arara",
  "alianca", "barreiros", "bonito", "brejinho", "calcado", "capoeiras", "casinhas", "cedro", "condado", "correntes",
  "cortes", "custodia", "escada", "exu", "feira nova", "ferreiros", "flores", "floresta", "gameleira", "granito",
  "jaqueira", "lajedo", "machados", "moreno", "palmares", "panelas", "pedra", "pocao", "pombos", "primavera",
  "ribeirao", "solidao", "terezinha", "terra nova", "trindade", "triunfo", "venturosa", "vertentes", "vicencia",
  "alexandria", "barcelona", "cruzeta", "encanto", "equador", "grossos", "itau", "lajes", "lucrecia", "macau",
  "martins", "montanhas", "monte alegre", "parana", "passa e fica", "pendencias", "pureza", "touros", "varzea", "venha ver",
  "aurora", "barreira", "barro", "boa viagem", "caridade", "cascavel", "catarina", "cruz", "forquilha", "graca",
  "granja", "horizonte", "independencia", "iracema", "jardim", "madalena", "marco", "milagres", "morrinhos",
  "pereiro", "porteiras", "redencao", "salitre", "russas", "ouro branco", "campo grande", "santa maria",
  "sao joao", "sao jose", "sao pedro", "boa ventura", "mari",
]);

/* Como as pessoas chamam algumas cidades. */
const APELIDOS = {
  jaboatao: "2607901", itamaraca: "2607604", noronha: "2605459", acu: "2400208",
  campina: "2504009", jampa: "2507507",
};

const SERVICO = / (delegacia|deam|cram|cras|creas|defensoria|hospital|upa|posto|abrigo|servicos?|promotoria|forum|casa da mulher) /;
const LUGAR = [" em", " cidade de", " municipio de", " sou de", " delegacia de", " cram de", " cras de", " creas de",
  " defensoria de", " hospital de", " upa de", " promotoria de"];

const NOME_ESTADO = { PB: "paraiba", PE: "pernambuco", RN: "rio grande do norte", CE: "ceara" };
const NOMES = TODOS_MUNICIPIOS.map((m) => ({ m, n: simples(m.nome) }));

/* Todas as cidades que o texto pode estar citando. Vale o maior nome, para "Santa Rita"
   não virar "Santa Cruz" e "São José de Piranhas" não ser confundido com "São José".
   Há 20 nomes repetidos entre os estados (Santa Cruz existe em três): sem o estado no
   texto, devolve todas e o assistente pergunta qual é. */
export function cidadesCitadas(texto) {
  const t = simples(texto).replace(/ (no|neste|nesse|do|o|feliz|dia de|noite de|vespera de) natal /g, " ");
  if (!t.trim()) return [];
  const temServico = SERVICO.test(t);
  /* a sigla do estado, logo depois do nome: "Triunfo PE", "Santa Cruz (RN)" */
  const comSigla = ({ m, n }) => t.includes(`${n}${m.uf.toLowerCase()} `);
  const vale = (x) => {
    const { n } = x;
    if (!t.includes(n)) return false;
    if (!PALAVRA_COMUM.has(n.trim()) || t === n || comSigla(x)) return true;
    if (LUGAR.some((l) => t.includes(`${l}${n}`))) return true;
    return temServico && t.endsWith(n); /* "delegacia da mulher Bonito" */
  };
  let achados = NOMES.filter(vale);
  const apelido = Object.keys(APELIDOS).find((a) => t.includes(` ${a} `));
  const maior = Math.max(0, ...achados.map(({ n }) => n.length));
  achados = achados.filter(({ n }) => n.length === maior);
  if (!achados.length && apelido) return TODOS_MUNICIPIOS.filter((m) => m.ibge === APELIDOS[apelido]);
  /* dois nomes diferentes do mesmo tamanho: fica o que foi escrito primeiro */
  achados.sort((a, b) => t.indexOf(a.n) - t.indexOf(b.n));
  achados = achados.filter(({ n }) => n === achados[0].n);
  const doEstado = achados.filter((x) => comSigla(x) || t.includes(` ${NOME_ESTADO[x.m.uf]} `));
  return (doEstado.length ? doEstado : achados).map(({ m }) => m);
}

/* A cidade citada, quando não há dúvida. Entre homônimas, vale a que já estava na conversa. */
export function detectarCidade(texto, atual = null) {
  const l = cidadesCitadas(texto);
  return l.length === 1 ? l[0] : l.find((m) => m.ibge === atual?.ibge) || null;
}

/* Cidade de um cadastro da equipe, a partir do endereço. Os cadastros são só da Paraíba. */
export function cidadeDoCadastro(texto) {
  const t = semAcento(texto);
  let achado = null;
  for (const m of MUNICIPIOS) {
    const n = semAcento(m.nome);
    if (n.length > 3 && t.includes(n) && (!achado || n.length > semAcento(achado.nome).length)) achado = m;
  }
  return achado;
}

/* ---------- detecção de intenção ---------- */
const INTENCOES = [
  { id: "perigo",     re: /\b(socorro|agora|urgente|urgencia|emergencia|correndo perigo|ele esta aqui|vai me matar|me bater|batendo|arma|faca)\b/ },
  { id: "delegacia",  re: /\b(delegacia|deam|policia|boletim|b\.?o\.?|ocorrencia|denuncia(r)?|queixa|registrar)\b/ },
  { id: "abrigo",     re: /\b(abrigo|acolhimento|casa abrigo|sair de casa|nao tenho onde|onde ficar|lugar seguro|me esconder)\b/ },
  { id: "cram",       re: /\b(cram|centro de referencia|psicolog|apoio emocional|acompanhamento|conversar)\b/ },
  { id: "juridico",   re: /\b(defensoria|advogad|medida protetiva|protetiva|divorcio|pensao|guarda|justica|juridic|processo)\b/ },
  { id: "creas",      re: /\b(creas|cras|assistencia social|beneficio|auxilio|bolsa)\b/ },
  { id: "saude",      re: /\b(saude|hospital|upa|posto|medic|ferida|machucad|exame|gravid|aborto legal|caps|remedio)\b/ },
  { id: "mp",         re: /\b(ministerio publico|promotoria|promotor)\b/ },
  { id: "anonimo",    re: /\b(anonim|sem me identificar|nao quero dar meu nome|sigilo|denuncia anonima)\b/ },
  { id: "listar",     re: /\b(quais|todos|tudo|lista|servicos|onde tem|o que tem|ajuda em)\b/ },
];

const CATS = {
  delegacia: ["Delegacia / DEAM", "Patrulha Maria da Penha", "Delegacia comum"],
  abrigo: ["Abrigo"],
  cram: ["CRAM", "Casa da Mulher"],
  juridico: ["Defensoria"],
  creas: ["CREAS", "CRAS", "Assistência social"],
  mp: ["Ministério Público"],
  saude: ["UPA / Saúde", "Hospital", "CAPS", "Saúde", "Posto de saúde"],
};

const ROTULO_PERGUNTA = {
  delegacia: "Delegacia", abrigo: "Abrigo", cram: "Centro de referência", juridico: "Defensoria",
  creas: "Assistência social", mp: "Ministério Público", saude: "Saúde",
};

export function detectarIntencao(texto) {
  const t = semAcento(texto);
  for (const i of INTENCOES) if (i.re.test(t)) return i.id;
  return null;
}

/* ---------- montagem da resposta ---------- */

const ESTADUAL = (tel) => SERVICOS_ESTADUAIS.find((s) => String(s.telefone) === tel);

function cartaoEstadual(tel, titulo, descricao) {
  const s = ESTADUAL(tel);
  return {
    servico: titulo,
    categoria: "Atendimento estadual",
    telefone: tel,
    horario: s?.horario || "24h, todos os dias",
    endereco: "",
    descricao,
    sigiloso: false,
    estadual: true,
  };
}

const D_180 = () =>
  cartaoEstadual("180", "Central de Atendimento à Mulher", "Gratuito, 24h, funciona de qualquer telefone. Orienta, acolhe e diz para onde ir na sua região.");
const D_190 = () =>
  cartaoEstadual("190", "Polícia Militar", "Para perigo imediato. Peça socorro e informe seu endereço.");

/* Resposta principal. Devolve { texto, cartoes, sugestoes } */
export function responder(pergunta, contexto = {}) {
  const { cidadeAtual = null, cadastrados = [], semRede = false } = contexto;
  const citadas = cidadesCitadas(pergunta);
  const cidadeDita = detectarCidade(pergunta, cidadeAtual);
  const cidade = cidadeDita || cidadeAtual;
  const intencao = detectarIntencao(pergunta);

  /* 1. perigo imediato vem antes de qualquer outra coisa */
  if (intencao === "perigo") {
    return {
      texto:
        "Se você está em perigo agora, ligue **190**. É a polícia, atende na hora e vai até onde você estiver.\n\nSe conseguir, saia para um lugar com outras pessoas — casa de vizinho, comércio, rua movimentada. Você não precisa explicar nada para ligar.",
      cartoes: [D_190(), D_180()],
      sugestoes: cidade ? ["Onde fica a delegacia da mulher?", "Preciso de um lugar seguro"] : ["Qual a sua cidade?"],
      urgente: true,
    };
  }

  /* 2. o mesmo nome em mais de um estado: pergunta, não adivinha */
  if (!cidadeDita && citadas.length > 1) {
    return {
      texto: `Existe **${citadas[0].nome}** em mais de um estado. Qual é a sua?`,
      cartoes: [],
      sugestoes: citadas.map((m) => `${(CATS[intencao] && ROTULO_PERGUNTA[intencao]) || "Serviços"} em ${m.nome} - ${m.uf}`),
    };
  }

  /* 3. sem cidade não dá para responder rede local */
  if (!cidade) {
    return {
      texto:
        "Me diga a sua cidade que eu procuro os serviços mais perto de você. Pode escrever só o nome — por exemplo: *Campina Grande*, *Recife*, *Natal*, *Fortaleza*.\n\nSe preferir não dizer, o **180** atende o país inteiro e faz o encaminhamento.",
      cartoes: [D_180()],
      sugestoes: ["João Pessoa", "Recife", "Natal", "Fortaleza", "O que é medida protetiva?"],
    };
  }

  if (semRede) {
    return {
      texto: `Não consegui carregar a lista de **${cidade.nome}** agora. Ligue **180**: a central diz onde ir na sua região. Em perigo imediato, ligue **190**.`,
      cartoes: [D_180(), D_190()],
      cidade,
      sugestoes: [`Delegacia em ${cidade.nome}`, "O que é medida protetiva?"],
    };
  }

  const todos = servicosDaCidade(cidade.ibge, cadastrados);
  const daCidade = todos.filter((s) => s.local !== false);

  /* 4. denúncia anônima */
  if (intencao === "anonimo") {
    return {
      texto:
        "Você pode denunciar sem se identificar. O **180** e o **100** aceitam denúncia anônima — ninguém precisa saber que foi você.\n\nA denúncia anônima serve para acionar a rede. Se depois você quiser medida protetiva, aí sim vai precisar registrar ocorrência, e a Defensoria te acompanha nisso de graça.",
      cartoes: [D_180(), cartaoEstadual("100", "Disque Direitos Humanos", "Aceita denúncia anônima, 24h.")],
      sugestoes: [`Defensoria em ${cidade.nome}`, "O que é medida protetiva?"],
    };
  }

  /* 5. busca por categoria */
  const cats = CATS[intencao];
  if (cats) {
    const achados = todos
      .filter((s) => cats.includes(s.categoria) && s.local !== false)
      /* na ordem da lista de categorias: CREAS (especializado) antes do CRAS */
      .sort((x, y) => cats.indexOf(x.categoria) - cats.indexOf(y.categoria));

    if (achados.length) {
      const rotulo = {
        delegacia: achados[0].categoria === "Delegacia / DEAM" ? "delegacia" : "delegacia (a cidade não tem Delegacia da Mulher no nosso levantamento)",
        abrigo: "acolhimento",
        cram: "centro de referência",
        juridico: "atendimento jurídico gratuito",
        creas: "assistência social",
        mp: "Ministério Público",
        saude: "serviço de saúde",
      }[intencao];

      const extra =
        intencao === "abrigo"
          ? `\n\n${TEXTO_SIGILO}`
          : intencao === "juridico"
          ? "\n\nA Defensoria é gratuita. Você não precisa de advogado particular nem de dinheiro para pedir medida protetiva."
          : "";

      return {
        texto: `Em **${cidade.nome}** encontrei ${achados.length === 1 ? "esta opção" : `${achados.length} opções`} de ${rotulo}:${extra}`,
        cartoes: achados.slice(0, 6),
        cidade,
        sugestoes: sugestoesPara(cidade, todos, intencao),
      };
    }

    /* abrigo de mulheres não aparece na lista nem quando existe */
    if (intencao === "abrigo") {
      return {
        texto: `Os abrigos para mulheres têm endereço sigiloso, por segurança, e por isso não aparecem aqui.\n\nPara conseguir uma vaga, ligue **180** ou procure a delegacia, o **CREAS** ou o **CRAS** de **${cidade.nome}**. Eles fazem o encaminhamento. Em perigo imediato, ligue **190**.`,
        cartoes: [D_180(), ...todos.filter((s) => s.categoria === "CREAS").slice(0, 2)],
        cidade,
        sugestoes: sugestoesPara(cidade, todos, intencao),
      };
    }

    /* categoria pedida não existe na cidade: 180 e os canais que atendem todo o estado */
    return {
      texto: `**${cidade.nome}** não tem ${
        intencao === "delegacia" ? "delegacia da mulher própria"
        : intencao === "cram" ? "CRAM próprio"
        : "esse serviço"
      } no nosso levantamento — e isso é comum: nem toda cidade tem.\n\nVocê tem direito a ser atendida na **unidade de referência da sua região**. Ligue **180** que a central identifica qual é e te orienta sobre como chegar. O **CRAS** da sua cidade também faz esse encaminhamento.`,
      cartoes: [D_180(), ...todos.filter((s) => s.local === false && cats.includes(s.categoria))],
      cidade,
      sugestoes: sugestoesPara(cidade, todos, intencao),
    };
  }

  /* 6. lista geral da cidade */
  if (daCidade.length) {
    const especializados = daCidade.filter((s) =>
      ["Delegacia / DEAM", "CRAM", "Casa da Mulher", "Abrigo", "Defensoria", "CREAS", "Ministério Público", "Patrulha Maria da Penha"].includes(s.categoria) && !s.geral
    );
    const mostrar = especializados.length ? especializados : daCidade;
    return {
      texto: `Em **${cidade.nome}** temos ${daCidade.length} serviço${daCidade.length > 1 ? "s" : ""} no levantamento${
        especializados.length ? `, sendo ${especializados.length} especializado${especializados.length > 1 ? "s" : ""} em violência contra a mulher` : ""
      }. Os principais:`,
      cartoes: mostrar.slice(0, 6),
      cidade,
      sugestoes: sugestoesPara(cidade, todos, null),
    };
  }

  return {
    texto: `Ainda não tenho serviços cadastrados em **${cidade.nome}**. Não quer dizer que não exista — quer dizer que ainda não confirmamos em fonte oficial, e eu não publico o que não confirmei.\n\nLigue **180**: a central atende o país inteiro e te diz qual é a unidade de referência da sua região.`,
    cartoes: [D_180()],
    cidade,
    sugestoes: ["O que é medida protetiva?", "Quero denunciar sem me identificar"],
  };
}

/* nome repetido em outro estado leva a sigla junto, para a próxima pergunta não ficar em dúvida */
function sugestoesPara(cidade, todos, jaVisto) {
  const tem = (c) => todos.some((s) => s.categoria === c);
  const opcoes = [];
  const nome = cidadesCitadas(cidade.nome).length > 1 ? `${cidade.nome} - ${cidade.uf}` : cidade.nome;
  if (jaVisto !== "delegacia" && tem("Delegacia / DEAM")) opcoes.push(`Delegacia da mulher em ${nome}`);
  if (jaVisto !== "juridico" && tem("Defensoria")) opcoes.push(`Defensoria em ${nome}`);
  if (jaVisto !== "cram" && tem("CRAM")) opcoes.push(`CRAM em ${nome}`);
  if (jaVisto !== "abrigo") opcoes.push("Preciso de um lugar seguro");
  if (jaVisto !== "saude" && tem("UPA / Saúde")) opcoes.push(`Saúde em ${nome}`);
  opcoes.push("O que é medida protetiva?");
  return opcoes.slice(0, 4);
}

/* ---------- respostas informativas (sem depender de cidade) ---------- */
export const INFORMATIVOS = [
  {
    re: /\b(medida protetiva|protetiva)\b/,
    texto:
      "**Medida protetiva** é uma ordem da Justiça para o agressor se afastar de você — sair de casa, não chegar perto, não te procurar.\n\nComo conseguir:\n• Registre a ocorrência na delegacia (a DEAM, se a sua cidade tiver) e **peça a medida protetiva na hora**;\n• O juiz tem até **48 horas** para decidir;\n• É **gratuito** e você **não precisa de advogado**;\n• Se o agressor descumprir, ligue **190** — descumprir é crime.\n\nA Defensoria Pública acompanha você nisso sem cobrar nada.",
  },
  {
    re: /\b(lei maria da penha|meus direitos|que direito)\b/,
    texto:
      "A **Lei Maria da Penha** (Lei 11.340/2006) protege contra cinco tipos de violência: **física, psicológica, sexual, patrimonial e moral**.\n\nAlguns direitos seus:\n• Atendimento por policial mulher, quando você pedir;\n• Medida protetiva de urgência, sem custo e sem advogado;\n• Não ser obrigada a se encontrar com o agressor na delegacia ou na audiência;\n• Ser informada sobre a soltura ou prisão dele;\n• Manter o emprego se precisar se afastar por decisão judicial.",
  },
  {
    re: /\b(tipos de violencia|o que e violencia|isso e violencia)\b/,
    texto:
      "Violência não é só bater. A lei reconhece cinco formas:\n\n• **Física** — bater, empurrar, apertar, impedir de sair;\n• **Psicológica** — humilhar, ameaçar, controlar, isolar de família e amigos, fazer você duvidar da própria cabeça;\n• **Sexual** — forçar ato sexual, impedir contracepção, forçar gravidez ou aborto;\n• **Patrimonial** — destruir suas coisas, tomar seu dinheiro, seus documentos;\n• **Moral** — caluniar, difamar, expor sua intimidade.\n\nSe você se reconheceu em alguma, isso já é motivo suficiente para procurar ajuda.",
  },
  {
    re: /\b(quem (e )?voce|voce e (uma )?pessoa|robo|bot|humano)\b/,
    texto:
      "Sou um assistente automático da Rede Escuta Segura. Não sou uma pessoa e não guardo nada do que você escreve — esta conversa fica só no seu aparelho e some quando você fecha a página.\n\nEu só repasso informação que já foi conferida em fonte oficial. Se você quiser falar com **gente de verdade**, ligue **180** (24h) ou use o atendimento com profissional dentro do app.",
  },
  {
    re: /\b(esta conversa|voce grava|salva|guarda|seguro (falar|usar))\b/,
    texto:
      "Esta conversa **não é gravada** e **não sai do seu aparelho**. Não pedimos seu nome, não pedimos cadastro e não registramos o que você digita.\n\nSe alguém puder ver sua tela, use o botão **Sair rápido** no canto — ele troca a página na hora.",
  },
];

export function responderInformativo(pergunta) {
  const t = semAcento(pergunta);
  const achado = INFORMATIVOS.find((i) => i.re.test(t));
  if (!achado) return null;
  return { texto: achado.texto, cartoes: [], sugestoes: ["Serviços na minha cidade", "Quero denunciar sem me identificar"] };
}

export const SAUDACAO = {
  texto:
    "Oi. Eu ajudo a encontrar onde buscar apoio na Paraíba, em Pernambuco, no Rio Grande do Norte e no Ceará — delegacia da mulher, centro de referência, defensoria, saúde.\n\nMe diga **sua cidade** e o que você precisa. Se estiver em perigo agora, ligue **190**.\n\nEsta conversa não é gravada e não pede login.",
  cartoes: [],
  sugestoes: ["Serviços em Campina Grande", "Preciso de um lugar seguro", "O que é medida protetiva?", "Quero denunciar sem me identificar"],
};
