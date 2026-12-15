import { Outlet } from "react-router-dom";
import SiteHeader, { BarraDeBaixo } from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { T } from "./tokens";

/* Casca do site: cabeçalho (com o "Sair rápido"), conteúdo, rodapé e a barra
   de atalhos do celular.
   A rolagem ao trocar de rota é tratada globalmente em <RolagemDeRota />. */
export default function SiteLayout() {
  return (
    <div className="com-barra min-h-screen flex flex-col" style={{ background: T.pagina }}>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:bg-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-bold focus:shadow-lg"
      >
        Ir para o conteúdo principal
      </a>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <BarraDeBaixo />
    </div>
  );
}
