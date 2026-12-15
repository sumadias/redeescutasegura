import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/api/apiClient";
import { useAuth } from "@/lib/AuthContext";
import { useInicioFormacao } from "@/hooks/useFormacao";
import { CURSOS_GOV, CONFERIDO_EM, PLATAFORMAS, TEMAS, semAcento } from "@/data/cursos";
import { Capa, Sozinha } from "@/components/rede/Desenhos";
import { LinhaCurso } from "@/components/rede/Pecas";

const rolar = (id) => document.getElementById(id)?.scrollIntoView();

export default function Cursos() {
  const { isAuthenticated } = useAuth();
  const { carregando, cursos } = useInicioFormacao();
  const [tema, setTema] = useState("todos");
  const [busca, setBusca] = useState("");
  const [salvos, setSalvos] = useState({});
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    if (!isAuthenticated) return;
    api.entities.ItemSalvo.filter({ tipo: "curso" })
      .then((l) => setSalvos(Object.fromEntries((l || []).map((s) => [s.item_path, s.id]))))
      .catch(() => {});
  }, [isAuthenticated]);

  async function guardar(c) {
    try {
      if (salvos[c.link]) {
        await api.entities.ItemSalvo.delete(salvos[c.link]);
        setSalvos(({ [c.link]: _fora, ...resto }) => resto);
        setAviso("Retirado dos seus salvos.");
      } else {
        const s = await api.entities.ItemSalvo.create({ tipo: "curso", item_id: String(c.id), item_titulo: c.titulo, item_path: c.link });
        setSalvos((v) => ({ ...v, [c.link]: s.id }));
        setAviso("Guardado em Meus salvos, no seu espaço.");
      }
    } catch (e) {
      setAviso(e.message);
    }
  }

  const abertos = CURSOS_GOV.filter((c) =>
    (tema === "todos" || c.tema === tema) && semAcento(`${c.titulo} ${c.instituicao}`).includes(semAcento(busca.trim())));

  return (
    <div className="rede">
      <section className="faixa lilas">
        <div className="dentro">
          <h1>Cursos e aperfeiçoamento</h1>
          <p className="lead">Cursos gratuitos do governo, abertos a qualquer pessoa, e as aulas da Rede para quem participa dos nossos projetos.</p>
          <div className="acoes">
            <button type="button" className="bt" onClick={() => rolar("abertos")}>Ver os cursos abertos</button>
            <button type="button" className="bt claro" onClick={() => rolar("da-rede")}>Cursos da Rede</button>
          </div>
        </div>
      </section>

      <section className="faixa branco" id="abertos">
        <div className="dentro">
          <h2>Cursos gratuitos do governo</h2>
          <p className="lead">Você se inscreve no site oficial, com a conta gov.br. Todos abaixo dão certificado.</p>
          <div className="busca">
            <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar: dinheiro, mulheres, tempo" aria-label="Buscar curso" />
          </div>
          <div className="filtros" role="group" aria-label="Filtrar por tema">
            {Object.entries(TEMAS).map(([k, v]) => (
              <button key={k} type="button" aria-pressed={tema === k} onClick={() => setTema(k)}>{v}</button>
            ))}
          </div>
          <ul className="lista">
            {abertos.map((c) => (
              <LinhaCurso key={c.id} curso={c} salvo={!!salvos[c.link]} aoSalvar={isAuthenticated ? guardar : undefined} />
            ))}
          </ul>
          {abertos.length === 0 && <p className="vazio" role="status">Nenhum curso com esse filtro. Tente outro tema.</p>}
          <p className="peq" role="status" style={{ marginTop: 16, fontWeight: 600 }}>{aviso}</p>
          <p className="peq">Carga horária e inscrições abertas conferidas no site oficial em {CONFERIDO_EM}.</p>
        </div>
      </section>

      <section className="faixa claro2" id="da-rede">
        <div className="dentro">
          <div className="topo-sec">
            <div>
              <h2>Cursos da Rede Escuta Segura</h2>
              <p className="lead">Para pessoas cadastradas nos projetos aprovados. Você assiste aqui no site, no seu ritmo.</p>
            </div>
            <Link className="bt claro" to="/sala">{isAuthenticated ? "Ir para a minha sala" : "Entrar na minha sala"}</Link>
          </div>
          {cursos.length > 0 ? (
            <div className="cards">
              {cursos.map((c) => (
                <article className="card" key={c.id}>
                  <Capa qual={c.capa} />
                  <div className="dentro-card">
                    <h3>{c.titulo}</h3>
                    <p>{c.texto}</p>
                    <p className="etq">{c.aulas === 1 ? "1 aula" : `${c.aulas} aulas`}, para participantes dos projetos</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="espera" style={{ background: "#fff" }}>
              <div>
                <h3>{carregando ? "Carregando os cursos" : "Os primeiros cursos estão em preparação"}</h3>
                <p style={{ marginTop: 10 }}>Quando abrirem, aparecem aqui e na sala de quem participa. Enquanto isso, os cursos do governo acima já estão abertos.</p>
              </div>
              <Sozinha quem="amiga" className="" />
            </div>
          )}
        </div>
      </section>

      <section className="faixa branco">
        <div className="dentro">
          <h2>Outros lugares para estudar de graça</h2>
          <div className="trio" style={{ marginTop: 26 }}>
            {PLATAFORMAS.map((p) => (
              <div key={p.nome}>
                <h3>{p.nome}</h3>
                <p className="etq">{p.de}</p>
                <p>{p.texto}</p>
                <a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${p.nome} em nova aba`}>Abrir {p.nome}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faixa rosa">
        <div className="dentro topo-sec">
          <div>
            <h2>Não sabe qual escolher?</h2>
            <p className="lead">As mentorias da Rede são para isso: alguém olha com você e ajuda a montar um plano de estudo.</p>
          </div>
          <div className="acoes"><Link className="bt" to="/mentorias">Conhecer as mentorias</Link></div>
        </div>
      </section>
    </div>
  );
}
