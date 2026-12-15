"""Gera src/data/redeSuasPB.js (CRAS e CREAS da Paraíba) a partir do Censo SUAS do MDS.

Como atualizar (uma vez por ano, quando o MDS publicar o novo Censo SUAS):
  1. Baixe os arquivos "Dados Gerais" de CRAS e CREAS do repositório oficial
     https://github.com/Sagicad-MDS (ex.: censo-suas-2024/Censo SUAS 2024/1_CRAS e 2_CREAS)
     e salve como cras.csv e creas.csv numa pasta à parte.
  2. python -I scripts/gerar_redeSuasPB.py <pasta_dos_csv> src/data/redePB.js src/data/redeSuasPB.js
  3. Confira a saída (unidades sem telefone, municípios sem CRAS) e teste no servidor local.
"""
import csv, json, re, sys, collections

pasta, rede_pb, saida = sys.argv[1], sys.argv[2], sys.argv[3]

# 223 municípios (IBGE 7 dígitos) a partir do arquivo do próprio site
txt = open(rede_pb, encoding="utf-8").read()
mun = json.loads(re.search(r"export const MUNICIPIOS = (\[.*?\]);", txt, re.S).group(1))
por6 = {m["ibge"][:6]: m for m in mun}
import unicodedata
def chave(t):
    t = unicodedata.normalize("NFD", str(t or "")).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z]", "", t)
por_nome = {chave(m["nome"]): m for m in mun}

CAMPINA = "2504009"  # CREAS de CG vêm do cadastro verificado da equipe (mais recente)

PEQ = {"de", "da", "do", "das", "dos", "e", "em", "a", "o"}
SIGLAS = {"CRAS", "CREAS", "PAEFI", "MSE", "LA", "PSC", "PAIF", "SCFV", "PB", "BR", "SN",
          "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"}

def titulo(s):
    s = " ".join(str(s or "").split())
    if not s:
        return ""
    def peca(w, i):
        core = w.strip("()-,.:;")
        if core.upper() in SIGLAS and (core.isupper() or core.upper() in {"CRAS", "CREAS", "PAEFI", "PAIF"}):
            return w.upper()
        if i > 0 and w.lower() in PEQ:
            return w.lower()
        return w[:1].upper() + w[1:].lower()
    out = []
    for i, w in enumerate(s.split(" ")):
        partes = re.split(r"([/-])", w)
        out.append("".join(x if x in "/-" else peca(x, i if j == 0 else 1) for j, x in enumerate(partes)))
    return " ".join(out)

TIPO_CREAS = {"32": "Rua", "3": "Avenida", "31": "Rodovia"}  # 27 e 35: sem confirmação → omitido

def tel(s):
    partes = re.split(r"[/;,]| ou |e ", str(s or ""))
    res = []
    for p in partes:
        d = re.sub(r"\D", "", p)
        if d.startswith("0"):
            d = d.lstrip("0")
        if len(d) in (8, 9):
            d = "83" + d
        if not d.strip("0") or set(d[2:]) <= {"0"}:
            continue  # placeholder zerado no cadastro
        if len(d) == 11 and d[2] == "0" and d[3] in "2345":
            d = d[:2] + d[3:]  # zero extra depois do DDD
        if len(d) == 10 and d[2] in "6789":
            d = d[:2] + "9" + d[2:]  # celular no formato antigo (9º dígito, Anatel 2016)
        if len(d) == 10 and d[2] in "2345":
            res.append(f"({d[:2]}) {d[2:6]}-{d[6:]}")
        elif len(d) == 11 and d[2] == "9":
            res.append(f"({d[:2]}) {d[2:7]}-{d[7:]}")
    vistos = []
    for r in res:
        if r not in vistos:
            vistos.append(r)
    return " / ".join(vistos)

def cep(s):
    d = re.sub(r"\D", "", str(s or ""))
    return f"{d[:5]}-{d[5:]}" if len(d) == 8 else ""

def endereco(x, eh_creas):
    tipo = TIPO_CREAS.get(x["q0_2"].strip(), "") if eh_creas else titulo(x["q0_2"])
    logr = titulo(x["q0_3"])
    if tipo and (logr.lower().startswith(tipo.lower()) or re.match(r"(?i)(rua|avenida|av\.|travessa|pra[çc]a|rodovia|s[ií]tio)\b", logr)):
        tipo = ""
    num = str(x["q0_4"] or "").strip()
    num = "s/n" if num in ("", "0", "00", "SN", "S/N", "s/n") else num
    comp = titulo(x["q0_5"])
    if re.search(r"(?i)sede|pr[eé]dio|\bcras\b|\bcreas\b|^casa$|^0$", comp):
        comp = ""
    bairro = re.sub(r"(?i)\s*-\s*(cras|creas)\s*$", "", titulo(x["q0_6"]))
    partes = [f"{(tipo + ' ' + logr).strip()}, {num}"]
    if comp and len(comp) > 1 and comp.lower() not in ("casa", "0"):
        partes.append(comp)
    if bairro:
        partes.append(bairro)
    c = cep(x["q0_8"])
    if c:
        partes.append(f"CEP {c}")
    texto = " — ".join(partes)
    return re.sub(r"^(Rua|Avenida)\s+(?=(Avenida|Rua|Travessa|Praça|Rodovia)\b)", "", texto)

DESC = {
    "CRAS": "Porta de entrada da assistência social: Cadastro Único, benefícios, acompanhamento de famílias e encaminhamento para a rede de proteção.",
    "CREAS": "Atendimento especializado a pessoas com direitos violados, inclusive mulheres em situação de violência (PAEFI).",
}
FONTE = "Censo SUAS 2024 — Ministério do Desenvolvimento e Assistência Social (MDS)"

dados = collections.defaultdict(list)
cont = collections.Counter()
vistos = set()
for arq, cat in (("cras.csv", "CRAS"), ("creas.csv", "CREAS")):
    for x in csv.DictReader(open(f"{pasta}/{arq}", encoding="latin-1"), delimiter=";"):
        if not x["IBGE"].startswith("25"):
            continue
        m = por6.get(x["IBGE"][:6]) if len(x["IBGE"].strip()) >= 6 else None
        if not m:
            m = por_nome.get(chave(x["q0_9"]))
        if not m:
            print("IBGE sem município:", x["IBGE"], x["q0_9"]); continue
        if cat == "CREAS" and m["ibge"] == CAMPINA:
            cont["CREAS CG ignorado (cadastro da equipe)"] += 1; continue
        uid = x["NU_IDENTIFICADOR"].strip()
        if uid in vistos:
            continue
        vistos.add(uid)
        nome = titulo(x["q0_1"])
        resto = re.sub(r"(?i)centro de refer[eê]ncia( especializad[oa])?( (da|de|em|do))? assist[eê]ncia social", "", nome)
        resto = re.sub(rf"(?i)\b{cat}\b", "", resto).strip(" -–—/:")
        if not resto or chave(resto) in (chave(m["nome"]), "casadafamilia"):
            nome = f"{cat} {m['nome']}" if not resto or chave(resto) == chave(m["nome"]) else f"{cat} Casa da Família"
        servico = nome if cat in nome.upper().split() or nome.upper().startswith(cat) else f"{cat} — {nome}"
        dados[m["ibge"]].append({
            "id": f"suas-{uid}",
            "categoria": cat,
            "servico": servico,
            "telefone": tel(x["q0_12"]),
            "orientacao": "" if tel(x["q0_12"]) else "O telefone do cadastro oficial está incompleto. Confirme pela Secretaria de Assistência Social do município ou ligue 180.",
            "horario": "",
            "endereco": endereco(x, cat == "CREAS"),
            "descricao": f"{DESC[cat]} Fonte: {FONTE}. Confirme horário por telefone antes de ir.",
            "sigiloso": False,
            "local": True,
            "fonte": "Censo SUAS 2024/MDS",
        })
        cont[cat] += 1

sem_cras = [m["nome"] for m in mun if not any(s["categoria"] == "CRAS" for s in dados.get(m["ibge"], []))]
ordem = {m["ibge"]: i for i, m in enumerate(mun)}
dados_ord = {k: sorted(v, key=lambda s: (s["categoria"] != "CREAS", s["servico"])) for k, v in sorted(dados.items(), key=lambda kv: ordem[kv[0]])}

cab = f"""/* Rede socioassistencial (SUAS) da Paraíba — CRAS e CREAS.
 *
 * FONTE OFICIAL: {FONTE}.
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
 * Totais: {cont['CRAS']} CRAS e {cont['CREAS']} CREAS em {len(dados)} municípios.
 */

export const FONTE_SUAS = {json.dumps(FONTE, ensure_ascii=False)};
export const DATA_SUAS = "Censo SUAS 2024 (publicado pelo MDS em 2026)";

export const SERVICOS_SUAS = """
open(saida, "w", encoding="utf-8", newline="\n").write(
    cab + json.dumps(dados_ord, ensure_ascii=False, indent=1) + ";\n"
)
print("gerado:", saida)
print(dict(cont), "municipios:", len(dados))
print("municipios sem CRAS no Censo:", sem_cras)
