# Rede Escuta Segura

[![Deploy](https://github.com/sumadias/redeescutasegura/actions/workflows/deploy.yml/badge.svg)](https://github.com/sumadias/redeescutasegura/actions/workflows/deploy.yml)
[![Site](https://img.shields.io/badge/site-redeescutasegura.com.br-7c3aed)](https://redeescutasegura.com.br)
[![PWA](https://img.shields.io/badge/PWA-instal%C3%A1vel-5a0fc8)](public/manifest.json)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)](LICENSE)

## In English

**Rede Escuta Segura** ("Safe Listening Network") is a free, open-source platform for women facing
violence in Northeast Brazil and for the professionals who support them. It is live at
[redeescutasegura.com.br](https://redeescutasegura.com.br), in Portuguese.

**The problem.** A woman who decides to seek help often does not know which service to go to, and
searching for one can leave traces on a phone her abuser checks. Official data exists, but it is
scattered across health, social assistance, police and justice sources.

**What it does**

- **Service directory:** 16,412 support services covering all 759 municipalities in Paraíba,
  Pernambuco, Rio Grande do Norte and Ceará, built mainly from official sources. No account needed.
- **Safety by design:** a quick-exit button, automatic lock after two minutes of inactivity in
  private areas, and shelter addresses that are never published.
- **Private space:** safety plan, mood diary and letters, encrypted at rest (AES-256-GCM).
- **Plain-language content**, and a panel for the professionals who provide care.

**Status.** A young project with one maintainer, started in July 2026. Help is welcome, especially with
data corrections, accessibility and new states: see [CONTRIBUTING.md](CONTRIBUTING.md).

**Stack.** React 18, Vite and Tailwind CSS on the front end; PHP 8.1+ and MySQL on the back end.
MIT license.

> This is support software, not an emergency service. In Brazil, call **190** (police) or **180**
> (women's helpline).

## Em português

Plataforma de acolhimento, orientação e encaminhamento para **mulheres em situação de violência
na Paraíba** — e para a rede de profissionais que as atende. No ar em
**[redeescutasegura.com.br](https://redeescutasegura.com.br)**.

> ⚠️ **Software de apoio, não serviço de emergência.** Em risco imediato: **190** (Polícia
> Militar) ou **180** (Central de Atendimento à Mulher).

## Por que existe

Mulher que decide buscar ajuda enfrenta três barreiras antes de qualquer atendimento: não sabe
que o que vive tem nome, não sabe a qual serviço recorrer, e não tem onde consultar isso sem
deixar rastro no aparelho que o agressor pode revisar.

A plataforma ataca as três — e faz da segurança de uso um requisito de arquitetura, não um
detalhe de interface.

## Segurança de uso vem antes de funcionalidade

| Salvaguarda | Implementação |
| --- | --- |
| **Saída rápida** | Botão presente em toda tela sensível: abandona a sessão e troca a página na hora — [`src/components/QuickExitButton.jsx`](src/components/QuickExitButton.jsx) |
| **Conta e tranca automática** | O conteúdo pessoal só abre com login e tranca depois de 2 minutos sem uso — [`src/components/TrancaPorInatividade.jsx`](src/components/TrancaPorInatividade.jsx) |
| **Sem vazamento de domínio** | Sair da conta não devolve a pessoa para um domínio de terceiro que denuncie o que ela usou |
| **Cache que expira de verdade** | O service worker é versionado com o SHA do commit no build; sem isso o navegador nunca reinstalaria o worker e o cache antigo permaneceria no aparelho |
| **LGPD explícita** | Páginas de privacidade e de dados pessoais escritas para a usuária, não para o jurídico — [`src/pages/site/MeusDados.jsx`](src/pages/site/MeusDados.jsx) |
| **Leitura simples** | Versão do conteúdo em linguagem acessível — [`src/pages/site/LeituraSimples.jsx`](src/pages/site/LeituraSimples.jsx) |

## Os quatro produtos em um repositório

**Site público** — o que é violência, direitos, documentos necessários, plano para os filhos,
orientação para quem está ajudando alguém, jogos educativos e leitura simples.

**App da usuária** (`src/pages/app`) — acolhimento, plano de segurança, mapa da rede de
proteção, meus direitos, apoio jurídico, agendamento, assistente, diário de emoções com
gráfico de humor, trilha de recomeço, cartas para mim, momento de calma e emergência.

**Painel da rede** (`src/pages/painel`) — para profissionais dos serviços: agenda, chat,
encaminhamentos, serviços, relatórios e mapa de calor das ocorrências.

**Administração** (`src/pages/admin`) — dashboard, gestão de usuárias e configuração.

## Dados da rede de proteção

A busca reúne **16.412 serviços nos 759 municípios** da Paraíba, de Pernambuco, do Rio Grande do Norte
e do Ceará. Não é preciso ter conta para usar. O formato dos dados está em
[CONTRIBUTING.md](CONTRIBUTING.md#como-os-dados-da-rede-são-organizados).

O mapa da rede usa **fontes oficiais** — cadastro do CNES cruzado com os equipamentos
especializados de atendimento à mulher e com os CRAS e CREAS do Censo SUAS (MDS). Levantamentos publicados de forma agregada estavam
desatualizados e incompletos para a Paraíba, e por isso não são usados como fonte primária.

## Stack

| Camada | Tecnologia |
| --- | --- |
| UI | React 18 + Vite |
| Estilo | Tailwind CSS + shadcn/ui (Radix) |
| App | PWA instalável, com service worker versionado |
| Backend | API própria em PHP 8.1+ (`public/api/`) com MySQL — sessão em cookie HttpOnly, dados pessoais cifrados (AES-256-GCM) |
| CI/CD | GitHub Actions → branch `deploy` → cron pull no cPanel |

## Arquitetura de publicação

```
push na main  →  GitHub Actions (npm ci + vite build)
              →  versiona o service worker com o SHA do commit
              →  força push do dist/ na branch deploy
              →  cron no cPanel faz git pull da branch deploy
              →  redeescutasegura.com.br atualizado
```

## Rodando localmente

Pré-requisitos: Node.js 22.13+ e PHP 8.1+ (com pdo_sqlite, openssl e mbstring).

```bash
npm install
cp scripts/api-dev/config.dev.exemplo.php scripts/api-dev/config.php
npm run api       # back-end local em 127.0.0.1:8787
npm run dev       # em outro terminal: site em localhost:5173
npm run test:api  # verificações de ponta a ponta da API
```

Publicação do back-end (banco, configuração fora da pasta pública, chave de criptografia):
veja [BACKEND-PROPRIO.md](BACKEND-PROPRIO.md).

```bash
npm run build     # build de produção em dist/
npm run preview   # serve o build local
npm run lint      # ESLint
```

## Contribuindo

Comece por [CONTRIBUTING.md](CONTRIBUTING.md): regras de segurança, como corrigir um dado, como rodar o
projeto e como levar para outro estado.

Alterações passam primeiro por validação em ambiente de desenvolvimento antes de ir ao ar.
Recurso novo entra como **adição** ao fluxo existente — o caminho que a usuária já conhece
não é redesenhado sem necessidade, porque quem chega em crise não tem margem para reaprender
a interface.

## Licença

[MIT](LICENSE) © Suzana Marques Dias.
