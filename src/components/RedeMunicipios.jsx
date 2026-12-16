import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Phone, ShieldAlert, Plus, Flame, Users, MapPin, Search, Clock,
  Info, Heart, MessageCircle, ChevronDown, Lock, Scale, GraduationCap,
  Building2, Stethoscope, HandHeart, Navigation,
} from "lucide-react";
import { api } from "@/api/apiClient";
import {
  MUNICIPIOS,
  ORIENTACAO_ZONA_RURAL, DATA_VERIFICACAO,
} from "@/data/redePB";
import { carregarRede, servicosDaCidade } from "@/lib/redeApoio";
import { ESTADOS, estadoDe, municipiosDe } from "@/lib/estados";
import { numeroParaLigar } from "@/lib/telefone";

/* Tipos que são SEMPRE sigilosos, independentemente do que estiver cadastrado.
   Abrigo de mulheres em situação de violência nunca pode ter endereço público. */
const TIPOS_SIGILOSOS = ["casa_acolhimento"];
const TEXTO_SIGILO =
  "Endereço sigiloso por segurança — acesso somente mediante encaminhamento do CRAM, DEAM ou da Justiça.";

/* type do cadastro -> rótulo exibido */
const TIPO_ROTULO = {
  delegacia: "Delegacia / DEAM",
  casa_acolhimento: "Abrigo",
  cram: "CRAM",
  creas: "CREAS",
  cras: "CRAS",
  upa: "UPA / Saúde",
  hospital: "Hospital",
  defensoria: "Defensoria",
  ministerio_publico: "Ministério Público",
  ong: "ONG / Coletivo",
  universidade: "Universidade",
  orgao_gestao: "Órgão gestor",
  pericia: "Perícia / Sala Lilás",
  policiamento: "Patrulha Maria da Penha",
};

/* Ordem de exibição por RELEVÂNCIA para quem está em situação de violência —
   não pela origem do dado. Antes a lista saía na ordem das fontes (arquivo do
   CNES primeiro, cadastro da equipe depois) e, em Campina Grande, a primeira
   delegacia/CRAM/abrigo caía na posição 35 de 61: a pessoa tinha que rolar 34
   clínicas para achar o que foi buscar. */
const ORDEM_CATEGORIA = [
  "Delegacia / DEAM",
  "CRAM",
  "Casa da Mulher",
  "Abrigo",
  "Defensoria",
  "Ministério Público",
  "CREAS",
  "Patrulha Maria da Penha",
  "Justiça",
  "Perícia / Sala Lilás",
  "Delegacia comum",
  "CRAS",
  "Assistência social",
  "Órgão gestor",
  "Procuradoria da Mulher",
  "Centro de referência",
  "Centro POP",
  "Acolhimento de adultos",
  "ONG / Coletivo",
  "Universidade",
  "UPA / Saúde",
  "Hospital",
  "CAPS",
  "Saúde",
  "Posto de saúde",
  "OAB",
];
const posicaoCategoria = (c) => {
  const i = ORDEM_CATEGORIA.indexOf(c);
  return i === -1 ? ORDEM_CATEGORIA.length : i;
};
function ordenarPorRelevancia(lista) {
  /* dentro da categoria, primeiro o que se resolve pela internet (medida protetiva, boletim):
     em cidade grande ficaria escondido atrás do "Mostrar todos" */
  return [...lista].sort((a, b) =>
    posicaoCategoria(a.categoria) - posicaoCategoria(b.categoria) || Boolean(b.site) - Boolean(a.site));
}

/* As categorias que atendem violência contra a mulher de forma especializada.
   Saúde geral é importante, mas não substitui delegacia, CRAM ou abrigo. */
const ESPECIALIZADAS = [
  "Delegacia / DEAM", "CRAM", "Casa da Mulher", "Abrigo", "Defensoria",
  "Ministério Público", "CREAS", "Patrulha Maria da Penha", "Justiça",
  "Perícia / Sala Lilás",
];
/* promotoria da comarca (geral) atende violência doméstica, mas não é especializada */
const ehEspecializado = (s) => ESPECIALIZADAS.includes(s.categoria) && !s.geral;

function semAcento(t) {
  return String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/* Descobre a cidade do serviço a partir do texto (endereço/nome), antes de
   qualquer ocultação por sigilo. Usa o maior nome que casar, para não confundir
   municípios cujo nome é parte de outro. */
function detectarCidade(texto, municipios) {
  const t = semAcento(texto);
  if (!t) return null;
  let achado = null;
  for (const m of municipios) {
    const n = semAcento(m.nome);
    if (n.length > 2 && t.includes(n)) {
      if (!achado || n.length > semAcento(achado.nome).length) achado = m;
    }
  }
  return achado;
}

/* Paleta do layout institucional */
const C = {
  page: "#FAF8FE", card: "#FFFFFF", border: "#D9CFF0",
  ink: "#2E2352", muted: "#5F5680",
  pink: "#B02E69", pinkSoft: "#FCEAF2", pinkInk: "#8F2253",
  purple: "#5E45B0", purpleSoft: "#E6DEF8", purpleInk: "#46338F",
  red: "#8F2253", redSoft: "#FCEAF2", redInk: "#8F2253",
  orange: "#B02E69", orangeSoft: "#FCEAF2", orangeInk: "#B02E69",
  teal: "#5E45B0", tealSoft: "#E6DEF8", tealInk: "#5E45B0",
};

const CAT_UI = {
  /* serviços estaduais (planilha verificada) */
  "Atendimento à mulher":  { fg: "#B02E69", bg: C.pinkSoft,   icon: Users,       rot: "Atendimento à Mulher" },
  "Segurança pública":     { fg: C.purple,  bg: C.purpleSoft, icon: ShieldAlert, rot: "Segurança Pública" },
  "Urgência em saúde":     { fg: C.red,     bg: C.redSoft,    icon: Plus,        rot: "Saúde" },
  "Incêndio e salvamento": { fg: C.orange,  bg: C.orangeSoft, icon: Flame,       rot: "Incêndio e Salvamento" },
  "Direitos humanos":      { fg: C.teal,    bg: C.tealSoft,   icon: Heart,       rot: "Direitos Humanos" },
  /* serviços municipais (cadastro verificado) */
  "Delegacia / DEAM":      { fg: C.purple,  bg: C.purpleSoft, icon: ShieldAlert, rot: "Delegacia / DEAM" },
  "Abrigo":                { fg: "#B02E69", bg: C.pinkSoft,   icon: Lock,        rot: "Abrigo" },
  "CRAM":                  { fg: "#B02E69", bg: C.pinkSoft,   icon: HandHeart,   rot: "CRAM" },
  "Casa da Mulher":        { fg: "#B02E69", bg: C.pinkSoft,   icon: HandHeart,   rot: "Casa da Mulher" },
  "Procuradoria da Mulher": { fg: C.purple, bg: C.purpleSoft, icon: Scale,       rot: "Procuradoria da Mulher" },
  "CREAS":                 { fg: C.teal,    bg: C.tealSoft,   icon: HandHeart,   rot: "CREAS" },
  "CRAS":                  { fg: C.teal,    bg: C.tealSoft,   icon: Users,       rot: "CRAS (assistência social)" },
  "UPA / Saúde":           { fg: C.red,     bg: C.redSoft,    icon: Plus,        rot: "UPA / Saúde" },
  "Hospital":              { fg: C.red,     bg: C.redSoft,    icon: Stethoscope, rot: "Hospital" },
  "CAPS":                  { fg: C.teal,    bg: C.tealSoft,   icon: HandHeart,   rot: "CAPS (saúde mental)" },
  "Saúde":                 { fg: C.red,     bg: C.redSoft,    icon: Plus,        rot: "Saúde" },
  "Delegacia comum":       { fg: C.purple,  bg: C.purpleSoft, icon: ShieldAlert, rot: "Delegacia comum" },
  "Justiça":               { fg: C.teal,    bg: C.tealSoft,   icon: Scale,       rot: "Justiça" },
  "OAB":                   { fg: C.teal,    bg: C.tealSoft,   icon: Scale,       rot: "OAB" },
  "Assistência social":    { fg: C.teal,    bg: C.tealSoft,   icon: Users,       rot: "Assistência social" },
  "Centro POP":            { fg: C.teal,    bg: C.tealSoft,   icon: Users,       rot: "Centro POP" },
  "Acolhimento de adultos": { fg: C.teal,   bg: C.tealSoft,   icon: HandHeart,   rot: "Acolhimento de adultos" },
  "Centro de referência":  { fg: "#B02E69", bg: C.pinkSoft,   icon: HandHeart,   rot: "Centro de referência" },
  "Posto de saúde":        { fg: C.red,     bg: C.redSoft,    icon: Plus,        rot: "Posto de saúde" },
  "Defensoria":            { fg: C.teal,    bg: C.tealSoft,   icon: Scale,       rot: "Defensoria" },
  "Ministério Público":    { fg: C.teal,    bg: C.tealSoft,   icon: Scale,       rot: "Ministério Público" },
  "ONG / Coletivo":        { fg: C.orange,  bg: C.orangeSoft, icon: HandHeart,   rot: "ONG / Coletivo" },
  "Universidade":          { fg: C.purple,  bg: C.purpleSoft, icon: GraduationCap, rot: "Universidade" },
  "Órgão gestor":          { fg: C.purple,  bg: C.purpleSoft, icon: Building2,   rot: "Órgão gestor" },
  "Perícia / Sala Lilás":  { fg: C.orange,  bg: C.orangeSoft, icon: Info,        rot: "Perícia / Sala Lilás" },
  "Patrulha Maria da Penha": { fg: C.purple, bg: C.purpleSoft, icon: ShieldAlert, rot: "Patrulha Maria da Penha" },
};

function LinhaServico({ s, cidade }) {
  const [aberto, setAberto] = useState(false);
  const ui = CAT_UI[s.categoria] || { fg: C.muted, bg: "#F4F0FB", icon: Info, rot: s.categoria };
  const Icone = ui.icon;
  const tel = numeroParaLigar(s.telefone);

  return (
    <div className="rounded-xl border overflow-hidden" style={{ background: C.card, borderColor: C.border }}>
      <div className="p-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
        <div className="flex items-start gap-3 md:w-[31%] min-w-0">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: ui.bg }}>
            <Icone className="w-5 h-5" style={{ color: ui.fg }} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-sm leading-snug" style={{ color: C.ink }}>{s.servico}</p>
            <span className="inline-block text-xs px-2 py-0.5 rounded-md font-medium mt-1"
              style={{ background: ui.bg, color: ui.fg }}>{ui.rot}</span>
          </div>
        </div>

        <div className="md:flex-1 min-w-0 text-xs leading-relaxed" style={{ color: C.muted }}>
          <p className="flex items-center gap-1.5 font-medium" style={{ color: C.ink }}>
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" style={{ color: ui.fg }} aria-hidden="true" />
            {s.local ? `${cidade || "Município"} – ${s.uf || "PB"}` : estadoDe(s.uf).todo}
          </p>
          {s.local ? (
            s.sigiloso ? (
              <p className="mt-1 pl-5 flex items-start gap-1.5 font-medium" style={{ color: "#8F2253" }}>
                <Lock className="w-3.5 h-3.5 mt-[1px] flex-shrink-0" aria-hidden="true" />
                Endereço sigiloso
              </p>
            ) : (
              <p className="mt-0.5 pl-5">{s.endereco || "Endereço não informado"}</p>
            )
          ) : (
            <p className="mt-0.5 pl-5">Atende o estado inteiro</p>
          )}
        </div>

        <div className="md:w-[20%] min-w-0 text-xs" style={{ color: C.muted }}>
          <p className="flex items-center gap-1.5 font-medium" style={{ color: C.ink }}>
            <Phone className="w-3.5 h-3.5 flex-shrink-0" style={{ color: ui.fg }} aria-hidden="true" /><span>{s.telefone ? s.telefone.replace(/ (?=\d)/g, "\u00a0").replace(/(\d)-(\d)/g, "$1\u2011$2") : (s.whatsapp ? `WhatsApp ${s.whatsapp}` : s.site ? "Atende pela internet" : "Sem telefone confirmado")}</span>
          </p>
          <p className="mt-0.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />{s.horario}
          </p>
        </div>

        <div className="md:w-[190px] md:flex-shrink-0 flex md:justify-end gap-2">
          {tel && (
            <a href={`tel:${tel}`}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-lg text-xs font-semibold text-white"
              style={{ background: ui.fg }} aria-label={`Ligar para ${s.servico}`}>
              <Phone className="w-3.5 h-3.5" aria-hidden="true" /> Ligar
            </a>
          )}
          {!tel && s.site && (
            <a href={s.site} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-3 rounded-lg text-xs font-semibold text-white"
              style={{ background: ui.fg }} aria-label={`Abrir o site de ${s.servico} em nova aba`}>
              Abrir
            </a>
          )}
          <button onClick={() => setAberto(!aberto)}
            className="inline-flex items-center justify-center gap-1 h-11 px-3 rounded-lg text-xs font-semibold border"
            style={{ borderColor: ui.fg + "55", color: ui.fg, background: C.card }}
            aria-expanded={aberto}>
            Detalhes
            <ChevronDown className="w-3.5 h-3.5 transition-transform" style={{ transform: aberto ? "rotate(180deg)" : "none" }} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* o aviso fica sempre à vista: quem vai sair de casa precisa ler antes */}
      {s.orientacao && (
        <p className="text-sm mx-4 mb-4 px-3 py-2 rounded-lg" style={{ background: "#FCEAF2", color: "#8F2253" }}>
          {s.orientacao}
        </p>
      )}

      {aberto && (
        <div className="px-4 pb-4 border-t" style={{ borderColor: "#F4F0FB" }}>
          {s.sigiloso && (
            <p className="text-sm mt-3 px-3 py-2.5 rounded-lg flex items-start gap-2" style={{ background: C.pinkSoft, color: "#6E1B42" }}>
              <Lock className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span>{TEXTO_SIGILO}</span>
            </p>
          )}
          {!s.sigiloso && s.endereco && (
            <>
              <p className="text-sm mt-3 flex items-start gap-2" style={{ color: C.muted }}>
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />{s.endereco}
              </p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  `${s.servico}, ${s.endereco}, ${cidade || ""} - ${s.uf || "PB"}`
                )}&travelmode=driving`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 h-11 px-4 rounded-lg text-sm font-semibold text-white"
                style={{ background: ui.fg }}
                aria-label={`Traçar rota até ${s.servico} — abre o mapa em nova aba`}
              >
                <Navigation className="w-4 h-4" aria-hidden="true" /> Rota GPS
              </a>
            </>
          )}
          {s.descricao && (
            <p className="text-sm mt-2 leading-relaxed" style={{ color: C.muted }}>{s.descricao}</p>
          )}
          {s.whatsapp && (
            <p className="text-xs mt-2" style={{ color: C.muted }}>WhatsApp: <strong>{s.whatsapp}</strong></p>
          )}
        </div>
      )}
    </div>
  );
}

export default function RedeMunicipios() {
  const navigate = useNavigate();
  const [uf, setUf] = useState("PB");
  const [ibge, setIbge] = useState("");
  const [busca, setBusca] = useState("");
  const [aba, setAba] = useState("Todos os serviços");
  const [cadastrados, setCadastrados] = useState([]);
  /* "carregando" | "pronta" | "erro" — os dados só baixam quando a tela abre */
  const [rede, setRede] = useState("carregando");
  const [tentativa, setTentativa] = useState(0);
  const [verTodos, setVerTodos] = useState(false);

  useEffect(() => {
    let vivo = true;
    setRede("carregando");
    carregarRede(uf)
      .then(() => { if (vivo) setRede("pronta"); })
      .catch(() => { if (vivo) setRede("erro"); });
    return () => { vivo = false; };
  }, [uf, tentativa]);

  useEffect(() => { setVerTodos(false); }, [ibge, aba, busca]);

  /* Serviços municipais verificados (cadastro). Normalizados e com sigilo
     FORÇADO para abrigos — nunca exibimos endereço/coordenada de abrigo. */
  useEffect(() => {
    let vivo = true;
    api.entities.Servico.filter({ active: true })
      .then((rows) => {
        if (!vivo) return;
        const norm = (rows || []).map((r) => {
          const sigiloso = TIPOS_SIGILOSOS.includes(r.type);
          /* cidade detectada ANTES de ocultar o endereço */
          const cidade = detectarCidade(`${r.address || ""} ${r.name || ""}`, MUNICIPIOS);
          return {
            id: `loc-${r.id}`,
            categoria: TIPO_ROTULO[r.type] || "Outros serviços",
            servico: r.name,
            telefone: r.phone || "",
            horario: r.hours || "",
            descricao: r.inclusion_notes || "",
            orientacao: "",
            endereco: sigiloso ? TEXTO_SIGILO : r.address || "",
            sigiloso,
            cidadeIbge: cidade ? cidade.ibge : null,
            local: true,
          };
        });
        setCadastrados(norm);
      })
      .catch(() => {});
    return () => { vivo = false; };
  }, []);

  const estado = estadoDe(uf);
  const municipio = useMemo(() => municipiosDe(uf).find((m) => m.ibge === ibge) || null, [uf, ibge]);

  /* Serviços do município selecionado: os do arquivo verificado + os cadastrados
     cujo endereço menciona a cidade. Sem cidade selecionada, não listamos os
     municipais (evita misturar cidades). */
  const locais = useMemo(() => {
    if (!municipio) return [];
    return ordenarPorRelevancia(servicosDaCidade(ibge, cadastrados));
  }, [municipio, ibge, cadastrados, rede]);

  /* A cidade tem algum serviço ESPECIALIZADO em violência contra a mulher?
     (saúde geral não substitui delegacia/CRAM/abrigo/defensoria) */
  const temEspecializado = useMemo(
    () => locais.some((s) => s.local && ehEspecializado(s)),
    [locais]
  );

  /* abas: só das categorias municipais presentes (os serviços estaduais já
     aparecem no bloco "Atendimento Estadual", não repetimos aqui) */
  const abas = useMemo(() => {
    const cats = [];
    locais.forEach((s) => {
      if (!cats.includes(s.categoria)) cats.push(s.categoria);
    });
    return ["Todos os serviços", ...cats];
  }, [locais]);

  /* se a aba ativa sumir ao trocar de cidade, volta para "Todos" */
  useEffect(() => {
    if (!abas.includes(aba)) setAba("Todos os serviços");
  }, [abas, aba]);

  const lista = useMemo(() => {
    let base = [...locais];
    if (aba !== "Todos os serviços") base = base.filter((s) => s.categoria === aba);
    const q = busca.trim().toLowerCase();
    if (q) base = base.filter((s) =>
      s.servico.toLowerCase().includes(q) || s.categoria.toLowerCase().includes(q) || String(s.telefone).includes(q));
    return base;
  }, [busca, aba, locais]);

  /* Separamos em dois grupos para que a rede especializada não se dilua no
     meio das unidades de saúde. Só agrupamos na aba "Todos"; nas demais a
     lista já é de uma categoria só. */
  const grupoEspecializado = useMemo(() => lista.filter(ehEspecializado), [lista]);
  const grupoDemais = useMemo(() => lista.filter((s) => !ehEspecializado(s)), [lista]);
  const corte = verTodos ? Infinity : 20;
  const agrupar = aba === "Todos os serviços" && grupoEspecializado.length > 0 && grupoDemais.length > 0;

  return (
    <div style={{ background: C.page }}>
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">

        {/* FILTROS */}
        <section>
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-5 h-5" style={{ color: C.pink }} aria-hidden="true" />
            <h2 className="text-xl font-bold" style={{ color: C.ink }}>Encontre ajuda na sua região</h2>
          </div>
          <p className="text-sm mb-4" style={{ color: C.muted }}>
            Escolha o estado e depois a cidade. Temos a Paraíba, Pernambuco, o Rio Grande do Norte e o Ceará.
          </p>

          <div className="rounded-2xl border p-4 md:p-5 grid md:grid-cols-[1fr_1fr_1fr_auto] gap-3 items-end"
            style={{ background: C.card, borderColor: C.border }}>
            <div>
              <label htmlFor="estado" className="text-xs font-medium" style={{ color: C.muted }}>Estado</label>
              <select id="estado" value={uf} onChange={(e) => { setUf(e.target.value); setIbge(""); }}
                className="mt-1.5 w-full h-11 rounded-lg border px-3 text-sm bg-white focus:outline-none focus:ring-2"
                style={{ borderColor: "#C9BDE8", color: C.ink }}>
                {ESTADOS.map((e) => <option key={e.uf} value={e.uf}>{e.nome}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="cidade" className="text-xs font-medium" style={{ color: C.muted }}>Cidade</label>
              <select id="cidade" value={ibge} onChange={(e) => setIbge(e.target.value)}
                className="mt-1.5 w-full h-11 rounded-lg border px-3 text-sm bg-white focus:outline-none focus:ring-2"
                style={{ borderColor: "#C9BDE8", color: C.ink }}>
                <option value="">Escolha a cidade</option>
                {municipiosDe(uf).map((m) => <option key={m.ibge} value={m.ibge}>{m.nome}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="busca" className="text-xs font-medium" style={{ color: C.muted }}>Buscar por Serviço (opcional)</label>
              <input id="busca" value={busca} onChange={(e) => setBusca(e.target.value)}
                placeholder="Ex: mulher, polícia, saúde..."
                className="mt-1.5 w-full h-11 rounded-lg border px-3 text-sm focus:outline-none focus:ring-2"
                style={{ borderColor: "#C9BDE8", color: C.ink }} />
            </div>
            <div className="h-11 px-6 rounded-lg text-sm font-semibold text-white inline-flex items-center justify-center gap-2"
              style={{ background: C.pink }} aria-hidden="true">
              <Search className="w-4 h-4" /> Buscar
            </div>
          </div>
        </section>

        {/* SERVIÇOS DISPONÍVEIS */}
        <section>
          <h2 className="text-xl font-bold" style={{ color: C.ink }}>Serviços disponíveis</h2>
          <p className="text-sm mb-4" style={{ color: C.muted }}>
            Resultados para: {municipio ? `${municipio.nome} – ${uf}` : estado.nome}
            {aba !== "Todos os serviços" ? ` · ${CAT_UI[aba]?.rot || aba}` : ""}
          </p>

          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {abas.map((a) => {
              const ativo = aba === a;
              return (
                <button key={a} onClick={() => setAba(a)}
                  className="flex-shrink-0 h-11 px-4 rounded-lg text-sm font-medium border transition-colors"
                  style={{
                    background: ativo ? C.pinkSoft : C.card,
                    color: ativo ? C.pinkInk : C.muted,
                    borderColor: ativo ? C.pink + "55" : C.border,
                  }}>
                  {a === "Todos os serviços" ? a : (CAT_UI[a]?.rot || a)}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {agrupar ? (
              <>
                <div className="flex items-center gap-2.5 pt-1">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" style={{ color: C.pink }} aria-hidden="true" />
                  <h3 className="text-sm font-bold" style={{ color: C.pinkInk }}>
                    Atendimento especializado em violência contra a mulher
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-md font-medium"
                    style={{ background: C.pinkSoft, color: C.pinkInk }}>
                    {grupoEspecializado.length}
                  </span>
                </div>
                {grupoEspecializado.map((s) => (
                  <LinhaServico key={`${s.id}-${s.servico}`} s={s} cidade={municipio?.nome} />
                ))}

                <div className="flex items-center gap-2.5 pt-5">
                  <Stethoscope className="w-4 h-4 flex-shrink-0" style={{ color: C.teal }} aria-hidden="true" />
                  <h3 className="text-sm font-bold" style={{ color: C.tealInk }}>
                    Outros serviços da cidade
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-md font-medium"
                    style={{ background: C.tealSoft, color: C.tealInk }}>
                    {grupoDemais.length}
                  </span>
                </div>
                {grupoDemais.slice(0, corte).map((s) => (
                  <LinhaServico key={`${s.id}-${s.servico}`} s={s} cidade={municipio?.nome} />
                ))}
              </>
            ) : (
              lista.slice(0, corte).map((s) => (
                <LinhaServico key={`${s.id}-${s.servico}`} s={s} cidade={municipio?.nome} />
              ))
            )}
            {(agrupar ? grupoDemais : lista).length > corte && (
              <button onClick={() => setVerTodos(true)}
                className="w-full h-12 rounded-xl text-sm font-semibold border"
                style={{ background: C.card, color: C.purple, borderColor: C.purple + "66" }}>
                Mostrar todos ({(agrupar ? grupoDemais : lista).length})
              </button>
            )}
            {municipio && rede !== "pronta" && (
              <div className="rounded-xl border p-6 text-center" role="status"
                style={{ background: C.card, borderColor: C.border, color: C.ink }}>
                <p className="text-sm font-medium">
                  {rede === "erro" ? "Não conseguimos carregar a lista agora." : "Carregando os serviços da cidade..."}
                </p>
                {rede === "erro" && (
                  <>
                    <p className="text-sm mt-1" style={{ color: C.muted }}>
                      Ligue 180 para saber onde ir. Em perigo imediato, ligue 190.
                    </p>
                    <button onClick={() => setTentativa((n) => n + 1)}
                      className="mt-3 h-11 px-5 rounded-lg text-sm font-semibold text-white"
                      style={{ background: C.purple }}>
                      Tentar de novo
                    </button>
                  </>
                )}
              </div>
            )}
            {lista.length === 0 && !(municipio && rede !== "pronta") && (
              <div className="rounded-xl border p-6 text-center" style={{ background: C.card, borderColor: C.border }}>
                <MapPin className="w-8 h-8 mx-auto mb-2" style={{ color: "#C9BDE8" }} aria-hidden="true" />
                <p className="text-sm font-medium" style={{ color: C.ink }}>
                  {municipio
                    ? `Nenhum serviço encontrado em ${municipio.nome} com esse filtro.`
                    : "Selecione sua cidade acima"}
                </p>
                <p className="text-sm mt-1" style={{ color: C.muted }}>
                  {municipio
                    ? "Tente outra categoria ou ligue 180."
                    : "Assim mostramos os serviços que atendem você. Os telefones do alto da página funcionam em todo o país."}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* REDE ESPECIALIZADA — referência regional */}
        {municipio && rede === "pronta" && !temEspecializado && (
          <section className="rounded-2xl border p-5" style={{ background: "#FCEAF2", borderColor: "#F0B3CC" }}>
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: C.orange }} aria-hidden="true" />
              <div>
                <p className="font-bold text-sm" style={{ color: C.orangeInk }}>
                  {municipio.nome} não tem serviço especializado próprio
                </p>
                <p className="text-sm mt-1 leading-relaxed" style={{ color: "#6E1B42" }}>
                  Nem toda cidade tem Delegacia da Mulher (DEAM), CRAM, casa abrigo ou
                  Defensoria. Nesses casos, o atendimento é feito por uma <strong>unidade de referência
                  regional</strong> — e você tem direito a ser atendida nela.
                </p>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: "#6E1B42" }}>
                  <strong>Ligue 180</strong> (gratuito, 24h): a central identifica a unidade de referência
                  da sua região e te orienta sobre onde ir e como chegar. Em perigo imediato, ligue{" "}
                  <strong>190</strong>.
                </p>
                <p className="text-sm mt-2 leading-relaxed" style={{ color: "#6E1B42" }}>
                  Você também pode procurar o <strong>CRAS</strong> da sua cidade ou a{" "}
                  <strong>Secretaria de Assistência Social</strong>, que fazem o encaminhamento.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ZONA RURAL */}
        <section className="rounded-2xl border p-5" style={{ background: "#FCEAF2", borderColor: "#F8C6DA" }}>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: C.pinkSoft }}>
              <Info className="w-5 h-5" style={{ color: C.pink }} aria-hidden="true" />
            </div>
            <div>
              <p className="font-bold text-sm" style={{ color: C.pinkInk }}>Mora na zona rural?</p>
              <p className="text-sm mt-1 leading-relaxed" style={{ color: "#6E1B42" }}>
                {ORIENTACAO_ZONA_RURAL}
              </p>
              <p className="text-sm mt-1 leading-relaxed" style={{ color: "#6E1B42" }}>
                Você também pode ligar para o <strong>Disque 180</strong> e ser orientada sobre os serviços
                disponíveis na sua região.
              </p>
            </div>
          </div>
        </section>

        {/* PRECISA DE AJUDA AGORA */}
        <section className="rounded-2xl border p-5 flex flex-col md:flex-row md:items-center gap-4"
          style={{ background: C.card, borderColor: C.border }}>
          <div className="flex items-center gap-3 flex-1">
            <Heart className="w-9 h-9 flex-shrink-0" style={{ color: C.purple }} aria-hidden="true" />
            <div>
              <p className="font-bold text-base" style={{ color: C.ink }}>Precisa de ajuda agora?</p>
              <p className="text-sm" style={{ color: C.muted }}>Não espere. Você merece viver sem violência.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <a href="tel:180"
              className="h-11 px-5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 border"
              style={{ borderColor: C.purple + "66", color: C.purple, background: C.card }}>
              <Phone className="w-4 h-4" aria-hidden="true" /> Ligar para 180
            </a>
            <button onClick={() => navigate("/assistente")}
              className="h-11 px-5 rounded-lg text-sm font-semibold text-white inline-flex items-center gap-2"
              style={{ background: C.purple }}>
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> Assistente
            </button>
          </div>
        </section>

        <p className="text-xs text-center pb-2" style={{ color: "#6A618A" }}>
          Fontes: Ministério da Saúde (CNES), Ministério do Desenvolvimento e Assistência Social
          (Censo SUAS 2024) e, em cada estado, Ministério Público, Defensoria Pública, Tribunal de
          Justiça, Polícia Civil e órgãos de políticas para as mulheres. Endereços e telefones
          podem mudar: ligue antes de ir.
          Última atualização: {DATA_VERIFICACAO}.
        </p>
      </div>
    </div>
  );
}
