// One small interactive model per control domain. All are simplified teaching models with textbook equations
// and invented numbers. The combustion lab lives in app.js; these are the others.
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)');
const P = (en, pt) => lang === 'pt' ? pt : en;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const HZ = 30, SPAN = 240; // samples per second, samples kept on a strip chart (8 s)
const size = el => { const W = el.clientWidth, H = el.clientHeight; el.setAttribute('viewBox', `0 0 ${W} ${H}`); return [W, H]; };
const poly = (a, x, y) => a.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join('');
const label = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-size="14" fill="var(--mute)" ${o}>${t}</text>`;
const push = (a, v) => { a.push(v); if (a.length > SPAN) a.shift(); };
// Strip chart of lambda against time, with the band where the catalyst works best.
function lambdaStrip(el, data, top = 1.3, low = .75) {
  const [W, H] = size(el), x = i => i / (SPAN - 1) * W, y = v => 8 + (top - clamp(v, low, top)) / (top - low) * (H - 16), off = SPAN - data.length, band = Math.max(6, y(.99) - y(1.01));
  el.innerHTML = `<rect x="0" width="${W}" y="${y(1) - band / 2}" height="${band}" fill="#6fa6c4" opacity=".45"/>
   ${label(4, 20, P('Lean, too much air', 'Pobre, ar demais'))}${label(4, H - 9, P('Rich, too much fuel', 'Rica, combustível demais'))}${label(W - 4, y(1) - band / 2 - 7, P('Catalyst window', 'Janela do catalisador'), 'text-anchor="end"')}
   <path d="${poly(data, i => x(i + off), y)}" fill="none" stroke="var(--ink)" stroke-width="2.6" stroke-linejoin="round"/><circle cx="${W - 5}" cy="${y(data.at(-1))}" r="5" fill="${Math.abs(data.at(-1) - 1) > .01 ? 'var(--hot)' : 'var(--ink)'}"/>`;
}

const LABS = {};

/* ---------- fuel: closed-loop lambda control ---------- */
LABS.fuel = {
  s: { err: -14, on: false },
  try: () => P('The injectors are not delivering what the software asked for. Change the size of the error, then switch on the oxygen sensor feedback.', 'Os injetores não entregam o que o software pediu. Mude o tamanho do erro e depois ligue a realimentação do sensor de oxigênio.'),
  ctl: () => [{ k: 'err', label: P('Injector error', 'Erro do injetor'), min: -20, max: 20, step: 1, fmt: v => (v > 0 ? '+' : '') + num(v) + '%' }, { k: 'on', label: P('Oxygen feedback', 'Realimentação de O₂') }],
  charts: () => [P('Air-fuel ratio (lambda) at the sensor', 'Relação ar-combustível (lambda) no sensor'), P('Fuel correction', 'Correção de combustível')],
  reset() { this.lam = []; this.cor = []; this.pipe = Array(9).fill(1 / .86); this.meas = 1 / .86; this.i = 0; this.t = 0; this.dots = [...Array(34)].map((_, i) => ({ x: i / 34, y: (i * 7 % 11) / 11, r: (i * 13 % 17) / 17 })); },
  step() {
    const dt = 1 / HZ, s = this.s; this.t += dt;
    const e = this.meas - 1; // lean is positive, so it asks for more fuel
    if (s.on) this.i = clamp(this.i + e * 1.15 * dt, -.3, .3); else this.i *= .97;
    const c = 1 + this.i + (s.on ? .22 * e : 0);
    this.pipe.push(1 / ((1 + s.err / 100) * c) + .004 * Math.sin(this.t * 7)); const arrived = this.pipe.shift();
    this.meas += (arrived - this.meas) * dt / .13;
    push(this.lam, this.meas); push(this.cor, (c - 1) * 100);
    for (const d of this.dots) { d.x += dt * .42; if (d.x > 1) { d.x -= 1; d.y = Math.random(); d.r = Math.random(); } }
  },
  draw(pic, c) {
    lambdaStrip(c[0], this.lam);
    const [W, H] = size(c[1]), y = v => H / 2 - v / 28 * (H / 2 - 6), off = SPAN - this.cor.length;
    c[1].innerHTML = `<path d="M0 ${H / 2}H${W}" stroke="var(--rule)" stroke-width="1.5"/><path d="${poly(this.cor, i => (i + off) / (SPAN - 1) * W, y)}" fill="none" stroke="var(--hot)" stroke-width="2.6"/>`;
    const l = this.meas, ex = clamp((l - 1) * 4, -1, 1), clean = Math.abs(l - 1) < .01, X = d => 62 + d.x * 218;
    const dots = this.dots.map(d => { const lean = d.r < Math.max(.12, ex), rich = d.r < Math.max(.12, -ex), past = X(d) > 214; if (!(lean || rich) || (past && clean)) return ''; return `<circle cx="${X(d)}" cy="${112 + d.y * 36}" r="4.5" fill="${ex > 0 || (ex > -.1 && d.y > .5) ? '#bfe3f7' : '#ffb27a'}"/>`; }).join('');
    pic.innerHTML = `<rect x="0" y="76" width="62" height="108" fill="var(--metal2)"/><path d="M16 96H46M16 112H46M16 128H46M16 144H46M16 160H46" stroke="var(--metal)" stroke-width="5"/>
     <path d="M62 104H280V156H62Z" fill="#b0608a"/><path d="M172 104L186 84H242L256 104V156L242 176H186L172 156Z" fill="#8f78b8"/><path d="M192 92V168M206 92V168M220 92V168M234 92V168" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>${dots}
     <rect x="112" y="66" width="14" height="56" fill="${this.s.on ? 'var(--hot)' : 'var(--ink)'}"/>${this.s.on ? '<path d="M119 66V44H30V76" fill="none" stroke="var(--hot)" stroke-width="3"/>' : ''}
     ${label(134, 62, P('O₂ sensor', 'Sensor de O₂'))}${label(214, 198, P('Catalyst', 'Catalisador'), 'text-anchor="middle"')}${label(0, 202, 'Motor'.replace('Motor', P('Engine', 'Motor')))}
     <path d="M10 262H270" stroke="var(--rule)" stroke-width="10"/><path d="M132 262H148" stroke="#6fa6c4" stroke-width="10"/><path d="M${140 + clamp((l - 1) / .28, -1, 1) * 126} 254l-9 -16h18z" fill="${clean ? 'var(--ink)' : 'var(--hot)'}"/>${label(10, 290, P('Rich', 'Rica'))}${label(270, 290, P('Lean', 'Pobre'), 'text-anchor="end"')}${label(140, 290, 'λ = 1', 'text-anchor="middle"')}`;
    return ['λ ' + num(l, 2), (this.cor.at(-1) > 0 ? '+' : '') + num(this.cor.at(-1)) + '%'];
  },
  say() {
    const l = this.meas, off = Math.abs(l - 1) > .01;
    if (!off) return this.s.on ? [P('The mixture is on target.', 'A mistura está no alvo.'), P('The software keeps correcting the fuel so the catalyst can clean the exhaust. Try another injector error.', 'O software corrige o combustível continuamente para o catalisador limpar os gases. Tente outro erro do injetor.')] : [P('The mixture is on target, by luck.', 'A mistura está no alvo, por sorte.'), P('Without feedback, any error goes straight to the exhaust.', 'Sem realimentação, qualquer erro vai direto para o escapamento.')];
    return this.s.on ? [P('Correcting.', 'Corrigindo.'), P('The sensor reports oxygen in the exhaust, and the software adjusts the next injections.', 'O sensor informa o oxigênio nos gases, e o software ajusta as próximas injeções.'), 1]
      : [l > 1 ? P('The mixture is lean.', 'A mistura está pobre.') : P('The mixture is rich.', 'A mistura está rica.'), P('The catalyst only works well in the narrow blue band. Switch on the feedback.', 'O catalisador só funciona bem na faixa azul estreita. Ligue a realimentação.'), 1];
  }
};

/* ---------- knock: detection against learned background noise ---------- */
LABS.knock = {
  s: { oct: 93, rpm: 2500, on: false }, N: 56, MBT: 25,
  try: () => P('A sensor on the engine block listens to every combustion. Lower the fuel quality until knock appears, then switch on the protection.', 'Um sensor no bloco do motor escuta cada combustão. Reduza a qualidade do combustível até o knock aparecer e depois ligue a proteção.'),
  ctl: () => [{ k: 'oct', label: P('Fuel octane (RON)', 'Octanagem (RON)'), min: 91, max: 102, step: 1, fmt: v => num(v) }, { k: 'rpm', label: P('Engine speed', 'Rotação'), min: 1000, max: 6000, step: 250, fmt: v => num(v) + ' rpm' }, { k: 'on', label: P('Knock protection', 'Proteção contra knock') }],
  charts: () => [P('Vibration of each combustion and learned threshold', 'Vibração de cada combustão e limiar aprendido'), P('Spark advance, lower is later', 'Avanço de ignição, mais baixo é mais atrasado')],
  reset() { this.ev = []; this.spk = []; this.spark = this.MBT; this.noise = .2; this.c = 0; this.hit = 0; this.ph = 0; },
  step() {
    this.ph = (this.ph + 1 / 7) % 1; this.hit *= .86; if (this.c++ % 7) return;
    const s = this.s, bg = .1 + .28 * (s.rpm - 1000) / 5000, limit = 9 + (s.oct - 91) * 1.65, rnd = Math.random();
    const quiet = bg * (.75 + .5 * Math.random()), v = Math.min(.84, quiet + Math.max(0, .035 * (this.spark - limit + 14 * rnd - 9))), thr = this.noise * 1.9 + .04, k = v > thr;
    this.noise += (bg * (.75 + .5 * Math.random()) - this.noise) * .12; // learned in a window without combustion
    this.ev.push({ v, thr, k }); if (this.ev.length > this.N) this.ev.shift();
    if (s.on) this.spark = k ? Math.max(0, this.spark - 3) : Math.min(this.MBT, this.spark + .35); else this.spark = this.MBT;
    if (k) this.hit = 1;
    this.spk.push(this.spark); if (this.spk.length > this.N) this.spk.shift();
  },
  draw(pic, c) {
    let [W, H] = size(c[0]); const off = this.N - this.ev.length, x = i => (i + off + .5) / this.N * W, y = v => H - 4 - v / .85 * (H - 12);
    c[0].innerHTML = this.ev.map((e, i) => `<rect x="${x(i) - W / this.N * .33}" width="${W / this.N * .66}" y="${y(e.v)}" height="${H - 4 - y(e.v)}" fill="${e.k ? 'var(--hot)' : 'var(--metal2)'}"/>`).join('') + `<path d="${poly(this.ev.map(e => e.thr), x, y)}" fill="none" stroke="var(--ink)" stroke-width="2.4"/>`;
    [W, H] = size(c[1]); const y2 = v => H - 6 - v / 28 * (H - 14);
    c[1].innerHTML = `<path d="M0 ${y2(this.MBT)}H${W}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 4"/>${label(4, y2(this.MBT) + 18, 'MBT')}<path d="${poly(this.spk, x, y2)}" fill="none" stroke="var(--hot)" stroke-width="2.6" stroke-linejoin="round"/>`;
    const h = this.hit, p = this.ph;
    pic.innerHTML = `<clipPath id="kc"><path d="M50 78L117 48L184 78V150H50Z"/></clipPath><rect x="22" y="40" width="190" height="220" fill="var(--metal2)"/><rect x="50" y="40" width="134" height="220" fill="var(--deep)"/><path d="M50 78L117 48L184 78V150H50Z" fill="#e8a25c"/><circle cx="117" cy="62" r="${14 + p * 50}" fill="#ffe0a0" opacity="${.9 - p * .5}" clip-path="url(#kc)"/>
     <path d="M50 150H184V200H50Z" fill="var(--metal)"/><path d="M50 160H184M50 170H184" stroke="var(--deep)" stroke-width="3"/><path d="M108 200H126V260H108Z" fill="var(--ink)"/><path d="M12 28H222V48L184 78L117 48L50 78L12 48Z" fill="var(--metal)"/><rect x="110" y="8" width="14" height="50" fill="var(--ink)"/>
     <circle cx="60" cy="128" r="${8 + 10 * h}" fill="var(--hot)" opacity="${h}"/><circle cx="174" cy="128" r="${8 + 10 * h}" fill="var(--hot)" opacity="${h}"/>
     <rect x="212" y="112" width="26" height="32" fill="${h > .3 ? 'var(--hot)' : 'var(--ink)'}"/><g fill="none" stroke="var(--hot)" stroke-width="3.5" opacity="${h}"><path d="M246 112q12 16 0 32M256 104q18 24 0 48M266 96q24 32 0 64"/></g>${label(280, 92, 'Sensor', 'text-anchor="end"')}`;
    return [this.ev.filter(e => e.k).length + ' knock', num(this.spark, 1) + '°'];
  },
  say() {
    const n = this.ev.filter(e => e.k).length;
    if (!this.s.on && n > 3) return [P('Knock on many cycles.', 'Knock em muitos ciclos.'), P('The spark stays fixed at best torque, whatever the fuel. Switch on the protection.', 'A ignição fica fixa no melhor torque, seja qual for o combustível. Ligue a proteção.'), 1];
    if (!this.s.on) return [P('No protection needed right now.', 'Nenhuma proteção necessária agora.'), P('This fuel resists knock. Lower the octane and watch the red bars.', 'Este combustível resiste ao knock. Reduza a octanagem e observe as barras vermelhas.')];
    return n ? [P('Protected.', 'Protegido.'), P('Each event above the learned threshold pulls the spark back at once. It then returns in small steps.', 'Cada evento acima do limiar aprendido atrasa a ignição na hora. Depois ela volta em pequenos passos.')] : [P('Running at best torque.', 'Operando no melhor torque.'), P('No knock, so the spark returns to MBT. Raise the speed: the threshold follows the louder engine.', 'Sem knock, a ignição volta ao MBT. Suba a rotação: o limiar acompanha o motor mais ruidoso.')];
  }
};

/* ---------- torque: indicated work, pumping and net output ---------- */
LABS.torque = {
  s: { air: 45, spark: 25 }, still: true,
  try: () => P('The engine has no torque sensor, so the software estimates it from the work done in the cylinder. Change the air and the spark, and watch the work change.', 'O motor não tem sensor de torque, então o software estima esse valor pelo trabalho no cilindro. Mude o ar e a ignição e veja o trabalho mudar.'),
  ctl: () => [{ k: 'air', label: P('Air in the cylinder', 'Ar no cilindro'), min: 25, max: 100, step: 1, fmt: v => num(v) + '%' }, { k: 'spark', label: P('Spark advance', 'Avanço de ignição'), min: 0, max: 45, step: 1, fmt: v => num(v) + '°' }],
  charts: () => [P('Pressure against cylinder volume', 'Pressão por volume do cilindro')], tall: true,
  reset() { this.th = 0; this.calc(); },
  calc() {
    const bar = .25 + (this.s.air - 25) / 75 * .8, r = Engine.run(this.s.spark, bar);
    this.pin = bar; this.pex = 1.06 + bar * .05; this.P = r.P; this.imep = r.imep; this.loop = []; this.pmep = 0;
    // From exhaust valve opening (150 deg after firing) to the end of the intake stroke: blowdown, exhaust, valve overlap, intake.
    for (let d = 150; d <= 540; d++) {
      const blow = Math.exp(-(((d - 150) / 22) ** 1.5)), flow = Math.abs(Math.sin(d * Math.PI / 180)), o = clamp((d - 345) / 45, 0, 1), mix = o * o * (3 - 2 * o);
      const out = this.pex * (1 + .07 * flow * (1 - blow)) + (this.P[Math.min(d, 180) + 180] - this.pex) * blow, into = this.pin * (1 - .07 * flow);
      this.loop.push(out + (into - out) * mix);
    }
    for (let i = 31; i < this.loop.length; i++) this.pmep += (this.loop[i] + this.loop[i - 1]) / 2 * (Engine.vol(150 + i) - Engine.vol(149 + i)); // work of the two gas exchange strokes
    this.pmep /= Engine.vol(180) - Engine.vol(0); this.nmep = this.imep + this.pmep;
    this.tq = this.nmep * 1e5 * 2e-3 / (4 * Math.PI); // four cylinders, 2.0 L
  },
  onset() { this.calc(); },
  step() { this.th = (this.th + 720 / (HZ * 4)) % 720; },
  draw(pic, c) {
    const [W, H] = size(c[0]), v0 = Engine.vol(0), v1 = Engine.vol(180), x = v => 44 + (v - v0) / (v1 - v0) * (W - 60), y = p => H - 34 - Math.log(clamp(p, .2, 90) / .2) / Math.log(450) * (H - 48), pt = (d, p) => x(Engine.vol(d)).toFixed(1) + ' ' + y(p).toFixed(1);
    const hi = this.P.slice(0, 331).map((p, i) => pt(i - 180, p)).concat(this.loop.slice(0, 31).map((p, i) => pt(150 + i, p))).join('L'), lo = this.loop.slice(30).map((p, i) => pt(180 + i, p)).join('L');
    const d = Math.round(this.th) - 180, dot = pt(d, d < 150 ? this.P[d + 180] : this.loop[d - 150]), [dx, dy] = dot.split(' ');
    c[0].innerHTML = `<path d="M${hi}Z" fill="#e8a25c" opacity=".38"/><path d="M${hi}" fill="none" stroke="var(--ink)" stroke-width="2.6"/><path d="M${lo}Z" fill="#6fa6c4" opacity=".55"/><path d="M${lo}" fill="none" stroke="#6fa6c4" stroke-width="2.6"/>
     <path d="M36 10V${H - 26}H${W}" fill="none" stroke="var(--mute)" stroke-width="1.5"/>${[1, 10, 50].map(p => label(30, y(p) + 5, p, 'text-anchor="end"')).join('')}${label(W - 4, H - 6, P('Volume', 'Volume'), 'text-anchor="end"')}${label(44, H - 6, P('Pressure in bar, log scale', 'Pressão em bar, escala log'))}
     ${label(x(Engine.vol(62)) + 6, y(this.P[242]) - 12, P('Combustion work', 'Trabalho da combustão'), 'style="fill:var(--ink);font-weight:600"')}${label(W - 14, y(this.pin * .93) + 18, P('Pumping: exhaust out, air in', 'Bombeamento: sai gás, entra ar'), 'text-anchor="end"')}<circle cx="${dx}" cy="${dy}" r="6" fill="var(--hot)" stroke="var(--bg)" stroke-width="2"/>`;
    const Y = v => v / 16 * 200, b = 250, bars = [[14, this.imep, 0, '#e8a25c', 'IMEP', P('Combustion', 'Combustão')], [106, -this.pmep, this.nmep, '#6fa6c4', 'PMEP', P('Pumping', 'Bombeamento')], [198, this.nmep, 0, 'var(--hot)', 'NMEP', P('Net', 'Líquido')]];
    pic.innerHTML = `<path d="M0 ${b}H280" stroke="var(--mute)" stroke-width="2"/>` + bars.map(([X, v, base, col, n, t]) => `<rect x="${X}" width="68" y="${b - Y(base) - Y(Math.max(v, 0))}" height="${Math.max(2, Y(Math.max(v, 0)))}" fill="${col}"/><text x="${X + 34}" y="${b - Y(base) - Y(Math.max(v, 0)) - 10}" text-anchor="middle" font-size="17" font-weight="640" fill="var(--ink)">${n === 'PMEP' ? '−' : ''}${num(Math.abs(v), 1)}</text>${label(X + 34, b + 20, n, 'text-anchor="middle" style="font-weight:600;fill:var(--ink)"')}${label(X + 34, b + 38, t, 'text-anchor="middle"')}`).join('');
    return [P('torque from net work ', 'torque pelo trabalho líquido ') + num(this.tq) + ' Nm'];
  },
  say() {
    const best = sweepTorque(this.pin), loss = 1 - this.imep / best.imep, pump = -this.pmep / this.imep;
    if (loss > .03) return [P(`Spark ${this.s.spark < best.s ? 'too late' : 'too early'}: ${num(loss * 100)}% of the combustion work is lost.`, `Ignição ${this.s.spark < best.s ? 'atrasada' : 'adiantada'} demais: ${num(loss * 100)}% do trabalho da combustão se perde.`), this.s.spark < best.s ? P('The estimate follows at once, so the software knows the real torque and can add air to compensate.', 'A estimativa acompanha na hora. Assim, o software sabe o torque real e pode admitir mais ar para compensar.') : P('The estimate follows at once, so the software knows the real torque.', 'A estimativa acompanha na hora. Assim, o software sabe o torque real.'), 1];
    if (pump > .1) return [P(`Pumping takes ${num(pump * 100)}% of the work.`, `O bombeamento consome ${num(pump * 100)}% do trabalho.`), P('With little air, the engine spends effort pulling it past the throttle. Add air and the blue area shrinks.', 'Com pouco ar, o motor gasta esforço para puxá-lo pela borboleta. Aumente o ar e a área azul diminui.')];
    return [P('Pumping takes very little of the combustion work.', 'O bombeamento consome muito pouco do trabalho da combustão.'), P('Now move the spark away from its best point.', 'Agora afaste a ignição do melhor ponto.')];
  }
};
const TQ = {}; // best spark for a load, cached
function sweepTorque(bar) { const k = bar.toFixed(2); if (!TQ[k]) { let b = { imep: 0 }; for (let s = 0; s <= 45; s += 3) { const r = Engine.run(s, bar); if (r.imep > b.imep) b = { s, imep: r.imep }; } TQ[k] = b; } return TQ[k]; }

/* ---------- aftertreatment: catalyst light-off after a cold start ---------- */
LABS.after = {
  s: { amb: 20, on: false }, T1: 60,
  try: () => P('A cold catalyst cleans almost nothing, so the first seconds after a start matter most. Pick the outside temperature, then switch on the heating strategy.', 'Um catalisador frio quase não limpa os gases, por isso os primeiros segundos após a partida são os mais importantes. Escolha a temperatura externa e ligue a estratégia de aquecimento.'),
  ctl: () => [{ k: 'amb', label: P('Outside temperature', 'Temperatura externa'), min: -20, max: 40, step: 5, fmt: v => num(v) + ' °C' }, { k: 'on', label: P('Catalyst heating', 'Aquecimento do catalisador') }, { k: 'go', button: P('Start again', 'Nova partida') }],
  charts: () => [P('Catalyst temperature in the first minute', 'Temperatura do catalisador no primeiro minuto'), P('Pollutants leaving the tailpipe', 'Poluentes que saem do escapamento')],
  reset() { this.t = 0; this.calc(); this.dots = [...Array(40)].map((_, i) => ({ x: i / 40, y: (i * 7 % 11) / 11, r: (i * 11 % 40) / 40 })); },
  sim(on) {
    const T = [this.s.amb], out = [1.3 - (on ? .1 : 0)], conv = [0]; let sum = 0;
    for (let i = 1; i <= this.T1 * 4; i++) { const dt = .25, a = T[i - 1], c = .97 / (1 + Math.exp(-(a - 290) / 20)), gas = on ? 690 : 440; T.push(a + dt * ((gas - a) / (on ? 21 : 33) + c * 7)); const raw = 1 + .3 * Math.exp(-i * dt / 12) - (on ? .1 : 0); out.push(raw * (1 - c)); conv.push(c); sum += raw * (1 - c) * dt; }
    return { T, out, conv, sum, lo: conv.findIndex(c => c >= .5) / 4 };
  },
  calc() { this.A = this.sim(this.s.on); this.B = this.sim(!this.s.on); }, onset(k) { this.calc(); if (k !== 'amb') this.t = 0; },
  step() { this.t = Math.min(this.T1, this.t + 7 / HZ); if (this.t >= this.T1) this.hold = (this.hold || 0) + 1; if (this.hold > HZ * 4) { this.hold = 0; this.t = 0; }
    for (const d of this.dots) { d.x += .5 / HZ; if (d.x > 1) { d.x -= 1; d.y = Math.random(); d.r = Math.random(); } } },
  draw(pic, c) {
    const t = still.matches && !playing ? this.T1 : this.t, k = Math.round(t * 4), A = this.A, B = this.B;
    let [W, H] = size(c[0]); const x = i => i / (this.T1 * 4) * W, y = v => H - 20 - (v + 20) / 830 * (H - 28), cx = x(k);
    c[0].innerHTML = `<path d="M0 ${y(290)}H${W}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 4"/>${label(4, y(290) - 7, 'Light-off')}<path d="${poly(B.T, x, y)}" fill="none" stroke="var(--rule)" stroke-width="2"/><path d="${poly(A.T, x, y)}" fill="none" stroke="var(--ink)" stroke-width="2" opacity=".35"/><path d="${poly(A.T.slice(0, k + 1), x, y)}" fill="none" stroke="var(--hot)" stroke-width="3"/><circle cx="${cx}" cy="${y(A.T[k])}" r="6" fill="var(--hot)"/>${label(0, H - 3, '0 s')}${label(W, H - 3, '60 s', 'text-anchor="end"')}${label(W - 4, y(B.T.at(-1)) + 28, this.s.on ? P('without heating', 'sem aquecimento') : P('with heating', 'com aquecimento'), 'text-anchor="end"')}`;
    [W, H] = size(c[1]); const yo = v => H - 4 - v / 1.4 * (H - 10);
    c[1].innerHTML = `<path d="${poly(B.out, x, yo)}" fill="none" stroke="var(--rule)" stroke-width="2"/><path d="${poly(A.out.slice(0, k + 1), x, yo)}L${cx} ${H - 4}L0 ${H - 4}Z" fill="var(--hot)" opacity=".3"/><path d="${poly(A.out.slice(0, k + 1), x, yo)}" fill="none" stroke="var(--hot)" stroke-width="2.6"/>`;
    const conv = A.conv[k], X = d => d.x * 280, col = heat(clamp(A.T[k] * 3.1 + 330, 320, 2300));
    pic.innerHTML = `<path d="M0 112H280V160H0Z" fill="var(--metal2)"/><path d="M66 112L88 70H192L214 112V160L192 202H88L66 160Z" fill="${col}"/><path d="M104 82V190M122 82V190M140 82V190M158 82V190M176 82V190" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>
     ${this.dots.map(d => X(d) > 90 + d.y * 90 && d.r < conv ? '' : `<circle cx="${X(d)}" cy="${118 + d.y * 36}" r="4.5" fill="var(--ink)"/>`).join('')}
     <text x="140" y="48" text-anchor="middle" font-size="26" font-weight="640" fill="var(--ink)">${num(A.T[k])} °C</text>${label(0, 100, P('Engine', 'Motor'))}${label(280, 100, P('Air', 'Ar'), 'text-anchor="end"')}
     <rect x="0" y="244" width="280" height="12" fill="var(--metal)"/><rect x="0" y="244" width="${280 * conv}" height="12" fill="#6fa6c4"/>${label(0, 278, P('Pollutants removed', 'Poluentes removidos'))}${label(280, 278, num(conv * 100) + '%', 'text-anchor="end" style="fill:var(--ink);font-weight:640"')}`;
    return [P('after start ', 'após a partida ') + num(t) + ' s', ''];
  },
  say() {
    const a = this.A, b = this.B;
    return this.s.on ? [P(`Light-off in ${num(a.lo)} s instead of ${num(b.lo)} s.`, `Light-off em ${num(a.lo)} s em vez de ${num(b.lo)} s.`), P(`A later spark sends more heat to the exhaust. In this model, it cuts first-minute pollutants by ${num((1 - a.sum / b.sum) * 100)}%.`, `Uma ignição mais atrasada manda mais calor para o escape. Neste modelo, isso corta ${num((1 - a.sum / b.sum) * 100)}% dos poluentes do primeiro minuto.`)]
      : [P(`The catalyst needs ${num(a.lo)} s to start working.`, `O catalisador precisa de ${num(a.lo)} s para começar a funcionar.`), P('Until then, most pollutants pass straight through. Switch on the heating strategy.', 'Até lá, a maior parte dos poluentes passa direto. Ligue a estratégia de aquecimento.'), 1];
  }
};

/* ---------- adaptation: wall film compensation that learns ---------- */
LABS.adapt = {
  s: { x: 35, on: false },
  try: () => P('When you accelerate, part of the fuel sticks to the intake wall and arrives late. Press the pedal, then let the software learn how much to add.', 'Ao acelerar, parte do combustível gruda na parede da admissão e chega atrasada. Pise no pedal e depois deixe o software aprender quanto precisa adicionar.'),
  ctl: () => [{ k: 'x', label: P('Fuel that sticks to the wall', 'Combustível que gruda na parede'), min: 10, max: 50, step: 5, fmt: v => num(v) + '%' }, { k: 'on', label: P('Learning', 'Aprendizado') }, { k: 'go', button: P('Press or release the pedal', 'Pisar ou soltar o pedal') }],
  charts: () => [P('Air-fuel ratio (lambda) in the cylinder', 'Relação ar-combustível (lambda) no cilindro'), P('Accelerator pedal', 'Pedal do acelerador')],
  reset() { this.a = .35; this.ped = 0; this.film = .35 * .35 * .5; this.g = 0; this.lam = []; this.pd = []; this.c = 0; this.m = 1; this.peak = 0; },
  onset(k) { if (k === 'on' && !this.s.on) this.g = 0; if (k === 'x') this.g *= .5; },
  press() { this.ped = 1 - this.ped; this.c = 0; },
  step() {
    const dt = 1 / HZ, tau = .5, X = this.s.x / 100; if (++this.c > HZ * 2) { if (this.s.on) this.g += (1 - this.g) * .45; this.press(); }
    this.a += ((this.ped ? 1 : .35) - this.a) * dt / .1;
    const inj = Math.max(0, (this.a - this.g * this.film / tau) / (1 - this.g * X)), cyl = (1 - X) * inj + this.film / tau;
    this.film += (X * inj - this.film / tau) * dt; this.inj = inj;
    this.m += (clamp(this.a / cyl, .6, 1.6) - this.m) * .5; push(this.lam, this.m); push(this.pd, this.ped); this.peak = Math.max(...this.lam.slice(-HZ * 2).map(v => Math.abs(v - 1)));
  },
  draw(pic, c) {
    lambdaStrip(c[0], this.lam, 1.4, .65);
    const [W, H] = size(c[1]), off = SPAN - this.pd.length, x = i => (i + off) / (SPAN - 1) * W;
    c[1].innerHTML = `<path d="${poly(this.pd, x, v => H - 6 - v * (H - 14))}" fill="none" stroke="var(--hot)" stroke-width="2.6"/>`;
    const f = clamp(this.film * 62, 1, 34), sp = clamp(this.inj, .1, 1.7), ang = this.ped ? 8 : 62;
    pic.innerHTML = `<path d="M0 90H170L232 150V206H190L150 176H0Z" fill="#6fa6c4"/><path d="M0 78H176L240 140V150L170 90H0Z M0 176H150L190 206V218L146 188H0Z" fill="var(--metal2)"/>
     <g transform="rotate(${ang} 44 133)"><rect x="4" y="129" width="80" height="8" fill="var(--ink)"/></g><circle cx="44" cy="133" r="7" fill="var(--ink)"/>
     <path d="M96 176H150L186 203Q${166 - f * .2} ${186 - f} 140 ${176 - f}Q116 ${176 - f} 96 176Z" fill="var(--hot)"/><path d="M118 40L138 34L150 84L136 88Z" fill="var(--ink)"/><path d="M143 90L${150 - 16 * sp} 166L${166 + 18 * sp} 176Z" fill="#ffb27a" opacity="${clamp(.25 + sp * .35, 0, .9)}"/>
     <path d="M226 60L236 58L250 190L240 192Z M196 216L262 186L266 194L200 224Z" fill="var(--ink)"/>${label(150, 28, P('Injector', 'Injetor'))}${label(0, 70, P('Throttle', 'Borboleta'))}${label(86, 214, P('Fuel film', 'Filme de combustível'), 'text-anchor="middle"')}
     <rect x="0" y="252" width="280" height="12" fill="var(--metal)"/><rect x="0" y="252" width="${280 * this.g}" height="12" fill="var(--hot)"/>${label(0, 286, P('Learned so far', 'Aprendido até agora'))}${label(280, 286, num(this.g * 100) + '%', 'text-anchor="end" style="fill:var(--ink);font-weight:640"')}`;
    return ['λ ' + num(this.m, 2), this.ped ? P('pressed', 'pressionado') : P('released', 'solto')];
  },
  say() {
    if (!this.s.on) return [P('The mixture is wrong at every pedal change.', 'A mistura erra a cada mudança no pedal.'), P('It goes lean when you accelerate and rich when you release. Switch on learning.', 'Fica pobre ao acelerar e rica ao soltar. Ligue o aprendizado.'), 1];
    return this.g < .85 ? [P('Learning.', 'Aprendendo.'), P('After each pedal change, the software compares the model with the measured result and corrects the next injection.', 'Após cada mudança no pedal, o software compara o modelo com o resultado medido e corrige a próxima injeção.')] : [P('Learned: the peaks are almost gone.', 'Aprendido: os picos quase sumiram.'), P('Change how much fuel sticks to the wall, and it has to learn again.', 'Mude quanto combustível gruda na parede, e ele precisa aprender de novo.')];
  }
};

/* ---------- adaptation: slow drift, learned with the sensors before and after the catalyst ---------- */
LABS.drift = {
  s: { err: -12, bias: -40, learn: false, down: false }, TARGET: .6,
  try: () => P('Parts age, and the fuel slowly drifts away from its target. Learn that error with the upstream sensor, then use the downstream sensor to correct the upstream one. Months of driving are compressed into seconds.', 'As peças envelhecem e o combustível se afasta aos poucos do alvo. Aprenda esse erro com o sensor upstream e use o downstream para corrigir o próprio upstream. Meses de uso foram comprimidos em segundos.'),
  ctl: () => [{ k: 'err', label: P('Fuel error from ageing', 'Erro de combustível por envelhecimento'), min: -18, max: 18, step: 1, fmt: v => (v > 0 ? '+' : '') + num(v) + '%' }, { k: 'bias', label: P('Upstream sensor shift from ageing', 'Desvio do sensor upstream por envelhecimento'), min: -60, max: 60, step: 5, fmt: v => (v > 0 ? '+' : '') + num(v) + ' mV' }, { k: 'learn', label: P('Long-term learning', 'Aprendizado de longo prazo') }, { k: 'down', label: P('Downstream correction', 'Correção pelo downstream') }],
  charts: () => [P('Fuel correction: fast and learned', 'Correção de combustível: rápida e aprendida'), P('Downstream sensor voltage', 'Tensão do sensor downstream')],
  reset() { this.i = 0; this.lt = 0; this.off = 0; this.lam = 1; this.st = 0; this.meas = 1; this.cat = 1; this.vd = .45; this.pipe = Array(9).fill(1); this.a = []; this.b = []; this.v = []; },
  onset(k) { if (k === 'learn' && !this.s.learn) { this.i += this.lt; this.lt = 0; } if (k === 'down' && !this.s.down) this.off = 0; },
  step() {
    const dt = 1 / HZ, s = this.s;
    this.lam = 1 / ((1 + s.err / 100) * (1 + this.st + this.lt)); this.pipe.push(this.lam); const l = this.pipe.shift();
    // Upstream sensor: 1 V per unit of lambda. Ageing shifts its voltage, the downstream loop adds an offset back.
    this.meas += (l + s.bias / 1000 + this.off - this.meas) * dt / .13;
    const e = this.meas - .992; // the mixture that gives the downstream target voltage
    this.i = clamp(this.i + e * 1.15 * dt, -.35, .35);
    if (s.learn) { const move = this.i * .35 * dt; this.lt += move; this.i -= move; }
    this.st = this.i + .22 * e;
    this.cat += (l - this.cat) * dt / 1.2; this.vd = .45 - .4 * Math.tanh((this.cat - 1) / .02); // switching sensor after the catalyst
    if (s.down) this.off = clamp(this.off + (this.TARGET - this.vd) * .03 * dt, -.1, .1);
    push(this.a, this.st * 100); push(this.b, this.lt * 100); push(this.v, this.vd);
  },
  draw(pic, c) {
    let [W, H] = size(c[0]); const x = i => (i + SPAN - this.a.length) / (SPAN - 1) * W, y = v => H / 2 - v / 34 * (H / 2 - 6), sg = (v, u, n = 0) => (Math.round(v * 10 ** n) > 0 ? '+' : '') + num(Math.abs(v) < .5 / 10 ** n ? 0 : v, n) + u;
    c[0].innerHTML = `<path d="M0 ${H / 2}H${W}" stroke="var(--rule)" stroke-width="1.5"/><path d="${poly(this.b, x, y)}" fill="none" stroke="#6fa6c4" stroke-width="3"/><path d="${poly(this.a, x, y)}" fill="none" stroke="var(--hot)" stroke-width="2.6"/>
     <path d="M4 14H22" stroke="var(--hot)" stroke-width="3"/>${label(28, 19, P('Fast', 'Rápida'))}<path d="M92 14H110" stroke="#6fa6c4" stroke-width="3"/>${label(116, 19, P('Learned', 'Aprendida'))}`;
    [W, H] = size(c[1]); const yv = v => H - 6 - v * (H - 12);
    c[1].innerHTML = `<path d="M0 ${yv(this.TARGET)}H${W}" stroke="#6fa6c4" stroke-width="2" stroke-dasharray="5 4"/>${label(4, yv(this.TARGET) - 6, P('Target', 'Alvo'))}<path d="${poly(this.v, x, yv)}" fill="none" stroke="var(--ink)" stroke-width="2.6"/>`;
    const up = 'var(--hot)', dn = this.s.down ? '#6fa6c4' : 'var(--ink)', bar = (Y, v, max, col, t, val) => `${label(0, Y - 8, t)}${label(280, Y - 8, val, 'text-anchor="end" style="fill:var(--ink);font-weight:640"')}<path d="M0 ${Y + 4}H280" stroke="var(--metal)" stroke-width="8"/><path d="M140 ${Y + 4}H${140 + clamp(v / max, -1, 1) * 140}" stroke="${col}" stroke-width="8"/><path d="M140 ${Y - 2}V${Y + 10}" stroke="var(--mute)" stroke-width="1.5"/>`;
    pic.innerHTML = `<rect x="0" y="72" width="46" height="76" fill="var(--metal2)"/><path d="M10 88H36M10 102H36M10 116H36M10 130H36" stroke="var(--metal)" stroke-width="5"/><path d="M46 90H280V130H46Z" fill="#b0608a"/><path d="M118 90L130 74H188L200 90V130L188 146H130L118 130Z" fill="#8f78b8"/><path d="M138 82V138M152 82V138M166 82V138M180 82V138" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>
     <rect x="76" y="58" width="12" height="46" fill="${up}"/><rect x="226" y="58" width="12" height="46" fill="${dn}"/><path d="M82 58V42H22V72" fill="none" stroke="${up}" stroke-width="3"/>${this.s.down ? '<path d="M232 58V24H82V38" fill="none" stroke="#6fa6c4" stroke-width="3" stroke-dasharray="6 4"/>' : ''}
     ${label(94, 62, 'Upstream')}${label(280, 50, 'Downstream', 'text-anchor="end"' + (this.s.down ? ' visibility="hidden"' : ''))}${this.s.down ? label(157, 17, P('voltage offset', 'offset de tensão'), 'text-anchor="middle"') + label(280, 166, 'Downstream', 'text-anchor="end"') : ''}${label(159, 166, P('Catalyst', 'Catalisador'), 'text-anchor="middle"')}
     ${bar(200, this.st, .3, 'var(--hot)', P('Fast correction', 'Correção rápida'), sg(this.st * 100, '%'))}${bar(240, this.lt, .3, '#6fa6c4', P('Learned correction', 'Correção aprendida'), sg(this.lt * 100, '%'))}${bar(280, this.off, .08, 'var(--ink)', P('Sensor voltage offset', 'Offset de tensão do sensor'), sg(this.off * 1000, ' mV'))}`;
    return ['', num(this.vd, 2) + ' V'];
  },
  say() {
    const s = this.s, off = Math.abs(this.vd - this.TARGET) > .08;
    if (!s.learn && Math.abs(this.st) > .02) return [P('The fast correction carries the whole error.', 'A correção rápida carrega o erro inteiro.'), P('It reacts in moments, but it starts from zero again at every key cycle and has less room for new errors. Switch on long-term learning.', 'Ela reage na hora, mas recomeça do zero a cada partida e sobra menos margem para novos erros. Ligue o aprendizado de longo prazo.'), 1];
    if (s.learn && Math.abs(this.st) > .012) return [P('Learning.', 'Aprendendo.'), P('An error that keeps repeating moves from the fast correction into memory.', 'O erro que se repete passa da correção rápida para a memória.')];
    if (off && !s.down) return [P('The aged upstream sensor misleads the software.', 'O sensor upstream envelhecido engana o software.'), P('The fuel looks right to it, but the downstream sensor is away from its target. Switch on the downstream correction.', 'Para ele o combustível parece certo, mas o sensor downstream está fora do alvo. Ligue a correção pelo downstream.'), 1];
    if (off) return [P('Correcting the sensor itself.', 'Corrigindo o próprio sensor.'), P('The downstream loop slowly adds a voltage offset to the upstream signal.', 'A malha downstream soma aos poucos um offset de tensão ao sinal do upstream.')];
    return [P('The downstream voltage is on target.', 'A tensão do downstream está no alvo.'), P('Age the parts or the sensor a little more and watch which correction reacts first.', 'Envelheça mais um pouco as peças ou o sensor e veja qual correção reage primeiro.')];
  }
};
LABS.adapt.tabs = LABS.drift.tabs = () => [['adapt', P('Transient', 'Transiente')], ['drift', P('Long-term adaptation', 'Adaptação de longo prazo')]];
let adaptView = 'adapt'; // which of the two adaptation labs is open

/* ---------- shared stage for the labs ---------- */
let playing = !still.matches, active = null, acc = 0;
const forward = (l, n = SPAN) => { for (let i = 0; i < n; i++) l.step(); };
function drawLab() {
  const l = active; if (!l || !$('l-pic')) return;
  const vals = l.draw($('l-pic'), [...document.querySelectorAll('#lab .strip')]);
  vals.forEach((v, i) => { $('l-v' + i).textContent = v; });
  const [a, b, bad] = l.say(), html = `<b>${a}</b> ${b}`, el = $('l-say'); if (el.dataset.h !== html) { el.innerHTML = html; el.dataset.h = html; el.className = 'say' + (bad ? ' k' : ''); }
}
function showLab(key) { // key without an entry here (combustion) shows the cylinder in app.js
  if (key === 'adapt') key = adaptView;
  const l = active = LABS[key] || null; $('labcomb').hidden = !!l; $('lab').hidden = !l; if (!l) { $('lab').innerHTML = ''; return; }
  if (!l.ready) { l.reset(); if (key !== 'after') forward(l, 420); l.ready = true; }
  $('lab').innerHTML = (l.tabs ? `<div class="seg views" role="group" aria-label="${P('Kind of adaptation', 'Tipo de adaptação')}">${l.tabs().map(([k, t]) => `<button type="button" data-view="${k}" aria-pressed="${LABS[k] === l}">${t}</button>`).join('')}</div>` : '') + `<div class="cyl"><svg id="l-pic" viewBox="0 0 280 300" aria-hidden="true"></svg></div><div class="plots">${l.charts().map((t, i) => `<div class="phead"><span>${t}</span><span id="l-v${i}"></span></div><svg class="strip${l.tall ? ' tall' : i ? ' low' : ''}" role="img" aria-label="${t}"></svg>`).join('')}
   <div class="knobs">${l.ctl().map(c => c.button ? `<button type="button" class="btn" data-k="${c.k}">${c.button}</button>` : c.fmt ? `<div class="knob"><div class="phead"><label for="l-${c.k}">${c.label}</label><output id="o-${c.k}">${c.fmt(l.s[c.k])}</output></div><input class="rng" type="range" id="l-${c.k}" data-k="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${l.s[c.k]}"></div>` : `<button type="button" class="sw" data-k="${c.k}" aria-pressed="${l.s[c.k]}"><i></i><span>${c.label}</span></button>`).join('')}</div></div>
   <div class="foot"><button id="l-play" class="play" type="button"></button><p id="l-say" class="say"></p></div>`;
  playMark(); drawLab();
}
const playMark = () => { const b = $('l-play'); if (b) { b.innerHTML = PLAY(playing); b.setAttribute('aria-label', playing ? P('Pause', 'Pausar') : P('Play', 'Reproduzir')); } };
function touched(k) { const l = active; l.onset?.(k); if (!playing && !l.still) { if (l === LABS.after) l.t = l.T1; else forward(l, l === LABS.drift ? 1200 : SPAN); } drawLab(); }
$('lab').addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; active.s[k] = +e.target.value; $('o-' + k).textContent = active.ctl().find(c => c.k === k).fmt(active.s[k]); touched(k); });
$('lab').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k;
  if (b.dataset.view) { adaptView = b.dataset.view; showLab('adapt'); $('labtry').textContent = active.try(); $('lab').querySelector(`[data-view=${adaptView}]`).focus(); return; }
  if (b.id === 'l-play') { playing = !playing; playMark(); drawLab(); } else if (k === 'go') { active.press?.(); if (active === LABS.after) { active.t = 0; active.hold = 0; } if (!playing) touched(k); } else if (k) { active.s[k] = !active.s[k]; b.setAttribute('aria-pressed', active.s[k]); touched(k); }
});
function labFrame(dt) { if (!active || !playing) return; acc = Math.min(acc + dt / 1000 * HZ, 4); if (acc < 1) return; while (acc >= 1) { active.step(); acc--; } drawLab(); }
