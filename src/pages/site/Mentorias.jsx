import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/api/apiClient";
import { useInicioFormacao, useSala } from "@/hooks/useFormacao";
import { MENTORIA_TEMAS, MENTORIA_FORMATOS, MENTORIA_CONTATOS, nomeDe } from "@/data/cursos";
import { CONTATO } from "@/components/site/tokens";
import { Conversa, Rosto, Sozinha } from "@/components/rede/Desenhos";

const PERGUNTAS = [
  ["tema", "Sobre o que você quer conversar?", MENTORIA_TEMAS],
  ["formato", "Como você prefere?", MENTORIA_FORMATOS],
  ["contato", "Qual é a forma segura de falar com você?", MENTORIA_CONTATOS],
];

export function ResumoPedido({ pedido }) {
  return (
    <dl className="resumo">
      <dt>Tema</dt><dd>{nomeDe(MENTORIA_TEMAS, pedido.tema)}</dd>
      <dt>Formato</dt><dd>{nomeDe(MENTORIA_FORMATOS, pedido.formato)}</dd>
      <dt>Contato</dt><dd>{nomeDe(MENTORIA_CONTATOS, pedido.contato)}</dd>
    </dl>
  );
}

function Pedir({ sala, setSala }) {
  const [passo, setPasso] = useState(0);
  const [pedido, setPedido] = useState({});
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const caixa = useRef(null);
  const acompanha = () => requestAnimationFrame(() => {
    caixa.current?.scrollIntoView({ block: "start" });
    caixa.current?.querySelector("h3")?.focus({ preventScroll: true });
  });

  const atual = sala.mentoria;
  if (atual && atual.situacao !== "encerrada") {
    return (
      <div className="pedido" ref={caixa}>
        <h3 tabIndex={-1}>Seu pedido está com a equipe</h3>
        <ResumoPedido pedido={atual} />
        <div className="acoes"><Link className="bt" to="/sala">Ver na minha sala</Link></div>
      </div>
    );
  }

  async function enviar() {
    setErro("");
    setEnviando(true);
    try {
      const mentoria = await api.formacao.pedirMentoria(pedido);
      setSala({ ...sala, mentoria });
      acompanha();
    } catch (e) {
      setErro(e.message);
    } finally {
      setEnviando(false);
    }
  }

  if (passo > 2) {
    return (
      <div className="pedido" ref={caixa}>
        <h3 tabIndex={-1}>Confira e envie</h3>
        <ResumoPedido pedido={pedido} />
        <p>A equipe da Rede lê o pedido e responde do jeito que você escolheu.</p>
        <p className="erro" role="alert">{erro}</p>
        <div className="acoes">
          <button type="button" className="bt" onClick={enviar} disabled={enviando}>{enviando ? "Enviando" : "Enviar pedido"}</button>
          <button type="button" className="bt claro" onClick={() => { setPasso(0); acompanha(); }}>Mudar respostas</button>
        </div>
      </div>
    );
  }

  const [campo, pergunta, opcoes] = PERGUNTAS[passo];
  return (
    <div className="pedido" ref={caixa}>
      <p className="etq">Pergunta {passo + 1} de 3</p>
      <div className="prog" aria-hidden="true"><i style={{ width: `${((passo + 1) / 3) * 100}%` }} /></div>
      <h3 tabIndex={-1}>{pergunta}</h3>
      <div className="opcoes">
        {opcoes.map((o) => (
          <button key={o.id} type="button" className="opcao" aria-pressed={pedido[campo] === o.id}
            onClick={() => { setPedido({ ...pedido, [campo]: o.id }); setPasso(passo + 1); acompanha(); }}>
            {o.quem && <Rosto quem={o.quem} tamanho={56} />}
            <span><b>{o.nome}</b>{o.texto}</span>
          </button>
        ))}
      </div>
      {passo > 0 && <div className="acoes"><button type="button" className="bt claro" onClick={() => { setPasso(passo - 1); acompanha(); }}>Voltar</button></div>}
    </div>
  );
}

function ParaParticipantes({ logada }) {
  return (
    <div className="pedido">
      <h3>Para participantes dos projetos</h3>
      {logada ? (
        <p style={{ marginTop: 10 }}>A sua conta ainda não está em um projeto da Rede. Se você participa de um, peça à equipe para incluir o e-mail desta conta.</p>
      ) : (
        <>
          <p style={{ marginTop: 10 }}>Entre com a conta do seu projeto para escolher o tema e a forma segura de contato.</p>
          <div className="acoes"><Link className="bt" to="/login?next=%2Fmentorias">Entrar para pedir</Link></div>
        </>
      )}
      <h3 style={{ marginTop: 30 }}>Ainda não participa?</h3>
      <p style={{ marginTop: 8 }}>
        Os <Link to="/cursos">cursos do governo</Link> estão abertos a qualquer pessoa. Novos projetos são avisados em{" "}
        <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer">{CONTATO.instagramArroba}</a>. Se precisar de apoio agora,{" "}
        <Link to="/emergencia">veja onde buscar ajuda</Link>.
      </p>
    </div>
  );
}

export default function Mentorias() {
  const { carregando, mentorias_abertas: abertas } = useInicioFormacao();
  const { sala, setSala, logada } = useSala();

  return (
    <div className="rede">
      <section className="faixa rosa">
        <div className="dentro duas">
          <div>
            <h1>Mentorias</h1>
            <p className="lead">Uma pessoa com experiência conversa com você sobre trabalho, negócio ou estudo e ajuda a decidir o próximo passo. É gratuito e para pessoas cadastradas nos projetos aprovados.</p>
            <div className="acoes">
              <button type="button" className="bt" onClick={() => document.getElementById("pedir")?.scrollIntoView()}>
                {abertas ? "Pedir uma mentoria" : "Saber quando abre"}
              </button>
              <a className="bt claro" href={`mailto:${CONTATO.email}?subject=Quero%20ser%20mentora`}>Quero ser mentora</a>
            </div>
          </div>
          <Conversa quem="amiga" />
        </div>
      </section>

      <section className="faixa branco">
        <div className="dentro">
          <h2>Como funciona</h2>
          <ol className="passos">
            <li><h3>Você escolhe o tema</h3>E conta só o que quiser.</li>
            <li><h3>A equipe indica a mentora</h3>Toda mentora passa por seleção e assina termo de sigilo.</li>
            <li><h3>Vocês conversam</h3>Com câmera desligada, se preferir. Dá para trocar de mentora.</li>
            <li><h3>Você sai com um plano</h3>Com os próximos passos e cursos que combinam com você.</li>
          </ol>
          <p className="nota">
            Mentoria não é terapia nem consulta com advogada. Para apoio psicológico, jurídico ou proteção,{" "}
            <Link to="/emergencia">veja os serviços da rede</Link>.
          </p>
        </div>
      </section>

      <section className="faixa lilas" id="pedir">
        <div className="dentro duas" style={{ alignItems: "start" }}>
          <div className="pilha">
            <h2>{abertas ? "Pedir uma mentoria" : "As mentorias estão em preparação"}</h2>
            <p className="lead">
              {abertas
                ? "Três perguntas. A última é sobre a forma segura de falar com você."
                : "Estamos formando o grupo de mentoras. Quando abrir, o pedido é feito aqui mesmo, por quem participa dos projetos."}
            </p>
            <Sozinha quem="protagonista" />
          </div>
          {carregando ? null : abertas && sala?.participa ? <Pedir sala={sala} setSala={setSala} />
            : abertas ? <ParaParticipantes logada={logada} />
            : (
              <div className="pedido">
                <h3>O que você já pode fazer</h3>
                <p style={{ marginTop: 10 }}>Escolher um <Link to="/cursos">curso gratuito do governo</Link>, com certificado e inscrição aberta a qualquer pessoa.</p>
                <p style={{ marginTop: 10 }}>Acompanhar a abertura em <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer">{CONTATO.instagramArroba}</a>.</p>
                <p style={{ marginTop: 10 }}>Se precisar de apoio agora, <Link to="/emergencia">veja onde buscar ajuda</Link>.</p>
              </div>
            )}
        </div>
      </section>
    </div>
  );
}
