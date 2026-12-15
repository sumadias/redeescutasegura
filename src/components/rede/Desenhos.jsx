import { personagem } from "./personagens";

/* Ilustrações do site: as personagens dos vídeos da Rede, nas cores da logo.
   O SVG vem de texto fixo do próprio código (nunca de quem usa o site), por
   isso o dangerouslySetInnerHTML é seguro aqui. */

const CORACAO =
  "M50,88 C22,66 8,50 8,32 C8,18 18,10 30,10 C40,10 47,17 50,24 C53,17 60,10 70,10 C82,10 92,18 92,32 C92,50 78,66 50,88 Z";

export function Pessoa({ quem, x = 0, y = 0, s = 1, pose, sobe = false }) {
  return (
    <g
      data-p={quem}
      style={{ transform: sobe ? "translateY(-26px)" : undefined }}
      dangerouslySetInnerHTML={{ __html: personagem(quem, { x, y, s, pose }) }}
    />
  );
}

export function Anel({ cx, cy, r }) {
  return <circle cx={cx} cy={cy} r={r} fill="#F8F4FD" stroke="#8571D6" strokeWidth={r * 0.2} />;
}

export function Rosto({ quem, tamanho = 64 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="60 40 240 240" aria-hidden="true">
      <Pessoa quem={quem} />
    </svg>
  );
}

/* As três, dentro do anel da logo. `destaque` é quem está falando. */
export function CenaInicial({ destaque }) {
  return (
    <svg viewBox="0 0 640 560" role="img" aria-label="Três mulheres lado a lado dentro do anel roxo da logo">
      <Anel cx={330} cy={330} r={236} />
      <Pessoa quem="amiga" x={36} y={176} s={0.78} sobe={destaque === "amiga"} />
      <Pessoa quem="orientadora" x={372} y={190} s={0.76} sobe={destaque === "orientadora"} />
      <Pessoa quem="protagonista" x={162} y={190} s={0.94} sobe={destaque === "protagonista"} />
    </svg>
  );
}

export function Conversa({ quem = "protagonista" }) {
  return (
    <svg className="chao" viewBox="0 0 560 400" role="img" aria-label="Mentora e participante conversando">
      <circle cx="280" cy="250" r="216" fill="#F8C6DA" />
      <Pessoa quem={quem} x={30} y={70} s={0.76} pose="peito" />
      <Pessoa quem="orientadora" x={262} y={62} s={0.78} />
    </svg>
  );
}

export function Sozinha({ quem, className = "chao" }) {
  return (
    <svg className={className} viewBox="0 0 480 330" aria-hidden="true">
      <Anel cx={240} cy={230} r={160} />
      <Pessoa quem={quem} x={78} y={30} s={0.9} />
    </svg>
  );
}

/* Capas dos cursos da Rede. A equipe escolhe uma ao cadastrar o curso. */
const CAPAS = {
  celular: ["#E6DEF8", <>
    <rect x="122" y="22" width="84" height="156" rx="16" fill="#2E2352" /><rect x="130" y="34" width="68" height="130" rx="8" fill="#fff" />
    <path d="M150 92v-12a14 14 0 0 1 28 0v12" fill="none" stroke="#5E45B0" strokeWidth="7" /><rect x="142" y="90" width="44" height="36" rx="8" fill="#5E45B0" />
    <circle cx="164" cy="107" r="5" fill="#F8C6DA" /><circle cx="82" cy="62" r="20" fill="#F8C6DA" /><circle cx="250" cy="138" r="28" fill="#CFC3EE" />
  </>],
  balanca: ["#FCEAF2", <>
    <path d="M160 36v120M120 160h80" stroke="#5E45B0" strokeWidth="9" strokeLinecap="round" /><path d="M88 62q72-30 144 0" fill="none" stroke="#5E45B0" strokeWidth="8" strokeLinecap="round" />
    <path d="M88 62l-28 54h56zM232 62l-28 54h56z" fill="none" stroke="#46338F" strokeWidth="4" /><path d="M54 116h68a34 28 0 0 1-68 0z" fill="#EE8DB4" />
    <path d="M198 116h68a34 28 0 0 1-68 0z" fill="#9482E3" /><circle cx="160" cy="34" r="10" fill="#46338F" />
  </>],
  banca: ["#E6DEF8", <>
    <rect x="78" y="112" width="164" height="62" rx="6" fill="#fff" /><rect x="70" y="100" width="180" height="16" rx="6" fill="#46338F" />
    <path d="M84 46v56M236 46v56" stroke="#46338F" strokeWidth="7" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${66 + i * 37.6} 30h37.6v30a18.8 16 0 0 1-37.6 0z`} fill={i % 2 ? "#fff" : "#EE8DB4"} />)}
    <circle cx="120" cy="92" r="10" fill="#9482E3" /><circle cx="146" cy="90" r="12" fill="#EE7DA9" /><rect x="176" y="76" width="34" height="26" rx="5" fill="#5E45B0" />
  </>],
  caderno: ["#FCEAF2", <>
    <g transform="rotate(-7 160 100)"><rect x="92" y="30" width="128" height="146" rx="10" fill="#5E45B0" /><rect x="106" y="30" width="114" height="146" rx="8" fill="#fff" />
      <path transform="translate(134 54) scale(.6)" d={CORACAO} fill="#EE8DB4" /><path d="M124 128h78M124 146h56" stroke="#CFC3EE" strokeWidth="7" strokeLinecap="round" /></g>
    <path d="M218 168l34-96 18 7-34 95-16 14z" fill="#9482E3" /><path d="M218 168l2 20 16-14z" fill="#2E2352" />
  </>],
};
export const NOMES_CAPA = { celular: "Celular com cadeado", balanca: "Balança", banca: "Banca de vendas", caderno: "Caderno e lápis" };

export function Capa({ qual }) {
  const [fundo, desenho] = CAPAS[qual] || CAPAS.caderno;
  return (
    <svg className="capa" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="320" height="200" fill={fundo} />
      {desenho}
    </svg>
  );
}

export function Seta() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}
