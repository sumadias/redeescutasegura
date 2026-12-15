/* Cores do site, todas tiradas da logo: anel roxo, miolo lilás, coração rosa.
   Rosa forte (T.rosa) só para urgência e avisos. Os nomes verde/ambar ficaram
   por compatibilidade com as páginas antigas: hoje são roxo e rosa da logo. */

export const T = {
  roxo: "#5E45B0",
  roxoEscuro: "#46338F",
  roxoProfundo: "#46338F",
  roxoSuave: "#E6DEF8",
  roxoTinta: "#2E2352",

  rosa: "#B02E69",
  rosaSuave: "#FCEAF2",
  rosaTinta: "#8F2253",

  verde: "#46338F",
  verdeSuave: "#F4F0FB",
  ambar: "#B02E69",
  ambarSuave: "#FCEAF2",

  pagina: "#FAF8FE",
  cartao: "#FFFFFF",
  borda: "#D9CFF0",
  tinta: "#2E2352",
  texto: "#4F4570",
  apagado: "#5F5680",
};

/* Menu do topo: o que a pessoa vem fazer. "Buscar ajuda" abre a página de
   serviços, sem discar. O resto do site fica em NAV_MAIS (gaveta e rodapé). */
export const NAV = [
  { rotulo: "Buscar ajuda", href: "/emergencia" },
  { rotulo: "Orientação", href: "/orientacao" },
  { rotulo: "Cursos e aperfeiçoamento", href: "/cursos" },
  { rotulo: "Mentorias", href: "/mentorias" },
  { rotulo: "Aplicativos", href: "/aplicativos" },
];

export const NAV_MAIS = [
  { rotulo: "Jogos educativos", href: "/jogos" },
  { rotulo: "Sobre a Rede", href: "/sobre" },
  { rotulo: "Nossos projetos", href: "/projetos" },
  { rotulo: "Meu Espaço", href: "/app/meu-espaco" },
];

/* Contato institucional da Rede. Fica só no rodapé: não existe página nem item
   de menu "Contato", conforme combinado. Estes canais são para parcerias e
   imprensa — quem precisa de ajuda usa o 180 ou a página de Emergência. */
export const CONTATO = {
  email: "contato@redeescutasegura.com.br",
  instagram: "https://www.instagram.com/redeescutasegura/",
  instagramArroba: "@redeescutasegura",
};

/* Telefones públicos, os mesmos verificados que alimentam a /emergencia */
export const TELEFONES = [
  { numero: "180", nome: "Disque 180", sub: "Central de Atendimento à Mulher", para: "Orientação e denúncia" },
  { numero: "190", nome: "190", sub: "Polícia Militar", para: "Perigo agora" },
  { numero: "192", nome: "SAMU 192", sub: "SAMU", para: "Urgência de saúde" },
  { numero: "193", nome: "193", sub: "Corpo de Bombeiros", para: "Resgate" },
  { numero: "100", nome: "Disque 100", sub: "Disque Direitos Humanos", para: "Denúncia" },
];
