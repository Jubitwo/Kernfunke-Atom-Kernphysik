/* Kernfunke · Arbeitsmappe Radioaktivität (Kl. 10) mit Lösungssperre
   - Arbeitsblätter als einzelne PDFs je Station und als komplette Mappe
   - Lösungen werden erst nach FREIGABE_MINUTEN aktiver Lernzeit auf dieser Seite anklickbar.
     Gezählt wird nur, solange die Seite sichtbar ist; die Zeit bleibt auf diesem Gerät gespeichert.
   - Die Lösungs-PDF liegt nur verschlüsselt im Repository (arbeitsmappe/loesungen.kfx) und wird
     erst nach der Freigabe im Browser entschlüsselt. Hinweis: Das ist eine Hürde gegen schnelles
     Nachschauen, kein echter Schutz – wer den Quelltext liest, findet den Schlüssel. */
(function () {
  'use strict';
  const FREIGABE_MINUTEN = 10;
  const ARBEITSBLAETTER = [
  {
    "nr": 1,
    "titel": "Das Geiger-Müller-Zählrohr",
    "themen": "Ionisation, Elektronenlawine, Totzeit",
    "datei": "arbeitsmappe/AB01_Geiger-Mueller-Zaehlrohr.pdf",
    "seiten": 3,
    "station": 4,
    "loesungSeite": 1
  },
  {
    "nr": 2,
    "titel": "Vom Klick zur Dosisleistung",
    "themen": "Zählrate, Zufall, µSv/h",
    "datei": "arbeitsmappe/AB02_Dosisleistung.pdf",
    "seiten": 2,
    "station": 4,
    "loesungSeite": 1
  },
  {
    "nr": 3,
    "titel": "Strahlung von oben und unten",
    "themen": "kosmisch, terrestrisch, Radon",
    "datei": "arbeitsmappe/AB03_Natuerliche-Strahlung.pdf",
    "seiten": 3,
    "station": 3,
    "loesungSeite": 1
  },
  {
    "nr": 4,
    "titel": "Blick in den Atomkern",
    "themen": "Atombau, Isotope",
    "datei": "arbeitsmappe/AB04_Atomkern.pdf",
    "seiten": 2,
    "station": 2,
    "loesungSeite": 1
  },
  {
    "nr": 5,
    "titel": "Radioaktive Stoffe",
    "themen": "natürlich, künstlich, Zerfallsreihe",
    "datei": "arbeitsmappe/AB05_Radioaktive-Stoffe.pdf",
    "seiten": 2,
    "station": 4,
    "loesungSeite": 1
  },
  {
    "nr": 6,
    "titel": "Alpha, Beta, Gamma",
    "themen": "Strahlungsarten, Abschirmung",
    "datei": "arbeitsmappe/AB06_Alpha-Beta-Gamma.pdf",
    "seiten": 2,
    "station": 3,
    "loesungSeite": 2
  },
  {
    "nr": 7,
    "titel": "Halbwertszeit",
    "themen": "Zufall mit Regel",
    "datei": "arbeitsmappe/AB07_Halbwertszeit.pdf",
    "seiten": 2,
    "station": 4,
    "loesungSeite": 2
  },
  {
    "nr": 8,
    "titel": "Kernspaltung und Kettenreaktion",
    "themen": "Hahn, Meitner, Energie",
    "datei": "arbeitsmappe/AB08_Kernspaltung.pdf",
    "seiten": 2,
    "station": 5,
    "loesungSeite": 2
  },
  {
    "nr": 9,
    "titel": "Das Kernkraftwerk",
    "themen": "Aufbau, Sicherheit, Ausstieg",
    "datei": "arbeitsmappe/AB09_Kernkraftwerk.pdf",
    "seiten": 2,
    "station": 6,
    "loesungSeite": 2
  },
  {
    "nr": 10,
    "titel": "Die Atombombe",
    "themen": "Hiroshima, Nagasaki, Verantwortung",
    "datei": "arbeitsmappe/AB10_Atombombe.pdf",
    "seiten": 2,
    "station": 7,
    "loesungSeite": 2
  },
  {
    "nr": 11,
    "titel": "Strahlung und Körper",
    "themen": "Dosis, Strahlenschutz",
    "datei": "arbeitsmappe/AB11_Strahlung-und-Koerper.pdf",
    "seiten": 2,
    "station": 3,
    "loesungSeite": 2
  },
  {
    "nr": 12,
    "titel": "Radioaktivität nutzen",
    "themen": "Medizin, Altersbestimmung",
    "datei": "arbeitsmappe/AB12_Radioaktivitaet-nutzen.pdf",
    "seiten": 1,
    "station": 9,
    "loesungSeite": 3
  },
  {
    "nr": 13,
    "titel": "Meine Antwort auf die Leitfrage",
    "themen": "Urteil, Rückblick",
    "datei": "arbeitsmappe/AB13_Leitfrage.pdf",
    "seiten": 1,
    "station": 9,
    "loesungSeite": 3
  }
];
  const MAPPE = 'arbeitsmappe/Arbeitsmappe_Radioaktivitaet_Kl10_komplett.pdf';
  const LOESUNG = 'arbeitsmappe/loesungen.kfx';
  if (typeof module !== 'undefined' && module.exports) module.exports = { ARBEITSBLAETTER, FREIGABE_MINUTEN, MAPPE, LOESUNG };
  if (typeof document === 'undefined') return;

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const zeitKey = 'kernfunke-lernzeit-v1';
  const ziel = FREIGABE_MINUTEN * 60;
  let sekunden = (() => {
    try { return Number(localStorage.getItem(zeitKey)) || 0; } catch (error) { return 0; }
  })();
  let loesungsUrl = null;
  let entschluesseln = null;

  function speichern() {
    try { localStorage.setItem(zeitKey, String(Math.floor(sekunden))); } catch (error) { /* ohne Speichern */ }
  }
  const frei = () => sekunden >= ziel;
  function restText() {
    const rest = Math.max(0, ziel - Math.floor(sekunden));
    return `${Math.floor(rest / 60)}:${String(rest % 60).padStart(2, '0')}`;
  }

  /* ---------- Bausteine ---------- */
  function abLink(ab) {
    const link = document.createElement('a');
    link.className = 'ab-oeffnen';
    link.href = ab.datei;
    link.target = '_blank';
    link.rel = 'noopener';
    link.innerHTML = '<span class="ab-nr"></span><span class="ab-text"><strong></strong><small></small></span>';
    link.querySelector('.ab-nr').textContent = `AB ${ab.nr}`;
    link.querySelector('strong').textContent = ab.titel;
    link.querySelector('small').textContent = `${ab.themen} · ${ab.seiten} ${ab.seiten === 1 ? 'Seite' : 'Seiten'} · PDF`;
    return link;
  }
  function loesungKnopf(ab) {
    const link = document.createElement('a');
    link.className = 'loesung-knopf';
    link.dataset.loesungSeite = String(ab ? ab.loesungSeite : 1);
    link.dataset.loesungFuer = ab ? `AB ${ab.nr}` : 'alle Arbeitsblätter';
    link.target = '_blank';
    link.rel = 'noopener';
    link.addEventListener('click', event => {
      if (!frei() || !loesungsUrl) {
        event.preventDefault();
        if (frei() && entschluesseln) entschluesseln.then(() => { if (loesungsUrl) window.open(link.href, '_blank', 'noopener'); });
      }
    });
    return link;
  }

  // Kasten in jeder Station
  $$('[data-arbeitsblaetter]').forEach(host => {
    const station = Number(host.dataset.arbeitsblaetter.replace('station', ''));
    const liste = ARBEITSBLAETTER.filter(ab => ab.station === station);
    if (!liste.length) { host.remove(); return; }
    host.className = 'arbeitsblatt-kasten';
    const titel = document.createElement('p');
    titel.className = 'kf-label ab-label';
    titel.textContent = 'Arbeitsmappe · passend zu dieser Station';
    const hinweis = document.createElement('p');
    hinweis.className = 'hint';
    hinweis.textContent = 'Öffne das Arbeitsblatt, bearbeite es im Heft oder ausgedruckt und vergleiche erst danach mit der Lösung.';
    const ul = document.createElement('ul');
    ul.className = 'ab-liste';
    liste.forEach(ab => {
      const li = document.createElement('li');
      li.append(abLink(ab), loesungKnopf(ab));
      ul.append(li);
    });
    host.append(titel, hinweis, ul);
  });

  // Übersicht auf der Startseite
  const uebersicht = $('#arbeitsmappe-liste');
  if (uebersicht) {
    ARBEITSBLAETTER.forEach(ab => {
      const li = document.createElement('li');
      const station = document.createElement('a');
      station.className = 'ab-station';
      station.href = `#station${ab.station}`;
      station.textContent = `→ Station ${ab.station}`;
      li.append(abLink(ab), station, loesungKnopf(ab));
      uebersicht.append(li);
    });
  }
  const alleLoesungen = $('#loesungen-alle');
  if (alleLoesungen) alleLoesungen.replaceWith(Object.assign(loesungKnopf(null), { id: 'loesungen-alle' }));

  /* ---------- Entschlüsseln nach der Freigabe ---------- */
  function schluessel() {
    const teile = ['=wXUVV23NYVY9qEOh1LBhk', 'IWEz9v164P5r/zbFdEKH7q'].map(teil => teil.split('').reverse().join(''));
    const text = teile[1] + teile[0];
    return Uint8Array.from(atob(text), zeichen => zeichen.charCodeAt(0));
  }
  function bereiteLoesungVor() {
    if (entschluesseln) return entschluesseln;
    if (!window.crypto || !window.crypto.subtle) {
      entschluesseln = Promise.resolve();
      $$('.loesung-knopf').forEach(knopf => { knopf.title = 'Die Lösung lässt sich nur über https (z. B. GitHub Pages) öffnen.'; });
      return entschluesseln;
    }
    entschluesseln = fetch(LOESUNG)
      .then(antwort => { if (!antwort.ok) throw new Error(antwort.status); return antwort.arrayBuffer(); })
      .then(async puffer => {
        const daten = new Uint8Array(puffer);
        const key = await crypto.subtle.importKey('raw', schluessel(), 'AES-GCM', false, ['decrypt']);
        const pdf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: daten.slice(0, 12) }, key, daten.slice(12));
        loesungsUrl = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
        aktualisieren();
      })
      .catch(() => {
        entschluesseln = null;
        $$('.loesung-knopf').forEach(knopf => { knopf.title = 'Die Lösung konnte nicht geladen werden. Bitte später erneut versuchen.'; });
      });
    return entschluesseln;
  }

  /* ---------- Anzeige ---------- */
  function aktualisieren() {
    const offen = frei();
    $$('.loesung-knopf').forEach(knopf => {
      const fuer = knopf.dataset.loesungFuer;
      knopf.classList.toggle('gesperrt', !offen);
      knopf.setAttribute('aria-disabled', String(!offen || !loesungsUrl));
      if (!offen) {
        knopf.removeAttribute('href');
        knopf.textContent = `🔒 Lösung · frei in ${restText()}`;
        knopf.setAttribute('aria-label', `Lösung zu ${fuer} gesperrt, frei in ${restText()} Minuten Lernzeit`);
      } else if (!loesungsUrl) {
        knopf.removeAttribute('href');
        knopf.textContent = 'Lösung wird geladen …';
        knopf.removeAttribute('aria-label');
      } else {
        knopf.href = `${loesungsUrl}#page=${knopf.dataset.loesungSeite}`;
        knopf.textContent = fuer === 'alle Arbeitsblätter' ? '✓ Alle Lösungen öffnen' : `✓ Lösung ${fuer} (S. ${knopf.dataset.loesungSeite})`;
        knopf.removeAttribute('aria-label');
      }
    });
    const status = $('#lernzeit-status');
    if (status) {
      status.textContent = offen
        ? 'Die Lösungen sind freigeschaltet. Erst selbst probieren, dann vergleichen!'
        : `Lösungen werden nach ${FREIGABE_MINUTEN} Minuten Lernzeit auf dieser Seite freigeschaltet. Noch ${restText()} Minuten.`;
    }
    const balken = $('#lernzeit-balken');
    if (balken) balken.style.width = `${offen ? 100 : Math.min(100, sekunden / ziel * 100)}%`;
  }

  let zuletzt = Date.now();
  setInterval(() => {
    const jetzt = Date.now();
    const schritt = Math.min(5, (jetzt - zuletzt) / 1000);
    zuletzt = jetzt;
    if (frei() || document.visibilityState !== 'visible') return;
    sekunden += schritt;
    if (Math.floor(sekunden) % 5 === 0 || frei()) speichern();
    if (frei()) bereiteLoesungVor();
    aktualisieren();
  }, 1000);
  document.addEventListener('visibilitychange', () => { zuletzt = Date.now(); speichern(); });
  window.addEventListener('pagehide', speichern);
  if (frei()) bereiteLoesungVor();
  aktualisieren();
})();
