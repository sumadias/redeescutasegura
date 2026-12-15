import { PB_VIEWBOX, PB_CONTORNO, PB_MUNICIPIOS } from "@/data/malhaPB";

/* Silhueta da Paraíba com o coração da marca sobre Campina Grande.
 * Cores chapadas, sem filtro SVG: um blur sobre a malha dos 223 municípios já
 * travou o navegador neste projeto, e quem abre o site usa celular simples.
 * Decorativo: a informação de localização está no filtro por cidade. */
export default function MapaPB({ className = "" }) {
  return (
    <svg viewBox={PB_VIEWBOX} className={className} aria-hidden="true" focusable="false">
      <path d={PB_CONTORNO} fill="#FFFFFF" stroke="#5E45B0" strokeWidth="5" strokeLinejoin="round" />
      <path d={PB_MUNICIPIOS} fill="none" stroke="#B9A9E3" strokeWidth="1.4" strokeLinejoin="round" />
      <g transform="translate(727 337)">
        <circle r="62" fill="#F8C6DA" opacity="0.6" />
        <path transform="translate(-40 -38) scale(0.8)" fill="#B02E69" stroke="#FFFFFF" strokeWidth="4"
          d="M50,88 C22,66 8,50 8,32 C8,18 18,10 30,10 C40,10 47,17 50,24 C53,17 60,10 70,10 C82,10 92,18 92,32 C92,50 78,66 50,88 Z" />
      </g>
    </svg>
  );
}
