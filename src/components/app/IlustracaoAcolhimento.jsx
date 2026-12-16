/* Ilustração do herói da Início: mulher de olhos fechados, mãos em volta de um
 * coração que brilha, folhas ao fundo.
 *
 * É uma reconstrução em SVG da imagem do protótipo, que não veio junto com os
 * arquivos. Em SVG ela acompanha o gradiente do herói em qualquer tamanho de
 * tela, não pesa no pacote e não precisa de requisição extra.
 *
 * O desenho é feito para SE FUNDIR no roxo, não para se recortar contra ele:
 * as bordas de baixo desaparecem por máscara e o cabelo usa tons do próprio
 * gradiente. Por isso não há contorno em lugar nenhum.
 *
 * A ordem de empilhamento importa e é esta: brilho, folhas, massa de cabelo,
 * corpo, rosto, franja, mechas laterais, braços, mãos, coração. Trocar a ordem
 * faz o rosto cobrir o cabelo e a moça ficar careca.
 *
 * Quando o arquivo original aparecer, troque este componente por uma <img> e
 * apague este arquivo.
 */
export default function IlustracaoAcolhimento({ className, style }) {
  return (
    <svg
      viewBox="0 0 260 340"
      aria-hidden="true"
      className={className}
      style={style}
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ac-cabelo" x1="60" y1="20" x2="205" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#180733" />
          <stop offset="0.5" stopColor="#2E0F5C" />
          <stop offset="1" stopColor="#5A2BA0" />
        </linearGradient>
        <linearGradient id="ac-cabeloLuz" x1="86" y1="34" x2="176" y2="150" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A874EC" stopOpacity="0.5" />
          <stop offset="1" stopColor="#A874EC" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ac-pele" x1="104" y1="58" x2="158" y2="140" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBE6D8" />
          <stop offset="1" stopColor="#E0AC90" />
        </linearGradient>
        <linearGradient id="ac-roupa" x1="52" y1="180" x2="212" y2="340" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0CCFB" />
          <stop offset="1" stopColor="#9E6FE4" />
        </linearGradient>
        <linearGradient id="ac-folha" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#C49BF5" stopOpacity="0.38" />
          <stop offset="1" stopColor="#8A5AD8" stopOpacity="0.12" />
        </linearGradient>
        <radialGradient id="ac-halo" cx="0" cy="0" r="1"
          gradientTransform="translate(130 242) scale(96)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE6F2" stopOpacity="0.80" />
          <stop offset="0.42" stopColor="#FF93C8" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FF7FC0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ac-haloForte" cx="0" cy="0" r="1"
          gradientTransform="translate(130 240) scale(46)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="0.6" stopColor="#FFD2E8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FFC2E0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ac-coracao" x1="106" y1="218" x2="154" y2="266" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFCCE4" />
        </linearGradient>

        <linearGradient id="ac-desvanece" x1="0" y1="272" x2="0" y2="340" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id="ac-mascara">
          <rect x="0" y="0" width="260" height="272" fill="#FFFFFF" />
          <rect x="0" y="272" width="260" height="68" fill="url(#ac-desvanece)" />
        </mask>
      </defs>

      <g mask="url(#ac-mascara)">
        <g transform="translate(0,-30)">
        {/* folhas ao fundo */}
        <g fill="url(#ac-folha)">
          <path d="M236 34c-32-14-64 4-70 26s18 44 44 42 54-54 26-68Z" />
          <path d="M18 92c28-26 62-22 70-4s-14 46-42 50S6 104 18 92Z" />
          <path d="M248 158c-24-4-44 12-44 30s18 30 38 22 28-48 6-52Z" />
          <path d="M6 214c22-12 46-2 48 14s-16 28-36 24-22-32-12-38Z" />
        </g>
        <g stroke="#C9A6F2" strokeOpacity="0.26" strokeWidth="2" strokeLinecap="round">
          <path d="M228 44c-22 12-38 32-42 54" />
          <path d="M28 100c22 6 42 22 52 44" />
        </g>

        {/* 1. massa de cabelo, atrás de tudo */}
        <path
          d="M130 14c46 0 76 32 76 78 0 26-8 42-8 66 0 42 16 76 34 108H28c18-32 34-66 34-108 0-24-8-40-8-66 0-46 30-78 76-78Z"
          fill="url(#ac-cabelo)"
        />
        <path
          d="M130 14c-42 0-70 28-74 68 10-30 32-50 60-56 9-2 19-2 28 0 28 6 50 26 60 56-4-40-32-68-74-68Z"
          fill="url(#ac-cabeloLuz)"
        />

        {/* 2. pescoço e corpo */}
        <path d="M115 128h30v38h-30z" fill="#E0B096" />
        <path
          d="M130 156c42 0 78 30 88 78 5 24 10 44 18 62H24c8-18 13-38 18-62 10-48 46-78 88-78Z"
          fill="url(#ac-roupa)"
        />

        {/* 3. cabeça: a elipse de cabelo é maior que a do rosto, e o rosto fica
               deslocado para baixo. O cabelo sobra em cima e dos lados, então
               a franja aparece sem depender de curva bem desenhada. */}
        <ellipse cx="130" cy="84" rx="42" ry="48" fill="url(#ac-cabelo)" />
        <ellipse cx="97" cy="96" rx="6" ry="9" fill="#E6B89E" />
        <ellipse cx="163" cy="96" rx="6" ry="9" fill="#E6B89E" />
        <ellipse cx="130" cy="96" rx="33" ry="37" fill="url(#ac-pele)" />

        {/* 4. franja varrida para um lado, por cima da testa */}
        <path
          d="M99 74c6-16 18-25 31-25s25 9 31 25c-8-9-19-13-31-13-8 0-14 2-19 6-5 3-9 6-12 7Z"
          fill="url(#ac-cabelo)"
        />

        {/* 5. traços do rosto */}
        <g stroke="#8A5E48" strokeLinecap="round" fill="none">
          <path d="M110 90c4-4 11-4 15-1" strokeWidth="2.2" strokeOpacity="0.55" />
          <path d="M135 89c4-3 11-3 15 1" strokeWidth="2.2" strokeOpacity="0.55" />
          <path d="M109 102c4.5-5 11-5 15.5 0" strokeWidth="3" />
          <path d="M135 102c4.5-5 11-5 15.5 0" strokeWidth="3" />
        </g>
        <path d="M129 107c2 4 2 6 0 7.5" stroke="#D6A891" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M123 121c4.5 4 9.5 4 14 0" stroke="#C08872" strokeWidth="2.8" strokeLinecap="round" />
        <g fill="#F09BB4" opacity="0.38">
          <ellipse cx="108" cy="111" rx="7.5" ry="4.5" />
          <ellipse cx="152" cy="111" rx="7.5" ry="4.5" />
        </g>

        {/* 6. mechas laterais, caindo à frente dos ombros */}
        <path
          d="M62 96c-4 40 4 74-4 110-3 15-9 28-16 34h40c4-30 0-68 4-100 3-24 6-40 3-48-6-6-22-6-27 4Z"
          fill="url(#ac-cabelo)"
        />
        <path
          d="M198 96c4 40-4 74 4 110 3 15 9 28 16 34h-40c-4-30 0-68-4-100-3-24-6-40-3-48 6-6 22-6 27 4Z"
          fill="url(#ac-cabelo)"
        />

        {/* 7. brilho do coração, por cima da roupa */}
        <circle cx="130" cy="242" r="96" fill="url(#ac-halo)" />

        {/* 8. braços subindo e mãos em concha */}
        <path
          d="M48 312c2-38 16-62 40-70 11-4 20 2 22 11 2 10-5 18-15 21-16 5-25 17-28 38Z"
          fill="url(#ac-roupa)"
        />
        <path
          d="M212 312c-2-38-16-62-40-70-11-4-20 2-22 11-2 10 5 18 15 21 16 5 25 17 28 38Z"
          fill="url(#ac-roupa)"
        />
        <path
          d="M94 254c-9-15-3-33 10-36 9-2 15 4 17 12 3 11 2 24-3 31-8 11-19 6-24-7Z"
          fill="url(#ac-pele)"
        />
        <path
          d="M166 254c9-15 3-33-10-36-9-2-15 4-17 12-3 11-2 24 3 31 8 11 19 6 24-7Z"
          fill="url(#ac-pele)"
        />

        {/* 9. coração */}
        <circle cx="130" cy="240" r="46" fill="url(#ac-haloForte)" />
        <path
          d="M130 268c-28-20-39-36-39-49 0-12 9-20 19-20 8 0 15 5 20 12 5-7 12-12 20-12 10 0 19 8 19 20 0 13-11 29-39 49Z"
          fill="url(#ac-coracao)"
        />
        </g>
      </g>
    </svg>
  );
}
