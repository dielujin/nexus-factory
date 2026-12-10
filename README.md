# NEXUS // FACTORY

**Version 0.18 – Exploration & Discovery**

Ein eigenständiges, deutschsprachiges Idle-Fabrik- und Weltraumspiel für den Browser.

## Spielen

Nach Aktivierung von GitHub Pages: https://dielujin.github.io/nexus-factory/

Das Spiel liegt vollständig in `index.html` und benötigt keine Installation, keinen Build-Prozess, keine externen Bibliotheken und keinen Server. Zur lokalen Nutzung die Datei direkt in einem Browser öffnen.

## GitHub Pages aktivieren

1. Repository **Settings → Pages** öffnen.
2. Unter **Build and deployment** `Deploy from a branch` wählen.
3. Branch `main`, Ordner `/(root)` auswählen und auf **Save** klicken.
4. Warten, bis GitHub die Seite bereitgestellt hat; anschließend den Link oben öffnen.

## Spielinhalte

Produktion und Materialfluss, Personal, Forschung, Qualifikationen, Handelsverträge, Stromversorgung, Raumfahrt, Sektorziele, isometrische Fabrikansicht, Expeditionen, Artefakte, Statistiken und Ereignisprotokoll.

## Spielstände

Das Spiel nutzt `localStorage` des jeweiligen Browsers und bietet Export/Import als zusätzliche Sicherung. Ein Spielstand im privaten Browsermodus kann verloren gehen. Spielstände werden nicht automatisch zwischen Geräten synchronisiert. Die Offline-Fortschrittsberechnung ist auf acht Stunden begrenzt.

## Entwicklungsstatus

Spielbarer Prototyp. Automatische Funktionstests wurden für zentrale Berechnungen ausgeführt; ein vollständiger Browsertest und Balancing-Durchlauf sind noch offen.
