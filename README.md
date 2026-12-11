# NEXUS // FACTORY

Deutschsprachiges Idle-Fabrik- und Weltraumspiel für den Browser. Das spielbare Hauptspiel auf `main` ist **Version 0.22**. Die freigegebene Terraforming-Kolonie und die neuen Materialgrafiken sind als eigenständige Vorschauen verfügbar. Ihre Integration in das Hauptspiel steht aus.

## Einstieg

| Bereich | Öffnen | Stand |
| --- | --- | --- |
| Hauptspiel | [Spielen](https://dielujin.github.io/nexus-factory/) · [Quellcode](index.html) | Spielbarer Prototyp mit Produktion, Personal, Forschung, Handel, Energie, Raumfahrt, Sektoraufgaben und Expeditionen |
| Maschinenlabor | [Vorschau](https://dielujin.github.io/nexus-factory/machine-lab.html) · [Dokumentation](MACHINE_LAB.md) | Freigegebene Kolonie mit zehn Maschinen, separater Koloniezentrale, Kartensteuerung und testbaren Gebäudestatus |
| Materiallabor | [Vorschau](https://dielujin.github.io/nexus-factory/material-preview.html) · [Dokumentation](MATERIAL_PREVIEW.md) | Neun freigegebene Produktionssymbole und das bestehende Forschungs-SVG. Anzeige bei 24, 32, 48 und 96 Pixeln mit PNG/WebP-Vergleich |

## Freigegebene Maschinen und Produktionsketten

| Industrie | Maschinen in Produktionsreihenfolge | Erzeugnisse in derselben Reihenfolge |
| --- | --- | --- |
| Metall | Plasmabohrer → Induktionsofen → Plattenpresse | Titanerz → Titanbarren → Titanplatten |
| Kristall | Kristallextraktor → Kristallraffinerie → Kernassembler | Rohkristalle → Reinkristalle → Energiekerne |
| Chemie | Lithiumförderer → Chemiewerk → Elektrolytfabrik | Lithiumerz → Lithiumkonzentrat → Elektrolyt |
| Forschung | Forschungslabor | Forschungspunkte |

Die Koloniezentrale ist das elfte Gebäude der Vorschau und zählt separat zu den zehn Maschinen. Im Spielstart-Testzustand des Labors ist der Plasmabohrer freigeschaltet. Die anderen Gebäude lassen sich über die Labortests freischalten. Diese Testzustände werden beim Neuladen zurückgesetzt.

Die Grafiken liegen in [`assets/machines/`](assets/machines/), [`assets/world/`](assets/world/) und [`assets/materials/`](assets/materials/). Die Ordner enthalten unveränderte PNG-Originale und WebP-Versionen für die Vorschauen. Das Forschungspunkte-SVG ist in der [Materialvorschau](material-preview.html) eingebettet.

## Weitere Entwürfe

Die [Designnotizen](DESIGN_NOTES.md) halten die Entscheidungen und den Stand der weiteren Vorschauseiten fest. Dazu gehören die Hauptoberfläche, Exportstation, Expeditionen und Sektorziele. Frühere Maschinenstudien bleiben als Entwicklungsreferenz im Repository.

## Lokal starten und Spielstände

Das Projekt ist statisch und benötigt keinen Build-Prozess. Das Hauptspiel lässt sich über `index.html` lokal öffnen. Für die Vorschauen kann das Repository über einen statischen HTTP-Server bereitgestellt werden, zum Beispiel mit `python3 -m http.server 8000` im Repository-Wurzelverzeichnis.

Das Hauptspiel speichert über `localStorage` im Browser und bietet Export und Import zur Sicherung. Spielstände werden nicht automatisch zwischen Geräten synchronisiert. Die Offline-Fortschrittsberechnung ist auf acht Stunden begrenzt.

## Offene Arbeiten

Die freigegebene Kolonie und die Materialgrafiken müssen noch ins Hauptspiel integriert werden. Für den Hauptspiel-Prototyp stehen ein vollständiger Browsertest und ein Balancing-Durchlauf aus. Die separaten Labore wurden gemäß ihrer jeweiligen Dokumentation geprüft.
