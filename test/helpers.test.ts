import { describe, expect, it } from "vitest";
import {
  buildEntitySignature,
  collectTrackedEntities,
  getStubConfig,
  normalizeConfig,
  parseSchemaJson,
} from "../src/helpers";

describe("normalizeConfig", () => {
  it("hydrates the default preset and tracked entities", () => {
    const config = normalizeConfig(getStubConfig());

    expect(config.components.length).toBeGreaterThan(0);
    expect(config.connections.length).toBeGreaterThan(0);

    const tracked = collectTrackedEntities(config);
    expect(tracked).toContain("sensor.heat_pump_supply");
    expect(tracked).toContain("binary_sensor.heat_pump_active");
  });

  it("rejects an empty custom schema", () => {
    expect(() =>
      normalizeConfig({
        type: "custom:phac-visulizer-card",
        preset: "custom",
        components: [],
        connections: [],
      }),
    ).toThrow();
  });

  it("parses a valid custom schema JSON payload", () => {
    const parsed = parseSchemaJson(
      JSON.stringify({
        components: [
          {
            id: "tank",
            kind: "tank",
            label: "Buffer",
            x: 10,
            y: 10,
            width: 20,
            height: 40,
          },
        ],
        connections: [
          {
            id: "line",
            points: [
              { x: 5, y: 20 },
              { x: 10, y: 20 },
            ],
          },
        ],
      }),
      getStubConfig(),
    );

    expect(parsed.preset).toBe("custom");
    expect(parsed.components?.[0]?.id).toBe("tank");
  });
});

describe("buildEntitySignature", () => {
  it("captures relevant entity updates", () => {
    const before = buildEntitySignature(
      {
        states: {
          "sensor.test": {
            entity_id: "sensor.test",
            state: "20",
            attributes: { unit_of_measurement: "°C" },
          },
        },
      },
      ["sensor.test"],
    );
    const after = buildEntitySignature(
      {
        states: {
          "sensor.test": {
            entity_id: "sensor.test",
            state: "21",
            attributes: { unit_of_measurement: "°C" },
          },
        },
      },
      ["sensor.test"],
    );

    expect(before).not.toBe(after);
  });
});
