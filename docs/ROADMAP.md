# Roadmap und Freigabegrenzen

> **Phase 2 abgeschlossen.** [PR #3](https://github.com/dielujin/nexus-factory/pull/3) wurde am 11. Dezember 2026 gemergt. Archivierung, Bereinigung und Funktionsprüfung sind im gemeinsamen Konsolidierungs-PR zusammengefasst.

**Maßgeblich für** die Abfolge und Abnahme der Arbeiten. Der [Projektstatus](PROJECT_STATUS.md) hält fest, was bereits umgesetzt oder geprüft wurde.

| Phase | Umfang und Freigabe |
|---|---|
| 1 · Bestandsaufnahme | Abgeschlossen und von der Projektinhaberin akzeptiert. Statischer Bericht zum geprüften Commit. |
| 2 · Verbindliche Projektdokumentation | Abgeschlossen. Elf Dokumente nach unabhängiger Kontrolle und ausdrücklicher Merge-Freigabe über PR #3 übernommen. |
| 3–5 · Gemeinsamer Abschluss | v0.22 spielbar erhalten, alte Vorschauen im Git-Basiscommit sichern, das Repository bereinigen und die Einstiege kurz prüfen. Der gemeinsame PR wartet auf Merge-Freigabe. |

## Verbindliche Entwicklungsreihenfolge

1. **Repository-Konsolidierung abschließen.** Den gemeinsamen PR für Archivierung, Bereinigung, Dokumentation und Funktionsprüfung nach Freigabe mergen.
2. **Mitarbeiterporträts abschließen und übernehmen.** Die acht freigegebenen Originale zuordnen und übernehmen. Ezra und Elara fertigstellen, einzeln freigeben und danach ergänzen. [Porträtstand](EMPLOYEES.md)
3. **Animationslabor entwickeln und prüfen.** Separater Auftrag und Entwicklungsbranch. Prüfe die betroffene Technik und Gestaltung im Pull Request. [Animationsumfang](VISUAL_DESIGN.md#animationskonzept-schritt-116)
4. **Benutzeroberflächen fertigstellen.** Gebäudemenüs, Mitarbeiter, Handel und Forschung mit den freigegebenen Gestaltungsreferenzen bis zur UI-Abnahme ausarbeiten. Interaktive Vorschauen können mit Testdaten arbeiten.
5. **Spielmechaniken implementieren und prüfen.** Erst nach den vorangehenden Schritten freigegebene Zielmechaniken umsetzen und gemeinsam abnehmen. Dazu zählen Produktion und Lager, Handel, Automatisierung, Forschung und Offline-Fortschritt. Die Spielstandstrategie ist Teil der Vorbereitung für diese Umsetzung.

Technische Vorplanung darf früher stattfinden. Dazu gehören die Untersuchung stabiler IDs, die Spielstandstrategie, Abhängigkeiten und Abnahmeszenarien. Eine vorgezogene Implementierung von Spielmechaniken ist nicht freigegeben. Jeder Umsetzungsschritt braucht seinen eigenen Auftrag.

## Prüfung und Merge

Der Prüfaufwand folgt den [Arbeitsregeln](../AGENTS.md#änderungen-und-prüfung). Für die Konsolidierung zählen der auffindbare historische Stand, funktionierende Einstiege, unveränderte Labore und Originalgrafiken sowie die getrennte Spielstandstrategie. Der Merge braucht eine ausdrückliche Freigabe. Dabei ist zu berücksichtigen, dass ein Merge nach `main` GitHub Pages automatisch veröffentlichen kann.
