# Como contribuir

> **In English, in short.** Contributions are welcome in Portuguese or English. Most useful right now:
> corrections to the service directory (with an official source), accessibility, tests, and adapting
> the project to other Brazilian states. Never post shelter addresses, personal stories or real user
> data here: everything on GitHub is public. To run the project, follow the commands in
> ["Rodar no seu computador"](#rodar-no-seu-computador).

> ⚠️ **Precisa de ajuda agora?** Não escreva aqui: tudo no GitHub é público. Ligue **190** em perigo
> imediato ou **180** (Central de Atendimento à Mulher), de graça e 24 horas.

## Regras que não mudam

Quem usa a plataforma pode estar em risco. Por isso, estas regras valem para qualquer contribuição:

1. **Endereço de abrigo nunca é publicado.** Nem no código, nem nos dados, nem em um comentário.
2. **Nada de dado real de pessoa.** Use nomes e e-mails inventados em testes, exemplos e capturas de tela.
3. **Telefone e endereço só com fonte oficial.** Um dado errado manda uma mulher em risco para o lugar errado.
4. **A busca por ajuda não exige conta.** Só o espaço pessoal pede login.
5. **Nenhum rastreador.** Nada de ferramenta de análise, publicidade ou botão de rede social que
   acompanhe quem visita.
6. **A saída rápida continua em toda tela sensível**, sempre à vista e funcionando com a tecla Esc.
7. **Recurso novo é adição.** Não mude o caminho que a usuária já conhece sem combinar antes.

## Ajudar sem programar

**Achou um telefone ou endereço errado?** [Abra uma issue](https://github.com/sumadias/redeescutasegura/issues/new) com:

- o nome do serviço e a cidade;
- o que está errado e qual é o certo;
- o link da página oficial, ou a data em que você ligou e confirmou.

Se for sobre abrigo ou acolhimento sigiloso, **não abra issue**: escreva para
[contato@redeescutasegura.com.br](mailto:contato@redeescutasegura.com.br).

Também ajuda muito revisar os textos em linguagem simples e contar o que não funciona com leitor de
tela, só com o teclado ou em celular antigo.

## Falha de segurança

Não abra issue. Escreva para [contato@redeescutasegura.com.br](mailto:contato@redeescutasegura.com.br)
com o passo a passo para reproduzir. Não teste em contas de outras pessoas nem no site no ar: use a
cópia local descrita abaixo.

## Rodar no seu computador

Você precisa de:

- **Node.js 22.13 ou mais novo**
- **PHP 8.1 ou mais novo**, com `pdo_sqlite`, `openssl` e `mbstring` (no Windows: `winget install PHP.PHP.NTS.8.3`)

```bash
git clone https://github.com/sumadias/redeescutasegura.git
cd redeescutasegura
npm install
cp scripts/api-dev/config.dev.exemplo.php scripts/api-dev/config.php
```

Depois, em dois terminais:

```bash
npm run api    # back-end local em http://127.0.0.1:8787
npm run dev    # site em http://localhost:5173
```

Tudo fica na sua máquina: o banco é um arquivo SQLite, e nenhum e-mail é enviado. O código de
verificação do cadastro aparece em `scripts/api-dev/dados/emails.log`. Para entrar como
administração, crie a conta `admin@teste.local`.

### Antes de enviar

```bash
npm run lint
npm test            # regras dos dados da rede e tranca por inatividade
npm run build
npm run test:api    # contas, permissões e criptografia (com o "npm run api" ligado)
```

Os quatro precisam passar.

## Onde fica cada coisa

| Pasta | O que tem |
| --- | --- |
| `src/pages/site` | Site público |
| `src/pages/app` | Espaço da usuária |
| `src/pages/painel` | Painel das profissionais da rede |
| `src/pages/admin` | Administração |
| `src/components` | Peças reaproveitadas; `ui/` é a base do shadcn/ui |
| `src/lib` | Regras: busca da rede, assistente, estados e telefones |
| `src/data` | Dados e textos, incluindo os serviços por município |
| `public/api` | Back-end em PHP |
| `scripts` | Gerador dos dados, back-end de desenvolvimento e publicação |

O assistente **não usa inteligência artificial**: as respostas vêm de regras em
`src/lib/assistenteRede.js`, e os serviços vêm do banco de dados.

## Como os dados da rede são organizados

Há um arquivo por estado: `src/data/redeApoioPB.json`, `PE`, `RN` e `CE`. Cada um é um objeto em que a
chave é o código IBGE do município e o valor é a lista de serviços. Cada serviço é uma lista com até
oito posições, e as vazias do final são cortadas:

| Posição | Campo | Exemplo |
| --- | --- | --- |
| 0 | Tipo | `DEAM` |
| 1 | Nome | `Delegacia da Mulher de Exemplo` |
| 2 | Endereço | `Rua Exemplo, 10 — Centro` |
| 3 | Telefone (vários separados por ` / `) | `(83) 3333-0000 / (83) 3333-0001` |
| 4 | Horário | `24 horas` |
| 5 | WhatsApp | `(83) 90000-0000` |
| 6 | Descrição | `Atende: Exemplo, Modelo.` |
| 7 | Aviso | `Ligue antes de ir: o endereço pode ter mudado.` |

Os tipos aceitos e o texto de cada um estão em `TIPOS`, em `src/lib/redeApoio.js`. Os municípios ficam
em `src/data/municipiosRede.json`, como `[código IBGE, nome]`.

**Não edite esses arquivos à mão.** Eles são gerados por `scripts/gerar_redeApoio.py` a partir de um
banco que fica fora do repositório, e a sua mudança sumiria na próxima geração. Para corrigir um
serviço, abra uma issue.

## Levar para outro estado

O projeto tem licença MIT: você pode adaptar, com ou sem a nossa ajuda. Exemplo com Alagoas (`AL`,
cujo código IBGE começa com `27`):

1. **Dados:** crie `src/data/redeApoioAL.json` no formato acima.
2. **Municípios:** acrescente a lista `"AL"` em `src/data/municipiosRede.json`.
3. **Estado:** em `src/lib/estados.js`, acrescente `AL` em `ESTADOS` e `27: "AL"` em `UF_DO_IBGE`.
4. **Busca:** em `src/lib/redeApoio.js`, acrescente `AL` em `ARQUIVOS`, crie `CANAIS_AL` com os
   telefones que atendem o estado inteiro e inclua em `CANAIS`. A lista pode ser vazia, mas precisa existir.
5. **Assistente:** em `src/lib/assistenteRede.js`, acrescente `AL: "alagoas"` em `NOME_ESTADO`.
6. **Textos:** inclua o estado nas frases que citam os quatro atuais, em
   `src/components/RedeMunicipios.jsx` e `src/lib/assistenteRede.js`.
7. **Testes:** atualize a contagem de municípios em `src/lib/redeApoio.test.js`. Os outros testes
   já conferem telefone inválido e endereço de acolhimento no estado novo.

O mapa ainda é só da Paraíba.

**De onde tirar os dados.** O cadastro de estabelecimentos de saúde (CNES) e o Censo SUAS (CRAS e CREAS)
cobrem o país inteiro. Delegacias, Defensoria, Ministério Público e Justiça vêm dos sites oficiais de
cada estado. Telefone de cadastro de CNPJ não serve: pode ser o número particular de alguém.

Se quiser usar o gerador, ele lê `servicos_<UF>.csv` e `municipios.csv`, separados por ponto e vírgula.
As regras estão explicadas no começo do arquivo. Os ajustes em `AJUSTE` e `AJUSTE_VIZINHOS` são dos
quatro estados atuais, e o script para se algum deles não for encontrado: troque pelos seus.

## Enviar uma mudança

1. Para algo grande, abra uma issue antes, para combinar o caminho.
2. Faça um fork e crie uma branch a partir da `main`.
3. Faça uma mudança por vez, com uma mensagem que diga o que muda para quem usa.
4. Abra o pull request contando o que mudou, por que e como você testou. Se mexeu em tela, inclua
   imagens no celular e no computador.

Tudo o que entra na `main` vai direto para o site. Por isso, a mantenedora valida cada mudança em
ambiente de teste antes de aceitar.

Ao contribuir, você concorda que o seu código seja distribuído sob a [licença MIT](LICENSE).
