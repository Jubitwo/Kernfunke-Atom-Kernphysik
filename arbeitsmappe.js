/* Kernfunke · Arbeitsmappe Radioaktivität (Kl. 10) mit Lösungssperre
   - Arbeitsblätter als einzelne PDFs je Station und als komplette Mappe (AB 1–15)
   - Lösungen erst nach drei richtig beantworteten Fragen zur passenden Station.
     Die Freischaltung gilt, bis der Browser-Tab geschlossen wird (sessionStorage).
   - Die Lösungs-PDF liegt nur verschlüsselt im Repository (arbeitsmappe/loesungen.kfx) und
     wird erst nach der Freischaltung im Browser entschlüsselt. Hinweis: Das ist eine Hürde gegen
     schnelles Nachschauen, kein echter Schutz – wer den Quelltext liest, findet den Schlüssel. */
(function () {
  'use strict';
  const FRAGEN_ANZAHL = 3;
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
    },
    {
      "nr": 14,
      "titel": "Die Liquidatoren von Tschernobyl",
      "themen": "Einsatz, Strahlenschutz, Folgen, Quellenkritik",
      "datei": "arbeitsmappe/AB14_Liquidatoren-Tschernobyl.pdf",
      "seiten": 2,
      "station": 8,
      "loesungSeite": 4
    },
    {
      "nr": 15,
      "titel": "Originalaufnahmen als Quellen",
      "themen": "Fotos auswerten, Atombomben, Bildkritik",
      "datei": "arbeitsmappe/AB15_Originalaufnahmen.pdf",
      "seiten": 2,
      "station": 8,
      "loesungSeite": 4
    }
  ];
  const MAPPE = 'arbeitsmappe/Arbeitsmappe_Radioaktivitaet_Kl10_komplett.pdf';
  const LOESUNG = 'arbeitsmappe/loesungen.kfx';
  if (typeof module !== 'undefined' && module.exports) module.exports = { ARBEITSBLAETTER, FRAGEN_ANZAHL, MAPPE, LOESUNG };
  if (typeof document === 'undefined') return;

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const freiKey = 'kernfunke-loesungen-frei';
  let frei = (() => { try { return sessionStorage.getItem(freiKey) === '1'; } catch (error) { return false; } })();
  let loesungsUrl = null;
  let entschluesseln = null;
  let wartenderKnopf = null;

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
    link.querySelector('small').textContent = `${ab.themen} · ${ab.seiten} ${ab.seiten === 1 ? 'Seite' : 'Seiten'} · PDF${ab.nr >= 14 ? ' · neu' : ''}`;
    return link;
  }
  function loesungKnopf(ab) {
    const link = document.createElement('a');
    link.className = 'loesung-knopf';
    link.dataset.loesungSeite = String(ab ? ab.loesungSeite : 1);
    link.dataset.loesungFuer = ab ? `AB ${ab.nr}` : 'alle Arbeitsblätter';
    link.dataset.station = String(ab ? ab.station : 0);
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('role', 'button');
    link.addEventListener('click', event => {
      if (frei && loesungsUrl) return;
      event.preventDefault();
      if (frei) {
        bereiteLoesungVor().then(() => { if (loesungsUrl) window.open(link.href, '_blank', 'noopener'); });
        return;
      }
      wartenderKnopf = link;
      oeffneFragen(Number(link.dataset.station));
    });
    return link;
  }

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
    hinweis.textContent = 'Öffne das Arbeitsblatt, bearbeite es im Heft oder ausgedruckt und vergleiche erst danach mit der Lösung. Für die Lösung beantwortest du vorher drei Fragen.';
    const ul = document.createElement('ul');
    ul.className = 'ab-liste';
    liste.forEach(ab => {
      const li = document.createElement('li');
      li.append(abLink(ab), loesungKnopf(ab));
      ul.append(li);
    });
    host.append(titel, hinweis, ul);
  });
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

  /* ---------- Drei Fragen ---------- */
  const dialog = document.createElement('dialog');
  dialog.className = 'kf-dialog fragen-dialog';
  dialog.setAttribute('aria-labelledby', 'fragen-titel');
  dialog.innerHTML = '<div class="dialog-kopf"><h2 id="fragen-titel">Erst drei Fragen, dann die Lösung</h2><button type="button" class="secondary dialog-zu">Schließen ✕</button></div>'
    + '<form class="fragen-form" novalidate><p class="hint fragen-hinweis"></p><div class="fragen-liste"></div>'
    + '<p class="fragen-rueckmeldung" role="status" aria-live="polite"></p>'
    + '<div class="fragen-aktionen"><button type="submit" class="primary">Antworten prüfen</button><button type="button" class="secondary fragen-neu" hidden>Neue Fragen</button></div></form>';
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  const liste = dialog.querySelector('.fragen-liste');
  const rueck = dialog.querySelector('.fragen-rueckmeldung');
  const neu = dialog.querySelector('.fragen-neu');
  const pruefen = form.querySelector('[type="submit"]');
  const schliessen = () => { if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open'); };
  dialog.querySelector('.dialog-zu').addEventListener('click', schliessen);
  dialog.addEventListener('click', event => { if (event.target === dialog) schliessen(); });
  let aktuelleFragen = [];
  let aktuelleStation = 0;

  function pool(station) {
    const kf = window.Kernfunke || {};
    const fragen = kf.questions || [];
    const zuordnung = kf.questionStations || {};
    const passend = fragen.filter(frage => zuordnung[frage.group] === station);
    return passend.length >= FRAGEN_ANZAHL ? passend : fragen;
  }
  function mischen(feld) {
    const kopie = feld.slice();
    for (let i = kopie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
    }
    return kopie;
  }
  function stelleFragen() {
    const auswahl = mischen(pool(aktuelleStation));
    const bisher = new Set(aktuelleFragen.map(frage => frage.id));
    const frisch = auswahl.filter(frage => !bisher.has(frage.id));
    aktuelleFragen = (frisch.length >= FRAGEN_ANZAHL ? frisch : auswahl).slice(0, FRAGEN_ANZAHL);
    liste.innerHTML = '';
    aktuelleFragen.forEach((frage, nummer) => {
      const feld = document.createElement('fieldset');
      feld.className = 'fragen-feld';
      const legende = document.createElement('legend');
      legende.textContent = `${nummer + 1}. ${frage.prompt}`;
      feld.append(legende);
      mischen(frage.options.map((text, index) => ({ text, index }))).forEach(option => {
        const label = document.createElement('label');
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = `frage-${nummer}`;
        radio.value = String(option.index);
        label.append(radio, document.createTextNode(` ${option.text}`));
        feld.append(label);
      });
      const erklaerung = document.createElement('p');
      erklaerung.className = 'fragen-erklaerung';
      erklaerung.hidden = true;
      feld.append(erklaerung);
      liste.append(feld);
    });
    rueck.textContent = '';
    rueck.className = 'fragen-rueckmeldung';
    neu.hidden = true;
    pruefen.hidden = false;
  }
  function oeffneFragen(station) {
    aktuelleStation = station;
    aktuelleFragen = [];
    dialog.querySelector('.fragen-hinweis').textContent = station
      ? `Die Fragen stammen aus Station ${station}. Beantworte alle ${FRAGEN_ANZAHL} richtig, dann wird die Lösung freigeschaltet.`
      : `Beantworte alle ${FRAGEN_ANZAHL} Fragen richtig, dann werden die Lösungen freigeschaltet.`;
    stelleFragen();
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    let richtig = 0;
    let fehlt = false;
    aktuelleFragen.forEach((frage, nummer) => {
      const feld = liste.children[nummer];
      const gewaehlt = feld.querySelector('input:checked');
      const erklaerung = feld.querySelector('.fragen-erklaerung');
      feld.classList.remove('ok', 'bad');
      erklaerung.hidden = true;
      if (!gewaehlt) { fehlt = true; return; }
      const stimmt = Number(gewaehlt.value) === frage.answer;
      if (stimmt) richtig++;
      feld.classList.add(stimmt ? 'ok' : 'bad');
      if (!stimmt) { erklaerung.textContent = `Noch nicht. ${frage.explanation}`; erklaerung.hidden = false; }
    });
    if (fehlt) {
      rueck.textContent = `Bitte beantworte alle ${FRAGEN_ANZAHL} Fragen.`;
      rueck.className = 'fragen-rueckmeldung bad';
      return;
    }
    if (richtig === aktuelleFragen.length) {
      frei = true;
      try { sessionStorage.setItem(freiKey, '1'); } catch (error) { /* ohne Speichern */ }
      rueck.textContent = 'Alle richtig! Die Lösungen sind freigeschaltet.';
      rueck.className = 'fragen-rueckmeldung ok';
      pruefen.hidden = true;
      aktualisieren();
      bereiteLoesungVor().then(() => {
        setTimeout(schliessen, 1200);
        if (loesungsUrl && wartenderKnopf) window.open(wartenderKnopf.href, '_blank', 'noopener');
      });
    } else {
      rueck.textContent = `${richtig} von ${aktuelleFragen.length} richtig. Lies die Erklärungen und versuche es dann mit neuen Fragen.`;
      rueck.className = 'fragen-rueckmeldung bad';
      pruefen.hidden = true;
      neu.hidden = false;
      neu.focus();
    }
  });
  neu.addEventListener('click', stelleFragen);

  /* ---------- Entschlüsseln nach der Freischaltung ---------- */
  function schluessel() {
    const teile = ['=wA103VGfDetNIHSt70Shc', 'TSsDOGDGKwQjazWOUhqvkY'].map(teil => teil.split('').reverse().join(''));
    return Uint8Array.from(atob(teile[1] + teile[0]), zeichen => zeichen.charCodeAt(0));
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
    $$('.loesung-knopf').forEach(knopf => {
      const fuer = knopf.dataset.loesungFuer;
      knopf.classList.toggle('gesperrt', !frei);
      if (!frei) {
        knopf.removeAttribute('href');
        knopf.textContent = '🔒 Lösung · 3 Fragen';
        knopf.setAttribute('aria-label', `Lösung zu ${fuer}: erst drei Fragen beantworten`);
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
      status.textContent = frei
        ? 'Die Lösungen sind freigeschaltet, bis du den Tab schließt. Erst selbst probieren, dann vergleichen!'
        : `Die Lösungen sind gesperrt. Tippe auf einen Lösungs-Knopf und beantworte ${FRAGEN_ANZAHL} Fragen zur passenden Station richtig.`;
    }
  }
  if (frei) bereiteLoesungVor();
  aktualisieren();
})();
