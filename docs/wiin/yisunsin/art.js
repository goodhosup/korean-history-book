// 그림책과 만화 영상이 함께 쓰는 그림 도구. 모두 SVG 문자열을 돌려준다.
const Art = (() => {
  let n = 0;
  const C = { line:'#2b2a33', skin:'#ffd9b8', skin2:'#f3bd95', red:'#e2452f', red2:'#b92f22', gold:'#ffc93c', gold2:'#e59a1c',
    blue:'#2467a8', blue2:'#194a80', wood:'#b9733a', wood2:'#8d5128', wood3:'#d99a5b', cream:'#fff4dc', green:'#3f9b63', green2:'#2c7a4c' };

  const grad = (a, b, w, h, x = 0, y = 0) => { const id = 'g' + (++n);
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`; };

  // 물결 한 겹. 양옆을 넉넉히 그려 흔들려도 틈이 없다.
  const wave = (y, color, amp = 12, len = 120, shift = 0, w = 1000, h = 800) => {
    let d = `M${-2*len + shift},${y}`;
    for (let x = -2*len; x < w + 2*len; x += len) d += `q${len/4},${-amp} ${len/2},0t${len/2},0`;
    return `<path d="${d}V${h + 40}H${-2*len}Z" fill="${color}"/>`; };
  const sea = (y, cols, w = 1000, h = 800, t = 0) => cols.map((c, i) =>
    `<g class="sway s${i%3}">${wave(y + i*(h - y)/cols.length*.85, c, 9 + i*4, 110 + i*40, Math.sin(t*.9 + i*1.7)*26, w, h)}</g>`).join('');

  const cloud = (x, y, s = 1, c = '#fff') => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M-80,20Q-96,-12 -58,-18Q-46,-54 -8,-44Q18,-66 44,-36Q86,-38 84,-4Q100,20 70,22H-66Q-76,24 -80,20Z"/></g>`;
  const isle = (x, y, w, h, a, b) => `<path d="M${x},${y}Q${x+w*.15},${y-h*.7} ${x+w*.36},${y-h*.85}Q${x+w*.5},${y-h*1.1} ${x+w*.66},${y-h*.62}Q${x+w*.85},${y-h*.55} ${x+w},${y}Z" fill="${a}"/><path d="M${x+w*.46},${y}Q${x+w*.4},${y-h*.5} ${x+w*.5},${y-h*.95}Q${x+w*.58},${y-h*.82} ${x+w*.66},${y-h*.62}Q${x+w*.85},${y-h*.55} ${x+w},${y}Z" fill="${b}"/>`;
  const pine = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6,0Q4,-40 -4,-90L8,-90Q14,-40 8,0Z" fill="#7a4a2c"/><ellipse cx="-22" cy="-82" rx="42" ry="20" fill="${C.green2}"/><ellipse cx="26" cy="-100" rx="44" ry="22" fill="${C.green}"/><ellipse cx="-4" cy="-126" rx="36" ry="20" fill="#5bb37a"/></g>`;
  const gull = (x, y, s = 1, f = 0) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-30,${-8+f}Q-14,${-20-f} 0,0Q14,${-20-f} 30,${-8+f}Q14,${-8-f} 0,9Q-14,${-8-f} -30,${-8+f}Z" fill="#fff"/>`;
  const puff = (x, y, r, c = '#fff', o = 1) => `<g transform="translate(${x} ${y}) scale(${r/50})" fill="${c}" opacity="${o}"><circle r="34"/><circle cx="-34" cy="10" r="24"/><circle cx="33" cy="8" r="26"/><circle cx="-14" cy="-26" r="24"/><circle cx="20" cy="-24" r="22"/></g>`;

  // 초가집과 기와집
  const house = (x, y, s = 1, tile = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-92" y="-82" width="184" height="82" fill="#f7e3bd"/><rect x="20" y="-82" width="72" height="82" fill="#e8cc9a"/><path d="M-92,-82V0M-32,-82V0M32,-82V0M92,-82V0" stroke="${C.wood2}" stroke-width="9"/><rect x="-26" y="-66" width="52" height="66" fill="#fffaf0"/><path d="M0,-66V0M-26,-44H26M-26,-22H26" stroke="${C.wood}" stroke-width="4"/>
    ${tile ? `<path d="M-136,-74Q-90,-96 -72,-142Q0,-150 72,-142Q90,-96 136,-74Q0,-92 -136,-74Z" fill="#4b5b6b"/><path d="M-72,-142Q0,-150 72,-142L76,-130Q0,-138 -76,-130Z" fill="#33404d"/><path d="M-44,-136L-62,-86M-14,-140L-20,-88M14,-140L20,-88M44,-136L62,-86" stroke="#33404d" stroke-width="4"/>`
    : `<path d="M-124,-70Q-116,-150 0,-156Q116,-150 124,-70Q62,-86 0,-80Q-62,-86 -124,-70Z" fill="#e9b85a"/><path d="M30,-154Q116,-146 124,-70Q80,-84 40,-81Q60,-120 30,-154Z" fill="#cf9a3d"/><path d="M-90,-108Q0,-132 90,-108" stroke="#b97f2a" stroke-width="5" fill="none"/>`}</g>`;

  // 사람. 발끝이 원점, 키는 약 200.
  function person(o = {}) {
    const { x = 0, y = 0, s = 1, flip = 0, look = 'soldier', coat = C.blue, coat2 = C.blue2, L = [-58,-62], R = [58,-62], face = 'smile', extra = '', behind = '', rot = 0 } = o;
    const yi = look === 'yi', kid = look === 'boy' || look === 'girl';
    const arm = (sx, [hx, hy], c) => `<path d="M${sx},-88Q${(sx + hx)/2 + (hx < 0 ? -8 : 8)},${(-88 + hy)/2 + 6} ${hx},${hy}" stroke="${c}" stroke-width="25" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="11.5" fill="${C.skin}"/>`;
    const eyes = { smile:`<ellipse cx="-16" cy="-138" rx="4.6" ry="6.4"/><ellipse cx="16" cy="-138" rx="4.6" ry="6.4"/>`,
      happy:`<path d="M-23,-136q7,-10 14,0M9,-136q7,-10 14,0" fill="none" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>`,
      calm:`<path d="M-23,-139q7,8 14,0M9,-139q7,8 14,0" fill="none" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>`,
      ouch:`<path d="M-24,-144l12,6l-12,6M24,-144l-12,6l12,6" fill="none" stroke="${C.line}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
      worry:`<ellipse cx="-16" cy="-137" rx="4.6" ry="6.4"/><ellipse cx="16" cy="-137" rx="4.6" ry="6.4"/><path d="M-26,-149l14,-6M26,-149l-14,-6" stroke="${C.line}" stroke-width="4" stroke-linecap="round"/>` }[face];
    const mouth = { smile:`<path d="M-9,-119q9,9 18,0" fill="none" stroke="#a63d2c" stroke-width="4" stroke-linecap="round"/>`, happy:`<path d="M-11,-121q11,20 22,0Z" fill="#a63d2c"/>`,
      calm:`<path d="M-6,-118q6,5 12,0" fill="none" stroke="#a63d2c" stroke-width="4" stroke-linecap="round"/>`, ouch:`<ellipse cy="-116" rx="7" ry="6" fill="#a63d2c"/>`, worry:`<path d="M-8,-114q8,-8 16,0" fill="none" stroke="#a63d2c" stroke-width="4" stroke-linecap="round"/>` }[face];
    const beard = yi && !o.young ? `<path d="M-22,-112Q0,-122 22,-112Q18,-84 0,-76Q-18,-84 -22,-112Z" fill="#3a3238"/><path d="M-20,-124Q-8,-131 0,-126Q8,-131 20,-124Q10,-120 0,-122Q-10,-120 -20,-124Z" fill="#3a3238"/><path d="M-7,-113q7,6 14,0" stroke="#ff9d86" stroke-width="4" fill="none" stroke-linecap="round"/>` : '';
    const hats = {
      yi: `<path d="M-50,-142Q-50,-196 0,-204Q50,-196 50,-142Q0,-160 -50,-142Z" fill="#33415c"/><path d="M8,-203Q50,-196 50,-142Q32,-149 16,-152Q28,-180 8,-203Z" fill="#232e45"/><path d="M-53,-140Q0,-162 53,-140L52,-151Q0,-174 -52,-151Z" fill="${C.gold}"/><circle cy="-176" r="9" fill="${C.gold}"/><path d="M-3,-202V-226H3V-202Z" fill="${C.gold2}"/><path d="M0,-240Q26,-236 22,-206Q10,-216 0,-214Q-10,-216 -22,-206Q-26,-236 0,-240Z" fill="${C.red}"/><path d="M-50,-146Q-62,-122 -48,-102Q-38,-112 -40,-142Z" fill="${C.red}"/><path d="M50,-146Q62,-122 48,-102Q38,-112 40,-142Z" fill="${C.red2}"/><circle cx="-50" cy="-122" r="3" fill="${C.gold}"/><circle cx="50" cy="-122" r="3" fill="${C.gold}"/>`,
      soldier: `<path d="M-34,-158Q-32,-198 0,-199Q32,-198 34,-158Z" fill="#3b3a45"/><ellipse cy="-158" rx="62" ry="12" fill="#2d2c36"/><path d="M-34,-164Q0,-154 34,-164V-170Q0,-160 -34,-170Z" fill="${C.red}"/><path d="M0,-199q12,-14 22,-4q-8,6 -22,4Z" fill="${C.red}"/>`,
      young: `<path d="M-45,-140Q-48,-186 0,-188Q48,-186 45,-140Q30,-164 0,-163Q-30,-164 -45,-140Z" fill="#2f2a33"/><ellipse cy="-196" rx="13" ry="14" fill="#2f2a33"/><path d="M-46,-152Q0,-172 46,-152V-162Q0,-182 -46,-162Z" fill="${C.red}"/>`,
      boy: `<path d="M-45,-136Q-50,-188 0,-188Q50,-188 45,-136Q38,-160 14,-164Q0,-152 -14,-164Q-38,-160 -45,-136Z" fill="#2f2a33"/><path d="M40,-140Q66,-126 56,-92" stroke="#2f2a33" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M48,-98l16,2l-4,20l-8,-6l-8,4Z" fill="${C.red}"/>`,
      girl: `<path d="M-45,-132Q-52,-188 0,-188Q52,-188 45,-132Q36,-162 0,-168Q-36,-162 -45,-132Z" fill="#2f2a33"/><circle cx="-50" cy="-128" r="15" fill="#2f2a33"/><circle cx="50" cy="-128" r="15" fill="#2f2a33"/><circle cx="-46" cy="-142" r="6" fill="${C.red}"/><circle cx="46" cy="-142" r="6" fill="${C.red}"/>`,
      none: `<path d="M-45,-140Q-48,-186 0,-188Q48,-186 45,-140Q30,-164 0,-163Q-30,-164 -45,-140Z" fill="#2f2a33"/>` };
    const armor = yi && !o.young && !o.robe;
    const scales = armor ? [0,1,2,3].map(r => [-2,-1,0,1,2].map(c => { const px = c*(17 + r*1.6) + (r%2 ? 8 : 0); return Math.abs(px) < 38 + r*3 ? `<path d="M${px-7},${-80 + r*17}h14v7q-7,9 -14,0Z" fill="${C.gold}"/>` : ''; }).join('')).join('') : '';
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">${behind}
      <ellipse cx="-20" cy="-4" rx="21" ry="10" fill="#3b2b26"/><ellipse cx="20" cy="-4" rx="21" ry="10" fill="#2b1e1b"/>
      ${arm(-30, L, coat)}${arm(30, R, coat2)}
      <path d="M-34,-98Q0,-112 34,-98L54,-14Q0,2 -54,-14Z" fill="${coat}"/><path d="M12,-105L34,-98L54,-14Q38,-7 20,-6Q30,-60 12,-105Z" fill="${coat2}"/>${scales}
      ${kid ? '' : `<path d="M-45,-54Q0,-42 45,-54L43,-65Q0,-53 -43,-65Z" fill="${armor ? C.gold2 : C.red}"/>`}
      ${kid ? `<path d="M-12,-104L4,-78L14,-104" fill="none" stroke="#fff" stroke-width="7"/><path d="M4,-80l-6,34M4,-80l14,28" stroke="${look === 'girl' ? C.gold : C.red}" stroke-width="7" stroke-linecap="round"/>` : (armor ? '' : `<path d="M-14,-106L4,-76L18,-106" fill="none" stroke="#fff" stroke-width="8"/>`)}
      <circle cx="-45" cy="-134" r="8" fill="${C.skin2}"/><circle cx="45" cy="-134" r="8" fill="${C.skin2}"/>
      <ellipse cy="-137" rx="46" ry="43" fill="${C.skin}"/><g fill="${C.line}">${eyes}</g>
      <ellipse cx="-29" cy="-124" rx="8" ry="5" fill="#ff9d86"/><ellipse cx="29" cy="-124" rx="8" ry="5" fill="#ff9d86"/>${beard || mouth}
      ${hats[o.young ? 'young' : o.robe ? 'none' : look] || hats.none}${o.robe ? `<ellipse cy="-194" rx="13" ry="13" fill="#2f2a33"/><path d="M-46,-154Q0,-172 46,-154V-164Q0,-182 -46,-164Z" fill="#4b4354"/>` : ''}${extra}</g>`;
  }

  const flag = (x, y, h, txt, c = C.red, k = 0) => `<path d="M${x},${y}V${y-h}" stroke="${C.wood2}" stroke-width="7" stroke-linecap="round"/><path d="M${x+3},${y-h}q30,${-10+k} 58,0t0,0l-12,24l12,24q-28,${10-k} -58,0Z" fill="${c}"/>${txt ? `<text x="${x+27}" y="${y-h+35}" text-anchor="middle" font-size="30" font-family="Jua,sans-serif" fill="#fff">${txt}</text>` : ''}`;
  const oars = (xs, len = 60, a = 0, c = C.wood3) => xs.map(x => `<g transform="translate(${x} -16) rotate(${22 + a})"><path d="M0,0V${len}" stroke="${c}" stroke-width="7" stroke-linecap="round"/><rect x="-7" y="${len-14}" width="14" height="28" rx="6" fill="${c}"/></g>`).join('');

  // 판옥선. 물에 닿는 가운데가 원점, 폭 약 280.
  const ship = ({ x = 0, y = 0, s = 1, flip = 0, txt = '', oar = 0, crew = '', c = C.red } = {}) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${oars([-80,-40,0,40,80], 58, oar)}
    ${flag(-104, -98, 92, '', c)}${crew}
    <path d="M-150,-66H150L118,14Q0,26 -112,14Z" fill="${C.wood}"/><path d="M-128,-26H134L118,14Q0,26 -112,14Z" fill="${C.wood2}"/><path d="M-142,-46H142" stroke="${C.wood3}" stroke-width="5"/>
    <path d="M-150,-104H150V-66H-150Z" fill="#cf8b4b"/><path d="M-150,-104H150V-95H-150Z" fill="${C.wood3}"/>${[-120,-72,-24,24,72,120].map(p => `<rect x="${p-15}" y="-91" width="30" height="20" rx="3" fill="${C.green}"/><circle cx="${p}" cy="-81" r="6" fill="#2b1e1b"/>`).join('')}
    <path d="M124,-66H150L118,14L104,16Z" fill="#6f3d1d" opacity=".6"/>
    ${txt ? `<text y="-20" text-anchor="middle" font-size="34" font-family="Jua,sans-serif" fill="#fff">${txt}</text>` : ''}</g>`;
  const tower = (x = 30) => `<g transform="translate(${x} -104)"><rect x="-44" y="-62" width="88" height="62" fill="#e35b42"/><rect x="8" y="-62" width="36" height="62" fill="${C.red2}"/><path d="M-44,-30H44" stroke="${C.gold}" stroke-width="5"/><path d="M-70,-58Q-46,-70 -36,-94Q0,-100 36,-94Q46,-70 70,-58Q0,-70 -70,-58Z" fill="#41536a"/></g>`;

  // 바다 건너에서 온 배
  const foe = ({ x = 0, y = 0, s = 1, flip = 0, oar = 0, worry = 0 } = {}) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${oars([-50,-10,30], 46, oar, '#8d86a3')}<path d="M0,-60V-214" stroke="#54496b" stroke-width="8"/><path d="M-66,-206H66Q78,-150 66,-92H-66Q-54,-150 -66,-206Z" fill="#f1ecf7"/><path d="M16,-206H66Q78,-150 66,-92H16Q28,-150 16,-206Z" fill="#d9d0e6"/><path d="M-62,-176H70M-60,-122H71" stroke="#8a7ba8" stroke-width="12"/>
    <path d="M-122,-70Q0,-54 128,-84L92,14Q0,24 -88,14Z" fill="#75689a"/><path d="M-108,-30Q0,-18 112,-40L92,14Q0,24 -88,14Z" fill="#574b7a"/>${worry ? `<path d="M96,-108q-14,20 0,26q14,-6 0,-26Z" fill="#8fd6f2"/>` : ''}</g>`;
  const mini = (x, y, s = 1, c = '#75689a', sail = '#f1ecf7') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-8V-50" stroke="#5b4a3a" stroke-width="3"/><path d="M-18,-46H18Q24,-30 18,-14H-18Q-12,-30 -18,-46Z" fill="${sail}"/><path d="M-26,-10H28L20,6H-20Z" fill="${c}"/></g>`;

  // 거북선. 오른쪽이 머리. 물에 닿는 가운데가 원점, 폭 약 520.
  const turtle = ({ x = 0, y = 0, s = 1, oar = 0, smoke = 0, hot = 0, paint = 0, jaw = 0 } = {}) => {
    const p = (k, name) => paint ? ` data-paint="${k}" role="button" tabindex="0" aria-label="${name}"` : '';
    const h = (name, say) => hot ? ` class="hot" role="button" tabindex="0" aria-label="${name}" data-say="${say}"` : '';
    const st = paint ? ` stroke="${C.line}" stroke-width="5" stroke-linejoin="round"` : '';
    const f = (c) => paint ? '#fff' : c;
    const spikes = [[-170,-146],[-132,-176],[-90,-197],[-46,-209],[0,-213],[46,-209],[90,-197],[132,-176],[168,-148]].map(([a,b]) => `<path d="M${a-10},${b+10}L${a + a*.05},${b-22}L${a+10},${b+10}Z"/>`).join('');
    const hex = []; for (let r = 0; r < 3; r++) for (let c = -4; c <= 4; c++) { const px = c*48 + (r%2 ? 24 : 0), py = -186 + r*30; if ((px/205)**2 + ((py + 96)/112)**2 < .8) hex.push(`<path d="M${px-22},${py}l11,-13h22l11,13l-11,13h-22Z"/>`); }
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <g${h('노', '영차, 영차! 여럿이 함께 노를 저어요. 그래서 배가 이리저리 잘 움직여요.')}><g${p('oar','노 색칠하기')} fill="${f(C.wood3)}">${[-140,-90,-40,10,60,110].map(q => `<g transform="translate(${q} -14) rotate(${20 + oar})"><rect x="-5" y="0" width="10" height="66"${st}/><rect x="-10" y="54" width="20" height="38" rx="8"${st}/></g>`).join('')}</g></g>
      <path d="M-206,-104Q-262,-112 -276,-164Q-246,-146 -226,-142Q-206,-136 -196,-120Z" fill="${f(C.green2)}"${st}${p('head','꼬리 색칠하기')}/>
      <g${h('뾰족한 등', '등에 뾰족뾰족한 침이 있어요. 아무도 배 위로 뛰어오를 수 없어요!')}>
        <g fill="${f('#dfe7ea')}"${st}${p('spike','가시 색칠하기')}>${spikes}</g>
        <path d="M-206,-96Q-196,-204 0,-208Q196,-204 206,-96Z" fill="${f(C.green)}"${st}${p('shell','등딱지 색칠하기')}/>
        ${paint ? '' : `<path d="M70,-201Q196,-186 206,-96H120Q140,-160 70,-201Z" fill="${C.green2}"/>`}
        <g fill="${paint ? 'none' : '#6fc08c'}" stroke="${paint ? C.line : '#2c7a4c'}" stroke-width="3.5" pointer-events="none">${hex.join('')}</g></g>
      <g${h('대포 구멍', '구멍마다 대포가 숨어 있어요. 앞으로도 옆으로도 쾅!')}>
        <path d="M-218,-100H218V-58H-218Z" fill="${f('#cf8b4b')}"${st}${p('wall','옆면 색칠하기')}/>${paint ? '' : `<path d="M-218,-100H218V-91H-218Z" fill="${C.wood3}"/>`}
        ${[-180,-120,-60,0,60,120,180].map(q => `<rect x="${q-19}" y="-88" width="38" height="25" rx="4" fill="${paint ? '#fff' : C.red}"${paint ? ` stroke="${C.line}" stroke-width="4"` : ''} pointer-events="none"/><circle cx="${q}" cy="-75" r="8" fill="${C.line}" pointer-events="none"/>`).join('')}</g>
      <path d="M-218,-58H218L172,16Q0,30 -168,16Z" fill="${f(C.wood)}"${st}${p('hull','배 몸통 색칠하기')}/>${paint ? '' : `<path d="M-194,-20H196L172,16Q0,30 -168,16Z" fill="${C.wood2}"/><path d="M-206,-38H206" stroke="${C.wood3}" stroke-width="5"/>`}
      <g${h('용머리', '어흥! 용머리예요. 입에서 연기가 뭉게뭉게 나왔대요.')}>
        ${paint ? '' : [0,1,2].map(i => { const k = (smoke + i/3) % 1; return smoke === 0 ? '' : puff(338 + k*130, -148 - k*46, 16 + k*46, '#fff', (1 - k)*.95); }).join('')}
        <path d="M196,-86Q236,-96 232,-140Q226,-190 272,-196Q312,-200 330,-172L346,-160Q350,-148 336,-146L300,-144Q288,-142 286,-134L334,${-128 + jaw}Q336,${-112 + jaw} 312,${-110 + jaw}Q292,-108 284,-96Q266,-66 200,-62Z" fill="${f(C.green)}"${st}${p('head','용머리 색칠하기')}/>
        ${paint ? '' : `<path d="M286,-134L334,${-128 + jaw}L300,-144Q288,-142 286,-134Z" fill="${C.red}"/><path d="M200,-62Q266,-66 284,-96Q260,-88 240,-92Q226,-72 200,-74Z" fill="${C.gold}"/>`}
        <path d="M250,-190Q236,-226 206,-226Q224,-212 230,-184ZM276,-196Q272,-230 246,-242Q258,-222 256,-194Z" fill="${f(C.gold)}"${st}${p('horn','뿔 색칠하기')}/>
        <circle cx="288" cy="-172" r="13" fill="#fff"${paint ? ` stroke="${C.line}" stroke-width="4"` : ''} pointer-events="none"/><circle cx="292" cy="-171" r="6.5" fill="${C.line}" pointer-events="none"/><circle cx="334" cy="-157" r="3.5" fill="${C.line}" pointer-events="none"/>
        <path d="M300,-146l5,11l6,-12l5,11l6,-12" fill="#fff" pointer-events="none"/></g>
      </g>`; };

  const horse = ({ x = 0, y = 0, s = 1, flip = 0, rot = 0 } = {}) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${rot})">
    <path d="M-112,-150Q-168,-150 -160,-70Q-140,-86 -132,-110Q-122,-124 -104,-126Z" fill="#5b3420"/>
    <path d="M-84,-92L-96,-6H-70L-54,-84ZM62,-92L92,-10H118L98,-100Z" fill="#8a5231"/><path d="M-58,-88L-46,-4H-20L-22,-88ZM34,-88L30,-4H56L66,-90Z" fill="#a9673f"/><path d="M-97,-12h28v12h-28ZM-47,-10h28v12h-28ZM29,-10h28v12h-28ZM91,-14h28v12h-28Z" fill="#3b2b26"/>
    <path d="M-116,-128Q-110,-174 -50,-168Q10,-160 50,-172Q76,-214 104,-240Q140,-262 166,-228L196,-196Q200,-172 176,-172Q150,-172 134,-184Q122,-140 104,-104Q80,-74 -40,-78Q-112,-78 -116,-128Z" fill="#a9673f"/>
    <path d="M-116,-128Q-112,-78 -40,-78Q80,-74 104,-104Q60,-98 -20,-100Q-90,-100 -116,-128Z" fill="#8a5231"/>
    <path d="M118,-252Q76,-240 60,-190Q50,-172 34,-168Q70,-164 88,-190Q104,-216 128,-236Z" fill="#5b3420"/><path d="M112,-244L116,-276L136,-246Z" fill="#8a5231"/>
    <circle cx="146" cy="-216" r="6.5" fill="${C.line}"/><circle cx="184" cy="-190" r="4" fill="#5b3420"/><path d="M-46,-172Q-4,-150 34,-172L42,-122Q0,-106 -50,-124Z" fill="${C.red}"/><path d="M-50,-124Q0,-106 42,-122L41,-132Q0,-118 -49,-134Z" fill="${C.gold}"/></g>`;

  const star = (x, y, r = 6, c = '#fff3b8') => `<path transform="translate(${x} ${y}) scale(${r/10})" d="M0,-10Q1.5,-1.5 10,0Q1.5,1.5 0,10Q-1.5,1.5 -10,0Q-1.5,-1.5 0,-10Z" fill="${c}"/>`;
  return { C, grad, wave, sea, cloud, isle, pine, gull, puff, house, person, flag, oars, ship, tower, foe, mini, turtle, horse, star };
})();
