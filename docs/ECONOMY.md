# Wirtschaft, Lager und Offline-Fortschritt

> **Phase 2 abgeschlossen.** [PR #3](https://github.com/dielujin/nexus-factory/pull/3) wurde am 11. Dezember 2026 gemergt. Archivierung, Bereinigung und Funktionsprüfung sind im gemeinsamen Konsolidierungs-PR zusammengefasst.

**Maßgeblich für** Bestände, Zuteilung, Handel, Währungen und Offline-Fortschritt. [Belege E01–E05](DECISIONS.md#wirtschaft)

## Verbindlich freigegeben

### Maschineninterne Lager

Jede produzierende Maschine besitzt einen internen Speicher für ihr Erzeugnis. Bei vollem Lager stoppt die Produktion. Nach Entnahme läuft sie gemäß ihrem Betriebszustand weiter. Weiterverarbeitende Maschinen entnehmen das benötigte Material automatisch. Weiterverarbeitung hat stets Vorrang vor Verkauf. Bei knapper Versorgung liefert der Vertrag den verbleibenden Überschuss. Die Zuordnung konkurrierender Verbraucher innerhalb der Weiterverarbeitung oder zwischen Forschung und Weiterverarbeitung ist offen.

### Galaktische Handelsbörse und Lieferverträge

Am Anfang werden Materialien manuell an der Börse verkauft. Kontinuierliche Lieferverträge kommen später hinzu. Die gewünschte Liefermenge ist innerhalb der Vertragskapazität einstellbar. Vertragsupgrades erhöhen die maximale Liefermenge. Pro Material gilt ein eigener fester Stückpreis, identisch für manuellen Verkauf und Vertrag. Abgerechnet wird nur die tatsächlich gelieferte Menge. Bei zu wenig Überschuss drosselt der Vertrag die Lieferung ohne Strafzahlung.

### Währungen und Abwesenheit

Die erste Version verwendet Credits (CR) und Forschungspunkte (FP). Das anfängliche Offline-Fenster beträgt acht Stunden und kann später durch Forschung erweitert werden. Die ausdrückliche Zustimmung galt dem so formulierten Vorschlag mit **12, 24 und 48 Stunden als Beispielen**. Eine verbindliche Folge dieser drei Stufen oder entsprechende Forschungsknoten wurden dabei nicht festgelegt. [Beleg E04](DECISIONS.md#wirtschaft) Automatisierte Maschinen, Weiterverarbeitung, freigeschaltete Lieferverträge und aktive Forschung folgen im Offline-Fenster den aktiven Regeln und Lagergrenzen. Maschinen ohne eingestellte Mitarbeiter arbeiten während der Abwesenheit nicht weiter. Für die Darstellung des Fortschritts gilt das [Animationskonzept](VISUAL_DESIGN.md#animationskonzept-schritt-116).

## Offen

Lagerkapazitäten und deren Steigerung, Stückpreise, Vertragsstufen und Lieferlimits, technische Abrechnung, konkrete Vertragsfreischaltung, Zugriff auf den ersten Verkauf und die endgültige Ausgestaltung der Offline-Forschungsstufen.

## Ersetzt oder verworfen

- Zentrallager, speicherlose Durchsatzwirtschaft und herkömmliche Exportstation sind ältere Modelle. „Interplanetarer Handel“ in Sektor 2 war ein Vorschlag, der keinen fixen Freischaltpunkt begründet.
- Schwankende Marktpreise, unterschiedliche Vertragspreise, einstellbarer Mindestbestand und frei einstellbare Materialpriorität wurden durch feste Preise und die automatische Reihenfolge ersetzt. Die einstellbare Liefermenge bleibt Teil des Vertragsmodells.
