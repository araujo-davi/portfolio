// Single-zone cylinder model: Wiebe heat release, simplified wall losses,
// Livengood-Wu knock integral with the Douaud-Eyzat ignition delay.
const Engine = (() => {
  const Vd = 500e-6, CR = 10.5, Vc = Vd / (CR - 1), R = 3.3, G = 1.32, RPM = 2000, ON = 100;
  const rad = d => d * Math.PI / 180;
  const vol = d => { const t = rad(d); return Vc + Vd / 2 * (1 + R - Math.cos(t) - Math.sqrt(R * R - Math.sin(t) ** 2)); };
  const burn = (d, soc, dur) => d <= soc ? 0 : 1 - Math.exp(-5 * ((d - soc) / dur) ** 3);
  function run(spark, bar, fired = true) {
    const p0 = bar * 1e5, T0 = 330, m = p0 * vol(-180) / (287 * T0);
    const Q = fired ? m * 2.45e6 : 0, soc = -spark + 5, dur = 56 - 6 * bar;
    const msPerDeg = 1000 / (6 * RPM);
    let p = p0, W = 0, ki = 0, ca50 = null, onset = null;
    const P = [p], X = [0], T = [T0];
    for (let d = -180; d < 180; d++) {
      const v = vol(d), v2 = vol(d + 1), t = p * v / (m * 287), x = burn(d + 1, soc, dur);
      const area = 0.012 + 0.09 * (v / Vd) * 0.4;
      const loss = 1.15 * (p / 1e5) ** 0.8 * t ** -0.4 * 320 * area * (t - 450) * msPerDeg / 1000 * 0.62;
      const dp = ((G - 1) * (Q * (x - X[X.length - 1]) - Math.max(0, loss)) - G * p * (v2 - v)) / v;
      W += (p + dp / 2) * (v2 - v);
      p += dp;
      const Tu = T0 * (p / p0) ** ((G - 1) / G), atm = p / 101325;
      if (fired && x < 0.93) ki += msPerDeg / (17.68 * (ON / 100) ** 3.402 * atm ** -1.7 * Math.exp(3800 / Tu));
      if (onset === null && ki >= 1) onset = d + 1;
      if (ca50 === null && x >= 0.5) ca50 = d + 1;
      P.push(p); X.push(x); T.push(p * v2 / (m * 287));
    }
    return { P: P.map(v => v / 1e5), X, T, imep: W / Vd / 1e5, ca50, ki, onset };
  }
  return { run, vol };
})();
