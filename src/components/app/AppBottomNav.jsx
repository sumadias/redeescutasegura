import { NavLink } from "react-router-dom";
import { Home, Lock, Rocket, Smartphone } from "lucide-react";
import { A } from "@/components/app/paletaApp";

/* Os quatro destinos do aplicativo, na ordem do protótipo aprovado.
 *
 * "Telefones úteis" e "Buscar ajuda" não estão aqui: os dois vivem dentro de
 * Ajuda. Quatro destinos é o limite em que a barra continua legível com
 * rótulo escrito — e rótulo escrito é requisito, porque ícone sozinho não
 * atende quem usa leitor de tela nem quem não reconhece o desenho.
 *
 * A versão anterior deste arquivo tinha cinco destinos, apontava para
 * /app/menu e /app/jornada (rota desligada por flag) e não era importada em
 * lugar nenhum — era código morto. */
const DESTINOS = [
  { rotulo: "Início", icone: Home, para: "/app/inicio" },
  { rotulo: "Meu Espaço", icone: Lock, para: "/app/meu-espaco" },
  { rotulo: "Jogos", icone: Rocket, para: "/app/jogos" },
  { rotulo: "Ajuda", icone: Smartphone, para: "/app/ajuda" },
];

export default function AppBottomNav() {
  return (
    <nav
      aria-label="Navegação principal do aplicativo"
      className="fixed bottom-0 inset-x-0 z-40 border-t"
      style={{
        background: A.cartao,
        borderColor: A.borda,
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <ul className="flex">
        {DESTINOS.map(({ rotulo, icone: Icone, para }) => (
          <li key={para} className="flex-1">
            <NavLink
              to={para}
              className="flex flex-col items-center justify-center gap-1 h-16 focus:outline-none focus:ring-4 focus:ring-inset"
              style={({ isActive }) => ({
                color: isActive ? A.roxoEscuro : A.apagado,
                fontWeight: isActive ? 700 : 500,
              })}
            >
              {({ isActive }) => (
                <>
                  <Icone
                    className="w-5 h-5"
                    aria-hidden="true"
                    strokeWidth={isActive ? 2.4 : 1.8}
                  />
                  <span className="text-[11px] leading-none">{rotulo}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
