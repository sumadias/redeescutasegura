import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, LogOut, Accessibility } from "lucide-react";
import { A } from "@/components/app/paletaApp";
import AppBottomNav from "@/components/app/AppBottomNav";
import { sairRapido } from "@/lib/sairRapido";

/* Título do cabeçalho por rota. A Início não está aqui de propósito: naquela
   tela o cabeçalho faz parte do herói roxo e quem o desenha é a própria
   página, como no protótipo. */
const TITULOS = {
  "/app/meu-espaco": "Meu Espaço",
  "/app/jogos": "Jogos educativos",
  "/app/ajuda": "Ajuda",
  "/app/telefones": "Telefones úteis",
  "/app/mapa": "Buscar ajuda",
  "/app/mapa-completo": "Mapa da rede",
};

function Cabecalho() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-30 border-b"
      style={{ background: A.cartao, borderColor: A.borda }}
    >
      <div className="flex items-center gap-1.5 h-14 px-3">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center flex-shrink-0 focus:outline-none focus:ring-4"
          style={{ color: A.texto }}
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <h1 className="text-base font-bold flex-1 min-w-0 truncate" style={{ color: A.tinta }}>
          {TITULOS[pathname] || "Rede Escuta Segura"}
        </h1>

        {/* Aciona o gatilho do painel que já existe, em vez de duplicar estado. */}
        <button
          type="button"
          onClick={() =>
            document.querySelector('[aria-controls="painel-acessibilidade"]')?.click()
          }
          className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 focus:outline-none focus:ring-4"
          style={{ background: A.lilas, color: A.roxo }}
          aria-label="Acessibilidade: ajustar fonte, contraste e leitura"
        >
          <Accessibility className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={sairRapido}
          className="h-8 px-3 rounded-full text-xs font-bold inline-flex items-center gap-1.5 flex-shrink-0 border focus:outline-none focus:ring-4"
          style={{ borderColor: A.rosaSuave, background: A.rosaSuave, color: A.rosaTinta }}
          aria-label="Saída rápida. Fecha o aplicativo e abre uma página neutra. Também funciona pela tecla Esc."
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          Sair
        </button>
      </div>
    </header>
  );
}

export default function AppShell() {
  const { pathname } = useLocation();
  const naInicio = pathname === "/app/inicio";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: A.cartao }}>
      {naInicio ? null : <Cabecalho />}
      {/* pb-20 reserva a altura da barra inferior fixa, senão o último cartão
          de cada tela fica escondido atrás dela */}
      <main className="flex-1 pb-20">
        <Outlet />
      </main>
      <AppBottomNav />
    </div>
  );
}
