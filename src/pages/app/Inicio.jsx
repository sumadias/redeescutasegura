import { Link } from "react-router-dom";
import { Lock, FileText, Search, Smartphone, Heart, Accessibility, LogOut } from "lucide-react";
import { A } from "@/components/app/paletaApp";
import IlustracaoAcolhimento from "@/components/app/IlustracaoAcolhimento";
import { sairRapido } from "@/lib/sairRapido";
import Ligar from "@/components/Ligar";

/* Início do aplicativo, conforme o protótipo "Direção 1 — Acolhimento Calmo".
 *
 * O herói vai de borda a borda e engole o cabeçalho: marca, acessibilidade e
 * saída rápida ficam sobre o roxo, não numa barra branca separada. Por isso a
 * casca (AppShell) não desenha cabeçalho nesta rota — quem desenha é esta
 * tela.
 *
 * A ordem não é decorativa. Emergência primeiro, sem rolagem, porque quem
 * abre o app em risco não procura menu. Depois os quatro caminhos, com o
 * espaço privado antes dos serviços públicos. */

const CAMINHOS = [
  {
    para: "/app/meu-espaco",
    icone: Lock,
    fg: A.roxo,
    bg: A.lilas,
    titulo: "Meu Espaço",
    texto: "Diário, plano de segurança e calma.",
    selo: "Privado e só seu",
  },
  {
    para: "/app/jogos",
    icone: FileText,
    fg: A.verde,
    bg: A.menta,
    titulo: "Jogos educativos",
    texto: "Aprenda e se fortaleça de forma leve.",
  },
  {
    para: "/app/mapa",
    icone: Search,
    fg: A.rosa,
    bg: A.rosaSuave,
    titulo: "Buscar ajuda",
    texto: "Serviços na sua cidade, sem GPS.",
  },
  {
    para: "/app/telefones",
    icone: Smartphone,
    fg: A.roxo,
    bg: A.lilas,
    titulo: "Telefones úteis",
    texto: "Emergência, apoio e orientação.",
  },
];

/* Moldura do ícone dentro dos botões de emergência, como no protótipo. */
function IconeTelefone({ cor }) {
  return (
    <span
      className="w-7 h-8 rounded-md border-2 flex items-center justify-center flex-shrink-0"
      style={{ borderColor: cor }}
      aria-hidden="true"
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: cor }} />
    </span>
  );
}

export default function Inicio() {
  return (
    <div>
      {/* HERÓI — cabeçalho, chamada e emergência, tudo sobre o roxo */}
      <section
        className="relative overflow-hidden px-4 pt-3 pb-5 min-h-[330px] flex flex-col"
        style={{
          background: "linear-gradient(158deg, #6B21C8 0%, #7C33DA 48%, #9B5BE8 100%)",
        }}
      >
        <IlustracaoAcolhimento className="absolute inset-y-0 right-[-42px] h-full w-auto pointer-events-none" />

        {/* linha da marca */}
        <div className="relative flex items-start gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-[15px] font-bold text-white leading-tight">Rede Escuta Segura</p>
            <p className="text-[11px] leading-tight" style={{ color: "#DCCBF7" }}>
              Você não está sozinha.
            </p>
          </div>

          {/* Abre o painel que já existe, acionando o gatilho dele. Assim esta
              tela não precisa conhecer o estado do BarraAcessibilidade. */}
          <button
            type="button"
            onClick={() =>
              document.querySelector('[aria-controls="painel-acessibilidade"]')?.click()
            }
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 focus:outline-none focus:ring-4"
            style={{ background: "rgba(255,255,255,0.22)", color: "#FFFFFF" }}
            aria-label="Acessibilidade: ajustar fonte, contraste e leitura"
          >
            <Accessibility className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={sairRapido}
            className="h-8 px-3 rounded-full text-xs font-bold inline-flex items-center gap-1.5 flex-shrink-0 focus:outline-none focus:ring-4"
            style={{ background: "#FFFFFF", color: A.rosaTinta }}
            aria-label="Saída rápida. Fecha o aplicativo e abre uma página neutra. Também funciona pela tecla Esc."
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            Saída rápida
          </button>
        </div>

        {/* chamada */}
        <h1
          className="relative text-[28px] font-extrabold text-white leading-[1.1] tracking-tight mt-6 max-w-[64%]"
          style={{ fontFamily: "var(--font-inter, Inter), system-ui, sans-serif" }}
        >
          Como podemos ajudar agora?
        </h1>
        <p
          className="relative text-[13px] mt-2 leading-snug max-w-[58%]"
          style={{ color: "#DCCBF7" }}
        >
          Você importa. Há ajuda e você não está sozinha.
        </p>

        {/* emergência */}
        <div className="relative flex gap-2.5 mt-auto pt-6">
          <Ligar
            numero="190"
            rotulo="Polícia Militar"
            descricao="Emergência policial. Use quando houver risco agora."
            className="flex-1 h-[62px] rounded-2xl flex items-center justify-center gap-2.5 px-3 focus:outline-none focus:ring-4"
            style={{ background: A.rosa, color: "#FFFFFF" }}
          >
            <IconeTelefone cor="#FFFFFF" />
            <span className="text-left">
              <span className="block text-base font-extrabold leading-none">Ligar 190</span>
              <span className="block text-[11px] leading-none mt-1 opacity-90">
                perigo imediato
              </span>
            </span>
          </Ligar>

          <Ligar
            numero="180"
            rotulo="Central de Atendimento à Mulher"
            descricao="Orientação, informação e denúncia. Gratuito e sigiloso, 24 horas."
            className="flex-1 h-[62px] rounded-2xl flex items-center justify-center gap-2.5 px-3 focus:outline-none focus:ring-4"
            style={{ background: "#FFFFFF", color: A.tinta }}
          >
            <IconeTelefone cor={A.roxo} />
            <span className="text-left">
              <span className="block text-base font-extrabold leading-none">Disque 180</span>
              <span className="block text-[11px] leading-none mt-1" style={{ color: A.texto }}>
                orientação
              </span>
            </span>
          </Ligar>
        </div>
      </section>

      {/* OS QUATRO CAMINHOS */}
      <section className="px-4 pt-4" style={{ background: A.cartao }}>
        <h2
          className="text-[17px] font-extrabold"
          style={{ color: A.tinta, fontFamily: "var(--font-inter, Inter), system-ui, sans-serif" }}
        >
          Cuidado e apoio no seu tempo
        </h2>
        <p className="text-xs mt-0.5" style={{ color: A.apagado }}>
          Escolha o caminho que faz sentido agora.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-3">
          {CAMINHOS.map((c) => (
            <Link
              key={c.para}
              to={c.para}
              className="rounded-2xl border p-3.5 flex flex-col min-h-[126px] focus:outline-none focus:ring-4"
              style={{ background: A.cartao, borderColor: A.borda }}
            >
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{ background: c.bg }}
              >
                <c.icone className="w-[18px] h-[18px]" style={{ color: c.fg }} aria-hidden="true" />
              </span>
              <p className="text-sm font-bold leading-snug" style={{ color: A.tinta }}>
                {c.titulo}
              </p>
              <p className="text-[11px] mt-1 leading-snug flex-1" style={{ color: A.texto }}>
                {c.texto}
              </p>
              {c.selo ? (
                <span
                  className="text-[10px] font-semibold mt-2 inline-flex items-center gap-1 self-start rounded-full px-2 py-1"
                  style={{ background: c.bg, color: c.fg }}
                >
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  {c.selo}
                </span>
              ) : null}
            </Link>
          ))}
        </div>

        {/* ACOLHIMENTO */}
        <div
          className="rounded-2xl p-3.5 flex items-start gap-2.5 mt-3 mb-4"
          style={{ background: A.lilas }}
        >
          <Heart
            className="w-[18px] h-[18px] flex-shrink-0 mt-0.5"
            style={{ color: A.roxo }}
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-bold leading-tight" style={{ color: A.tinta }}>
              Você não está sozinha.
            </p>
            <p className="text-[11px] mt-0.5 leading-snug" style={{ color: A.texto }}>
              Proteção, orientação e autonomia. Sem custo.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
