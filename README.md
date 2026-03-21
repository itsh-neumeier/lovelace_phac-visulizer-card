# PHAC Visulizer Card

Production-ready HACS Lovelace custom card for visualizing SHK/HVAC system schematics with animated fluid flows, clear state surfaces and responsive layouts.

![PHAC Visulizer overview](./screenshots/overview.svg)

## Features

- Native Home Assistant Lovelace custom card built with Lit and TypeScript
- HACS-ready repository structure with reproducible `dist/` build output
- Animated hot, cold, mixed and auxiliary flow paths with efficient state-driven updates
- Preset-based quick start plus fully custom YAML schema for components, connections, annotations and header badges
- Extended SHK component spectrum for heat pumps, oil boilers, gas boilers, pellet boilers, log boilers, underfloor heating, hydraulic separators, freshwater stations and chimney paths
- Configurable storage metrics so tanks can show only the configured points, for example top and bottom or top, middle, bottom and charge %
- Safe config validation in `setConfig()` and mirrored editor validation
- Form-based editor for components, storage metrics and connections, with JSON kept as an advanced fallback
- Standalone visual designer web app with drag-and-drop, HA entity loading and export to card YAML/JSON
- Responsive desktop, tablet and mobile rendering
- Light and dark mode support with stronger alignment to Home Assistant theme variables
- Friendly handling for missing entities, `unknown` and `unavailable` states
- English and German documentation

## Installation

### HACS

1. Open HACS.
2. Add this repository as a custom repository with category `Dashboard`.
3. Install `PHAC Visulizer Card`.
4. Restart Home Assistant.
5. Add the resource if Home Assistant does not do it automatically:

```yaml
url: /hacsfiles/lovelace_phac-visulizer-card/lovelace_phac-visulizer-card.js
type: module
```

### Manual installation

1. Download `lovelace_phac-visulizer-card.js` from the latest GitHub release.
2. Copy it to `/config/www/lovelace_phac-visulizer-card/`.
3. Add the Lovelace resource:

```yaml
url: /local/lovelace_phac-visulizer-card/lovelace_phac-visulizer-card.js
type: module
```

4. Restart Home Assistant.

### Standalone designer hosting

The repository now also ships a standalone designer web app in `dist/designer/`.

You can host it in Home Assistant by copying the built designer folder to:

```text
/config/www/phac-visulizer-designer/
```

Then open:

```text
/local/phac-visulizer-designer/index.html
```

If you open it from within Home Assistant, loading entities from the same HA instance usually works without a long-lived token. For remote or standalone usage, you can provide a token in the designer UI.

## Quick start

### Preset-based card

```yaml
type: custom:phac-visulizer-card
title: Hybrid heating plant
subtitle: Solar, DHW, buffer and heat pump
preset: heat_pump_hybrid
theme_mode: auto
background_style: aurora
show_legend: true
flow_animation: true
min_card_height: 460
```

### Compact buffer layout

```yaml
type: custom:phac-visulizer-card
title: Buffer overview
preset: buffer_core
background_style: grid
aspect_ratio: 4 / 3
```

### Pellet + buffer layout

```yaml
type: custom:phac-visulizer-card
title: Pellet plant
preset: pellet_buffer
theme_mode: auto
```

### Log wood + pellet hybrid

```yaml
type: custom:phac-visulizer-card
title: Biomass hybrid plant
preset: logwood_pellet_hybrid
background_style: aurora
```

### Custom schema

```yaml
type: custom:phac-visulizer-card
title: Custom SHK scheme
preset: custom
components:
  - id: tank
    kind: tank
    label: Buffer
    subtitle: 500 l
    x: 32
    y: 18
    width: 18
    height: 52
    accent: mixed
    metrics:
      - entity: sensor.buffer_top_temp
        label: Top
        precision: 1
        unit: degC
      - entity: sensor.buffer_mid_temp
        label: Middle
        precision: 1
        unit: degC
      - entity: sensor.buffer_bottom_temp
        label: Bottom
        precision: 1
        unit: degC
      - entity: sensor.buffer_charge_level
        label: Charge
        precision: 0
        unit: "%"
  - id: generator
    kind: block
    label: Heat source
    x: 8
    y: 30
    width: 16
    height: 18
    accent: hot
    primary:
      entity: sensor.generator_temp
      label: Supply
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
    text: Outside
    binding:
      entity: sensor.outdoor_temperature
      precision: 1
      unit: degC
```

## Configuration reference

| Option             | Type                                                                                                                          | Default            | Description                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| `title`            | string                                                                                                                        | preset title       | Card heading                                                                  |
| `subtitle`         | string                                                                                                                        | preset subtitle    | Secondary heading                                                             |
| `language`         | `system \| en \| de`                                                                                                          | `system`           | UI language for built-in labels and errors                                    |
| `theme_mode`       | `auto \| light \| dark`                                                                                                       | `auto`             | Force light/dark rendering or follow system preference                        |
| `background_style` | `aurora \| grid \| flat`                                                                                                      | `aurora`           | Background treatment                                                          |
| `aspect_ratio`     | string                                                                                                                        | `16 / 9`           | CSS aspect ratio of the diagram surface                                       |
| `min_card_height`  | number                                                                                                                        | `420`              | Minimum rendered height in pixels                                             |
| `show_legend`      | boolean                                                                                                                       | `true`             | Show flow legend row                                                          |
| `flow_animation`   | boolean                                                                                                                       | `true`             | Enable animated pipe traces                                                   |
| `preset`           | `heat_pump_hybrid \| buffer_core \| oil_boiler_classic \| gas_condensing \| pellet_buffer \| logwood_pellet_hybrid \| custom` | `heat_pump_hybrid` | Load a ready-made system layout or switch to custom schema                    |
| `components`       | array                                                                                                                         | preset/default     | Diagram nodes rendered as tanks, solar collectors, blocks, radiators and more |
| `connections`      | array                                                                                                                         | preset/default     | SVG pipe paths with optional live values and flow activation                  |
| `annotations`      | array                                                                                                                         | `[]`               | Free labels or additional sensor callouts                                     |
| `header_badges`    | array                                                                                                                         | preset/default     | Compact KPI badges shown in the header                                        |

### Component fields

| Field                              | Type                                                                                                                                                                                                                               | Required | Description                                                 |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------- |
| `id`                               | string                                                                                                                                                                                                                             | yes      | Unique identifier                                           |
| `kind`                             | `tank`, `solar`, `heat_pump`, `boiler`, `oil_boiler`, `gas_boiler`, `pellet_boiler`, `log_boiler`, `radiator`, `underfloor`, `manifold`, `hydraulic_separator`, `freshwater_station`, `chimney`, `pump`, `valve`, `block`, `label` | yes      | Visual component type                                       |
| `label`                            | string                                                                                                                                                                                                                             | yes      | Primary caption                                             |
| `subtitle`                         | string                                                                                                                                                                                                                             | no       | Secondary caption                                           |
| `x`, `y`, `width`, `height`        | number                                                                                                                                                                                                                             | yes      | Position and size in percentage of the 100x100 diagram grid |
| `accent`                           | `hot \| cold \| mixed \| neutral`                                                                                                                                                                                                  | no       | Accent and fill tone                                        |
| `state_entity`                     | string                                                                                                                                                                                                                             | no       | Entity used to mark a component as active                   |
| `metrics`                          | array                                                                                                                                                                                                                              | no       | Configurable metric list for tanks and any other component  |
| `primary`, `secondary`, `tertiary` | object                                                                                                                                                                                                                             | no       | Entity bindings rendered inside the component               |
| `rotation`                         | number                                                                                                                                                                                                                             | no       | Optional rotation in degrees                                |

### Metric / binding fields

| Field                 | Type   | Required | Description                                   |
| --------------------- | ------ | -------- | --------------------------------------------- |
| `entity`              | string | yes      | Entity ID                                     |
| `attribute`           | string | no       | Read an attribute instead of the state        |
| `label`               | string | no       | Display name in the component                 |
| `precision`           | number | no       | Decimal places for numeric values             |
| `unit`                | string | no       | Unit override, for example `degC`             |
| `thresholds.warning`  | number | no       | Marks the metric as warning above this value  |
| `thresholds.critical` | number | no       | Marks the metric as critical above this value |
| `unavailable_label`   | string | no       | Custom fallback text                          |

### Connection fields

| Field                | Type                              | Required | Description                                |
| -------------------- | --------------------------------- | -------- | ------------------------------------------ |
| `id`                 | string                            | yes      | Unique identifier                          |
| `points`             | array                             | yes      | At least two points, each with `x` and `y` |
| `medium`             | `hot \| cold \| mixed \| neutral` | no       | Pipe color family                          |
| `width`              | number                            | no       | Stroke width in SVG viewBox units          |
| `label`              | string                            | no       | Static label shown on the pipe             |
| `binding`            | object                            | no       | Live value shown on the pipe               |
| `flow.entity`        | string                            | no       | Entity driving animation                   |
| `flow.active_states` | string[]                          | no       | State values interpreted as flowing        |
| `flow.active_above`  | number                            | no       | Numeric activation threshold               |
| `flow.direction`     | `forward \| reverse`              | no       | Animation direction                        |

## Editor

The built-in card editor now covers common layout work without raw JSON:

- It safely edits common options such as title, language, theme, aspect ratio and legend/animation toggles.
- It can load preset schemas for heat pump, oil, gas, pellet and logwood plus pellet systems.
- It provides form-based editing for components, storage metrics and pipe connections.
- It keeps advanced JSON available only as a fallback for edge cases.

This keeps the editor practical for Home Assistant while preserving the full flexibility of YAML.

## Visual designer

The standalone designer is aimed at larger layouts and day-to-day schematic design:

- Drag and drop components on a free canvas outside the Lovelace editor constraints.
- Build connections visually between components with automatic orthogonal routing.
- Edit storage metrics such as top, middle, bottom and charge percentage without JSON.
- Load Home Assistant entities through the HA API and select them from inputs.
- Preview the actual card live while you design.
- Export ready-to-paste JSON and YAML card configurations.

Build output:

```text
dist/designer/index.html
```

## Performance notes

- The card tracks only entities referenced by components, connections, annotations and badges.
- Storage metrics are resolved and tracked only from the configured `metrics` list.
- `shouldUpdate()` compares a compact signature of relevant entities to avoid unnecessary re-renders during unrelated Home Assistant updates.
- Rendering is split into reusable helpers and keeps calculations lightweight.

## Troubleshooting

- `Invalid card configuration`: Check the schema shape, required `components` / `connections` fields and value types.
- Missing values inside the card: The card stays online and marks missing entities as `Entity missing`, `Unknown` or `Unavailable`.
- No JavaScript loaded: Verify that the Lovelace resource URL matches your installation path and that the latest release asset is in place.
- No flow animation: Confirm the `flow.entity` value and that it reaches one of the configured `active_states` or exceeds `active_above`.

## Development

```bash
npm install
npm run check
```

Build output is written to `dist/lovelace_phac-visulizer-card.js`.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).
