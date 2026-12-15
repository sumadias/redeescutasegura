import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { House, Phone, BookOpen, MessageCircleHeart, Heart, Menu, X } from "lucide-react";
import QuickExitButton from "@/components/QuickExitButton";
import { useAuth } from "@/lib/AuthContext";
import LogoRES from "./LogoRES";
import { NAV, NAV_MAIS } from "./tokens";

/* Cabeçalho do site. "Sair rápido" faz parte dele (antes flutuava por cima do
   conteúdo). Em telas menores que 1240 px o menu vira gaveta e os cinco
   caminhos principais ficam na barra de baixo. */
export default function SiteHeader() {
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => setAberto(false), [pathname]);

  useEffect(() => {
    const fechar = (e) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, []);

  return (
    <div className="rede" style={{ display: "contents" }}>
      <header className="topo">
        <Link to="/" className="marca" aria-label="Rede Escuta Segura, início">
          <LogoRES tamanho={44} semTexto id="hdr" />
          <b>Rede Escuta Segura</b>
        </Link>

        <nav aria-label="Principal" className="menu">
          {NAV.map((i) => (
            <NavLink key={i.href} to={i.href}>{i.rotulo}</NavLink>
          ))}
        </nav>

        <Link to={isAuthenticated ? "/app/meu-espaco" : "/login?next=%2Fapp%2Fmeu-espaco"} className="bt claro conta">
          {isAuthenticated ? "Meu Espaço" : "Entrar"}
        </Link>
        <QuickExitButton noTopo />
        <button
          type="button"
          className="abre-menu"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          aria-controls="menu-site"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        >
          {aberto ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        {aberto && (
          <nav id="menu-site" className="gaveta" aria-label="Menu completo">
            {[...NAV, ...NAV_MAIS].map((i) => (
              <NavLink key={i.href} to={i.href}>{i.rotulo}</NavLink>
            ))}
            {!isAuthenticated && <Link to="/login?next=%2Fapp%2Fmeu-espaco">Entrar ou criar conta</Link>}
          </nav>
        )}
      </header>
    </div>
  );
}

const ATALHOS = [
  { rotulo: "Início", href: "/", icone: House },
  { rotulo: "Ajuda", href: "/emergencia", icone: Phone },
  { rotulo: "Cursos", href: "/cursos", icone: BookOpen },
  { rotulo: "Mentorias", href: "/mentorias", icone: MessageCircleHeart },
  { rotulo: "Espaço", href: "/app/meu-espaco", icone: Heart },
];

/* Barra fixa do celular e do tablet. */
export function BarraDeBaixo() {
  return (
    <div className="rede" style={{ display: "contents" }}>
      <nav className="baixo" aria-label="Atalhos">
        {ATALHOS.map((a) => (
          <NavLink key={a.href} to={a.href} end={a.href === "/"}>
            <a.icone aria-hidden="true" />
            {a.rotulo}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
