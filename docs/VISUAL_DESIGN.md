# Grafik, Bedienung und Animation

> **Phase 2 abgeschlossen.** [PR #3](https://github.com/dielujin/nexus-factory/pull/3) wurde am 11. Dezember 2026 gemergt. Archivierung, Bereinigung und Funktionsprüfung sind im gemeinsamen Konsolidierungs-PR zusammengefasst.

**Maßgeblich für** Koloniebild, Gebäudenavigation, Symbolreferenz und Animationskonzept. Die kanonischen Kataloge stehen in [MACHINES](MACHINES.md) und [EMPLOYEES](EMPLOYEES.md). [Belege V01–V08](DECISIONS.md#grafik-und-animation)

## Kolonie und Bedienung

**Verbindlich freigegeben.** Variante C, Terraforming-Kolonie. Isometrische, zusammenhängende Pixelart-Landschaft mit violettem Gestein, Höhenunterschieden, Vegetation, Kristallvorkommen, Wasser, befestigten Industrieflächen und Verbindungswegen. Die Maschinen bleiben separate Grafiken mit klarer Form und funktionsbezogenen Details. Die Metall-, Kristall- und Chemiebereiche und ihre Gebäude bleiben visuell unterscheidbar. Die zehn Level-1-Motive, das Gelände und die Koloniezentrale werden aus dem freigegebenen Labor übernommen. Maßstab, Anker, Fundamentschatten und die endgültige Position des Lithiumförderers mit sichtbarem Abstand zum Geländer und Chemiewerk sind in PR #1 belegt. Die Karte behält Zoom, Verschieben sowie Bedienbarkeit per Maus, Tastatur und Touch als Referenz. [PR #1](https://github.com/dielujin/nexus-factory/pull/1)

Die Gebäude öffnen ihre Funktionen. Produktionsmaschinen zeigen Produktion, internes Lager, Upgrades und später Verträge. Das Forschungslabor öffnet die Sternenkarte, die Koloniezentrale führt zu Mitarbeitern und Handelsbörse. Expeditionen, Artefakte und Sektorverwaltung sind spätere Zugänge. Dauerhaft bleiben Credits, FP, Einstellungen, Kamerasteuerung und die Karte sichtbar. Das ersetzt die seitliche Navigation des Produktionsdecks. Gebäudenamen erscheinen bei Interaktion, die Karte bleibt textarm. [Spielstart](GAME_DESIGN.md)

## Materialsymbole

**Verbindlich freigegeben.** Neun detailreiche Pixelart-Symbole mit transparentem Hintergrund und das bestehende Forschungs-SVG. Bei Energiekern und Lithiumkonzentrat gilt jeweils Version 2. Die finale Elektrolyt-Grafik zeigt den grünen Flüssigkeitstropfen. Die neun freigegebenen Originale und 256-Pixel-WebPs samt Vergleich bei 24, 32, 48 und 96 CSS-Pixeln sind die Referenz. Vorversionen und ältere Material-Icons behalten ihren historischen Kontext. [PR #2](https://github.com/dielujin/nexus-factory/pull/2)

## Erhaltene Designreferenzen

- **Verbindlich freigegeben:** Maschinenmenü C als Materialfluss mit Symbolen, Pfeilen und Mengen. Die alte Vorschau liefert die Darstellungsidee. Daten und Bedienelemente folgen dem neuen Katalog und der Wirtschaft.
- **Vorläufig freigegeben:** Sternenkarte V3. [Forschungsdarstellung](RESEARCH.md)
- **Historische Gestaltungsreferenzen:** Produktionsdeck C, Expeditions-Kommandozentrale C und Sektorroute C. Das Produktionsdeck wurde als Gesamtnavigation ersetzt. Zusammenhängende Karte und kompakte Anzeigen bleiben brauchbare Gestaltungselemente. Expedition und Sektorverwaltung sind zurückgestellt. Den belegbaren Freigabestatus der späteren Referenzen führt [DECISIONS](DECISIONS.md#grafik-und-animation).

## Animationskonzept Schritt 11.6

**Verbindlich freigegeben.** Separates interaktives Labor auf Basis des Maschinenlabors, bestehender Grafiken und programmatischer Ebenen. Hauptspiel, bestehende Labore und Originalgrafiken bleiben unangetastet. Effekte folgen Zoom und Karte, verankern sich am jeweiligen Bauteil und lassen Eingaben durch. Verwende lokale Masken, behalte Kontakt zum Boden, vermeide Vollbildblitze, übermäßiges Leuchten und Bewegung der gesamten Maschinengrafik. Strukturelle Levelgrafiken und komplexe Mechanik mit neuen separaten Grafikebenen sind zurückgestellt.

| Gebäude | Effekt |
|---|---|
| Plasmabohrer | Blauer pulsierender Strahl, kleine Funken am Bohrpunkt und lokales Licht. |
| Induktionsofen | Orange glühende Schmelzkammer, langsame Helligkeitsschwankungen und aufsteigende Hitzepartikel. |
| Plattenpresse | Kurzer Lichtimpuls beim Pressvorgang und dezente Betriebsbeleuchtung. Der Presskopf bleibt in der vorhandenen Einzelgrafik statisch. |
| Kristallextraktor | Laser von Kopf zu Vorkommen, violette Partikel und lokaler Lichtimpuls. |
| Kristallraffinerie | Wanderndes Kammerlicht und dezente violette Betriebsbeleuchtung. |
| Kernassembler | Pulsierender Kern und lokal rotierende Energieeffekte. |
| Lithiumförderer | Grüne Förderimpulse und dezente Statusbeleuchtung. |
| Chemiewerk | Strömung und Blasen auf geeignete Tankflächen begrenzt. |
| Elektrolytfabrik | Dezente elektrische Impulse und leuchtende Flüssigkeitstanks. |
| Forschungslabor | Pulsierende Kuppelbeleuchtung und Scanlicht. |
| Koloniezentrale | Ruhige Fenster- und Positionslichter. |

### Zustände und Interaktion

| Zustand | Darstellung |
|---|---|
| Gesperrt | Grau und Schloss, Produktionseffekte deaktiviert. |
| Freigeschaltet, inaktiv | Ursprüngliche Farben, Produktionseffekte deaktiviert. |
| Produziert | Individueller Effekt und Mengenanzeige für tatsächlich simulierte Produktion. |
| Lager voll | Produktionseffekte stoppen, kleines Lagersymbol. |
| Eingangsmaterial fehlt | Produktionseffekte stoppen, kleines Materialsymbol. |
| Manuell pausiert | Produktionseffekte stoppen, kleines Pausensymbol. |

Kennzeichne Zustände zusätzlich zur Farbe. Die Zentrale benötigt keine materialbezogenen Zustände. Auswahl per Hover, Klick, Touch und Tastaturfokus bleibt dezent. Kristallvorkommen pulsieren mit verschiedenen Phasen. Wasserreflexionen und Wellen bleiben auf die Wasserflächen beschränkt. Atmosphärische Lichtpartikel bleiben vereinzelt. Tag-Nacht-Wechsel, Wetter, laufendes Personal, Fahrzeuge und neue Landschaftsgrafiken liegen außerhalb von Schritt 11.6.

### Produktion, Freischaltung und Upgrades

- Produktionssimulation und Animation laufen getrennt. Simulierte Mengen werden zeitbasiert berechnet und je Maschine gesammelt. Zeige „+ Menge“ und das freigegebene Symbol in begrenzten Intervallen. Nullmengen erzeugen keine Anzeige. Einzelne Einheiten werden bei langsamer Produktion korrekt erfasst. Hohe Raten führen zur Zusammenfassung ohne Doppelzählung, Einzelschleifen oder unbegrenzte Warteschlangen. Verwende deutsche Zahlendarstellung. Bei kompakter Anzeige bleibt die exakte Menge in der Diagnose lesbar.
- Maximal zwei sichtbare Materialanzeigen je Maschine und 20 insgesamt, für alle Stufen. In Ausgewogen gelten etwa 1,5 Sekunden Lebensdauer. Bei Erreichen der Grenze zusammenfassen oder vorhandene Anzeige aktualisieren. Beim Wechsel in einen nicht produzierenden Zustand entstehen keine neuen Anzeigen. Bereits sichtbare Anzeigen dürfen ausblenden.
- Freischaltung bei tatsächlichem Zustandswechsel oder Labortest. Schloss ausblenden, Farben zurückführen, kurze Energiewelle am Fundament und kurz den Gebäudenamen mit „Freigeschaltet“ zeigen. Standarddauer etwa 1,5 Sekunden. Kamera, Bedienung und Fokus bleiben verfügbar. Ein Reload löst den Effekt nicht aus.
- Upgrade mit kurzem goldenem oder industriebezogenem Lichtimpuls, dezenten Energiepartikeln und Levelwechsel. Schnelle Upgrades zusammenfassen, etwa „Level 25 → 35“. Die Gebäudegrafik bleibt baulich unverändert.

### Grafikstufen

| Stufe | Materialanzeigen je Maschine | Umgebung und Effekte |
|---|---|---|
| Dezent | Höchstens alle 2 s | Einfache Beleuchtung, keine Maschinenpartikel, keine Wasseranimation, statisches Kristallleuchten, keine atmosphärischen Partikel, kürzere Freischaltungs- und Upgrade-Effekte. |
| Ausgewogen, Standard | Höchstens alle 1 s | Individuelle Maschinenanimationen, wenige Maschinenpartikel, dezentes Wasser, animierte Kristalle, maximal 15 atmosphärische Partikel und normale Übergangseffekte. |
| Lebhaft | Höchstens alle 0,5 s | Intensivere stilgerechte Effekte, mehr Maschinenpartikel innerhalb fester Grenzen, Wasser und animierte Kristalle, maximal 30 atmosphärische Partikel und ausführlichere Übergangseffekte. |
| Aus | Dekorative Animationen aus | Zustände und Simulationsmengen bleiben korrekt. |

### Abnahmeentwurf aus dem Codex-Auftrag

Der nach der Freigabe erstellte Auftrag ergänzt technische Prüfkriterien. Einzuhalten sind reduzierte Bewegung nach Systemeinstellung, Pause visueller Effekte im inaktiven Tab, keine Wiedergabe verpasster Effekte oder Offline-Produktion, getrennte Simulationszeit, begrenzte Elemente und zuverlässiges Aufräumen. Das Partikellimit für zusätzliche Maschinenpartikel ist fest zu dokumentieren. Eine abgenommene absolute Zahl ist dafür nicht belegt.

Vorgesehen sind Teststeuerung für Start, komplette Freischaltung, einzelne Zustände, alle zehn Maschinen, Industriefilter, Grafikstufen, Offline-Simulation und Reset. Prüfraten reichen von unter einer Einheit pro Sekunde bis 100.000 je Maschine. Prüfe schnelle Upgrade-Folgen, wiederholte Freischaltung durch Test, Zoom und Verschieben, Tabwechsel, Maus, Touch und Tastatur. Diagnose erfasst Simulationsmengen, aktive Elemente und Partikel sowie verfügbare FPS oder Framezeiten. Der Auftrag fordert vier Ansichtsbreiten (320, 390, 768, 1440 CSS-Pixel), mindestens 30 Minuten Lastbetrieb, visuelle Abnahme, tatsächliche Messwerte und einen Diff-Nachweis für die Isolation des Labors. [Freigabe und Folgeauftrag](DECISIONS.md#grafik-und-animation)
