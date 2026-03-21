# PHAC Visulizer Card

Produktionsreife HACS Lovelace Custom Card zur Visualisierung von SHK/HKLS-Anlagenschemata mit animierten Fluidstroemen, klaren Statusflaechen und responsivem Layout.

![PHAC Visulizer Uebersicht](./screenshots/overview.svg)

## Features

- Native Home Assistant Lovelace Custom Card auf Basis von Lit und TypeScript
- HACS-kompatible Repository-Struktur mit reproduzierbarem `dist/`-Build
- Animierte heisse, kalte, gemischte und Hilfskreise mit effizienten, zustandsgetriebenen Updates
- Presets fuer den Schnellstart plus vollstaendig anpassbares YAML-Schema fuer Komponenten, Leitungen, Annotationen und Header-Badges
- Erweitertes SHK-Komponentenspektrum fuer Waermepumpe, Oelkessel, Gas-Brennwert, Pelletkessel, Scheitholzkessel, Fussbodenheizung, hydraulische Weiche, Frischwasserstation und Kaminpfad
- Frei konfigurierbare Speicher-Messpunkte, damit nur die benoetigten Werte angezeigt werden, z. B. oben/unten oder oben/mitte/unten plus Ladezustand in %
- Sichere Konfigurationsvalidierung in `setConfig()` und identische Validierung im Editor
- Formularbasierter Editor fuer Komponenten, Speicher-Messpunkte und Leitungen; JSON ist nur noch Fallback fuer Spezialfaelle
- Eigenstaendige visuelle Designer-Web-App mit Drag-and-drop, HA-Entity-Laden und Export nach YAML/JSON
- Responsives Verhalten fuer Desktop, Tablet und Mobile
- Light- und Dark-Mode-Unterstuetzung mit staerkerer Anlehnung an Home-Assistant-Theme-Variablen
- Freundliche Behandlung fuer fehlende Entities, `unknown` und `unavailable`
- Englische und deutsche Dokumentation

## Installation

### HACS

1. HACS oeffnen.
2. Dieses Repository als Custom Repository mit Kategorie `Dashboard` hinzufuegen.
3. `PHAC Visulizer Card` installieren.
4. Home Assistant neu starten.
5. Falls Home Assistant die Ressource nicht automatisch anlegt, diese Lovelace-Ressource hinzufuegen:

```yaml
url: /hacsfiles/lovelace_phac-visulizer-card/lovelace_phac-visulizer-card.js
type: module
```

### Manuelle Installation

1. `lovelace_phac-visulizer-card.js` aus dem neuesten GitHub Release herunterladen.
2. Nach `/config/www/lovelace_phac-visulizer-card/` kopieren.
3. Die Lovelace-Ressource einbinden:

```yaml
url: /local/lovelace_phac-visulizer-card/lovelace_phac-visulizer-card.js
type: module
```

4. Home Assistant neu starten.

### Standalone-Designer in Home Assistant hosten

Im Repository ist jetzt zusaetzlich ein eigenstaendiger Designer unter `dist/designer/` enthalten.

Du kannst ihn in Home Assistant hosten, indem du den gebauten Designer-Ordner nach

```text
/config/www/phac-visulizer-designer/
```

kopierst und dann diese URL aufrufst:

```text
/local/phac-visulizer-designer/index.html
```

Wenn der Designer innerhalb derselben Home-Assistant-Instanz geoeffnet wird, funktioniert das Laden der Entities in vielen Faellen direkt. Fuer externe Nutzung kann im Designer alternativ ein Long-Lived-Token eingetragen werden.

## Schnellstart

### Card mit Preset

```yaml
type: custom:phac-visulizer-card
title: Hybride Heizungsanlage
subtitle: Solar, Brauchwasser, Puffer und Waermepumpe
preset: heat_pump_hybrid
theme_mode: auto
background_style: aurora
show_legend: true
flow_animation: true
min_card_height: 460
```

### Kompakte Pufferansicht

```yaml
type: custom:phac-visulizer-card
title: Pufferspeicher
preset: buffer_core
background_style: grid
aspect_ratio: 4 / 3
```

### Pellet + Puffer

```yaml
type: custom:phac-visulizer-card
title: Pelletanlage
preset: pellet_buffer
theme_mode: auto
```

### Scheitholz + Pellet Hybrid

```yaml
type: custom:phac-visulizer-card
title: Biomasse-Hybridanlage
preset: logwood_pellet_hybrid
background_style: aurora
```

### Eigenes Schema

```yaml
type: custom:phac-visulizer-card
title: Eigenes SHK-Schema
preset: custom
components:
  - id: tank
    kind: tank
    label: Puffer
    subtitle: 500 l
    x: 32
    y: 18
    width: 18
    height: 52
    accent: mixed
    metrics:
      - entity: sensor.buffer_top_temp
        label: Oben
        precision: 1
        unit: degC
      - entity: sensor.buffer_mid_temp
        label: Mitte
        precision: 1
        unit: degC
      - entity: sensor.buffer_bottom_temp
        label: Unten
        precision: 1
        unit: degC
      - entity: sensor.buffer_charge_level
        label: Ladung
        precision: 0
        unit: "%"
  - id: generator
    kind: block
    label: Waermequelle
    x: 8
    y: 30
    width: 16
    height: 18
    accent: hot
    primary:
      entity: sensor.generator_temp
      label: Vorlauf
      precision: 1
      unit: degC
connections:
  - id: supply
    medium: hot
    width: 1.4
    points:
      - x: 24
        y: 38
      - x: 32
        y: 38
    binding:
      entity: sensor.generator_temp
      precision: 1
      unit: degC
    flow:
      entity: binary_sensor.generator_active
      active_states: [on]
  - id: return
    medium: cold
    width: 1.4
    points:
      - x: 32
        y: 56
      - x: 24
        y: 56
    flow:
      entity: binary_sensor.generator_active
      active_states: [on]
      direction: reverse
annotations:
  - id: outside
    x: 88
    y: 14
    text: Aussen
    binding:
      entity: sensor.outdoor_temperature
      precision: 1
      unit: degC
```

## Konfigurationsreferenz

| Option             | Typ                                                                                                                           | Default            | Beschreibung                                                        |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ------------------ | ------------------------------------------------------------------- |
| `title`            | string                                                                                                                        | Preset-Titel       | Ueberschrift der Card                                               |
| `subtitle`         | string                                                                                                                        | Preset-Untertitel  | Zweite Ueberschrift                                                 |
| `language`         | `system \| en \| de`                                                                                                          | `system`           | UI-Sprache fuer eingebaute Labels und Fehler                        |
| `theme_mode`       | `auto \| light \| dark`                                                                                                       | `auto`             | Hell/Dunkel erzwingen oder System folgen                            |
| `background_style` | `aurora \| grid \| flat`                                                                                                      | `aurora`           | Hintergrundstil                                                     |
| `aspect_ratio`     | string                                                                                                                        | `16 / 9`           | CSS-Seitenverhaeltnis der Diagrammflaeche                           |
| `min_card_height`  | number                                                                                                                        | `420`              | Mindesthoehe in Pixeln                                              |
| `show_legend`      | boolean                                                                                                                       | `true`             | Legendenzeile anzeigen                                              |
| `flow_animation`   | boolean                                                                                                                       | `true`             | Animierte Leitungs-Traces aktivieren                                |
| `preset`           | `heat_pump_hybrid \| buffer_core \| oil_boiler_classic \| gas_condensing \| pellet_buffer \| logwood_pellet_hybrid \| custom` | `heat_pump_hybrid` | Fertiges Layout laden oder eigenes Schema verwenden                 |
| `components`       | array                                                                                                                         | Preset/Default     | Diagrammkomponenten wie Speicher, Solarfeld, Bloecke oder Heizkreis |
| `connections`      | array                                                                                                                         | Preset/Default     | SVG-Leitungen mit optionalen Live-Werten und Flow-Aktivierung       |
| `annotations`      | array                                                                                                                         | `[]`               | Freie Labels oder zusaetzliche Sensorhinweise                       |
| `header_badges`    | array                                                                                                                         | Preset/Default     | Kompakte KPI-Badges im Header                                       |

### Komponentenfelder

| Feld                               | Typ                                                                                                                                                                                                                                | Pflicht | Beschreibung                                                             |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------ |
| `id`                               | string                                                                                                                                                                                                                             | ja      | Eindeutige Kennung                                                       |
| `kind`                             | `tank`, `solar`, `heat_pump`, `boiler`, `oil_boiler`, `gas_boiler`, `pellet_boiler`, `log_boiler`, `radiator`, `underfloor`, `manifold`, `hydraulic_separator`, `freshwater_station`, `chimney`, `pump`, `valve`, `block`, `label` | ja      | Visualisierungstyp                                                       |
| `label`                            | string                                                                                                                                                                                                                             | ja      | Primare Beschriftung                                                     |
| `subtitle`                         | string                                                                                                                                                                                                                             | nein    | Sekundaere Beschriftung                                                  |
| `x`, `y`, `width`, `height`        | number                                                                                                                                                                                                                             | ja      | Position und Groesse in Prozent auf dem 100x100-Diagrammraster           |
| `accent`                           | `hot \| cold \| mixed \| neutral`                                                                                                                                                                                                  | nein    | Akzent- und Fuellfarbe                                                   |
| `state_entity`                     | string                                                                                                                                                                                                                             | nein    | Entity zur Aktiv-Markierung einer Komponente                             |
| `metrics`                          | array                                                                                                                                                                                                                              | nein    | Frei konfigurierbare Messpunktliste fuer Speicher und andere Komponenten |
| `primary`, `secondary`, `tertiary` | object                                                                                                                                                                                                                             | nein    | Entity-Bindings im Inneren der Komponente                                |
| `rotation`                         | number                                                                                                                                                                                                                             | nein    | Optionale Rotation in Grad                                               |

### Messpunkt-/Binding-Felder

| Feld                  | Typ    | Pflicht | Beschreibung                                   |
| --------------------- | ------ | ------- | ---------------------------------------------- |
| `entity`              | string | ja      | Entity-ID                                      |
| `attribute`           | string | nein    | Attribut statt State lesen                     |
| `label`               | string | nein    | Anzeigename in der Komponente                  |
| `precision`           | number | nein    | Nachkommastellen fuer numerische Werte         |
| `unit`                | string | nein    | Unit-Override, z. B. `degC`                    |
| `thresholds.warning`  | number | nein    | Kennzeichnet Werte oberhalb davon als Warnung  |
| `thresholds.critical` | number | nein    | Kennzeichnet Werte oberhalb davon als kritisch |
| `unavailable_label`   | string | nein    | Eigener Fallback-Text                          |

### Leitungsfelder

| Feld                 | Typ                               | Pflicht | Beschreibung                             |
| -------------------- | --------------------------------- | ------- | ---------------------------------------- |
| `id`                 | string                            | ja      | Eindeutige Kennung                       |
| `points`             | array                             | ja      | Mindestens zwei Punkte mit `x` und `y`   |
| `medium`             | `hot \| cold \| mixed \| neutral` | nein    | Farbfamilie der Leitung                  |
| `width`              | number                            | nein    | Strichstaerke in SVG-ViewBox-Einheiten   |
| `label`              | string                            | nein    | Statisches Label an der Leitung          |
| `binding`            | object                            | nein    | Live-Wert an der Leitung                 |
| `flow.entity`        | string                            | nein    | Entity fuer die Animation                |
| `flow.active_states` | string[]                          | nein    | States, die als fliessend gelten         |
| `flow.active_above`  | number                            | nein    | Numerischer Schwellwert fuer Aktivierung |
| `flow.direction`     | `forward \| reverse`              | nein    | Animationsrichtung                       |

## Editor

Der eingebaute Card-Editor deckt typische Layout-Arbeit jetzt ohne JSON ab:

- Er bearbeitet sicher die gaengigen Optionen wie Titel, Sprache, Theme, Seitenverhaeltnis und Legend-/Animationsschalter.
- Er kann Preset-Schemas fuer Waermepumpe, Oel, Gas, Pellet und Scheitholz plus Pellet laden.
- Er bietet Formular-Editoren fuer Komponenten, Speicher-Messpunkte und Leitungen.
- Das erweiterte Diagramm-Schema bleibt nur als Fallback fuer Spezialfaelle sichtbar.

So bleibt der Editor in Home Assistant nutzbar, ohne die volle Flexibilitaet von YAML einzuschraenken.

## Visueller Designer

Der standalone Designer ist fuer groessere Layouts und echtes Schemadesign gedacht:

- Komponenten frei per Drag-and-drop auf einer offenen Canvas platzieren
- Leitungen visuell zwischen Komponenten anlegen, mit automatischem orthogonalen Routing
- Speicher-Messpunkte wie oben, mitte, unten und Ladung ohne JSON pflegen
- Home-Assistant-Entities ueber die HA-API laden und direkt aus Inputs auswaehlen
- Die echte Card live waehrend des Designs in einer Preview sehen
- Fertige JSON- und YAML-Konfigurationen exportieren

Build-Ausgabe:

```text
dist/designer/index.html
```

## Performance-Hinweise

- Die Card verfolgt nur Entities, die von Komponenten, Leitungen, Annotationen und Badges genutzt werden.
- Speicher-Messpunkte werden ausschliesslich aus der konfigurierten `metrics`-Liste gerendert und verfolgt.
- `shouldUpdate()` vergleicht nur eine kompakte Signatur relevanter Entities und vermeidet so unnoetige Re-Renders bei fremden HA-Updates.
- Das Rendering ist in wiederverwendbare Hilfsfunktionen aufgeteilt und haelt Berechnungen leichtgewichtig.

## Troubleshooting

- `Invalid card configuration`: Schemaform, Pflichtfelder `components` / `connections` und Datentypen pruefen.
- Fehlende Werte in der Card: Die Card bleibt stabil und markiert fehlende Entities als `Entity fehlt`, `Unbekannt` oder `Nicht verfuegbar`.
- Kein JavaScript geladen: Ressourcen-URL und Release-Artefakt pruefen.
- Keine Flow-Animation: `flow.entity` und die passenden `active_states` oder `active_above` pruefen.

## Entwicklung

```bash
npm install
npm run check
```

Die Build-Ausgabe liegt in `dist/lovelace_phac-visulizer-card.js`.

## Changelog

Siehe [CHANGELOG.md](./CHANGELOG.md).
