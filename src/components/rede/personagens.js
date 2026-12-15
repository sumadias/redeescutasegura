/* As mesmas personagens dos videos da Rede, com as roupas nas cores da logo. */
const COR = { roxo: '#5B49A9', roxoEsc: '#3E3089', lav: '#EFEAFA', rosa: '#E88CB5', coral: '#E4705C', teal: '#2A9D8F', ouro: '#E3B341', pet: '#00646C' };
const sombra = (hex, f) => { const n = parseInt(hex.slice(1), 16); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * (1 - f)).toString(16).padStart(2, '0')).join(''); };

// ---------- personagens (as mesmas dos vídeos) ----------
const TIPOS = {
  protagonista: { pele: '#8D5524', cabelo: '#2E1A10', estilo: 'cachos', faixa: '#5E45B0', roupa: '#EE8DB4', decote: 'v', brinco: 'argola' },
  amiga: { pele: '#B9763F', cabelo: '#1E1410', estilo: 'trancas', roupa: '#6A51BF', decote: 'redondo', brinco: 'gota' },
  orientadora: { pele: '#E0AC69', cabelo: '#D9D9E0', estilo: 'grisalho', roupa: '#F7F4FF', decote: 'v', oculos: true, cardigan: '#A592E6' },
};
function cabeloAtras(o) {
  const C = o.cabelo;
  if (o.estilo === 'cachos') return `<ellipse cx="180" cy="132" rx="110" ry="96" fill="${C}"/>` + [[180, 80, 64], [116, 102, 52], [244, 102, 52], [90, 160, 46], [270, 160, 46], [104, 216, 38], [256, 216, 38], [148, 68, 50], [212, 68, 50]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C}"/>`).join('');
  if (o.estilo === 'trancas') {
    let s = `<path d="M96 150 Q92 56 180 54 Q268 56 264 150 L268 290 L92 290 Z" fill="${C}"/>`;
    [96, 116, 136, 224, 244, 264].forEach((x, k) => { const h = 250 + (k % 3) * 16; s += `<rect x="${x - 9}" y="150" width="18" height="${h}" rx="9" fill="${C}"/>`; for (let i = 0; i < Math.floor(h / 30); i++) s += `<path d="M${x - 7} ${168 + i * 30} Q${x} ${178 + i * 30} ${x + 7} ${168 + i * 30}" stroke="#6B5444" stroke-opacity=".6" stroke-width="2.4" fill="none"/>`; });
    return s;
  }
  return `<ellipse cx="180" cy="118" rx="96" ry="80" fill="${sombra(C, 0.1)}"/>`;
}
function cabeloFrente(o) {
  const C = o.cabelo;
  if (o.estilo === 'cachos') {
    let s = [[126, 88, 22], [154, 74, 25], [186, 70, 25], [216, 76, 23], [240, 94, 20], [108, 108, 18], [252, 112, 16]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C}"/>`).join('');
    return s + `<path d="M98 116 Q180 58 262 116 L255 140 Q180 88 105 140 Z" fill="${o.faixa}"/>` + [122, 150, 180, 210, 238].map((x) => { const y = 122 - Math.sin(((x - 98) / 164) * Math.PI) * 30; return `<path d="M${x - 8} ${y + 4} l8 -8 l8 8" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/>`; }).join('');
  }
  if (o.estilo === 'trancas') return `<path d="M104 152 Q100 64 180 60 Q260 64 256 152 Q244 104 198 96 L180 114 L162 96 Q116 104 104 152 Z" fill="${C}"/>`;
  return `<path d="M102 158 Q92 72 180 64 Q268 72 258 158 Q252 116 230 106 Q206 126 180 108 Q154 126 130 106 Q108 116 102 158 Z" fill="${C}"/>`;
}
function prop(o) {
  if (o.prop === 'celular') return `<g><rect x="146" y="404" width="68" height="122" rx="12" fill="#1F1A3A"/><rect x="152" y="412" width="56" height="104" rx="8" fill="#C9BBFA"/>
    <rect x="157" y="418" width="46" height="26" rx="4" fill="${COR.rosa}"/><circle cx="163" cy="452" r="4" fill="#fff"/><rect x="170" y="449" width="28" height="6" rx="3" fill="#fff"/>
    <rect x="157" y="462" width="46" height="26" rx="4" fill="#8F7DE0"/><circle cx="163" cy="496" r="4" fill="#fff"/><rect x="170" y="493" width="28" height="6" rx="3" fill="#fff"/></g>`;
  return '';
}
function bracos(o) {
  const Rs = sombra(o.cardigan || o.roupa, 0.12), P = o.pele;
  const segura = (me, md, meio = '') => `<g class="braco-e"><path d="M80 312 Q44 420 76 520 Q104 556 ${me[0] + 6} ${me[1] + 14} L${me[0] + 12} ${me[1] - 14} Q116 520 106 470 Q100 400 116 322 Z" fill="${Rs}"/></g>
      <g class="braco-d"><path d="M280 312 Q316 420 284 520 Q256 556 ${md[0] - 6} ${md[1] + 14} L${md[0] - 12} ${md[1] - 14} Q244 520 254 470 Q260 400 244 322 Z" fill="${Rs}"/></g>
      ${meio}<circle class="mao-e" cx="${me[0]}" cy="${me[1]}" r="22" fill="${P}"/><circle class="mao-d" cx="${md[0]}" cy="${md[1]}" r="22" fill="${P}"/>`;
  if (o.pose === 'segura') return segura([148, 518], [212, 518], prop(o));
  if (o.pose === 'palmas') return segura([150, 470], [210, 470]);
  if (o.pose === 'peito') return segura([160, 404], [204, 412], `<path transform="translate(158 360) scale(.46)" d="M50,88 C22,66 8,50 8,32 C8,18 18,10 30,10 C40,10 47,17 50,24 C53,17 60,10 70,10 C82,10 92,18 92,32 C92,50 78,66 50,88 Z" fill="${COR.rosa}" opacity=".9"/>`);
  return `<g class="braco-e"><path d="M78 312 Q48 430 58 572 L100 572 Q100 440 116 326 Z" fill="${Rs}"/><circle cx="79" cy="584" r="22" fill="${P}"/></g>
    <g class="braco-d"><path d="M282 312 Q312 430 302 572 L260 572 Q260 440 244 326 Z" fill="${Rs}"/><circle cx="281" cy="584" r="22" fill="${P}"/></g>`;
}
/* Devolve o SVG (texto) de uma personagem. */
export function personagem(quem, pos) {
  const o = { ...TIPOS[quem], ...pos };
  const P = o.pele, Ps = sombra(P, 0.14), C = o.cabelo;
  const decote = o.decote === 'v' ? `<path d="M150 284 L180 338 L210 284 Z" fill="${P}"/>` : `<path d="M144 284 Q180 322 216 284 Z" fill="${P}"/>`;
  const cardigan = o.cardigan ? `<path d="M74 322 Q76 286 126 282 L152 286 L170 662 L42 662 Z" fill="${o.cardigan}"/><path d="M286 322 Q284 286 234 282 L208 286 L190 662 L318 662 Z" fill="${o.cardigan}"/>` : '';
  const oculos = o.oculos ? `<circle cx="150" cy="160" r="23" fill="rgba(255,255,255,.18)" stroke="${COR.roxoEsc}" stroke-width="4"/><circle cx="210" cy="160" r="23" fill="rgba(255,255,255,.18)" stroke="${COR.roxoEsc}" stroke-width="4"/><path d="M173 158 Q180 152 187 158" stroke="${COR.roxoEsc}" stroke-width="4" fill="none"/>` : '';
  const brinco = o.brinco === 'argola' ? `<circle cx="104" cy="190" r="14" fill="none" stroke="${COR.ouro}" stroke-width="5"/><circle cx="256" cy="190" r="14" fill="none" stroke="${COR.ouro}" stroke-width="5"/>`
    : o.brinco === 'gota' ? `<path d="M104 182 q-9 14 0 22 q9 -8 0 -22" fill="${COR.ouro}"/><path d="M256 182 q-9 14 0 22 q9 -8 0 -22" fill="${COR.ouro}"/>` : '';
  const sob = sombra(C === '#D9D9E0' ? '#9A9AA8' : C, 0);
  return `<g transform="translate(${o.x} ${o.y}) scale(${o.s})"><g class="corpo"><g class="cab-atras">${cabeloAtras(o)}</g>
    <path d="M74 322 Q76 286 126 282 L234 282 Q284 286 286 322 L318 662 L42 662 Z" fill="${o.roupa}"/>${decote}${cardigan}
    <rect x="156" y="214" width="48" height="76" rx="18" fill="${Ps}"/>${bracos(o)}
    <g class="cabeca"><ellipse cx="106" cy="166" rx="12" ry="18" fill="${P}"/><ellipse cx="254" cy="166" rx="12" ry="18" fill="${P}"/><ellipse cx="180" cy="150" rx="76" ry="86" fill="${P}"/>
      ${cabeloFrente(o)}<circle cx="134" cy="194" r="15" fill="#FF7B7B" opacity=".2"/><circle cx="226" cy="194" r="15" fill="#FF7B7B" opacity=".2"/>
      <path d="M133 136 Q150 127 166 134" stroke="${sob}" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M194 134 Q210 127 227 136" stroke="${sob}" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <g class="olhos"><ellipse cx="150" cy="160" rx="8.5" ry="11.5" fill="#2B1B17"/><ellipse cx="210" cy="160" rx="8.5" ry="11.5" fill="#2B1B17"/><circle cx="153" cy="155.5" r="3" fill="#fff"/><circle cx="213" cy="155.5" r="3" fill="#fff"/></g>
      <path d="M180 168 Q171 188 183 192" stroke="${sombra(P, 0.28)}" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <g class="b0"><path d="M161 207 Q180 222 199 207" stroke="#7A2E2E" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
      <g class="b1" style="display:none"><path d="M163 204 Q180 201 197 204 Q193 223 180 224 Q167 223 163 204 Z" fill="#6B2323"/><ellipse cx="180" cy="218" rx="8" ry="3.6" fill="#E07A7A"/></g>
      <g class="b2" style="display:none"><path d="M159 201 Q180 196 201 201 Q197 234 180 236 Q163 234 159 201 Z" fill="#6B2323"/><path d="M163 203 Q180 199.5 197 203 L196 209 Q180 206.5 164 209 Z" fill="#fff"/><ellipse cx="180" cy="228" rx="11" ry="5" fill="#E07A7A"/></g>
      ${oculos}${brinco}</g></g></g>`;
}
