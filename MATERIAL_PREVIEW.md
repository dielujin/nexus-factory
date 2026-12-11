# Materiallabor · Produktionsmaterialien

`material-preview.html` zeigt neun Produktionsmaterialien in den Ketten Metall, Kristall und Chemie sowie das unveränderte Forschungspunkte-SVG aus der bisherigen Seite. Jedes Symbol ist mit 24, 32, 48 und 96 CSS-Pixeln sichtbar. Die Vergleichsansicht stellt Original-PNG und WebP bei identischen Anzeigegrößen untereinander. Drei dunkle Hintergründe stehen zur Wahl.

## Optimierung

- Die Original-PNGs mit 1254 × 1254 Pixeln wurden bytegenau nach `assets/materials/` verschoben. Alle neun Git-Blob-IDs stimmen mit `83e8d75` überein.
- Für die WebP-Kopien wurden Alpha-Werte unter 8 von 255 als faktisch transparente Randpixel behandelt. Das sichtbare Motiv wurde proportional mit Lanczos auf 86 % der längsten Kante verkleinert und auf einer quadratischen transparenten Fläche zentriert. Die WebP-Kodierung der skalierten Bilder ist verlustfrei. Schmale Symbole behalten ihre Proportionen.
- 128 und 256 Pixel wurden in Chromium direkt verglichen. Bei 24 CSS-Pixeln waren die Silhouetten beider Varianten erkennbar. Bei 96 CSS-Pixeln und DPR 2 zeigte die 256er-Version feinere Kanten, etwa an Titanplatten und Lithiumkonzentrat. Deshalb werden die 256-Pixel-WebPs verwendet. Die 128er Kandidaten umfassten insgesamt 140.936 Bytes.

## Dateigrößen

Alle Angaben in Bytes. Die Standardansicht lädt zuerst nur die WebPs. Die Originalansicht und der direkte Vergleich laden bei Bedarf die PNGs.

| Material | Original-PNG | WebP · 256 px | Ersparnis |
| --- | ---: | ---: | ---: |
| Titanerz | 946.133 | 47.402 | 95.0 % |
| Titanbarren | 822.677 | 42.544 | 94.8 % |
| Titanplatten | 950.246 | 44.800 | 95.3 % |
| Rohkristalle | 862.064 | 58.570 | 93.2 % |
| Reinkristalle | 635.102 | 39.480 | 93.8 % |
| Energiekerne | 913.563 | 58.300 | 93.6 % |
| Lithiumerz | 1.145.514 | 61.962 | 94.6 % |
| Lithiumkonzentrat | 655.330 | 35.986 | 94.5 % |
| Elektrolyt | 840.123 | 40.588 | 95.2 % |
| **Gesamt** | **7.770.752** | **429.632** | **94,5 %** |

## Qualitätskontrolle

- Playwright und Chromium bei 1440, 768, 390 und 320 CSS-Pixeln sowie DPR 1, 2 und 3. Geprüft wurden alle zehn Symbole, die Gruppen, die vier Anzeigegrößen, alle Ansichten, alle Hintergründe und der horizontale Seitenüberlauf.
- Desktop- und Smartphone-Aufnahmen visuell geprüft. Auch bei 24 Pixeln bleiben Erz, Barren und Platten an ihrer Silhouette unterscheidbar. Sehr feine Details treten erwartungsgemäß bei 48 und 96 Pixeln deutlicher hervor. Die WebPs haben einen sichtbaren transparenten Rand ohne abgeschnittene Motive.
- Keine HTTP-Ladefehler oder JavaScript-Ausnahmen im Browserlauf. Die Netzwerkdaten bestätigen 429.632 Bytes für neun WebPs gegenüber 7.770.752 Bytes für neun PNGs. Das eingebettete Forschungs-SVG erzeugt keine zusätzliche Anfrage. Seine SVG-Geometrie und Farbwerte wurden gegen die bisherige Fassung geprüft.
- PC, Tablet und Smartphone wurden anhand der jeweiligen Browser-Viewports geprüft. Physische Geräte und andere Browser wurden nicht getestet. Das Maschinenlabor, Hauptspiel und Spielstände bleiben unverändert.
