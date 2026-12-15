import { Link } from "react-router-dom";
import RedeMunicipios from "@/components/RedeMunicipios";
import { Rosto } from "@/components/rede/Desenhos";
import { TELEFONES } from "@/components/site/tokens";

/* "Buscar ajuda": telefones 24 horas primeiro, depois os serviços por cidade.
   O cartão do 190 é o único em rosa forte, para ser achado na hora. */
export default function Emergencia() {
  return (
    <>
      <div className="rede">
        <section className="faixa lilas ajuda-topo">
          <div className="dentro">
            <div className="duas">
              <div>
                <h1>Onde buscar ajuda</h1>
                <p className="lead">Toque no número para ligar. Todos atendem 24 horas, de graça, em toda a Paraíba.</p>
                <p className="peq" style={{ marginTop: 12 }}>Esta página não pede cadastro e não guarda a cidade que você escolhe.</p>
                <div className="acoes"><Link className="bt claro" to="/assistente">Perguntar ao assistente</Link></div>
              </div>
              <span className="retrato"><Rosto quem="orientadora" tamanho={220} /></span>
            </div>
            <div className="fones">
              {TELEFONES.map((t) => (
                <a key={t.numero} href={`tel:${t.numero}`} aria-label={`Ligar ${t.numero}, ${t.sub}`} className={t.numero === "190" ? "perigo" : undefined}>
                  <b>{t.numero}</b>
                  <strong>{t.sub}</strong>
                  {t.para}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
      <RedeMunicipios />
    </>
  );
}
