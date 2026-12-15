import { useEffect } from "react";
import { X } from "lucide-react";

const DEFAULT_EXIT_URL = "https://www.google.com/search?q=previsao+do+tempo+hoje";

/* Esc uma vez fecha menus e janelas; duas vezes seguidas sai do site. Antes uma
   única tecla tirava a pessoa daqui, e quem navega por teclado ou leitor de
   tela saía sem querer ao fechar o menu. */
const MS_ENTRE_TOQUES = 700;

export function getQuickExitUrl() {
  try {
    return localStorage.getItem("quick_exit_url") || DEFAULT_EXIT_URL;
  } catch {
    return DEFAULT_EXIT_URL;
  }
}

function activateExit() {
  // Limpar dados sensíveis antes de sair (quick_exit_url é mantido intencionalmente)
  try {
    localStorage.removeItem("esc_anon_id");
    localStorage.removeItem("diary_master_key");
    localStorage.removeItem("chat_session_key");
    sessionStorage.clear();
  } catch {}

  // Substituir histórico para não voltar com "voltar"
  try {
    window.history.replaceState(null, "", "/");
  } catch {}

  window.location.replace(getQuickExitUrl());
}

/* noTopo: dentro do cabeçalho do site. Sem isso, flutua no canto da tela
   (telas do aplicativo, que não têm o cabeçalho). */
export default function QuickExitButton({ noTopo = false }) {
  useEffect(() => {
    let ultimo = 0;
    const handleKeyDown = (e) => {
      if (e.key !== "Escape" || e.repeat) return;
      const agora = Date.now();
      if (agora - ultimo < MS_ENTRE_TOQUES) activateExit();
      ultimo = agora;
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <button
      type="button"
      onClick={activateExit}
      className={
        noTopo
          ? "bt sair"
          : "fixed top-3 right-3 z-50 flex items-center gap-1.5 px-4 h-11 rounded-full bg-[#2E2352] text-white text-sm font-semibold shadow-lg hover:bg-[#46338F] focus:outline-none focus:ring-4 focus:ring-violet-300 transition-all duration-200"
      }
      aria-label="Sair rápido: troca esta página por uma neutra. No teclado, aperte Esc duas vezes."
    >
      {!noTopo && <X className="w-4 h-4" aria-hidden="true" />}
      <span>Sair rápido</span>
    </button>
  );
}
