{
const $ = id => document.getElementById(id), h = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const COL = {1: '#b83a4c', 2: '#5a3cc4', 3: '#0b7274', 4: '#1f62ab', 5: '#4a2167', 6: '#b34a16'};
const SC = EPISODES.flatMap((e, ei) => e.scenes.map((s, i) => ({...s, ep: e, first: !i && ei})));
const KEY = 'devops-gossip-1';
let P = {seen: {}, weak: {}, at: 0, ok: {}, play: {}, d: {}, paper: null, lang: 'en'};
try { P = {...P, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch (e) {}
/* Episode 5 grew from 4 scenes to 9, so progress saved before that moves to the new scene numbers */
if (!P.v) {
  const to = i => i < 24 ? i : i === 24 ? 26 : i === 25 ? 28 : i + 5, q = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [/^s\d+$/.test(k) ? 's' + to(+k.slice(1)) : k, v]));
  P.seen = Object.fromEntries(Object.entries(P.seen).map(([k, v]) => [to(+k), v])); P.ok = q(P.ok); P.weak = q(P.weak); P.at = to(P.at);
  const {mon0, mon1, mon2, ...rest} = P.play; P.play = {...rest, ...(mon0 && {log0: 1}), ...(mon1 && {mon0: 1}), ...(mon2 && {mon1: 1})}; P.v = 2;
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
const zh = () => P.lang === 'zh', T = i => zh() && TIMES_ZH[i] || TIMES[i], src = i => `audio/${String(i + 1).padStart(2, '0')}${zh() && TIMES_ZH[i] ? '-zh' : ''}.mp3`;
const say = b => zh() && b.zh || b;
const mark = (id, ok) => { if (ok) { P.ok[id] = 1; delete P.weak[id]; } else { P.weak[id] = 1; delete P.ok[id]; } save(); marks(); window.SHOW?.react?.(ok ? 'yes' : 'no'); };
const wide = () => $('stage').clientWidth || Math.min(innerWidth - 32, 1040);
const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
const bold = (s, f) => h(s).replace(/\*\*(.+?)\*\*/g, f);

/* ---------- clock: the recorded voice, or a plain timer if the file cannot play ---------- */
const au = new Audio(); au.preload = 'auto';
let si = 0, li = -1, bi = null, playing = false, timer = false, base = 0, t0 = 0, rate = 1, ended = false, clip = 0;
const now = () => timer ? base + (playing ? (performance.now() - t0) / 1000 * rate : 0) : au.currentTime;
const seek = t => { if (timer) { base = t; t0 = performance.now(); } else au.currentTime = t; };
const useTimer = () => { if (!timer) { const t = au.currentTime || 0; timer = true; base = t; t0 = performance.now(); } };
au.onerror = () => { if (au.src) useTimer(); };

function play() {
  $('cover').hidden = true; stopClip();
  if (ended) return go(si, true);
  playing = true; t0 = performance.now(); $('play').textContent = 'Pause';
  if (!timer) { au.playbackRate = rate; const p = au.play(); if (p) p.catch(e => { if (e.name === 'NotAllowedError') pause(); else if (e.name !== 'AbortError') useTimer(); }); }
}
function pause() { base = now(); playing = false; au.pause(); $('play').textContent = 'Play'; document.querySelectorAll('.talk').forEach(c => c.classList.remove('talk')); }
function go(i, start) {
  si = Math.max(0, Math.min(SC.length - 1, i)); li = -1; bi = null; ended = false; timer = false; base = 0;
  au.src = src(si); P.at = si; save();
  const s = SC[si], who = ['M', ...s.cast, ...(s.lines.some(l => l.w === 'N') ? ['N'] : []), 'A'];
  if (s.prop === 'wall') who.splice(2, 0, null);
  $('back').innerHTML = BACK[s.ep.n];
  $('where').textContent = `Episode ${s.ep.n}: ${s.ep.t}`;
  const phone = wide() < 600, a = phone ? 11 : 8.5;
  $('cast').innerHTML = who.map((w, k) => { const x = a + (100 - 2 * a) * k / (who.length - 1); return w ? `<div class="ch out" id="c-${w}" style="--x:${x}%" data-x="${x}"><svg viewBox="0 0 200 270">${CAST[w]()}</svg><em>${NAMES[w]}</em></div>` : `<div class="wall" style="left:${x}%"></div>`; }).join('');
  document.querySelectorAll('#cast .ch').forEach((c, k) => { if (c.id !== 'c-N') setTimeout(() => c.classList.remove('out'), 60 + k * 90); });
  $('bub').className = ''; $('fx').className = '';
  board(-1, 0); marks(); if (start) play(); else { playing = false; $('play').textContent = 'Play'; }
}

/* ---------- the board ---------- */
const it = (i, r, x, tag = 'div', c = '') => `<${tag} class="it ${c} ${i >= r ? 'off' : ''}">${x}</${tag}>`;
const draw = {
  list: b => `<div class="card"><h4>${h(b.t)}</h4><div class="list" style="--c:${b.i.length > 3 && wide() > 600 ? 2 : 1}">${b.i.map(x => it(1, 0, `<b>${h(x[0])}</b>${x[1] ? ` <span>${h(x[1])}</span>` : ''}`)).join('')}</div></div>`,
  flow: b => `<div class="card"><h4>${h(b.t)}</h4><div class="flow">${b.i.map(x => it(1, 0, `<b>${h(x[0])}</b>${x[1] ? `<span>${h(x[1])}</span>` : ''}`)).join('')}</div></div>`,
  vs: b => `<div class="card vs">${b.t ? `<h4>${h(b.t)}</h4>` : ''}<table><tr>${b.h.map(x => `<th>${h(x)}</th>`).join('')}</tr>${b.i.map(r => it(1, b.tb ? 9 : 0, r.map(x => x[0] === '!' ? `<td data-odd>${h(x.slice(1))}</td>` : `<td>${h(x)}</td>`).join(''), 'tr')).join('')}</table></div>`,
  code: b => `<div class="card code"><h4>${h(b.t)}</h4><pre>${b.i.map(x => it(1, 0, h(x))).join('')}</pre></div>`,
  exam: b => `<div class="card exam"><h4>Write this in the exam</h4><p>${bold(b.x, '<b>$1</b>')}</p></div>`,
  kj: (b, dur) => { b = say(b); const long = !zh() && b.i.some(x => x[0].includes(' ')); return `<div class="card kj ${zh() ? 'cn' : long ? 'long' : 'acro'}"><h4>${zh() ? '口诀: ' : ''}${h(b.t)}</h4><div class="g">${b.i.map((x, i) => `<div style="animation-delay:${(i * dur / b.i.length).toFixed(2)}s"><i>${h(x[0])}</i><span>${h(x[1])}</span></div>`).join('')}</div></div>`; }
};
function fit() {
  const B = $('board'), w = wide(), c = B.firstElementChild; if (!c) return;
  let f = Math.min(30, w < 600 ? 17 : w / 50);
  for (; f > 11; f -= .5) { B.style.setProperty('--fs', f + 'px'); if (c.scrollHeight <= B.clientHeight + 1 && c.offsetHeight <= B.clientHeight + 1 && c.scrollWidth <= c.clientWidth + 1) break; }
}
function board(b, r, dur = 2) {
  const s = SC[si], B = $('board');
  if (b !== bi) {
    bi = b;
    B.innerHTML = b < 0 ? `<div class="hero"><small>Episode ${s.ep.n} · ${h(s.ep.sub)}</small>${h(s.t)}</div>` : draw[s.boards[b].k](s.boards[b], dur);
    fit();
  }
  const I = [...B.querySelectorAll('.it')];
  const prev = I.filter(x => x.dataset.on).length;
  I.forEach((x, i) => {
    if (s.boards[b].tb) { x.classList.remove('off'); if (i < r) x.querySelectorAll('[data-odd]').forEach(o => o.classList.add('odd')); }
    else x.classList.toggle('off', i >= r);
    x.classList.toggle('now', i < r && (r > prev ? i >= prev : i >= (B.dataset.p || 0) && x.classList.contains('now')));
    if (i < r) x.dataset.on = 1; else delete x.dataset.on;
  });
}
const MOOD = {'!': 'm-angry', '^': 'm-happy', '~': 'm-sad'};
function line(i) {
  li = i; const s = SC[si], l = s.lines[i], el = $('c-' + l.w), B = $('bub');
  board(l.b, l.r, T(si).e[i] - T(si).s[i]);
  document.querySelectorAll('#cast .ch').forEach(c => { c.className = 'ch' + (c === el ? ' talk ' + (MOOD[l.m] || '') : c.id === 'c-N' && !s.lines.slice(0, i).some(x => x.w === 'N') ? ' out' : ' dim'); });
  const x = +el.dataset.x;
  B.className = 'on' + (l.w === 'N' && zh() ? ' zh' : ''); B.firstChild.textContent = NAMES[l.w]; B.lastChild.textContent = zh() && l.zh || l.x;
  B.style.setProperty('--l', '50%'); const W = wide(), half = B.offsetWidth / 2 / W * 100 + 1.5, c = Math.max(half, Math.min(100 - half, x));
  B.style.setProperty('--l', c + '%'); B.style.setProperty('--t', Math.max(22, Math.min(B.offsetWidth - 22, (x - c) / 100 * W + B.offsetWidth / 2)) + 'px');
  $('fx').className = si === 0 && i === 3 ? 'go' : '';
}
function tick() {
  requestAnimationFrame(tick);
  if (clip && au.currentTime >= clip) stopClip();
  if (!playing || clip) return;
  const t = now(), tt = T(si); let i = tt.s.length - 1; while (i > 0 && t < tt.s[i] - .05) i--;
  if (i !== li) line(i);
  if (t > tt.e[i] + .06) document.querySelector('#cast .talk')?.classList.remove('talk');
  if (t >= tt.d - .08 || (!timer && au.ended)) done();
}
function done() {
  pause(); ended = true; P.seen[si] = 1; save(); marks();
  const q = SC[si].quiz;
  if (q && asking) ask(q); else if (si < SC.length - 1) go(si + 1, true); else finish();
}
function finish() { bi = 'end'; $('bub').className = ''; $('board').innerHTML = `<div class="card ask"><h4>That is the whole story.</h4><p>${Object.keys(P.weak).length ? 'You still have ' + Object.keys(P.weak).length + ' missed questions. Clear them in the quick quiz.' : 'Now try the case practice below.'}</p><button class="go">Go there</button></div>`; $('board').querySelector('.go').onclick = () => { location.hash = Object.keys(P.weak).length ? 'quiz' : 'cases'; }; fit(); }
function ask(q) {
  bi = 'q'; $('bub').className = ''; const o = mix(q.o.map((x, i) => [x, i === q.a])), me = si;
  $('board').innerHTML = `<div class="card ask"><h4>${h(q.q)}</h4><div class="o">${o.map(x => `<button>${h(x[0])}</button>`).join('')}</div></div>`; fit();
  const c = $('board').firstChild, bs = [...c.querySelectorAll('.o button')];
  bs.forEach((b, i) => b.onclick = () => {
    const ok = o[i][1]; bs.forEach((y, j) => { y.disabled = true; if (o[j][1]) y.className = 'yes'; else if (j === i) y.className = 'no'; else y.hidden = true; });
    mark('s' + me, ok);
    c.insertAdjacentHTML('beforeend', `<p><b>${ok ? 'Yes!' : 'Not that one.'}</b> ${h(q.f)}</p><button class="go">${me < SC.length - 1 ? 'Next scene' : 'Finish'}</button>`);
    document.querySelectorAll('#cast .ch').forEach(x => x.className = 'ch ' + (ok ? 'yay m-happy' : 'm-sad'));
    const g = c.querySelector('.go'); g.onclick = () => me < SC.length - 1 ? go(me + 1, true) : finish(); g.focus({preventScroll: true}); fit();
  });
}

/* ---------- controls ---------- */
let asking = true;
$('start').onclick = () => go(0, true); $('resume').onclick = () => go(P.at, true);
$('play').onclick = () => playing ? pause() : play();
$('prev').onclick = () => go(now() > 4 && li > 0 ? si : si - 1, !$('cover').hidden ? false : true);
$('next').onclick = () => go(si + 1, true); $('again').onclick = () => go(si, true);
$('mute').onclick = e => { au.muted = !au.muted; e.target.textContent = au.muted ? 'Sound off' : 'Sound on'; e.target.setAttribute('aria-pressed', au.muted); };
$('ask').onclick = e => { asking = !asking; e.target.textContent = asking ? 'Questions on' : 'Questions off'; e.target.setAttribute('aria-pressed', asking); };
$('rate').onchange = e => { const t = now(); rate = +e.target.value; au.playbackRate = rate; if (timer) seek(t); };
$('full').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : $('stage').requestFullscreen?.())?.catch?.(() => {});
addEventListener('keydown', e => {
  if ($('p-watch').hidden) return;
  if (/^(BUTTON|A)$/.test(e.target.tagName) && e.key === ' ' || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === ' ') { e.preventDefault(); $('play').click(); } else if (e.key === 'ArrowRight') $('next').click(); else if (e.key === 'ArrowLeft') $('prev').click();
});
const ro = new ResizeObserver(() => { fit(); if (li >= 0 && $('bub').className) { const f = $('fx').className; line(li); if (!f || !playing) $('fx').className = ''; if (!playing) document.querySelector('.talk')?.classList.remove('talk'); } }); ro.observe($('stage'));

/* ---------- study tools ---------- */
const mins = Math.round(TIMES.reduce((a, t) => a + t.d, 0) / 60);
$('len').textContent = `${SC.length} short scenes, about ${mins} minutes in total`;
$('bar').innerHTML = SC.map((s, i) => `<button title="${h(s.t)}" aria-label="${h(s.t)}" class="${s.first ? 'f' : ''}"></button>`).join('');
[...$('bar').children].forEach((b, i) => b.onclick = () => go(i, true));
const watch = i => { SHOW.open('watch'); go(i, true); };
let n = 0;
$('sclist').innerHTML = EPISODES.map(e => `<div style="--c:${COL[e.n]}"><h3>${e.n}. ${h(e.t)}</h3><small>${h(e.sub)}</small>${e.scenes.map(s => `<button class="scb" data-i="${n++}"><span>${h(s.t)}</span><span class="st"></span></button>`).join('')}</div>`).join('');
$('sclist').onclick = e => { const b = e.target.closest('button'); if (b) watch(+b.dataset.i); };
function marks() {
  [...$('bar').children].forEach((b, i) => { b.classList.toggle('s', !!P.seen[i]); b.classList.toggle('c', i === si); });
  document.querySelectorAll('.scb').forEach(b => { const i = +b.dataset.i, t = T(i).d; b.classList.toggle('c', i === si); b.querySelector('.st').textContent = P.weak['s' + i] ? '✗' : P.seen[i] ? '✓' : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`; });
  window.SHOW?.refresh?.();
}
function stopClip() { $('ahma').classList.remove('talk'); if (clip) { clip = 0; au.pause(); au.src = src(si); au.currentTime = base; au.playbackRate = rate; } }
const rhyme = (r, k) => { const b = say(r), cn = zh(); return `<div class="env ${cn ? 'cn' : ''}${b.i.every(x => x[0].length < (cn ? 3 : 12) && (cn || !x[0].includes(' '))) && b.i.length > 3 ? ' two' : ''}"><div class="top"><h3>${h(b.t)}</h3>${k == null ? '' : `<button data-k="${k}">Listen</button>`}</div>${b.i.map(x => `<button class="p"><i${cn ? ' lang="zh"' : ''}>${h(x[0])}</i><span>${h(x[1])}</span></button>`).join('')}</div>`; };
const KJ = SC.flatMap((s, i) => s.boards.filter(b => b.k === 'kj').map(b => ({b, sc: i, l: s.lines.findIndex(l => l.w === 'N')})));
function hear(k) { stopClip(); if (playing) pause(); base = now(); k = KJ[k]; const t = T(k.sc); timer = false; au.src = src(k.sc); au.currentTime = Math.max(0, t.s[k.l] - .05); au.playbackRate = 1; clip = t.e[k.l] + .12; $('ahma').classList.add('talk'); au.play().catch(() => { clip = 0; }); }
const tap = e => { const p = e.target.closest('.p'), b = e.target.closest('[data-k]'); if (p) p.classList.toggle('show'); if (b) hear(+b.dataset.k); };
$('kjs').onclick = tap;
function setLang(v) {
  const was = playing, i = li; stopClip(); if (was) pause(); P.lang = v; save();
  if (v === 'zh' && !document.getElementById('zhf')) document.head.insertAdjacentHTML('beforeend', '<link id="zhf" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&display=swap">');
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === v));
  $('kjs').innerHTML = KJ.map((k, n) => rhyme(k.b, n)).join('') + rhyme(RHYMES.multi);
  if (!$('cover').hidden || ended) return;
  /* the two recordings differ in length, so start the current line again in the new one */
  timer = false; au.src = src(si); const t = i >= 0 ? T(si).s[i] : 0; base = t; au.currentTime = t; bi = null; li = -1; if (i >= 0) line(i); else board(-1, 0);
  document.querySelector('#cast .talk')?.classList.remove('talk'); if (was) play();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b && b.dataset.lang !== P.lang) { setLang(b.dataset.lang); window.SHOW?.relang?.(); } });
const flip = (id, box, c, on, off) => $(id).onclick = e => { const v = $(box).classList.toggle(c); e.target.setAttribute('aria-pressed', v); e.target.textContent = v ? off : on; $(box).querySelectorAll('.show').forEach(x => x.classList.remove('show')); };
flip('hideall', 'kjs', 'hid', 'Hide the meanings', 'Show the meanings'); flip('gaps', 'stories', 'gap', 'Hide the keywords', 'Show the keywords'); flip('blank', 'lines', 'gap', 'Hide the keywords', 'Show the keywords');
document.addEventListener('click', e => e.target.classList?.contains('k') && e.target.closest('.gap') && e.target.classList.toggle('show'));
$('eng').innerHTML = ENGLISH.map(x => `<div><h3>${h(x[0])}</h3><p>${h(x[1])}</p><small>${h(x[2])}</small></div>`).join('');
$('stories').innerHTML = STORIES.map(s => `<div><h3>${h(s.t)}</h3><small>${h(s.s)}</small><p>${h(s.x).replace(/\[(.+?)\]/g, '<button class="k">$1</button>')}</p></div>`).join('');
const LINES = SC.map(s => s.boards.filter(b => b.k === 'exam').map(b => `<div><h3>${h(s.t)}</h3><p>${bold(b.x, '<button class="k">$1</button>')}</p></div>`).join(''));
$('lines').innerHTML = LINES.join('');
const tt = a => `<div class="tt" role="img" aria-label="Tutorials ${a.join(', ')}">${Array.from({length: 11}, (_, i) => `<span class="${a.includes(i + 1) ? 'y' : ''}">${i + 1}</span>`).join('')}</div>`;
$('pats').innerHTML = PATTERNS.map(p => `<div class="pat"><div><h3>${h(p.t)}</h3><p>In ${p.in.length} of 11 tutorials</p>${tt(p.in)}</div><div><ol>${p.how.map(x => `<li>${h(x)}</li>`).join('')}</ol><p>${h(p.ex)}</p><p class="trap"><b>Common mistake:</b> ${h(p.trap)}</p></div></div>`).join('');
$('vils').innerHTML = VILLAINS.map(v => `<div class="vil"><h3>${h(v[0])}</h3>${tt(v[1])}<span>${h(v[2])}</span></div>`).join('');
$('cpick').innerHTML = CASES.map((c, i) => `<button data-c="${i}">${h(c.t)}</button>`).join('');
function openCase(i) {
  const c = CASES[i], need = c.p.filter(x => x[1]).length; let got = 0;
  [...$('cpick').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('case').innerHTML = `<p class="sub">${h(c.tag)}. <b id="cn">0 of ${need} problems found</b></p>` + c.p.map((x, j) => `<button class="sent" data-j="${j}">${h(x[0])}</button>`).join('') + '<div id="cend"></div>';
  $('case').onclick = e => {
    const b = e.target.closest('.sent'); if (!b || b.disabled) return; b.disabled = true; const r = c.p[+b.dataset.j][1];
    if (!r) { b.classList.add('meh'); window.SHOW.react?.('no'); b.append(' (No problem here.)'); return; }
    b.classList.add('ok'); got++; $('cn').textContent = `${got} of ${need} problems found`;
    b.insertAdjacentHTML('afterend', `<div class="ans">${['Problem', 'Fix', 'Tool', 'Link'].map((k, q) => `<div><b>${k}</b>${h(r[q])}</div>`).join('')}</div>`);
    if (got === need) window.SHOW.react?.('win'); if (got === need) $('cend').innerHTML = '<p class="note">All found. Now close this page and write the answer from memory: one short paragraph for each problem, in the order find, fix, name, link.</p>';
  };
}
$('cpick').onclick = e => e.target.dataset.c && openCase(+e.target.dataset.c); openCase(0);
const BANK = [...SC.map((s, i) => s.quiz && {id: 's' + i, q: h(s.quiz.q), o: s.quiz.o.map((x, j) => [x, j === s.quiz.a]), f: s.quiz.f, i}).filter(Boolean), ...EXTRA.map((x, i) => ({id: 'x' + i, q: x[0], o: x[1].map((y, j) => [y, !j]), f: x[2]})), ...MORE.map((x, i) => ({id: 't' + i, q: h(x[1]), o: x[2].map((y, j) => [y, !j]), f: x[3]}))];
let set, qi, sc, res = [];
function round() { const m = mix(BANK); set = [...m.filter(q => P.weak[q.id]), ...m.filter(q => !P.weak[q.id] && !P.ok[q.id]), ...m.filter(q => P.ok[q.id])].slice(0, 10); qi = sc = 0; res = []; one(); }
function one() {
  const Z = $('qz');
  if (qi >= set.length) { if (sc === set.length) LIFE.party(); Z.innerHTML = `<p class="q">${sc} out of ${set.length}. ${sc === set.length ? 'Ah Ma is proud.' : 'The ones you missed will come back first.'}</p><button class="main">Another ten</button>`; Z.querySelector('button').onclick = round; return; }
  const q = set[qi], o = mix(q.o);
  const ep = q.i != null ? SC[q.i].ep.n : 1 + qi % 6;
  Z.innerHTML = `<div class="qs"><svg class="bk" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${BACK[ep]}</svg><div class="who talk"><svg viewBox="0 0 200 270" aria-hidden="true">${CAST[qi % 2 ? 'A' : 'M']()}</svg></div><div class="say"><p class="q">${q.q}</p></div></div><p class="dots" role="img" aria-label="Question ${qi + 1} of ${set.length}, ${sc} right so far">${set.map((_, k) => `<span class="${k < qi ? (res[k] ? 'y' : 'n') : k === qi ? 'c' : ''}">${k + 1}</span>`).join('')}</p><div class="o">${o.map(x => `<button>${h(x[0])}</button>`).join('')}</div><div class="fb"></div>`;
  const bs = [...Z.querySelectorAll('.o button')];
  bs.forEach((b, i) => b.onclick = () => {
    const ok = o[i][1]; bs.forEach((y, j) => { y.disabled = true; if (o[j][1]) y.className = 'yes'; else if (i === j) y.className = 'no'; });
    if (ok) sc++; res[qi] = ok; mark(q.id, ok); Z.querySelector('.who').className = 'who talk ' + (ok ? 'm-happy yay' : 'm-sad'); Z.querySelector('.dots').children[qi].className = ok ? 'y' : 'n';
    Z.querySelector('.fb').innerHTML = `<p><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${h(q.f)}</p><div class="row"><button class="main nx">Next</button>${!ok && q.i != null ? '<button class="w">Watch that scene</button>' : ''}</div>`;
    Z.querySelector('.nx').onclick = () => { qi++; one(); }; const w = Z.querySelector('.w'); if (w) w.onclick = () => watch(q.i);
  });
}
round();
setLang(P.lang);
window.SHOW = {rest: () => { if (playing) pause(); }, h, mix, P, save, mark, watch, tap, rhyme, zh, KJ, LINES, BANK, SC, tt, marks};
go(P.at || 0, false); if (P.at) { $('resume').hidden = false; $('start').textContent = 'Start from the beginning'; }
document.fonts?.ready.then(fit); tick();
}
