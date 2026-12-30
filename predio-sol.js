/* Posição do sol no Solar da Barra. Algoritmo da NOAA (Meeus, Astronomical Algorithms), com refração.
   Ângulos em graus; azimute a partir do norte verdadeiro, em sentido horário; minutos no horário de Brasília (UTC-3, sem horário de verão). */
const SOL = (() => {
  const LAT = -23.01262, LON = -43.30839, FUSO = -3, R = Math.PI / 180, sen = x => Math.sin(x * R), cos = x => Math.cos(x * R), tan = x => Math.tan(x * R);
  const juliano = (a, m, d) => { if (m <= 2) { a--; m += 12; } const s = Math.floor(a / 100); return Math.floor(365.25 * (a + 4716)) + Math.floor(30.6001 * (m + 1)) + d + 2 - s + Math.floor(s / 4) - 1524.5; };
  const refrata = h => { if (h > 85 || h < -4) return 0; const t = tan(h); return (h > 5 ? 58.1 / t - .07 / t ** 3 + .000086 / t ** 5 : h > -.575 ? 1735 + h * (-518.2 + h * (103.4 + h * (-12.79 + h * .711))) : -20.774 / t) / 3600; };
  function em(a, m, d, min) {
    const T = (juliano(a, m, d) + (min / 60 - FUSO) / 24 - 2451545) / 36525, L = (280.46646 + T * (36000.76983 + T * .0003032)) % 360, A = 357.52911 + T * (35999.05029 - .0001537 * T), e = .016708634 - T * (.000042037 + .0000001267 * T);
    const C = sen(A) * (1.914602 - T * (.004817 + .000014 * T)) + sen(2 * A) * (.019993 - .000101 * T) + sen(3 * A) * .000289, om = 125.04 - 1934.136 * T, lam = L + C - .00569 - .00478 * sen(om);
    const ob = 23 + (26 + (21.448 - T * (46.815 + T * (.00059 - T * .001813))) / 60) / 60 + .00256 * cos(om), dec = Math.asin(sen(ob) * sen(lam)) / R, y = tan(ob / 2) ** 2;
    const eq = 4 / R * (y * sen(2 * L) - 2 * e * sen(A) + 4 * e * y * sen(A) * cos(2 * L) - .5 * y * y * sen(4 * L) - 1.25 * e * e * sen(2 * A));
    const H = (((min + eq + 4 * LON - 60 * FUSO) / 4 - 180) % 360 + 540) % 360 - 180, h = Math.asin(sen(LAT) * sen(dec) + cos(LAT) * cos(dec) * cos(H)) / R;
    const az = (Math.atan2(sen(H), cos(H) * sen(LAT) - tan(dec) * cos(LAT)) / R + 180 + 360) % 360;
    const an = (A + C) * R, dist = 1.000001018 * (1 - e * e) / (1 + e * Math.cos(an)) * 149.5978707;
    return { dist, az, alt: h + refrata(h), geo: h, dec, eq, H, lam: ((lam % 360) + 360) % 360 };
  }
  /* nascer e pôr: borda de cima do sol no horizonte livre (-0,833°); meio-dia: maior altura */
  function dia(a, m, d) { const f = (x, y) => { for (let i = 0; i < 40; i++) { const z = (x + y) / 2; (em(a, m, d, z).geo + .833) * (em(a, m, d, x).geo + .833) <= 0 ? y = z : x = z; } return x; }; let meio = 720; for (let i = 0; i < 4; i++) meio -= 4 * em(a, m, d, meio).H; return { nasce: f(180, meio), meio, poe: f(meio, 1260), altMax: em(a, m, d, meio).alt }; }
  /* dias em que começam as estações, no horário de Brasília */
  const estacoes = a => [[3, 0], [6, 90], [9, 180], [12, 270]].map(([m, g]) => { for (let d = 18; d < 25; d++) if (((em(a, m, d, 1440).lam - g + 540) % 360) - 180 >= 0) return [m, d]; });
  /* altura do relevo por azimute, em graus */
  const relevo = az => (typeof RELEVO !== 'undefined' ? RELEVO : require('./predio-relevo.js')).perfil(az);
  /* parte do disco do sol acima do relevo, de 0 a 1 */
  const livre = p => Math.max(0, Math.min(1, (p.alt - relevo(p.az)) / .53 + .5));
  /* rumo no modelo: o eixo u aponta para 57,2°, medido na imagem de satélite */
  const EIXO = 57.2, rumo = p => { const d = p.az - EIXO; return [cos(p.alt) * cos(d), sen(p.alt), cos(p.alt) * sen(d)]; };
  return { em, dia, estacoes, relevo, livre, rumo, EIXO };
})();
if (typeof module !== 'undefined') module.exports = SOL;
