# Maschinenlabor · Terraforming-Kolonie

Die Vorschau liegt unter `machine-lab.html`; in der Cloud wurde sie über einen statischen HTTP-Server geprüft. Der bestehende [Pull Request #1](https://github.com/dielujin/nexus-factory/pull/1) enthält die Änderungen zur visuellen Freigabe. Die [GitHub-Pages-Adresse](https://dielujin.github.io/nexus-factory/machine-lab.html) wird nach Merge und Deployment verfügbar.

## Karte und Bedienung

- Die Grundkarte und die Koloniezentrale aus Upload `fa2374f` liegen byteidentisch unter `assets/world/`. Die zehn Maschinen aus Upload `3e17a05` liegen byteidentisch unter `assets/machines/`.
- Gelände und Gebäude teilen sich das 1200 Einheiten breite Koordinatensystem. Die Gebäude stehen mit ihrer sichtbaren Fundamentvorderkante auf vermessenen Punkten der Industrieflächen und des Zentralplatzes. Transparente Bildränder fließen in die Ankerpunkte ein. Die Abstände lassen Platz für spätere sichtbare Upgrades.
- Mausrad und Kameratasten zoomen die gesamte Karte gemeinsam. Ziehen mit Maus oder einem Finger verschiebt sie innerhalb der Weltgrenzen. Per Tastatur stehen Pfeiltasten, Plus, Minus und Pos1 zur Verfügung. Gebäude lassen sich mit Tab und Eingabetaste auswählen.
- Die Labortests enthalten Spielstart, vollständige Freischaltung, einzelne Gebäudezustände, Industriefilter und die scrollbare Originalgrößenansicht. Die Koloniezentrale bleibt als Orientierungspunkt auch bei aktivem Industriefilter sichtbar.
- Gebäudedetails, Forschung, Mitarbeiter, galaktische Handelsbörse und Einstellungen öffnen sich als kompakte Fenster. Testzustände werden beim Neuladen zurückgesetzt. Währungen sind Beispielwerte. `index.html`, Spielmechaniken und Spielstände bleiben unverändert.

## Prüfungen

- Chromium und Playwright bei 1440, 768, 390 und 320 Pixeln. Alle zwölf PNGs wurden dekodiert. Alle elf Gebäude waren auswählbar. Geprüft wurden zugängliche Namen, zehn Materialzuordnungen, Spielstart, vollständige Freischaltung, Einzelzustand mit Produktionsindikator, Menüs, Filter und Originalmaße.
- Mausrad, Kameratasten, Zurücksetzen, Tastatursteuerung und Ziehen ab einem Gebäude geprüft. Ein Ziehen öffnete kein Gebäudefenster. Die Gebäudekoordinaten blieben bei Zoom und Bewegung unverändert. Touch-Auswahl und Ziehen mit einem Finger bei 390 Pixeln emuliert.
- Spielstart und freigeschaltete Karte anhand von Chromium-Screenshots visuell geprüft. Dabei auch Fundamente, sichtbare Bildränder, Gebäudeabstände und Zugänge kontrolliert. Keine JavaScript- oder HTTP-Ladefehler in diesen Testläufen.
- Die zwölf Original-PNGs übertragen zusammen 26,5 MB. Das Ladeereignis lag im lokalen Cloud-Test bei rund 0,26 bis 0,57 Sekunden. Ladezeiten über Mobilfunk und Verhalten auf echten Touch-Geräten wurden nicht gemessen. Die Browserprüfung deckt Chromium ab. Die Cloud-Browserrichtlinie blockiert direkte `file://`-Aufrufe.
