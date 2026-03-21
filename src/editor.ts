import { LitElement, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { CARD_EDITOR_NAME } from "./const";
import { getPresetStub } from "./presets";
import { normalizeConfig, parseSchemaJson, toSchemaJson } from "./helpers";
import { localize } from "./localization";
import { cardStyles } from "./styles";
import type { HomeAssistant, PHACCardConfig, PresetId } from "./types";

@customElement(CARD_EDITOR_NAME)
export class PhacVisulizerEditor extends LitElement {
  public static styles = cardStyles;

  @property({ attribute: false }) public hass?: HomeAssistant;

  @state() private _config?: PHACCardConfig;

  @state() private _schema = "";

  @state() private _error?: string;

  public setConfig(config: PHACCardConfig): void {
    this._config = config;
    this._schema = toSchemaJson(normalizeConfig(config));
    this._error = undefined;
  }

  protected render() {
    if (!this._config) {
      return html``;
    }

    return html`
      <div class="editor">
        <div class="editor-grid">
          ${this.renderInput(
            "title",
            localize("editorTitle", this._config.language, this.hass),
            this._config.title ?? "",
          )}
          ${this.renderInput(
            "subtitle",
            localize("editorSubtitle", this._config.language, this.hass),
            this._config.subtitle ?? "",
          )}
          ${this.renderSelect(
            "language",
            localize("editorLanguage", this._config.language, this.hass),
            this._config.language ?? "system",
            [
              [
                "system",
                localize(
                  "editorLanguageSystem",
                  this._config.language,
                  this.hass,
                ),
              ],
              [
                "en",
                localize(
                  "editorLanguageEnglish",
                  this._config.language,
                  this.hass,
                ),
              ],
              [
                "de",
                localize(
                  "editorLanguageGerman",
                  this._config.language,
                  this.hass,
                ),
              ],
            ],
          )}
          ${this.renderSelect(
            "theme_mode",
            localize("editorTheme", this._config.language, this.hass),
            this._config.theme_mode ?? "auto",
            [
              [
                "auto",
                localize("editorThemeAuto", this._config.language, this.hass),
              ],
              [
                "light",
                localize("editorThemeLight", this._config.language, this.hass),
              ],
              [
                "dark",
                localize("editorThemeDark", this._config.language, this.hass),
              ],
            ],
          )}
          ${this.renderInput(
            "aspect_ratio",
            localize("editorAspectRatio", this._config.language, this.hass),
            this._config.aspect_ratio ?? "16 / 9",
          )}
          ${this.renderInput(
            "min_card_height",
            localize("editorMinHeight", this._config.language, this.hass),
            String(this._config.min_card_height ?? 420),
            "number",
          )}
          ${this.renderPresetSelect()}
        </div>

        <div class="switch-row">
          ${this.renderCheckbox(
            "show_legend",
            localize("editorShowLegend", this._config.language, this.hass),
            this._config.show_legend ?? true,
          )}
          ${this.renderCheckbox(
            "flow_animation",
            localize("editorAnimateFlow", this._config.language, this.hass),
            this._config.flow_animation ?? true,
          )}
        </div>

        <button type="button" @click=${this.loadSelectedPreset}>
          ${localize("editorLoadPreset", this._config.language, this.hass)}
        </button>

        <div class="field">
          <label for="schema"
            >${localize(
              "editorSchema",
              this._config.language,
              this.hass,
            )}</label
          >
          <textarea
            id="schema"
            .value=${this._schema}
            @input=${this.onSchemaInput}
            @change=${this.applySchema}
          ></textarea>
          <div class="hint">
            ${localize("editorSchemaHelp", this._config.language, this.hass)}
          </div>
          ${this._error
            ? html`<div class="hint error-text">${this._error}</div>`
            : null}
        </div>
      </div>
    `;
  }

  private renderInput(
    key: keyof PHACCardConfig,
    label: string,
    value: string,
    type = "text",
  ) {
    return html`
      <div class="field">
        <label for=${String(key)}>${label}</label>
        <input
          id=${String(key)}
          type=${type}
          .value=${value}
          @change=${(event: Event) =>
            this.updateScalar(
              key,
              (event.target as HTMLInputElement).value,
              type,
            )}
        />
      </div>
    `;
  }

  private renderSelect(
    key: keyof PHACCardConfig,
    label: string,
    value: string,
    options: Array<[string, string]>,
  ) {
    return html`
      <div class="field">
        <label for=${String(key)}>${label}</label>
        <select
          id=${String(key)}
          .value=${value}
          @change=${(event: Event) =>
            this.updateScalar(key, (event.target as HTMLSelectElement).value)}
        >
          ${options.map(
            ([optionValue, optionLabel]) =>
              html`<option value=${optionValue}>${optionLabel}</option>`,
          )}
        </select>
      </div>
    `;
  }

  private renderPresetSelect() {
    if (!this._config) {
      return null;
    }

    const language = this._config.language;

    return this.renderSelect(
      "preset",
      localize("editorPreset", language, this.hass),
      this._config.preset ?? "heat_pump_hybrid",
      [
        [
          "heat_pump_hybrid",
          localize("presetHeatPumpHybrid", language, this.hass),
        ],
        ["buffer_core", localize("presetBufferCore", language, this.hass)],
        ["custom", localize("presetCustom", language, this.hass)],
      ],
    );
  }

  private renderCheckbox(
    key: keyof PHACCardConfig,
    label: string,
    checked: boolean,
  ) {
    return html`
      <label class="switch">
        <input
          type="checkbox"
          .checked=${checked}
          @change=${(event: Event) =>
            this.updateBoolean(key, (event.target as HTMLInputElement).checked)}
        />
        <span>${label}</span>
      </label>
    `;
  }

  private updateScalar(
    key: keyof PHACCardConfig,
    value: string,
    type = "text",
  ) {
    if (!this._config) {
      return;
    }

    const normalizedValue =
      type === "number" ? Number(value || 0) : value === "" ? undefined : value;

    this.updateConfig({
      ...this._config,
      [key]: normalizedValue,
    });
  }

  private updateBoolean(key: keyof PHACCardConfig, value: boolean) {
    if (!this._config) {
      return;
    }

    this.updateConfig({
      ...this._config,
      [key]: value,
    });
  }

  private onSchemaInput(event: Event) {
    this._schema = (event.target as HTMLTextAreaElement).value;
  }

  private applySchema() {
    if (!this._config) {
      return;
    }

    try {
      const schema = parseSchemaJson(this._schema, this._config);
      this._error = undefined;
      this.updateConfig({
        ...this._config,
        ...schema,
      });
    } catch (error) {
      this._error =
        error instanceof Error
          ? error.message
          : localize("editorInvalidJson", this._config.language, this.hass);
    }
  }

  private loadSelectedPreset = () => {
    if (
      !this._config ||
      !this._config.preset ||
      this._config.preset === "custom"
    ) {
      return;
    }

    const preset = getPresetStub(
      this._config.preset as Exclude<PresetId, "custom">,
    );
    this.updateConfig({
      ...this._config,
      ...preset,
    });
  };

  private updateConfig(nextConfig: PHACCardConfig) {
    const normalized = normalizeConfig(nextConfig);

    this._config = {
      ...nextConfig,
      components: normalized.components,
      connections: normalized.connections,
      annotations: normalized.annotations,
      header_badges: normalized.header_badges,
    };
    this._schema = toSchemaJson(normalized);

    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "phac-visulizer-card-editor": PhacVisulizerEditor;
  }
}
