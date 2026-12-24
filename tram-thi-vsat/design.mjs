import {writeFileSync} from 'node:fs'
const mark=`<path fill="#fff" d="M-164 -66 Q-76 -62 -12 -2 L-12 135 Q-74 85 -164 82Z M164 -66 Q76 -62 12 -2 L12 135 Q74 85 164 82Z"/><path fill="#FFB72C" fill-rule="evenodd" d="M0 -22 C-20 -43 -72 -92 -72 -131 A72 72 0 1 1 72 -131 C72 -92 20 -43 0 -22 M-28 -131 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0"/>`
function svg(n,w,h,x){writeFileSync(n+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#102D66"/>${x}</svg>`)}
svg('logo',1080,1080,`<g transform="translate(540 600) scale(2.05)">${mark}</g>`)
let waves=Array.from({length:9},(_,i)=>`<path d="M-60 ${150+i*22} C220 ${160+i*22} 92 ${620+i*20} 550 ${642+i*22}" />`).join('')
svg('cover',1702,720,`<g fill="none" stroke="#315DB1" stroke-width="3">${waves}</g>
<circle cx="1540" cy="340" r="335" fill="#184397"/>
<circle cx="1540" cy="340" r="279" fill="#2055B9"/>
<g fill="none" stroke="#79ACFF" stroke-width="4" stroke-dasharray="10 15" stroke-linecap="round"><path d="M1030 641 Q1750 527 1545 216 C1420 22 1310 173 1450 204 Q1560 232 1750 87"/></g>
<g transform="translate(1330 389) rotate(10) scale(.89)">${mark}</g>
<g fill="#FFB72C"><path id="star" d="M0 -38 Q5 -5 38 0 Q5 5 0 38 Q-5 5 -38 0 Q-5 -5 0 -38" transform="translate(1140 233)"/><path d="M210 252h53m-26 -26v53" stroke="#ffb72c" stroke-width="10" stroke-linecap="round"/><circle cx="1555" cy="471" r="13"/></g>
<g font-family="Arial, sans-serif" fill="white"><text x="365" y="248" font-size="27" letter-spacing="5" font-weight="bold" fill="#A9CFFF">CỘNG ĐỒNG ÔN THI</text>
<text x="358" y="383" font-size="111" font-weight="bold" letter-spacing="-4">Trạm Thi <tspan fill="#FFB72C">V-SAT</tspan></text>
<text x="366" y="461" font-size="39">Hiểu điểm yếu. Ôn đúng trọng tâm.</text></g>`)
