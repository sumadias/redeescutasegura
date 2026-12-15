import { Link } from "react-router-dom";
import { TELEFONES, CONTATO } from "./tokens";

/* Rodapé do site. Só aponta para página que existe. */
const COLUNAS = [
  {
    titulo: "Ajuda",
    itens: [
      ["Serviços por cidade", "/emergencia"],
      ["Orientação", "/orientacao"],
      ["Assistente da Rede", "/assistente"],
      ["O que é violência contra a mulher", "/app/o-que-e-violencia"],
      ["Quando ocorre a violência doméstica", "/app/violencia-domestica"],
      ["Meus direitos", "/app/direitos"],
    ],
  },
  {
    titulo: "Aprender",
    itens: [
      ["Cursos e aperfeiçoamento", "/cursos"],
      ["Mentorias", "/mentorias"],
      ["Minha sala", "/sala"],
      ["Jogos educativos", "/jogos"],
      ["Nossos aplicativos", "/aplicativos"],
    ],
  },
  {
    titulo: "A Rede",
    itens: [
      ["Sobre a Rede", "/sobre"],
      ["Nossos projetos", "/projetos"],
      ["Meu Espaço", "/app/meu-espaco"],
      ["Segurança no site", "/seguranca"],
      ["Política de Privacidade", "/privacidade"],
      ["Meus dados", "/meus-dados"],
    ],
  },
];

export default function SiteFooter() {
  return (
    <div className="rede">
      <footer className="rodape">
        <div className="dentro">
          <div>
            <h2>Rede Escuta Segura</h2>
            <p>Você não está sozinha. Estamos aqui por você.</p>
            <a href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
            <a href={CONTATO.instagram} target="_blank" rel="noopener noreferrer"
              aria-label={`Instagram da Rede Escuta Segura, ${CONTATO.instagramArroba}, abre em nova aba`}>
              {CONTATO.instagramArroba}
            </a>
            <p className="peq">Estes canais são para parcerias e imprensa. Para pedir ajuda, ligue 180 ou 190.</p>
          </div>

          {COLUNAS.map((c) => (
            <div key={c.titulo}>
              <h2>{c.titulo}</h2>
              {c.itens.map(([rotulo, href]) => <Link key={href} to={href}>{rotulo}</Link>)}
            </div>
          ))}

          <p className="ligar">
            <span>Ligar agora:</span>
            {TELEFONES.map((t) => (
              <a key={t.numero} href={`tel:${t.numero}`} aria-label={`Ligar para ${t.numero}, ${t.sub}`}>{t.nome}</a>
            ))}
          </p>
          <p className="fim">
            Uma iniciativa da Nous Inovação &amp; Tecnologia Inova Simples I.S. CNPJ 65.276.411/0001-50.
            © {new Date().getFullYear()} Rede Escuta Segura.
          </p>
        </div>
      </footer>
    </div>
  );
}
