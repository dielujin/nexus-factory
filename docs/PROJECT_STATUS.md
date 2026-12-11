# Projekt- und Prüfstand

> **Phase 2 · Zur Übernahme freigegeben am 11. Dezember 2026.** Der Pull Request liegt zur unabhängigen Kontrolle vor. Die Freigabe zur Übernahme umfasst keinen Merge.

**Maßgeblich für** den technischen Iststand und die Reichweite der bisherigen Prüfungen. Die Konzeptfreigaben stehen in [DECISIONS](DECISIONS.md).

## Dokumentationsübernahme

Die Übernahme des korrigierten Pakets mit elf Dokumenten ist seit dem 11. Dezember 2026 genehmigt. Der Phase-2-Pull-Request dient der unabhängigen Kontrolle. Der nachfolgende Referenzstand ist zugleich die geprüfte Basis der Übernahme. Konzeptstatus, Implementierungsstand und Laufzeitprüfung bleiben getrennt.

## Referenzstand

[dielujin/nexus-factory · main](https://github.com/dielujin/nexus-factory/commit/03fe99b7d7adf5173457a54c10a3fa5c51f377d3) auf 03fe99b7d7adf5173457a54c10a3fa5c51f377d3. Der vollständige rekursive Baum enthält 62 Dateien. In Phase 1 wurden 20 Textdateien und 42 Bilddateien direkt über die GitHub-Anbindung abgerufen. Die Branches codex/machine-lab und codex/material-icons lagen fünf bzw. zwei Commits hinter main und hatten keine eigenen vorausliegenden Commits. Beide Labor-PRs sind gemergt.

| Bereich | Implementiert | Geprüft und Prüfgrenze |
|---|---|---|
| v0.22, historischer Prototyp | Spielbarer Einstieg in index.html mit 14 Maschinentypen, elf handelbaren Materialien, drei FP-Einrichtungen, altem Personal, Exportstation sowie Projekt-, Sektor- und Expeditionslogik. Vertragsbelieferung im Quellcode deaktiviert. | Phase 1 prüfte Quellcode, Datenabhängigkeiten und Speicherformat, ohne Browserlauf oder Spielstandtest. [index.html](https://github.com/dielujin/nexus-factory/blob/03fe99b7d7adf5173457a54c10a3fa5c51f377d3/index.html) |
| Maschinenlabor | Eigenständige HTML-, CSS- und JS-Vorschau. Freigegebene Terraforming-Kolonie, Kamera, Gebäudezustände, zehn Maschinen plus Zentrale und Menüplatzhalter. | Statische Quell- und Assetprüfung in Phase 1. Frühere Chromium-/Playwright- und Sichtprüfungen stehen in der [Labordokumentation](https://github.com/dielujin/nexus-factory/blob/03fe99b7d7adf5173457a54c10a3fa5c51f377d3/MACHINE_LAB.md). |
| Materiallabor | Neun PNG/WebP-Paare und eingebettetes FP-SVG. | Phase 1 prüfte Assetreferenzen, Dateigrößen, Formate, Abmessungen und Original-SHAs. Frühere Chromium-/Playwright- und Sichtprüfungen stehen in der [Labordokumentation](https://github.com/dielujin/nexus-factory/blob/03fe99b7d7adf5173457a54c10a3fa5c51f377d3/MATERIAL_PREVIEW.md). |
| Maschinen- und Welt-Assets | Zehn Maschinenpaare, zwei Weltpaare. | Phase 1 bestätigte Bildheader und identische Original-Blob-IDs zu den Uploads 3e17a05 und fa2374f. Die neun Material-Originale stimmen zu 83e8d75. |
| Kader und Porträts | Die alte 14er-Personalvorschau enthält eingebettete SVGs. Acht neue Motive sind freigegeben und fehlen in GitHub. | Freigabeturns gelesen und Dateibaum geprüft. Originaldateien der Porträts standen im Chatabruf nicht bereit. |
| Ziel-Spielmechanik | Gebäudenavigation im Maschinenlabor mit Platzhaltern gezeigt. Persistente Maschinenlager, Börse mit neuen Verträgen, Zielkader und neue Forschungsmechanik fehlen im Hauptspiel. Alte Forschungs-, Personal-, Handels-, Sektor- und Expeditionsvorschauen bilden jeweils ihren früheren Katalog ab. | Statisch am Referenzstand geprüft. |
| Animationslabor | Konzept freigegeben, Labor steht aus. | Im Dateibaum und in der Branch-Liste kein entsprechender Laborstand. Keine Laufzeit- oder Performanceprüfung. |

## Historischer Prototyp und Tests

Die bestehende v0.22-Einstiegsdatei bleibt am aktuellen Pfad. Ihre Archivierung setzt die gesonderte Phase-3-Freigabe voraus. **Implementiert und statisch geprüft:** Export erstellt einen JSON-Spielstand als Text. Import liest den Spielstandtext und validiert die Version und Daten. Die Bestandsfunktionen stammen aus einer ausdrücklichen historischen Freigabe. Die Quellprüfung belegt keine Laufzeitabnahme und keine Migration in das Zielspiel. [Spielstandanforderung](GAME_DESIGN.md#spielstandfunktionen) · [Speicherlogik v0.22](https://github.com/dielujin/nexus-factory/blob/03fe99b7d7adf5173457a54c10a3fa5c51f377d3/index.html#L69-L72)

Der Spielstand ist an numerische Katalogindizes, Arrays fester Länge und bekannte Forschungs-IDs gekoppelt. Die dokumentierte technische Prüfung belegt den Inhalt des referenzierten Git-Stands. Live-Auslieferung, Pixelvergleich, Transparenz, Browserkompatibilität und Laufzeitmessungen wurden in Phase 1 nicht erneut getestet.
