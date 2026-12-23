const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

/* ---------- language: the current site's dictionary plus the new lines ---------- */
Object.assign(PT, {
  "I'm Davi Araújo.": 'Sou Davi Araújo.',
  'Automotive Controls Engineering Portfolio': 'Portfólio de Engenharia de Controles Automotivos',
  'I combine technical leadership with hands-\u2060on automotive software development.': 'Uno liderança técnica e atuação direta no desenvolvimento de software automotivo.',
  'A mechanical engineer by training, I am Product Owner and technical lead for combustion and exhaust aftertreatment controls at Stellantis. Within a global team, I guide these functions from the first requirement to production.': 'Engenheiro mecânico de formação, sou Product Owner e líder técnico de controles de combustão e pós-tratamento na Stellantis. Em um time global, conduzo essas funções do primeiro requisito até a produção.',
  'Get in touch': 'Entre em contato', 'Current role': 'Cargo atual', 'Product Development Coordinator at Stellantis': 'Coordenador de Desenvolvimento de Produto na Stellantis', 'Experience': 'Experiência', 'Stellantis since 2024. Bosch from 2022 to 2024, starting in the Young Talent Internship Program': 'Stellantis desde 2024. Bosch de 2022 a 2024, com início no Programa de Estágio Young Talent',
  'Postgraduate degree': 'Pós-graduação', 'Automotive Engineering Specialization in Hybrid and Electric Vehicles, Instituto Mauá, 2026': 'Especialização em Engenharia Automotiva, Veículos Híbridos e Elétricos, Instituto Mauá, 2026', 'Location and languages': 'Local e idiomas', 'São Paulo, Brazil. Native Portuguese, fluent English': 'São Paulo, Brasil. Português nativo, inglês fluente',
  'What I bring to a team': 'O que eu levo para um time', 'Technical leadership': 'Liderança técnica', 'Control development': 'Desenvolvimento de controles', 'Testing and problem solving': 'Testes e solução de problemas',
  'I set priorities, review control designs and approve them on the way to production release.': 'Defino prioridades, reviso projetos de controle e os aprovo no caminho até a liberação para produção.', 'Product Owner, backlog, design reviews': 'Product Owner, backlog, revisões de projeto',
  "I turn requirements into models, and models into software that runs in the vehicle's control unit.": 'Transformo requisitos em modelos, e modelos em software que roda na central eletrônica do veículo.',
  'I verify software from simulation to the bench, and trace problems found on the bench, in the vehicle or in the field to their root cause.': 'Verifico o software da simulação à bancada e investigo até a causa raiz os problemas encontrados na bancada, no veículo ou em campo.',
  'Turbocharged four with turbulent jet ignition (TJI), multiple-pulse port and direct injection (PDI) and, mainly for Europe, a particulate filter. Its high compression ratio makes knock and pre-ignition protection a central topic.': 'Quatro cilindros turbo com ignição por jato turbulento (TJI), injeção indireta e direta (PDI) de múltiplos pulsos e, principalmente para a Europa, filtro de partículas. A alta taxa de compressão torna a proteção contra knock e pré-ignição um tema central.',
  'Twin-turbo six with high-pressure direct injection, in standard and high-output versions.': 'Seis cilindros biturbo com injeção direta de alta pressão, nas versões padrão e de alta performance.',
  'Naturally aspirated V6 with two-stage valve lift, integrated into a range-extended electric vehicle.': 'V6 aspirado com levante de válvulas em dois estágios, integrado a um veículo elétrico de autonomia estendida.',
  'BUILD': 'BUILD', 'OWN + CONNECT': 'OWN + CONNECT', 'LEAD': 'LEAD',
  'An example requirement, followed to its test': 'Um exemplo de requisito, acompanhado até o teste', 'Functional requirement': 'Requisito funcional', 'Control design requirement': 'Requisito de projeto de controle', 'Model': 'Modelo', 'Test': 'Teste',
  'When knock is detected, the engine shall reduce it to the permitted level and restore torque once it stops.': 'Ao detectar knock, o motor deve reduzi-lo ao nível permitido e recuperar o torque quando ele cessar.',
  'On a knock event, the software shall retard the spark of that cylinder on its next combustion, then recover it in small steps up to MBT.': 'Ao detectar knock, o software deve atrasar a ignição daquele cilindro na combustão seguinte e depois recuperá-la em pequenos passos até o MBT.',
  'A Simulink model that detects knock and commands the spark: immediate retard, gradual recovery and a limit at MBT. Code for the control unit is generated from it.': 'Um modelo em Simulink que detecta o knock e comanda a ignição: atraso imediato, recuperação gradual e limite no MBT. Dele é gerado o código para a central eletrônica.',
  'Inject a knock event, then check the retard on the next combustion, the recovery and the MBT limit.': 'Injetar um evento de knock e verificar o atraso na combustão seguinte, a recuperação e o limite no MBT.',
  'Try the knock protection': 'Testar a proteção contra knock',
  'Résumé': 'Currículo', 'Published article': 'Artigo publicado', 'Fuel temperature': 'Temperatura do combustível', 'Feedback': 'Realimentação',
  'Product Development Coordinator at Stellantis': 'Coordenador de Desenvolvimento de Produto na Stellantis',
  'Cylinder pressure': 'Pressão no cilindro', 'Torque by spark timing': 'Torque por avanço de ignição', 'Low load': 'Carga baixa', 'High load': 'Carga alta', 'Turbo boost': 'Com turbo', '← Advance': '← Adiantar', 'Retard →': 'Atrasar →', 'Best range': 'Faixa ideal', 'Too late': 'Tarde demais', 'Knock': 'Knock', 'Knock control': 'Controle de knock',
  'All responsibilities': 'Todas as responsabilidades', 'Hired as Engineering Assistant, promoted in 2024': 'Contratado como Assistente de Engenharia, promovido em 2024',
  'four cylinders in line, turbocharged': 'quatro cilindros em linha, turbo', 'six cylinders in line, two turbos': 'seis cilindros em linha, dois turbos', 'V6 driving a generator': 'V6 acionando um gerador',
  'Generator': 'Gerador', 'Turbo': 'Turbo', 'Air': 'Ar', 'Port injector': 'Injetor PFI', 'Direct injector': 'Injetor DI', 'Spark plug': 'Vela', 'Knock sensor': 'Sensor de knock', 'O₂ sensor': 'Sensor de O₂', 'Catalyst': 'Catalisador', 'Particulate filter': 'Filtro de partículas', 'Crankshaft sensor': 'Sensor de rotação', 'Control software': 'Software de controle'
});
let lang = store.get('lang') === 'pt' ? 'pt' : 'en';
const T = s => lang === 'pt' ? PT[s] || (window.missing = (window.missing || new Set()).add(s), s) : s;
const fixed = [];
{
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, s = n.data.trim(); if (s && !n.parentElement.closest('script,style,#lang,.mail,.brand b')) fixed.push([n, s]); }
}

/* ---------- interactive cylinder ---------- */
const bench = { bar: 1, spark: 22, auto: false, deg: -60, playing: !still.matches, sweeps: {}, run: null, note: '' };
const HEAT = [[320, [111, 166, 196]], [900, [120, 116, 190]], [1500, [170, 92, 140]], [2100, [226, 110, 62]], [2800, [245, 196, 96]]];
const heat = t => {
  let i = 0; while (i < HEAT.length - 2 && t > HEAT[i + 1][0]) i++;
  const [a, A] = HEAT[i], [b, B] = HEAT[i + 1], k = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return `rgb(${A.map((v, j) => Math.round(v + (B[j] - v) * k))})`;
};
const num = (v, d = 0) => v.toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
function sweep(bar) {
  if (bench.sweeps[bar]) return bench.sweeps[bar];
  const pts = []; for (let s = -20; s <= 45; s++) pts.push({ s, ...Engine.run(s, bar) });
  const best = pts.reduce((a, b) => b.imep > a.imep ? b : a), k = pts.find(p => p.ki >= 1);
  const top = Math.min(best.s + 2, k ? k.s - .5 : 99), late = pts.findLast(p => p.ca50 >= 39).s; // past this the burn is so late that it turns unstable
  return bench.sweeps[bar] = { pts, best, knock: k ? k.s : null, top, low: Math.max(top - 6, late), late, pmax: 1.08 * Math.max(...pts.find(p => p.s === best.s + 8).P), motored: Engine.run(0, bar, false) };
}

$('eng').innerHTML = `
 <defs><linearGradient id="gm"><stop offset="0" stop-color="var(--metal2)"/><stop offset=".45" stop-color="var(--metal)"/><stop offset="1" stop-color="var(--metal2)"/></linearGradient>
 <clipPath id="bore"><path id="room"/></clipPath></defs>
 <path d="M8 60 H104 L118 92 L66 112 V126 H44 V108 L8 108Z M272 60 H176 L162 92 L214 112 V126 H236 V108 L272 108Z" fill="var(--metal)"/>
 <path d="M104 40 H176 L162 92 L140 84 L118 92Z" fill="var(--metal2)"/>
 <path d="M40 126 H66 V334 H40Z M214 126 H240 V334 H214Z" fill="var(--metal2)"/>
 <path d="M8 70 H70 Q88 72 94 100 L74 108 Q66 98 8 98Z" fill="#6fa6c4"/><path id="ex" d="M272 70 H210 Q192 72 186 100 L206 108 Q214 98 272 98Z" fill="#8b5d78"/>
 <g clip-path="url(#bore)"><rect id="gas" x="60" y="80" width="160" height="260"/><circle id="flame" cx="140" cy="94" r="0" fill="#ffe0a0"/><g id="ping" fill="none" stroke="#fff" stroke-width="3"><path d="M70 104 q12 16 0 34 M84 100 q14 20 0 44 M210 104 q-12 16 0 34 M196 100 q-14 20 0 44"/></g></g>
 <g id="iv"><path d="M83 30 L87 28 L93 98 L89 99Z M68 111 L112 94 L114 99 L70 116Z" fill="var(--ink)"/></g>
 <g id="ev"><path d="M197 30 L193 28 L187 98 L191 99Z M212 111 L168 94 L166 99 L210 116Z" fill="var(--ink)"/></g>
 <path d="M133 14 H147 V48 H150 V74 H145 V86 H135 V74 H130 V48 H133Z" fill="var(--ink)"/><path id="arc" d="M136 88 l5 4 -3 3 6 5" fill="none" stroke="#fff" stroke-width="2.5"/>
 <circle cx="140" cy="388" r="72" fill="var(--metal)" opacity=".55"/>
 <g id="crank"><path d="M118 388 L128 333 A12 12 0 0 1 152 333 L162 388 L186 420 A56 56 0 0 1 94 420Z" fill="var(--metal2)"/></g><circle cx="140" cy="388" r="13" fill="var(--ink)"/>
 <path id="rod" stroke="var(--ink)" stroke-width="15" stroke-linecap="round"/><circle id="pin" r="6" fill="var(--bg)"/><circle id="big" r="6" fill="var(--bg)"/>
 <g id="pis"><path d="M68 0 H212 V62 H176 V44 H104 V62 H68Z" fill="url(#gm)"/><path d="M68 9 H212 M68 18 H212 M68 27 H212" stroke="var(--bg)" stroke-width="3"/><path d="M68 1.5 H212" stroke="var(--ink)" stroke-width="3"/></g>`;

const CY = 388, CR = 55, RL = 178;
function drawEngine() {
  const d = bench.deg, r = bench.run, a = d * Math.PI / 180, inCycle = Math.abs(d) <= 180;
  const bx = 140 + CR * Math.sin(a), by = CY - CR * Math.cos(a), py = by - Math.sqrt(RL * RL - (bx - 140) ** 2);
  $('rod').setAttribute('d', `M${bx} ${by} L140 ${py}`);
  $('pin').setAttribute('cx', 140); $('pin').setAttribute('cy', py); $('big').setAttribute('cx', bx); $('big').setAttribute('cy', by);
  $('pis').setAttribute('transform', `translate(0 ${py - 34})`); $('room').setAttribute('d', `M66 112 L140 84 L214 112 V${py - 33} H66Z`); $('crank').setAttribute('transform', `rotate(${d} 140 388)`);
  const lift = (c, w) => Math.abs(d - c) < w ? Math.cos((d - c) / w * Math.PI / 2) ** 2 * 20 : 0;
  const iv = lift(-255, 115), ev = lift(250, 118);
  $('iv').setAttribute('transform', `translate(${iv * .25} ${iv})`); $('ev').setAttribute('transform', `translate(${-ev * .25} ${ev})`);
  const i = Math.round(Math.max(-180, Math.min(180, d))) + 180;
  const x = inCycle ? r.X[i] : 0, temp = inCycle ? r.T[i] : d < 0 ? 330 : 1500 - (d - 180) * 3.5;
  $('gas').setAttribute('fill', heat(inCycle ? Math.min(temp, 1900) : temp));
  $('flame').setAttribute('r', inCycle && x > .002 ? 14 + 150 * Math.cbrt(x) : 0); $('flame').setAttribute('fill', heat(temp)); $('flame').setAttribute('opacity', x > .98 ? Math.max(0, 1 - (d - r.ca50 - 20) / 60) : 1);
  $('arc').setAttribute('opacity', d >= -bench.spark - 3 && d < -bench.spark + 7 ? 1 : 0);
  $('ping').setAttribute('opacity', r.onset !== null && d >= r.onset && d < r.onset + 28 ? (Math.floor(d / 4) % 2 ? 1 : .35) : 0);
  const dot = $('dot'); if (dot) { const vis = Math.abs(d) <= 120; dot.setAttribute('opacity', vis ? 1 : 0); if (vis) { dot.setAttribute('cx', TX(d)); dot.setAttribute('cy', TY(r.P[i])); } }
}

let TX = v => v, TY = v => v;
function drawTrace() {
  const el = $('trace'), W = el.clientWidth, H = el.clientHeight, r = bench.run, sw = sweep(bench.bar), base = H - 24;
  if (!W) return;
  el.setAttribute('viewBox', `0 0 ${W} ${H}`);
  TX = d => (d + 120) / 240 * W; TY = p => base - Math.min(1, p / sw.pmax) * (base - 12);
  const path = P => { let s = ''; for (let d = -120; d <= 120; d++) { let p = P[d + 180]; if (P === r.P && r.onset !== null && d >= r.onset) p += Math.sin((d - r.onset) * 1.9) * Math.min(9, 3 + 5 * (r.ki - 1)) * Math.exp(-(d - r.onset) / 13); s += `${d > -120 ? 'L' : 'M'}${TX(d).toFixed(1)} ${TY(p).toFixed(1)}`; } return s; };
  const main = path(r.P), k = r.onset !== null, sx = TX(-bench.spark);
  el.innerHTML = `<path d="${main}L${W} ${base}L0 ${base}Z" fill="${k ? 'var(--hot)' : '#6fa6c4'}" opacity=".26"/>
   <path d="${path(sw.motored.P)}" fill="none" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 4"/>
   <path d="${main}" fill="none" stroke="${k ? 'var(--hot)' : 'var(--ink)'}" stroke-width="2.6" stroke-linejoin="round"/>
   <path d="M0 ${base}H${W}M${TX(0)} ${base}V${base + 6}" stroke="var(--mute)" stroke-width="1.5"/>
   <path d="M${sx} ${base}V${TY(r.P[180 - Math.round(bench.spark)]) - 30}" stroke="var(--ink)" stroke-width="2"/>
   <g fill="var(--mute)" font-size="13.5"><text x="${sx - 7}" y="${TY(r.P[180 - Math.round(bench.spark)]) - 22}" text-anchor="end" fill="var(--ink)" font-weight="600">${lang === 'pt' ? 'Ignição' : 'Spark'}</text>
   <text x="0" y="${H - 4}">−120°</text><text x="${TX(0)}" y="${H - 4}" text-anchor="middle">${'TDC'}</text><text x="${W}" y="${H - 4}" text-anchor="end">+120°</text></g>
   <circle id="dot" r="5.5" fill="var(--ink)" stroke="var(--bg)" stroke-width="2"/>`;
  $('pmax').textContent = (lang === 'pt' ? 'pico ' : 'peak ') + num(Math.max(...r.P)) + ' bar';
}
function drawHook() {
  const el = $('hook'), W = el.clientWidth, H = el.clientHeight, sw = sweep(bench.bar), best = sw.best.imep;
  if (!W) return;
  el.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const pt = lang === 'pt', x = s => 11 + (45 - s) / 65 * (W - 22), y = i => 26 + (1 - i / best) / .37 * (H - 60), ax = H - 22, k = sw.knock;
  const cur = Math.min(ax - 6, y(bench.run.imep));
  el.innerHTML = `${k === null ? '' : `<path d="M0 22H${x(k)}V${ax}H0Z" fill="var(--hot)" opacity=".24"/><path d="M${x(k)} 22V${ax}" stroke="var(--hot)" stroke-width="2"/>`}
   <path d="M${x(sw.top)} 22H${x(sw.low)}V${ax}H${x(sw.top)}Z" fill="#6fa6c4" opacity=".42"/><path d="M${x(sw.late)} 22H${W}V${ax}H${x(sw.late)}Z" fill="var(--mute)" opacity=".22"/>
   <path d="M${x(0)} 22V${ax}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="3 4"/><text x="${x(0)}" y="15" text-anchor="middle" font-size="14" fill="var(--mute)">TDC</text>
   ${sw.best.s - bench.spark > 6 ? `<path d="M${x(sw.best.s)} ${ax - 24}H${x(bench.spark) - 4}m-8 -6l8 6l-8 6" fill="none" stroke="var(--ink)" stroke-width="2.4"/><text x="${(x(sw.best.s) + x(bench.spark)) / 2}" y="${ax - 32}" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)">${num(sw.best.s - bench.spark)}° ${pt ? 'de atraso' : 'retard'}</text>` : ''}
   <path d="${sw.pts.map((p, i) => (i ? 'L' : 'M') + x(p.s).toFixed(1) + ' ' + Math.min(ax, y(p.imep)).toFixed(1)).join('')}" fill="none" stroke="var(--ink)" stroke-width="2.4"/>
   <text x="${x(sw.best.s)}" y="15" text-anchor="middle" font-size="14" font-weight="600" fill="var(--ink)">MBT</text>
   <path d="M${x(bench.spark)} ${cur}V${ax}" stroke="var(--ink)" stroke-width="1.5"/><circle cx="${x(bench.spark)}" cy="${cur}" r="6.5" fill="${bench.run.onset !== null ? 'var(--hot)' : 'var(--ink)'}" stroke="var(--bg)" stroke-width="2"/>`;
}
function speak() {
  const { run: r, spark, auto } = bench, sw = sweep(bench.bar), pct = num(r.imep / sw.best.imep * 100, 1), k = r.onset !== null, el = $('say');
  el.className = k ? 'say k' : 'say';
  const near = Math.abs(spark - sw.best.s) <= 2;
  const ret = num(Math.max(0, sw.best.s - spark)); let a, b;
  if (k) { a = P('Knock: the spark is too early.', 'Knock: a ignição está cedo demais.'); b = auto ? P('The controller retards it at once.', 'O controle a atrasa imediatamente.') : P('Retard it by moving the slider to the right, or turn on knock control and watch the software do it.', 'Atrase movendo o controle para a direita, ou ligue o controle de knock e veja o software resolver.'); }
  else if (auto && spark < sw.low) {
    a = P(`Recovering torque: ${pct}% of what is available.`, `Recuperando torque: ${pct}% do possível.`); b = P('With no knock, the controller advances the spark in small steps.', 'Sem knock, o controle adianta a ignição em pequenos passos.');
  } else if (auto) {
    a = sw.knock === null || sw.knock > sw.best.s ? P(`At MBT: ${pct}% of available torque.`, `No MBT: ${pct}% do torque possível.`) : P(`Spark retarded ${ret}° to stop the knock, at ${pct}% of available torque.`, `Ignição atrasada em ${ret}° para evitar o knock, com ${pct}% do torque possível.`);
    b = sw.knock === null || sw.knock > sw.best.s ? P('This load is knock-free, so the controller leaves the spark at best torque.', 'Nesta carga não há knock, então o controle deixa a ignição no ponto de melhor torque.') : P('Every knock event retards the spark at once. Then it advances in small steps to find the limit again.', 'Cada evento de knock atrasa a ignição na hora. Depois ela avança em pequenos passos, à procura do limite.');
  } else if (spark <= sw.late) { el.className = 'say k'; a = P(`Too late: only ${pct}% of available torque.`, `Tarde demais: só ${pct}% do torque possível.`);
    b = P('Combustion turns unstable and the exhaust runs hot.', 'A combustão fica instável e o escape esquenta demais.') + (bench.bar > 1.2 ? P(' Under boost, the hot mixture also waits longer for the spark, which gives it more time to ignite on its own: pre-ignition.', ' Com pressão de turbo, a mistura quente também espera mais pela centelha e tem mais tempo para inflamar sozinha: a pré-ignição.') : ''); }
  else if (spark <= sw.top && spark >= sw.low) { a = near ? P(`You found MBT: ${pct}% of available torque.`, `Você achou o MBT: ${pct}% do torque possível.`) : P(`Best range: no knock, at ${pct}% of available torque.`, `Faixa ideal: sem knock, com ${pct}% do torque possível.`);
    b = near ? P('Now raise the load: the same timing starts to knock.', 'Aumente a carga: esse mesmo ponto passa a ter knock.') : P(`The spark is ${ret}° later than MBT${sw.knock === null ? '. Advance it to win the rest back.' : ', close to the earliest this load allows.'}`, `A ignição está ${ret}° depois do MBT${sw.knock === null ? '. Adiante para recuperar o restante.' : ', perto do limite que esta carga permite.'}`); }
  else { a = P(`No knock, at ${pct}% of available torque.`, `Sem knock, com ${pct}% do torque possível.`); b = spark < sw.best.s ? P('There is room to advance the spark and win torque back.', 'Há espaço para adiantar a ignição e recuperar torque.') : P('The spark is earlier than MBT. Retard it to win torque back.', 'A ignição está antes do MBT. Atrase para recuperar torque.'); }
  const html = `<b>${a}</b> ${b}`; if (bench.note !== html) el.innerHTML = bench.note = html;
}
function update() {
  bench.run = Engine.run(bench.spark, bench.bar);
  $('spark').value = -bench.spark; $('sparkv').textContent = bench.spark === 0 ? P('at TDC', 'no TDC') : num(Math.abs(bench.spark), 1) + (bench.spark > 0 ? P('° before TDC', '° antes do TDC') : P('° after TDC', '° depois do TDC'));
  $('spark').setAttribute('aria-valuetext', $('sparkv').textContent);
  $('auto').setAttribute('aria-pressed', bench.auto);
  document.querySelectorAll('#load button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.b === bench.bar));
  drawTrace(); drawHook(); speak(); drawEngine();
}
function controlStep() { // classic knock control: fast retard, slow recovery, capped at MBT
  const mbt = sweep(bench.bar).best.s, before = bench.spark;
  if (bench.run.ki >= 1) bench.spark = Math.max(-20, bench.spark - 3); else bench.spark += Math.max(-1, Math.min(.5, mbt - bench.spark));
  if (bench.spark !== before) update();
}
const PLAY = on => `<svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="${on ? 'M4 3h4v14H4zM12 3h4v14h-4z' : 'M5 3l12 7-12 7z'}" fill="currentColor"/></svg>`;
const playIcon = () => { $('play').innerHTML = PLAY(bench.playing); $('play').setAttribute('aria-label', (lang === 'pt' ? (bench.playing ? 'Pausar' : 'Reproduzir') + ' animação' : (bench.playing ? 'Pause' : 'Play') + ' animation')); };
$('spark').oninput = e => { bench.auto = false; bench.spark = -e.target.value || 0; update(); };
$('load').onclick = e => { const b = e.target.closest('button'); if (b) { bench.bar = +b.dataset.b; update(); } };
$('auto').onclick = () => { bench.auto = !bench.auto; update(); };
$('play').onclick = () => { bench.playing = !bench.playing; playIcon(); };
let last = 0, tick = 0, seen = true;
const eye = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); eye.observe($('demo'));
function frame(t) {
  const dt = Math.min(50, t - last); last = t;
  if (seen && active) labFrame(dt);
  else if (seen) {
    if (bench.playing) { bench.deg += dt * (Math.abs(bench.deg) < 70 ? .085 : .26); if (bench.deg > 360) bench.deg -= 720; drawEngine(); }
    if (bench.auto && (tick += dt) > 260) { tick = 0; controlStep(); }
  }
  requestAnimationFrame(frame);
}

/* ---------- applications ---------- */
const CARS = [
  { img: 'jeepgrandcherokee', alt: 'Jeep Grand Cherokee', h: 'Hurricane 4 EVO · I-4 2.0L Turbo', p: 'Turbocharged four with turbulent jet ignition (TJI), multiple-pulse port and direct injection (PDI) and, mainly for Europe, a particulate filter. Its high compression ratio makes knock and pre-ignition protection a central topic.' },
  { img: 'dodgecharger', alt: 'Dodge Charger', h: 'Hurricane 6 I-6 · 3.0L Bi-Turbo', p: 'Twin-turbo six with high-pressure direct injection, in standard and high-output versions.' },
  { img: 'RAM1500', alt: 'RAM 1500 pickup', h: 'Pentastar Upgrade V6 · 3.6L VVL + EGR', p: 'Naturally aspirated V6 with two-stage valve lift, integrated into a range-extended electric vehicle.' }
];
const drawCars = () => { $('cars').innerHTML = CARS.map(c => `<article class="car"><img src="img/${c.img}.jpg" alt="${c.alt}" width="800" height="533" loading="lazy"><h3>${c.h}</h3><p>${T(c.p)}</p></article>`).join(''); };

/* ---------- control domains on one schematic ---------- */
let dom = 'comb';
const LINK = { // signal paths between hardware and software, per domain
  comb: ['spark'], fuel: ['air', 'pfi', 'di', 'o2'], knock: ['knock', 'spark'], torque: ['torque', 'air', 'spark'], after: ['air', 'o2', 'twc', 'gpf', 'spark'], adapt: ['air', 'o2', 'pfi', 'di']
};
const NODES = [ // key, wire x, wire top, label, label x, label y, anchor, direction (up = command, down = sensor)
  ['air', 90, 196, 'Air', 24, 104, 'start', 'down'], ['pfi', 272, 196, 'Port injector', 262, 58, 'end', 'up'], ['di', 366, 196, 'Direct injector', 330, 24, 'middle', 'up'], ['spark', 470, 0, 'Spark plug', 480, 24, 'start', 'up'],
  ['knock', 560, 226, 'Knock sensor', 640, 214, 'start', 'down'], ['torque', 470, 318, 'Crankshaft sensor', 640, 300, 'start', 'down'], ['o2', 730, 172, 'O₂ sensor', 790, 72, 'middle', 'down'], ['twc', 870, 176, 'Catalyst', 920, 72, 'middle', 'down'], ['gpf', 1050, 176, 'Particulate filter', 1100, 72, 'middle', 'down']
];
const WIRE = { air: 'M90 146V382', pfi: 'M272 382V196L292 122', di: 'M356 382V134L396 106', spark: 'M580 382V46H470V62', knock: 'M556 206H602V382', torque: 'M514 312H624V382', o2: 'M790 136V382', twc: 'M920 170V382', gpf: 'M1100 170V382' };
function drawSchem() {
  const on = LINK[dom], hot = k => on.includes(k), ink = k => hot(k) ? 'var(--hot)' : 'var(--rule)';
  $('schem').innerHTML = `<defs><linearGradient id="pipe" x1="560" x2="1200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e27a46"/><stop offset=".3" stop-color="#b0608a"/><stop offset=".65" stop-color="#766fb8"/><stop offset="1" stop-color="#5f93b5"/></linearGradient></defs>
  <path d="M0 114H352L398 138V162H340L322 146H0Z" fill="#6fa6c4"/>
  <path d="M542 138 588 114H1200V146H604L590 162H542Z" fill="url(#pipe)"/>
  <path d="M398 78H542V138L470 112L398 138Z" fill="var(--metal2)"/><path d="M384 138H402V282H384ZM538 138H556V282H538Z" fill="var(--metal2)"/><path d="M402 138L470 112L538 138V190H402Z" fill="#e8a25c"/>
  <path d="M402 190H538V236H402Z" fill="var(--metal)"/><path d="M402 199H538M402 208H538" stroke="var(--deep)" stroke-width="3"/><path d="M470 218L500 296" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/><circle cx="470" cy="312" r="44" fill="var(--metal)"/><circle cx="470" cy="312" r="9" fill="var(--ink)"/><circle cx="500" cy="296" r="6" fill="var(--deep)"/>
  <g transform="translate(50 0)"><path d="M800 114L820 90H920L940 114V146L920 170H820L800 146Z" fill="${hot('twc') ? 'var(--hot)' : '#8f78b8'}"/><path d="M835 98V162M852 98V162M870 98V162M888 98V162M905 98V162" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
  <path d="M980 114L1000 90H1100L1120 114V146L1100 170H1000L980 146Z" fill="${hot('gpf') ? 'var(--hot)' : '#6f87b8'}"/><path d="M1000 104H1086M1014 118H1100M1000 132H1086M1014 146H1100" stroke="#fff" stroke-opacity=".5" stroke-width="3"/></g>
  <g fill="none" stroke-width="3">${Object.keys(WIRE).sort((a, b) => hot(a) - hot(b)).map(k => `<path d="${WIRE[k]}" stroke="${ink(k)}" ${hot(k) ? '' : 'stroke-dasharray="3 6"'}/>`).join('')}</g>
  <path d="M284 76L306 84L298 120L288 122Z" fill="${hot('pfi') ? 'var(--hot)' : 'var(--ink)'}"/><path d="M380 84L396 76L424 122L418 126Z" fill="${hot('di') ? 'var(--hot)' : 'var(--ink)'}"/><path d="M462 52H478V92H474V120H466V92H462Z" fill="${hot('spark') ? 'var(--hot)' : 'var(--ink)'}"/>
  <rect x="548" y="196" width="18" height="20" fill="${hot('knock') ? 'var(--hot)' : 'var(--ink)'}"/><rect x="783" y="94" width="14" height="42" fill="${hot('o2') ? 'var(--hot)' : 'var(--ink)'}"/>
  <rect x="0" y="382" width="1200" height="48" fill="var(--ink)"/><text x="600" y="413" text-anchor="middle" fill="var(--bg)" font-size="19" font-weight="640">${T('Control software')}</text>
  <g font-size="17" font-weight="560">${NODES.map(n => `<text x="${n[4]}" y="${n[5]}" text-anchor="${n[6]}" fill="${hot(n[0]) ? 'var(--ink)' : 'var(--mute)'}">${T(n[3])}</text>`).join('')}</g>`;
  const d = DOMAINS[dom], box = $('schemwrap');
  box.scrollLeft = { fuel: 120, after: 560 }[dom] ?? 250;
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === dom));
  $('domhead').innerHTML = `<div><h3>${T(d.t)}</h3><p>${T(d.x)}</p></div><div><p id="labtry">${LABS[dom] ? LABS[dom === 'adapt' ? adaptView : dom].try() : P('A spark that comes too early makes the engine knock, which can damage it. Retarding the spark, even past top dead center (TDC), stops the knock but costs torque. Find the best range by hand, then let the software do it.', 'Uma ignição cedo demais causa knock, que pode danificar o motor. Atrasar a ignição, até mesmo para depois do ponto morto superior (TDC), elimina o knock, mas custa torque. Encontre a faixa ideal à mão e depois deixe o software fazer isso.')}</p></div>`;
  $('dom').innerHTML = `<ol class="chain">${d.f.map(a => `<li><b>${T(a[0])}</b><span>${T(a[1])}</span></li>`).join('')}</ol><div class="pts">${d.b.map(a => `<div><b>${T(a[0])}</b><span>${T(a[1])}</span></div>`).join('')}</div>`;
  showLab(dom); if (!LABS[dom]) { drawTrace(); drawHook(); drawEngine(); }
}
const drawTabs = () => { $('tabs').innerHTML = Object.entries(DOMAINS).map(([k, d]) => `<button type="button" data-k="${k}">${T(d.t)}</button>`).join(''); };
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) { dom = b.dataset.k; drawSchem(); } };

/* ---------- V-cycle ---------- */
let stage = 2;
const VPOS = [[7, 10], [21, 47], [35, 88], [54, 88], [68, 62], [80.5, 36], [93, 10]];
const drawVee = () => { $('vee').innerHTML = STAGES.map((s, i) => `<button type="button" data-i="${i}" style="left:${VPOS[i][0]}%;top:${VPOS[i][1]}%">${T(s[1])}</button>`).join(''); drawStage(); };
function drawStage() {
  const s = STAGES[stage], t = STAGE_TOOLS[stage];
  document.querySelectorAll('#vee button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === stage));
  $('stage').innerHTML = `<div><h3>${T(s[2])}</h3><p>${T(s[3])}</p><p class="kw">${[...new Set([...s[4], ...t.methods])].map(T).join(', ')}</p></div><div class="logos">${t.tools.map(x => `<div><i><img src="${TOOL_LOGOS[x[0]]}" alt=""></i><p><b>${x[0]}</b><span>${T(x[1])}</span></p></div>`).join('')}</div>`;
}
$('vee').onclick = e => { const b = e.target.closest('button'); if (b) { stage = +b.dataset.i; drawStage(); } };

/* ---------- career: three steps of growing responsibility ---------- */
const ROLES = [
  { word: 'LEAD', logo: 'stellantis', co: 'Stellantis', date: 'SEP 2024 – PRESENT', h: 'Product Development Coordinator', p: 'Technical leader and Product Owner for Combustion & Aftertreatment controls, combining portfolio ownership with hands-on engineering involvement in control design, technical reviews and complex issue resolution.',
    li: ['Technical ownership and prioritization of the Combustion & Aftertreatment controls portfolio', 'Control-design reviews and technical approvals across requirements, implementation and validation', 'Technical direction for new control strategies and advanced feature development'], more: ['Product Owner responsibilities for backlog priorities, program demands and production-release content', 'Root-cause investigations with controls software, calibration, validation and AUTOSAR architecture teams and basic-software (BSW) suppliers', 'Hands-on contribution to control design, technical decisions and engineering problem solving'] },
  { word: 'OWN + CONNECT', logo: 'bosch', co: 'Bosch', note: '· WORKING ON STELLANTIS PROGRAMS', date: 'JAN 2023 – SEP 2024', h: 'Product Engineer', was: 'Hired as Engineering Assistant, promoted in 2024', p: 'Built my core technical foundation as a production controls engineer, taking responsibility for control functions across the full software-development cycle and later adding Scrum Master responsibilities without stepping away from engineering.',
    li: ['Technical owner of control-system software components, through to delivery', 'Physics-based model development in MATLAB/Simulink and embedded software integration', 'MIL, SIL and HIL verification plus initial calibration and test-bench support'], more: ['Interpretation and development support of functional and control requirements', 'AUTOSAR software architecture and interface definition', 'Root-cause investigation across software, calibration and requirements', 'Scrum Master responsibilities spanning sprint planning, execution alignment and blocker removal'] },
  { word: 'BUILD', logo: 'bosch', co: 'Bosch', date: 'SEP 2022 – JAN 2023', h: 'Young Talent Internship Program', p: 'Selected for a structured early-career engineering program focused on building a strong foundation in automotive propulsion, calibration, requirements and software development.',
    li: ['ICE, hybrid and electric propulsion-system fundamentals', 'MATLAB/Simulink Model-in-the-Loop simulation and controls validation', 'Python and C++ tools supporting calibration and data-analysis workflows'], more: ['Engine and transmission calibration principles across AT, MT and CVT applications', 'High-level functional requirements for new feature development', 'Calibration dataset management and development traceability with ETAS INCA'] }
];
const nice = s => { const m = T(s).replace(/^· /, '').toLowerCase().replace(/stellantis/g, 'Stellantis'); return m.replace(/(^|\s–\s)(\p{L})/gu, (a, b, c) => b + c.toUpperCase()); };
function drawCareer() {
  $('roles').innerHTML = [...ROLES].reverse().map(r => `<article><p class="word">${r.word}</p><div class="co"><img src="img/${r.logo}_nobackground.png" alt="${r.co}"></div><p class="d">${nice(r.date)}${r.note ? '<br>' + nice(r.note) : ''}</p><h3>${T(r.h)}</h3>${r.was ? `<p class="was">${T(r.was)}</p>` : ''}<p>${T(r.p)}</p><ul>${r.li.map(x => `<li>${T(x)}</li>`).join('')}</ul><details><summary>${T('All responsibilities')}</summary><ul>${r.more.map(x => `<li>${T(x)}</li>`).join('')}</ul></details></article>`).join('');
}

/* ---------- page chrome ---------- */
function render() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $('lang').textContent = lang === 'pt' ? 'EN' : 'PT'; $('lang').setAttribute('aria-label', lang === 'pt' ? 'Switch to English' : 'Mudar para português');
  document.title = 'Davi Araújo | ' + T('Automotive Controls Engineering Portfolio');
  document.querySelector('.face img').alt = P('Portrait of Davi Araújo', 'Retrato de Davi Araújo');
  fixed.forEach(([n, s]) => { if (n.isConnected) n.data = n.data.replace(/\S[^]*\S|\S/, () => T(s)); });
  document.querySelectorAll('a[href*="Davi_Araujo_"]').forEach(a => { a.href = lang === 'pt' ? 'Davi_Araujo_Curriculo.pdf' : 'Davi_Araujo_Resume.pdf'; });
  playIcon(); update(); drawCars(); drawTabs(); drawSchem(); drawVee(); drawCareer(); mode(); needle();
}
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
const mode = () => { document.documentElement.dataset.mode = isDark() ? 'dark' : 'light'; };
$('theme').onclick = () => { const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store.set('theme', t); mode(); };
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', mode);
$('lang').onclick = () => { lang = lang === 'pt' ? 'en' : 'pt'; store.set('lang', lang); render(); };

const links = [...document.querySelectorAll('nav a')], secs = links.map(a => document.querySelector(a.hash));
function needle() { // the pointer travels the ruler with the scroll position
  const y = scrollY + innerHeight * .35, stops = [[0, 0], ...secs.map((s, i) => [s.offsetTop, links[i].offsetLeft + 1])];
  let i = 0; while (i < stops.length - 1 && y >= stops[i + 1][0]) i++;
  const [y0, x0] = stops[i], end = stops[i + 1] || [document.documentElement.scrollHeight, links.at(-1).offsetLeft + links.at(-1).offsetWidth - 3];
  $('needle').style.transform = `translateX(${x0 + (end[1] - x0) * Math.min(1, (y - y0) / (end[0] - y0))}px)`;
  links.forEach((a, j) => { if (j === i - 1) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  const nav = $('nav'), act = links[i - 1]; if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = act ? act.offsetLeft - 40 : 0;
}
$('tryknock').onclick = () => { dom = 'knock'; drawSchem(); };
addEventListener('scroll', needle, { passive: true });
const fit = new ResizeObserver(() => { if (active) drawLab(); else { drawTrace(); drawHook(); drawEngine(); } needle(); });
render(); fit.observe($('demo')); requestAnimationFrame(frame);
