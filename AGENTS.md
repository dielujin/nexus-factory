# Arbeitsregeln für NEXUS Factory

> **Phase 2 · Zur Übernahme freigegeben am 11. Dezember 2026.** Der Pull Request liegt zur unabhängigen Kontrolle vor. Die Freigabe zur Übernahme umfasst keinen Merge.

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

- **Chat:** Konzeptplanung, Entscheidungen und unabhängige Prüfung. Die Projektinhaberin erteilt Freigaben.
- **Codex:** technische Implementierung und technische Prüfung auf Grundlage freigegebener Anforderungen.
- **Work:** umfangreiche Bestandsaufnahmen und Dokumentationsarbeiten.

## Änderungen und Prüfung

- Die Projektinhaberin hat das korrigierte Dokumentationspaket zur Übernahme auf dem Phase-2-Branch freigegeben. Die ursprünglichen Nutzerfreigaben bleiben für die Konzeptentscheidungen maßgeblich. Eine spätere ausdrückliche Entscheidung ersetzt eine frühere für denselben Gegenstand.
- Historische Vorschauen, v0.22 und ältere Notizen sind Referenzen für ihren jeweiligen Entwicklungsstand. Verwende sie für die Rekonstruktion und Kompatibilitätsprüfung.
- Halte Regeln im zuständigen Fachdokument und verlinke darauf. Erfasse neue oder geänderte Freigaben mit Originalquelle im Entscheidungsregister. Markiere Unbekanntes als offen und kennzeichne Beispielwerte ausdrücklich.
- Trenne Konzeptfreigabe, Umsetzung und Prüfnachweis. Dokumentiere für Prüfungen den untersuchten Stand und die tatsächliche Prüfmethode.
- Prüfe bei freigegebenen Änderungen am Spiel Datenabhängigkeiten, bestehende Spielstände und referenzierte Assets. Sichere freigegebene Originalgrafiken. Für das separate Animationslabor gilt der in [VISUAL_DESIGN](docs/VISUAL_DESIGN.md#animationskonzept-schritt-116) festgehaltene Isolationsumfang.
- Freigegebene Konzepte werden nur nach Entscheidung der Projektinhaberin geändert. Kennzeichne technische Fragen und fehlende Konzeptwerte als offen.
- Kostenpflichtige Dienste erfordern eine ausdrückliche Freigabe.
- Arbeite bei genehmigten Repository-Änderungen in einem kontrollierten Entwicklungsbranch auf festgelegter Basis. Dokumentiere Umfang und Prüfergebnisse im Pull Request. Lege den PR zur unabhängigen Qualitätskontrolle vor und warte auf die endgültige Freigabe.
- Merges, Veröffentlichungen und Änderungen von Zugriffsrechten benötigen eine ausdrückliche Freigabe für die jeweilige Handlung.
- Die aktuelle Freigabe deckt ausschließlich die elf Dokumentationsdateien im Phase-2-Pull-Request ab. Weitere Repository-Änderungen, Archivierung, Implementierung und Veröffentlichung brauchen den in der [Roadmap](docs/ROADMAP.md) ausgewiesenen gesonderten Auftrag.
