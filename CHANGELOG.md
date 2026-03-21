# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.3.0] - 2026-03-21

### Added

- Added a standalone visual SHK designer as a web app with drag-and-drop component placement, live connection routing and live card preview.
- Added optional Home Assistant entity loading via `/api/states`, so entities can be selected from loaded HA state IDs instead of being typed manually.
- Added JSON and YAML export from the designer into valid `custom:phac-visulizer-card` configurations.
- Added build output for the designer under `dist/designer/` so it can be hosted as a static web app, including inside Home Assistant under `/local/`.

## [0.2.0] - 2026-03-21

### Added

- Expanded the SHK component set with dedicated oil, gas, pellet and log boiler visuals plus underfloor heating, hydraulic separators, freshwater stations and chimney symbols.
- Added new ready-made presets for oil boiler, gas condensing, pellet buffer and logwood plus pellet hybrid systems.
- Introduced configurable component `metrics` arrays so tanks and storages can show only the measurement points you configure, for example top and bottom or top, middle, bottom and charge percentage.
- Added a form-based editor for components, storage metrics and connections so typical layouts can be created without editing raw JSON.

### Changed

- Refined the design to align more closely with Home Assistant theme variables while staying compatible with different HA themes.

## [0.1.1] - 2026-03-21

### Changed

- Hardened GitHub Actions workflows by opting JavaScript-based actions into the Node 24 runtime ahead of the announced Node 20 deprecation.

## [0.1.0] - 2026-03-21

### Added

- Initial production-ready HACS Lovelace custom card release for animated SHK/HVAC schematics.
- Lit + TypeScript implementation with reusable components, animated flow paths, theme-aware styling and preset-driven layouts.
- Strict config validation, runtime missing-entity handling, efficient state tracking and lightweight card editor.
- English and German documentation, release workflows, dependency automation and unit tests.
