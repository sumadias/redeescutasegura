import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Wind, Sparkles, Pencil, Image as ImageIcon, Trash2, Heart, Phone, Play, Pause } from "lucide-react";
import QuickExitButton from "@/components/QuickExitButton";
import { GravuraSol } from "@/components/art/Gravuras";

const TABS = [
  { id: "respirar", label: "Respirar", icon: Wind },
  { id: "praticas", label: "Práticas", icon: Sparkles },
  { id: "criar",    label: "Criar",    icon: Pencil },
  { id: "galeria",  label: "Galeria",  icon: ImageIcon },
];

// Ciclo de respiração (segundos). Conteúdo próprio do app.
const FASES = [
  { nome: "Inspire pelo nariz", dur: 4 },
  { nome: "Segure com gentileza", dur: 4 },
  { nome: "Solte o ar devagar", dur: 6 },
];

// Técnica 5-4-3-2-1 de aterramento — texto próprio, em linguagem simples.
const ATERRAMENTO = [
  { n: 5, texto: "coisas que você pode VER ao seu redor" },
  { n: 4, texto: "coisas que você pode TOCAR" },
  { n: 3, texto: "sons que você pode OUVIR" },
  { n: 2, texto: "cheiros que você pode SENTIR" },
  { n: 1, texto: "coisa boa em você mesma" },
];

// Afirmações de acolhimento — texto próprio da Rede Escuta Segura.
const AFIRMACOES = [
  "O que eu sinto é válido.",
  "Eu mereço cuidado e respeito.",
  "Um passo de cada vez já é coragem.",
  "Minha segurança vem em primeiro lugar.",
  "Eu posso pedir ajuda quando precisar.",
  "Eu não estou sozinha.",
];

function Respiracao() {
  const [ativo, setAtivo] = useState(false);
  const [fase, setFase] = useState(0);

  useEffect(() => {
    if (!ativo) return;
    const t = setTimeout(() => setFase(f => (f + 1) % FASES.length), FASES[fase].dur * 1000);
    return () => clearTimeout(t);
  }, [ativo, fase]);

  const alvo = !ativo ? 0.7 : (fase === 2 ? 0.6 : 1);
  const dur = !ativo ? 0.8 : FASES[fase].dur;

  return (
    <div className="flex flex-col items-center text-center py-4">
      <div className="relative flex items-center justify-center" style={{ width: 240, height: 240 }}>
        <motion.div
          animate={{ scale: alvo }}
          transition={{ duration: dur, ease: "easeInOut" }}
          className="rounded-full flex items-center justify-center"
          style={{ width: 200, height: 200, background: "#FCEAF2", border: "2px solid #B02E6933" }}
        >
          <span className="text-base font-semibold px-4" style={{ color: "#B02E69" }}>
            {ativo ? FASES[fase].nome : "Pronta?"}
          </span>
        </motion.div>
      </div>

      <button
        onClick={() => { setFase(0); setAtivo(a => !a); }}
        className="mt-6 inline-flex items-center gap-2 h-12 px-6 rounded-xl text-sm font-semibold text-white transition-colors focus:outline-none focus:ring-2"
        style={{ background: "#B02E69" }}
      >
        {ativo ? <><Pause className="w-4 h-4" /> Pausar</> : <><Play className="w-4 h-4" /> Começar a respirar</>}
      </button>

      <p className="text-sm mt-4 max-w-xs leading-relaxed" style={{ color: "#5F5680" }}>
        Acompanhe o círculo: quando cresce, inspire; quando diminui, solte o ar.
        Repita quantas vezes quiser. Não há pressa.
      </p>
    </div>
  );
}

export default function ArteEscuta() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("respirar");
  const [galeria, setGaleria] = useState([]);
  const [textoLivre, setTextoLivre] = useState("");
  const [salvouTexto, setSalvouTexto] = useState(false);
  const [afirmacao, setAfirmacao] = useState(0);
  const fileRef = useRef();

  function salvarTexto() {
    if (!textoLivre.trim()) return;
    setGaleria(prev => [
      { id: Date.now(), tipo: "texto", conteudo: textoLivre.trim(), data: new Date().toLocaleDateString("pt-BR") },
      ...prev,
    ]);
    setTextoLivre("");
    setSalvouTexto(true);
    setTimeout(() => setSalvouTexto(false), 2500);
  }

  function adicionarImagem(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setGaleria(prev => [
      { id: Date.now(), tipo: "imagem", conteudo: url, data: new Date().toLocaleDateString("pt-BR") },
      ...prev,
    ]);
    e.target.value = "";
  }

  function excluir(id) {
    setGaleria(prev => prev.filter(item => item.id !== id));
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#FAF8FE" }}>
      <QuickExitButton />

      {/* Header com marca-d'água */}
      <div className="px-4 pt-14 pb-3 max-w-md mx-auto w-full relative overflow-hidden">
        <button
          onClick={() => navigate("/app/meu-espaco")}
          className="flex items-center gap-2 min-h-11 text-sm mb-2 focus:outline-none focus:ring-2 rounded"
          style={{ color: "#5F5680" }}
        >
          <ArrowLeft className="w-4 h-4" /> Voltar
        </button>
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#FCEAF2" }}>
            <GravuraSol size={24} color="#B02E69" opacity={1} />
          </div>
          <div>
            <h1 className="text-xl font-semibold" style={{ color: "#2E2352", fontFamily: "var(--font-lora)" }}>Arte de Escuta Digital</h1>
            <p className="text-sm" style={{ color: "#5F5680" }}>Espaço seguro de expressão e autocuidado</p>
          </div>
        </div>
      </div>

      {/* Aviso */}
      <div className="mx-4 max-w-md self-center w-full mb-3">
        <div className="rounded-xl px-4 py-2.5 text-sm border" style={{ background: "#FCEAF2", color: "#8F2253", borderColor: "#8F225322" }}>
          Conteúdo próprio, pensado com cuidado para você. Você pode sair a qualquer momento.
        </div>
      </div>

      {/* Abas */}
      <div className="px-4 max-w-md mx-auto w-full">
        <div className="flex gap-1 rounded-xl p-1 mb-4" style={{ background: "#F4F0FB" }}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex flex-col items-center gap-0.5 py-2 px-1 rounded-lg text-xs font-semibold transition-all focus:outline-none focus:ring-2"
              style={{
                background: activeTab === tab.id ? "#fff" : "transparent",
                color: activeTab === tab.id ? "#B02E69" : "#5F5680",
                boxShadow: activeTab === tab.id ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
              }}
              aria-label={tab.label}
            >
              <tab.icon className="w-4 h-4" />
              <span className="leading-tight">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 px-4 pb-10 max-w-md mx-auto w-full">
        <AnimatePresence mode="wait">
          {activeTab === "respirar" && (
            <motion.div key="respirar" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="rounded-xl border p-4 bg-white" style={{ borderColor: "#D9CFF0" }}>
                <p className="font-semibold text-sm mb-1" style={{ color: "#2E2352" }}>Respiração guiada</p>
                <p className="text-sm mb-2" style={{ color: "#5F5680" }}>Um exercício simples para acalmar o corpo em momentos difíceis.</p>
                <Respiracao />
              </div>
            </motion.div>
          )}

          {activeTab === "praticas" && (
            <motion.div key="praticas" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              {/* Aterramento 5-4-3-2-1 */}
              <div className="rounded-xl border p-4 bg-white" style={{ borderColor: "#D9CFF0" }}>
                <p className="font-semibold text-sm" style={{ color: "#2E2352" }}>Aterramento 5-4-3-2-1</p>
                <p className="text-sm mt-0.5 mb-3" style={{ color: "#5F5680" }}>
                  Quando a ansiedade apertar, volte ao presente notando, com calma:
                </p>
                <ul className="space-y-2">
                  {ATERRAMENTO.map(item => (
                    <li key={item.n} className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold" style={{ background: "#FCEAF2", color: "#B02E69" }}>
                        {item.n}
                      </span>
                      <span className="text-sm" style={{ color: "#2E2352" }}>{item.texto}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Afirmações */}
              <div className="rounded-xl border p-5 text-center" style={{ borderColor: "#5E45B022", background: "#F4F0FB" }}>
                <Heart className="w-5 h-5 mx-auto mb-2" style={{ color: "#5E45B0" }} aria-hidden="true" />
                <p className="text-base font-semibold leading-relaxed" style={{ color: "#46338F", fontFamily: "var(--font-lora)" }}>
                  "{AFIRMACOES[afirmacao]}"
                </p>
                <button
                  onClick={() => setAfirmacao(a => (a + 1) % AFIRMACOES.length)}
                  className="mt-3 text-xs font-semibold underline underline-offset-2 focus:outline-none focus:ring-2 rounded"
                  style={{ color: "#5E45B0" }}
                >
                  Próxima afirmação
                </button>
              </div>

              {/* Apoio oficial e gratuito */}
              <div className="rounded-xl border p-4 bg-white" style={{ borderColor: "#D9CFF0" }}>
                <p className="font-semibold text-sm mb-2" style={{ color: "#2E2352" }}>Precisa conversar agora?</p>
                <div className="space-y-2">
                  <a href="tel:188" className="flex items-center gap-3 rounded-xl px-3 py-2.5 border transition-colors" style={{ borderColor: "#5E45B022", background: "#F4F0FB" }}>
                    <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#5E45B0" }} />
                    <span className="text-sm" style={{ color: "#46338F" }}><strong>CVV — 188</strong> · apoio emocional 24h, gratuito e sigiloso</span>
                  </a>
                  <a href="tel:180" className="flex items-center gap-3 rounded-xl px-3 py-2.5 border transition-colors" style={{ borderColor: "#B02E6922", background: "#FCEAF2" }}>
                    <Phone className="w-4 h-4 flex-shrink-0" style={{ color: "#B02E69" }} />
                    <span className="text-sm" style={{ color: "#B02E69" }}><strong>Ligue 180</strong> · Central de Atendimento à Mulher, 24h e gratuita</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "criar" && (
            <motion.div key="criar" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="rounded-xl border p-4 space-y-3 bg-white" style={{ borderColor: "#D9CFF0" }}>
                <p className="font-semibold text-sm" style={{ color: "#2E2352" }}>Escrita expressiva</p>
                <p className="text-sm" style={{ color: "#5F5680" }}>Escreva livremente. Não precisa fazer sentido. Só precisa ser seu.</p>
                <textarea
                  value={textoLivre}
                  onChange={e => setTextoLivre(e.target.value)}
                  placeholder="O que está no seu coração agora?"
                  rows={5}
                  className="w-full rounded-xl border px-3 py-2.5 text-base resize-none focus:outline-none focus:ring-2"
                  style={{ borderColor: "#D9CFF0", color: "#2E2352", background: "#FAF8FE" }}
                />
                <div className="flex gap-2">
                  <button
                    onClick={salvarTexto}
                    disabled={!textoLivre.trim()}
                    className="flex-1 h-11 rounded-xl text-sm font-semibold text-white transition-colors disabled:opacity-40 focus:outline-none focus:ring-2"
                    style={{ background: "#B02E69" }}
                  >
                    {salvouTexto ? "Salvo na galeria" : "Salvar na minha galeria"}
                  </button>
                  <button
                    onClick={() => setTextoLivre("")}
                    className="h-11 px-3 rounded-xl text-sm border transition-colors focus:outline-none focus:ring-2"
                    style={{ borderColor: "#D9CFF0", color: "#5F5680" }}
                    aria-label="Limpar texto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-xl border p-4 space-y-3 bg-white" style={{ borderColor: "#D9CFF0" }}>
                <p className="font-semibold text-sm" style={{ color: "#2E2352" }}>Adicionar imagem</p>
                <p className="text-sm" style={{ color: "#5F5680" }}>Foto, desenho escaneado ou qualquer imagem que represente como você está.</p>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={adicionarImagem} />
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-full h-11 rounded-xl border-2 border-dashed text-sm font-semibold transition-colors focus:outline-none focus:ring-2"
                  style={{ borderColor: "#C9BDE8", color: "#5F5680" }}
                >
                  + Escolher imagem do dispositivo
                </button>
                <p className="text-xs" style={{ color: "#6A618A" }}>Salvo apenas neste dispositivo. Não enviado para servidores.</p>
              </div>
            </motion.div>
          )}

          {activeTab === "galeria" && (
            <motion.div key="galeria" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {galeria.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="flex justify-center">
                    <GravuraSol size={80} color="#B02E69" opacity={0.8} />
                  </div>
                  <p className="text-base font-semibold" style={{ color: "#2E2352", fontFamily: "var(--font-lora)" }}>Sua galeria está vazia</p>
                  <p className="text-sm italic" style={{ color: "#B02E69", fontFamily: "var(--font-lora)" }}>Crie algo na aba "Criar" para ver aqui.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs" style={{ color: "#5F5680" }}>
                    {galeria.length} {galeria.length === 1 ? "criação" : "criações"} · Visível apenas para você
                  </p>
                  {galeria.map(item => (
                    <div key={item.id} className="rounded-xl border p-4 bg-white" style={{ borderColor: "#D9CFF0" }}>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="text-xs" style={{ color: "#6A618A" }}>{item.data}</span>
                        <button
                          onClick={() => excluir(item.id)}
                          className="p-1 rounded hover:bg-red-50 transition-colors focus:outline-none focus:ring-2"
                          aria-label="Excluir esta criação"
                        >
                          <Trash2 className="w-3.5 h-3.5" style={{ color: "#B91C1C" }} />
                        </button>
                      </div>
                      {item.tipo === "texto" ? (
                        <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#2E2352" }}>{item.conteudo}</p>
                      ) : (
                        <img src={item.conteudo} alt="Criação" className="w-full rounded-lg object-cover max-h-48" />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
