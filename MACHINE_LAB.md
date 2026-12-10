# Maschinenlabor

Die Vorschau lässt sich direkt über `machine-lab.html` öffnen. GitHub Pages veröffentlicht aus `main` und dem Wurzelverzeichnis. Nach Merge und Deployment lautet die öffentliche URL https://dielujin.github.io/nexus-factory/machine-lab.html.

Die zehn PNG-Dateien aus Upload-Commit `3e17a05` liegen byteidentisch unter `assets/machines/`. Die Zuordnung zu Maschine, Material und Industrie steht in `machine-lab.html`. Das Testgelände verwendet ein CSS-Raster und CSS-Stellflächen. Die PNGs behalten ihre Ausrichtung und ihr Seitenverhältnis.

Bei 100 % verwendet die Spielgrößenansicht einheitlich 72 × 72 CSS-Pixel pro PNG. Der Wert orientiert sich an der nominalen Fußbreite aus der Kartenmaßstabsprobe und dem Produktionsdeck in `ui-preview.html`. Die Originalansicht zeigt die ausgewählte Maschine bei 100 % mit 1254 × 1254 CSS-Pixeln. Auf kleineren Bildschirmen ist diese Einzelansicht horizontal und vertikal scrollbar. Der Zoom reicht von 50 bis 200 %. Der Wechsel zwischen den Ansichten setzt ihn auf 100 % zurück.

## Prüfung

- In Chromium mit Playwright bei 320, 390, 768 und 1440 Pixeln Breite geprüft. Alle zehn PNGs wurden geladen und dekodiert. Alle Filter, alle Material- und Industriezuordnungen, Auswahl per Klick, Tastatur und Dropdown sowie Ansichtswechsel und Zoom funktionierten.
- Bei 50, 100 und 200 % überlappten die Maschinen-Schaltflächen auf keiner der vier Testbreiten. Die Seite hatte auch in der Originalansicht keinen horizontalen Überlauf außerhalb der Bildfläche.
- Desktop- und Mobilansicht anhand von Chromium-Screenshots visuell geprüft.
- Git meldete alle zehn Bildverschiebungen als identische Umbenennungen. `index.html` und die bestehenden Vorschauseiten haben keinen Diff. Das Maschinenlabor greift auf keine Spielstände zu.
- Die Browserprüfung deckt Chromium ab. Die unveränderten PNGs umfassen zusammen rund 20 MB.
