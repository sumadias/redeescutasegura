import { useEffect } from "react";
import { X } from "lucide-react";
import { sairRapido, getQuickExitUrl } from "@/lib/sairRapido";

/* Re-exportado para nao quebrar quem ja importava daqui. */
export { getQuickExitUrl };

/* A limpeza vive em @/lib/sairRapido: o cabecalho do aplicativo e o heroi
   da Inicio precisam exatamente da mesma. */
const activateExit = sairRapido;


export default function QuickExitButton() {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") activateExit();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <button
      type="button"
      onClick={activateExit}
      className="fixed top-3 right-3 z-50 flex items-center gap-1.5 px-4 h-9 rounded-full bg-slate-900 text-white text-xs font-semibold shadow-lg hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-teal-400 transition-all duration-200"
      aria-label="Sair rapidamente da plataforma. Pressione ESC a qualquer momento."
    >
      <X className="w-3.5 h-3.5" aria-hidden="true" />
      <span>Sair rapidamente</span>
    </button>
  );
}