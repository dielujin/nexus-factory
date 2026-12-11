# Entscheidungsregister und Originalquellen

> **Phase 2 abgeschlossen.** [PR #3](https://github.com/dielujin/nexus-factory/pull/3) wurde am 11. Dezember 2026 gemergt. Archivierung, Bereinigung und Funktionsprüfung sind im gemeinsamen Konsolidierungs-PR zusammengefasst.

Dieses Register ordnet jede maßgebliche Entscheidung dem Fachdokument und dem ursprünglichen Beleg zu. Die UUID benennt den Nutzerturn im [Nexus Chat](chatgpt-conversation://6b19ebc2-73e0-83ed-8054-a7ed89136e7f). Der Text vor der UUID ist ein Suchanker aus der Nachricht oder eine kurze Beschreibung. Bei knappen Zustimmungen enthält der umgebende Gesprächsabschnitt den bestätigten Vorschlag. Für Phase 2 stammt die Beauftragung aus der Nachricht unmittelbar nach dem akzeptierten Phase-1-Bericht im aktuellen Chat.

## Status und Beleggrenzen

| Status | Bedeutung |
|---|---|
| Verbindlich freigegeben | Ausdrückliche Entscheidung für den bezeichneten Umfang. |
| Vorläufig freigegeben | Zur Erprobung oder als Gestaltungsreferenz gewählt. Offene Details behalten ihren Status. |
| Implementiert | Im referenzierten technischen Stand vorhanden. |
| Geprüft | Mit benannter Methode an einem bezeichneten Stand überprüft. |
| Offen | Kein abschließender Beleg für die Entscheidung oder Detailfestlegung. |
| Zurückgestellt | Für einen späteren Schritt vorgesehen. |
| Verworfen oder ersetzt | Historischer Entwurf, dessen Gültigkeit für den Zielstand durch spätere Entscheidungen endete. |

Freigabe, Implementierung und Prüfung können gleichzeitig verschiedene Ausprägungen haben. Die letzten beiden stehen mit ihrer Reichweite im [Projektstatus](PROJECT_STATUS.md). Technische Folgeaufträge konkretisieren eine Freigabe und werden hier als solche belegt. Chat-Anhänge standen im abrufbaren Verlauf teilweise nur als Platzhalter zur Verfügung.

## Spiel und Einstieg

| ID | Status und Entscheidung | Originalbelege |
|---|---|---|
| G01 | **Verbindlich freigegeben.** Webapp bleibt die Plattform, Kernumbau konzentriert sich auf Maschinen, Mitarbeiter und Forschung. Spätere Systeme **zurückgestellt**. [GAME_DESIGN](GAME_DESIGN.md) | „Ich möchte erstmal nur Maschinen, Personal und die Forschung behalten“ (37a1f3a5-f484-4903-8dd5-fe73dc23ab1f)<br>„bleiben wir erstmal bei der Webapp“ (5f5a9485-8924-4f55-81de-9b9d63b13326) |
| G02 | **Verbindlich freigegeben.** Gebäude sichtbar, gesperrte grau mit Schloss. Nur der Plasmabohrer ist zum Start freigeschaltet. Zeitpunkt des Zugangs zum ersten Verkauf **offen**. [GAME_DESIGN](GAME_DESIGN.md) | „wenn schon alle vorher da stehen aber eben ausgegraut“ (20821f14-e7d4-4911-8a5c-2bc016e69fea)<br>„dann wäre einfach nur der Bohrer da“ (0e790991-2263-4ee1-b698-747c068be466). Der bestätigte Laborstand sperrt zunächst die Zentrale. [PR #1](https://github.com/dielujin/nexus-factory/pull/1) |
| G03 | **Verbindlich freigegeben.** Metall zuerst, weitere Industrie durch Forschung. Textarme Bedienung. [GAME_DESIGN](GAME_DESIGN.md) | „Auf jeden Fall B“ (53e9dfd2-a02d-423e-940f-6bfd79eed5de)<br>„so wenig Schrift wie möglich“ (68fc3182-2bc4-4891-87c2-8e96fe5b4a80) |
| G04 | **Historisch ausdrücklich freigegeben.** Export und Import von Spielständen in v0.13, im historischen v0.22 weiterhin vorhanden. Ziel-Freigabe des neuen Formats und Migration **offen**. [GAME_DESIGN](GAME_DESIGN.md#spielstandfunktionen) | „Spielstand exportieren und importieren“ im ausdrücklichen Auftrag zu v0.13 (1d2bffa6-151a-40a3-bcae-3a1eeb0f4274). [Code v0.22](https://github.com/dielujin/nexus-factory/blob/03fe99b7d7adf5173457a54c10a3fa5c51f377d3/index.html#L69-L72) |

## Maschinen und Materialien

| ID | Status und Entscheidung | Originalbelege |
|---|---|---|
| M01 | **Verbindlich freigegeben.** Drei zunächst unabhängige Produktionsketten, zehn Maschinen einschließlich Forschung, neun Materialien und FP. Langfristig Vernetzung über Forschung und Sektoren. [MACHINES](MACHINES.md) | „Eher A, B und D langfristig“ (cf91b339-9229-464a-bb5a-2a8f6a9508f1)<br>„Ja machen wir weiter“ bei den Produktionsketten (85c2e818-ee3c-4000-8140-8bbefbc68a47)<br>„ich meinte schon die 10“ (768128ba-84d0-4fc4-86cd-7c96ce4c80d7)<br>Vollständige Freigabe PR #1 (285e513c-902a-49b8-8984-6d8636210106)<br>Vollständige Freigabe PR #2 (60d741fb-ee16-434b-913e-c0124bf30cfa) |
| M02 | **Verbindlich freigegeben.** Ein Gebäude je Maschinentyp mit Fortschritt durch Ausbau. **Vorläufig freigegeben:** allgemeines Maschinenlevel plus besondere Erweiterungen und Massenupgrades. [MACHINES](MACHINES.md) | „Variante 3 ist gut“ im Vergleich der Maschinenanzahl (3158c428-a155-43b3-a850-a1e05b007a18)<br>„probieren mal C aus“ bei Maschinenupgrades (b0d122d8-9c79-492f-9bd1-944ca1196d4e) |
| M03 | **Verbindlich freigegeben.** Produktionsdauer steigt auf Grundstufe mit jedem Folgematerial. **Vorläufig freigegeben:** überarbeiteter Zeitentwurf nach der folgenden Zustimmung mit Balancingvorbehalt. Ursprüngliche Rezeptmengen bleiben vorläufige Arbeitswerte ohne separate Zahlenfreigabe. Erste Raten **ersetzt**, endgültige Werte **offen**. [MACHINES](MACHINES.md) | Ursprüngliche Rezepte und erste Raten im Antwortturn zu Schritt 5 (85c2e818-ee3c-4000-8140-8bbefbc68a47)<br>„es soll pro neuem Material immer länger dauern“ und Antwortturn mit neuer Staffel (50c7f610-471f-4ac8-bed5-c709e9c05b15)<br>„Balancing kann man dann später noch genauer machen“ (ff20d5de-2e37-459c-926c-840d79727a9e) |
| M04 | Sichtbare bauliche Ausbauvarianten **zurückgestellt**, frühere MK-Generationen und Alt-Katalog **ersetzt**. [MACHINES](MACHINES.md) | „Ich glaube wir lassen das einfach weg“ zu Schritt 11.2 (2c3244b2-b521-41c9-9cf5-950307d358f0)<br>Spätere Animationsfreigabe mit visuellen Levelwechseln (bf010a7a-d0e4-42fb-84c8-eb1bd6570727). Der ursprüngliche MK-Verzicht steht in Turn 3e736a2e-d4c7-4cd9-8b67-370c01ee4c58. |

## Wirtschaft

| ID | Status und Entscheidung | Originalbelege |
|---|---|---|
| E01 | **Verbindlich freigegeben.** Maschineninterne Lager und automatischer Stopp/Wiederanlauf. [ECONOMY](ECONOMY.md) | „Version 2 besser“ (380e4903-aad1-423b-a9a2-cae6ae7a45c9)<br>„sobald ihr Lager wieder Platz hat“ (7c395d0e-4d58-470d-bca7-6856a4aa1c1e) |
| E02 | **Verbindlich freigegeben.** Galaktische Handelsbörse, zuerst manuell und später kontinuierliche Lieferverträge mit einstellbarer Liefermenge innerhalb eines ausbaubaren Limits. [ECONOMY](ECONOMY.md) | „kontinuierlicher Lieferung … 1 und 3“ (d3bf57bd-a218-4469-a209-9dfbd6a6bdb2)<br>„kombiniere B und C“ (963970da-77f9-487e-92fd-f20f5ce7e095) |
| E03 | **Verbindlich freigegeben.** Feste Preise je Material, gleicher Preis für beide Verkaufskanäle, Weiterverarbeitung vor Verkauf. Manuelle Priorität, Mindestbestandsregler und schwankende Preise **ersetzt**. Die Präzisierung im Antwortturn streicht den Regler und behält Liefermenge und Vertragslevel. [ECONOMY](ECONOMY.md) | „einheitlichen Preis“ und „Weiterverarbeitung immer den Vorrang“ (2466c64b-03e9-48ab-83df-800ba2dca267)<br>Anschließende Annahme der noch offenen Währungs- und Offline-Regeln (8ef8e1a0-770c-4cfe-a6d7-2649e1eaa58f) |
| E04 | **Verbindlich freigegeben.** CR und FP, acht Stunden Offline-Fortschritt mit späterer Forschungserweiterung. Die Zustimmung umfasst den Vorschlag mit 12, 24 und 48 Stunden als **Beispielen**. Feste Stufen und Knoten bleiben **offen**. [ECONOMY](ECONOMY.md) | Variante B nennt „beispielsweise 12, 24 oder 48 Stunden“ (2a08a205-2634-4c35-b2b3-c2125fb7823f). Die letzte Vorlage wiederholt „beispielsweise 12, 24 und 48 Stunden“ (2466c64b-03e9-48ab-83df-800ba2dca267). Darauf folgt „Offline Produktion und die Währung kannst du so übernehmen“ (8ef8e1a0-770c-4cfe-a6d7-2649e1eaa58f) |
| E05 | Exportstation und alte Vertragsbelohnungen **ersetzt**. Spätere Verträge beibehalten, exakte Freischaltung **offen**. [ECONOMY](ECONOMY.md) | „erst später … Vielleicht auch als Forschung“ (344aa5f6-c372-4bbe-bfe8-142c07e4202f)<br>Spätere Wahl von Börse und kontinuierlicher Lieferung (d3bf57bd-a218-4469-a209-9dfbd6a6bdb2). Der Antwortturn zum ersten Beleg bezeichnet Sektor 2 als Vorschlag. |

## Mitarbeiter

| ID | Status und Entscheidung | Originalbelege |
|---|---|---|
| P01 | **Verbindlich freigegeben.** Einmalige Einstellung und Automatisierung. Boni und Level **ersetzt**, individuell zugeordnete Artefakte **zurückgestellt**. [EMPLOYEES](EMPLOYEES.md) | „ich möchte Version 4 … das machen wir aber noch nicht rein“ (c9c02b66-a24c-47d7-9282-9e5bef8bf9e2) |
| P02 | **Verbindlich freigegeben.** Individualisierte Personalkarten A. [EMPLOYEES](EMPLOYEES.md) | „Ich finde A gut … Namen“ (010b483f-88d9-4b17-a900-2d5bb8c9442d)<br>„Jap sehr gut“ zur personalisierten Fassung (fda3767a-9211-49e4-a64c-58b141b70331) |
| P03 | **Verbindlich freigegeben.** Zehn Beschäftigte, Berufe und Maschinenzuordnungen. [EMPLOYEES](EMPLOYEES.md) | „Ich genehmige folgende Spezialisierungen“ (91976ffb-ec0a-4f15-a43c-9b40b857801b) |
| P04 | **Verbindlich freigegeben.** Charakterkonzept und Kael als Stilreferenz. [EMPLOYEES](EMPLOYEES.md) | „vollständige Charakterkonzept mit vier Menschen, drei Aliens und drei Cyborgs“ (ca8753e6-9b50-4405-bcf2-c3481e4741a7)<br>„diesen Pixelart-Stil verbindlich“ (fff2d4a0-50f3-4f63-82db-60972e7c0ff0) |
| P05 | **Verbindlich freigegeben.** Erste fünf individuelle Porträts. [EMPLOYEES](EMPLOYEES.md) | Kael, überarbeitete Fassung (fff2d4a0-50f3-4f63-82db-60972e7c0ff0)<br>Rhea, korrigierte Fassung (6b255d72-0464-486b-b4c1-9dae8591684d)<br>Atlas (fa0e1a69-4474-4599-9bbb-e46ac31bc491)<br>Lyra (6310eb8e-447a-489a-ba67-7303d6e58c63)<br>Nova (61979173-681f-437c-b5bb-fa99c1898c57) |
| P06 | **Verbindlich freigegeben.** Drei weitere Porträts. [EMPLOYEES](EMPLOYEES.md) | Jax (d1424135-9491-47b0-bcfd-797435d91a4b)<br>Kian (ae85456c-e9c1-427a-bb3c-78b74a9f183c)<br>Mara, überarbeitete Fassung (43ca2807-8da9-4d1c-8806-9f48651a9819) |
| P07 | **Offen.** Ezra-Korrektur und Elara-Bildfreigabe, acht Originaldateien noch zu übernehmen. [EMPLOYEES](EMPLOYEES.md) | „deutlich sichtbares kybernetisches Schläfenimplantat“ (54abc9ba-0d7b-46e4-97e4-13a13e027f8c). Der nachfolgende Chatabschnitt vertagt beide Bilder. |

## Forschung

| ID | Status und Entscheidung | Originalbelege |
|---|---|---|
| R01 | **Vorläufig freigegeben.** Eigenständige FP-Erzeugung, spätere Materialanalyse, laufende FP-Investition und erforschbare Warteschlange. [RESEARCH](RESEARCH.md) | Antwortturn mit vorgeschlagener Forschungskombination (963970da-77f9-487e-92fd-f20f5ce7e095)<br>„Deine vorgeschlagene Kombination finde ich am Besten“ (2a08a205-2634-4c35-b2b3-c2125fb7823f) |
| R02 | **Vorläufig freigegeben.** Sternenkarte V3 mit bebilderten Knoten und Details bei Auswahl. [RESEARCH](RESEARCH.md) | „dass es dort Bilder sind“ (b0ae372c-d548-4b6c-9cf2-860b9f99d910)<br>„Wir bleiben auf jeden Fall bei der sternenkarte“ (ac381206-1213-463b-89eb-3a997679fbe2)<br>„würde das so vorerst freigeben“ (ae783857-4810-4e0a-bf8a-715988a52bbe) |
| R03 | Zielbaum und Freischaltwerte **offen**, drei alte FP-Gebäude **ersetzt**. [RESEARCH](RESEARCH.md) | M01 und R01. |

## Grafik und Animation

| ID | Status und Entscheidung | Originalbelege |
|---|---|---|
| V01 | **Verbindlich freigegeben.** Zehn finale Level-1-Maschinengrafiken, klar unterscheidbare Maschinenformen. [VISUAL_DESIGN](VISUAL_DESIGN.md) | „die drei Kristall Maschinen dringend eindeutig unterscheiden“ (acd0fb00-806a-4785-aee3-71573a79a138)<br>„gestalte sie neu“ (302c82a1-3f2a-48d6-ac00-5128843eba22)<br>„Jap“ zur finalen Zehnerauswahl (a078a443-c4c7-4890-9af2-a501f996fc65) |
| V02 | **Verbindlich freigegeben.** Terraforming-Kolonie C, finales Maschinenlabor mit Position des Lithiumförderers. [VISUAL_DESIGN](VISUAL_DESIGN.md) | „Jap C“ (ad6f2011-2f65-4824-970e-65b225fc41fb)<br>„Oh ja das sieht gut aus“ (bdb48de0-ce8f-40f0-b28b-6b0f419087d7)<br>„einschließlich der neuen Lithiumförderer-Position vollständig frei“ (285e513c-902a-49b8-8984-6d8636210106). [PR #1](https://github.com/dielujin/nexus-factory/pull/1) |
| V03 | **Verbindlich freigegeben.** Gebäudenavigation und minimale Daueranzeigen. Seitennavigation **ersetzt**. [VISUAL_DESIGN](VISUAL_DESIGN.md) | „auf das Labor klicken … für Mitarbeiter … auf das Gebäude in der Mitte“ (13639769-0649-4d1c-9b38-400922f8d7ee)<br>„Jap finde ich gut“ zum Bedienkonzept (518d878b-7f29-40a5-b703-6dd57383b568) |
| V04 | **Verbindlich freigegeben.** Neun neue Symbole, bisheriges FP-SVG und Materiallabor. [VISUAL_DESIGN](VISUAL_DESIGN.md) | „alle, außer das Forschungspunkte Symbol anpassen“ (874e9c99-61f7-4f3a-94ac-b22638a81218)<br>„Energiekern Version 2 endgültig freigegeben“ (a12281eb-a49c-41b5-bb5c-015c043396ff)<br>„Lithiumkonzentrat Version 2 endgültig freigegeben“ (763c1ba6-5cd7-4e49-81c1-f51adfedd1a4)<br>„Elektrolyt endgültig freigegeben“ (2cf86d18-b88b-4b11-aa91-694032f628e1)<br>PR #2 vollständig freigegeben (60d741fb-ee16-434b-913e-c0124bf30cfa). [PR #2](https://github.com/dielujin/nexus-factory/pull/2) |
| V05 | **Verbindlich freigegeben.** Materialfluss C im Maschinenmenü. Produktionsdeck C war **vorläufig freigegeben** und wurde als Gesamtnavigation **ersetzt**. [VISUAL_DESIGN](VISUAL_DESIGN.md) | „Jap C is super“ (54157007-b408-4853-aae6-e55fd0e63244)<br>„Wir bleiben vorerst bei C“ zur Hauptoberfläche (8cf49ace-b756-4373-bb74-09a6dcb38c28)<br>Spätere Gebäudenavigation (518d878b-7f29-40a5-b703-6dd57383b568) |
| V06 | Aufbewahrte Referenzen für Expedition C und Sektorroute C, funktional **zurückgestellt**. Vorläufige Wahl ist in den Repository-Notizen dokumentiert. Die exakten ursprünglichen ausdrücklichen Nutzerturns für beide Varianten waren im gelesenen Chat nicht eindeutig rekonstruierbar. [VISUAL_DESIGN](VISUAL_DESIGN.md) | „Alles andere möchte ich später machen“ (37a1f3a5-f484-4903-8dd5-fe73dc23ab1f). [Zeitgenössische Designnotizen](https://github.com/dielujin/nexus-factory/blob/03fe99b7d7adf5173457a54c10a3fa5c51f377d3/DESIGN_NOTES.md) |
| V07 | **Verbindlich freigegeben.** Vollständiges Animationskonzept und separates Labor. [VISUAL_DESIGN](VISUAL_DESIGN.md) | „B – Ausgewogen“ und Auswahl der acht Effektarten (8c433155-35ff-4c7c-849e-b73ab9c0f6b8)<br>„Ich genehmige das vollständige Animationskonzept“ (bf010a7a-d0e4-42fb-84c8-eb1bd6570727). Ausführlicher Folgeauftrag im selben Turn, Assistentennachricht f027c393-b92f-4e6f-86f0-9821f3a75c47. |
| V08 | Umsetzung des Animationslabors für die Konsolidierung **zurückgestellt**. [ROADMAP](ROADMAP.md) | „im Repository ist noch sehr vieles so wie es vorher war“ (5045cf31-0781-4ad8-80c6-c0adc77093e6)<br>„beginne mit der Konsolidierung“ (1f3aaa48-b4f7-42d8-9bf3-6ca54a392ea4). Die Antworten ordnen den Animationsauftrag nach der Bestandsklärung ein. |

## Konsolidierungsfreigabe

Die Projektinhaberin hat den Phase-1-Prüfbericht angenommen und anschließend die elf Entwürfe samt Korrekturlauf beauftragt. Am 11. Dezember 2026 hat sie im Auftrag „NEXUS Factory – Abschluss Phase 2“ ausdrücklich die Übernahme der elf Dateien aus `NEXUS-Phase-2-Korrekturlauf.zip` auf `docs/consolidation-phase-2` und die Erstellung eines Pull Requests genehmigt. Abgeglichen wurde `main` auf `03fe99b7d7adf5173457a54c10a3fa5c51f377d3`. Anschließend wurde der finale PR-Diff unabhängig geprüft. Diese Freigabe umfasst keinen Merge und keine Veröffentlichung. Der Merge erhielt später eine eigene ausdrückliche Freigabe und ist über PR #3 dokumentiert. Die späteren Phasen in der [Roadmap](ROADMAP.md) sind Ablaufvorschläge.

## Korrekturlauf der Phase 2

| ID | Freigabe und Quellen | Maßgebliche Stelle |
|---|---|---|
| W01 | Der aktuelle Korrekturauftrag bestätigt die Zuständigkeiten und Grenzen. Der frühere Umgebungsvergleich erläutert die Rollen (fddd252a-46e8-4eb3-889f-961bbeaa1225). Der Animationsauftrag enthält die technischen Branch-, PR-, Kosten- und Veröffentlichungsgrenzen (bf010a7a-d0e4-42fb-84c8-eb1bd6570727). Die Merge-Freigaben für die zwei Labore wurden einzeln erteilt, siehe V02 und V04. | [AGENTS](../AGENTS.md#zuständigkeiten) |
| W02 | Der aktuelle Korrekturauftrag bestätigt die Entwicklungsreihenfolge. Der frühere Plan führt Porträts (11.5), Animation (11.6) und UI (11.7) im Antwortturn zur Ökonomie-Freigabe (8ef8e1a0-770c-4cfe-a6d7-2649e1eaa58f). Die technische Vorplanung darf früher beginnen. | [ROADMAP](ROADMAP.md#verbindliche-entwicklungsreihenfolge) |

## Gemeinsamer Konsolidierungsabschluss

Die Projektinhaberin hat Archivierung, Bereinigung und kurze Funktionsprüfung in einem gemeinsamen Pull Request beauftragt. v0.22 bleibt als einzige spielbare historische Seite erhalten. Die alten Vorschauen und Designnotizen werden über den [Basiscommit und das Referenzmanifest](../archive/README.md) erschlossen. Die Hauptseite wird zur temporären Projektübersicht. Ein zusätzlicher Git-Tag ist vorgesehen. Beide aktiven Labore und alle 42 Bilddateien bleiben bytegleich. Historisches und zukünftiges Spiel verwenden getrennte Schlüssel. Die Migration ist zurückgestellt. Quelle ist der [Nexus Chat](chatgpt-conversation://6b19ebc2-73e0-83ed-8054-a7ed89136e7f) sowie der anschließende Auftrag zum gemeinsamen Abschluss im Work-Chat.
