import { useState } from "react";
import { Link } from "react-router-dom";
import { CenaInicial, Conversa, Seta } from "@/components/rede/Desenhos";
import { CURSOS_GOV } from "@/data/cursos";
import { APPS } from "@/data/aplicativos";
import { LinhaCurso, CartaoApp, Guia, GUIAS } from "@/components/rede/Pecas";

/* Página inicial: pergunta o que a pessoa precisa e leva direto.
   As personagens são as mesmas dos vídeos da Rede. */
const CAMINHOS = [
  {
    id: "ajuda", rotulo: "Preciso de ajuda agora", quem: "orientadora",
    fala: "Estou aqui. Vamos achar o serviço mais perto de você.",
    texto: "Telefones 24 horas e serviços da sua cidade. Sem cadastro.",
    botoes: [["Ver onde buscar ajuda", "/emergencia"]],
  },
  {
    id: "entender", rotulo: "Quero entender o que estou vivendo", quem: "amiga",
    fala: "Dar nome ao que acontece já é um passo.",
    texto: "Guias curtos, em linguagem simples. Você lê no seu tempo.",
    botoes: [["Abrir os guias", "/orientacao"]],
  },
  {
    id: "alguem", rotulo: "Quero ajudar alguém", quem: "amiga",
    fala: "Escutar sem julgar ajuda mais do que dar conselho.",
    texto: "O que dizer, o que evitar e como apoiar sem colocar ninguém em risco.",
    botoes: [["Ver como apoiar", "/orientacao/ajudando"]],
  },
  {
    id: "recomecar", rotulo: "Quero aprender e recomeçar", quem: "protagonista",
    fala: "Um curso curto já é um bom começo.",
    texto: "Cursos gratuitos do governo, abertos a todas as pessoas. Aulas e mentorias da Rede para quem participa dos projetos.",
    botoes: [["Ver os cursos", "/cursos"], ["Conhecer as mentorias", "/mentorias"]],
  },
];
const PONTA = { amiga: "16%", protagonista: "56%", orientadora: "88%" };
const CURSOS_DA_HOME = ["renda", "direitos", "bem"].map((t) => CURSOS_GOV.find((c) => c.tema === t));

export default function Home() {
  const [escolha, setEscolha] = useState(null);
  const [quieto, setQuieto] = useState(false);
  const aberto = escolha || CAMINHOS[0];

  return (
    <div className="rede">
      <div className="urgente">
        <span>Em perigo agora? <a href="tel:190">Ligar 190</a></span>
        <span>Orientação 24 horas: <a href="tel:180">Ligar 180</a></span>
      </div>

      <section className="heroi">
        <div className="dentro">
          <div className="fala-lado">
            <h1>Você não está sozinha</h1>
            <p className="lead">O que você precisa hoje? Escolha e a gente mostra o caminho. Não pedimos cadastro.</p>
            <div className="escolhas">
              {CAMINHOS.map((c) => {
                const on = c.id === aberto.id;
                return (
                  <div key={c.id}>
                    <button type="button" className="escolha" aria-expanded={on} aria-controls={`r-${c.id}`} onClick={() => setEscolha(c)}>
                      {c.rotulo}<Seta />
                    </button>
                    <div className="resposta" id={`r-${c.id}`} hidden={!on}>
                      <p>{c.texto}</p>
                      <div className="acoes">
                        {c.botoes.map(([rotulo, href], i) => (
                          <Link key={href} to={href} className={`bt ${c.id === "ajuda" ? "urg" : i ? "claro" : ""}`}>{rotulo}</Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <button type="button" className="parar" aria-pressed={quieto} onClick={() => setQuieto((v) => !v)}>
              {quieto ? "Retomar movimento" : "Pausar movimento"}
            </button>
          </div>
          <div className={`cena ${quieto ? "quieto" : ""}`}>
            <p className="balao" aria-live="polite" style={{ "--ponta": escolha ? PONTA[escolha.quem] : "50%" }}>
              {escolha ? escolha.fala : "Oi! Que bom que você veio."}
            </p>
            <CenaInicial destaque={escolha?.quem} />
          </div>
        </div>
      </section>

      <section className="faixa branco">
        <div className="dentro">
          <div className="topo-sec">
            <div>
              <h2>Aprender também é recomeçar</h2>
              <p className="lead">Cursos gratuitos do governo, com certificado, abertos a qualquer pessoa. Quem participa dos nossos projetos também terá aulas da Rede.</p>
            </div>
            <Link className="bt" to="/cursos">Cursos e aperfeiçoamento</Link>
          </div>
          <ul className="lista">{CURSOS_DA_HOME.map((c) => <LinhaCurso key={c.id} curso={c} />)}</ul>
        </div>
      </section>

      <section className="faixa rosa">
        <div className="dentro duas">
          <Conversa />
          <div>
            <h2>Mentorias: alguém com experiência ao seu lado</h2>
            <p className="lead">Conversas sobre trabalho, pequeno negócio e estudos, no seu ritmo e do jeito mais seguro para você. Para quem participa dos projetos da Rede.</p>
            <div className="acoes"><Link className="bt" to="/mentorias">Conhecer as mentorias</Link></div>
          </div>
        </div>
      </section>

      <section className="faixa branco">
        <div className="dentro">
          <div className="topo-sec">
            <div>
              <h2>Nossos aplicativos</h2>
              <p className="lead">Gratuitos, para Android. Os três estão em teste, e você pode se inscrever para testar.</p>
            </div>
            <Link className="bt" to="/aplicativos">Conhecer os aplicativos</Link>
          </div>
          <div className="cards">{APPS.map((a) => <CartaoApp key={a.id} app={a} />)}</div>
        </div>
      </section>

      <section className="faixa claro2">
        <div className="dentro">
          <h2>Para ler no seu tempo</h2>
          <div className="guias">{GUIAS.map((g) => <Guia key={g[2]} guia={g} />)}</div>
          <div className="acoes"><Link className="bt claro" to="/orientacao">Ver toda a orientação</Link></div>
        </div>
      </section>

      <section className="faixa roxo">
        <div className="dentro topo-sec">
          <div>
            <h2>Um lugar só seu</h2>
            <p className="lead">Com a sua conta você guarda diário, plano de segurança e cartas. É gratuito e só você lê o que escreve.</p>
          </div>
          <div className="acoes"><Link className="bt claro" to="/app/meu-espaco">Abrir o Meu Espaço</Link></div>
        </div>
      </section>
    </div>
  );
}
