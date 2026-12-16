"""Gera src/data/redeApoio{PB,PE,RN,CE}.json e municipiosRede.json a partir do banco
da rede de apoio à mulher.

Uso: python -I -X utf8 scripts/gerar_redeApoio.py <pasta csv do banco> src/data

O banco fica fora do repositório (pasta "BANCO DE DADOS - REDE DE APOIO A MULHER").
Regras:
  1. Paraíba, Pernambuco, Rio Grande do Norte e Ceará, um arquivo por estado.
  2. Unidade de acolhimento entra SEM endereço. Abrigo nunca tem endereço no site.
     O abrigo sigiloso de mulheres (PE, RN, CE) não entra nem com o nome da cidade.
  3. ONGs e associações ficam de fora: o telefone vem de cadastro de CNPJ, pode ser
     de uma pessoa, e ninguém confirmou.
  4. Unidade sem endereço e sem contato só entra se for da mulher (DEAM, Sala Lilás,
     centro de referência, Casa da Mulher, patrulha).
  5. "Conferir antes" = Sim vira um aviso para ligar antes de ir. Fora da Paraíba, a
     observação que manda confirmar também vira aviso.
  6. Os canais do estado inteiro (CANAL) ficam em src/lib/redeApoio.js.
"""
import csv, io, json, re, sys

pasta, destino = sys.argv[1:3]


def ler(nome):
    return list(csv.DictReader(io.open(f"{pasta}/{nome}.csv", encoding="utf-8-sig"), delimiter=";"))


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
OUTRA = "Outra página oficial mostra {}. Ligue antes de ir."
AJUSTE_VIZINHOS = {
    ("Petrolina", "Delegacia de Polícia da Mulher", "DEAM"): dict(
        ori=OUTRA.format("Avenida das Nações, 220, Centro, telefone (87) 3866-6625")),
    ("Goiana", "Delegacia de Polícia da Mulher", "DEAM"): dict(
        ori=OUTRA.format("Rua 65, Loteamento Carvalho Feitosa, telefone (81) 3626-8510")),
    ("Caruaru", "Delegacia de Polícia da Mulher", "DEAM"): dict(
        ori=OUTRA.format("o número 355 na mesma avenida")),
    ("Recife", "Delegacia de Polícia da Mulher", "DEAM"): dict(
        ori=OUTRA.format("a sede provisória, na Rua André Rebouças, 136, Rosarinho")),
    ("Surubim", "Delegacia de Polícia da Mulher", "DEAM"): dict(
        ori=OUTRA.format("outro número na mesma rua")),
    ("Camaragibe", "Brigada Maria da Penha", "PATRULHA_MP"): dict(telefone="153"),
    ("Petrolina", "Patrulha da Mulher", "PATRULHA_MP"): dict(telefone="153"),
    ("Mossoró", "Núcleo de Plantão", "DEAM"): dict(
        ori="Atende no mesmo prédio da Delegacia da Mulher, à noite, em fins de semana e em feriados."),
    ("Parnamirim", "Especializada em Atendimento", "DEAM"): dict(
        telefone="(84) 98660-4308 / (84) 98123-4114"),
    ("Crateús", "Defesa da Mulher", "DEAM"): dict(
        telefone="(85) 3106-6258 / (85) 3106-6268",
        ori="O telefone é o da Casa da Mulher Cearense, no mesmo prédio. Ligue antes de ir."),
    ("Juazeiro do Norte", "Defesa da Mulher", "DEAM"): dict(
        ori="Fica na Casa da Mulher Cearense. Outra página oficial mostra o número 4501. Ligue antes de ir."),
    ("Natal", "Sala Lilás da Polícia", "SALA_LILAS"): dict(
        ori="Para o exame, leve documento com foto, o boletim de ocorrência e a guia da delegacia ou da Justiça."),
    ("Fortaleza", "Secretaria Municipal da Mulher", "OPM"): dict(
        ori="A sede ia mudar para o Centro até dezembro de 2026. Ligue antes de ir."),
}
usados = set()
COM_CONTATO_OU_NAO = {"PB": {"DEAM", "SALA_LILAS", "PATRULHA_MP"}}
COM_CONTATO_OU_NAO["PE"] = COM_CONTATO_OU_NAO["PB"] | {"CRAM", "CASA_MULHER"}
COM_CONTATO_OU_NAO["RN"] = COM_CONTATO_OU_NAO["CE"] = COM_CONTATO_OU_NAO["PE"]


def ajuste(x, uf):
    for k, v in (AJUSTE if uf == "PB" else AJUSTE_VIZINHOS).items():
        if x["municipio"] == k[0] and k[1] in x["nome"] and x["categoria"] == k[2]:
            if k[2] == "DEAM" and "2ª unidade" in x["nome"] and k[1] != "2ª unidade":
                continue
            usados.add(k)
            return v
    return {}


def arrumar_horario(h):
    if h.startswith("Expediente administrativo"):
        return "Horário comercial, não é 24 horas"
    h = re.sub(r"^ATENDIMENTO (de |às )?", "", h)
    h = re.sub(r"(\d)hs\b", r"\1h", h)
    h = re.sub(r"\b24h\b", "24 horas", h)
    return h[:1].upper() + h[1:]


def aviso_vizinhos(x, c, tel):
    """O aviso que vai à vista no cartão, fora da Paraíba. Nunca copia a observação
    do banco: ela é anotação de trabalho."""
    obs = x["observacao"]
    contato = tel or x["whatsapp"]
    if re.search(r"[Cc]oordenação|não é (vara|porta)|política judiciária", obs) and c in ("JUIZADO_MULHER", "OUTRO"):
        return "Órgão de coordenação: não registra ocorrência nem recebe pedido de medida protetiva."
    if c == "PATRULHA_MP" and not contato and not x["logradouro"]:
        return "Sem contato confirmado. Em perigo imediato, ligue 190."
    if not contato and not x["logradouro"]:
        return "Endereço ainda não confirmado. Ligue 180 para saber onde fica."
    if c == "DELEGACIA" and not contato:
        return "A Polícia Civil não divulga o telefone desta delegacia. Em perigo imediato, ligue 190."
    if c == "FORUM" and "vinculada a outra" in obs:
        return "Esta comarca é ligada a outra. Confirme se há atendimento presencial antes de ir."
    duvida = x["conferir_antes"] == "Sim" or re.search(r"confirmar|desatualiza", obs, re.I)
    if duvida or (not contato and c in ("DEAM", "CRAM", "CASA_MULHER", "SALA_LILAS")):
        return LIGAR if contato else "Sem telefone confirmado. Ligue 180 antes de ir."
    if c == "SALA_LILAS" and "Sala dentro da delegacia" in obs:
        return "Fica dentro da delegacia."
    return ""


def gerar(uf):
    saida, fora = {}, {}
    for x in ler(f"servicos_{uf}"):
        c = x["categoria"]
        contato = x["logradouro"] or x["telefone"] or (uf != "PB" and x["whatsapp"])
        if (c in FORA or x["sigiloso"] == "1" or c == "ABRIGO_MULHER"
                or (not contato and c not in COM_CONTATO_OU_NAO[uf])):
            fora[c] = fora.get(c, 0) + 1
            continue
        a = ajuste(x, uf)
        nome = a.get("nome", x["nome"]).replace("Assitência", "Assistência").replace("Especilaizado", "Especializado")
        if c in ("CRAS", "CREAS") and c not in nome.upper().split():
            if uf != "PB" or c not in nome:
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
        elif not ori and uf != "PB":
            ori = aviso_vizinhos(x, c, tel)
        elif not ori and c == "SALA_LILAS":
            ori = ("Fica dentro da delegacia da cidade. Ligue 197 para confirmar."
                   if "Delegacia" in x["nome"] else "Atende quem a delegacia encaminha para a perícia.")
        elif not ori and c == "DEAM" and not x["logradouro"] and not x["telefone"]:
            ori = "Endereço ainda não confirmado. Ligue 197 (Polícia Civil) para saber onde fica."
        elif not ori and x["conferir_antes"] == "Sim":
            ori = LIGAR if tel else "Sem telefone confirmado. Ligue 180 antes de ir."
        if uf == "PB" and not tel and c in ("DEAM", "SALA_LILAS"):
            tel = "197"
        desc = "Atende: " + x["abrangencia"] + "." if x["abrangencia"] else ""
        if x["abrangencia"] == "Rio Grande do Norte":
            desc = "Atende todo o estado."
        if x["violencia_sexual"] == "Sim":
            desc = "Tem atendimento a vítimas de violência sexual, segundo o cadastro do SUS."
        hora = a.get("horario", HORARIO.get(x["horario"], x["horario"]))
        if uf != "PB":
            hora = arrumar_horario(hora)
        if c == "OUTRO" and nome.startswith("Delegacia"):
            c = "DELEGACIA_TEMA"
        item = [c, nome, end, tel, hora, x["whatsapp"], desc, ori]
        while item[-1] == "":
            item.pop()
        saida.setdefault(x["ibge"], []).append(item)
    with io.open(f"{destino}/redeApoio{uf}.json", "w", encoding="utf-8", newline="\n") as f:
        f.write("{\n" + ",\n".join(
            f'"{k}":' + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for k, v in sorted(saida.items())) + "\n}\n")
    print(uf, sum(map(len, saida.values())), "serviços em", len(saida), "municípios; fora:", fora)


UFS = ("PB", "PE", "RN", "CE")
for uf in UFS:
    gerar(uf)
assert usados == set(AJUSTE) | set(AJUSTE_VIZINHOS), (set(AJUSTE) | set(AJUSTE_VIZINHOS)) - usados

municipios = {uf: [] for uf in UFS}
for m in ler("municipios"):
    municipios[m["uf"]].append([m["ibge"], m["nome"]])
with io.open(f"{destino}/municipiosRede.json", "w", encoding="utf-8", newline="\n") as f:
    f.write("{\n" + ",\n".join(
        f'"{uf}":' + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for uf, v in municipios.items()) + "\n}\n")
