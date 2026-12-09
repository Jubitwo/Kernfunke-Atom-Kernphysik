/* Kernfunke · Originalfotos: Tippen vergrößert das Foto mit Bildunterschrift und Quelle. */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  const dialog = document.querySelector('#bild-dialog');
  const ziel = document.querySelector('#bild-gross');
  if (!dialog || !ziel) return;
  document.addEventListener('click', event => {
    const knopf = event.target.closest('.foto-knopf');
    if (!knopf) return;
    const figur = knopf.closest('figure');
    const bild = knopf.querySelector('img');
    ziel.classList.remove('kraftwerk');
    ziel.classList.add('foto-ansicht');
    ziel.innerHTML = '';
    const gross = bild.cloneNode();
    gross.removeAttribute('loading');
    gross.removeAttribute('width');
    gross.removeAttribute('height');
    const text = figur.querySelector('figcaption').cloneNode(true);
    ziel.append(gross, text);
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  });
  dialog.addEventListener('close', () => ziel.classList.remove('foto-ansicht'));
})();
