# Maschinen, Materialien und Fortschritt

> **Phase 2 abgeschlossen.** [PR #3](https://github.com/dielujin/nexus-factory/pull/3) wurde am 11. Dezember 2026 gemergt. Archivierung, Bereinigung und Funktionsprüfung sind im gemeinsamen Konsolidierungs-PR zusammengefasst.

**Maßgeblich für** die zehn Maschinen, ihre Ausgaben, Zuordnung der Grafik-Dateistämme und den Maschinenfortschritt. [Belege M01–M04](DECISIONS.md#maschinen-und-materialien)

## Verbindlich freigegebener Katalog

Jeder Maschinentyp hat genau ein Gebäude. Die Spielentscheidung für Variante 3 sah Ausbau am vorhandenen Standort vor. Die separate Entscheidung zu sichtbaren Ausbauvarianten steht unten. Jede Zeile enthält einen Maschinentyp und sein Zielerzeugnis. Die Reihenfolge innerhalb der Industrie bildet die Produktionskette ab. Die drei Industrien haben zunächst jeweils eine eigene Rohstoffquelle und können eigenständig Einnahmen erzielen. Eine spätere Vernetzung durch Forschung und Sektoren ist als langfristige Richtung gewählt. Die Koloniezentrale ist das elfte Gebäude und erzeugt keine Materialien.

| Industrie | Maschine | Erzeugnis | Maschinen-Dateistamm | Material-Dateistamm |
|---|---|---|---|---|
| Metall | Plasmabohrer | Titanerz | plasmabohrer | titanerz |
| Metall | Induktionsofen | Titanbarren | induktionsofen | titanbarren |
| Metall | Plattenpresse | Titanplatten | plattenpresse | titanplatten |
| Kristall | Kristallextraktor | Rohkristalle | kristallextraktor | rohkristalle |
| Kristall | Kristallraffinerie | Reinkristalle | kristallraffinerie | reinkristalle |
| Kristall | Kernassembler | Energiekerne | kernassembler | energiekerne |
| Chemie | Lithiumförderer | Lithiumerz | lithiumfoerderer | lithiumerz |
| Chemie | Chemiewerk | Lithiumkonzentrat | chemiewerk | lithiumkonzentrat |
| Chemie | Elektrolytfabrik | Elektrolyt | elektrolytfabrik | elektrolyt |
| Forschung | Forschungslabor | Forschungspunkte (FP) | forschungslabor | Inline-SVG im Materiallabor |

Die gewünschte Progressionskurve lässt jedes spätere Material auf Grundstufe länger dauern als das vorherige, auch über Industriegrenzen hinweg. Rohkristalle folgen damit auf Titanplatten. Verbesserungen können die Produktionszeit verkürzen. Frühes Titanerz soll sich langfristig schnell produzieren lassen, Elektrolyt bleibt deutlich aufwendiger.

## Vorläufiger Produktionsstand aus Schritt 5

Die erste Tabelle im Chat enthielt Rezeptvorschläge sowie Level-1-Raten. Danach verlangte die Projektinhaberin längere Produktionszeiten für jedes weitere Material. Die Antwort legte dafür eine neue Beispielstaffel vor. Die anschließende Zustimmung („Ja so siehts erstmal gut aus … Balancing kann man dann später noch genauer machen“) akzeptiert den überarbeiteten Entwurf **vorläufig**. Die ursprünglichen Mengen werden als vorläufige Arbeitsgrundlage mitgeführt. Eine separate Freigabe der Rezeptzahlen oder eine spätere Änderung dieser Mengen ist im zugänglichen Verlauf nicht belegt. Die erste Ratenspalte ist historisch und durch die spätere Beispielstaffel als Arbeitsgrundlage ersetzt. [Beleg M03](DECISIONS.md#maschinen-und-materialien)

| Erzeugnis | Ursprünglicher Rezeptvorschlag | Erste Rate (Stück/s) | Spätere vorläufige Zeit (s/Stück) |
|---|---|---:|---:|
| Titanerz | Förderung ohne Materialverbrauch | 2 | 1 |
| Titanbarren | 2 Titanerz → 1 Titanbarren | 1 | 2 |
| Titanplatten | 2 Titanbarren → 1 Titanplatte | 0,5 | 4 |
| Rohkristalle | Förderung ohne Materialverbrauch | 3 | 8 |
| Reinkristalle | 3 Rohkristalle → 1 Reinkristall | 1 | 15 |
| Energiekerne | 2 Reinkristalle → 1 Energiekern | 0,5 | 30 |
| Lithiumerz | Förderung ohne Materialverbrauch | 2 | 60 |
| Lithiumkonzentrat | 2 Lithiumerz → 1 Lithiumkonzentrat | 1 | 120 |
| Elektrolyt | 3 Lithiumkonzentrat → 1 Elektrolyt | 0,33 | 240 |

Die erste Ratenrechnung für Elektrolyt war gerundet. Die Tabelle rekonstruiert keine Rate für Forschungspunkte, weil diese Staffel nur Materialien enthielt. Die einstige Abstimmung der Durchsätze bezog sich auf die ersten Raten. Mit den späteren Zeiten ist eine dauerhaft voll ausgelastete Kette auf Level 1 nicht belegt.

## Vorläufig freigegeben

Maschinenlevel mit besonderen Erweiterungen (Variante C) werden als Fortschrittsmodell erprobt. Das Grundlevel erhöht Geschwindigkeit und Speicher. Besondere Erweiterungen an Levelschwellen und Massenupgrades gehören zum vorläufigen Entwurf. Das unterscheidet sich von den früher verworfenen MK-I–III-Maschinengenerationen. Die freigegebenen Upgrade-Effekte visualisieren einen Levelwechsel im Animationslabor. Das legt keine Spielwerte für Level und Erweiterungen fest.

## Offen und zurückgestellt

- **Offen** sind die endgültige Abnahme der Rezeptmengen und Produktionszeiten, Kostenkurven, Levelschwellen, konkrete Erweiterungen und spätere kettenübergreifende Rezepte. Die langfristige Vernetzung der Industrien ist eine Entwurfsrichtung.
- **Zurückgestellt** sind sichtbare bauliche Ausbauvarianten. Die bestehenden Level-1-Bilder bleiben die Referenz. [Grafik und Animation](VISUAL_DESIGN.md)
- **Ersetzt** sind der alte 14er-Katalog, die drei alten FP-Einrichtungen und frühere Ketten mit Chiprohlingen, Mikrochips, Prozessorkernen, Quarz, Energiezellen oder Treibstoff. Der derzeitige Zielumfang steht in der Tabelle. Eine spätere Rückkehr einzelner Inhalte braucht eine eigene Entscheidung.

[Materialfluss und Lager](ECONOMY.md) · [Personalzuordnung](EMPLOYEES.md) · [FP-Erzeugung](RESEARCH.md)
