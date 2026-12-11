# Arbeitsregeln für NEXUS Factory

> **Phase 2 abgeschlossen.** [PR #3](https://github.com/dielujin/nexus-factory/pull/3) wurde am 11. Dezember 2026 gemergt. Archivierung, Bereinigung und Funktionsprüfung sind im gemeinsamen Konsolidierungs-PR zusammengefasst.

## Maßgebliche Quellen

| Aufgabe | Quelle |
|---|---|
| Spielprinzip, Umfang, Start | [GAME_DESIGN](docs/GAME_DESIGN.md) |
| Katalog, Produktionsketten und Maschinenfortschritt | [MACHINES](docs/MACHINES.md) |
| Personal, Charaktere, Porträts | [EMPLOYEES](docs/EMPLOYEES.md) |
| Lager, Materialverteilung, Handel, Währungen und Offline | [ECONOMY](docs/ECONOMY.md) |
| Forschungsmechanik und Sternenkarte | [RESEARCH](docs/RESEARCH.md) |
| Kolonie, Navigation, Grafik und Animation | [VISUAL_DESIGN](docs/VISUAL_DESIGN.md) |
| Reihenfolge und Freigabegrenzen | [ROADMAP](docs/ROADMAP.md) |
| Entscheidungsstatus und Originalbelege | [DECISIONS](docs/DECISIONS.md) |
| Code-, Asset- und Prüfstand | [PROJECT_STATUS](docs/PROJECT_STATUS.md) |

## Zuständigkeiten

- Die Projektinhaberin entscheidet über Konzepte und erteilt Merge-Freigaben.
- **Codex:** technische Implementierung und technische Prüfung auf Grundlage freigegebener Anforderungen.
- **Work:** umfangreiche Bestandsaufnahmen und Dokumentationsarbeiten.

## Änderungen und Prüfung

- Maßgeblich ist die jüngste ausdrückliche Entscheidung der Projektinhaberin zum jeweiligen Thema.
- Historische Vorschauen, v0.22 und ältere Notizen sind Referenzen für ihren jeweiligen Entwicklungsstand. Verwende sie für die Rekonstruktion und Kompatibilitätsprüfung.
- Halte Regeln im zuständigen Fachdokument und verlinke darauf. Erfasse neue oder geänderte Freigaben mit Originalquelle im Entscheidungsregister. Markiere Unbekanntes als offen und kennzeichne Beispielwerte ausdrücklich.
- NEXUS ist ein Hobbyprojekt. Richte den Prüfaufwand nach dem Risiko aus. Bei Text- und Linkänderungen reicht meist eine kurze Kontrolle. Prüfe bei Änderungen an Einstiegen, Spielständen oder Veröffentlichungswegen gezielt die betroffenen Pfade und das Verhalten.
- Prüfe bei freigegebenen Änderungen am Spiel Datenabhängigkeiten, bestehende Spielstände und referenzierte Assets. Sichere freigegebene Originalgrafiken. Für das separate Animationslabor gilt der in [VISUAL_DESIGN](docs/VISUAL_DESIGN.md#animationskonzept-schritt-116) festgehaltene Isolationsumfang.
- Freigegebene Konzepte werden nur nach Entscheidung der Projektinhaberin geändert. Kennzeichne technische Fragen und fehlende Konzeptwerte als offen.
- Kostenpflichtige Dienste erfordern eine ausdrückliche Freigabe.
- Fasse zusammengehörige Änderungen in einem Pull Request zusammen. Nenne Änderungen, durchgeführte Prüfungen, aufgetretene Fehler und relevante Einschränkungen kurz im PR. Zusätzliche Berichte oder Wiederholungstests sind nur bei konkretem Bedarf sinnvoll.
- Merges, Veröffentlichungen und Änderungen von Zugriffsrechten benötigen eine ausdrückliche Freigabe für die jeweilige Handlung.
