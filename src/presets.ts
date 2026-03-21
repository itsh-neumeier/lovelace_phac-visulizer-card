import type {
  ComponentConfig,
  ConnectionConfig,
  DiagramAnnotation,
  HeaderBadgeConfig,
  PresetId,
} from "./types";

interface PresetDefinition {
  components: ComponentConfig[];
  connections: ConnectionConfig[];
  annotations: DiagramAnnotation[];
  header_badges: HeaderBadgeConfig[];
  title: string;
  subtitle: string;
}

const heatPumpHybrid: PresetDefinition = {
  title: "Hybrid SHK Flow",
  subtitle: "Solar, buffer, DHW and heat pump in one animated scheme",
  header_badges: [
    {
      id: "supply",
      label: "Supply",
      tone: "hot",
      binding: {
        entity: "sensor.heat_pump_supply",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "return",
      label: "Return",
      tone: "cold",
      binding: {
        entity: "sensor.heat_pump_return",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "cop",
      label: "COP",
      tone: "mixed",
      binding: { entity: "sensor.heat_pump_cop", precision: 2 },
    },
  ],
  components: [
    {
      id: "solar",
      kind: "solar",
      label: "Solar field",
      subtitle: "Collector",
      x: 5,
      y: 10,
      width: 10,
      height: 18,
      accent: "hot",
      primary: {
        entity: "sensor.solar_collector_temp",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "dhw",
      kind: "tank",
      label: "Domestic hot water",
      subtitle: "300 l",
      x: 8,
      y: 56,
      width: 14,
      height: 28,
      accent: "mixed",
      primary: { entity: "sensor.dhw_top_temp", precision: 1, unit: "degC" },
      secondary: {
        entity: "sensor.dhw_bottom_temp",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "buffer",
      kind: "tank",
      label: "Buffer tank",
      subtitle: "800 l",
      x: 34,
      y: 36,
      width: 18,
      height: 48,
      accent: "mixed",
      primary: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" },
      secondary: {
        entity: "sensor.buffer_mid_temp",
        precision: 1,
        unit: "degC",
      },
      tertiary: {
        entity: "sensor.buffer_bottom_temp",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "manifold",
      kind: "manifold",
      label: "Hydraulic module",
      subtitle: "Mixing & pump group",
      x: 23,
      y: 27,
      width: 9,
      height: 18,
      accent: "neutral",
      primary: { entity: "sensor.solar_loop_temp", precision: 1, unit: "degC" },
    },
    {
      id: "radiator",
      kind: "radiator",
      label: "Heating circuit",
      subtitle: "Convectors",
      x: 66,
      y: 12,
      width: 16,
      height: 14,
      accent: "hot",
      primary: {
        entity: "sensor.heating_supply_temp",
        precision: 1,
        unit: "degC",
      },
      secondary: {
        entity: "sensor.heating_return_temp",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "boiler",
      kind: "boiler",
      label: "Boiler",
      subtitle: "Backup heat source",
      x: 74,
      y: 38,
      width: 14,
      height: 22,
      accent: "mixed",
      primary: { entity: "sensor.boiler_temp", precision: 1, unit: "degC" },
    },
    {
      id: "heatpump",
      kind: "heat_pump",
      label: "Heat pump",
      subtitle: "Monoblock",
      x: 73,
      y: 62,
      width: 21,
      height: 24,
      accent: "cold",
      primary: {
        entity: "sensor.heat_pump_supply",
        precision: 1,
        unit: "degC",
      },
      secondary: {
        entity: "sensor.heat_pump_return",
        precision: 1,
        unit: "degC",
      },
      tertiary: { entity: "sensor.heat_pump_cop", precision: 2 },
    },
  ],
  connections: [
    {
      id: "solar_hot",
      medium: "hot",
      width: 1.2,
      points: [
        { x: 14, y: 17 },
        { x: 30, y: 17 },
        { x: 30, y: 63 },
        { x: 34, y: 63 },
      ],
      flow: {
        entity: "binary_sensor.solar_pump_active",
        active_states: ["on"],
      },
    },
    {
      id: "solar_cold",
      medium: "cold",
      width: 1.2,
      points: [
        { x: 12, y: 27 },
        { x: 24, y: 27 },
        { x: 24, y: 75 },
        { x: 34, y: 75 },
      ],
      flow: {
        entity: "binary_sensor.solar_pump_active",
        active_states: ["on"],
        direction: "reverse",
      },
    },
    {
      id: "buffer_to_radiator",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 52, y: 44 },
        { x: 60, y: 44 },
        { x: 60, y: 19 },
        { x: 66, y: 19 },
      ],
      binding: {
        entity: "sensor.heating_supply_temp",
        precision: 1,
        unit: "degC",
      },
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
      },
    },
    {
      id: "radiator_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 82, y: 19 },
        { x: 97, y: 19 },
        { x: 97, y: 88 },
        { x: 52, y: 88 },
      ],
      binding: {
        entity: "sensor.heating_return_temp",
        precision: 1,
        unit: "degC",
      },
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
        direction: "reverse",
      },
    },
    {
      id: "boiler_supply",
      medium: "hot",
      width: 1.2,
      points: [
        { x: 52, y: 50 },
        { x: 66, y: 50 },
        { x: 66, y: 44 },
        { x: 74, y: 44 },
      ],
      flow: { entity: "binary_sensor.boiler_active", active_states: ["on"] },
    },
    {
      id: "boiler_return",
      medium: "cold",
      width: 1.2,
      points: [
        { x: 74, y: 54 },
        { x: 64, y: 54 },
        { x: 64, y: 72 },
        { x: 52, y: 72 },
      ],
      flow: {
        entity: "binary_sensor.boiler_active",
        active_states: ["on"],
        direction: "reverse",
      },
    },
    {
      id: "heatpump_supply",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 73, y: 72 },
        { x: 66, y: 72 },
        { x: 66, y: 58 },
        { x: 52, y: 58 },
      ],
      binding: {
        entity: "sensor.heat_pump_supply",
        precision: 1,
        unit: "degC",
      },
      flow: { entity: "binary_sensor.heat_pump_active", active_states: ["on"] },
    },
    {
      id: "heatpump_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 52, y: 78 },
        { x: 68, y: 78 },
        { x: 68, y: 84 },
        { x: 73, y: 84 },
      ],
      binding: {
        entity: "sensor.heat_pump_return",
        precision: 1,
        unit: "degC",
      },
      flow: {
        entity: "binary_sensor.heat_pump_active",
        active_states: ["on"],
        direction: "reverse",
      },
    },
    {
      id: "buffer_to_dhw_hot",
      medium: "hot",
      width: 1.1,
      points: [
        { x: 34, y: 62 },
        { x: 24, y: 62 },
        { x: 24, y: 67 },
        { x: 22, y: 67 },
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"],
      },
    },
    {
      id: "dhw_return",
      medium: "cold",
      width: 1.1,
      points: [
        { x: 22, y: 80 },
        { x: 32, y: 80 },
        { x: 32, y: 72 },
        { x: 34, y: 72 },
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"],
        direction: "reverse",
      },
    },
  ],
  annotations: [
    {
      id: "ambient",
      x: 92,
      y: 60,
      text: "Outdoor",
      binding: {
        entity: "sensor.outdoor_temperature",
        precision: 1,
        unit: "degC",
      },
      tone: "cold",
      align: "end",
    },
  ],
};

const bufferCore: PresetDefinition = {
  title: "Buffer overview",
  subtitle: "Compact storage and transfer layout",
  header_badges: [
    {
      id: "buffer_top",
      label: "Buffer top",
      tone: "hot",
      binding: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" },
    },
    {
      id: "buffer_bottom",
      label: "Buffer bottom",
      tone: "cold",
      binding: {
        entity: "sensor.buffer_bottom_temp",
        precision: 1,
        unit: "degC",
      },
    },
  ],
  components: [
    {
      id: "buffer",
      kind: "tank",
      label: "Buffer tank",
      subtitle: "Stratified storage",
      x: 38,
      y: 18,
      width: 24,
      height: 58,
      accent: "mixed",
      primary: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" },
      secondary: {
        entity: "sensor.buffer_mid_temp",
        precision: 1,
        unit: "degC",
      },
      tertiary: {
        entity: "sensor.buffer_bottom_temp",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "source",
      kind: "block",
      label: "Primary source",
      subtitle: "Heat generator",
      x: 10,
      y: 28,
      width: 18,
      height: 18,
      accent: "hot",
      primary: {
        entity: "sensor.primary_supply_temp",
        precision: 1,
        unit: "degC",
      },
    },
    {
      id: "load",
      kind: "radiator",
      label: "Consumer",
      subtitle: "Heating circuit",
      x: 72,
      y: 28,
      width: 16,
      height: 16,
      accent: "cold",
      primary: {
        entity: "sensor.heating_supply_temp",
        precision: 1,
        unit: "degC",
      },
    },
  ],
  connections: [
    {
      id: "source_supply",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 28, y: 35 },
        { x: 38, y: 35 },
      ],
      flow: {
        entity: "binary_sensor.primary_source_active",
        active_states: ["on"],
      },
    },
    {
      id: "source_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 38, y: 55 },
        { x: 28, y: 55 },
      ],
      flow: {
        entity: "binary_sensor.primary_source_active",
        active_states: ["on"],
        direction: "reverse",
      },
    },
    {
      id: "load_supply",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 62, y: 34 },
        { x: 72, y: 34 },
      ],
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
      },
    },
    {
      id: "load_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 72, y: 46 },
        { x: 62, y: 46 },
      ],
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
        direction: "reverse",
      },
    },
  ],
  annotations: [],
};

export const presetOptions: PresetId[] = [
  "heat_pump_hybrid",
  "buffer_core",
  "custom",
];

export const getPresetDefinition = (
  preset: PresetId,
): PresetDefinition | undefined => {
  switch (preset) {
    case "heat_pump_hybrid":
      return heatPumpHybrid;
    case "buffer_core":
      return bufferCore;
    default:
      return undefined;
  }
};

export const getPresetStub = (preset: Exclude<PresetId, "custom">) => {
  const definition = getPresetDefinition(preset);

  if (!definition) {
    throw new Error(`Unknown preset: ${preset}`);
  }

  return {
    preset,
    title: definition.title,
    subtitle: definition.subtitle,
    components: definition.components,
    connections: definition.connections,
    annotations: definition.annotations,
    header_badges: definition.header_badges,
  };
};
