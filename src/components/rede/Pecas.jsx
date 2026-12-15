import { Link } from "react-router-dom";

/* Peças repetidas entre as páginas novas. */

export const GUIAS = [
  ["O que é violência contra a mulher", "As formas que a lei reconhece, com exemplos do dia a dia.", "/app/o-que-e-violencia"],
  ["Quando ocorre a violência doméstica", "Sinais, ciclo e o que fazer em cada momento.", "/app/violencia-domestica"],
  ["Meus direitos", "Medida protetiva e atendimento gratuito.", "/app/direitos"],
  ["Rota de atendimento", "O que acontece em cada porta, sem ordem obrigatória.", "/orientacao/rota"],
];

export function Guia({ guia: [titulo, texto, href] }) {
  return <Link to={href}><b>{titulo}</b>{texto}</Link>;
}

/* Curso do governo. `salvo`/`aoSalvar` só para quem está com a conta aberta. */
export function LinhaCurso({ curso, salvo = false, aoSalvar }) {
  return (
    <li>
      <div className="t">
        <h3>{curso.titulo}</h3>
        <p className="peq">{curso.instituicao}, na Escola Virtual.Gov</p>
      </div>
      <span className="h">{curso.horas}h <small>on-line</small></span>
      {aoSalvar ? (
        <button type="button" className="coracao" aria-pressed={salvo} aria-label={`Guardar ${curso.titulo}`} onClick={() => aoSalvar(curso)}>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20C5 14.500 3 11.500 3 8.500 3 6 5 4 7.500 4c2 0 3.500 1 4.500 3 1-2 2.500-3 4.500-3C19 4 21 6 21 8.500c0 3-2 6-9 11.500z" />
          </svg>
        </button>
      ) : <span aria-hidden="true" />}
      <a className="bt claro" href={curso.link} target="_blank" rel="noopener noreferrer"
        aria-label={`Ver no site oficial, em nova aba: ${curso.titulo}`}>
        Ver no site oficial
      </a>
    </li>
  );
}

export function Fone({ app, comTexto = false }) {
  return (
    <span className="fone">
      <img src={app.tela} alt={comTexto ? app.alt : ""} width="540" height="810" loading="lazy" decoding="async" />
    </span>
  );
}

export function CartaoApp({ app }) {
  return (
    <article className="card">
      <div className="palco mini"><Fone app={app} /></div>
      <div className="dentro-card">
        <div className="app-nome">
          <img src={app.icone} alt="" width="48" height="48" loading="lazy" />
          <div><h3>{app.nome}</h3><p className="selo">Em teste</p></div>
        </div>
        <p>{app.resumo}</p>
      </div>
    </article>
  );
}

export function Progresso({ feitas, total }) {
  const n = total ? Math.round((feitas / total) * 100) : 0;
  return (
    <>
      <span className="peq">{feitas} de {total} aulas</span>
      <div className="prog" role="progressbar" aria-valuenow={n} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso">
        <i style={{ width: `${n}%` }} />
      </div>
    </>
  );
}
