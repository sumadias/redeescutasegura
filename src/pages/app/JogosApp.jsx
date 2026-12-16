import { Link } from "react-router-dom";
import { JOGOS } from "@/data/jogos";
import { A } from "@/components/app/paletaApp";

/* Lista de jogos dentro da casca do aplicativo.
 *
 * SOBRE A DURAÇÃO: o protótipo mostra "10 min", "8 min" e "12 min". Esses
 * números não vieram de cronômetro nem de campo em jogos.js, e são
 * incoerentes entre si — dois jogos com o mesmo número de missões apareciam
 * com 10 e com 8. Em vez de copiá-los, o tempo é calculado do conteúdo real:
 * o texto de cada missão a 180 palavras por minuto, mais 20 segundos por
 * decisão. É estimativa, e o rótulo diz isso ("cerca de"). Quando a equipe
 * cronometrar uma partida de verdade, o valor medido vira campo em jogos.js e
 * esta conta sai. */

/* 130 palavras por minuto, não as 200 de leitura confortável: quem joga isto
   costuma estar em casa cheia, com pouco sossego, e relendo. 25 segundos por
   decisão cobre ler as alternativas e escolher. */
const PALAVRAS_POR_MINUTO = 130;
const SEGUNDOS_POR_DECISAO = 25;

function minutosEstimados(jogo) {
  const missoes = jogo.missoes || [];
  const texto = missoes
    .flatMap((m) => [
      m.intro,
      m.cena,
      m.pergunta,
      /* o retorno de cada alternativa também é lido: é onde o jogo explica */
      ...(m.opcoes || []).flatMap((o) => [o.texto, o.retorno]),
    ])
    .filter(Boolean)
    .join(" ");
  const palavras = texto.split(/\s+/).filter(Boolean).length;
  const minutos = palavras / PALAVRAS_POR_MINUTO + (missoes.length * SEGUNDOS_POR_DECISAO) / 60;
  return Math.max(3, Math.round(minutos));
}

const CORES = {
  sementes: { fg: A.verde, bg: A.menta },
  rede: { fg: A.roxo, bg: A.lilas },
  missao: { fg: A.rosa, bg: A.rosaSuave },
};

export default function JogosApp() {
  const lista = Object.values(JOGOS);

  return (
    <div className="px-4 py-4 max-w-md mx-auto">
      <p className="text-sm leading-relaxed" style={{ color: A.texto }}>
        Aprenda no seu ritmo, sem pontuação e sem julgamento.
      </p>

      <ul className="mt-3 space-y-3">
        {lista.map((jogo) => {
          const cor = CORES[jogo.id] || { fg: A.roxo, bg: A.lilas };
          const missoes = jogo.missoes?.length ?? 0;
          const minutos = minutosEstimados(jogo);
          return (
            <li
              key={jogo.id}
              className="rounded-2xl border p-4"
              style={{ background: A.cartao, borderColor: A.borda }}
            >
              <div className="flex items-start gap-3">
                <span
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
                  style={{ background: cor.bg }}
                  aria-hidden="true"
                >
                  {jogo.icone}
                </span>
                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-bold leading-snug" style={{ color: A.tinta }}>
                    {jogo.titulo}
                  </h2>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: A.texto }}>
                    {jogo.resumo}
                  </p>
                  <p className="text-[11px] mt-2" style={{ color: A.apagado }}>
                    {jogo.publico}
                    {missoes > 0 ? ` · ${missoes} missões · cerca de ${minutos} min` : ""}
                  </p>
                </div>
              </div>

              <Link
                to={`/jogos/${jogo.id}`}
                className="mt-3 h-11 w-full rounded-xl text-sm font-bold text-white inline-flex items-center justify-center focus:outline-none focus:ring-4"
                style={{ background: cor.fg }}
              >
                Começar
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="text-xs leading-relaxed mt-5" style={{ color: A.apagado }}>
        Não há placar, ranking nem resposta que te culpe. Você pode parar quando
        quiser e voltar depois.
      </p>
    </div>
  );
}
