/* Aplicativos da Rede. Em 15/12/2026 os três estão só no teste interno da Play
 * Store: nunca escrever "baixe" enquanto isso não mudar. Os ids são os mesmos
 * aceitos pelo servidor (public/api/lib/formacao.php). */
export const APPS = [
  {
    id: "sos", nome: "SOS Agora", escolha: "Pedir socorro com um toque",
    resumo: "Um toque avisa as pessoas em quem você confia.",
    tela: "/imagens-apps/app-sos.jpg", icone: "/imagens-apps/icone-sos.jpg",
    alt: "Tela inicial do SOS Agora, com o botão vermelho de socorro no centro",
    pontos: [
      ["Avisa até três pessoas", "Por SMS e ligação, com a sua localização."],
      ["Trajeto Seguro", "Você diz a que horas chega. Se não confirmar, seus contatos são avisados."],
      ["Meus registros", "Relatos, fotos e áudios com data e hora, guardados no aparelho."],
    ],
    nota: "O SOS Agora avisa os seus contatos, não a polícia. Em perigo, ligue 190.",
  },
  {
    id: "rede", nome: "Rede Escuta Segura", escolha: "Encontrar ajuda e orientação",
    resumo: "Serviços da sua cidade, seus direitos e um espaço só seu.",
    tela: "/imagens-apps/app-rede.jpg", icone: "/imagens-apps/icone-rede.jpg",
    alt: "Tela inicial do aplicativo Rede Escuta Segura, com botões para ligar 190 e 180",
    pontos: [
      ["Ajuda sem cadastro", "Telefones e serviços por cidade, sem usar a sua localização."],
      ["Meu Espaço", "Diário, plano de segurança e cartas, com a sua conta."],
      ["Jogos educativos", "Para aprender a reconhecer situações de violência."],
    ],
    nota: "Não precisa esperar: a busca de ajuda já funciona aqui no site.",
    botao: ["Buscar ajuda agora", "/emergencia"],
  },
  {
    id: "dias", nome: "Entre Dias", escolha: "Cuidar da minha saúde",
    resumo: "Um diário de saúde para chegar à consulta com tudo anotado.",
    tela: "/imagens-apps/app-dias.jpg", icone: "/imagens-apps/icone-dias.jpg",
    alt: "Tela inicial do Entre Dias, com o botão Anotar meu dia e os remédios de hoje",
    pontos: [
      ["Anote em poucos toques", "Dor, ciclo, sono, humor e remédios."],
      ["Leve um resumo à consulta", "Você escolhe o que entra e imprime ou salva em PDF."],
      ["Fica só no seu aparelho", "Funciona sem internet e não envia suas anotações."],
    ],
    nota: "O Entre Dias não faz diagnóstico e não substitui a consulta.",
  },
];
