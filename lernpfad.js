/* Kernfunke · Lernpfad für das Selbststudium
   - Lernpfad mit Stand je Station, Fortschrittsbalken, „Weiter, wo du aufgehört hast“
   - „Ich kann …“-Selbstcheck am Ende jeder Station und Blättern zwischen Stationen
   - Handy: Leiste unten, mitlaufende Stationsreiter, Bilder groß anzeigen, +/−-Tasten
   - Begriffe A–Z zum Nachschlagen
   Alles wird nur im Browser dieses Geräts gespeichert (localStorage), nichts wird übertragen. */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  const $ = selector => document.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const key = 'kernfunke-lernpfad-v1';
  const state = (() => {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (error) { return {}; }
  })();
  state.ziele = state.ziele || {};
  state.texte = state.texte || {};
  const lastVisited = state.last;
  function save() {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch (error) { /* ohne Speichern weiterarbeiten */ }
  }

  const tabs = $$('[role="tab"]');
  const stations = tabs.map(tab => ({
    id: tab.dataset.tab,
    number: tabs.indexOf(tab) + 1,
    title: tab.querySelector('strong') ? tab.querySelector('strong').textContent.trim() : tab.textContent.trim()
  }));
  const kf = window.Kernfunke || { tasksByStation: {}, isSolved: () => false, solvedCount: () => 0, taskCount: 0, storeKey: '' };
  const currentId = () => {
    const selected = tabs.find(tab => tab.getAttribute('aria-selected') === 'true');
    return selected ? selected.dataset.tab : 'station1';
  };
  const stationIndex = id => Math.max(0, stations.findIndex(station => station.id === id));
  const goTo = id => {
    if (location.hash === `#${id}`) $(`#${id}`).scrollIntoView({ block: 'start', behavior: 'instant' });
    else location.hash = id;
  };

  /* ---------- Stand je Station ---------- */
  function goalsOf(id) {
    return $$(`[data-ziele="${id}"] li`).map(li => li.textContent.trim());
  }
  function stand(id) {
    const tasks = kf.tasksByStation[id] || [];
    const solved = tasks.filter(task => kf.isSolved(task)).length;
    const goals = goalsOf(id).length;
    const ticked = (state.ziele[id] || []).length;
    return { tasks: tasks.length, solved, goals, ticked, done: solved === tasks.length && ticked === goals && goals > 0 };
  }
  tabs.forEach(tab => {
    const mark = document.createElement('span');
    mark.className = 'tab-stand';
    mark.setAttribute('aria-hidden', 'true');
    tab.append(mark);
  });
  function updateStand() {
    stations.forEach(({ id }) => {
      const s = stand(id);
      const started = s.solved > 0 || s.ticked > 0;
      const label = s.tasks ? `${s.solved}/${s.tasks} Checks` : `${s.ticked}/${s.goals} Ziele`;
      $$(`[data-stand="${id}"]`).forEach(el => {
        el.textContent = s.done ? `✓ ${label}` : label;
        el.classList.toggle('fertig', s.done);
        el.classList.toggle('begonnen', started && !s.done);
      });
      const tab = tabs.find(t => t.dataset.tab === id);
      const mark = tab && tab.querySelector('.tab-stand');
      if (mark) {
        mark.textContent = s.done ? '✓' : '';
        mark.className = `tab-stand${s.done ? ' fertig' : started ? ' begonnen' : ''}`;
      }
      const summary = $(`[data-selbstcheck="${id}"] .check-stand`);
      if (summary) {
        summary.textContent = s.tasks
          ? `Selbstchecks dieser Station: ${s.solved} von ${s.tasks} richtig.${s.solved < s.tasks ? ' Offene Checks findest du weiter oben.' : ' Stark!'}`
          : 'In dieser Station gibt es keine automatischen Checks – vergleiche mit den Lösungen.';
        summary.classList.toggle('ok', s.tasks > 0 && s.solved === s.tasks);
      }
      const openButton = $(`[data-selbstcheck="${id}"] .check-offen`);
      if (openButton) openButton.hidden = !s.tasks || s.solved === s.tasks;
    });
    const bar = $('#fortschritt-balken');
    if (bar && kf.taskCount) bar.style.width = `${Math.round(kf.solvedCount() / kf.taskCount * 100)}%`;
  }

  /* ---------- „Ich kann …“ und Blättern am Ende jeder Station ---------- */
  $$('[data-selbstcheck]').forEach(host => {
    const id = host.dataset.selbstcheck;
    const heading = document.createElement('h3');
    heading.textContent = 'Ich kann …';
    const hint = document.createElement('p');
    hint.className = 'hint';
    hint.textContent = 'Hake ehrlich ab. Was noch fehlt, wiederholst du mit dem Lernziel oben und den Kästen „Ausprobieren“.';
    const list = document.createElement('ul');
    list.className = 'ich-kann';
    goalsOf(id).forEach((goal, index) => {
      const item = document.createElement('li');
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = (state.ziele[id] || []).includes(index);
      box.addEventListener('change', () => {
        const set = new Set(state.ziele[id] || []);
        if (box.checked) set.add(index); else set.delete(index);
        state.ziele[id] = [...set].sort();
        save();
        updateStand();
      });
      label.append(box, document.createTextNode(` ${goal.charAt(0).toLowerCase() === goal.charAt(0) ? '… ' : ''}${goal}`));
      item.append(label);
      list.append(item);
    });
    const summary = document.createElement('p');
    summary.className = 'check-stand feedback';
    summary.setAttribute('role', 'status');
    const openButton = document.createElement('button');
    openButton.type = 'button';
    openButton.className = 'secondary check-offen';
    openButton.textContent = 'Zum ersten offenen Check springen';
    openButton.addEventListener('click', () => {
      const tasks = kf.tasksByStation[id] || [];
      const open = tasks.find(task => !kf.isSolved(task));
      let target = open && $(`#${id} form[data-question="${open}"]`);
      if (!target && open === 'magnesium-task') target = $('#builder-check');
      if (!target && open === 'half-number') target = $('#half-answer');
      if (target) {
        target.scrollIntoView({ block: 'center' });
        const focusable = target.matches('input,button') ? target : target.querySelector('input');
        if (focusable) focusable.focus({ preventScroll: true });
      }
    });
    host.append(heading, hint, list, summary, openButton);
  });
  $$('[data-station-nav]').forEach(nav => {
    const index = Number(nav.dataset.stationNav) - 1;
    const previous = stations[index - 1];
    const next = stations[index + 1];
    if (previous) {
      const link = document.createElement('a');
      link.href = `#${previous.id}`;
      link.className = 'weiter-link zurueck';
      link.innerHTML = `<small>← Station ${previous.number}</small><span></span>`;
      link.querySelector('span').textContent = previous.title;
      nav.append(link);
    }
    if (next) {
      const link = document.createElement('a');
      link.href = `#${next.id}`;
      link.className = 'weiter-link vor';
      link.innerHTML = `<small>Station ${next.number} →</small><span></span>`;
      link.querySelector('span').textContent = next.title;
      nav.append(link);
    } else {
      const link = document.createElement('a');
      link.href = '#lerninhalt';
      link.className = 'weiter-link vor';
      link.innerHTML = '<small>Geschafft!</small><span>Zurück zum Lernpfad ↑</span>';
      nav.append(link);
    }
  });

  /* ---------- Station wechseln: Handy-Leiste, Reiter, zuletzt besucht ---------- */
  function onStationChange() {
    const id = currentId();
    const index = stationIndex(id);
    const label = $('#mobil-station');
    if (label) label.textContent = `Station ${index + 1}/${stations.length}`;
    const back = $('#mobil-zurueck');
    const forward = $('#mobil-weiter');
    if (back) back.disabled = index === 0;
    if (forward) forward.disabled = index === stations.length - 1;
    const tabBar = $('.tabs');
    const tab = tabs[index];
    if (tabBar && tab && tabBar.scrollWidth > tabBar.clientWidth) {
      tabBar.scrollTo({ left: tab.offsetLeft - (tabBar.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    }
    if (location.hash.startsWith('#station')) {
      state.last = id;
      save();
    }
  }
  window.addEventListener('hashchange', onStationChange);
  const back = $('#mobil-zurueck');
  const forward = $('#mobil-weiter');
  if (back) back.addEventListener('click', () => { const i = stationIndex(currentId()); if (i > 0) goTo(stations[i - 1].id); });
  if (forward) forward.addEventListener('click', () => { const i = stationIndex(currentId()); if (i < stations.length - 1) goTo(stations[i + 1].id); });

  const resume = $('#weiter-lernen');
  if (resume && lastVisited && lastVisited !== 'station1' && !location.hash.startsWith('#station')) {
    const station = stations[stationIndex(lastVisited)];
    const link = document.createElement('a');
    link.href = `#${station.id}`;
    link.className = 'button-link';
    link.textContent = `Weiter, wo du aufgehört hast: Station ${station.number} · ${station.title} →`;
    resume.append(link);
    resume.hidden = false;
  }

  const reset = $('#fortschritt-loeschen');
  if (reset) reset.addEventListener('click', () => {
    if (!window.confirm('Gelöste Checks, abgehakte Lernziele und eingetippte Antworten auf diesem Gerät löschen?')) return;
    try {
      localStorage.removeItem(key);
      if (kf.storeKey) localStorage.removeItem(kf.storeKey);
    } catch (error) { /* nichts gespeichert */ }
    location.hash = '';
    location.reload();
  });

  /* ---------- Eingetippte Antworten auf diesem Gerät behalten ---------- */
  const textFields = [$('#history-answer'), ...$$('[data-final-task] textarea')].filter(Boolean);
  textFields.forEach(field => {
    const fieldKey = field.id || `final-${field.closest('[data-final-task]').dataset.finalTask}`;
    if (state.texte[fieldKey]) {
      field.value = state.texte[fieldKey];
      field.dispatchEvent(new Event('input', { bubbles: true }));
    }
    let timer;
    field.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (field.value.trim()) state.texte[fieldKey] = field.value; else delete state.texte[fieldKey];
        save();
      }, 400);
    });
  });

  /* ---------- Dialoge: Begriffe A–Z und große Bilder ---------- */
  function openDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }
  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
  }
  $$('.kf-dialog').forEach(dialog => {
    dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(dialog); });
    $$('[data-dialog-zu]', dialog).forEach(button => button.addEventListener('click', () => closeDialog(dialog)));
  });
  const glossary = $('#glossar');
  const filter = $('#glossar-filter');
  $$('[data-glossar]').forEach(button => button.addEventListener('click', () => {
    openDialog(glossary);
    if (filter && window.matchMedia('(pointer: fine)').matches) filter.focus();
  }));
  if (filter) filter.addEventListener('input', () => {
    const query = filter.value.trim().toLowerCase();
    let visible = 0;
    $$('.glossar-eintrag', glossary).forEach(entry => {
      const match = !query || entry.textContent.toLowerCase().includes(query);
      entry.hidden = !match;
      if (match) visible++;
    });
    $('#glossar-leer').hidden = visible > 0;
  });
  $$('[data-glossar-link]').forEach(link => link.addEventListener('click', () => closeDialog(glossary)));

  const pictureDialog = $('#bild-dialog');
  const bigPicture = $('#bild-gross');
  $$('.figure').forEach(figure => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'bild-zoom no-print';
    button.textContent = '⤢ Bild groß anzeigen';
    button.addEventListener('click', () => {
      if (!figure.innerHTML.trim()) return;
      bigPicture.innerHTML = figure.innerHTML;
      $$('[id]', bigPicture).forEach(el => el.removeAttribute('id'));
      if (figure.id === 'reactor-picture') bigPicture.classList.add('kraftwerk'); else bigPicture.classList.remove('kraftwerk');
      openDialog(pictureDialog);
    });
    figure.after(button);
  });
  if (pictureDialog) pictureDialog.addEventListener('close', () => { bigPicture.innerHTML = ''; });

  /* ---------- Zahleneingaben: große −/+-Tasten für Finger ---------- */
  ['#protons', '#neutrons', '#electrons'].forEach(selector => {
    const input = $(selector);
    if (!input) return;
    input.setAttribute('inputmode', 'numeric');
    const wrap = document.createElement('span');
    wrap.className = 'zahl-stepper';
    const minus = document.createElement('button');
    const plus = document.createElement('button');
    minus.type = plus.type = 'button';
    minus.textContent = '−';
    plus.textContent = '+';
    const name = input.closest('label') ? input.closest('label').firstChild.textContent.trim() : 'Wert';
    minus.setAttribute('aria-label', `${name} um 1 verringern`);
    plus.setAttribute('aria-label', `${name} um 1 erhöhen`);
    const step = direction => {
      const value = Number(input.value) || 0;
      const min = Number(input.min);
      const max = Number(input.max);
      input.value = String(Math.min(max, Math.max(min, value + direction)));
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    minus.addEventListener('click', () => step(-1));
    plus.addEventListener('click', () => step(1));
    input.replaceWith(wrap);
    wrap.append(minus, input, plus);
  });
  $('#half-answer') && $('#half-answer').setAttribute('inputmode', 'numeric');

  document.addEventListener('kernfunke:fortschritt', updateStand);
  updateStand();
  onStationChange();
})();
