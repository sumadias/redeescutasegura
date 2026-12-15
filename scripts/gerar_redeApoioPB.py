"""Gera src/data/redeApoioPB.json a partir do banco da rede de apoio à mulher.

Uso: python -I -X utf8 scripts/gerar_redeApoioPB.py <servicos_PB.csv> src/data/redeApoioPB.json

O banco fica fora do repositório (pasta "BANCO DE DADOS - REDE DE APOIO A MULHER").
Regras:
  1. Só a Paraíba.
  2. Unidade de acolhimento entra SEM endereço. Abrigo nunca tem endereço no site.
  3. ONGs e associações ficam de fora: o telefone vem de cadastro de CNPJ, pode ser
     de uma pessoa, e ninguém confirmou.
  4. Unidade sem endereço e sem telefone só entra se for da mulher (DEAM, Sala Lilás).
  5. "Conferir antes" = Sim vira um aviso para ligar antes de ir.
"""
import csv, io, json, re, sys

origem, destino = sys.argv[1:3]
linhas = list(csv.DictReader(io.open(origem, encoding="utf-8-sig"), delimiter=";"))

HORARIO = {
    "Atendimentos nos turnos da manha e a tarde": "Manhã e tarde",
    "Atendimento continuo de 24 horas/dia": "24 horas",
    "Atendimento nos turnos da manha, tarde e noite": "Manhã, tarde e noite",
    "Atendimento somente pela manha": "Só pela manhã",
    "Atendimento somente a tarde": "Só à tarde",
    "Atendimento somente a noite": "Só à noite",
    "Atendimento com turnos intermitentes": "Horário variável: ligue antes",
}
FORA = {"ONG_MULHER", "ONG_MATERNIDADE", "ONG_TRABALHO", "CLUBE_MAES", "CANAL"}
LIGAR = "Ligue antes de ir: o endereço pode ter mudado."
CENTRAL_MP = "(83) 2107-6000"

# (município, trecho do nome) -> campos que o site ajusta, com o motivo
AJUSTE = {
    ("Campina Grande", "Mulher - Campina Grande", "DEAM"): dict(
        telefone="(83) 3310-9310 / (83) 3310-9309 / (83) 3310-9300", horario="24 horas"),  # equipe, jul/2026
    ("Campina Grande", "2ª unidade", "DEAM"): dict(
        ori="Sem telefone confirmado. Ligue 197 (Polícia Civil) antes de ir."),
    ("João Pessoa", "Zona Sul", "DEAM"): dict(horario="24 horas"),  # plantão; Jornal da Paraíba
    ("Cajazeiras", "Mulher", "DEAM"): dict(
        ori=LIGAR + " A Polícia Civil também já divulgou o telefone (83) 3531-4482."),
    ("Mamanguape", "Mulher", "DEAM"): dict(
        ori="Mudou em junho de 2026 para a nova Central de Polícia de Mamanguape. Ligue antes de ir."),
    ("Mamanguape", "Seccional", "DELEGACIA"): dict(
        ori="Funciona na nova Central de Polícia de Mamanguape. Ligue antes de ir."),
    ("Campina Grande", "Trauma Dom Luiz", "HOSPITAL"): dict(
        telefone="(83) 3310-5850 / (83) 3310-9250"),  # cadastro da equipe, jul/2026
    ("Campina Grande", "Ana Luiza", "CRAM"): dict(telefone="(83) 3330-0925 / (83) 3310-6279"),
    ("Campina Grande", "CREAS - I", "CREAS"): dict(nome="CREAS I de Campina Grande", ori=LIGAR),
    ("Campina Grande", "CREAS II -", "CREAS"): dict(nome="CREAS II de Campina Grande", ori=LIGAR),
    ("Campina Grande", "CREAS III", "CREAS"): dict(nome="CREAS III de Campina Grande"),
    ("Campina Grande", "Ronda da Mulher", "PATRULHA_MP"): dict(
        telefone="(83) 3310-6279", ori="O contato é da Coordenadoria da Mulher. Em emergência, ligue 190."),
    ("Cajazeiras", "Susane", "CRAM"): dict(ori="Sem telefone confirmado. Ligue 180 antes de ir."),
    ("Patos", "Patos", "CRAM"): dict(ori="Sem telefone confirmado. Ligue 180 antes de ir."),
    ("Sumé", "Promotoria", "MP"): dict(telefone=CENTRAL_MP,
        ori="Este é o telefone central do Ministério Público, que passa para a promotoria. Ligue antes de ir."),
    ("Monteiro", "Promotoria", "MP"): dict(telefone=CENTRAL_MP,
        ori="Este é o telefone central do Ministério Público, que passa para a promotoria. Ligue antes de ir."),
    ("Cuité", "Promotoria", "MP"): dict(
        ori="A sede está em reforma e o atendimento acontece em uma sala do fórum. Ligue antes de ir."),
    ("João Pessoa", "Coordenadoria da Mulher em Situação", "JUIZADO_MULHER"): dict(
        ori="Órgão de coordenação: não recebe pedidos de medida protetiva."),
    ("João Pessoa", "CoMu", "OUTRO"): dict(ori="Atende a comunidade dos quatro campi da UFPB."),
}
usados = set()


def ajuste(x):
    for k, v in AJUSTE.items():
        if x["municipio"] == k[0] and k[1] in x["nome"] and x["categoria"] == k[2]:
            if k[2] == "DEAM" and "2ª unidade" in x["nome"] and k[1] != "2ª unidade":
                continue
            usados.add(k)
            return v
    return {}


saida, fora = {}, {}
for x in linhas:
    c = x["categoria"]
    contato = x["logradouro"] or x["telefone"]
    if c in FORA or x["sigiloso"] == "1" or (not contato and c not in ("DEAM", "SALA_LILAS", "PATRULHA_MP")):
        fora[c] = fora.get(c, 0) + 1
        continue
    a = ajuste(x)
    nome = a.get("nome", x["nome"]).replace("Assitência", "Assistência").replace("Especilaizado", "Especializado")
    if c in ("CRAS", "CREAS") and c not in nome:
        nome = f"{c} — {nome}"
    acolhe = c == "ACOLHIMENTO_ADULTO" or re.search(r"unidade (de )?acolhimento", x["nome"], re.I)
    num = {"S/N": "s/n"}.get(x["numero"], x["numero"])
    end = x["logradouro"]
    if end and num and num not in ("0", "00"):
        end += ", " + num
    if end and x["bairro"]:
        end += " — " + x["bairro"]
    if acolhe:
        end = ""
    tel = a.get("telefone", x["telefone"])
    ori = a.get("ori", "")
    if acolhe:
        ori = "O endereço não é publicado, por segurança. Ligue ou procure o CRAS."
    elif not ori and c == "SALA_LILAS":
        ori = ("Fica dentro da delegacia da cidade. Ligue 197 para confirmar."
               if "Delegacia" in x["nome"] else "Atende quem a delegacia encaminha para a perícia.")
    elif not ori and c == "DEAM" and not x["logradouro"] and not x["telefone"]:
        ori = "Endereço ainda não confirmado. Ligue 197 (Polícia Civil) para saber onde fica."
    elif not ori and x["conferir_antes"] == "Sim":
        ori = LIGAR if tel else "Sem telefone confirmado. Ligue 180 antes de ir."
    if not tel and c in ("DEAM", "SALA_LILAS"):
        tel = "197"
    desc = "Atende: " + x["abrangencia"] + "." if x["abrangencia"] else ""
    if x["violencia_sexual"] == "Sim":
        desc = "Tem atendimento a vítimas de violência sexual, segundo o cadastro do SUS."
    hora = a.get("horario", HORARIO.get(x["horario"], x["horario"]))
    item = [c, nome, end, tel, hora, x["whatsapp"], desc, ori]
    while item[-1] == "":
        item.pop()
    saida.setdefault(x["ibge"], []).append(item)

assert usados == set(AJUSTE), set(AJUSTE) - usados
with io.open(destino, "w", encoding="utf-8", newline="\n") as f:
    f.write("{\n" + ",\n".join(
        f'"{k}":' + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for k, v in sorted(saida.items())) + "\n}\n")
print(sum(map(len, saida.values())), "serviços em", len(saida), "municípios; fora:", fora)
