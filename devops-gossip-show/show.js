{
const $ = id => document.getElementById(id), h = s => s.replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const COL = {1: '#b83a4c', 2: '#5a3cc4', 3: '#0b7274', 4: '#1f62ab', 5: '#4a2167', 6: '#b34a16'};
const SC = EPISODES.flatMap((e, ei) => e.scenes.map((s, i) => ({...s, ep: e, first: !i && ei})));
const T = TIMES;
const KEY = 'devops-gossip-1';
let P = {seen: {}, weak: {}, at: 0};
try { P = {...P, ...JSON.parse(localStorage.getItem(KEY) || '{}')}; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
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
  au.src = 'audio/' + String(si + 1).padStart(2, '0') + '.mp3'; P.at = si; save();
  const s = SC[si], who = ['M', ...s.cast, ...(s.lines.some(l => l.w === 'N') ? ['N'] : []), 'A'];
  if (s.prop === 'wall') who.splice(2, 0, null);
  $('back').innerHTML = BACK[s.ep.n];
  $('where').textContent = `Episode ${s.ep.n}: ${s.ep.t}`;
  const phone = $('stage').clientWidth < 600, a = phone ? 11 : 8.5;
  $('cast').innerHTML = who.map((w, k) => { const x = a + (100 - 2 * a) * k / (who.length - 1); return w ? `<div class="ch out" id="c-${w}" style="--x:${x}%" data-x="${x}"><svg viewBox="0 0 200 270">${CAST[w]()}</svg><em>${NAMES[w]}</em></div>` : `<div class="wall" style="left:${x}%"></div>`; }).join('');
  document.querySelectorAll('#cast .ch').forEach((c, k) => { if (c.id !== 'c-N') setTimeout(() => c.classList.remove('out'), 60 + k * 90); });
  $('bub').className = ''; $('fx').className = '';
  board(-1, 0); marks(); if (start) play(); else { playing = false; $('play').textContent = 'Play'; }
}

/* ---------- the board ---------- */
const it = (i, r, x, tag = 'div', c = '') => `<${tag} class="it ${c} ${i >= r ? 'off' : ''}">${x}</${tag}>`;
const draw = {
  list: b => `<div class="card"><h4>${h(b.t)}</h4><div class="list" style="--c:${b.i.length > 3 && $('stage').clientWidth > 600 ? 2 : 1}">${b.i.map(x => it(1, 0, `<b>${h(x[0])}</b>${x[1] ? ` <span>${h(x[1])}</span>` : ''}`)).join('')}</div></div>`,
  flow: b => `<div class="card"><h4>${h(b.t)}</h4><div class="flow">${b.i.map(x => it(1, 0, `<b>${h(x[0])}</b>${x[1] ? `<span>${h(x[1])}</span>` : ''}`)).join('')}</div></div>`,
  vs: b => `<div class="card vs">${b.t ? `<h4>${h(b.t)}</h4>` : ''}<table><tr>${b.h.map(x => `<th>${h(x)}</th>`).join('')}</tr>${b.i.map(r => it(1, b.tb ? 9 : 0, r.map(x => x[0] === '!' ? `<td data-odd>${h(x.slice(1))}</td>` : `<td>${h(x)}</td>`).join(''), 'tr')).join('')}</table></div>`,
  code: b => `<div class="card code"><h4>${h(b.t)}</h4><pre>${b.i.map(x => it(1, 0, h(x))).join('')}</pre></div>`,
  exam: b => `<div class="card exam"><h4>Write this in the exam</h4><p>${bold(b.x, '<b>$1</b>')}</p></div>`,
  kj: (b, dur) => `<div class="card kj"><h4>口诀: ${h(b.t)}</h4><div class="g">${b.i.map((x, i) => `<div style="animation-delay:${(i * dur / b.i.length).toFixed(2)}s"><i>${h(x[0])}</i><span>${h(x[1])}</span></div>`).join('')}</div></div>`
};
function fit() {
  const B = $('board'), w = $('stage').clientWidth, c = B.firstElementChild; if (!c) return;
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
  board(l.b, l.r, T[si].e[i] - T[si].s[i]);
  document.querySelectorAll('#cast .ch').forEach(c => { c.className = 'ch' + (c === el ? ' talk ' + (MOOD[l.m] || '') : c.id === 'c-N' && !s.lines.slice(0, i).some(x => x.w === 'N') ? ' out' : ' dim'); });
  const x = +el.dataset.x;
  B.className = 'on' + (l.w === 'N' ? ' zh' : ''); B.firstChild.textContent = NAMES[l.w]; B.lastChild.textContent = l.x;
  B.style.setProperty('--l', '50%'); const W = $('stage').clientWidth, half = B.offsetWidth / 2 / W * 100 + 1.5, c = Math.max(half, Math.min(100 - half, x));
  B.style.setProperty('--l', c + '%'); B.style.setProperty('--t', Math.max(22, Math.min(B.offsetWidth - 22, (x - c) / 100 * W + B.offsetWidth / 2)) + 'px');
  $('fx').className = si === 0 && i === 3 ? 'go' : '';
}
function tick() {
  requestAnimationFrame(tick);
  if (clip && au.currentTime >= clip) stopClip();
  if (!playing || clip) return;
  const t = now(), tt = T[si]; let i = tt.s.length - 1; while (i > 0 && t < tt.s[i] - .05) i--;
  if (i !== li) line(i);
  if (t > tt.e[i] + .06) document.querySelector('#cast .talk')?.classList.remove('talk');
  if (t >= tt.d - .08 || (!timer && au.ended)) done();
}
function done() {
  pause(); ended = true; P.seen[si] = 1; save(); marks();
  const q = SC[si].quiz;
  if (q && asking) ask(q); else if (si < SC.length - 1) go(si + 1, true); else finish();
}
function finish() { bi = 'end'; $('bub').className = ''; $('board').innerHTML = `<div class="card ask"><h4>That is the whole story.</h4><p>${Object.keys(P.weak).length ? 'You still have ' + Object.keys(P.weak).length + ' missed questions. Clear them in the quick quiz.' : 'Now try the case practice below.'}</p><button class="go">Go there</button></div>`; $('board').querySelector('.go').onclick = () => { location.hash = Object.keys(P.weak).length ? 'quiz' : 'cases'; $('tabs').scrollIntoView(); }; fit(); }
function ask(q) {
  bi = 'q'; $('bub').className = ''; const o = mix(q.o.map((x, i) => [x, i === q.a])), me = si;
  $('board').innerHTML = `<div class="card ask"><h4>${h(q.q)}</h4><div class="o">${o.map(x => `<button>${h(x[0])}</button>`).join('')}</div></div>`; fit();
  const c = $('board').firstChild, bs = [...c.querySelectorAll('.o button')];
  bs.forEach((b, i) => b.onclick = () => {
    const ok = o[i][1]; bs.forEach((y, j) => { y.disabled = true; if (o[j][1]) y.className = 'yes'; else if (j === i) y.className = 'no'; else y.hidden = true; });
    if (ok) delete P.weak['s' + me]; else P.weak['s' + me] = 1; save(); marks();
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
  if (/INPUT|SELECT|BUTTON|A/.test(e.target.tagName) && e.key === ' ' || e.target.tagName === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === ' ') { e.preventDefault(); $('play').click(); } else if (e.key === 'ArrowRight') $('next').click(); else if (e.key === 'ArrowLeft') $('prev').click();
});
const ro = new ResizeObserver(() => { fit(); if (li >= 0 && $('bub').className) { const f = $('fx').className; line(li); if (!f || !playing) $('fx').className = ''; if (!playing) document.querySelector('.talk')?.classList.remove('talk'); } }); ro.observe($('stage'));

/* ---------- study tools ---------- */
const mins = Math.round(T.reduce((a, t) => a + t.d, 0) / 60);
$('len').textContent = `${SC.length} short scenes, about ${mins} minutes in total`;
$('bar').innerHTML = SC.map((s, i) => `<button title="${h(s.t)}" aria-label="${h(s.t)}" class="${s.first ? 'f' : ''}"></button>`).join('');
[...$('bar').children].forEach((b, i) => b.onclick = () => go(i, true));
let n = 0;
$('eps').innerHTML = EPISODES.map(e => `<div style="--c:${COL[e.n]}"><h3>${e.n}. ${h(e.t)}</h3><small>${h(e.sub)}</small>${e.scenes.map(s => `<button data-i="${n++}"><span>${h(s.t)}</span><span class="st"></span></button>`).join('')}</div>`).join('');
$('eps').onclick = e => { const b = e.target.closest('button'); if (b) { go(+b.dataset.i, true); $('player').scrollIntoView({behavior: 'smooth'}); } };
function marks() {
  [...$('bar').children].forEach((b, i) => { b.classList.toggle('s', !!P.seen[i]); b.classList.toggle('c', i === si); });
  document.querySelectorAll('#eps button').forEach(b => { const i = +b.dataset.i, t = T[i].d; b.className = i === si ? 'c' : ''; b.querySelector('.st').textContent = P.weak['s' + i] ? '✗' : P.seen[i] ? '✓' : `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`; });
}
function stopClip() { if (clip) { clip = 0; au.pause(); au.src = 'audio/' + String(si + 1).padStart(2, '0') + '.mp3'; au.currentTime = base; au.playbackRate = rate; } }
const KJ = SC.flatMap((s, i) => s.boards.filter(b => b.k === 'kj').map(b => ({t: b.t, i: b.i, sc: i, l: s.lines.findIndex(l => l.w === 'N')})));
$('kjs').innerHTML = KJ.map((b, k) => `<div class="env${b.i.length > 3 && b.i[0][0].length < 3 ? ' two' : ''}"><div class="top"><h3>${h(b.t)}</h3><button data-k="${k}">Listen</button></div>${b.i.map(x => `<button class="p"><i lang="zh">${h(x[0])}</i><span>${h(x[1])}</span></button>`).join('')}</div>`).join('');
$('kjs').onclick = e => {
  const p = e.target.closest('.p'), b = e.target.closest('[data-k]'); if (p) p.classList.toggle('show');
  if (b) { stopClip(); if (playing) pause(); base = now(); const k = KJ[+b.dataset.k], t = T[k.sc]; timer = false; au.src = 'audio/' + String(k.sc + 1).padStart(2, '0') + '.mp3'; au.currentTime = Math.max(0, t.s[k.l] - .05); au.playbackRate = 1; clip = t.e[k.l] + .12; au.play().catch(() => { clip = 0; }); }
};
const flip = (id, box, c, on, off) => $(id).onclick = e => { const v = $(box).classList.toggle(c); e.target.setAttribute('aria-pressed', v); e.target.textContent = v ? off : on; $(box).querySelectorAll('.show').forEach(x => x.classList.remove('show')); };
flip('hideall', 'kjs', 'hid', 'Hide the meanings', 'Show the meanings'); flip('gaps', 'stories', 'gap', 'Hide the keywords', 'Show the keywords'); flip('blank', 'lines', 'gap', 'Hide the keywords', 'Show the keywords');
for (const id of ['stories', 'lines']) $(id).onclick = e => e.target.classList.contains('k') && e.target.classList.toggle('show');
$('eng').innerHTML = ENGLISH.map(x => `<div><h3>${h(x[0])}</h3><p>${h(x[1])}</p><small>${h(x[2])}</small></div>`).join('');
$('stories').innerHTML = STORIES.map(s => `<div><h3>${h(s.t)}</h3><small>${h(s.s)}</small><p>${h(s.x).replace(/\[(.+?)\]/g, '<button class="k">$1</button>')}</p></div>`).join('');
$('lines').innerHTML = SC.flatMap(s => s.boards.filter(b => b.k === 'exam').map(b => `<div><h3>${h(s.t)}</h3><p>${bold(b.x, '<button class="k">$1</button>')}</p></div>`)).join('');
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
    if (!r) { b.classList.add('meh'); b.append(' (No problem here.)'); return; }
    b.classList.add('ok'); got++; $('cn').textContent = `${got} of ${need} problems found`;
    b.insertAdjacentHTML('afterend', `<div class="ans">${['Problem', 'Fix', 'Tool', 'Link'].map((k, q) => `<div><b>${k}</b>${h(r[q])}</div>`).join('')}</div>`);
    if (got === need) $('cend').innerHTML = '<p class="note">All found. Now close this page and write the answer from memory: one short paragraph for each problem, in the order find, fix, name, link.</p>';
  };
}
$('cpick').onclick = e => e.target.dataset.c && openCase(+e.target.dataset.c); openCase(0);
const BANK = [...SC.map((s, i) => s.quiz && {id: 's' + i, q: h(s.quiz.q), o: s.quiz.o.map((x, j) => [x, j === s.quiz.a]), f: s.quiz.f, i}).filter(Boolean), ...EXTRA.map((x, i) => ({id: 'x' + i, q: x[0], o: x[1].map((y, j) => [y, !j]), f: x[2]}))];
let set, qi, sc;
function round() { const m = mix(BANK); set = [...m.filter(q => P.weak[q.id]), ...m.filter(q => !P.weak[q.id])].slice(0, 10); qi = sc = 0; one(); }
function one() {
  const Z = $('qz');
  if (qi >= set.length) { Z.innerHTML = `<p class="q">${sc} out of ${set.length}. ${sc === set.length ? 'Ah Ma is proud.' : 'The ones you missed will come back first.'}</p><button class="main">Another ten</button>`; Z.querySelector('button').onclick = round; return; }
  const q = set[qi], o = mix(q.o);
  Z.innerHTML = `<p class="sub">Question ${qi + 1} of ${set.length}, ${sc} right so far</p><p class="q">${q.q}</p><div class="o">${o.map(x => `<button>${h(x[0])}</button>`).join('')}</div><div class="fb"></div>`;
  const bs = [...Z.querySelectorAll('.o button')];
  bs.forEach((b, i) => b.onclick = () => {
    const ok = o[i][1]; bs.forEach((y, j) => { y.disabled = true; if (o[j][1]) y.className = 'yes'; else if (i === j) y.className = 'no'; });
    if (ok) { sc++; delete P.weak[q.id]; } else P.weak[q.id] = 1; save(); marks();
    Z.querySelector('.fb').innerHTML = `<p><b>${ok ? 'Correct.' : 'Not quite.'}</b> ${h(q.f)}</p><div class="row"><button class="main nx">Next</button>${!ok && q.i != null ? '<button class="w">Watch that scene</button>' : ''}</div>`;
    Z.querySelector('.nx').onclick = () => { qi++; one(); }; const w = Z.querySelector('.w'); if (w) w.onclick = () => { go(q.i, true); $('player').scrollIntoView({behavior: 'smooth'}); };
  });
}
round();
function tab() {
  const k = ['episodes', 'memory', 'write', 'patterns', 'cases', 'quiz'].find(x => '#' + x === location.hash) || 'episodes';
  document.querySelectorAll('.tab').forEach(s => s.hidden = s.id !== 'p-' + k);
  document.querySelectorAll('#tabs a').forEach(a => { const on = a.hash === '#' + k; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
addEventListener('hashchange', tab); tab();
go(P.at || 0, false); if (P.at) { $('resume').hidden = false; $('start').textContent = 'Start from the beginning'; }
document.fonts?.ready.then(fit); tick();
}
