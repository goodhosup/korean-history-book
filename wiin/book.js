// 위인 그림책 공통 틀. 책마다 다른 내용은 index.html 안의 BOOK에 있다.
{
const $ = (s, el = document) => el.querySelector(s), hero = BOOK.hero;
const css = document.createElement('style'); css.textContent = `
:root{color-scheme:light;--ink:#23303b;--sun:#ffc93c;--red:#d63e29;--bar:${BOOK.bar || '#24485a'}}
*{box-sizing:border-box;min-width:0}html,body{height:100%}
body{margin:0;background:var(--bar);color:var(--ink);font:18px/1.6 Jua,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;display:flex;flex-direction:column;overflow:hidden;word-break:keep-all}
button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:4px solid var(--sun);outline-offset:3px}
#book{flex:1;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;min-height:0}#book::-webkit-scrollbar{display:none}
.page{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always;display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);height:100%;background:var(--c);overflow:hidden}
.pic{position:relative;overflow:hidden;min-height:0}.pic>svg{display:block;width:100%;height:100%}
.txt{padding:clamp(18px,3vw,44px);display:flex;flex-direction:column;justify-content:safe center;gap:.7em;overflow-y:auto;font-size:clamp(20px,1.75vw,27px)}.txt>*{flex:none}.dark{color:#fff}
h1,h2{font-weight:400;line-height:1.15;margin:0;text-wrap:balance}h1{font-size:clamp(36px,4.4vw,60px)}h2{font-size:clamp(28px,2.9vw,42px)}p{margin:0}
.now{background:var(--sun);color:var(--ink);box-shadow:0 0 0 6px var(--sun);border-radius:4px}
.ask{color:#b52e1c;font-size:.92em}.dark .ask{color:var(--sun)}
.go{align-self:flex-start;background:var(--red);color:#fff;border-radius:99px;padding:.45em 1.2em;min-height:56px;font-size:1em;box-shadow:0 5px 0 #98281a}.go.y{background:var(--sun);color:var(--ink);box-shadow:0 5px 0 #c08d10}.go:active{transform:translateY(4px);box-shadow:none}
.who{align-self:flex-start;background:#fff;color:var(--ink);border-radius:99px;padding:.1em .9em;font-size:1.15em}
.row{display:flex;flex-wrap:wrap;gap:14px}
nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;color:#fff}
nav button{background:var(--sun);color:var(--ink);border-radius:99px;min-width:64px;min-height:52px;padding:0 20px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:19px}
nav button[disabled]{opacity:.3;cursor:default}nav svg{width:26px;height:26px;flex:none}#read{background:#fff}#num{min-width:4em;text-align:center}.mid{display:flex;align-items:center;gap:6px}
.tap,[data-k]{cursor:pointer}g:focus:not(:focus-visible){outline:none}
.tag{position:absolute;transform:translate(-50%,-100%);background:#fff;border-radius:99px;padding:.15em .9em;font-size:22px;box-shadow:0 3px 0 #0003;pointer-events:none;white-space:nowrap;color:var(--ink)}
.pop,.bob{transform-box:fill-box;transform-origin:50% 100%}.pop{animation:pop .55s!important}@keyframes pop{30%{transform:translateY(-22px) scale(1.06) rotate(-3deg)}60%{transform:translateY(0) scale(1.05,.94)}}
.on .bob{animation:bob 3.2s ease-in-out infinite alternate}@keyframes bob{from{transform:translateY(-7px)}to{transform:translateY(9px) rotate(1.5deg)}}
.on .sway{animation:sway 5s ease-in-out infinite alternate}.on .s1{animation-duration:6.5s;animation-direction:alternate-reverse}.on .s2{animation-duration:4.2s}@keyframes sway{from{transform:translateX(-22px)}to{transform:translateX(22px)}}
.pal{display:flex;flex-wrap:wrap;gap:12px}.pal button{width:52px;height:52px;border-radius:50%;border:4px solid #fff;box-shadow:0 2px 0 #0004}.pal button[aria-pressed=true]{border-color:var(--ink);transform:scale(1.12)}
.quiz{grid-template-columns:minmax(0,1fr)}.quiz .txt{max-width:1000px;width:100%;margin:auto;max-height:100%;justify-content:flex-start}
.opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,2vw,20px)}.opts button{background:#fff;border-radius:24px;padding:10px 6px 14px;display:flex;flex-direction:column;align-items:center;gap:4px;border:6px solid #fff;font-size:.9em;line-height:1.25;color:var(--ink)}
.opts svg{width:100%;height:clamp(90px,26vh,220px)}.opts .yes{border-color:#3f9b63;background:#e2f5e6}.opts .no{opacity:.45}.say{min-height:3.2em;background:#fff;color:var(--ink);border-radius:20px;padding:.5em .8em;font-size:.9em;display:flex;align-items:center}
.adult{display:block;overflow-y:auto;font:17px/1.7 "Gowun Dodum","Apple SD Gothic Neo","Malgun Gothic",sans-serif}.adult>div{max-width:1080px;margin:auto;padding:clamp(24px,4vw,56px) clamp(16px,4vw,48px)}
.adult h2,.adult h3{font-family:Jua,sans-serif;font-weight:400}.adult h3{font-size:24px;margin:1.4em 0 .4em;line-height:1.25}.cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px}.adult ul{padding-left:1.1em;margin:0}.adult li{margin:.45em 0}.adult a{color:#0b5c6c;text-underline-offset:3px}
@media(max-width:480px){.quiz .txt{padding-top:70px!important}}#rate{position:fixed;top:12px;right:12px;z-index:4;min-height:44px;padding:0 18px;border-radius:99px;background:#fff;color:var(--ink);font-size:18px;box-shadow:0 3px 0 #0003}#film.show~#rate{z-index:6;right:auto;left:14px;top:18px}
#film{position:fixed;inset:0;background:#111;z-index:5;display:none}#film.show{display:block}#film .shot{position:absolute;inset:0 0 clamp(96px,14vh,150px);opacity:0;transition:opacity .9s;overflow:hidden}#film .shot.on{opacity:1}#film .shot>svg{width:100%;height:100%;transform:scale(var(--z0)) translate(var(--x0),0);transition:transform 16s linear}#film .shot.mv>svg{transform:scale(var(--z1)) translate(var(--x1),0)}
#film .cap{position:absolute;left:0;right:0;bottom:0;padding:8px 20px;background:#111;color:#fff;text-align:center;font-size:clamp(20px,2.6vw,34px);line-height:1.4;height:clamp(96px,14vh,150px);display:flex;align-items:center;justify-content:center}
#film button{position:absolute;top:14px;right:14px;min-height:52px;padding:0 22px;border-radius:99px;background:#fff;color:var(--ink);z-index:2}
@media(orientation:portrait),(max-width:640px){.page:not(.quiz):not(.adult){grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.pic{aspect-ratio:5/4;max-height:56vh;width:100%}.txt{justify-content:flex-start;font-size:clamp(20px,3.3vw,28px);padding:18px 20px;gap:.55em}.cols{grid-template-columns:minmax(0,1fr)}#film .shot{bottom:20vh}#film .cap{height:20vh}}
@media(max-width:480px){nav{padding:8px 10px}nav button{min-width:54px;padding:0 14px;font-size:17px}#num{min-width:3.2em;font-size:16px}.opts{grid-template-columns:minmax(0,1fr)}.opts button{flex-direction:row;padding:6px 14px;gap:14px}.opts svg{width:110px;height:84px;flex:none}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
document.head.append(css);
document.body.innerHTML = `<main id="book" tabindex="-1" aria-label="그림책"></main><nav aria-label="책장 넘기기">
<button id="prev" aria-label="앞 장"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<div class="mid"><button id="read"><svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q6 7 0 14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>읽어 주기</span></button><span id="num" aria-live="polite"></span></div>
<button id="next" aria-label="다음 장"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></nav><div id="film" role="dialog" aria-label="만화로 보기"></div>`;

const svg = (b, label) => `<svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" role="group" aria-label="${label}">${b}</svg>`;
const cover = Art.scene(BOOK.cover, hero), scenes = BOOK.pages.map(p => Art.scene(p.s, hero));
const P = [{ id:'cover' }, ...BOOK.pages.map((p, i) => ({ id:'p' + (i + 1) })), { id:'color' }, { id:'quiz' }, { id:'grownups' }];
const read = (t, id, tag = 'p', c = 'r') => `<${tag} class="${c}" data-v="${id}">${t}</${tag}>`;
const page = (id, c, d, pic, label, inner) => `<section class="page" id="${id}" style="--c:${c}"><div class="pic">${svg(pic, label)}</div><div class="txt ${d ? 'dark' : ''}">${inner}</div></section>`;
const q = encodeURIComponent;
$('#book').innerHTML = page('cover', cover.c, cover.dark, cover.svg, BOOK.title, read(BOOK.name,'n','p','r who') + read(BOOK.title,'0-0','h1','r') + read(BOOK.sub,'0-1') + `<div class="row"><button class="go y" id="open">책 펼치기</button><button class="go" id="movie">만화로 보기</button></div>`)
 + BOOK.pages.map((p, i) => page('p' + (i + 1), scenes[i].c, scenes[i].dark, scenes[i].svg, p.h, read(p.h,`${i+1}-0`,'h2','r') + p.t.map((t, k) => read(t,`${i+1}-${k+1}`)).join('') + (p.q ? read(p.q,`${i+1}-q`,'p','r ask') : ''))).join('')
 + page('color', '#ffe08a', 0, '', '색칠 그림', read('색칠해 볼까요?','c-0','h2','r') + read('색을 고르고, 그림을 눌러 칠해요.','c-1') + `<div class="pal"></div><button class="go" id="wipe">새로 칠하기</button>`)
 + `<section class="page quiz" id="quiz" style="--c:${BOOK.bar || '#2b97a3'}"><div class="txt dark" id="qbox"></div></section>`
 + `<section class="page adult" id="grownups" style="--c:#fff7e4"><div><h2>어른이 함께 보는 쪽</h2><div class="cols"><section><h3>${BOOK.name}, 진짜 역사</h3><p>${BOOK.era}</p><ul>${BOOK.facts.map(f => `<li>${f}</li>`).join('')}</ul></section>
 <section><h3>같이 해 봐요</h3><p>${BOOK.play}</p><h3>이렇게 읽어 주세요</h3><ul><li>그림 속 사람과 물건을 누르면 이름이 나와요.</li><li>색깔 글씨 질문에는 정답이 없어요. 아이의 말을 끝까지 들어 주세요.</li></ul><h3>더 찾아보기</h3><ul><li><a href="https://encykorea.aks.ac.kr/Article/Search/${q(BOOK.look || BOOK.name)}" target="_blank" rel="noopener">한국민족문화대백과사전에서 찾기</a></li><li><a href="https://www.youtube.com/results?search_query=${q(BOOK.name + ' 위인 동화 어린이')}" target="_blank" rel="noopener">유튜브에서 어린이 영상 찾기</a><br>검색 결과로 이동하니, 아이에게 보여 주기 전에 먼저 확인해 주세요.</li></ul></section></div>
 <p style="margin-top:1.4em">큰따옴표 속 말과 그림 속 옷차림, 표정은 아이를 위해 상상해서 꾸몄어요.${BOOK.legend ? ' ' + BOOK.legend : ''}</p></div></section>`;

/* ---------- 소리 ---------- */
let ac; const audio = () => { try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); } catch {} return ac; };
const pluck = (f, t = 0, v = .12, d = .5) => { const a = audio(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), s = a.currentTime + t; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(a.destination); o.start(s); o.stop(s + d); };
const PENTA = [261.6,293.7,329.6,392,440,523.3,587.3,659.3];
// 목소리는 voice.js의 VOICE = { 글: base64 mp3 } 에 들어 있다. 다 내려받기 전이면 기다린다.
let run = 0; const player = new Audio(), clips = {};
const clip = t => clips[t] ||= URL.createObjectURL(new Blob([Uint8Array.from(atob(VOICE[t]), c => c.charCodeAt(0))], { type:'audio/mpeg' }));
const ready = () => typeof VOICE !== 'undefined';
const say = (text, done) => { const t = text.trim(); if (!ready() || !VOICE[t]) return false; const me = run; player.onended = player.onerror = () => { if (me === run) done?.(); }; player.src = clip(t); player.play().catch(e => { if (me === run && e.name !== 'AbortError') done?.(); }); return true; };
const quiet = () => { player.onended = player.onerror = null; player.pause(); };
const label = $('#read span');
function hush() { run++; quiet(); document.querySelectorAll('.now').forEach(e => e.classList.remove('now')); label.textContent = '읽어 주기'; }
$('#read').onclick = () => { if (label.textContent !== '읽어 주기') return hush(); hush(); const me = run, els = [...pages[cur].querySelectorAll('[data-v]')];
  if (!ready()) { label.textContent = '목소리 준비 중'; setTimeout(() => { if (me === run) { hush(); if (ready()) $('#read').click(); } }, 1500); return; }
  label.textContent = '멈추기'; const step = k => { if (me !== run) return; els.forEach(e => e.classList.remove('now')); if (k >= els.length) return hush(); els[k].classList.add('now'); els[k].scrollIntoView({ block:'nearest', inline:'nearest' }); if (!say(els[k].textContent, () => setTimeout(step, 350, k + 1))) step(k + 1); }; step(0); };

/* ---------- 읽는 속도 ---------- */
const RATES = [['아주 느리게',.6],['느리게',.75],['보통',.87],['빠르게',1]]; let speed = 1; try { const v = localStorage.getItem('book-rate'); if (v !== null && RATES[v]) speed = +v; } catch {}
document.body.insertAdjacentHTML('beforeend', '<button id="rate"></button>');
const setRate = () => { player.defaultPlaybackRate = player.playbackRate = RATES[speed][1]; $('#rate').textContent = '속도: ' + RATES[speed][0]; $('#rate').setAttribute('aria-label', '읽는 속도 ' + RATES[speed][0] + ', 눌러서 바꾸기'); }; setRate();
$('#rate').onclick = () => { speed = (speed + 1) % RATES.length; setRate(); try { localStorage.setItem('book-rate', speed); } catch {} if (player.paused && !filming) { hush(); say(pages[cur].querySelector('[data-v]').textContent); } };

/* ---------- 넘기기 ---------- */
const book = $('#book'), pages = [...book.children], still = matchMedia('(prefers-reduced-motion:reduce)').matches; let cur = -1;
const go = (i, quick) => { i = Math.max(0, Math.min(pages.length - 1, i)); book.scrollTo({ left:i*book.clientWidth, behavior:quick || still ? 'instant' : 'smooth' }); };
const setPage = i => { if (i === cur) return; cur = i; hush(); $('.tag')?.remove(); pages.forEach((p, k) => { p.classList.toggle('on', k === i); p.inert = k !== i; });
  $('#num').textContent = `${i + 1} / ${pages.length}`; $('#prev').disabled = !i; $('#next').disabled = i === pages.length - 1; $('#rate').style.visibility = $('#read').style.visibility = P[i].id === 'grownups' ? 'hidden' : ''; try { history.replaceState(null, '', '#' + P[i].id); } catch {} };
let tick; book.addEventListener('scroll', () => { clearTimeout(tick); tick = setTimeout(() => setPage(Math.round(book.scrollLeft/book.clientWidth)), 90); });
$('#prev').onclick = () => go(cur - 1); $('#next').onclick = () => go(cur + 1); $('#open').onclick = () => go(1);
addEventListener('keydown', e => { if (filming) { if (e.key === 'Escape') stopFilm(); return; } if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('g[role]')) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click', { bubbles:true })); } });
const sizes = new ResizeObserver(() => { if (cur >= 0) go(cur, true); }); sizes.observe(book);
const fromHash = () => Math.max(0, P.findIndex(p => '#' + p.id === location.hash)); addEventListener('hashchange', () => go(fromHash()));

/* ---------- 눌러 보기 ---------- */
let tagT; book.addEventListener('click', e => { const t = e.target.closest('.tap'); if (!t) return; t.classList.remove('pop'); t.getBoundingClientRect(); t.classList.add('pop'); setTimeout(() => t.classList.remove('pop'), 600);
  const box = t.closest('.pic').getBoundingClientRect(), b = t.getBoundingClientRect(); $('.tag')?.remove(); const s = document.createElement('div'); s.className = 'tag'; s.textContent = t.dataset.name; t.closest('.pic').append(s);
  s.style.left = Math.max(70, Math.min(box.width - 70, b.left + b.width/2 - box.left)) + 'px'; s.style.top = Math.max(50, b.top - box.top - 4) + 'px'; clearTimeout(tagT); tagT = setTimeout(() => s.remove(), 2200);
  pluck(PENTA[t.dataset.name.length % 8]); pluck(PENTA[(t.dataset.name.length + 2) % 8], .12); hush(); say(t.dataset.name); });

/* ---------- 만화로 보기: 장면이 움직이고 자막과 음악이 나온다 ---------- */
let filming = 0, filmT, tuneT; const film = $('#film');
const stopFilm = () => { filming = 0; clearTimeout(filmT); clearInterval(tuneT); hush(); film.classList.remove('show'); film.innerHTML = ''; $('#movie').focus({ preventScroll:true }); };
$('#movie').onclick = () => { hush(); audio(); filming = 1; film.classList.add('show'); const list = [{ v:cover, t:[[BOOK.title,'0-0'],[BOOK.sub,'0-1']] }, ...BOOK.pages.map((p, i) => ({ v:scenes[i], t:p.t.map((t, k) => [t,`${i+1}-${k+1}`]) }))];
  film.innerHTML = '<button>그만 보기</button>' + list.map((s, i) => `<div class="shot" style="--z0:${i%2 ? 1.3 : 1.04};--z1:${i%2 ? 1.04 : 1.32};--x0:${i%3-1}%;--x1:${1-i%3}%">${svg(s.v.svg, '')}</div>`).join('') + '<div class="cap"></div>'; film.querySelectorAll('.tap').forEach(t => { t.removeAttribute('role'); t.removeAttribute('tabindex'); }); $('button', film).onclick = stopFilm; $('button', film).focus();
  let beat = 0; const tune = [0,2,4,2,5,4,2,1,0,2,4,5,7,5,4,2]; tuneT = setInterval(() => { pluck(PENTA[tune[beat % 16]], 0, .035, .8); if (beat % 4 === 0) pluck(PENTA[tune[beat % 16]]/2, 0, .04, 1.4); beat++; }, 420);
  const shots = film.querySelectorAll('.shot'), next = (i, k) => { if (!filming) return; if (i >= list.length) { $('.cap', film).textContent = '끝! 재미있었나요?'; filmT = setTimeout(stopFilm, 3500); return; }
    if (k === 0) { shots.forEach((s, j) => s.classList.toggle('on', j === i)); shots[i].getBoundingClientRect(); shots[i].classList.add('mv'); }
    const [t, id] = list[i].t[k]; $('.cap', film).textContent = t; const folks = shots[i].querySelectorAll('.tap'), a = folks[(k*2 + 1) % folks.length]; if (a) { a.classList.add('pop'); setTimeout(() => a.classList.remove('pop'), 700); }
    const on = () => { clearTimeout(filmT); filmT = setTimeout(() => k + 1 < list[i].t.length ? next(i, k + 1) : next(i + 1, 0), 700); }; quiet(); if (!say(t, on)) filmT = setTimeout(on, 2200 + t.length*90); };
  next(0, 0); };

/* ---------- 색칠 ---------- */
const COL = [['빨강','#e2452f'],['주황','#ff9b3d'],['노랑','#ffd43b'],['초록','#4fae6f'],['하늘','#6cc7e8'],['파랑','#2467a8'],['보라','#8f6cc0'],['분홍','#f59ab0'],['살구','#ffd9b8'],['밤색','#a9673f'],['검정','#4a4854'],['하양','#ffffff']];
const board = $('#color svg'), KEY = 'wiin-' + BOOK.id; let ink = COL[0][1], art = {}; try { art = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch {}
board.setAttribute('preserveAspectRatio','xMidYMid meet'); board.parentNode.style.background = '#fff'; board.setAttribute('viewBox','0 60 1000 740');
board.innerHTML = `<rect x="-300" y="-300" width="1600" height="1400" fill="#fff"/>` + BOOK.color.split(';').map(s => Art.item(s, hero, 0).svg).join('');
let k = 0; board.querySelectorAll('path,ellipse,rect,circle').forEach((el, i) => { if (!i || el.closest('.keep') || el.getAttribute('fill') === '#0000001f') { if (el.getAttribute('fill') === '#0000001f') el.remove(); return; } const w = +el.getAttribute('stroke-width') || 0, none = el.getAttribute('fill') === 'none', b = el.getBBox();
  if (none && w >= 10) { const o = el.cloneNode(); o.setAttribute('stroke', '#2b2a33'); o.setAttribute('stroke-width', w + 7); el.before(o); el.setAttribute('stroke', '#fff'); el.dataset.k = k++; el.dataset.s = 1; }
  else if (none) el.setAttribute('stroke', '#55545f'); else if (Math.max(b.width, b.height) < 14) { el.setAttribute('fill', '#55545f'); } else { el.setAttribute('fill', '#fff'); el.setAttribute('stroke', '#2b2a33'); el.setAttribute('stroke-width', 4); el.setAttribute('stroke-linejoin', 'round'); el.dataset.k = k++; } });
const paint = () => board.querySelectorAll('[data-k]').forEach(e => { const c = COL.some(v => v[1] === art[e.dataset.k]) ? art[e.dataset.k] : '#ffffff'; e.setAttribute(e.dataset.s ? 'stroke' : 'fill', c); });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(art)); } catch {} paint(); };
const pal = $('.pal'); pal.innerHTML = COL.map(([n, c]) => `<button aria-label="${n}" data-c="${c}" aria-pressed="${c === ink}" style="background:${c}"></button>`).join('');
pal.onclick = e => { const b = e.target.closest('button'); if (!b) return; ink = b.dataset.c; for (const x of pal.children) x.setAttribute('aria-pressed', x === b); };
board.addEventListener('click', e => { const t = e.target.closest('[data-k]'); if (t) { art[t.dataset.k] = ink; pluck(PENTA[t.dataset.k % 8], 0, .07); save(); } }); $('#wipe').onclick = () => { art = {}; save(); }; paint();

/* ---------- 퀴즈 ---------- */
let qi = 0; const quiz = () => { const Q = BOOK.quiz, box = $('#qbox');
  if (qi >= Q.length) { box.innerHTML = read('와, 다 맞혔어요!','q-end','h2','r') + `<p>이제 너도 ${BOOK.name} 박사님이야.</p><svg viewBox="0 0 700 310" style="width:100%;max-height:46vh" aria-hidden="true">${Art.item('me 350,290,1.1 up happy', hero, 0).svg + Art.item('girl 160,290,.95 up happy c=#ffc93c', hero, 0).svg + Art.item('boy 540,290,.95 up happy', hero, 0).svg + [[60,90],[260,70],[450,80],[640,100]].map(([x, y]) => Art.item(`star ${x},${y},.5`, hero, 0).svg).join('')}</svg><button class="go y" id="again">다시 풀기</button>`; $('#again').onclick = () => { qi = 0; quiz(); }; return; }
  const [ask, ...o] = Q[qi], yes = o.pop(), at = (BOOK.id.length + qi*2) % 3, right = o.shift(); o.splice(at, 0, right);
  box.innerHTML = read(ask,`q-${qi}`,'h2','r') + `<div class="opts">${o.map((s, i) => { const [n, ic] = s.split('|'); return `<button data-i="${i}">${Art.icon(ic, hero)}<span>${n}</span></button>`; }).join('')}</div><div class="say" aria-live="polite">그림을 눌러 봐!</div><button class="go y" id="qn" hidden>다음</button>`;
  $('.opts').onclick = e => { const b = e.target.closest('button'); if (!b || !$('#qn').hidden) return; const ok = +b.dataset.i === at; b.classList.add(ok ? 'yes' : 'no'); const s = ok ? yes : '음, 다시 한번 생각해 볼까?'; $('.say').textContent = s; hush(); if (ok) [0,2,4,7].forEach((n, i) => pluck(PENTA[n], i*.1)); else pluck(PENTA[0]/2); say(s); if (ok) $('#qn').hidden = false; };
  $('#qn').onclick = () => { qi++; hush(); quiz(); }; }; quiz();
const first = fromHash(); setPage(first); go(first, true); document.fonts?.ready.then(() => go(cur, true));
}
