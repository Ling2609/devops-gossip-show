/* The street, the characters on the pages, and how they react. Drawn from the same cast as the show. */
const LIFE = (() => {
const {h, mix, P, save, SC} = SHOW, $ = id => document.getElementById(id);
const svg = w => `<svg viewBox="0 0 200 270" aria-hidden="true">${CAST[w]()}</svg>`;
const person = w => `<button class="who" data-w="${w}" aria-label="Hear a secret from ${h(NAMES[w])}">${svg(w)}<em>${h(NAMES[w])}</em></button>`;

/* Each secret is one fact that is worth marks. */
const SECRETS = {
  dev: ['I used to throw my code over the wall and go home. DevOps means I also care how it runs.', 'Small releases are my therapy. If one breaks, there is very little to roll back.', 'I said "it works on my machine". Now I put it in a container, so everyone has the same machine.'],
  ops: ['They wanted speed and I wanted stability. Automation gave us both.', 'Dev and I now share one goal, one pipeline and one set of alerts.', 'My feedback goes back to the plan stage. That is why the DevOps picture is a loop.'],
  git: ['I am software on your computer. I can commit without any internet.', 'My order never changes: edit, add, commit, push.', 'git add is only the staging area. Nothing is saved in history until you commit.'],
  github: ['I am a website that hosts Git repositories. I am not Git.', 'Pull requests and code reviews happen at my place.', 'A commit stays on your laptop until you push it to me.'],
  docker: ['The image is the recipe. The container is the meal, running.', 'I share the host kernel. That is why I start in seconds and a VM does not.', 'Delete my container and its data goes too, unless you used a volume.'],
  robot: ['I compile, test and package the same way every time. People do not.', 'If a test fails, I stop the pipeline. The bug never reaches the users.', 'What I hand over at the end is called an artifact.'],
  terraform: ['Tell me what you want, not the steps. That is called declarative.', 'plan shows the changes. apply makes them.', 'My state file remembers what I built. Lose it and I forget your servers.'],
  cloud: ['Pay for what you use, and add more when the crowd comes.', 'Use two Availability Zones, so one failure does not close your shop.', 'S3 keeps files. RDS keeps relational data. Do not mix them up.'],
  ansible: ['I am agentless. Give me SSH and a YAML playbook.', 'Run me ten times and the result is the same. That is idempotency.', 'Consistency and traceability are my other two principles. Every server matches, and every change is in Git.', 'Somebody edited one server by hand. Now it does not match. That is configuration drift.'],
  puppet: ['I live on every server as an agent. The Puppet master sends me updates regularly.', 'I am declarative, I speak Puppet DSL, and I suit large infrastructure.'],
  chef: ['My recipes are in Ruby. Your slide lists me as imperative: step by step.', 'I handle complex logic, but I am the hardest to learn.'],
  salt: ['Agent or agentless, both work. I use YAML with Jinja.', 'I am known for real-time response.'],
  monitor: ['I tell you that something is wrong. Logging helps you find out why.', 'CPU, memory, response time and error rate. I watch them all day.', 'When a number crosses the threshold, I send the alert before the customers do.'],
  quick: ['In a case study, quote my problem first. Then name the fix and the tool.', 'Never write only "use Docker". Say what it fixes for my company.', 'Every recommendation needs a reason that comes from the case.'],
  bank: ['I handle money, so I want approval, an audit trail and a rollback plan.', 'Critically evaluate means strengths, weaknesses and then a choice.', 'Admit one limitation of your choice. It shows judgement.'],
  waterfall: ['I finish one phase before the next one starts. Changes late in the project hurt.'],
  agile: ['Short cycles, constant feedback. I improve development, and DevOps carries it into operations.'],
  ci: ['Merge often. Every merge is built and tested automatically.'],
  delivery: ['Always ready to release, but a person presses the button.'],
  deploy: ['If every test passes, it goes live. Nobody presses anything.'],
  svn: ['I keep the history on one central server. If it is down, you cannot commit.'],
  gitflow: ['main, develop, feature, release, hotfix. I suit scheduled releases.'],
  ghflow: ['One main branch, short feature branches and a pull request. Simple.'],
  vm: ['I carry a full guest operating system. Strong isolation, slow start.'],
  kube: ['Docker packs one container. I run hundreds of them, and I replace the ones that die.'],
  trad: ['I set up each server by hand. It takes days, and no two are the same.'],
  tofu: ['I am the open source fork of Terraform.'],
  pulumi: ['I do infrastructure as code in real languages, such as Python or TypeScript.'],
  logger: ['I record what happened, line by line, with the time. Read me to find the root cause.', 'Collect, store, analyse, retain. That is my whole life.', 'Never put a password or a token in me.'],
  serverA: ['We three should be identical. Check our versions.'], serverB: ['Somebody changed me by hand and told no one.'], serverC: ['I missed the last update. The users noticed.']
};
const total = Object.values(SECRETS).flat().length;
P.heard = P.heard || {};

/* ---------- the street ---------- */
const HOUSE = {
  1: {who: ['dev', 'ops'], roof: '<path d="M0,80 L0,52 L104,6 L98,30 L108,42 L102,80Z" fill="#7d2238"/><path d="M118,80 L124,44 L114,30 L122,10 L220,52 V80Z" fill="#8f2a4f"/><rect x="28" y="6" width="20" height="40" fill="#5f182b"/>'},
  2: {who: ['git', 'github'], roof: '<path d="M0,66 L110,4 L220,66Z" fill="#7a5be8"/><rect y="62" width="220" height="18" fill="#3d2394"/><circle cx="110" cy="42" r="13" fill="#ffd23f"/>'},
  3: {who: ['docker', 'robot'], roof: '<rect x="26" y="10" width="78" height="32" fill="#ff6f61"/><rect x="112" y="10" width="78" height="32" fill="#ffd23f"/><path d="M42,14v24M58,14v24M74,14v24M90,14v24" stroke="#c9402f" stroke-width="4"/><path d="M128,14v24M144,14v24M160,14v24M176,14v24" stroke="#d79a2b" stroke-width="4"/>' + Array.from({length: 8}, (_, i) => `<path d="M${i * 27.5},42 h27.5 v26 q-13.75,18 -27.5,0z" fill="${i % 2 ? '#fff' : '#ff6f61'}"/>`).join('')},
  4: {who: ['terraform', 'cloud'], roof: '<g stroke="#ffb52e" stroke-width="7" fill="none"><path d="M60,80 V8 H206 M60,30 L92,8 M60,8 H30"/></g><path d="M176,8 v20" stroke="#2b1233" stroke-width="3"/><rect x="158" y="28" width="36" height="22" fill="#ff6f61"/><rect y="66" width="220" height="14" fill="#143f73"/>'},
  5: {who: ['ansible', 'monitor'], roof: '<rect x="34" y="8" width="152" height="44" rx="8" fill="#ff5a86"/><text x="110" y="41" text-anchor="middle" font-size="32" font-weight="800" letter-spacing="7" fill="#2b1233">HOTEL</text><path d="M60,52v16M160,52v16" stroke="#2b1040" stroke-width="7"/><rect y="66" width="220" height="14" fill="#2b1040"/>'},
  6: {who: ['quick', 'bank'], roof: '<path d="M14,80 V40 Q110,-24 206,40 V80Z" fill="#ffb52e"/><g fill="#fff5c9">' + Array.from({length: 7}, (_, i) => { const x = 28 + i * 27.3; return `<circle cx="${x}" cy="${40 - 24 * Math.sin((x - 14) / 192 * Math.PI)}" r="6"/>`; }).join('') + '</g><rect y="66" width="220" height="14" fill="#7d2f0a"/>'}
};
const COLOURS = {1: '#b83a4c', 2: '#5a3cc4', 3: '#0b7274', 4: '#1f62ab', 5: '#5f2a85', 6: '#b34a16'};
function street(progress, next) {
  const box = $('eps'), was = box.querySelector('.road')?.scrollLeft;
  const all = TOPICS.map(t => progress(t.id)), lit = all.filter(p => p.done === p.all).length;
  box.innerHTML = `<div class="sky"><div><h2>Gossip Street</h2><p>Every window is a topic. Finish the topic and its light comes on. <b>${lit} of ${TOPICS.length} lit.</b></p>${next}</div><button class="orb" aria-label="Change between day and night"></button></div>
  <div class="road" tabindex="-1">${EPISODES.map(e => `<div class="house h${e.n}" style="--c:${COLOURS[e.n]}"><svg class="roof" viewBox="0 0 220 80" aria-hidden="true">${HOUSE[e.n].roof}</svg><div class="wallx"><h3>${h(e.t)}</h3>${TOPICS.filter(t => t.ep === e.n).map(t => { const p = progress(t.id); return `<a class="win ${p.done === p.all ? 'lit' : p.done ? 'half' : ''}" href="#topic-${t.id}"><span>${h(t.t)}</span><span class="st">${p.done === p.all ? 'Done' : p.done + ' of ' + p.all}</span><i style="width:${p.done / p.all * 100}%"></i></a>`; }).join('')}<div class="front">${HOUSE[e.n].who.map(person).join('')}</div></div></div>`).join('')}</div>
  <div class="path"><div class="tell" role="status"><b>Tap anyone on the street.</b> Each person has secrets that are worth marks.</div></div>`;
  const road = box.querySelector('.road'), ep = TOPICS.findIndex((t, i) => all[i].done < all[i].all);
  road.scrollLeft = was ?? (ep > 0 ? road.children[TOPICS[ep].ep - 1].offsetLeft - 16 : 0);
  box.querySelector('.orb').onclick = () => $('theme').click();
  notebook();
}
function notebook() {
  const got = Object.entries(SECRETS).map(([w, a]) => [w, a.filter((_, i) => P.heard[w + i])]).filter(x => x[1].length), n = got.reduce((a, x) => a + x[1].length, 0);
  $('nbn').textContent = `${n} of ${total} secrets heard`;
  $('nb').innerHTML = n ? got.map(([w, a]) => `<div><span class="face">${svg(w)}</span><div><h3>${h(NAMES[w])}</h3>${a.map(x => `<p>${h(x)}</p>`).join('')}</div></div>`).join('') : '<p class="sub">Nothing yet. Tap a person on the street and what they say is saved here. More people are waiting on the topic pages.</p>';
}

/* ---------- a tap makes a character talk ---------- */
let quiet;
document.addEventListener('click', e => {
  const b = e.target.closest('.who[data-w]'); if (!b) return;
  const w = b.dataset.w, a = SECRETS[w], box = b.closest('.scenery').querySelector('.tell'); if (!a || !box) return;
  let i = a.findIndex((_, k) => !P.heard[w + k]); if (i < 0) i = ((+b.dataset.n || 0)) % a.length; b.dataset.n = i + 1;
  P.heard[w + i] = 1; save(); notebook();
  box.innerHTML = `<b>${h(NAMES[w])}:</b> ${h(a[i])}${a.length > 1 ? ` <small>Secret ${i + 1} of ${a.length}</small>` : ''}`; box.classList.add('on');
  const r = b.getBoundingClientRect(), q = box.getBoundingClientRect(); box.style.setProperty('--t', Math.max(24, Math.min(q.width - 24, r.left + r.width / 2 - q.left)) + 'px');
  document.querySelectorAll('.who.talk').forEach(x => x.classList.remove('talk', 'm-happy')); void b.offsetWidth; b.classList.add('talk', 'm-happy');
  clearTimeout(quiet); quiet = setTimeout(() => b.classList.remove('talk', 'm-happy'), 900 + a[i].length * 38);
});

/* ---------- eyes follow the pointer ---------- */
let mx = 0, my = 0, due = 0;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!due) due = requestAnimationFrame(() => { due = 0; document.querySelectorAll('.who').forEach(c => { const r = c.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return; const x = mx - r.left - r.width / 2, y = my - r.top - r.height * .33, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 60); c.style.setProperty('--ex', (x / d * 6 * k).toFixed(1) + 'px'); c.style.setProperty('--ey', (y / d * 5 * k).toFixed(1) + 'px'); }); }); }, {passive: true});

/* ---------- the top of a topic page ---------- */
let crowd = ['M', 'A', 'N'];
function hero(t, title) {
  crowd = [...new Set(t.sc.flatMap(i => SC[i].cast))].filter(w => SECRETS[w]).slice(0, 4);
  return `<div class="scenery hero2"><div class="view"><svg class="bk" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${BACK[t.ep]}</svg><div class="ttl"><h2 class="tt1">${h(title)}</h2><p id="tprog"></p></div><div class="front">${crowd.map(person).join('')}</div></div><div class="tell" role="status"><b>Tap them first.</b> They will tell you what this topic is about.</div></div>`;
}

/* ---------- reactions: a character pops up, says one line and leaves ---------- */
const YES = ['Correct. I am telling everyone.', 'You did not even blink.', 'That is a full mark, I am sure of it.', 'Ah Ma heard that. She is proud.'], NO = ['Aiyo. Read the reason first.', 'Almost everybody mixes that up.', 'Better here than in the exam hall.', 'I will pretend I did not see that.'], WIN = ['Finished. Put the kettle on.', 'Clean run. No mistakes at all.', 'Task done. The whole street is talking.'];
let gone, last = '';
addEventListener('hashchange', () => { $('pop').className = ''; });
function react(kind) {
  if (kind !== 'win' && ['p-watch', 'p-quiz'].some(id => !$(id).hidden)) return;
  const pool = {yes: YES, no: NO, win: WIN}[kind], line = mix(pool.filter(x => x !== last))[0], w = mix($('p-topic').hidden ? ['M', 'A', 'N'] : [...crowd, 'N'])[0], p = $('pop'); last = line;
  p.innerHTML = `<p>${h(line)}</p><div class="who ${kind === 'no' ? 'm-sad' : 'm-happy yay'} talk">${svg(w)}</div>`; p.className = ''; void p.offsetWidth; p.className = 'on ' + kind;
  if (kind === 'win') party(); clearTimeout(gone); gone = setTimeout(() => { p.className = ''; }, innerWidth < 700 ? 1700 : 2300);
}
function party() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const d = document.createElement('div'); d.className = 'party';
  d.innerHTML = Array.from({length: 36}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#ffd23f', '#ff5a86', '#18b7a0', '#7a5be8', '#4fb2f5'][i % 5]};animation-delay:${(Math.random() * .5).toFixed(2)}s;--r:${Math.round(Math.random() * 900 - 450)}deg;--x:${Math.round(Math.random() * 160 - 80)}px"></i>`).join('');
  document.body.append(d); setTimeout(() => d.remove(), 2700);
}

/* ---------- drag a card into a box, or just tap the box ---------- */
function drag(card, bins) {
  let x0, y0, on = null, id = null;
  const at = e => [...bins.children].find(b => { const r = b.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 12 && e.clientY < r.bottom + 12; });
  card.onpointerdown = e => { if (bins.firstChild.disabled) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; card.setPointerCapture(id); card.classList.add('held'); };
  card.onpointermove = e => { if (e.pointerId !== id) return; card.style.transform = `translate(${e.clientX - x0}px,${e.clientY - y0}px) rotate(${Math.max(-7, Math.min(7, (e.clientX - x0) / 22))}deg)`; const b = at(e); if (b !== on) { on?.classList.remove('over'); b?.classList.add('over'); on = b; } };
  const end = e => { if (e.pointerId !== id) return; id = null; card.classList.remove('held'); card.style.transform = ''; on?.classList.remove('over'); const b = on; on = null; if (b && e.type === 'pointerup') b.click(); };
  card.onpointerup = card.onpointercancel = end;
}
$('ahma').innerHTML = svg('N');
return {street, hero, react, party, drag, svg};
})();
