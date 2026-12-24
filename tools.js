/* Topic pages, hands-on tasks, written answers, pairs and practice papers. Content is in exam.js. */
{
const {h, mix, P, save, mark, watch, tap, rhyme, zh, KJ, LINES, BANK, SC, marks} = SHOW;
const $ = id => document.getElementById(id), el = (html, c = '') => { const d = document.createElement('div'); d.className = c; d.innerHTML = html; return d; };
const scenes = id => TOPICS.find(t => t.id === id).sc;
const EXTRA_TOPIC = ['dock', 'iac', 'git', 'git', 'mon', 'pipe', 'prin', 'flow'];
const checks = id => BANK.filter(q => q.i != null ? scenes(id).includes(q.i) : q.id[0] === 'x' ? EXTRA_TOPIC[+q.id.slice(1)] === id : MORE[+q.id.slice(1)][0] === id);
const writes = id => Object.keys(WRITE).filter(k => WRITE[k].r === id);
/* one step for each question, task and written answer */
const progress = id => { const q = checks(id), p = PLAYS[id], w = writes(id); return {done: q.filter(x => P.ok[x.id]).length + p.filter((_, i) => P.play[id + i]).length + w.filter(k => (P.d[k] || '').trim().length > 40).length, all: q.length + p.length + w.length}; };

/* ---------- topics ---------- */
function home() {
  const missed = TOPICS.find(t => checks(t.id).some(q => P.weak[q.id])), next = missed || TOPICS.find(t => progress(t.id).done < progress(t.id).all);
  LIFE.street(progress, `<p id="nextup">${next ? `<a class="btn" href="#topic-${next.id}">${missed ? 'Fix your mistakes' : Object.keys(P.ok).length ? 'Continue' : 'Start'}: ${h(next.t)}</a>` : 'You finished every topic. Try a practice paper.'}</p>`);
}
let cur = null;
function topic(id) {
  const n = TOPICS.findIndex(t => t.id === id), t = TOPICS[n], box = $('p-topic'), next = TOPICS[n + 1]; cur = id;
  box.innerHTML = `<p><a href="#topics">Back to the street</a></p>${LIFE.hero(t, t.t)}`;
  let s = 0; const add = (title, sub, ...kids) => { const d = el(`<h3 class="step"><b>${++s}</b>${title}</h3>${sub ? `<p class="sub">${sub}</p>` : ''}`, 'sec'); d.append(...kids); box.append(d); };
  add('Watch', '', el(t.sc.map(i => `<button class="scb" data-i="${i}"><span>${h(SC[i].t)}</span><span class="st"></span></button>`).join(''), 'watch'));
  const ks = KJ.map((k, i) => [k, i]).filter(x => t.sc.includes(x[0].sc)); const kbox = el('', 'kbox hid'); kbox.id = 'tkj';
  const lines = el(t.sc.map(i => LINES[i]).join(''), 'lines');
  add('Remember', 'The meanings are hidden. Say each one aloud, then tap the line to check.', kbox, ...(lines.innerHTML ? [lines] : []));
  drawKj = () => { kbox.innerHTML = ks.map(x => rhyme(x[0].b, x[1])).join('') + (RHYMES[id] ? rhyme(RHYMES[id]) : ''); }; drawKj(); kbox.onclick = tap;
  const refs = REFS[id]; if (refs) add('Look it up', 'The tables from your slides, in one place.', ...refs.map(r => el(`<h4>${h(r.t)}</h4><div class="tw">${table(r.h.map(h), r.r, y => `<tr>${y.map((z, i) => i ? `<td>${h(z)}</td>` : `<td><b>${h(z)}</b></td>`).join('')}</tr>`)}</div>${r.n ? `<p class="src">${h(r.n)}</p>` : ''}`, 'ref' + (r.h.length > 3 ? ' wide' : ''))));
  const ps = PAIRS.filter(p => p.r === id); if (ps.length) add('Tell them apart', '', el(ps.map(pair).join(''), 'pairs'));
  add('Do it', '', ...PLAYS[id].map((p, i) => play(p, id + i)));
  add('Check', 'Get them all right to finish this step.', quiz(id));
  add('Write it', 'Write in full sentences first. Then check your key points, and only then open the model answer.', ...writes(id).map(k => writer(k)));
  box.append(el(next ? `<a class="btn" href="#topic-${next.id}">Next topic: ${h(next.t)}</a>` : '<a class="btn" href="#paper">Try a practice paper</a>', 'row'));
  box.querySelector('.watch').onclick = e => { const b = e.target.closest('button'); if (b) watch(+b.dataset.i); };
  marks();
}
let drawKj = () => {};

function quiz(id) {
  const d = el('', 'qlist');
  const draw = () => { d.replaceChildren(...mix(checks(id)).map((q, n) => {
    const o = mix(q.o), c = el(`<p class="q">${n + 1}. ${q.q}</p><div class="o">${o.map(x => `<button>${h(x[0])}</button>`).join('')}</div><p class="fb" role="status"></p>`), bs = [...c.querySelectorAll('button')];
    bs.forEach((b, i) => b.onclick = () => { const ok = o[i][1]; bs.forEach((y, j) => { y.disabled = true; if (o[j][1]) y.className = 'yes'; else if (i === j) y.className = 'no'; }); mark(q.id, ok); c.querySelector('.fb').innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${h(q.f)}`; });
    return c; })); };
  draw(); const w = el('<div class="row"><button>Try these questions again</button></div>'); w.querySelector('button').onclick = draw; const all = el(''); all.append(d, w); return all;
}

/* ---------- hands-on tasks ---------- */
function play(p, key) {
  const d = el('', 'play'); d.innerHTML = `<h4>${h(p.t)}</h4><p>${h(p.d)}</p><div class="pb"></div>`;
  const b = d.querySelector('.pb'), start = () => GAMES[p.k](b, p, finish);
  const finish = (msg, clean) => { if (clean) { P.play[key] = 1; save(); refresh(); LIFE.react('win'); } const r = el(`<p>${msg}</p><button>Do it again</button>`, 'done'); r.setAttribute('role', 'status'); r.querySelector('button').onclick = start; b.append(r); };
  start(); return d;
}
const GAMES = {
  sort(b, p, end) {
    const q = mix(p.i); let n = 0, wrong = [];
    const step = () => {
      if (n >= q.length) { b.innerHTML = ''; if (wrong.length) b.append(el(`<p>Look at these again:</p>${wrong.map(x => `<p><b>${h(p.b[x[1]])}</b>: ${h(x[0])}</p>`).join('')}`, 'miss')); return end(wrong.length ? `${q.length - wrong.length} of ${q.length} right. Get them all to finish this task.` : `All ${q.length} right.`, !wrong.length); }
      const x = q[n]; b.innerHTML = `<p class="cnt">${n + 1} of ${q.length}</p><p class="item">${h(x[0])}</p><div class="bins">${p.b.map((y, i) => `<button data-b="${i}">${h(y)}</button>`).join('')}</div>`;
      LIFE.drag(b.querySelector('.item'), b.querySelector('.bins'));
      b.querySelector('.bins').onclick = e => {
        const t = e.target.closest('button'); if (!t || t.disabled) return; const ok = +t.dataset.b === x[1];
        b.querySelectorAll('.bins button').forEach((y, i) => { y.disabled = true; if (i === x[1]) y.classList.add('yes'); else if (y === t) y.classList.add('no'); });
        b.querySelector('.item').classList.add(ok ? 'in' : 'out'); if (!ok) { wrong.push(x); LIFE.react('no'); } n++; b.append(el(`<p role="status"><b>${ok ? 'Yes.' : `No, this is ${h(p.b[x[1]])}.`}</b></p><button class="main nx">${n < q.length ? 'Next' : 'See the result'}</button>`, 'after')); const g = b.querySelector('.nx'); g.onclick = step; g.focus({preventScroll: true});
      };
    }; step();
  },
  order(b, p, end) {
    const pool = mix([...p.l, ...p.x]); let n = 0, slips = 0;
    b.innerHTML = `<div class="ord"><ol class="${p.code ? 'mono' : ''}"></ol><div class="pool ${p.code ? 'mono' : ''}">${pool.map(x => `<button>${h(x)}</button>`).join('')}</div></div><p class="hint" role="status">Tap the first one.</p>`;
    const ol = b.querySelector('ol'), hint = b.querySelector('.hint');
    b.querySelector('.pool').onclick = e => {
      const t = e.target.closest('button'); if (!t || n >= p.l.length) return; const x = pool[[...t.parentNode.children].indexOf(t)];
      if (x === p.l[n]) { t.style.visibility = 'hidden'; t.disabled = true; const li = document.createElement('li'); li.textContent = x; ol.append(li); n++; hint.textContent = n < p.l.length ? 'Right. What comes next?' : ''; if (n === p.l.length) { b.querySelector('.pool').remove(); hint.remove(); end(slips ? `Correct order, with ${slips} wrong ${slips > 1 ? 'taps' : 'tap'}. Do it once with no mistakes to finish this task.` : 'Perfect, no mistakes.', !slips); } }
      else { slips++; hint.textContent = p.x.includes(x) ? 'That one is the trap. It does not belong here.' : 'Not yet. Something comes before it.'; t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); }
    };
  },
  type(b, p, end) {
    let n = 0, helped = 0, at = 0; const id = 'cmd' + Math.random().toString(36).slice(2, 7);
    b.innerHTML = `<div class="walk"><div class="who talk">${LIFE.svg(p.areas.includes('GitHub') ? 'git' : 'docker')}</div></div><div class="areas">${p.areas.map(x => `<div>${h(x)}</div>`).join('')}</div><div class="term"><div class="log"></div><p class="goal"></p><form><label for="${id}">$</label><input id="${id}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Type the command"><button class="main">Run</button></form><p class="hint" role="status"></p></div><div class="row"><button class="show">Show me the command</button></div>`;
    const f = b.querySelector('form'), i = b.querySelector('input'), hint = b.querySelector('.hint'), log = b.querySelector('.log');
    const move = () => b.querySelector('.walk').style.setProperty('--at', (at + .5) / p.areas.length);
    const paint = () => { b.querySelectorAll('.areas div').forEach((x, k) => x.classList.toggle('on', k === at)); move(); b.querySelector('.goal').textContent = `${n + 1} of ${p.s.length}. ${p.s[n][0]}`; };
    f.onsubmit = e => {
      e.preventDefault(); const v = i.value.trim().replace(/^\$\s*/, '').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\s+/g, ' '), s = p.s[n]; if (!v) return;
      if (s[1].test(v)) { log.append(Object.assign(document.createElement('p'), {textContent: '$ ' + v})); at = s[3]; n++; i.value = ''; hint.textContent = '';
        if (n === p.s.length) { b.querySelectorAll('.areas div').forEach((x, k) => x.classList.toggle('on', k === at)); move(); f.remove(); b.querySelector('.goal').remove(); b.querySelector('.show').parentNode.remove(); hint.remove(); end((p.end ? p.end + ' ' : '') + (helped ? `You looked ${helped} ${helped > 1 ? 'times' : 'time'}. Do it once without help to finish this task.` : 'Every command from memory. Well done.'), !helped); } else paint(); }
      else { const a = s[2].split(' '), w = v.split(' '); hint.textContent = w[0] !== a[0] ? `Start with ${a[0]}.` : a[1] && w[1] !== a[1] && !/checkout|switch|image|container/.test(w[1] || '') ? `${w[0]} is right. Check the word after it.` : 'Close. Check the options, the names and the order.'; }
    };
    b.querySelector('.show').onclick = () => { helped++; hint.textContent = p.s[n][2]; i.focus({preventScroll: true}); };
    paint();
  },
  spot(b, p, end) {
    const all = Object.keys(p.odd).length; let got = 0, slips = 0;
    b.innerHTML = `<div class="tw"><table class="srv"><tr>${p.h.map(x => `<th>${h(x)}</th>`).join('')}</tr>${p.r.map((r, i) => `<tr>${r.map((c, j) => j ? `<td><button data-c="${i}-${j}">${h(c)}</button></td>` : `<th>${h(c)}</th>`).join('')}</tr>`).join('')}</table></div><p class="hint" role="status">0 of ${all} found</p><div class="found"></div>`;
    b.querySelector('table').onclick = e => {
      const t = e.target.closest('[data-c]'); if (!t || t.disabled) return; const x = p.odd[t.dataset.c]; t.disabled = true; t.classList.add(x ? 'yes' : 'no');
      if (x) { got++; b.querySelector('.found').append(el(`<p>${h(x)}</p>`)); } else slips++;
      b.querySelector('.hint').textContent = x ? `${got} of ${all} found` : 'That cell matches the others.';
      if (got === all) { b.querySelectorAll('[data-c]').forEach(y => y.disabled = true); end(slips ? `All found, with ${slips} wrong ${slips > 1 ? 'taps' : 'tap'}. Do it once with no mistakes to finish this task.` : 'All found. Notice that every answer names the server and says who suffers.', !slips); }
    };
  },
  graph(b, p, end) {
    const seen = {};
    b.innerHTML = '<div class="gr"></div><div class="row"><button data-g="m">git merge feature</button><button data-g="r">git rebase develop</button><button data-g="s">Back to the start</button></div><p class="hint" role="status"></p>';
    const dot = (x, y, t, c = '') => `<g class="${c}"><circle cx="${x}" cy="${y}" r="22"/><text x="${x}" y="${y + 6}">${t}</text></g>`, ln = (a, c = '') => `<path class="${c}" d="M${a}"/>`;
    const draw = v => {
      const old = v === 'r' ? 'old' : '';
      b.querySelector('.gr').innerHTML = `<svg viewBox="0 0 560 210" role="img" aria-label="Commit graph"><text class="lab" x="10" y="26">develop</text><text class="lab" x="10" y="${v === 'r' ? 120 : 200}">feature</text>${ln('50 65H250')}${ln('150 65L250 150H340', old)}${v === 'm' ? ln('250 65H440M340 150L440 65') : ''}${v === 'r' ? ln('250 65L350 65H450', 'new') : ''}${dot(50, 65, 'A')}${dot(150, 65, 'B')}${dot(250, 65, 'C')}${dot(250, 150, 'X', old || 'f')}${dot(340, 150, 'Y', old || 'f')}${v === 'm' ? dot(440, 65, 'M', 'new') : ''}${v === 'r' ? dot(350, 65, 'X2', 'new') + dot(450, 65, 'Y2', 'new') : ''}</svg>`;
      b.querySelector('.hint').textContent = {s: 'X and Y are your work. C was added to develop by somebody else.', m: 'You are on develop. Merge adds one new commit, M, that joins both lines. X and Y stay exactly as they were, so nothing is rewritten.', r: 'You are on feature. Rebase copies your work and places it after C, as X2 and Y2. The history is a straight line, but these are new commits. If a teammate already has X and Y, their history no longer matches yours.'}[v];
    };
    draw('s'); b.querySelector('.row').onclick = e => { const g = e.target.dataset.g; if (!g) return; draw(g); seen[g] = 1; if (seen.m && seen.r && !seen.x) { seen.x = 1; P.play['strat0'] = 1; save(); refresh(); } };
  }
};

/* ---------- pairs ---------- */
const pair = p => `<article class="pair"><p class="line en">${h(p.en)}</p><p class="line cn" lang="zh">${h(p.zh)}</p><table><tr><th>${h(p.a)}</th><th>${h(p.b)}</th></tr>${p.p.map(x => `<tr><td>${h(x[0])}</td><td><button class="cv">${h(x[1])}</button></td></tr>`).join('')}</table><p>${h(p.s)}</p></article>`;
$('pairs').innerHTML = PAIRS.map(pair).join('');
const cover = (btn, box) => { $(btn).onclick = e => { const v = $(box).classList.toggle('cov'); $(box).querySelectorAll('.show').forEach(x => x.classList.remove('show')); e.target.setAttribute('aria-pressed', v); e.target.textContent = v ? 'Show the right side' : 'Cover the right side'; }; };
cover('cover2', 'pairs'); cover('cover3', 'sig');
document.addEventListener('click', e => e.target.classList?.contains('cv') && e.target.closest('.cov') && e.target.classList.toggle('show'));
function buddy() {
  const set = mix(BUDDY).slice(0, 6), R = mix(set), b = $('buddy'); let a = null, got = 0, slips = 0;
  b.innerHTML = `<div class="bud"><div>${set.map((x, i) => `<button data-l="${i}" aria-pressed="false">${h(x[0])}</button>`).join('')}</div><div>${R.map(x => `<button data-r="${set.indexOf(x)}">${h(x[1])}</button>`).join('')}</div></div><p class="hint" role="status">Tap a word on the left, then its partner on the right.</p>`;
  const hint = b.querySelector('.hint');
  b.querySelector('.bud').onclick = e => {
    const t = e.target.closest('button'); if (!t || t.disabled) return;
    if (t.dataset.l) { b.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x === t)); a = t; return; }
    if (!a) { hint.textContent = 'Choose a word on the left first.'; return; }
    if (t.dataset.r === a.dataset.l) { for (const x of [a, t]) { x.disabled = true; x.classList.add('yes'); } a.setAttribute('aria-pressed', false); a = null; got++; hint.textContent = got < 6 ? `${got} of 6 matched` : ''; if (got === 6) { LIFE.react('win'); hint.innerHTML = `${slips ? `All matched, with ${slips} wrong ${slips > 1 ? 'tries' : 'try'}.` : 'All matched, no mistakes.'} <button class="main">Another six</button>`; hint.querySelector('button').onclick = buddy; } }
    else { slips++; hint.textContent = 'They are not partners. Try again.'; t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake'); }
  };
}
buddy();

/* ---------- patterns ---------- */
const table = (head, rows, f) => `<table class="gt"><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(f).join('')}</tbody></table>`;
$('verbs').innerHTML = table(['Verb', 'What to give', 'Example'], VERBS, v => `<tr>${v.map((x, i) => `<td>${i ? h(x) : `<b>${h(x)}</b>`}</td>`).join('')}</tr>`);
$('sig').innerHTML = table(['You see', 'You think', 'Where it appeared'], SIGNALS, v => `<tr><td><b>${h(v[0])}</b></td><td><button class="cv">${h(v[1])}</button></td><td>${h(v[2])}</td></tr>`);
$('weak').innerHTML = WEAKSTRONG.map(x => `<div class="ws"><h3>${h(x.q)}</h3><div><p><b>Keyword only</b>${h(x.w)}</p><p><b>Better</b>${h(x.b)}</p><p class="top"><b>Full answer</b>${h(x.s)}</p></div></div>`).join('');

/* ---------- written answers ---------- */
function writer(k, pre = '', label = '') {
  const w = WRITE[k], key = pre + k, d = el('', 'wr'), id = 'w-' + key;
  d.innerHTML = `<p class="q">${label}${h(w.q)}</p><p class="src">${h(w.s)}. About ${w.m} marks (my guess).</p>${w.table ? `<div class="tw">${table(w.table[0].map(h), w.table.slice(1), r => `<tr>${r.map((x, i) => i ? `<td>${h(x)}</td>` : `<td><b>${h(x)}</b></td>`).join('')}</tr>`)}</div>` : ''}<label for="${id}">Your answer</label><textarea id="${id}" rows="${w.m > 9 ? 12 : 6}"></textarea><div class="row tools"><button class="main ck">Check my key points</button><button class="md" aria-expanded="false">Show the model answer</button></div><div class="res" role="status"></div><div class="model" hidden></div>`;
  const t = d.querySelector('textarea'), res = d.querySelector('.res'), mod = d.querySelector('.model');
  t.value = P.d[key] || ''; mod.textContent = w.a; let was = t.value.trim().length > 40;
  t.oninput = () => { P.d[key] = t.value; save(); const is = t.value.trim().length > 40; if (is !== was) { was = is; refresh(); } };
  const empty = x => { if (t.value.trim()) return false; x.innerHTML = '<p>Write something first, even one sentence.</p>'; return true; };
  d.querySelector('.ck').onclick = () => {
    if (empty(res)) return; const a = t.value.toLowerCase(), r = w.k.map(x => [x[0], x[1].test(a)]), n = r.filter(x => x[1]).length, need = w.need || r.length;
    res.innerHTML = `<p><b>${n >= need ? (w.need ? `${n} points found. You need ${need}.` : 'All the key points are there.') : w.need ? `${n} found. You need ${need} of these.` : `${n} of ${r.length} key points found.`}</b></p><ul>${r.map(x => `<li class="${x[1] ? 'y' : ''}">${h(x[0])}</li>`).join('')}</ul><p class="src">This only looks for words. It cannot tell if your explanation is correct, so compare it with the model answer.</p>`;
  };
  d.querySelector('.md').onclick = e => { mod.hidden = !mod.hidden; e.target.setAttribute('aria-expanded', !mod.hidden); e.target.textContent = mod.hidden ? 'Show the model answer' : 'Hide the model answer'; };
  return d;
}

/* ---------- practice papers ---------- */
let pi = P.paper?.i || 0;
function paper(i) {
  pi = i; const S = P.paper?.i === i ? P.paper : null, p = PAPERS[i], box = $('pp');
  $('ppick').innerHTML = PAPERS.map((x, j) => `<button data-p="${j}" aria-pressed="${j === i}">${h(x.t)}</button>`).join('');
  const total = p.q.reduce((a, q) => a + q[1].reduce((c, k) => c + WRITE[k].m, 0), 0);
  box.className = S && !S.done ? 'sitting' : '';
  box.innerHTML = `<div class="clock">${S && !S.done ? '<b id="left" role="timer"></b><button class="main" id="stop">Finish and check</button>' : `<label for="mins">Time <select id="mins"><option value="60">1 hour</option><option value="90">1.5 hours</option><option value="120" selected>2 hours</option></select></label><button class="main" id="go">${S ? 'Sit it again' : 'Start the timer'}</button>`}</div><p class="sub">${S && !S.done ? 'Checking and model answers appear when you finish.' : S ? 'Finished. Now check each answer below.' : 'The real time limit is not in the project files, so choose one. You can also answer without the timer.'}</p>`;
  p.q.forEach((q, n) => { const m = q[1].reduce((c, k) => c + WRITE[k].m, 0), d = el(`<h3 class="step"><b>${n + 1}</b>${h(q[0])} <small>${m} of ${total} marks</small></h3>`, 'sec'); q[1].forEach((k, j) => d.append(writer(k, 'p' + i + '-', q[1].length > 1 ? `(${'abc'[j]}) ` : ''))); box.append(d); });
  if ($('go')) $('go').onclick = () => { if (S) for (const k in P.d) if (k.startsWith(`p${i}-`)) delete P.d[k]; P.paper = {i, end: Date.now() + $('mins').value * 6e4}; save(); paper(i); };
  if ($('stop')) $('stop').onclick = () => { P.paper.done = 1; save(); paper(i); $('ppick').scrollIntoView(); };
  clock();
}
function clock() {
  const l = $('left'); if (!l || !P.paper) return; const s = Math.round((P.paper.end - Date.now()) / 1000), a = Math.abs(s);
  l.textContent = s > 0 ? `${Math.floor(a / 3600)}:${String(Math.floor(a / 60) % 60).padStart(2, '0')}:${String(a % 60).padStart(2, '0')} left` : 'Time is up. Finish your sentence.';
}
setInterval(clock, 1000); $('ppick').onclick = e => e.target.dataset.p && paper(+e.target.dataset.p); paper(pi);

/* ---------- light and dark: follows the device until the button is used ---------- */
const root = document.documentElement, sys = matchMedia('(prefers-color-scheme: dark)');
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : sys.matches;
const label = () => { $('theme').textContent = dark() ? 'Light mode' : 'Dark mode'; };
$('theme').onclick = () => { P.theme = dark() ? 'light' : 'dark'; root.dataset.theme = P.theme; save(); };
new MutationObserver(label).observe(root, {attributeFilter: ['data-theme']}); sys.addEventListener('change', label); label();

/* ---------- routes ---------- */
function refresh() { if (!$('p-topics').hidden) home(); const x = $('tprog'); if (x && cur) { const p = progress(cur); x.textContent = `${p.done} of ${p.all} done: questions right, tasks finished and answers written.`; } }
SHOW.refresh = refresh; SHOW.react = LIFE.react;
const lang = () => { document.body.classList.toggle('zh', zh()); document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.lang === 'zh') === zh())); };
SHOW.relang = () => { lang(); drawKj(); }; lang();
const OLD = {episodes: 'watch', write: 'topics', '': 'topics'};
function tab(e) {
  let k = location.hash.slice(1); k = OLD[k] || k; const was = document.querySelector('.tab:not([hidden])')?.id; const id = k.startsWith('topic-') && k.slice(6), one = TOPICS.some(t => t.id === id);
  if (!one && !$('p-' + k)?.classList.contains('tab') || k === 'topic') k = 'topics';
  document.querySelectorAll('.tab').forEach(s => s.hidden = s.id !== (one ? 'p-topic' : 'p-' + k));
  document.querySelectorAll('#tabs a').forEach(a => { const on = a.hash === '#' + (one ? 'topics' : k); a.classList.toggle('on', on); if (on) { a.setAttribute('aria-current', 'page'); const t = $('tabs'); t.scrollLeft = a.offsetLeft - (t.clientWidth - a.offsetWidth) / 2; } else a.removeAttribute('aria-current'); });
  if (one) topic(id); refresh();
  if (k !== 'watch') SHOW.rest();
  /* the tabs stay at the top, so bring the new page up to them */
  if (e && (one || was !== 'p-' + k)) { const y = document.querySelector('main').offsetTop; if (scrollY > y) scrollTo(0, y); }
}
SHOW.open = k => { if (location.hash !== '#' + k) location.hash = k; tab(1); if (k === 'watch') scrollTo(0, Math.min(scrollY, document.querySelector('main').offsetTop)); };
addEventListener('hashchange', tab); tab();
}
