/* Rede socioassistencial (SUAS) da Paraíba — CRAS e CREAS.
 *
 * FONTE OFICIAL: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS).
 * Microdados públicos "Dados Gerais" de CRAS e CREAS, publicados pelo próprio MDS em
 * https://github.com/Sagicad-MDS/censo-suas-2024 (planilha de CREAS atualizada em 29/04/2026).
 * Arquivo GERADO por script — não editar à mão; regerar a partir da fonte.
 *
 * REGRAS APLICADAS:
 * 1. Só entra o que está no cadastro oficial do MDS; nada inventado.
 * 2. Coordenadas do Censo NÃO são usadas (vêm sem separador decimal) — rota é pelo endereço.
 * 3. CREAS de Campina Grande ficam de fora: o cadastro da equipe (verificado em 02/07/2026)
 *    é mais recente. O Censo diverge dele no endereço (mesmos telefones) — ver nota de revisão.
 * 4. Tipo de logradouro dos CREAS vem codificado; só os códigos confirmados (Rua, Avenida,
 *    Rodovia) são traduzidos. Os demais aparecem só com o nome da via.
 *
 * Totais: 271 CRAS e 100 CREAS em 222 municípios.
 */

export const FONTE_SUAS = "Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS)";
export const DATA_SUAS = "Censo SUAS 2024 (publicado pelo MDS em 2026)";

export const SERVICOS_SUAS = {
 "2500106": [
  {
   "id": "suas-25001001247",
   "categoria": "CRAS",
   "servico": "CRAS Água Branca",
   "telefone": "(83) 99641-4767",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Trav. José Ferreira Moreno, s/n — José Benone — CEP 58748-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500205": [
  {
   "id": "suas-25002003581",
   "categoria": "CRAS",
   "servico": "CRAS Maria Margareth Lacerda",
   "telefone": "(83) 3499-1040",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua do Campo, s/n — Centro — CEP 58778-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500304": [
  {
   "id": "suas-25003000562",
   "categoria": "CRAS",
   "servico": "CRAS João Bosco Carneiro",
   "telefone": "(83) 99170-4842",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Apolonio Zenayde, 635 — Centro — CEP 58388-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25003020536",
   "categoria": "CRAS",
   "servico": "CRAS de Caiana dos Crioulos",
   "telefone": "(83) 99182-7757",
   "orientacao": "",
   "horario": "",
   "endereco": "Sítio Caiana dos Crioulos, s/n — Zona Rural — CEP 58388-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500403": [
  {
   "id": "suas-25004004146",
   "categoria": "CRAS",
   "servico": "CRAS Posto 01",
   "telefone": "(83) 98129-7812",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Mario Lima,s/N, s/n — Centro — CEP 58125-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500502": [
  {
   "id": "suas-12500300319",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Alagoinha Maria da Glória Aquino de Oliveira",
   "telefone": "(83) 99401-2466",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Projetada, s/n — Conjunto Prefeito Clócio Beltrão — CEP 58390-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25005004670",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referencia e Assistência Social",
   "telefone": "(83) 98801-5734",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Moura Filho, s/n — Centro — CEP 58390-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500536": [
  {
   "id": "suas-25005300432",
   "categoria": "CRAS",
   "servico": "CRAS Alcantil",
   "telefone": "(83) 3348-1212",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida São José, s/n — Centro — CEP 58460-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500577": [
  {
   "id": "suas-25005703914",
   "categoria": "CRAS",
   "servico": "CRAS de Algodao de Jandaira",
   "telefone": "(83) 99185-2374",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Conego Jose Rodrigues Fidelis, s/n — Centro — CEP 58399-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500601": [
  {
   "id": "suas-12500602428",
   "categoria": "CREAS",
   "servico": "CREAS Municipal de Alhandra",
   "telefone": "(83) 3142-7399",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vicente Pereira da Silva, s/n — Sem Número — Centro Alhandra — CEP 58320-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25006004455",
   "categoria": "CRAS",
   "servico": "CRAS Alhandra",
   "telefone": "(83) 3142-7399",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Claudionor Falsar, 147 — Centro — CEP 58320-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500734": [
  {
   "id": "suas-25007300536",
   "categoria": "CRAS",
   "servico": "CRAS - Amparo/PB",
   "telefone": "(83) 3305-0012",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vereador Cicero Soares, s/n — SN — Centro — CEP 58548-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500775": [
  {
   "id": "suas-25007797858",
   "categoria": "CREAS",
   "servico": "CREAS Regional Aparecida",
   "telefone": "(83) 99388-8941",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Santo Antonio, 88 — Centro — CEP 58823-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25007704509",
   "categoria": "CRAS",
   "servico": "CRAS Nossa Família",
   "telefone": "(83) 98125-0305",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Benedito de Sousa, s/n — Centro — CEP 58823-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500809": [
  {
   "id": "suas-12506300582",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Araçagi",
   "telefone": "(83) 3274-1575",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Deputado José Rocha, 299 — Santo Amaro — CEP 58270-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25008004975",
   "categoria": "CRAS",
   "servico": "CRAS - Tereza Cassiano dos Santos",
   "telefone": "(83) 3502-1113",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luiz Ferreira de Souza, s/n — Bela Vista — CEP 58270-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500908": [
  {
   "id": "suas-25009006499",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3369-2149",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Marísio Moreno, 1 — Centro — CEP 58396-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501005": [
  {
   "id": "suas-25010094780",
   "categoria": "CREAS",
   "servico": "CREAS de Araruna-PB",
   "telefone": "(83) 3373-1010",
   "orientacao": "",
   "horario": "",
   "endereco": "Getulio Vargas, s/n — Centro — CEP 58233-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25010004986",
   "categoria": "CRAS",
   "servico": "CRAS Araruna",
   "telefone": "(83) 3373-1010",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Professor Moreira, 252 — Centro — CEP 58233-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501104": [
  {
   "id": "suas-25011097834",
   "categoria": "CREAS",
   "servico": "CREAS Municipal",
   "telefone": "",
   "orientacao": "O telefone do cadastro oficial está incompleto. Confirme pela Secretaria de Assistência Social do município ou ligue 180.",
   "horario": "",
   "endereco": "Rua Aurelio de Figueiredo, 1030 — Jussara — CEP 58397-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25011001963",
   "categoria": "CRAS",
   "servico": "CRAS Areia",
   "telefone": "(83) 99971-9433",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Padre Chacon I, 470 — Centro — CEP 58397-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501153": [
  {
   "id": "suas-25011500259",
   "categoria": "CRAS",
   "servico": "CRAS Areia de Baraúnas",
   "telefone": "(83) 98838-5060",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Valdecir Sales, 201 — Centro — CEP 58732-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501203": [
  {
   "id": "suas-25012004394",
   "categoria": "CRAS",
   "servico": "CRAS /PAIF de Areial-PB",
   "telefone": "(83) 3368-1019",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Natanael Barbosa, S/N, s/n — Centro — CEP 58140-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501302": [
  {
   "id": "suas-25013096622",
   "categoria": "CREAS",
   "servico": "CREAS Aroeiras",
   "telefone": "(83) 3396-1020",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Dantas Sobrinho, 57 — Centro — CEP 58489-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25013015349",
   "categoria": "CRAS",
   "servico": "CRAS Aroeiras",
   "telefone": "(83) 3396-1020",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vicente Ferreira Lima, s/n — Centro — CEP 58489-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501351": [
  {
   "id": "suas-25013597880",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Assunção",
   "telefone": "(83) 3218-6666",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Altino Pereira Rodrigues, s/n — Centro — CEP 58685-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25013504421",
   "categoria": "CRAS",
   "servico": "CRAS Assunção",
   "telefone": "(83) 3466-1088",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Projetada, s/n — Próximo a PB 228 — CEP 58685-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501401": [
  {
   "id": "suas-25014097892",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Baia da Traição",
   "telefone": "(83) 3296-1635",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Cacique Daniel Santana, s/n — Casa Q40 L2000 — Centro — CEP 58295-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25014004052",
   "categoria": "CRAS",
   "servico": "Centro de Referência da Assistência Social - CRAS Centro",
   "telefone": "(83) 99844-9546",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Matias Freire, 2436 — Centro — CEP 58295-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501500": [
  {
   "id": "suas-12501503502",
   "categoria": "CREAS",
   "servico": "CREAS Centro de Referencia Especializada de Assistência Social - CREAS Municipal",
   "telefone": "(83) 3367-1016",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Monsenhor José Pereira Diniz, s/n — Centro — CEP 58220-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25015000752",
   "categoria": "CRAS",
   "servico": "CRAS Bananeiras",
   "telefone": "(83) 3367-1016",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Dr. Dionisio Maia, s/n — Centro — CEP 58220-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501534": [
  {
   "id": "suas-25015304971",
   "categoria": "CRAS",
   "servico": "CRAS Baraúna",
   "telefone": "(83) 3633-1070",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Mendes de Araújo, 152 — Centro — CEP 58188-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501609": [
  {
   "id": "suas-12513400808",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Barra de Santa Rosa",
   "telefone": "(83) 99196-6321",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Batista Leite, 38 — Tancredo Neves — CEP 58170-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25016003843",
   "categoria": "CRAS",
   "servico": "CRAS José Inácio Filho",
   "telefone": "(83) 99364-7736",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Severino Matias de Almeida, s/n — Centro — CEP 58170-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501575": [
  {
   "id": "suas-25015796056",
   "categoria": "CREAS",
   "servico": "CREAS Valdete Bezerra Costa Freires",
   "telefone": "(83) 98668-0926",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida João Pinto Sobrinho, 71 — Centro — CEP 58458-970",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25015732277",
   "categoria": "CRAS",
   "servico": "CRAS Manoelita Maria da Silva Ferreira",
   "telefone": "(83) 99832-9874",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Dona Elvira Amorim, 8 — Centro — CEP 58458-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501708": [
  {
   "id": "suas-12506000388",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Barra de São Miguel José Lúcio Moura",
   "telefone": "(83) 3358-1011",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Thomaz de Aquino, 382 — Centro — CEP 58483-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25017038802",
   "categoria": "CRAS",
   "servico": "CRAS - Floresta",
   "telefone": "(83) 98828-6456",
   "orientacao": "",
   "horario": "",
   "endereco": "Sítio Floresta, s/n — Área Rural — CEP 58483-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25017015570",
   "categoria": "CRAS",
   "servico": "CRAS Maria da Paz - Sede",
   "telefone": "(83) 3358-1005",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Pinto, s/n — Centro — CEP 58483-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501807": [
  {
   "id": "suas-12501801560",
   "categoria": "CREAS",
   "servico": "CREAS Bayeux",
   "telefone": "(83) 98665-9962",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Almeida, 145 — Sesi — CEP 58305-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25018037887",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social / Imaculada",
   "telefone": "(83) 3253-1849",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Doutor Gilvan Muribeca, 213 — Imaculada — CEP 58309-410",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25018003784",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social / Jardim Aeroporto",
   "telefone": "(83) 98603-5551",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Tabelião Severino Araújo, 216 — Jardim Aeroporto — CEP 58308-240",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25018003635",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social / Mário Andreazza",
   "telefone": "(83) 98728-6691",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José de Alencar, 34 — Mário Andreazza — CEP 58309-290",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25018003782",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social / Sesi",
   "telefone": "(83) 3253-3571",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Marechal Costa e Silva, 323 — Sesi — CEP 58307-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2501906": [
  {
   "id": "suas-12501903179",
   "categoria": "CREAS",
   "servico": "CREAS Belém",
   "telefone": "(83) 99824-3337",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Flávio Ribeiro, 96 — Centro — CEP 58255-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25019000523",
   "categoria": "CRAS",
   "servico": "CRAS Crentro de Referencia da Assistencia Social",
   "telefone": "(83) 99824-3337",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Flávio Ribeiro, 38 — Centro — CEP 58255-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502003": [
  {
   "id": "suas-25020015476",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referencia da Assistência Social - Francisco Edimilson Maia",
   "telefone": "(83) 3447-1056",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antônio Pedro, 13 — Miguel Batista — CEP 58895-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502052": [
  {
   "id": "suas-25020503376",
   "categoria": "CRAS",
   "servico": "CRAS — Casa das Famílias",
   "telefone": "(83) 3561-1037",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Alcino Vicente Egídio, s/n — Terreo — Centro — CEP 58922-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502102": [
  {
   "id": "suas-25021000760",
   "categoria": "CRAS",
   "servico": "CRAS Centro de Referencia da Assistencia Social Dep. Rômulo Jose de Gouveia",
   "telefone": "(83) 98101-4782",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Alvarenga Sobrinho, s/n — Vereador Luiz Lopes — CEP 58993-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502151": [
  {
   "id": "suas-25021532333",
   "categoria": "CRAS",
   "servico": "CRAS Boa Vista",
   "telefone": "(83) 3313-1100",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Valfrerdo Gomes, s/n — Centro — CEP 58123-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502201": [
  {
   "id": "suas-25022010139",
   "categoria": "CRAS",
   "servico": "CRAS Centro de Referencia de Assistencia Social Jose Arimateia de Brito Lira",
   "telefone": "(83) 99829-5275",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Pedro Carlos Moraes, 13 — Centro — CEP 58930-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502300": [
  {
   "id": "suas-25023002704",
   "categoria": "CRAS",
   "servico": "CRAS — Casa das Familias",
   "telefone": "(83) 3448-1154",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Av: Raimundo Gonçalves de Almeida S/N, s/n — Centro — CEP 58887-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502409": [
  {
   "id": "suas-25024005092",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3490-1658",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Prefeito Manoel Batista Leite, 20 — Centro — CEP 58960-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502508": [
  {
   "id": "suas-25025096172",
   "categoria": "CREAS",
   "servico": "CREAS Izaias Alves Monteiro",
   "telefone": "(83) 99189-1337",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Ivanilda Rodrigues Chagas, 121 — Centro — CEP 58450-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25025001501",
   "categoria": "CRAS",
   "servico": "CRAS Elvira Chagas Cavalcante",
   "telefone": "(83) 99177-1566",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Castro Alves, 77 — Bela Vista — CEP 58450-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502706": [
  {
   "id": "suas-25027000185",
   "categoria": "CRAS",
   "servico": "CRAS Alzira dos Santos Costa",
   "telefone": "(83) 3360-1230",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Paulo dos Santos, s/n — Conjunto Nova Esperança — CEP 58394-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502805": [
  {
   "id": "suas-25028005031",
   "categoria": "CRAS",
   "servico": "CRAS - Cícera Santina Dutra",
   "telefone": "(83) 3443-2291",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Luiz de Sousa, s/n — Conjunto Antônio Marques Mariz Maia — CEP 58890-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502904": [
  {
   "id": "suas-25029004829",
   "categoria": "CRAS",
   "servico": "CRAS - Centro Referencia da Assistencia Social - Brejo dos Santos",
   "telefone": "(83) 3440-1019",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Jose Ferreira de Sa, s/n — Alto do Cruzeiro — CEP 58880-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503001": [
  {
   "id": "suas-25030097548",
   "categoria": "CREAS",
   "servico": "CREAS Caaporã",
   "telefone": "(81) 98208-8620",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Arlindo Ricardo, 121 — Centro — CEP 58326-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25030038374",
   "categoria": "CRAS",
   "servico": "CRAS - Cupissura",
   "telefone": "(83) 99645-4501",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Do Rio, 110 — Cupissura — CEP 58326-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25030003853",
   "categoria": "CRAS",
   "servico": "CRAS Caaporã",
   "telefone": "(83) 98142-1478",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Elias Batista do Rego, 95 — Santo Antonio — CEP 58326-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503100": [
  {
   "id": "suas-25031000141",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referencia de Assistencia Social de Cabaceiras -PB",
   "telefone": "(83) 3356-1179",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida 04 de Junho, 415 — Centro — CEP 58480-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503209": [
  {
   "id": "suas-12503200432",
   "categoria": "CREAS",
   "servico": "CREAS Cabedelo",
   "telefone": "(83) 3250-3159",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Garoupa, s/n — Portal do Poço — CEP 58033-455",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25032004671",
   "categoria": "CRAS",
   "servico": "CRAS Recanto do Poço - Cabedelo",
   "telefone": "(83) 3250-3818",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Terezinha da Costa, 159 — Recanto do Poço — CEP 58105-069",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503308": [
  {
   "id": "suas-12503300726",
   "categoria": "CREAS",
   "servico": "CREAS Cachoeira dos Índios",
   "telefone": "(83) 3558-1050",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Ferreira de Lima, 19 — Antonio Joaquim de Oliveira — CEP 58935-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25033004439",
   "categoria": "CRAS",
   "servico": "CRAS Cachoeira dos Índios",
   "telefone": "(83) 3558-1050",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Ferreira de Lima, 19 — Matadouro — CEP 58935-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503407": [
  {
   "id": "suas-25034001214",
   "categoria": "CRAS",
   "servico": "CRAS — Iracy Cezar Xavier",
   "telefone": "(83) 98171-4137",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Presidente Castelo Branco, s/n — Próximo À Secretaria de Saúde — Centro — CEP 58730-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503506": [
  {
   "id": "suas-12501500389",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Cacimba de Dentro",
   "telefone": "(83) 3379-1147",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luiz Bonifacio, 43 — Centro — CEP 58230-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25035005100",
   "categoria": "CRAS",
   "servico": "CRAS Cacimba de Dentro",
   "telefone": "(83) 98134-7280",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Getúlio Vargas, 125 — Centro — CEP 58230-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503555": [
  {
   "id": "suas-25035500174",
   "categoria": "CRAS",
   "servico": "CRAS - Ivo de Almeida",
   "telefone": "(83) 99850-7895",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vereador Manoel de Almeida, s/n — Distrito de São Sebastião — CEP 58698-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503605": [
  {
   "id": "suas-25036004871",
   "categoria": "CRAS",
   "servico": "CRAS Caiçara",
   "telefone": "(83) 3370-1035",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Pessoa, s/n — Centro — CEP 58253-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503704": [
  {
   "id": "suas-12503703432",
   "categoria": "CREAS",
   "servico": "CREAS - Centro de Referência Especializado da Assistência Social Municipal",
   "telefone": "(83) 99166-1113",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Erenice Ferreira, 3 — Centro — CEP 58900-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25037000618",
   "categoria": "CRAS",
   "servico": "CRAS I João Rodrigues Alves",
   "telefone": "(83) 99407-5565",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vitória Bezerra, s/n — São Francisco — CEP 58900-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25037020118",
   "categoria": "CRAS",
   "servico": "CRAS II",
   "telefone": "(83) 99337-1557",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim Abilio Abrantes, s/n — Pio X — CEP 58900-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25037040383",
   "categoria": "CRAS",
   "servico": "CRAS III - Zona Leste",
   "telefone": "(83) 99318-7003",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Alberto Lopes Rodrigues, 130 — Vila Nova — CEP 58900-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503753": [
  {
   "id": "suas-25037502144",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referência de Assistência Socia",
   "telefone": "(83) 98154-7191",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Abrantes de Sales, s/n — Conjunto Felipe Vitoriano — CEP 58855-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503803": [
  {
   "id": "suas-25038015080",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referencia e Assistencia Social Casa da Familia",
   "telefone": "(83) 3284-1081",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Rita Valentim, s/n — Caja — CEP 58350-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2503902": [
  {
   "id": "suas-12512200618",
   "categoria": "CREAS",
   "servico": "CREAS Regional Camalau",
   "telefone": "(83) 99379-7524",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida São José, 1058 — S\\n — Centro — CEP 58530-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25039004610",
   "categoria": "CRAS",
   "servico": "CRAS - Camalaú/PB",
   "telefone": "(83) 3302-1013",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Cardoso, 58 — Centro — CEP 58530-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504009": [
  {
   "id": "suas-25040040059",
   "categoria": "CRAS",
   "servico": "CRAS Aluizio Campos",
   "telefone": "",
   "orientacao": "O telefone do cadastro oficial está incompleto. Confirme pela Secretaria de Assistência Social do município ou ligue 180.",
   "horario": "",
   "endereco": "Rua Geraldo Nogueira, s/n — Quadra W2 Modulo II — Aluizio Campos — CEP 58412-195",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040037773",
   "categoria": "CRAS",
   "servico": "CRAS Bodocongo",
   "telefone": "(83) 3333-2800",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Portugal, s/n — Bodocongo — CEP 58430-550",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040000823",
   "categoria": "CRAS",
   "servico": "CRAS Borborema",
   "telefone": "(83) 3335-9792",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel de Freitas Ramos, 218 — Cruzeiro — CEP 58414-315",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040035485",
   "categoria": "CRAS",
   "servico": "CRAS Galante",
   "telefone": "(83) 3317-1068",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maria da Costa Agra, 22 — Distrito de Galante — CEP 58100-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040000839",
   "categoria": "CRAS",
   "servico": "CRAS Jeremias",
   "telefone": "(83) 3310-6275",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Samuel Simoes, 481 — Jeremias — CEP 58404-225",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040000819",
   "categoria": "CRAS",
   "servico": "CRAS Jose Pinheiro",
   "telefone": "(83) 3310-6275",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Josino Agra, s/n — Jose Pinheiro — CEP 58100-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040000865",
   "categoria": "CRAS",
   "servico": "CRAS Liberdade",
   "telefone": "(83) 3331-6613",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Minas Gerais, 430 — Liberdade — CEP 58414-010",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040000843",
   "categoria": "CRAS",
   "servico": "CRAS Malvinas",
   "telefone": "(83) 3310-7060",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua das Quixabeiras, s/n — Malvinas — CEP 58432-593",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040037771",
   "categoria": "CRAS",
   "servico": "CRAS Pedregal",
   "telefone": "(83) 3310-7014",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Oscar Guedes de Moura, 35 — Conjunto dos Professores — Universitario — CEP 58429-073",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040034413",
   "categoria": "CRAS",
   "servico": "CRAS São José da Mata",
   "telefone": "(83) 3314-1963",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maria Salete de Castro Brasileiro, 98 — Nº 98 a/B — São José da Mata — CEP 58441-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25040020348",
   "categoria": "CRAS",
   "servico": "CRAS Três Irmãs",
   "telefone": "(83) 3310-7086",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Gaston de Oliveira Gonzaga, 335 — Três Irmãs — CEP 58423-533",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504033": [
  {
   "id": "suas-25040301284",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência da Assistência Social de Capim",
   "telefone": "(83) 3262-1160",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida São Sebastião, s/n — Centro — CEP 58287-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504074": [
  {
   "id": "suas-25040715091",
   "categoria": "CRAS",
   "servico": "CRAS Maria Marly Neves Jordao",
   "telefone": "(83) 3307-1107",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vereador José Clemente de Queiroz, 122 — Centro — CEP 58595-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504108": [
  {
   "id": "suas-25041004529",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referência de Assistência Social de Carrapateira",
   "telefone": "(83) 99984-7765",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Sebastião Vieira, 12 — Centro — CEP 58945-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504157": [
  {
   "id": "suas-25041534003",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3634-1045",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Projetada, s/n — Centro — CEP 58238-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504207": [
  {
   "id": "suas-12504200446",
   "categoria": "CREAS",
   "servico": "CREAS Maria Florentino do Espírito Santo",
   "telefone": "(83) 3427-1227",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Severino Tibúrcio, s/n — Centro — CEP 58715-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25042003173",
   "categoria": "CRAS",
   "servico": "CRAS Vanderlan Félix de Alencar",
   "telefone": "(83) 3427-1227",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Fausto de Souza, s/n — Centro — CEP 58715-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504306": [
  {
   "id": "suas-12504303128",
   "categoria": "CREAS",
   "servico": "CREAS Catolé do Rocha",
   "telefone": "(83) 99916-8965",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Américo Hermenegildo, 75 — Centro — CEP 58884-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25043000543",
   "categoria": "CRAS",
   "servico": "CRAS Catolé do Rocha",
   "telefone": "(83) 99612-6414",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Projetada, s/n — São Francisco — CEP 58884-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504355": [
  {
   "id": "suas-25043503627",
   "categoria": "CRAS",
   "servico": "CRAS Caturité",
   "telefone": "(83) 3345-1066",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Queiroga, 36 — Centro — CEP 58455-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504405": [
  {
   "id": "suas-12504400678",
   "categoria": "CREAS",
   "servico": "CREAS Conceição",
   "telefone": "(83) 3453-2268",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Prefeito João Fausto, 405 — Centro — CEP 58970-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25044003580",
   "categoria": "CRAS",
   "servico": "CRAS Conceição",
   "telefone": "(83) 3453-2640",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Unias Ramalho, 40 — Centro — CEP 58970-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504504": [
  {
   "id": "suas-25045002076",
   "categoria": "CRAS",
   "servico": "CRAS Condado",
   "telefone": "(83) 3438-1104",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José de Paula Leite, s/n — Centro — CEP 58714-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504603": [
  {
   "id": "suas-12504601265",
   "categoria": "CREAS",
   "servico": "CREAS Conde",
   "telefone": "(83) 99864-7648",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vereador Jonas Rodrigues de Souza, s/n — Centro — CEP 58322-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25046004805",
   "categoria": "CRAS",
   "servico": "CRAS Centro",
   "telefone": "(83) 98647-6553",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pedro José Alves, 42 — Jardim Recreio — CEP 58322-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25046038486",
   "categoria": "CRAS",
   "servico": "CRAS Gurugi",
   "telefone": "(83) 98647-7018",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Projetada, 1 — Ademário Régis — CEP 58322-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25046039851",
   "categoria": "CRAS",
   "servico": "CRAS Pousada",
   "telefone": "(83) 99375-2147",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Nossa Senhora de Fátima, s/n — Lot. Santa Marta — CEP 58322-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504702": [
  {
   "id": "suas-25047000593",
   "categoria": "CRAS",
   "servico": "CRAS Congo",
   "telefone": "(83) 3359-1100",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Jose Lucas Irmão, 76 — Centro — CEP 58535-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504801": [
  {
   "id": "suas-12504801745",
   "categoria": "CREAS",
   "servico": "CREAS Coremas",
   "telefone": "(83) 98140-9836",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Capitão Antônio Leite, 311 — Centro — CEP 58770-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25048001681",
   "categoria": "CRAS",
   "servico": "CRAS - Manoel Salviano de Souza",
   "telefone": "(83) 99834-1960",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Padre Gulherme Town, s/n — Centro — CEP 58770-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504850": [
  {
   "id": "suas-25048515189",
   "categoria": "CRAS",
   "servico": "CRAS Laura Almeida Neves",
   "telefone": "(83) 3306-1057",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Manoel José das Neves, 42 — Centro — CEP 58588-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2504900": [
  {
   "id": "suas-25049040279",
   "categoria": "CRAS",
   "servico": "CRAS Ivanise Cabral da Cunha",
   "telefone": "(83) 3113-4065",
   "orientacao": "",
   "horario": "",
   "endereco": "Praça dos Três Poderes, s/n — Centro — CEP 58337-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25049001503",
   "categoria": "CRAS",
   "servico": "CRAS Terezinha Viegas Brandão",
   "telefone": "(83) 98109-3513",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua da Mangaba, 25 — Centro — Conjunto Francisco Cunha — CEP 58337-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505006": [
  {
   "id": "suas-25050004427",
   "categoria": "CRAS",
   "servico": "CRAS Cubati",
   "telefone": "(83) 3385-1110",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Josivan Estevão, s/n — Centro — CEP 58167-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505105": [
  {
   "id": "suas-12505103377",
   "categoria": "CREAS",
   "servico": "CREAS Maria Violeta Barbosa de Souza",
   "telefone": "(83) 3372-2321",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Samaritana Maria Amalia de Castilho, 262 — Centro — CEP 58175-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25051012281",
   "categoria": "CRAS",
   "servico": "CRAS Joana Darc da Fonseca",
   "telefone": "(83) 3372-2385",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Ministro José Américo, s/n — 2025-03-07 17:06:08.213423 — Centro — CEP 58175-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505238": [
  {
   "id": "suas-25052300801",
   "categoria": "CRAS",
   "servico": "CRAS Cuité de Mamanguape",
   "telefone": "(83) 99389-0910",
   "orientacao": "",
   "horario": "",
   "endereco": "Sítio Inhaua, s/n — Centro — CEP 58289-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505204": [
  {
   "id": "suas-25052003614",
   "categoria": "CRAS",
   "servico": "CRAS Cuitegi",
   "telefone": "",
   "orientacao": "O telefone do cadastro oficial está incompleto. Confirme pela Secretaria de Assistência Social do município ou ligue 180.",
   "horario": "",
   "endereco": "Rua Sete de Setembro, 51 — Centro — Centro — CEP 58208-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505279": [
  {
   "id": "suas-25052700327",
   "categoria": "CRAS",
   "servico": "CRAS de Curral de Cima - PB",
   "telefone": "(83) 99314-9264",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Josefa Eugenia, s/n — Centro — CEP 58291-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505303": [
  {
   "id": "suas-25053031495",
   "categoria": "CRAS",
   "servico": "CRAS Curral Velho",
   "telefone": "(83) 99913-8290",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Deputado Balduino de Carvalho, s/n — Centro — CEP 58990-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505352": [
  {
   "id": "suas-25053500627",
   "categoria": "CRAS",
   "servico": "CRAS Damião",
   "telefone": "(83) 3635-1013",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Sao Jose, s/n — Centro — CEP 58173-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505402": [
  {
   "id": "suas-12505400964",
   "categoria": "CREAS",
   "servico": "CREAS Desterro",
   "telefone": "",
   "orientacao": "O telefone do cadastro oficial está incompleto. Confirme pela Secretaria de Assistência Social do município ou ligue 180.",
   "horario": "",
   "endereco": "Rua Julia de Goes, 33 — São Cristovão — CEP 58695-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25054004921",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3473-1171",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pedro Leite Ferreira, 165 — Centro — CEP 58695-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505600": [
  {
   "id": "suas-25056001742",
   "categoria": "CRAS",
   "servico": "CRAS Diamante",
   "telefone": "(83) 92001-6751",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Posidonio Jose da Costa, 216 — Centro — CEP 58994-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505709": [
  {
   "id": "suas-25057001999",
   "categoria": "CRAS",
   "servico": "CRAS Dona Inês",
   "telefone": "(83) 98157-9986",
   "orientacao": "",
   "horario": "",
   "endereco": "Praça Nivaldo Cândido de Araújo, 68 — Nova Conquista — CEP 58228-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505808": [
  {
   "id": "suas-25058010063",
   "categoria": "CRAS",
   "servico": "CRAS Oscar Batista",
   "telefone": "(83) 99161-6164",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Severino Simão Pessoa, s/n — Centro — CEP 58265-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505907": [
  {
   "id": "suas-25059000162",
   "categoria": "CRAS",
   "servico": "CRAS Beatriz Maria da Conceição",
   "telefone": "(83) 99993-1615",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antonio Lopes da Silva, 102 — Centro — CEP 58763-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506004": [
  {
   "id": "suas-12506003467",
   "categoria": "CREAS",
   "servico": "CREAS Esperança",
   "telefone": "(83) 3361-1226",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Monsenhor Palmeira, 668 — Centro — CEP 58135-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25060003833",
   "categoria": "CRAS",
   "servico": "CRAS Esperança",
   "telefone": "(83) 3361-1226",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Floriano Peixoto, 606 — Centro — CEP 58135-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506103": [
  {
   "id": "suas-12506103308",
   "categoria": "CREAS",
   "servico": "CREAS Fagundes",
   "telefone": "(83) 3393-1803",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Quebra Quilos, s/n — Centro — CEP 58487-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25061000455",
   "categoria": "CRAS",
   "servico": "CRAS — Josefa Ferreira Dantas",
   "telefone": "(83) 3393-1803",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Barbosa de Melo, s/n — Centro — CEP 58487-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506202": [
  {
   "id": "suas-25062006780",
   "categoria": "CRAS",
   "servico": "CRAS Olivia Azevedo Dantas",
   "telefone": "(83) 3636-1009",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Honorato Antônio Dantas, 13 — Centro — CEP 58195-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506251": [
  {
   "id": "suas-25062504143",
   "categoria": "CRAS",
   "servico": "CRAS Gado Bravo",
   "telefone": "(83) 3347-1823",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Severino Felipe da Silva, s/n — Rua Principal — Centro — CEP 58492-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506301": [
  {
   "id": "suas-25063094228",
   "categoria": "CREAS",
   "servico": "CREAS Guarabira-PB",
   "telefone": "(83) 98605-6672",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Des. Pedro Bandeira, 564 — Rosario — CEP 58200-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25063001108",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência da Assistência Social - Unidade I",
   "telefone": "",
   "orientacao": "O telefone do cadastro oficial está incompleto. Confirme pela Secretaria de Assistência Social do município ou ligue 180.",
   "horario": "",
   "endereco": "Rua João Alves de Oliveira, s/n — Cordeiro — CEP 58200-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25063020638",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência da Assistência Social - Unidade II",
   "telefone": "(83) 3271-2555",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Carlos Gomes, 7 — Centro — CEP 58200-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506400": [
  {
   "id": "suas-12506403544",
   "categoria": "CREAS",
   "servico": "CREAS Municipal de Gurinhém",
   "telefone": "(83) 99678-7662",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Largo do Mercado, s/n — Centro — CEP 58356-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25064004837",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 99674-6330",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Governador Flávio Ribeiro, 226 — Centro — CEP 58356-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506509": [
  {
   "id": "suas-25065000616",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referência de Assistência Social - Casa da Família - Gurjão - PB",
   "telefone": "(83) 3386-1085",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luis de Farias Gurjão, 58 — Centro — CEP 58670-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506608": [
  {
   "id": "suas-12506600958",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Ibiara",
   "telefone": "(83) 3454-1040",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim Lopes Ribeiro, 201 — Centro — CEP 58980-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25066002404",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referência de Assistência Social - CRAS/Ibiara - PB",
   "telefone": "(83) 98637-5308",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Santa Maria, 616 — Ibiarinha — CEP 58980-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2502607": [
  {
   "id": "suas-25026004416",
   "categoria": "CRAS",
   "servico": "CRAS Igaracy",
   "telefone": "(83) 99936-2119",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Honorato Pires, s/n — Centro — CEP 58775-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506707": [
  {
   "id": "suas-25067000204",
   "categoria": "CRAS",
   "servico": "CRAS Maria Joselandia",
   "telefone": "(83) 99604-1975",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antônio Gomes da Silva, s/n — Bairro Bela Vista — CEP 58745-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506806": [
  {
   "id": "suas-25068094500",
   "categoria": "CREAS",
   "servico": "CREAS Ingá",
   "telefone": "(83) 3394-1218",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Sebastião Inacio Monteiro, 24 — Bela Vista — CEP 58380-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25068005032",
   "categoria": "CRAS",
   "servico": "Centro de Referência de Assistência Sociial - CRAS",
   "telefone": "(83) 3394-1218",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Presidente Joao Pessoa, 33 — Centro — CEP 58380-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2506905": [
  {
   "id": "suas-12506901268",
   "categoria": "CREAS",
   "servico": "CREAS Itabaiana",
   "telefone": "(83) 99824-2425",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antônio Ananias, 105 — Centro — CEP 58360-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25069004391",
   "categoria": "CRAS",
   "servico": "CRAS Itabaiana",
   "telefone": "(83) 99824-2425",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Barbosa de Andrade, 95 — Campo do Náutico — CEP 58360-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507002": [
  {
   "id": "suas-12507003314",
   "categoria": "CREAS",
   "servico": "CREAS Municipal",
   "telefone": "(83) 99882-8518",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Ananias Conservas, s/n — Centro — CEP 58780-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25070003779",
   "categoria": "CRAS",
   "servico": "CRAS Itaporanga",
   "telefone": "(83) 3451-2712",
   "orientacao": "",
   "horario": "",
   "endereco": "Rodovia BR 361, 1 — Alto das Neves — CEP 58780-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507101": [
  {
   "id": "suas-12507103281",
   "categoria": "CREAS",
   "servico": "CREAS Itapororoca",
   "telefone": "(83) 98795-8020",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Padre João Madruga, s/n — Centro — CEP 58275-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25071004780",
   "categoria": "CRAS",
   "servico": "CRAS Itapororoca",
   "telefone": "(83) 3294-1099",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pe João Madruga, s/n — Centro — CEP 58275-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507200": [
  {
   "id": "suas-25072000987",
   "categoria": "CRAS",
   "servico": "CRAS Itatuba",
   "telefone": "(83) 3398-1278",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maurino Rodrigues de Andrade, 131 — Joaquim Florentim — CEP 58378-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507309": [
  {
   "id": "suas-25073000193",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social de Jacaraú",
   "telefone": "(83) 3295-1759",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Augusto Luna, 105 — Centro — CEP 58278-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507408": [
  {
   "id": "suas-25074000050",
   "categoria": "CRAS",
   "servico": "CRAS Jericó PB",
   "telefone": "(83) 3435-1089",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Lopes de Figueiredo, 110 — Centro — CEP 58830-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507507": [
  {
   "id": "suas-25075096156",
   "categoria": "CREAS",
   "servico": "CREAS / PAEFI I",
   "telefone": "(83) 3214-6053",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Desembargador José Peregrino, 72 — Centro — CEP 58013-500",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075097002",
   "categoria": "CREAS",
   "servico": "CREAS / PAEFI II - Pedro Gondim",
   "telefone": "(83) 3624-3484",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Otto Feio da Silveira, 465 — Pedro Gondin — CEP 58033-455",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075097088",
   "categoria": "CREAS",
   "servico": "CREAS / PAEFI III - Mangabeira",
   "telefone": "(83) 3214-1985",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Anisio Borges Monteiro de Melo, 89 — Mangabeira I — CEP 58056-240",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-12507502179",
   "categoria": "CREAS",
   "servico": "CREAS / PAEFI IV - Centro",
   "telefone": "(83) 3214-7985",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Frei Martinho, 324 — Jaguaribe — CEP 58015-100",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075003139",
   "categoria": "CRAS",
   "servico": "CRAS - Alto do Mateus",
   "telefone": "(83) 3214-6641",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luiz Pimentel Batista, s/n — Alto do Mateus — CEP 58090-250",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075003133",
   "categoria": "CRAS",
   "servico": "CRAS - Cristo Redentor / Rangel",
   "telefone": "(83) 3214-4912",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Universitário Rogério Benevides, 245 — Cristo Redentor — CEP 58071-790",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075003143",
   "categoria": "CRAS",
   "servico": "CRAS - Cruz das Armas",
   "telefone": "(83) 3214-5494",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Juiz Domingues Porto, 84 — Cruz das Armas — CEP 58085-090",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075038726",
   "categoria": "CRAS",
   "servico": "CRAS - Gervázio Maia",
   "telefone": "(83) 3218-9253",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Venâncio Gonçalves de Oliveira., 1087 — Gervásio Maia — CEP 58069-610",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075006305",
   "categoria": "CRAS",
   "servico": "CRAS - Gramame",
   "telefone": "(83) 3220-1210",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Telegrafista Geraldo Fagundes Araujo, s/n — Gramame — CEP 58051-990",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075036375",
   "categoria": "CRAS",
   "servico": "CRAS - Grotão",
   "telefone": "(83) 3214-3441",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Gomes de Oliveira, s/n — Funcionário II — CEP 58078-230",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075006289",
   "categoria": "CRAS",
   "servico": "CRAS - Ilha do Bispo",
   "telefone": "(83) 3214-5479",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Lopo Garro, s/n — Ilha do Bispo — CEP 58011-380",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075003142",
   "categoria": "CRAS",
   "servico": "CRAS - Mandacaru",
   "telefone": "(83) 3218-7814",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Alfredo José de Athaíde, s/n — Alto do Céu — CEP 58027-300",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075036369",
   "categoria": "CRAS",
   "servico": "CRAS - Mangabeira",
   "telefone": "(83) 3239-1677",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Comerciante Alfredo da Rocha, 1188 — Mangabeira — CEP 58056-140",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075036373",
   "categoria": "CRAS",
   "servico": "CRAS - Padre Zé",
   "telefone": "(83) 3214-2850",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Mandokeu Nacre, 974 — Padre Zé — CEP 58026-115",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075006297",
   "categoria": "CRAS",
   "servico": "CRAS - São José / Chatuba",
   "telefone": "(83) 3214-8588",
   "orientacao": "",
   "horario": "",
   "endereco": "Travessa São Gonçalo, 15 — São José — CEP 58034-050",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075039277",
   "categoria": "CRAS",
   "servico": "CRAS - Vale das Palmeiras",
   "telefone": "(83) 3218-9253",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antonio Gomes da Silveira, 15 — Cristo Redentor — CEP 58070-315",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25075003135",
   "categoria": "CRAS",
   "servico": "CRAS - Valentina de Figueiredo",
   "telefone": "(83) 3237-4680",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Alves Rodrigues, 28 — Valentina de Figueiredo — CEP 58063-210",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513653": [
  {
   "id": "suas-25136504359",
   "categoria": "CRAS",
   "servico": "CRAS Joca Claudino",
   "telefone": "(83) 99869-8256",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Ezequiel Duarte, 102 — Terreo — Centro — CEP 58928-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507606": [
  {
   "id": "suas-25076005007",
   "categoria": "CRAS",
   "servico": "CRAS Juarez Távora",
   "telefone": "(83) 3267-1072",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Abilio Domingos, s/n — Centro — CEP 58387-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507705": [
  {
   "id": "suas-25077096226",
   "categoria": "CREAS",
   "servico": "CREAS Agripino Matias",
   "telefone": "(83) 99384-8616",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Siqueira Campos, 300 — S/N — Centro — CEP 58660-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25077032889",
   "categoria": "CRAS",
   "servico": "CRAS Juazeirinho",
   "telefone": "(83) 99360-8449",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Terezinha da Silva Bento, s/n — S/N — Frei Damião — CEP 58660-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507804": [
  {
   "id": "suas-12507803554",
   "categoria": "CREAS",
   "servico": "CREAS Junco do Seridó",
   "telefone": "(83) 3464-1069",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Baulduino Guedes, 855 — Centro — CEP 58640-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25078039317",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência da Assistência Social - Maria de Sousa Freitas",
   "telefone": "(83) 3464-1069",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Balduíno Guedes, 885 — Centro — CEP 58640-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2507903": [
  {
   "id": "suas-25079000034",
   "categoria": "CRAS",
   "servico": "CRAS Juripiranga",
   "telefone": "(83) 3289-1051",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua São Gonçalo, s/n — Centro — CEP 58330-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508000": [
  {
   "id": "suas-25080000545",
   "categoria": "CRAS",
   "servico": "CRAS Analia Marques de Souza",
   "telefone": "(83) 3484-1152",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Alves Pereira, s/n — Centro — CEP 58750-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508109": [
  {
   "id": "suas-25081006121",
   "categoria": "CRAS",
   "servico": "CRAS Centro de Referência de Assistencia Social Lagoa - PB",
   "telefone": "(83) 99904-6075",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Isabel Pereira, s/n — Centro — CEP 58835-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508208": [
  {
   "id": "suas-25082003587",
   "categoria": "CRAS",
   "servico": "CRAS Lagoa de Dentro",
   "telefone": "(83) 3263-1046",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua São Bernardo, s/n — Centro — CEP 58250-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508307": [
  {
   "id": "suas-25083097874",
   "categoria": "CREAS",
   "servico": "CREAS Municipal Lagoa Seca",
   "telefone": "(83) 3366-1431",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Felix da Silva, 170 — Anacleto — CEP 58117-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25083004867",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3366-1011",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Abelardo Coutinho, 124 — Centro — CEP 58117-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508406": [
  {
   "id": "suas-25084001514",
   "categoria": "CRAS",
   "servico": "CRAS Maria do Carmo Mendes Sarmento",
   "telefone": "(88) 99704-5610",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Conjunto Ceap, s/n — Centro — CEP 58820-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508505": [
  {
   "id": "suas-25085004447",
   "categoria": "CRAS",
   "servico": "CRAS Maria Nazara de Sousa",
   "telefone": "(83) 3477-1042",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Presidente João Pessoa, 156 — Centro — CEP 58690-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508554": [
  {
   "id": "suas-25085514854",
   "categoria": "CRAS",
   "servico": "CRAS Logradouro",
   "telefone": "(83) 99393-8275",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Ananias Soares, s/n — Centro — CEP 58254-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508604": [
  {
   "id": "suas-12508600607",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Lucena Joana Maria de Mendonça",
   "telefone": "(83) 3293-1792",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Gomes, 223 — Bairro Novo — CEP 58315-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25086000059",
   "categoria": "CRAS",
   "servico": "CRAS Antonio Pedro da Silva",
   "telefone": "(83) 98803-2082",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maria Rita, s/n — Fagundes — CEP 58315-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508703": [
  {
   "id": "suas-12508703363",
   "categoria": "CREAS",
   "servico": "CREAS Mãe d'Água",
   "telefone": "(83) 3428-1000",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luís Furtado de Figueiredo, 44 — Centro — CEP 58740-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25087000047",
   "categoria": "CRAS",
   "servico": "CRAS Maria de Loudes Campos",
   "telefone": "(83) 3428-1126",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Gregoria Simoes, 14 — Centro — CEP 58740-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508802": [
  {
   "id": "suas-12513800949",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Malta Demolins Wanderley",
   "telefone": "(83) 3471-1178",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Baileau Dantas Wanderley, s/n — S/N — Centro — CEP 58713-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25088003365",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referência da Assistência Social de Malta-Pb",
   "telefone": "(83) 3471-1232",
   "orientacao": "",
   "horario": "",
   "endereco": "Travessa Dom José de Medeiros Delgado, s/n — Centro — CEP 58713-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2508901": [
  {
   "id": "suas-12508901273",
   "categoria": "CREAS",
   "servico": "CREAS Mamanguape",
   "telefone": "(83) 98895-9767",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Marques do Herval, 58 — Centro — CEP 58280-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25089004426",
   "categoria": "CRAS",
   "servico": "CRAS Mamanguape",
   "telefone": "(83) 98753-5230",
   "orientacao": "",
   "horario": "",
   "endereco": "Travessa Dr Ariosvaldo R. da Costa, 77 — Centro — CEP 58280-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509008": [
  {
   "id": "suas-25090097886",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Manaira",
   "telefone": "(83) 3458-1308",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim Alves do Nascimento, 70 — Centro — CEP 58995-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25090004677",
   "categoria": "CRAS",
   "servico": "CRAS - Participação e Cidadania",
   "telefone": "(83) 3458-1041",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joao Ferreira Rabelo, 114 — Centro — CEP 58995-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509057": [
  {
   "id": "suas-12509053336",
   "categoria": "CREAS",
   "servico": "CREAS Marcação",
   "telefone": "(83) 3625-1028",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida João Ferreira dos Santos, s/n — Centro — CEP 58294-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25090501324",
   "categoria": "CRAS",
   "servico": "CRAS Marcação",
   "telefone": "(83) 3625-1111",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Principal, 909 — Centro — CEP 58294-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509107": [
  {
   "id": "suas-25091094046",
   "categoria": "CREAS",
   "servico": "CREAS Mari",
   "telefone": "(83) 99631-9087",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Leopoldina Avelino de Paiva, 98 — Silvino Costa — CEP 58345-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25091000575",
   "categoria": "CRAS",
   "servico": "CRAS Mari",
   "telefone": "(83) 99807-0017",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Lourenço Assunção, 66 — Centro — CEP 58345-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509156": [
  {
   "id": "suas-25091501209",
   "categoria": "CRAS",
   "servico": "Centro de Referência da Assistência Social - CRAS - Marizópolis/PB",
   "telefone": "(83) 3544-1050",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Gomes de Araujo, s/n — Centro — CEP 58819-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509206": [
  {
   "id": "suas-25092004454",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3399-1010",
   "orientacao": "",
   "horario": "",
   "endereco": "Vila Nicolândia, s/n — Vila Nicolândia — Centro — CEP 58120-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509305": [
  {
   "id": "suas-25093003679",
   "categoria": "CRAS",
   "servico": "CRAS Mataraca",
   "telefone": "(83) 3297-1023",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Benedito Bezerra Falcao, s/n — Planalto II — CEP 58292-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509339": [
  {
   "id": "suas-25093301632",
   "categoria": "CRAS",
   "servico": "CRAS Matinhas",
   "telefone": "(83) 99972-0093",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco de Assis dos Anjos, 10 — SN — Centro — CEP 58128-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509370": [
  {
   "id": "suas-25093704535",
   "categoria": "CRAS",
   "servico": "CRAS Mato Grosso",
   "telefone": "(83) 3442-1110",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Gilmar José de Lima, 491 — Centro — CEP 58832-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509396": [
  {
   "id": "suas-25093994584",
   "categoria": "CREAS",
   "servico": "CREAS Maturéia",
   "telefone": "(83) 3474-1058",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida José Jerônimo, 530 — Centro — CEP 58737-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25093900977",
   "categoria": "CRAS",
   "servico": "CRAS Maturéia",
   "telefone": "(83) 3474-1014",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Gilson Dantas de Vasconcelos, s/n — Bela Vista — CEP 58737-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509404": [
  {
   "id": "suas-25094002141",
   "categoria": "CRAS",
   "servico": "CRAS Mogeiro",
   "telefone": "(83) 98211-8464",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Osvaldo da Silva, s/n — Sem Numero — Luiz Gonçalves de Lima — CEP 58375-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509503": [
  {
   "id": "suas-25095006250",
   "categoria": "CRAS",
   "servico": "CRAS Montadas",
   "telefone": "(83) 3381-1064",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antonio Verissimo de Souza, 59 — Centro — CEP 58145-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509602": [
  {
   "id": "suas-25096000573",
   "categoria": "CRAS",
   "servico": "CRAS Monte Horebe",
   "telefone": "(83) 3492-1032",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pedro Godim, 10 — Casa Terreo — Centro — CEP 58950-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509701": [
  {
   "id": "suas-12509700023",
   "categoria": "CREAS",
   "servico": "CREAS Monteiro - Felizardo Nunes Rafael",
   "telefone": "(83) 99690-7447",
   "orientacao": "",
   "horario": "",
   "endereco": "Rodovia Pb264, s/n — Vila Santa Maria — CEP 58500-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25097004814",
   "categoria": "CRAS",
   "servico": "CRAS Monteiro - Laura Alves de Sousa",
   "telefone": "(83) 99690-7536",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Projetada, s/n — Vila Santa Maria — CEP 58500-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509800": [
  {
   "id": "suas-25098001498",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referencia da Assistência Social/Mulungu_pb",
   "telefone": "(83) 3288-1026",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco de Aquino, 5 — Centro — CEP 58354-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2509909": [
  {
   "id": "suas-12509903264",
   "categoria": "CREAS",
   "servico": "CREAS Natuba",
   "telefone": "(83) 99821-8051",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Pessoa, 83 — Centro — CEP 58494-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25099002307",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3397-1042",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Presidente Epitácio Pessoa, 214 — Centro — CEP 58494-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510006": [
  {
   "id": "suas-12510003327",
   "categoria": "CREAS",
   "servico": "CREAS Centro de Referência Especializado de Assistência Social Nenira Pereira Lins",
   "telefone": "(81) 99717-3882",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antonio Maciel de Sousa, s/n — Francisco Mendes Campos — CEP 58817-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25100000532",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referência de Assistência Social Abdias Pereira",
   "telefone": "(83) 98116-3066",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vereador Antônio Gino Filho, s/n — Lindolfo Pires — CEP 58817-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510105": [
  {
   "id": "suas-25101004004",
   "categoria": "CRAS",
   "servico": "CRAS Centro de Refrencia da Assistencia Social",
   "telefone": "(83) 3374-1003",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Dário Ernesto dos Santos, s/n — Petrônio Figueiredo — CEP 58178-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510204": [
  {
   "id": "suas-25102000281",
   "categoria": "CRAS",
   "servico": "CRAS Nova Olinda",
   "telefone": "(83) 3459-1041",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Duque de Caxias, 18 — Centro — CEP 58798-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510303": [
  {
   "id": "suas-12510303436",
   "categoria": "CREAS",
   "servico": "CREAS Nova Palmeira PB",
   "telefone": "(83) 3638-1096",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maria da Conceiçao Gomes, s/n — Centro — CEP 58184-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25103004397",
   "categoria": "CRAS",
   "servico": "CRAS Nova Palmeira",
   "telefone": "(83) 3638-1096",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco das Chagas Burity, s/n — Centro — CEP 58184-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510402": [
  {
   "id": "suas-12507000361",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Olho D'agua",
   "telefone": "(83) 99398-9741",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Julho Minervino, 14 — Centro — CEP 58760-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25104011476",
   "categoria": "CRAS",
   "servico": "CRAS Olho d'Água",
   "telefone": "(83) 99805-8104",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida João Minervino de Carvalho, s/n — Centro — CEP 58760-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510501": [
  {
   "id": "suas-25105001424",
   "categoria": "CRAS",
   "servico": "CRAS Urbano",
   "telefone": "(83) 99121-5078",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Simao de Freitas, 1 — Centro — CEP 58160-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510600": [
  {
   "id": "suas-25106006093",
   "categoria": "CRAS",
   "servico": "CRAS Maria das Graças Nunes Melo",
   "telefone": "(83) 99988-4297",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Franklin Dantas, s/n — Centro — CEP 58560-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510659": [
  {
   "id": "suas-25106504520",
   "categoria": "CRAS",
   "servico": "CRAS Parari",
   "telefone": "(83) 3645-1021",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Tertulino Aires de Queiroz, 437 — Centro — CEP 58575-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510709": [
  {
   "id": "suas-25107002161",
   "categoria": "CRAS",
   "servico": "CRAS Passagem Velha",
   "telefone": "(83) 3478-3063",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Frei Damião de Bozano, 97 — Centro — CEP 58734-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510808": [
  {
   "id": "suas-12510800971",
   "categoria": "CREAS",
   "servico": "CREAS Patos",
   "telefone": "(83) 99159-4166",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pedro Benedito, s/n — São Sebastião — CEP 58706-410",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25108036535",
   "categoria": "CRAS",
   "servico": "CRAS Capitão Manoel Gomes",
   "telefone": "(83) 3421-5205",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Carlota César, 233 — Jardim Queiroz — CEP 58704-130",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25108030538",
   "categoria": "CRAS",
   "servico": "CRAS Geralda Medeiros",
   "telefone": "(83) 3421-7756",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Lima Campos, s/n — São Sebastião — CEP 58704-270",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25108001358",
   "categoria": "CRAS",
   "servico": "CRAS Mariana Alves de Oliveira",
   "telefone": "(83) 99159-6322",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Manoel Motta, s/n — Jatobá — CEP 58707-480",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25108006791",
   "categoria": "CRAS",
   "servico": "CRAS Severina Celestino",
   "telefone": "(83) 3423-1610",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim Criolo, 12 — Morro — CEP 58703-250",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2510907": [
  {
   "id": "suas-25109004119",
   "categoria": "CRAS",
   "servico": "CRAS Paulista",
   "telefone": "(83) 3445-1311",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim Félix de Medeiros, 1000 — Alto da Boa Vista — CEP 58860-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511004": [
  {
   "id": "suas-25110000887",
   "categoria": "CRAS",
   "servico": "CRAS — Casa das Famílias",
   "telefone": "(83) 3456-1012",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Claudino da Silva, 201 — Centro — CEP 58790-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511103": [
  {
   "id": "suas-25111002415",
   "categoria": "CRAS",
   "servico": "CRAS Pedra Lavrada",
   "telefone": "(83) 3375-4235",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Heronides Meira de Vasconcelos, s/n — Centro — CEP 58180-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511202": [
  {
   "id": "suas-25112093938",
   "categoria": "CREAS",
   "servico": "CREAS Pedras de Fogo",
   "telefone": "(81) 3635-1081",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joao Bosco do Nascimento, 225 — Mangueira — CEP 58328-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25112006760",
   "categoria": "CRAS",
   "servico": "CRAS Pedras de Fogo",
   "telefone": "(81) 98765-4966",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Fernando Cabral, 144 — Centro — CEP 58328-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512721": [
  {
   "id": "suas-25127204459",
   "categoria": "CRAS",
   "servico": "CRAS Pedro Régis",
   "telefone": "(83) 3295-1317",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Roseno, 221 — Centro — CEP 58273-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511301": [
  {
   "id": "suas-12511300624",
   "categoria": "CREAS",
   "servico": "CREAS - Clodoaldo Leite Brasilino",
   "telefone": "(83) 3452-2294",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Afonso Ventura, 309 — Ouro Branco — CEP 58765-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25113004672",
   "categoria": "CRAS",
   "servico": "CRAS João Mendes de Almeida",
   "telefone": "(83) 99650-7588",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Governador Virgilio Silva, s/n — Ouro Branco — CEP 58765-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511400": [
  {
   "id": "suas-25114096126",
   "categoria": "CREAS",
   "servico": "CREAS Picuí",
   "telefone": "(83) 3371-2221",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Av: Getúlio Vargas, 68 — Centro — CEP 58187-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25114000338",
   "categoria": "CRAS",
   "servico": "CRAS Limeira",
   "telefone": "(83) 3371-2443",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antônio Firmino de Macedo, s/n — Limeira — CEP 58187-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511509": [
  {
   "id": "suas-25115003910",
   "categoria": "CRAS",
   "servico": "CRAS Casa das Familias",
   "telefone": "(83) 3282-1053",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Severino Mouzinho de Brito, s/n — Serventia — CEP 58338-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511608": [
  {
   "id": "suas-25116003752",
   "categoria": "CRAS",
   "servico": "CRAS Pilões",
   "telefone": "(83) 3502-1119",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Noberto Baracuhy, 10 — Rua Principal — Centro — CEP 58393-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511707": [
  {
   "id": "suas-25117035013",
   "categoria": "CRAS",
   "servico": "CRAS Pilõezinhos",
   "telefone": "(83) 3627-1040",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Mundau, s/n — Conjunto Ezequiel Constantino — CEP 58210-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511806": [
  {
   "id": "suas-12511800834",
   "categoria": "CREAS",
   "servico": "CREAS Pirpirituba",
   "telefone": "(83) 3277-1108",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Padre José Dias, 287 — Centro — CEP 58213-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25118004673",
   "categoria": "CRAS",
   "servico": "CRAS Pirpirituba",
   "telefone": "(83) 98804-5370",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Belo Horizonte, s/n — Terreo — Caixa Dagua — CEP 58213-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2511905": [
  {
   "id": "suas-25119004694",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência da Assistência Social/PAIF",
   "telefone": "(83) 99166-7859",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Padre Ibiapino, s/n — Centro — CEP 58324-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25119037355",
   "categoria": "CRAS",
   "servico": "CRAS de Acaú",
   "telefone": "(83) 99166-7859",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Praia, s/n — Pontinha — CEP 58324-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512002": [
  {
   "id": "suas-12512003410",
   "categoria": "CREAS",
   "servico": "CREAS - PAEFI",
   "telefone": "(83) 99192-6256",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Professor João Rodrigues, 84 — Centro — CEP 58150-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25120011644",
   "categoria": "CRAS",
   "servico": "CRAS Pocinhos",
   "telefone": "(83) 99192-6256",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antônio Henrique de Albuquerque, 57 — Jardim Etelvina — CEP 58150-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512036": [
  {
   "id": "suas-12512033485",
   "categoria": "CREAS",
   "servico": "CREAS Poço Dantas",
   "telefone": "(83) 3562-1012",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Elisvaldo Carvalho de Almeida, s/n — Terreo — Centro — CEP 58933-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25120303375",
   "categoria": "CRAS",
   "servico": "CRAS — Casa das Famílias",
   "telefone": "(83) 3562-1012",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Helena Abrantes Ferreira, 24 — Terreo — Centro — CEP 58933-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512077": [
  {
   "id": "suas-12512073402",
   "categoria": "CREAS",
   "servico": "CREAS Municipal de Poço de José de Moura",
   "telefone": "(83) 99696-7519",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Anacleto de Andrade, 100 — Terreo — Centro — CEP 58908-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25120701018",
   "categoria": "CRAS",
   "servico": "CRAS de Poço de José de Moura",
   "telefone": "(83) 99847-3103",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Tirso Alves de Moura, 168 — Centro — CEP 58908-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512101": [
  {
   "id": "suas-12512100026",
   "categoria": "CREAS",
   "servico": "CREAS Pombal",
   "telefone": "(83) 99963-1909",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Pereira Fontes, 169 — Centro — CEP 58840-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25121004820",
   "categoria": "CRAS",
   "servico": "CRAS - Antonio de Oliveira Calado",
   "telefone": "(83) 99921-7813",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pedro Marques de Medeiros, 347 — Jardim Rogério — CEP 58840-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25121020600",
   "categoria": "CRAS",
   "servico": "CRAS Jose Alves Feitosa",
   "telefone": "(83) 99902-1055",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Santo Antonio, s/n — Pereiros — CEP 58840-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512200": [
  {
   "id": "suas-25122006641",
   "categoria": "CRAS",
   "servico": "CRAS - Edite de Sousa Barros",
   "telefone": "(83) 3390-1196",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Ananiano Ramos Galvão, s/n — Centro — Centro — CEP 58560-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512309": [
  {
   "id": "suas-12512300243",
   "categoria": "CREAS",
   "servico": "CREAS Municipal",
   "telefone": "(83) 3457-2351",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Coronel Marcal Florentino, 35 — Centro — CEP 58755-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25123004806",
   "categoria": "CRAS",
   "servico": "CRAS Princesa Isabel",
   "telefone": "(83) 3457-2351",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Acadêmico Dr José Severiano, 35 — Centro — CEP 58755-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512408": [
  {
   "id": "suas-25124001691",
   "categoria": "CRAS",
   "servico": "CRAS de Puxinanã",
   "telefone": "(83) 3380-1007",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Cristina Alves da Costa, s/n — Centro — CEP 58115-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512507": [
  {
   "id": "suas-12512502877",
   "categoria": "CREAS",
   "servico": "CREAS Queimadas",
   "telefone": "(83) 3392-2096",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Maia, 139 — Térreo — Centro — CEP 58475-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25125000473",
   "categoria": "CRAS",
   "servico": "CRAS Queimadas",
   "telefone": "(83) 3392-2266",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Nossa Senhora Aparecida, s/n — Correia Lima — CEP 58475-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512606": [
  {
   "id": "suas-25126003898",
   "categoria": "CRAS",
   "servico": "CRAS Quixaba",
   "telefone": "(83) 98112-8688",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Januncio Candeia, 1 — Centro — CEP 58733-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512705": [
  {
   "id": "suas-25127097862",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Remigio",
   "telefone": "(83) 99397-9783",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Idelfonso Jardelino da Costa, 129 — Centro — CEP 58398-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25127003698",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3364-1226",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Camilo Cirino, s/n — Centro — CEP 58398-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512754": [
  {
   "id": "suas-12512753468",
   "categoria": "CREAS",
   "servico": "CREAS Riachão do Bacamarte",
   "telefone": "(83) 99177-3258",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Senador Cabral, s/n — Centro — CEP 58382-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25127504116",
   "categoria": "CRAS",
   "servico": "CRAS Riachão do Bacamarte",
   "telefone": "(83) 99334-4143",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Senador Cabral, s/n — Centro — CEP 58382-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512762": [
  {
   "id": "suas-25127606805",
   "categoria": "CRAS",
   "servico": "CRAS Riachão do Poço",
   "telefone": "(83) 98769-8402",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joao Ferreira Alves, 222 — Centro — CEP 58348-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512788": [
  {
   "id": "suas-25127801139",
   "categoria": "CRAS",
   "servico": "CRAS Santo Antonio",
   "telefone": "(83) 3641-1056",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Coronel Demóstenes Barbosa, 299 — Centro — CEP 58465-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512804": [
  {
   "id": "suas-12504300382",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Riacho dos Cavalos",
   "telefone": "(83) 99382-5030",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim Vieira de Andrade, 5 — Centro — CEP 58870-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25128000607",
   "categoria": "CRAS",
   "servico": "CRAS Maria Cláudia Aquino Suassuna",
   "telefone": "(83) 3449-1273",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Trajano de Farias, s/n — Casa das Famílias — Jose Americo de Almeida — CEP 58870-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2512903": [
  {
   "id": "suas-25129094690",
   "categoria": "CREAS",
   "servico": "CREAS Rio Tinto",
   "telefone": "(83) 3206-0916",
   "orientacao": "",
   "horario": "",
   "endereco": "Manoel Gonçalves, s/n — Centro — CEP 58297-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25129004047",
   "categoria": "CRAS",
   "servico": "CRAS Rio Tinto",
   "telefone": "(83) 3206-0913",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Santa Elizabeth, s/n — Vila Regina — CEP 58297-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513000": [
  {
   "id": "suas-25130000871",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família D. Jandira",
   "telefone": "(83) 3424-1014",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Maciel de Souza, 124 — Proximo a Prefeitura — Centro — CEP 58650-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513109": [
  {
   "id": "suas-12513100374",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Salgado de São Felix",
   "telefone": "(83) 3280-1307",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Zacarias Paulo, s/n — Centro — CEP 58370-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25131015311",
   "categoria": "CRAS",
   "servico": "CRAS Salgado de São Félix",
   "telefone": "(83) 98110-1603",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Flávio Ribeiro Coutinho, s/n — Centro — CEP 58370-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513158": [
  {
   "id": "suas-25131597884",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Santa Cecilia",
   "telefone": "(83) 3642-1090",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Santa Cecília, 252 — Centro — CEP 58463-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25131505070",
   "categoria": "CRAS",
   "servico": "CRAS Santa Cecília",
   "telefone": "(83) 98142-4064",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Vitorino da Silva, 2 — Centro — CEP 58463-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513208": [
  {
   "id": "suas-12516200363",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Santa Cruz Francisco Sobreira de Oliveira",
   "telefone": "(83) 3536-1139",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Padre Joao Andriola, 70 — Centro — CEP 58824-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25132001717",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referencia de Assistencia Social Vitoria Antunes de Andrade",
   "telefone": "(83) 3536-1123",
   "orientacao": "",
   "horario": "",
   "endereco": "Conjunto Mauricio Gomes, s/n — Sao Francisco — CEP 58824-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513307": [
  {
   "id": "suas-25133001914",
   "categoria": "CRAS",
   "servico": "CRAS Santa Helena",
   "telefone": "(83) 3542-1121",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Josias Francisco Diniz, 468 — Centro — CEP 58925-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513356": [
  {
   "id": "suas-25133515383",
   "categoria": "CRAS",
   "servico": "CRAS de Santa Inês",
   "telefone": "(83) 3488-1023",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Marinho, s/n — Centro — CEP 58978-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513406": [
  {
   "id": "suas-12513403492",
   "categoria": "CREAS",
   "servico": "CREAS - Centro de Referencia Especializado da Assistência Social Heráclito Liberalino da Silva Nóbrega",
   "telefone": "(83) 98169-9830",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Brandão Cavalcante, s/n — Antiga Fundac — Centro — CEP 58600-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25134000951",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referencia da Assistencia Social de Santa Luzia",
   "telefone": "(83) 3461-2299",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Quiezinho Fernandes, s/n — Nossa Senhora de Fátima — CEP 58600-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513703": [
  {
   "id": "suas-12513700080",
   "categoria": "CREAS",
   "servico": "CREAS - PAEFI (MSE: LA-PSC)",
   "telefone": "(83) 3033-4679",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Mons. Rafael de Barros, 61 — Centro — CEP 58300-160",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25137004534",
   "categoria": "CRAS",
   "servico": "CRAS /PAIF - Santa Cruz",
   "telefone": "(83) 3229-1713",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Solon de Lucena, 420 — Santa Cruz — CEP 58301-170",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25137004537",
   "categoria": "CRAS",
   "servico": "CRAS/PAIF - Boa Vista",
   "telefone": "(83) 3229-1713",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Josefa Maria da Costa, 122 — Várzea Nova — CEP 58304-500",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25137004541",
   "categoria": "CRAS",
   "servico": "CRAS/PAIF - Jardim Planalto",
   "telefone": "(83) 3229-1713",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pastor Antõnio Inácio de Freitas, 142 — Popular — CEP 58401-610",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25137004542",
   "categoria": "CRAS",
   "servico": "CRAS/PAIF - Lerolândia",
   "telefone": "(83) 3229-1713",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antônio Dias, 62 — Lerolândia — CEP 58304-400",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25137004530",
   "categoria": "CRAS",
   "servico": "CRAS/PAIF - Marcos Moura",
   "telefone": "(83) 3229-1713",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pereira da Silva, 116 — Marcos Moura — CEP 58302-545",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25137004540",
   "categoria": "CRAS",
   "servico": "CRAS/PAIF - Masa",
   "telefone": "(83) 3229-1713",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maria Nazaré Cabral, 70 — Várzea Nova — CEP 58304-500",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25137004532",
   "categoria": "CRAS",
   "servico": "CRAS/PAIF - Odilândia",
   "telefone": "(83) 3229-1713",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Anaide Beiriz, 20 — Odilândia - Zona Rural — CEP 58304-600",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513802": [
  {
   "id": "suas-25138000052",
   "categoria": "CRAS",
   "servico": "CRAS — Santa Terezinha",
   "telefone": "(83) 3419-1011",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Faustino, s/n — Zona Urbana — Centro — CEP 58720-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513505": [
  {
   "id": "suas-25135003777",
   "categoria": "CRAS",
   "servico": "CRAS Santana de Mangueira",
   "telefone": "(83) 98891-6770",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Doutor Nelson Ribeiro Lopes, 102 — Frei Damiao — CEP 58985-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513604": [
  {
   "id": "suas-25136033011",
   "categoria": "CRAS",
   "servico": "CRAS Santana dos Garrotes",
   "telefone": "(83) 3485-1063",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Batista, s/n — Centro — CEP 58795-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513851": [
  {
   "id": "suas-25138503214",
   "categoria": "CRAS",
   "servico": "CRAS - Maria Anunciada Borges Santos - Santo André/PB",
   "telefone": "(83) 99639-2262",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Fenelon Medeiros, s/n — Centro — CEP 58675-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513927": [
  {
   "id": "suas-25139202048",
   "categoria": "CRAS",
   "servico": "CRAS — Centro de Referencia de Assistência Social São Bentinho-PB",
   "telefone": "(83) 99900-8925",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Raimundo Inacio de Almeida, s/n — Francisco Pereira Vieira — CEP 58857-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513901": [
  {
   "id": "suas-12513903384",
   "categoria": "CREAS",
   "servico": "CREAS - Centro de Referencia Especilizado da Assistencia Social",
   "telefone": "(83) 98184-0560",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Ana Paulina da Silva, 555 — Loteamento Portal — CEP 58865-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25139040275",
   "categoria": "CRAS",
   "servico": "CRAS Janaina Aires da Costa Félix Dantas",
   "telefone": "(83) 98153-8286",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Soares de Almeida, s/n — São Bentinho — CEP 58865-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25139001685",
   "categoria": "CRAS",
   "servico": "CRAS Maria das Neves da Silva",
   "telefone": "(83) 98147-8396",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Sales de Oliveira, s/n — Loteamento Portal — CEP 58865-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513968": [
  {
   "id": "suas-25139600439",
   "categoria": "CRAS",
   "servico": "CRAS Vicente Paulo de Souza",
   "telefone": "(83) 98124-4956",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Francisco de Sousa, s/n — Não Há — Centro — CEP 58853-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513943": [
  {
   "id": "suas-25139437607",
   "categoria": "CRAS",
   "servico": "CRAS - Beatriz Maria de Sousa Santos",
   "telefone": "(83) 3357-1116",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Augusto Fernandes Oliveira, s/n — Centro — CEP 58485-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2513984": [
  {
   "id": "suas-25139804982",
   "categoria": "CRAS",
   "servico": "CRAS Severina Maria da Conçeição",
   "telefone": "(83) 3545-1015",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Seledon Pereira Lopes, s/n — Centro — CEP 58818-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514008": [
  {
   "id": "suas-25140015237",
   "categoria": "CRAS",
   "servico": "CRAS São João do Cariri",
   "telefone": "(83) 99637-1366",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Lourival Ramos, s/n — Centro — CEP 58590-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2500700": [
  {
   "id": "suas-12500703473",
   "categoria": "CREAS",
   "servico": "CREAS - Centro de Referência Especializado de Assistência Social - CREAS de São João do R",
   "telefone": "(83) 99676-5579",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Projetada, s/n — Centro — CEP 58910-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25007003825",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social de São João do Rio do Peixe -",
   "telefone": "(83) 3535-2511",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Laurênio Firmeza, s/n — Centro — CEP 58910-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514107": [
  {
   "id": "suas-25141004678",
   "categoria": "CRAS",
   "servico": "CRAS São João do Tigre",
   "telefone": "(83) 99604-3961",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Pedro Tutu Sobrinho, s/n — Centro — CEP 58520-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514206": [
  {
   "id": "suas-25142006036",
   "categoria": "CRAS",
   "servico": "CRAS São José da Lagoa Tapada",
   "telefone": "(83) 3538-1162",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Padre Izidro, s/n — Centro — CEP 58815-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514305": [
  {
   "id": "suas-25143094590",
   "categoria": "CREAS",
   "servico": "CREAS São José de Caiana",
   "telefone": "(83) 3489-1101",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Anatalício Lopes, 17 — Centro — CEP 58784-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25143004836",
   "categoria": "CRAS",
   "servico": "CRAS São José de Caiana",
   "telefone": "(83) 3489-1144",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Anatalício Lopes, s/n — Centro — CEP 58784-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514404": [
  {
   "id": "suas-25144001030",
   "categoria": "CRAS",
   "servico": "CRAS São José de Espinharas",
   "telefone": "(83) 98106-3463",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Adonias Rogrigues, s/n — Centro — CEP 58723-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514503": [
  {
   "id": "suas-12503700379",
   "categoria": "CREAS",
   "servico": "CREAS Regional de São José de Piranhas Jason Lima Ferreira",
   "telefone": "(83) 99396-8815",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Juvêncio Leite de Andrade, s/n — Centro — CEP 58940-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25145000352",
   "categoria": "CRAS",
   "servico": "CRAS São José de Piranhas",
   "telefone": "(83) 3552-1211",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Antonio Gomes Barbosa, s/n — Centro — CEP 58940-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514552": [
  {
   "id": "suas-25145501449",
   "categoria": "CRAS",
   "servico": "CRAS São José de Princesa",
   "telefone": "(83) 3491-1033",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim de Siqueira Lopes, s/n — Centro — CEP 58758-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514602": [
  {
   "id": "suas-25146030561",
   "categoria": "CRAS",
   "servico": "CRAS Centro de Referência de Assistência Social de São José do Bonfim",
   "telefone": "(83) 98101-1186",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Severino Ribeiro, s/n — Centro — CEP 58725-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514651": [
  {
   "id": "suas-25146503968",
   "categoria": "CRAS",
   "servico": "CRAS Dona Zefinha",
   "telefone": "(83) 99612-5381",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua 19 de Março, 58 — Centro — CEP 58893-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514701": [
  {
   "id": "suas-12514703495",
   "categoria": "CREAS",
   "servico": "CREAS São José do Sabugi",
   "telefone": "(83) 3467-1028",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Venerável da Nóbrega, 83 — Centro — CEP 58610-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25147003792",
   "categoria": "CRAS",
   "servico": "CRAS São José do Sabugi",
   "telefone": "(83) 3467-1028",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Ronaldo da Cunha Lima, s/n — Centro — CEP 58610-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514800": [
  {
   "id": "suas-12503800596",
   "categoria": "CREAS",
   "servico": "CREAS Regional de São José dos Cordeiros",
   "telefone": "(83) 3218-6666",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Reinaldo Lopes de Almeida, s/n — Centro — CEP 58570-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25148000097",
   "categoria": "CRAS",
   "servico": "CRAS Centro de Referência de Assistência Social de São José dos Cordeiros CRAS",
   "telefone": "(83) 3309-1103",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maria Zélia Almeida Brito, s/n — Centro — CEP 58570-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514453": [
  {
   "id": "suas-25144501575",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referencia da Assistencia Social Casa da Familias",
   "telefone": "(83) 3682-1086",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Pio Gonçalves, s/n — Centro — CEP 58339-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2514909": [
  {
   "id": "suas-12514900224",
   "categoria": "CREAS",
   "servico": "CREAS Chica Bento",
   "telefone": "(83) 3462-1238",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luiz Xavier, s/n — Centro — CEP 58625-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25149004088",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3462-1238",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luiz Xavier, 123 — Centro — CEP 58625-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515005": [
  {
   "id": "suas-25150001728",
   "categoria": "CRAS",
   "servico": "CRAS Centro",
   "telefone": "(83) 98732-1991",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Luiz Vaz de Figueiredo, s/n — Centro — CEP 58334-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515104": [
  {
   "id": "suas-25151097860",
   "categoria": "CREAS",
   "servico": "CREAS Regional de São Sebastião de Lagoa de Roça",
   "telefone": "(83) 3387-1155",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua São Pedro, 7 — Centro — CEP 58119-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25151005009",
   "categoria": "CRAS",
   "servico": "CRAS São Sebastião de Lagoa de Roça",
   "telefone": "(83) 98799-6613",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Martins de Oliveira, s/n — Bela Vista — CEP 58119-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515203": [
  {
   "id": "suas-25152004679",
   "categoria": "CRAS",
   "servico": "CRAS São Sebastião do Umbuzeiro",
   "telefone": "(83) 3304-1222",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Frei Fernando, 196 — Centro — CEP 58510-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515401": [
  {
   "id": "suas-25154097888",
   "categoria": "CREAS",
   "servico": "CREAS Regional de São Vicente do Serido",
   "telefone": "(83) 3388-1019",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Sen. Rui Carneiro, s/n — Centro — CEP 58158-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25154004419",
   "categoria": "CRAS",
   "servico": "CRAS (casa das Famílias)",
   "telefone": "(83) 3388-1041",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Tiradentes, s/n — SN — Centro — CEP 58158-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515302": [
  {
   "id": "suas-25153094070",
   "categoria": "CREAS",
   "servico": "CREAS Aparecida Melo",
   "telefone": "(83) 98173-2922",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Simplício Coelho, 75 — Centro — CEP 58340-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25153004695",
   "categoria": "CRAS",
   "servico": "CRAS Augusto dos Anjos",
   "telefone": "(83) 98117-9645",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Moreira da Silva, s/n — Nova Brasília — CEP 58340-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25153030466",
   "categoria": "CRAS",
   "servico": "CRAS Joao Pedro Teixeira",
   "telefone": "(83) 98170-0357",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Edite Pereira, s/n — Lot Augusto dos Anjos — CEP 58340-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515500": [
  {
   "id": "suas-25155004828",
   "categoria": "CRAS",
   "servico": "CRAS Yanka Mayara de Sousa da Silva",
   "telefone": "(83) 98817-4020",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Bacharel Álvaro Gaudêncio Filho, s/n — Centro — CEP 58580-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515609": [
  {
   "id": "suas-25156000571",
   "categoria": "CRAS",
   "servico": "CRAS Serra da Raiz",
   "telefone": "(83) 99161-6812",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Bento Jose da Costa, s/n — SN — Centro — CEP 58260-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515708": [
  {
   "id": "suas-25157000110",
   "categoria": "CRAS",
   "servico": "CRAS Maria de Fátima Dias",
   "telefone": "(83) 3498-1076",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Vicente Leite de Araújo, 57 — Centro — CEP 58955-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515807": [
  {
   "id": "suas-25158004675",
   "categoria": "CRAS",
   "servico": "CRAS — Casa da Familia Geraldo Velho",
   "telefone": "(83) 98832-8092",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida Juvino Magno Bacalhau, s/n — Centro — CEP 58385-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515906": [
  {
   "id": "suas-12515903305",
   "categoria": "CREAS",
   "servico": "CREAS Serraria",
   "telefone": "(83) 99683-5008",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Monsenhor Walfredo, 148 — Centro — CEP 58395-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25159002449",
   "categoria": "CRAS",
   "servico": "CRAS Serraria",
   "telefone": "(83) 3275-1063",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Augusta Nunes dos Santos, s/n — Serraria — Centro — CEP 58395-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515930": [
  {
   "id": "suas-25159304498",
   "categoria": "CRAS",
   "servico": "CRAS Sertãozinho",
   "telefone": "(83) 3685-1085",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua João Campelo da Silva, s/n — Centro — CEP 58268-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2515971": [
  {
   "id": "suas-12515973140",
   "categoria": "CREAS",
   "servico": "CREAS (centro de Referência Especializada de Assistência Social)",
   "telefone": "(83) 3661-1101",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Julio Guabiraba, 106 — Centro — CEP 58342-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25159706102",
   "categoria": "CRAS",
   "servico": "CRAS Sobrado",
   "telefone": "(83) 3661-1077",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Julio Guabiraba, 104 — Centro — CEP 58342-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516003": [
  {
   "id": "suas-25160093662",
   "categoria": "CREAS",
   "servico": "CREAS Solânea",
   "telefone": "(83) 3363-2511",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Josafá Soares, 321 — Conjunto Santa Mônica — CEP 58225-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25160003654",
   "categoria": "CRAS",
   "servico": "CRAS - Romeu Souza de Oliveira",
   "telefone": "(83) 3363-2511",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Mestre Jorge Pereira, 490 — Centro — CEP 58225-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516102": [
  {
   "id": "suas-25161094588",
   "categoria": "CREAS",
   "servico": "CREAS Soledade",
   "telefone": "(83) 3383-1725",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Jose Ferreira Ramos, 37 — Centro — CEP 58155-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25161004815",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3383-1725",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua BR 230, 10 — São José — CEP 58155-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516151": [
  {
   "id": "suas-25161509999",
   "categoria": "CRAS",
   "servico": "CRAS Sossêgo",
   "telefone": "(83) 3643-1067",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Eliezer Francisco dos Santos, s/n — Centro — CEP 58177-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516201": [
  {
   "id": "suas-25162094402",
   "categoria": "CREAS",
   "servico": "CREAS Municipal Gerônima Marques",
   "telefone": "(83) 3522-5000",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Dr José Gadelha, 1 — Térreo — Centro — CEP 58802-140",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25162037853",
   "categoria": "CRAS",
   "servico": "CRAS - Ronaldo Estrela Tiburcio",
   "telefone": "(83) 99351-3892",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Aldo Justino de Oliveira, 1 — Andre Gadelha — CEP 58806-490",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25162000203",
   "categoria": "CRAS",
   "servico": "CRAS Sousa",
   "telefone": "(83) 99102-0408",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Marcionila Tavares, 12 — Térreo — Conjunto Augusto Braga — CEP 58809-175",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516300": [
  {
   "id": "suas-12516303277",
   "categoria": "CREAS",
   "servico": "CREAS Sumé",
   "telefone": "(83) 99820-0044",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Braz, 123 — Térreo — Várzea Redonda — CEP 58540-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25163004849",
   "categoria": "CRAS",
   "servico": "CRAS Sumé",
   "telefone": "(83) 99982-2001",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Braz, 123 — Térreo — Várzea Redonda — CEP 58540-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516409": [
  {
   "id": "suas-25164004681",
   "categoria": "CRAS",
   "servico": "CRAS Tacima",
   "telefone": "(83) 98121-5629",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Gov Pedro Gondim, 110 — S/N — Centro — CEP 58240-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516508": [
  {
   "id": "suas-12516500917",
   "categoria": "CREAS",
   "servico": "CREAS Jose Moreira da Silva",
   "telefone": "(83) 3463-2583",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Euzébio Calixto, s/n — São José — CEP 58680-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25165004493",
   "categoria": "CRAS",
   "servico": "CRAS - Sebastião Antônio de Araújo",
   "telefone": "(83) 3463-2826",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Efigênio Firmo de Queiroz, s/n — Terreo — São José — CEP 58680-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516607": [
  {
   "id": "suas-12511300936",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Tavares",
   "telefone": "(83) 3450-1235",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua São Miguel, s/n — Centro — CEP 58753-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25166004925",
   "categoria": "CRAS",
   "servico": "CRAS Tavares",
   "telefone": "(83) 3450-1109",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Severina Rodrigues de Almeida S/N, s/n — Chiquinho Almeida — CEP 58753-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516706": [
  {
   "id": "suas-25167094610",
   "categoria": "CREAS",
   "servico": "CREAS Teixeira",
   "telefone": "(83) 99921-1316",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Campos Ferreira, s/n — Centro — Centro — CEP 58735-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25167000479",
   "categoria": "CRAS",
   "servico": "CRAS - Regina Maria Firmino",
   "telefone": "(83) 99921-1316",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Dário Ramalho, 46 — Centro — CEP 58735-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516755": [
  {
   "id": "suas-25167501029",
   "categoria": "CRAS",
   "servico": "CRAS - Maria Alves de Andrade",
   "telefone": "(83) 3644-1000",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua 29 de Abril, 303 — Bairro Bela Vista — CEP 58665-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516805": [
  {
   "id": "suas-25168097048",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Triunfo Maria Eugênia da Conceição",
   "telefone": "(83) 3539-1276",
   "orientacao": "",
   "horario": "",
   "endereco": "Avenida José Duarte de Sá, s/n — Centro — CEP 58920-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25168005109",
   "categoria": "CRAS",
   "servico": "CRAS Casa Dr. Tiíno",
   "telefone": "(83) 99815-8779",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Hilton Muniz de Brito, 130 — Terreo — Centro — CEP 58920-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2516904": [
  {
   "id": "suas-12516903322",
   "categoria": "CREAS",
   "servico": "CREAS PAEFI",
   "telefone": "(83) 3142-1523",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Silvestre Claudino, s/n — Sala Anexa — Nossa Senhora de Lourdes — CEP 58915-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25169000058",
   "categoria": "CRAS",
   "servico": "CRAS Casa da Família",
   "telefone": "(83) 3534-2351",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Mariano, s/n — Nossa Senhora de Lourdes — CEP 58915-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2517001": [
  {
   "id": "suas-25170000199",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social - Umbuzeiro - PB",
   "telefone": "(83) 3395-1194",
   "orientacao": "",
   "horario": "",
   "endereco": "Praça João Pessoa, 22 — Centro — CEP 58497-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25170040033",
   "categoria": "CRAS",
   "servico": "CRAS - Centro de Referência de Assistência Social de Mata Virgem",
   "telefone": "(83) 98198-3149",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Da Conceição, s/n — Distrito de Mata Virgem — CEP 58497-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2517100": [
  {
   "id": "suas-12515300781",
   "categoria": "CREAS",
   "servico": "CREAS Regional de Várzea",
   "telefone": "(83) 3469-1154",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Joaquim Vieira, 226 — Centro — CEP 58620-000",
   "descricao": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI). Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  },
  {
   "id": "suas-25171003645",
   "categoria": "CRAS",
   "servico": "CRAS Maria Gomes de Araújo",
   "telefone": "(83) 3469-1158",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Manoel Dantas de Medeiros, 190 — Centro — CEP 58620-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2517209": [
  {
   "id": "suas-25172002108",
   "categoria": "CRAS",
   "servico": "CRAS Vieirópolis",
   "telefone": "(83) 3547-1046",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Francisco Joaquim de Assis, s/n — Centro — CEP 58822-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2505501": [
  {
   "id": "suas-25055000055",
   "categoria": "CRAS",
   "servico": "CRAS Vista Serrana",
   "telefone": "(83) 3436-1137",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua Maria Gil de Medeiros, 397 — Centro — CEP 58710-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ],
 "2517407": [
  {
   "id": "suas-25174004857",
   "categoria": "CRAS",
   "servico": "CRAS de Zabelê",
   "telefone": "(83) 3303-1001",
   "orientacao": "",
   "horario": "",
   "endereco": "Rua José Vaz de Medeiros, 1 — Centro — CEP 58515-000",
   "descricao": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção. Fonte: Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS). Confirme horário por telefone antes de ir.",
   "sigiloso": false,
   "local": true,
   "fonte": "Censo SUAS 2024/MDS"
  }
 ]
};
