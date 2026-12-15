/* Gravura da seção Jogos Educativos: um livro aberto com as peças dos jogos
 * (quebra-cabeça, dado) e o coração da marca, ligados por uma trilha pontilhada.
 * Cores chapadas da logo, sem brilho nem filtro. Decorativa, por isso aria-hidden. */
const LIVRO = "M310 262 C 262 232, 190 226, 132 240 L 132 356 C 190 342, 262 348, 310 378 C 358 348, 430 342, 488 356 L 488 240 C 430 226, 358 232, 310 262 Z";

export default function GravuraJogos({ className = "" }) {
  return (
    <svg viewBox="40 20 540 380" className={className} aria-hidden="true" focusable="false">
      <path d="M120 196 C 175 96, 265 78, 310 128 C 356 178, 440 150, 496 92" fill="none"
        stroke="#5E45B0" strokeWidth="4" strokeDasharray="1 14" strokeLinecap="round" />

      <path d={LIVRO} transform="translate(0 14)" fill="#5E45B0" stroke="#5E45B0" strokeWidth="14" strokeLinejoin="round" />
      <path d={LIVRO} fill="#FFFFFF" />
      <path d="M310 262 L 310 378" stroke="#D9CFF0" strokeWidth="5" strokeLinecap="round" />
      <g stroke="#D9CFF0" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M172 274 C 214 270, 254 276, 284 288" />
        <path d="M172 300 C 214 296, 254 302, 284 314" />
        <path d="M172 326 C 208 322, 242 326, 268 334" />
        <path d="M336 288 C 366 276, 406 270, 448 274" />
        <path d="M336 314 C 366 302, 406 296, 448 300" />
        <path d="M352 334 C 378 326, 412 322, 448 326" />
      </g>

      <path transform="translate(62 150) rotate(-14) scale(0.82)" fill="#F8C6DA"
        d="M8 26 L30 26 C30 10, 62 10, 62 26 L84 26 L84 48 C100 48, 100 80, 84 80 L84 102 L8 102 Z" />

      <g transform="translate(452 44) rotate(12)">
        <rect width="86" height="86" rx="20" fill="#FFFFFF" />
        <g fill="#5E45B0">
          <circle cx="24" cy="24" r="7" /><circle cx="62" cy="24" r="7" /><circle cx="43" cy="43" r="7" />
          <circle cx="24" cy="62" r="7" /><circle cx="62" cy="62" r="7" />
        </g>
      </g>

      <path transform="translate(262 52) scale(0.96)" fill="#B02E69"
        d="M50,88 C22,66 8,50 8,32 C8,18 18,10 30,10 C40,10 47,17 50,24 C53,17 60,10 70,10 C82,10 92,18 92,32 C92,50 78,66 50,88 Z" />
    </svg>
  );
}
