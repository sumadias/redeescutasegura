/* Cursos abertos e textos das páginas /cursos e /mentorias.
 *
 * CURSOS_GOV: título, instituição, carga horária e "inscrições abertas" lidos
 * na página oficial de cada curso em 15/12/2026. Ao revisar, conferir um por
 * um no site oficial e só então mudar CONFERIDO_EM.
 *
 * Os cursos da PRÓPRIA Rede não ficam aqui: a equipe cadastra no painel
 * (/admin/formacao) e eles vêm do servidor.
 */
export const CONFERIDO_EM = "15/12/2026";

export const TEMAS = {
  todos: "Todos",
  direitos: "Direitos e proteção",
  renda: "Dinheiro e renda",
  trabalho: "Trabalho e estudo",
  bem: "Bem-estar",
  rede: "Para quem atende mulheres",
};

const EVG = "https://www.escolavirtual.gov.br/curso/";
export const CURSOS_GOV = [
  ["Como prevenir o assédio e a violência contra a mulher", "IBEGESP", 24, 1452, "direitos"],
  ["O Protagonismo das Mulheres: atuação política em espaços de poder e decisão", "Ministério dos Direitos Humanos e Cidadania", 30, 1189, "direitos"],
  ["Educação Financeira Pessoal", "Banco Central do Brasil", 40, 1076, "renda"],
  ["Gestão de Finanças Pessoais", "Banco Central do Brasil", 20, 170, "renda"],
  ["Economia criativa, empreendedorismo e inovação", "Ministério da Cultura", 20, 849, "renda"],
  ["Gestão do Tempo e Produtividade", "Receita Federal do Brasil", 40, 468, "trabalho"],
  ["Autoconhecimento e Motivação", "Controladoria-Geral da União", 30, 765, "bem"],
  ["Violência baseada no gênero: qual a nossa responsabilidade como rede?", "UNFPA, Fundo de População da ONU", 10, 1440, "rede"],
  ["Violência de gênero contra mulheres e meninas: prevenção em três níveis", "Ministério dos Direitos Humanos e Cidadania", 30, 1204, "rede"],
  ["Escolas ON, Violências OFF: segurança online de meninas", "Serenas", 20, 1341, "rede"],
].map(([titulo, instituicao, horas, id, tema]) => ({ id, titulo, instituicao, horas, tema, link: EVG + id }));

export const PLATAFORMAS = [
  { nome: "Aprenda Mais", de: "Ministério da Educação", texto: "Cursos on-line abertos em várias áreas, sem tutor e com certificado para quem conclui.", link: "https://aprendamais.mec.gov.br/" },
  { nome: "Escola do Trabalhador 4.0", de: "Ministério do Trabalho e Emprego, com a Microsoft", texto: "Informática e tecnologia para trabalhar, do básico ao avançado.", link: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/qualificacao-profissional/caminho-digital" },
  { nome: "Mulheres Mil", de: "Ministério da Educação", texto: "Cursos presenciais de no mínimo 160 horas. As turmas anunciadas para novembro e dezembro de 2026 não incluem a Paraíba: acompanhe novas ofertas.", link: "https://www.gov.br/mec/pt-br/assuntos/ept/mulheres-mil" },
];

/* Os valores de id são os mesmos aceitos pelo servidor (public/api/lib/formacao.php). */
export const MENTORIA_TEMAS = [
  { id: "carreira", nome: "Primeiro emprego e carreira", texto: "Currículo, entrevista e volta ao trabalho.", quem: "protagonista" },
  { id: "negocio", nome: "Pequeno negócio", texto: "Tirar a ideia do papel, dar preço e vender.", quem: "amiga" },
  { id: "estudos", nome: "Estudos e vida digital", texto: "Voltar a estudar, escolher curso, usar o computador.", quem: "orientadora" },
];
export const MENTORIA_FORMATOS = [
  { id: "individual", nome: "Conversa individual", texto: "Você e uma mentora, por vídeo ou mensagem." },
  { id: "grupo", nome: "Grupo pequeno", texto: "Encontro on-line com outras participantes. Câmera opcional." },
];
export const MENTORIA_CONTATOS = [
  { id: "plataforma", nome: "Só por aqui, na plataforma", texto: "A resposta aparece na sua sala. Nada chega ao seu celular." },
  { id: "email", nome: "E-mail com assunto neutro", texto: "No e-mail da sua conta, sem citar o nome da Rede nem o tema." },
];
export const nomeDe = (lista, id) => lista.find((x) => x.id === id)?.nome || id;

export const semAcento = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
