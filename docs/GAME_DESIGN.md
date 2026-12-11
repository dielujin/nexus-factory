# Spielprinzip und Umfang

> **Phase 2 abgeschlossen.** [PR #3](https://github.com/dielujin/nexus-factory/pull/3) wurde am 11. Dezember 2026 gemergt. Archivierung, Bereinigung und Funktionsprüfung sind im gemeinsamen Konsolidierungs-PR zusammengefasst.

**Maßgeblich für** Kernschleife, Einstieg und Umfang des Zielspiels. [Belege G01–G03](DECISIONS.md#spiel-und-einstieg)

## Verbindlich freigegeben

- NEXUS Factory bleibt vorerst eine Browser-Webapp. Im Zentrum stehen eine sichtbare Kolonie, Maschinen, Mitarbeiter und Forschung. Spätere Konzepte für andere Plattformen bleiben separat.
- Die Kernschleife verbindet Idle-Fortschritt mit Produktionsketten. Der Einstieg erfolgt über manuelle Maschinenarbeit. Einstellung automatisiert, Weiterverarbeitung erhöht die Wertschöpfung, Handel finanziert Fortschritt und Forschung erschließt weitere Möglichkeiten.
- Der Start zeigt den Plasmabohrer als einzig freigeschaltete Maschine. Die anderen Gebäude stehen bereits auf der Karte und sind grau mit Schloss sichtbar. Der Plasmabohrer steht zum Start bereit. Zunächst steht die Metallindustrie im Fokus, weitere Industriezweige werden über Forschung erschlossen.
- Verwende kurze, verständliche Beschriftungen und zeige Detailinformationen im jeweiligen Gebäudefenster. [Bedienung](VISUAL_DESIGN.md#kolonie-und-bedienung)

## Spielstandfunktionen

**Historisch ausdrücklich freigegeben und implementiert.** Der Auftrag zu v0.13 nennt Spielstandexport und -import ausdrücklich. Beide Funktionen sind im historischen Prototyp v0.22 vorhanden. Halte Export und Import als freigegebene Bestandsfunktionen bei der Planung des Zielspiels fest. Für das Zielspiel sind ein vom historischen Schlüssel `nexus-factory-018` getrennter Speicherschlüssel und eine vorerst zurückgestellte Migration beschlossen. Konkreter Schlüsselname, Zielschema und Zielfreigabe von Export und Import sind offen. [Beleg G04](DECISIONS.md#spiel-und-einstieg) · [Implementierungsstand](PROJECT_STATUS.md#historischer-prototyp-und-tests)

**Offen.** Zielformat, Importregeln des umgebauten Spiels und die Migration historischer v0.22-Spielstände. Die frühere Freigabe eines Exports und Imports legt keine Kompatibilitäts- oder Migrationszusage für das neue Datenmodell fest.

## Verweise auf die Fachregeln

[Maschinen und Erzeugnisse](MACHINES.md) · [Automatisierung](EMPLOYEES.md) · [Materialfluss, Verkauf und Offline-Fortschritt](ECONOMY.md) · [Forschungsfortschritt](RESEARCH.md)

## Offen

Der genaue Ablauf vom ersten Bohrzyklus bis zum Verkauf, zur Einstellung und zur Forschung. Das Labor zeigt die Zentrale im Startpreset gesperrt. Der Zielentwurf muss festlegen, wann der erste manuelle Verkauf erreichbar ist. Startwerte, Zyklusdauer und Voraussetzungen stehen zur Spezifikation aus.

## Zurückgestellt

Expeditionen, persönliche Artefakte und Sektorverwaltung liegen außerhalb des aktuellen Kernumbaus. Ältere Raumfahrt- und Strommechaniken sind im historischen Prototyp vorhanden. Ihre spätere Rolle im Zielspiel ist offen. Die Gestaltungsreferenzen für Expeditionen und Sektoren stehen im [Grafikdokument](VISUAL_DESIGN.md#erhaltene-designreferenzen).

## Ersetzt

Der Daten- und Funktionsumfang von v0.22 dient als historischer Entwicklungsstand. Für die Einordnung vorhandener Menüs, Daten und Speicherstände gilt der [Projektstatus](PROJECT_STATUS.md).
