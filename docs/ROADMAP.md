# Roadmap und Freigabegrenzen

> **Phase 2 · Zur Übernahme freigegeben am 11. Dezember 2026.** Der Pull Request liegt zur unabhängigen Kontrolle vor. Die Freigabe zur Übernahme umfasst keinen Merge.

**Maßgeblich für** die Abfolge und Abnahme der Arbeiten. Der [Projektstatus](PROJECT_STATUS.md) hält fest, was bereits umgesetzt oder geprüft wurde.

| Phase | Umfang und Freigabe |
|---|---|
| 1 · Bestandsaufnahme | Abgeschlossen und von der Projektinhaberin akzeptiert. Statischer Bericht zum geprüften Commit. |
| 2 · Verbindliche Projektdokumentation | Elf Dokumente zur Übernahme auf `docs/consolidation-phase-2` freigegeben. Unabhängige Kontrolle des Pull Requests und gesonderte Merge-Freigabe stehen aus. |
| 3 · Archivierung | Gesonderte Freigabe erforderlich. Historischen Prototyp v0.22 und ältere Vorschauen nachvollziehbar sichern. Eingehende Links, Einstieg, Veröffentlichungswege und Abhängigkeiten vor Verschiebungen prüfen. |
| 4 · Bereinigung | Vorschlag nach Archivfreigabe. Verzeichnisstruktur, Dokumentationsverweise und aktive Vorschauen konsolidieren. Vorhandene Originale und freigegebene Labore erhalten. |
| 5 · Qualitätskontrolle | Vorschlag nach Bereinigung. Unabhängige Kontrolle von Freigaben, Links, Assetzuordnung und Schutz der Altstände. |

## Verbindliche Entwicklungsreihenfolge

1. **Repository-Konsolidierung abschließen.** Dokumentationsfreigabe, gesonderte Archivierungsfreigabe, Bereinigung und Qualitätskontrolle nach der obigen Phasenfolge.
2. **Mitarbeiterporträts abschließen und übernehmen.** Die acht freigegebenen Originale zuordnen und übernehmen. Ezra und Elara fertigstellen, einzeln freigeben und danach ergänzen. [Porträtstand](EMPLOYEES.md)
3. **Animationslabor entwickeln und prüfen.** Separater Auftrag und Entwicklungsbranch. Prüfe Technik und Gestaltung und lege den offenen Pull Request unabhängig zur Abnahme vor. [Animationsumfang](VISUAL_DESIGN.md#animationskonzept-schritt-116)
4. **Benutzeroberflächen fertigstellen.** Gebäudemenüs, Mitarbeiter, Handel und Forschung mit den freigegebenen Gestaltungsreferenzen bis zur UI-Abnahme ausarbeiten. Interaktive Vorschauen können mit Testdaten arbeiten.
5. **Spielmechaniken implementieren und prüfen.** Erst nach den vorangehenden Schritten freigegebene Zielmechaniken umsetzen und gemeinsam abnehmen. Dazu zählen Produktion und Lager, Handel, Automatisierung, Forschung und Offline-Fortschritt. Die Spielstandstrategie ist Teil der Vorbereitung für diese Umsetzung.

Technische Vorplanung darf früher stattfinden. Dazu gehören die Untersuchung stabiler IDs, die Spielstandstrategie, Abhängigkeiten und Abnahmeszenarien. Eine vorgezogene Implementierung von Spielmechaniken ist nicht freigegeben. Jeder Umsetzungsschritt braucht seinen eigenen Auftrag.

## Checkliste für die GitHub-Übernahme

- [x] Befunde K-01 bis K-06 einarbeiten und ausdrückliche Freigabe für die Übernahme einholen. Die unabhängige Kontrolle des finalen PR-Diffs bleibt der letzte Prüfschritt vor einer gesonderten Merge-Freigabe.
- [x] Aktuellen Ziel-Commit und Dateibaum erfassen. Die elf Pfade mit dem geprüften Paket abgleichen und zwischenzeitliche Änderungen prüfen.
- [x] Im Übernahmeentwurf in allen elf Dateien den Entwurfshinweis durch den freigegebenen Dokumentationsstand ersetzen. README, AGENTS, ROADMAP, DECISIONS und PROJECT_STATUS auf die dann tatsächliche Phase, Freigabe und offenen Folgearbeiten prüfen.
- [x] Die Freigabe mit Prüfdatum und Quelle im Entscheidungsregister nachführen. Offene Konzeptpunkte weiterhin als offen kennzeichnen. Historischen Prüfstand und gegebenenfalls neuen Referenzstand eindeutig ausweisen.
- [x] Interne Links und Anker im Zielbaum, Freigabebelege und die einzige maßgebliche Quelle je Regel erneut prüfen.
- [ ] In einem kontrollierten Entwicklungsbranch einen Dokumentations-PR erstellen. Der Diff soll nur die genehmigten Dokumentationsänderungen enthalten.
- [ ] Den finalen PR-Diff unabhängig prüfen lassen. Den Merge erst nach ausdrücklicher Genehmigung ausführen und den gemergten Stand mit Commit-SHA und funktionierenden Einstiegen verifizieren.

## Abnahme vor Archivierung und Spielintegration

Für die Archivierung den Baseline-Commit, die betroffenen Pfade und funktionierende Referenzlinks nachweisen. Vor einem Eingriff ins Hauptspiel die Behandlung alter Speicherstände entscheiden und Beispiele für Import oder getrennte Aufbewahrung prüfen. Export und Import als historisch freigegebene Bestandsfunktionen getrennt von der Migration behandeln. [Spielstandfunktionen](GAME_DESIGN.md#spielstandfunktionen) Die spätere Spielabnahme deckt Start, volle Lager, Weiterverarbeitung vor Verkauf, gedrosselte Vertragserfüllung, Offline-Fortschritt und freigegebene Grafiken ab.
