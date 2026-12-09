# Kernfunke – Lernlabor Atom- und Kernphysik

Interaktive Lernstrecke für die Realschule Baden-Württemberg (Klasse 10, M-Niveau) zu Atomen, Radioaktivität, Kernspaltung und Kernenergie.

**Kernfunke** verbindet anschauliche Modelle, sichere Gedankenexperimente, historische Quellenfragen und kurze Selbsttests. Die Seite ist als Vorbereitung und Wiederholung gedacht – nicht als Ersatz für beaufsichtigte Schulexperimente.

## Öffnen

**[Lernlabor online öffnen](https://jubitwo.github.io/Kernfunke-Atom-Kernphysik/)** · [Repository](https://github.com/Jubitwo/Kernfunke-Atom-Kernphysik) · [Lernlabor lokal öffnen](./index.html)

**Einordnung:** Unterrichtsmaterialien → **Physik** → Struktur der Materie → Atom- und Kernphysik. Das Projekt bleibt unabhängig von den Mathematik-Lernseiten.

| Datei | Zweck |
|---|---|
| [index.html](./index.html) | Interaktive Lernstrecke mit neun Stationen |
| [labor.js](./labor.js) | Modelle, Visualisierungen, 48 Auswahlaufgaben und Abschlusstest |
| [labor.css](./labor.css) | Ergänzende Gestaltung und Druckansicht |
| [lernpfad.js](./lernpfad.js) | Lernpfad, Fortschritt, „Ich kann …“-Selbstcheck, Begriffe A–Z, Bild-Zoom, Handy-Navigation |
| [lernpfad.css](./lernpfad.css) | Gestaltung für Selbststudium und Handy |
| [arbeitsmappe.js](./arbeitsmappe.js) | Arbeitsblätter je Station, Lösungssperre (3 Fragen), Entschlüsseln der Lösungen |
| [fotos.js](./fotos.js) | Originalfotos vergrößern |
| [vertiefung.js](./vertiefung.js) | Strahlungsbilder, Zerfall in Zeitlupe, Dosis-Leiter, Dosis-Rechner |
| [bilder/](./bilder/) | Originalfotos von Wikimedia Commons (verkleinert), Nachweis in der Seite |
| [arbeitsmappe/](./arbeitsmappe/) | Arbeitsmappe Radioaktivität Kl. 10: 13 einzelne Arbeitsblätter, komplette Mappe, Lösungen nur verschlüsselt (`loesungen.kfx`) |
| [kernfunke-design.css](./kernfunke-design.css) | Design im Stil der Arbeitsmappe Radioaktivität: Navy, Warngelb, Strahlenzeichen, beschriftete Kästen |
| [labor.test.cjs](./labor.test.cjs) | Tests der Physikmodelle, Aufgaben und Verdrahtung |
| [docs/README.md](./docs/README.md) | Lehrplanbezug, Unterrichtsvorschlag, Sicherheit und Pflege |

## Aufbau für das Selbststudium

- **Lernpfad** auf der Startseite: alle neun Stationen mit Kurzinhalt, Richtzeit und Stand der Selbstchecks; „Weiter, wo du aufgehört hast“.
- **Jede Station** beginnt mit „Station x von 9“, Richtzeit und **Lernzielen** und endet mit **„Das nimmst du mit“** (Merkkasten), einer **„Ich kann …“-Abhakliste** (aus den Lernzielen), dem Stand der Selbstchecks mit Sprung zum ersten offenen Check und Links zur vorherigen/nächsten Station.
- **Bausteine sind beschriftet:** *Ausprobieren* (Modellversuch), *Ins Heft* (schriftlicher Auftrag), *Selbstcheck – teste dich* (Auswahlaufgaben mit grün/rot markierter Antwort).
- **Begriffe A–Z:** über 30 Fachbegriffe mit Suchfeld und Link zur passenden Station.

## Visualisierungen

- **Baumeister:** Atombild mit dicht gepacktem Kern, schattierten Teilchen, beschrifteten Schalen und Hinweis auf den Maßstab.
- **Orbitalmodell:** Erklärung von 1s, 2s und 2p mit Formenbild (px, py, pz), Kästchenschema für Kohlenstoff und was „Ortsmessungen sammeln“ bedeutet.
- **Kann man Atome sehen?** Erklärung des Rastertunnelmikroskops mit Skizze.
- **Strahlungsfinder:** Bild in jeder α-, β- und γ-Karte und „Zerfall in Zeitlupe“ (animiert: U-238 → Th-234 + α, C-14 → N-14 + e⁻ + Antineutrino, Ba-137m → Ba-137 + γ, dazu das elektromagnetische Spektrum).
- **Messlabor:** Becquerel und Sievert mit Regen-Vergleich, Milli/Mikro, Becquerel-Beispielen, logarithmischer Dosis-Leiter und Dosis-Rechner.

## Originalfotos

- Rund 40 echte Aufnahmen von Wikimedia Commons in den Stationen: Forschende (Becquerel, Curie, Rutherford, Bohr, Schrödinger, Hahn, Meitner), Atome im Rastertunnelmikroskop, Becquerels Fotoplatte, Nebelkammer, Zählrohre, Hahns Arbeitstisch, Kernkraftwerk Neckarwestheim, Brennstofftabletten, Tscherenkow-Licht, die ersten Atombomben, Hiroshima und Nagasaki, Tschernobyl und Fukushima.
- Unter jedem Foto stehen Urheber, Lizenz und Link zur Originaldatei; am Seitenende gibt es einen vollständigen Bildnachweis. Die Dateien liegen verkleinert im Ordner `bilder/`. Antippen öffnet das Foto groß.
- Station 8 hat eine Vertiefung **Die Liquidatoren von Tschernobyl** auf Grundlage des Artikels von Tilav Rasul-Zade im Energiewende-Magazin der EWS Schönau (25.04.2021) mit IAEA-Aufnahmen. Die Archivfotos der „Union der Tschernobyl-Invaliden“ aus dem Artikel sind nicht frei lizenziert und deshalb nur verlinkt.

## Arbeitsmappe und Lösungssperre

- Die 15 Arbeitsblätter der Arbeitsmappe Radioaktivität hängen als einzelne PDFs an den passenden Stationen (S2: AB 4 · S3: AB 3, 6, 11 · S4: AB 1, 2, 5, 7 · S5: AB 8 · S6: AB 9 · S7: AB 10 · S8: AB 14, 15 · S9: AB 12, 13); auf der Startseite gibt es die komplette Mappe (31 Seiten).
- Neu in der Mappe: **AB 14 Die Liquidatoren von Tschernobyl** (Aufgaben 76–81) und **AB 15 Originalaufnahmen als Quellen** (Aufgaben 82–87), beide mit Originalfotos und Lösungen.
- Die Lösungs-Knöpfe sind gesperrt. Wer eine Lösung öffnen will, beantwortet **drei zufällige Fragen** zur passenden Station; nur wenn alle drei stimmen, wird freigeschaltet. Bei Fehlern gibt es Erklärungen und neue Fragen. Die Freischaltung gilt, bis der Tab geschlossen wird. Ändern: `FRAGEN_ANZAHL` in `arbeitsmappe.js`.
- Die Lösungs-PDF liegt nur AES-verschlüsselt im Repository und wird erst nach der Freischaltung im Browser entschlüsselt (funktioniert über https, also auf GitHub Pages; nicht beim Öffnen als lokale Datei). Das ist eine Hürde gegen schnelles Nachschauen, aber **kein echter Schutz**: Wer den Quelltext liest, findet den Schlüssel und die Antworten.

## Handy

- Stationsreiter als mitlaufende, wischbare Leiste; unten eine feste Leiste mit Zurück · Station x/9 (öffnet Begriffe A–Z) · Weiter.
- Schaubilder passen sich der Bildschirmbreite an; „⤢ Bild groß anzeigen“ öffnet sie bildschirmfüllend zum Verschieben (Tipp: Handy quer).
- Große Antwortflächen (mind. 44 px), −/+-Tasten für Protonen, Neutronen und Elektronen, breite Prüfknöpfe.

## Lernstrecke

1. **Atomdetektive:** Sechs Atommodelle von Demokrit über Thomson und Bohr bis zum Orbitalmodell vergleichen (mit Heatmap-Vergleich); Rutherfords Streuversuch auswerten.
2. **Baumeister:** Bohr-Schalen statt einer einzigen Elektronenebene. Für neutrale Atome der ersten 20 Elemente: Besetzungsfolge 2 | 8 | 8 | 2, mit C-, Na- und Ca-Beispielen. Isotope und Ionen bilden; jede gewählte Teilchenzahl wird tatsächlich gezeichnet.
3. **Strahlungsfinder:** Beschriftete, unterschiedlich gestaltete Schichten Papier → zusätzlich Aluminium → zusätzlich Blei. Gamma-Abschwächung durch wenige weiterlaufende Beispielspuren verstehen. Ionisation, Zellschäden, Kontamination, Anwendungen und Schutz; Abstand/Zeit anhand von 100 Modelltreffern vergleichen.
4. **Messlabor:** 1 Messschritt = 1 Sekunde. Halbwertszeit in Sekunden, Zeitmarke zum Ablesen, 200 Kernpunkte, Zufallskurve, Erwartungswert und Datentabelle. Nullrate, Zählrohr und Unterschied Bq/Sv.
5. **Kernspaltung:** U-235 + n → U-236* → Ba-141 + Kr-92 + 3 n, mit anklickbaren Bildschritten (Buttons) und A-/Z-Bilanz – weiter über die β⁻-Zerfallsreihen Ba-141 → La-141 → Ce-141 → Pr-141 und Kr-92 → Rb-92 → Sr-92 → Y-92 → Zr-92 bis zu stabilen Kernen. Ein Kettenbaum zeigt Schritt für Schritt das ideale Wachstum 1 → 3 → 9 → 27 (3^g) und zum Vergleich den Kraftwerksfall 1 → 1 → 1. Exponentielles Wachstum klar von gleichbleibenden und abklingenden Kettenreaktionen unterscheiden. Die natürliche U-238-Zerfallsreihe bis Pb-206 separat bilanzieren (8 α, 6 β⁻).
6. **Kernenergie & Kraftwerk:** Detaillierter Druckwasserreaktor mit Brennelementen, beweglichen Regelstäben, drei getrennten Wasserkreisläufen und nummeriertem Wärmeweg. Der Regler verändert Neutronenzahl, Kernfarbe, Energiefluss, Dampfblasen, Turbinen-/Generatoranimation und die Balken für Wärme, Strom und Abwärme. Voll eingefahrene Stäbe stoppen im Modell die Kettenreaktion und Stromerzeugung; ein vereinfachter Kühlweg führt die verbleibende Nachzerfallswärme ab. Animationen berücksichtigen reduzierte Bewegung.
7. **Kernwaffen & Verantwortung:** Kontrollierte Nutzung und zerstörerische Energiefreisetzung unterscheiden. Atombombe (Kanonen- und Implosionsprinzip) sowie zweistufige Wasserstoffbombe als schrittweise Prinzipbilder: Aufbau, Zündung, Kettenreaktion bzw. Fusion, Folgen – ausschließlich auf Schulbuch-Prinzipebene ohne Maße, Mengen oder Bauanleitung.
8. **Geschichte:** Becquerel, Marie und Pierre Curie, Hahn, Straßmann, Meitner und Frisch historisch einordnen; Reaktorunfälle Tschernobyl 1986 und Fukushima 2011 mit Vergleichstabelle, mit erweiterten Fragen.
9. **Lernzettel & Abschlusstest:** Merkwissen, Selbstcheck, 18 offene Grundaufgaben und ein freiwilliger Zusatz. Lernzettel, Test ohne Lösungen und Vergleichslösungen sind einzeln druckbar.

48 Auswahlaufgaben, eine Zahlenaufgabe und eine Einstellaufgabe bieten automatische Rückmeldung (50 Lernchecks). Der Abschlusstest umfasst 18 Grundaufgaben und einen freiwilligen Zusatz. Schriftliche Forscheraufträge, ein sicheres Münzexperiment und freie Bewertungsaufgaben ergänzen die Lernstrecke. Der separate Abschlusstest wird anhand von Vergleichskriterien selbst geprüft, nicht automatisch benotet.

## Lokal starten

Es werden keine Pakete und kein Build-Schritt benötigt. Den gesamten Ordner herunterladen und [index.html](./index.html) direkt in einem aktuellen Browser öffnen. Alle Funktionen und Schriftarten arbeiten ohne Internet; nur die weiterführenden Quellenlinks benötigen eine Verbindung.

Die Inhaltslinks, Stationsreiter und Browser-Zurück funktionieren zusammen. Die Reiter unterstützen Pfeiltasten sowie Pos1/Ende. „Gesamtes Labor drucken“ zeigt alle neun Stationen ohne Lösungsanhang. Station 9 bietet zusätzlich drei gezielte Druckschaltflächen. Eingetippte Abschlusstest-Antworten werden mitgedruckt, ansonsten erscheint Schreibraum. Gelöste Checks, gewählte Antworten, abgehakte Lernziele, eingetippte Freitexte und die zuletzt besuchte Station werden **nur im Browser des eigenen Geräts** (localStorage) gespeichert, damit man später weiterlernen kann. Nichts wird übertragen; „Fortschritt auf diesem Gerät löschen“ setzt alles zurück. Auf geteilten Schulgeräten am Ende löschen. Es gibt keine Werbung, Analysewerkzeuge oder extern geladenen Schriftarten.

**Geänderte Direktlinks:** Station 6 ist jetzt Kernenergie, Station 7 Kernwaffen, Station 8 Geschichte und Station 9 Lernzettel/Test. Ein alter Link auf `#station6` öffnet deshalb jetzt die Kraftwerksstation.

## Prüfen

```sh
node --test labor.test.cjs
```

Die Tests benötigen nur Node.js und prüfen unter anderem exakte Teilchenzahlen, hohe Ionenladungen, monotone Zufallszerfälle, die Halbwertszeit statistisch bei großer Stichprobe, Abstandsverhältnisse und alle hinterlegten Antwortschlüssel. Ergänzend müssen Navigation, Bedienung, Mobil- und Druckansicht im Browser geprüft werden.

## Fachliche Grenzen

Die Simulationen sind Modelle. Sie zeigen keine realen Dosiswerte und ersetzen keine Messung mit einem geeigneten, geprüften Schulmessgerät. Die Station zur Atombombe erklärt ausschließlich das naturwissenschaftliche Prinzip und die historischen Folgen auf hoher Ebene. Es werden keine Bauanleitungen, Konstruktionsdetails oder Optimierungshinweise gegeben.

**Kraftwerksmodell (Station 6):** Die Spaltrate sinkt hier linear mit dem Einfahren der Regelstäbe. Die Wärmeleistung enthält einen festen Nachzerfallswärme-Anteil von 5 % der Modell-Volllast; real nimmt dieser zeitabhängig ab. Im Betrieb werden etwa 33 % der Wärme zu Strom. Die Temperaturanzeigen und die veränderten Animationsgeschwindigkeiten veranschaulichen den Zusammenhang, sind aber keine berechneten Betriebswerte: Ein netzgekoppelter Generator dreht sich beispielsweise nicht beliebig langsamer bei geringerer Leistung. Der Kühlweg an der stillstehenden Turbine vorbei ist ein didaktisches Schema, keine Darstellung realer Abschalt- und Notkühlsysteme. Die Regelstabstellung ist kein Maß für die Sicherheit eines Kraftwerks.

Die Lernstrecke deckt die sechs Inhaltskompetenzen des [Bildungsplans 3.3.4, M-Niveau](https://www.bildungsplaene-bw.de/,Lde/LS/BP2016BW/ALLG/SEK1/PH/IK/10/04) ab. Der explizite Abgleich steht in der [Lehrkraft-Dokumentation](./docs/README.md). Eine Erprobung mit einer realen Lerngruppe steht noch aus; technische Prüfungen garantieren keine individuelle Prüfungsvorbereitung.
