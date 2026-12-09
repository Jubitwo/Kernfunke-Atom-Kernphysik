/* Kernfunke · Vertiefungen: Strahlungsarten als Bild und in Zeitlupe, Dosis-Leiter, Dosis-Rechner */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  const $ = selector => document.querySelector(selector);
  const P = '#ee8f4a';
  const N = '#8fbf9b';
  const E = '#1d5bd8';

  // Kugel mit Glanzpunkt (ohne gemeinsame Verläufe, damit mehrere SVGs nebeneinander funktionieren)
  function kugel(x, y, r, farbe, rand) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${farbe}" stroke="${rand}" stroke-width="1"/>`
      + `<circle cx="${(x - r * 0.35).toFixed(1)}" cy="${(y - r * 0.35).toFixed(1)}" r="${(r * 0.35).toFixed(1)}" fill="#fff" opacity=".45"/>`;
  }
  function kern(cx, cy, anzahl, r, seed = 1) {
    const golden = Math.PI * (3 - Math.sqrt(5));
    let s = '';
    for (let i = anzahl - 1; i >= 0; i--) {
      const rad = r * 1.05 * Math.sqrt(i + 0.5);
      const x = cx + rad * Math.cos(i * golden + seed);
      const y = cy + rad * Math.sin(i * golden + seed);
      const proton = (i + seed) % 2 === 0;
      s += kugel(x.toFixed(1), y.toFixed(1), r, proton ? P : N, proton ? '#9a4612' : '#3f6c4d');
    }
    return s;
  }
  const t = (x, y, inhalt, gr = 13, farbe = '#1e2a38', anker = 'middle', gewicht = 400) =>
    `<text x="${x}" y="${y}" font-size="${gr}" text-anchor="${anker}" style="fill:${farbe}" font-weight="${gewicht}">${inhalt}</text>`;
  const pfeil = (x1, y1, x2, y2, farbe = '#1e2a38', strich = '') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${farbe}" stroke-width="2.4" ${strich ? `stroke-dasharray="${strich}"` : ''}/>`
    + `<polygon points="${x2},${y2} ${x2 - 9},${y2 - 5} ${x2 - 9},${y2 + 5}" fill="${farbe}" transform="rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI} ${x2} ${y2})"/>`;
  function welle(x1, y, x2, amp, lambda, farbe) {
    let d = `M${x1} ${y}`;
    for (let x = x1; x <= x2; x += 2) d += ` L${x} ${(y + amp * Math.sin((x - x1) / lambda * 2 * Math.PI)).toFixed(1)}`;
    return `<path d="${d}" fill="none" stroke="${farbe}" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  const svg = (inhalt, label, w, h, klasse = '') => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" class="${klasse}">${inhalt}</svg>`;

  /* ---------- Kleine Bilder in den drei Strahlungskarten ---------- */
  const kartenBilder = {
    alpha: svg(kern(60, 58, 34, 5.2, 0) + t(60, 112, 'schwerer Kern', 11, '#4a5a6e')
      + pfeil(100, 58, 150, 58, '#d06a43')
      + kugel(172, 51, 7, P, '#9a4612') + kugel(186, 51, 7, N, '#3f6c4d') + kugel(172, 65, 7, N, '#3f6c4d') + kugel(186, 65, 7, P, '#9a4612')
      + t(179, 92, 'Heliumkern', 11, '#a64a00', 'middle', 700) + t(179, 106, '2 p⁺ + 2 n', 11, '#4a5a6e'),
    'Alpha-Zerfall: Ein schwerer Kern gibt einen Heliumkern aus zwei Protonen und zwei Neutronen ab.', 220, 118),
    beta: svg(kern(50, 58, 20, 5.2, 1) + t(50, 108, 'Kern', 11, '#4a5a6e')
      + `<circle cx="50" cy="58" r="30" fill="none" stroke="#2c83bb" stroke-dasharray="3 3"/>`
      + kugel(104, 30, 7, N, '#3f6c4d') + t(117, 34, '→', 14) + kugel(132, 30, 7, P, '#9a4612') + t(118, 16, 'im Kern: n → p', 10.5, '#2c83bb', 'middle', 700)
      + pfeil(86, 64, 168, 50, E) + kugel(178, 48, 6, E, '#123c8c') + t(196, 52, 'e⁻', 12, E, 'start', 700)
      + pfeil(86, 74, 168, 94, '#8a96a6', '4 3') + `<circle cx="178" cy="96" r="4.5" fill="#fff" stroke="#8a96a6" stroke-width="1.6"/>` + t(190, 100, 'ν̄', 13, '#5d6b7c', 'start', 700),
    'Beta-minus-Zerfall: Im Kern wird ein Neutron zum Proton; ein Elektron und ein Antineutrino fliegen davon.', 220, 118),
    gamma: svg(`<circle cx="52" cy="58" r="40" fill="#fff3c4" opacity=".9"/>` + kern(52, 58, 30, 5.2, 2) + t(52, 112, 'angeregter Kern', 11, '#4a5a6e')
      + t(84, 26, '*', 26, '#c48a00', 'middle', 700)
      + welle(96, 58, 196, 9, 11, '#7d5bbe') + pfeil(190, 58, 206, 58, '#7d5bbe')
      + t(150, 34, 'γ-Photon', 11.5, '#5e3f9c', 'middle', 700) + t(150, 92, 'Energiepaket, keine Masse,', 10.5, '#4a5a6e') + t(150, 105, 'keine Ladung', 10.5, '#4a5a6e'),
    'Gamma-Strahlung: Ein angeregter Kern gibt überschüssige Energie als elektromagnetische Welle ab.', 220, 118)
  };
  document.querySelectorAll('.radiation-card').forEach(karte => {
    const art = ['alpha', 'beta', 'gamma'].find(name => karte.classList.contains(name));
    if (!art) return;
    const box = document.createElement('div');
    box.className = 'strahl-bild';
    box.innerHTML = kartenBilder[art];
    karte.querySelector('h3').after(box);
  });

  /* ---------- Zerfall in Zeitlupe ---------- */
  const szenen = {
    alpha: {
      titel: 'α-Zerfall: Uran-238 → Thorium-234 + Heliumkern',
      bilanz: 'Massenzahl: 238 = 234 + 4 · Kernladungszahl: 92 = 90 + 2',
      text: 'Der Kern schleudert einen fertigen „Klumpen“ aus 2 Protonen und 2 Neutronen heraus. Weil er 2 Protonen verliert, wird aus Uran (Z = 92) ein neues Element: Thorium (Z = 90). Das α-Teilchen ist schwer und zweifach geladen – es stößt ständig mit Atomen zusammen und ist nach wenigen Zentimetern Luft gestoppt.',
      bild: () => kern(170, 130, 56, 5.6, 0) + t(170, 222, 'U-238 → Th-234', 14, '#1e2a38', 'middle', 700)
        + `<g class="flug flug-alpha">` + kugel(232, 124, 8, P, '#9a4612') + kugel(248, 124, 8, N, '#3f6c4d') + kugel(232, 140, 8, N, '#3f6c4d') + kugel(248, 140, 8, P, '#9a4612')
        + t(240, 172, '⁴He²⁺', 14, '#a64a00', 'middle', 700) + `</g>`
        + `<g class="spur spur-alpha">` + [0, 1, 2, 3, 4, 5].map(k => { const x = 300 + k * 36; const y = k % 2 ? 150 : 112; return `<circle cx="${x}" cy="${y}" r="6" fill="#fde6dc" stroke="#d06a43"/><text x="${x}" y="${y + 4}" font-size="11" text-anchor="middle" style="fill:#a64a00">+</text><circle cx="${x + 12}" cy="${y + (k % 2 ? 10 : -10)}" r="4" fill="${E}"/>`; }).join('') + `</g>`
        + t(430, 214, 'unterwegs: viele Ionisationen, kurze Reichweite', 12, '#4a5a6e')
    },
    beta: {
      titel: 'β⁻-Zerfall: Kohlenstoff-14 → Stickstoff-14 + Elektron + Antineutrino',
      bilanz: 'Massenzahl: 14 = 14 + 0 · Kernladungszahl: 6 = 7 + (−1)',
      text: 'Im Kern verwandelt sich ein Neutron in ein Proton. Dabei entstehen zwei neue Teilchen, die den Kern sofort verlassen: ein Elektron (die β-Strahlung) und ein Antineutrino. Das Antineutrino ist fast masselos und ungeladen – es fliegt meist ungehindert durch die ganze Erde und wird praktisch nie nachgewiesen. Aus C-14 wird N-14: gleiche Massenzahl, ein Proton mehr.',
      bild: () => kern(150, 130, 14, 7, 1) + t(150, 222, 'C-14 → N-14', 14, '#1e2a38', 'middle', 700)
        + `<g class="umwandlung"><rect x="70" y="20" width="160" height="34" rx="17" fill="#eaf2fb" stroke="#2c83bb"/>` + kugel(100, 37, 9, N, '#3f6c4d') + t(122, 42, '→', 16) + kugel(144, 37, 9, P, '#9a4612') + t(186, 42, '+ e⁻ + ν̄', 13, '#1e2a38', 'middle', 700) + `</g>`
        + `<g class="flug flug-elektron">` + kugel(200, 112, 7, E, '#123c8c') + t(200, 96, 'e⁻', 13, E, 'middle', 700) + `</g>`
        + `<g class="flug flug-neutrino"><circle cx="200" cy="152" r="5.5" fill="#fff" stroke="#8a96a6" stroke-width="2"/>` + t(200, 178, 'ν̄ₑ', 14, '#5d6b7c', 'middle', 700) + `</g>`
        + t(450, 40, 'Elektron: β-Strahlung, einige Meter in Luft', 12, E)
        + t(470, 200, 'Antineutrino: durchdringt fast alles', 12, '#5d6b7c')
    },
    gamma: {
      titel: 'γ-Strahlung: angeregtes Barium-137m → Barium-137 + γ',
      bilanz: 'Massenzahl und Kernladungszahl bleiben gleich: 137 → 137 · Z: 56 → 56',
      text: 'Cäsium-137 zerfällt durch β⁻ meist in einen angeregten Bariumkern (Ba-137m). Der Kern hat zu viel Energie – wie eine gespannte Feder. Er gibt sie als γ-Photon ab: elektromagnetische Strahlung wie Licht, nur mit rund 662 000 Elektronenvolt (Licht: etwa 2 eV). Das Element bleibt gleich, nur die Energie des Kerns sinkt.',
      bild: () => `<circle class="glimmen" cx="160" cy="130" r="68" fill="#ffe27a"/>` + kern(160, 130, 52, 5.6, 2) + t(160, 222, 'Ba-137m → Ba-137', 14, '#1e2a38', 'middle', 700)
        + `<g class="flug flug-gamma">` + welle(236, 130, 336, 12, 12, '#7d5bbe') + `</g>`
        + t(430, 214, 'Lichtgeschwindigkeit, keine Ladung, große Reichweite', 12, '#5e3f9c')
    }
  };
  const spektrum = () => {
    const bereiche = [['Radio', '#d8dee6'], ['Mikrowelle', '#cfd8e3'], ['Infrarot', '#e7b9a5'], ['Licht', 'url(#kf-rainbow)'], ['UV', '#c9b6ea'], ['Röntgen', '#a98ad6'], ['Gamma', '#7d5bbe']];
    const w = 560 / bereiche.length;
    let s = '<defs><linearGradient id="kf-rainbow"><stop offset="0" stop-color="#e53935"/><stop offset=".25" stop-color="#fb8c00"/><stop offset=".5" stop-color="#fdd835"/><stop offset=".7" stop-color="#43a047"/><stop offset="1" stop-color="#5e35b1"/></linearGradient></defs>';
    bereiche.forEach(([name, farbe], i) => {
      s += `<rect x="${20 + i * w}" y="34" width="${w - 2}" height="34" rx="6" fill="${farbe}" ${name === 'Gamma' ? 'stroke="#1e2a38" stroke-width="2"' : ''}/>`;
      s += t(20 + i * w + w / 2, 56, name, 12, name === 'Gamma' || name === 'Röntgen' ? '#fff' : '#1e2a38', 'middle', 700);
    });
    let d = 'M20 104';
    for (let x = 20; x <= 580; x += 0.5) {
      const k = (x - 20) / 560;
      const lambda = Math.max(5, 46 * Math.pow(0.11, k));
      d += ` L${x.toFixed(1)} ${(104 + 10 * Math.sin((x - 20) / lambda * 2 * Math.PI)).toFixed(1)}`;
    }
    s += `<path d="${d}" fill="none" stroke="#1e2a38" stroke-width="1.6"/>`;
    s += pfeil(20, 18, 580, 18, '#c4322b') + t(300, 12, 'Energie eines Photons nimmt zu →', 12, '#c4322b', 'middle', 700);
    s += t(20, 136, 'lange Wellen', 11, '#4a5a6e', 'start') + t(580, 136, 'sehr kurze Wellen', 11, '#4a5a6e', 'end');
    return svg(s, 'Elektromagnetisches Spektrum von Radiowellen bis Gammastrahlung; nach rechts werden die Wellen kürzer und die Energie größer.', 600, 142, 'spektrum-svg');
  };
  const zeitlupe = $('#zerfall-zeitlupe');
  if (zeitlupe) {
    const buehne = zeitlupe.querySelector('.zl-buehne');
    const titel = zeitlupe.querySelector('.zl-titel');
    const bilanz = zeitlupe.querySelector('.zl-bilanz');
    const erklaer = zeitlupe.querySelector('.zl-text');
    const spek = zeitlupe.querySelector('.zl-spektrum');
    function zeige(art) {
      const s = szenen[art];
      buehne.innerHTML = svg(s.bild(), s.titel, 600, 236, `zl-svg zl-${art}`);
      titel.textContent = s.titel;
      bilanz.textContent = s.bilanz;
      erklaer.textContent = s.text;
      spek.hidden = art !== 'gamma';
      if (art === 'gamma' && !spek.innerHTML) spek.innerHTML = '<p class="kf-label">Wo liegt Gamma? Das elektromagnetische Spektrum</p>' + spektrum();
      zeitlupe.querySelectorAll('[data-zerfall]').forEach(k => k.setAttribute('aria-pressed', String(k.dataset.zerfall === art)));
    }
    zeitlupe.querySelectorAll('[data-zerfall]').forEach(k => k.addEventListener('click', () => zeige(k.dataset.zerfall)));
    zeitlupe.querySelector('.zl-nochmal').addEventListener('click', () => {
      const aktiv = zeitlupe.querySelector('[data-zerfall][aria-pressed="true"]');
      zeige(aktiv ? aktiv.dataset.zerfall : 'alpha');
    });
    zeige('alpha');
  }

  /* ---------- Dosis-Leiter (logarithmisch) ---------- */
  const leiter = $('#dosis-leiter');
  if (leiter) {
    const werte = [
      [0.1, 'eine Banane essen', 'ca. 0,1 µSv', '#16804c'],
      [10, 'Röntgenbild der Zähne', '0,01 mSv', '#16804c'],
      [100, 'Flug Frankfurt–New York und zurück', '0,1 mSv', '#16804c'],
      [1000, 'Grenzwert für die Bevölkerung pro Jahr (zusätzlich)', '1 mSv', '#c48a00'],
      [2000, 'CT des Kopfes', '2 mSv', '#c48a00'],
      [2100, 'natürliche Strahlung in Deutschland pro Jahr', '2,1 mSv', '#c48a00'],
      [4000, 'Durchschnitt in Deutschland pro Jahr (mit Medizin)', '≈ 4 mSv', '#c48a00'],
      [20000, 'Grenzwert für Beschäftigte pro Jahr', '20 mSv', '#e06d06'],
      [1000000, 'in kurzer Zeit: Strahlenkrankheit möglich', 'ab ≈ 1 Sv', '#c4322b']
    ];
    const x0 = 40;
    const x1 = 640;
    const lg = v => x0 + (Math.log10(v) + 1) / 7 * (x1 - x0);
    let s = `<line x1="${x0}" y1="40" x2="${x1}" y2="40" stroke="#1e2a38" stroke-width="2"/>`;
    [0.1, 1, 10, 100, 1000, 10000, 100000, 1000000].forEach(v => {
      const x = lg(v);
      const lab = v < 1000 ? `${String(v).replace('.', ',')} µSv` : v < 1000000 ? `${v / 1000} mSv` : '1 Sv';
      s += `<line x1="${x}" y1="34" x2="${x}" y2="46" stroke="#1e2a38"/>` + t(x, 26, lab, 11, '#4a5a6e');
    });
    werte.forEach(([v, name, wert, farbe], i) => {
      const x = lg(v);
      const y = 70 + i * 27;
      s += `<line x1="${x}" y1="40" x2="${x}" y2="${y - 6}" stroke="${farbe}" stroke-dasharray="2 3"/><circle cx="${x}" cy="40" r="4.5" fill="${farbe}"/>`;
      const rechts = x < 330;
      s += `<circle cx="${x}" cy="${y - 6}" r="3" fill="${farbe}"/>` + t(rechts ? x + 8 : x - 8, y - 2, `<tspan font-weight="700">${wert}</tspan> · ${name}`, 12.5, '#1e2a38', rechts ? 'start' : 'end');
    });
    s += t(340, 70 + werte.length * 27 + 6, 'Jeder Teilstrich ist 10-mal so viel wie der vorige (logarithmische Skala).', 11.5, '#6b7889');
    leiter.innerHTML = svg(s, 'Dosis-Leiter von 0,1 Mikrosievert bis 1 Sievert mit Beispielen.', 680, 70 + werte.length * 27 + 16);
  }

  /* ---------- Dosis-Rechner ---------- */
  const rechner = $('#dosis-rechner');
  if (rechner) {
    const ort = rechner.querySelector('#dr-ort');
    const std = rechner.querySelector('#dr-stunden');
    const aus = rechner.querySelector('#dr-ergebnis');
    const zahl = (v, st = 1) => v.toLocaleString('de-DE', { maximumFractionDigits: st });
    function rechne() {
      const rate = Number(ort.value);
      const h = Number(std.value);
      const dosis = rate * h;
      const anteil = dosis / 2100 * 100;
      aus.innerHTML = `Dosis = <span class="lo-du">${zahl(rate, 2)} µSv/h</span> · <span class="lo-du">${zahl(h, 0)} h</span> = <strong class="lo-folge">${zahl(dosis)} µSv</strong> = <strong class="lo-folge">${zahl(dosis / 1000, 3)} mSv</strong>. `
        + `Das sind ${zahl(anteil, anteil < 1 ? 2 : 1)} % der natürlichen Jahresdosis in Deutschland (2,1 mSv).`;
    }
    ort.addEventListener('change', rechne);
    std.addEventListener('input', rechne);
    rechne();
  }
})();
