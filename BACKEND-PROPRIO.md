# Back-end próprio — o que mudou e como publicar

**Data:** 15/12/2026 · **Branch:** `rede-suas-dez2026`

## O que mudou

Até aqui o site ficava na HostGator, mas o **back-end era o Base44**: contas, Meu Espaço,
chat, agenda e o diretório de serviços eram lidos e gravados em `base44.app`. Agora tudo isso
roda num **back-end próprio em PHP + MySQL, na mesma conta da HostGator**, em
`https://redeescutasegura.com.br/api/`.

| Antes (Base44) | Agora (API própria) |
|---|---|
| Token de sessão no `localStorage` (roubável por XSS) | Cookie `HttpOnly` + `SameSite=Lax`; o JavaScript não lê |
| Regras de acesso configuradas no painel do Base44, fora do código | Regras no código (`public/api/lib/entidades.php`), testadas |
| Dados em texto no banco do Base44 | Diário, plano, cartas, salvos, chat e agenda **cifrados** (AES-256-GCM) |
| Endereço do abrigo exposto na API pública | Endereço de abrigo **nunca** é gravado nem devolvido |
| Qualquer visitante disparava e-mail para qualquer endereço | E-mail só com login, com limite diário |
| Chat do painel atendia como "Dra. Ana Beatriz" (demonstração) | Atende com o nome de quem está logado |
| 10 profissionais fictícios na tela de agendamento | Não migrados — a tela mostra "Nenhuma profissional disponível" |
| Papel de profissional dado no painel do Base44 | Bloco "Equipe com acesso ao painel" em `/admin/usuarias` |

As telas falam com `/api` por `src/api/apiClient.js` (`api.entities`, `api.auth`,
`api.integrations`). Não há mais nenhum pacote, variável ou chamada ao Base44 no projeto.

## Formação: cursos, mentorias e testes dos aplicativos (15/12/2026)

- Rotas em `public/api/lib/formacao.php`; as tabelas são criadas sozinhas na primeira chamada.
- Quem entra na sala (`/sala`): contas cujo e-mail está em um projeto ativo, e a administração. Quem decide é o servidor.
- Tudo se administra em `/admin/formacao`: projetos e participantes, cursos e aulas (YouTube ou texto), abrir mentorias, inscrições para teste.
- Curso novo nasce escondido e as mentorias nascem fechadas: o site diz "em preparação" até a equipe abrir.
- Nomes, e-mails e pedidos ficam cifrados. A inscrição para teste não manda e-mail: o convite é feito pela equipe.

## Como rodar localmente

```bash
npm run api        # back-end PHP local em 127.0.0.1:8787 (precisa de PHP 8.1+)
npm run dev        # site em localhost:5177, com /api apontando para o back-end local
npm run test:api   # 50 verificações de ponta a ponta (isolamento, cifra, papéis, senha...)
```

A configuração local fica em `scripts/api-dev/config.php` (fora do git, banco SQLite). Em
desenvolvimento os e-mails não saem da máquina: ficam em `scripts/api-dev/dados/emails.log`.

## Como publicar — ORDEM OBRIGATÓRIA

> Se o código for publicado **antes** do banco e da configuração existirem no servidor, o
> login e o Meu Espaço param para todo mundo (a API responde "Servidor sem configuração").
> O diretório da rede continua funcionando pelos arquivos versionados.

1. **PHP 8.1+** no domínio (em 15/12/2026 já estava em 8.3).
2. **Banco:** `apopyr59_redeescuta` (criado em 15/12/2026).
3. **Usuário do banco** `apopyr59_redeapi` — criado por quem administra a conta, com senha do
   gerador do cPanel, e ligado ao banco com todos os privilégios.
4. **Configuração** em `/home3/apopyr59/redeescutasegura-config.php` (fora da pasta pública,
   permissão 0600), a partir de `scripts/api-dev/config.exemplo.php`. Os únicos campos a
   preencher à mão são a senha do banco e o e-mail da administração (`admin_inicial`).
5. **Chave de criptografia:** não precisa criar. Na primeira execução o servidor gera
   `/home3/apopyr59/redeescutasegura-chave.key` (0600). **Baixe uma cópia de segurança** desse
   arquivo e guarde fora do servidor — sem ele os dados cifrados não abrem.
6. **Publicar** (push na `main`). Em ~5 min, conferir `https://redeescutasegura.com.br/api/saude`
   e `https://redeescutasegura.com.br/api/entidades/Servico` (este testa o banco).
7. **Criar a conta da administração** pelo site, com o e-mail de `admin_inicial`. Depois, em
   `/admin/usuarias`, dar o papel de profissional a quem atende.
8. (Recomendado) criar a caixa `nao-responda@redeescutasegura.com.br` e conferir SPF/DKIM em
   "Capacidade de entrega de e-mail", para o código de verificação não cair em spam.

## Contas e dados que já existem no Base44

- **Senhas não migram:** o Base44 não exporta senhas. Quem já tem conta precisa **criar de novo**
  (ou usar "Esqueci minha senha" depois de importada).
- **Dados do Meu Espaço** (diário, plano, cartas) só podem vir com a **exportação feita por você
  no painel do Base44**. Dá para importar depois, se houver usuárias reais com conteúdo.
- O **diretório** (29 serviços ativos verificados pela equipe) já foi migrado, sem endereço de abrigo.

## Depois de validar em produção (ações no painel do Base44)

1. Apagar o endereço e as coordenadas do registro *Casa de Acolhimento Sílvia Mariz Fernandes*,
   que continuam públicos na API do Base44 enquanto o app existir lá.
2. Desativar ou excluir o app no Base44, para não sobrar uma segunda cópia dos dados.

## Desfazer

Reverter o commit na `main` volta o site anterior em ~5 min. Os dados criados no back-end novo
ficam guardados no MySQL e não interferem na versão antiga.

## Pendências conhecidas

- O texto da Política de Privacidade ("Onde os dados ficam") foi atualizado para o novo arranjo
  — **pedir revisão jurídica (Victor)** antes de publicar.
- Quando o ADR-003 (casca do aplicativo) for integrado, os arquivos dele que importam
  `@/api/base44Client` precisam passar a importar `{ api }` de `@/api/apiClient`, e
  `src/lib/servicosDoMunicipio.js` precisa importar `SERVICOS_SUAS` e ter "CRAS" na relevância.
