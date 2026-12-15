import { useState, useEffect, useRef } from "react";
import {
  Accessibility, X, Type, AlignJustify, Pause, Volume2, RotateCcw, Check, Underline,
} from "lucide-react";
import { useAcessibilidade } from "@/hooks/useAcessibilidade";
import { useLeituraEmVoz } from "@/hooks/useLeituraEmVoz";

/* Controles de acessibilidade, presentes em todo o site (WCAG 2.2 AA / eMAG).
 *
 * Fica no canto INFERIOR direito, longe do botão "Sair rapidamente" (superior
 * direito), para os dois nunca se encostarem. É o único FAB permanente além
 * daquele.
 */
const NIVEIS_FONTE = ["Padrão", "Grande", "Maior", "Máxima"];

export default function BarraAcessibilidade() {
  const [aberto, setAberto] = useState(false);
  const { prefs, mudarFonte, alternar, redefinir } = useAcessibilidade();
  const { disponivel, lendo, lerConteudo, parar } = useLeituraEmVoz();
  const painelRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const semAlteracao =
    prefs.fonte === 0 && !prefs.espacado && !prefs.semMovimento && !prefs.sublinhar;

  const linhaBotao = "w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-left transition-colors border";

  return (
    <>
      {/* gatilho */}
      <button
        onClick={() => setAberto((v) => !v)}
        className="a11y-botao fixed bottom-4 right-4 z-40 w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-white focus:outline-none focus:ring-4 focus:ring-violet-300 transition-transform hover:scale-105"
        style={{ background: "#5E45B0" }}
        aria-expanded={aberto}
        aria-controls="painel-acessibilidade"
        aria-label="Acessibilidade: ajustar fonte, contraste e leitura"
      >
        <Accessibility className="w-6 h-6" aria-hidden="true" />
      </button>

      {aberto && (
        <div
          id="painel-acessibilidade"
          ref={painelRef}
          role="dialog"
          aria-label="Opções de acessibilidade"
          className="a11y-painel fixed bottom-20 right-4 z-40 w-[290px] max-w-[calc(100vw-2rem)] rounded-2xl border shadow-2xl p-4"
          style={{ background: "#FFFFFF", borderColor: "#D9CFF0" }}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-sm" style={{ color: "#2E2352" }}>Acessibilidade</p>
            <button onClick={() => setAberto(false)} className="p-1 rounded-lg hover:bg-violet-50"
              aria-label="Fechar">
              <X className="w-4 h-4" style={{ color: "#5F5680" }} />
            </button>
          </div>

          {/* tamanho da fonte */}
          <div className="mb-3">
            <p className="text-xs font-semibold mb-1.5 flex items-center gap-1.5" style={{ color: "#4F4570" }}>
              <Type className="w-3.5 h-3.5" aria-hidden="true" /> Tamanho do texto
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => mudarFonte(-1)} disabled={prefs.fonte === 0}
                className="w-9 h-9 rounded-lg border font-bold disabled:opacity-40"
                style={{ borderColor: "#D9CFF0", color: "#5E45B0" }} aria-label="Diminuir texto">
                A−
              </button>
              <div className="flex-1 text-center text-sm font-medium" style={{ color: "#2E2352" }}
                role="status" aria-live="polite">
                {NIVEIS_FONTE[prefs.fonte]}
              </div>
              <button onClick={() => mudarFonte(1)} disabled={prefs.fonte === 3}
                className="w-9 h-9 rounded-lg border font-bold text-lg disabled:opacity-40"
                style={{ borderColor: "#D9CFF0", color: "#5E45B0" }} aria-label="Aumentar texto">
                A+
              </button>
            </div>
          </div>

          {/* espaçamento */}
          <button
            onClick={() => alternar("espacado")}
            className={linhaBotao + " mb-2"}
            style={{
              borderColor: prefs.espacado ? "#5E45B0" : "#D9CFF0",
              background: prefs.espacado ? "#E6DEF8" : "#FFF",
              color: "#2E2352",
            }}
            aria-pressed={prefs.espacado}
          >
            <AlignJustify className="w-4 h-4 flex-shrink-0" style={{ color: "#5E45B0" }} aria-hidden="true" />
            <span className="flex-1">Mais espaçamento</span>
            {prefs.espacado && <Check className="w-4 h-4" style={{ color: "#5E45B0" }} aria-hidden="true" />}
          </button>

          {/* reduzir movimento */}
          <button
            onClick={() => alternar("semMovimento")}
            className={linhaBotao + " mb-2"}
            style={{
              borderColor: prefs.semMovimento ? "#5E45B0" : "#D9CFF0",
              background: prefs.semMovimento ? "#E6DEF8" : "#FFF",
              color: "#2E2352",
            }}
            aria-pressed={prefs.semMovimento}
          >
            <Pause className="w-4 h-4 flex-shrink-0" style={{ color: "#5E45B0" }} aria-hidden="true" />
            <span className="flex-1">Reduzir animações</span>
            {prefs.semMovimento && <Check className="w-4 h-4" style={{ color: "#5E45B0" }} aria-hidden="true" />}
          </button>

          {/* sublinhar links */}
          <button
            onClick={() => alternar("sublinhar")}
            className={linhaBotao + " mb-2"}
            style={{
              borderColor: prefs.sublinhar ? "#5E45B0" : "#D9CFF0",
              background: prefs.sublinhar ? "#E6DEF8" : "#FFF",
              color: "#2E2352",
            }}
            aria-pressed={prefs.sublinhar}
          >
            <Underline className="w-4 h-4 flex-shrink-0" style={{ color: "#5E45B0" }} aria-hidden="true" />
            <span className="flex-1">Sublinhar links</span>
            {prefs.sublinhar && <Check className="w-4 h-4" style={{ color: "#5E45B0" }} aria-hidden="true" />}
          </button>

          {/* ler em voz alta */}
          {disponivel && (
            <button
              onClick={() => (lendo ? parar() : lerConteudo())}
              className={linhaBotao}
              style={{
                borderColor: lendo ? "#5E45B0" : "#D9CFF0",
                background: lendo ? "#E6DEF8" : "#FFF",
                color: "#2E2352",
              }}
              aria-pressed={lendo}
            >
              <Volume2 className="w-4 h-4 flex-shrink-0" style={{ color: "#5E45B0" }} aria-hidden="true" />
              <span className="flex-1">{lendo ? "Parar leitura" : "Ouvir esta página"}</span>
            </button>
          )}

          {!semAlteracao && (
            <button onClick={redefinir}
              className="w-full mt-3 text-xs font-medium inline-flex items-center justify-center gap-1.5 py-1.5"
              style={{ color: "#5F5680" }}>
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Restaurar padrão
            </button>
          )}

          <p className="text-xs mt-3 leading-snug" style={{ color: "#5F5680" }}>
            A leitura em voz usa a voz do seu aparelho. Nada do que você lê é enviado para fora.
          </p>
        </div>
      )}
    </>
  );
}
