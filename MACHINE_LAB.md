# Maschinenlabor · Terraforming-Kolonie

Die freigegebene Terraforming-Kolonie ist seit [Pull Request #1](https://github.com/dielujin/nexus-factory/pull/1) auf `main` und über [GitHub Pages](https://dielujin.github.io/nexus-factory/machine-lab.html) verfügbar. Sie umfasst zehn Maschinen und eine separate Koloniezentrale.

## Karte und Bedienung

- Die Grundkarte und die Koloniezentrale aus Upload `fa2374f` liegen byteidentisch unter `assets/world/`. Die zehn Maschinen aus Upload `3e17a05` liegen byteidentisch unter `assets/machines/`.
- Gelände und Gebäude teilen sich das 1200 Einheiten breite Koordinatensystem. Die Produktionsmaschinen wurden gegenüber `2b76a1b` in der Breite um 27–32 % vergrößert und individuell versetzt. Sichtbare Fundamentvorderkanten und transparente Ränder bestimmen die Ankerpunkte. Für jede Maschine folgt der weiche, leicht nach rechts unten versetzte Kontaktschatten einem eigenen Fundamentpolygon. Position, Größe und Erscheinungsbild der Koloniezentrale bleiben gleich. Die Kartenansicht lässt Zugänge und Reserven für spätere sichtbare Upgrades frei. Der Lithiumförderer steht mit seinem Kontaktschatten auf der Chemiefläche, mit sichtbarem Abstand zum vorderen Geländer und zum Chemiewerk.
- Mausrad und Kameratasten zoomen die gesamte Karte gemeinsam. Ziehen mit Maus oder einem Finger verschiebt sie innerhalb der Weltgrenzen. Per Tastatur stehen Pfeiltasten, Plus, Minus und Pos1 zur Verfügung. Gebäude lassen sich mit Tab und Eingabetaste auswählen.
- Die Labortests enthalten Spielstart, vollständige Freischaltung, einzelne Gebäudezustände, Industriefilter und die scrollbare Originalgrößenansicht. Die Koloniezentrale bleibt als Orientierungspunkt auch bei aktivem Industriefilter sichtbar.
- Gebäudedetails, Forschung, Mitarbeiter, galaktische Handelsbörse und Einstellungen öffnen sich als kompakte Fenster. Testzustände werden beim Neuladen zurückgesetzt. Währungen sind Beispielwerte. `index.html`, Spielmechaniken und Spielstände bleiben unverändert.

## Prüfungen

- Chromium und Playwright bei 1440, 768, 390 und 320 Pixeln. Alle zwölf PNGs wurden dekodiert. Alle elf Gebäude waren auswählbar. Geprüft wurden zugängliche Namen, zehn Materialzuordnungen, Spielstart, vollständige Freischaltung, Einzelzustand mit Produktionsindikator, Menüs, Filter und Originalmaße.
- Mausrad, Kameratasten, Zurücksetzen, Tastatursteuerung und Ziehen ab einem Gebäude geprüft. Ein Ziehen öffnete kein Gebäudefenster. Die Gebäudekoordinaten blieben bei Zoom und Bewegung unverändert. Touch-Auswahl und Ziehen mit einem Finger bei 390 Pixeln emuliert.
- Spielstart und freigeschaltete Karte anhand von Chromium-Screenshots visuell geprüft. Dabei auch Fundamente, sichtbare Bildränder, Gebäudeabstände und Zugänge kontrolliert. Keine JavaScript- oder HTTP-Ladefehler in diesen Testläufen.
- Direktvergleich der vollständig freigeschalteten Karte bei identischem Bildausschnitt und Nahansicht bei rund 3,7-facher Anpassungsgröße geprüft. Dabei Größenverhältnisse, Bodenkontakt, Schatten, Perspektive, Gebäudeabstände und Zugänge beurteilt.
- Die erneute Browserprüfung deckt Chromium ab. Die Cloud-Browserrichtlinie blockiert direkte `file://`-Aufrufe.

## Bildformate und Ladezeit

- Die Karte verwendet verlustfreie WebP-Ableitungen in `picture`-Elementen mit PNG-Fallback. Die Originalansicht lädt die unveränderten PNGs. Alle WebPs behalten die Bildabmessungen, die Werte sämtlicher sichtbarer RGB-Pixel und den gesamten Alphakanal bei.
- Bei leerem Cache lud Chromium je zwölf Kartenbilder. Die Bilddaten gingen von 26,52 MB auf 18,00 MB zurück (−32,1 %). In drei lokalen Vergleichsläufen pro Variante mit simulierten 40 Mbit/s und 40 ms Latenz lag das mediane Ladeereignis bei 5,49 s für PNG und 3,78 s für WebP. Reale Netze und andere Browser wurden für diesen Vergleich nicht gemessen.
