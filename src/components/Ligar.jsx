import { useEffect, useRef, useState, useCallback } from "react";
import { Phone, X } from "lucide-react";
import { T } from "@/components/site/tokens";

/* Confirmação antes de discar.
 *
 * POR QUE EXISTE: o telefone fica no bolso e muitas vezes é compartilhado. Um
 * toque acidental numa lista de serviços já discava para a Delegacia da
 * Mulher, e a ligação aparece no registro de chamadas de quem estiver com o
 * aparelho. A confirmação é barreira contra o acidente, não contra a pessoa:
 * um toque, sem digitar nada, com o número em corpo grande.
 *
 * POR QUE É GLOBAL: existem 26 links "tel:" espalhados por 16 arquivos, em
 * formatos diferentes. Trocar um por um seria 26 chances de quebrar um
 * layout, e o 27º link que alguém escrever amanhã escaparia. Um só ouvinte
 * na fase de captura pega todos, inclusive os futuros.
 *
 * COMO ESCAPAR: `data-ligar-imediato` no link desliga a confirmação. Serve
 * para as telas em que a pessoa já declarou perigo (/agora, /app/emergencia):
 * ali o botão JÁ é a resposta a uma pergunta explícita, e um passo a mais
 * custa segundos.
 *
 * ESC NÃO FECHA O DIÁLOGO, de propósito. ESC é a tecla da saída rápida
 * (QuickExitButton) e precisa continuar funcionando mesmo com o diálogo
 * aberto — a saída rápida é a função mais crítica do produto.
 */

/* Descobre um rótulo legível para o número, na ordem: atributo explícito,
   rótulo de acessibilidade, texto visível do link. */
function rotuloDoLink(el, numero) {
  const explicito = el.getAttribute("data-ligar-rotulo");
  if (explicito) return explicito;
  const aria = el.getAttribute("aria-label");
  if (aria) return aria.replace(/^ligar para\s*/i, "").trim();
  const texto = (el.textContent || "").replace(/\s+/g, " ").trim();
  if (texto && texto !== numero) return texto.slice(0, 80);
  return "";
}

function Dialogo({ numero, rotulo, descricao, aoFechar }) {
  const confirmarRef = useRef(null);
  const caixaRef = useRef(null);

  useEffect(() => {
    confirmarRef.current?.focus();
  }, []);

  /* Prende o Tab dentro do diálogo: são só dois controles, então basta
     alternar entre eles quando o foco tentar sair. */
  function aoTeclar(e) {
    if (e.key !== "Tab") return;
    const focaveis = caixaRef.current?.querySelectorAll("a, button");
    if (!focaveis || focaveis.length === 0) return;
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4"
      style={{ background: "rgba(31,27,51,0.55)" }}
      onClick={aoFechar}
      onKeyDown={aoTeclar}
    >
      <div
        ref={caixaRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmar-ligacao-numero"
        className="w-full max-w-sm rounded-3xl p-6 shadow-2xl"
        style={{ background: T.cartao }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-sm font-semibold" style={{ color: T.texto }}>
          Confirmar chamada
        </p>

        <p
          id="confirmar-ligacao-numero"
          className="text-4xl font-extrabold mt-3 tracking-tight tabular-nums"
          style={{ color: T.tinta }}
        >
          {numero}
        </p>
        {rotulo ? (
          <p className="text-base font-semibold mt-1 leading-snug" style={{ color: T.tinta }}>
            {rotulo}
          </p>
        ) : null}
        {descricao ? (
          <p className="text-sm mt-2 leading-relaxed" style={{ color: T.texto }}>
            {descricao}
          </p>
        ) : null}

        <div className="flex flex-col gap-2 mt-6">
          <a
            ref={confirmarRef}
            href={`tel:${numero}`}
            data-ligar-imediato="true"
            onClick={aoFechar}
            className="h-14 rounded-2xl text-base font-bold text-white inline-flex items-center justify-center gap-2 focus:outline-none focus:ring-4"
            style={{ background: T.rosa }}
          >
            <Phone className="w-5 h-5" aria-hidden="true" />
            Ligar agora
          </a>
          <button
            type="button"
            onClick={aoFechar}
            className="h-12 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-1.5 border focus:outline-none focus:ring-4"
            style={{ borderColor: T.borda, color: T.texto }}
          >
            <X className="w-4 h-4" aria-hidden="true" />
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

/* Montado uma única vez, na raiz. Intercepta qualquer clique num link tel:. */
export function ConfirmacaoDeChamada() {
  const [pedido, setPedido] = useState(null);

  const aoClicar = useCallback((e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    const link = e.target?.closest?.('a[href^="tel:"]');
    if (!link) return;
    if (link.hasAttribute("data-ligar-imediato")) return;

    const numero = link.getAttribute("href").slice(4).replace(/\D/g, "");
    if (!numero) return;

    e.preventDefault();
    setPedido({
      numero,
      rotulo: rotuloDoLink(link, numero),
      descricao: link.getAttribute("data-ligar-descricao") || "",
    });
  }, []);

  useEffect(() => {
    document.addEventListener("click", aoClicar, true);
    return () => document.removeEventListener("click", aoClicar, true);
  }, [aoClicar]);

  if (!pedido) return null;
  return <Dialogo {...pedido} aoFechar={() => setPedido(null)} />;
}

/* Link de telefone com rótulo e descrição explícitos, para as telas novas.
 * Links "tel:" antigos continuam funcionando — a confirmação é global. */
export default function Ligar({
  numero,
  rotulo,
  descricao,
  imediato = false,
  className,
  style,
  children,
}) {
  const limpo = String(numero).replace(/\D/g, "");
  return (
    <a
      href={`tel:${limpo}`}
      className={className}
      style={style}
      data-ligar-rotulo={rotulo || undefined}
      data-ligar-descricao={descricao || undefined}
      data-ligar-imediato={imediato ? "true" : undefined}
      aria-label={
        imediato
          ? `Ligar para ${rotulo || limpo}`
          : `Ligar para ${rotulo || limpo}. Pede confirmação antes de discar.`
      }
    >
      {children}
    </a>
  );
}
