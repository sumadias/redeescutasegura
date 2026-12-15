import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "@/api/apiClient";
import { useAuth } from "@/lib/AuthContext";
import { useSala } from "@/hooks/useFormacao";
import { CONTATO } from "@/components/site/tokens";
import { Capa, Pessoa } from "@/components/rede/Desenhos";
import { Progresso } from "@/components/rede/Pecas";
import { ResumoPedido } from "./Mentorias";

/* Plataforma de quem participa dos projetos. Quem decide se a pessoa entra é o
   servidor (api/lib/formacao.php); aqui só mostramos a resposta. */

const contaFeitas = (c) => c.aulas.filter((a) => a.feita).length;
const proxima = (c) => c.aulas.find((a) => !a.feita) || c.aulas[0];

function Porta({ titulo, children }) {
  return (
    <div className="rede">
      <section className="faixa lilas porta">
        <div className="dentro duas">
          <div>
            <h1>Sua sala de aprendizado</h1>
            <p className="lead">Para pessoas cadastradas nos projetos aprovados da Rede. Aqui você assiste às aulas, continua de onde parou e pede mentoria.</p>
            <h2 className="menor">Ainda não participa de um projeto?</h2>
            <p>
              Os <Link to="/cursos">cursos do governo</Link> estão abertos para você agora. Para saber de novos projetos, siga{" "}
              <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer">{CONTATO.instagramArroba}</a>.
            </p>
          </div>
          <div className="pedido"><h2 className="menor" style={{ marginTop: 0 }}>{titulo}</h2>{children}</div>
        </div>
      </section>
    </div>
  );
}

export function PortaDaSala() {
  return (
    <Porta titulo="Entrar">
      <p style={{ marginTop: 10 }}>Use o mesmo e-mail que você deu na inscrição do projeto.</p>
      <div className="acoes">
        <Link className="bt" to="/login?next=%2Fsala">Entrar</Link>
        <Link className="bt claro" to="/register?next=%2Fsala">Primeiro acesso</Link>
      </div>
      <p className="peq" style={{ marginTop: 16 }}>No primeiro acesso você cria uma senha e recebe um código de 6 dígitos por e-mail.</p>
    </Porta>
  );
}

function Avisos({ erro, sala, email, carregar }) {
  if (erro) return <Porta titulo="Não deu para abrir"><p role="alert" style={{ marginTop: 10 }}>{erro}</p><div className="acoes"><button type="button" className="bt" onClick={carregar}>Tentar de novo</button></div></Porta>;
  if (!sala) return <div className="rede"><section className="faixa lilas porta"><div className="dentro"><p role="status">Abrindo a sua sala</p></div></section></div>;
  return (
    <Porta titulo="Esta conta ainda não está em um projeto">
      <p style={{ marginTop: 10, overflowWrap: "anywhere" }}>Você entrou com {email}. Se participa de um projeto da Rede, peça à equipe para incluir este e-mail. Depois é só abrir esta página de novo.</p>
      <div className="acoes"><Link className="bt" to="/cursos">Ver cursos abertos</Link><Link className="bt claro" to="/app/meu-espaco">Ir para o Meu Espaço</Link></div>
    </Porta>
  );
}

const SITUACAO = { aguardando: "Aguardando a equipe", combinada: "Combinada", encerrada: "Encerrada" };

export default function Sala() {
  const { user } = useAuth();
  const { sala, setSala, erro, carregar } = useSala();
  const [aviso, setAviso] = useState("");
  if (!sala?.participa) return <Avisos erro={erro} sala={sala} email={user?.email} carregar={carregar} />;

  const { cursos, mentoria, projetos } = sala;
  const atual = cursos.find((c) => contaFeitas(c) && contaFeitas(c) < c.aulas.length) || cursos.find((c) => contaFeitas(c) < c.aulas.length) || cursos[0];
  const nome = user?.full_name?.split(" ")[0];

  const cancelar = () => api.formacao.cancelarMentoria()
    .then(() => { setSala({ ...sala, mentoria: null }); setAviso("Pedido apagado."); })
    .catch((e) => setAviso(e.message));

  return (
    <div className="rede">
      <section className="faixa branco">
        <div className="dentro">
          <div className="topo-sec">
            <div><h1>{nome ? `Olá, ${nome}` : "Minha sala"}</h1>{projetos.length > 0 && <p className="lead">{projetos.join(", ")}</p>}</div>
            <Link className="bt claro" to="/app/meu-espaco">Meu Espaço</Link>
          </div>
          <div className="sala">
            <div>
              {atual ? (
                <div className="seguir">
                  <div>
                    <p>{contaFeitas(atual) === atual.aulas.length ? "Curso concluído" : contaFeitas(atual) ? "Continue de onde parou" : "Comece por aqui"}</p>
                    <h2>{atual.titulo}</h2>
                    <div style={{ marginTop: 14 }}><Progresso feitas={contaFeitas(atual)} total={atual.aulas.length} /></div>
                    <div className="acoes"><Link className="bt claro" to={`/sala/aula/${proxima(atual).id}`}>{contaFeitas(atual) === atual.aulas.length ? "Rever o curso" : "Ir para a aula"}</Link></div>
                  </div>
                  <Capa qual={atual.capa} />
                </div>
              ) : (
                <div className="bloco"><h3>Os primeiros cursos estão em preparação</h3><p>Quando abrirem, aparecem aqui. Enquanto isso, veja os <Link to="/cursos">cursos gratuitos do governo</Link>.</p></div>
              )}
              {cursos.length > 0 && <>
                <h2 style={{ margin: "40px 0 20px" }}>Meus cursos</h2>
                <div className="cards largos">
                  {cursos.map((c) => (
                    <article className="card" key={c.id}>
                      <Capa qual={c.capa} />
                      <div className="dentro-card">
                        <h3>{c.titulo}</h3><p>{c.texto}</p>
                        <div><Progresso feitas={contaFeitas(c)} total={c.aulas.length} /><Link className="bt" to={`/sala/aula/${proxima(c).id}`} aria-label={`${contaFeitas(c) ? "Continuar" : "Começar"} ${c.titulo}`}>{contaFeitas(c) ? "Continuar" : "Começar"}</Link></div>
                      </div>
                    </article>
                  ))}
                </div>
              </>}
            </div>
            <aside className="lado">
              <div className="bloco r">
                <h3>Minha mentoria</h3>
                {mentoria ? (
                  <>
                    <p><b>{SITUACAO[mentoria.situacao]}</b></p>
                    {mentoria.resposta && <p style={{ whiteSpace: "pre-line" }}>{mentoria.resposta}</p>}
                    <ResumoPedido pedido={mentoria} />
                    <button type="button" className="bt claro" onClick={cancelar}>{mentoria.situacao === "aguardando" ? "Cancelar pedido" : "Apagar pedido"}</button>
                  </>
                ) : sala.mentorias_abertas ? (
                  <><p>Você ainda não pediu.</p><div className="acoes" style={{ marginTop: 12 }}><Link className="bt claro" to="/mentorias">Pedir mentoria</Link></div></>
                ) : <p>As mentorias estão em preparação. Quando abrirem, você pede por aqui.</p>}
                <p className="peq" role="status">{aviso}</p>
              </div>
              <div className="bloco"><h3>Cursos guardados</h3><p>Os cursos do governo que você marcou com o coração ficam em <Link to="/app/salvos">Meus salvos</Link>.</p></div>
              <div className="bloco"><h3>Seu sigilo</h3><p>Nenhuma participante vê as outras. Você pode apagar seu progresso em <Link to="/meus-dados">Meus dados</Link>.</p></div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

/* Vídeo do YouTube só carrega depois do toque: antes disso nada é pedido a
   terceiros. O referrerPolicy do iframe é exigência do player (informa só o
   endereço do site, sem a página). */
function Video({ codigo, titulo }) {
  const [tocando, setTocando] = useState(false);
  return (
    <div className="video">
      {tocando ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${codigo}?autoplay=1&rel=0&cc_load_policy=1&hl=pt-BR`} title={titulo}
          allow="autoplay; encrypted-media; fullscreen" allowFullScreen referrerPolicy="strict-origin" />
      ) : (
        <>
          <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="640" height="360" fill="#E6DEF8" /><circle cx="210" cy="210" r="180" fill="#F8F4FD" />
            <Pessoa quem="orientadora" x={70} y={40} s={0.8} pose="palmas" />
          </svg>
          <button type="button" className="tocar" onClick={() => setTocando(true)} aria-label={`Assistir à aula ${titulo}`}>
            <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="#fff" /></svg>
          </button>
        </>
      )}
    </div>
  );
}

export function Aula() {
  const { id } = useParams();
  const ir = useNavigate();
  const { user } = useAuth();
  const { sala, setSala, erro, carregar } = useSala();
  const [aula, setAula] = useState(null);
  const [falha, setFalha] = useState("");
  const participa = sala?.participa;

  useEffect(() => {
    if (!participa) return undefined;
    let vivo = true;
    setAula(null);
    setFalha("");
    api.formacao.aula(id).then((a) => vivo && setAula(a)).catch((e) => vivo && setFalha(e.message));
    return () => { vivo = false; };
  }, [id, participa]);

  if (!participa) return <Avisos erro={erro} sala={sala} email={user?.email} carregar={carregar} />;
  const curso = sala.cursos.find((c) => c.aulas.some((a) => a.id === id));
  if (!curso) return <Porta titulo="Esta aula não está disponível"><div className="acoes"><Link className="bt" to="/sala">Voltar para a minha sala</Link></div></Porta>;

  const n = curso.aulas.findIndex((a) => a.id === id);
  const { feita } = curso.aulas[n];
  const seguinte = curso.aulas[n + 1];

  async function marcar() {
    setFalha("");
    try {
      await api.formacao.marcar(id, !feita);
      setSala({ ...sala, cursos: sala.cursos.map((c) => c !== curso ? c : { ...c, aulas: c.aulas.map((a) => a.id === id ? { ...a, feita: !feita } : a) }) });
    } catch (e) {
      setFalha(e.message);
    }
  }

  return (
    <div className="rede">
      <section className="faixa claro2">
        <div className="dentro">
          <p style={{ marginBottom: 14 }}><Link to="/sala">Minha sala</Link></p>
          <div className="aula">
            <div>
              {aula?.video && <Video key={aula.id} codigo={aula.video} titulo={aula.titulo} />}
              <h1 className="titulo-aula">{curso.aulas[n].titulo}</h1>
              <p className="lead">Aula {n + 1} de {curso.aulas.length} do curso “{curso.titulo}”.</p>
              {aula?.texto && <p className="texto-aula">{aula.texto}</p>}
              <p className="erro" role="alert">{falha}</p>
              <div className="acoes">
                <button type="button" className={`bt ${feita ? "claro" : ""}`} onClick={marcar}>{feita ? "Marcar como não concluída" : "Concluir aula"}</button>
                {seguinte && <button type="button" className={`bt ${feita ? "" : "claro"}`} onClick={() => ir(`/sala/aula/${seguinte.id}`)}>Próxima aula</button>}
              </div>
              {contaFeitas(curso) === curso.aulas.length && <p className="nota">Você terminou este curso. Parabéns pelo caminho até aqui.</p>}
            </div>
            <aside className="bloco" style={{ background: "var(--lilas)" }}>
              <h3>{curso.titulo}</h3>
              <Progresso feitas={contaFeitas(curso)} total={curso.aulas.length} />
              <ol className="aulas">
                {curso.aulas.map((a) => (
                  <li key={a.id} className={a.feita ? "ok" : ""}>
                    <button type="button" aria-current={a.id === id ? "true" : undefined} onClick={() => ir(`/sala/aula/${a.id}`)}>
                      <i>{a.feita && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>}</i>
                      <span>{a.titulo}{a.feita && <span className="sr-only">, concluída</span>}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
