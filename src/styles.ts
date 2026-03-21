import { css } from "lit";

export const cardStyles = css`
  :host {
    --phac-hot: #ff6b4a;
    --phac-cold: #36c4ff;
    --phac-mixed: #9d5cff;
    --phac-neutral: #8ea0b8;
    --phac-surface: rgba(8, 14, 23, 0.84);
    --phac-surface-strong: rgba(11, 18, 30, 0.94);
    --phac-border: rgba(255, 255, 255, 0.12);
    --phac-text-primary: #edf4ff;
    --phac-text-secondary: rgba(225, 236, 255, 0.7);
    --phac-font-family:
      "Segoe UI Variable", "Avenir Next", "Trebuchet MS", sans-serif;
    display: block;
  }

  :host([theme-mode="light"]) {
    --phac-surface: rgba(240, 245, 252, 0.92);
    --phac-surface-strong: rgba(252, 254, 255, 0.96);
    --phac-border: rgba(10, 20, 40, 0.08);
    --phac-text-primary: #16263d;
    --phac-text-secondary: rgba(22, 38, 61, 0.66);
  }

  ha-card {
    overflow: hidden;
    border: 1px solid var(--phac-border);
    background:
      radial-gradient(
        circle at 12% 18%,
        rgba(255, 113, 74, 0.18),
        transparent 28%
      ),
      radial-gradient(
        circle at 84% 14%,
        rgba(54, 196, 255, 0.18),
        transparent 30%
      ),
      radial-gradient(
        circle at 50% 80%,
        rgba(157, 92, 255, 0.16),
        transparent 30%
      ),
      linear-gradient(155deg, rgba(8, 14, 23, 0.98), rgba(17, 26, 41, 0.92));
    color: var(--phac-text-primary);
    font-family: var(--phac-font-family);
  }

  .theme-light ha-card {
    background:
      radial-gradient(
        circle at 12% 18%,
        rgba(255, 113, 74, 0.12),
        transparent 28%
      ),
      radial-gradient(
        circle at 84% 14%,
        rgba(54, 196, 255, 0.12),
        transparent 30%
      ),
      radial-gradient(
        circle at 50% 80%,
        rgba(157, 92, 255, 0.09),
        transparent 30%
      ),
      linear-gradient(
        155deg,
        rgba(240, 245, 252, 0.98),
        rgba(227, 236, 247, 0.92)
      );
  }

  .theme-flat ha-card {
    background: linear-gradient(
      180deg,
      rgba(12, 20, 32, 0.98),
      rgba(17, 26, 41, 0.96)
    );
  }

  .theme-grid ha-card {
    background:
      linear-gradient(180deg, rgba(8, 14, 23, 0.98), rgba(17, 26, 41, 0.96)),
      linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  }

  .shell {
    display: flex;
    flex-direction: column;
    gap: 14px;
    padding: 18px;
  }

  .header {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: flex-start;
    flex-wrap: wrap;
  }

  .headline {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .title {
    font-size: 1.2rem;
    font-weight: 700;
    letter-spacing: 0.01em;
  }

  .subtitle {
    color: var(--phac-text-secondary);
    font-size: 0.92rem;
  }

  .badge-row {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .badge {
    display: inline-flex;
    flex-direction: column;
    gap: 2px;
    min-width: 88px;
    padding: 10px 12px;
    border-radius: 14px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.08),
      rgba(255, 255, 255, 0.03)
    );
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }

  .badge-label {
    color: var(--phac-text-secondary);
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .badge-value {
    font-size: 1rem;
    font-weight: 700;
  }

  .diagram-shell {
    position: relative;
    min-height: var(--phac-min-height);
    aspect-ratio: var(--phac-aspect-ratio);
    border-radius: 22px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: linear-gradient(
      180deg,
      rgba(10, 17, 28, 0.55),
      rgba(12, 18, 28, 0.8)
    );
  }

  .panel-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
    background-size:
      8% 8%,
      8% 8%;
    opacity: 0.55;
    pointer-events: none;
  }

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .pipe-base {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.42;
    filter: drop-shadow(0 0 8px currentColor);
  }

  .pipe-core {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .pipe-trace {
    fill: none;
    stroke: rgba(255, 255, 255, 0.85);
    stroke-linecap: round;
    stroke-width: 0.28;
    stroke-dasharray: 0.8 2.2;
    opacity: 0;
  }

  .flowing .pipe-trace {
    opacity: 0.92;
    animation: phac-flow 1.7s linear infinite;
  }

  .reverse .pipe-trace {
    animation-direction: reverse;
  }

  .pipe-label rect,
  .annotation rect {
    fill: rgba(6, 10, 18, 0.75);
    stroke: rgba(255, 255, 255, 0.1);
    rx: 2;
    ry: 2;
  }

  .theme-light .pipe-label rect,
  .theme-light .annotation rect {
    fill: rgba(248, 251, 255, 0.88);
    stroke: rgba(10, 20, 40, 0.08);
  }

  .pipe-label text,
  .annotation text {
    fill: var(--phac-text-primary);
    font-size: 2.1px;
    font-weight: 600;
    font-family: var(--phac-font-family);
  }

  .components {
    position: absolute;
    inset: 0;
  }

  .component {
    position: absolute;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 8px;
    padding: 12px;
    border-radius: 18px;
    background:
      linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.12),
        rgba(255, 255, 255, 0.04)
      ),
      var(--phac-surface);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow:
      0 16px 30px rgba(0, 0, 0, 0.18),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
    overflow: hidden;
  }

  .component::before {
    content: "";
    position: absolute;
    inset: auto 0 0 0;
    height: 38%;
    background: linear-gradient(
      180deg,
      transparent,
      color-mix(in srgb, var(--tone-color) 35%, transparent)
    );
    opacity: 0.9;
    pointer-events: none;
  }

  .component.kind-tank {
    border-radius: 28px 28px 22px 22px;
  }

  .component.kind-solar {
    transform-origin: center;
    clip-path: polygon(18% 0%, 100% 0%, 82% 100%, 0% 100%);
  }

  .component.kind-radiator::after {
    content: "";
    position: absolute;
    top: 18%;
    left: 16%;
    right: 16%;
    height: 52%;
    background: repeating-linear-gradient(
      90deg,
      transparent 0,
      transparent 9%,
      color-mix(in srgb, var(--tone-color) 70%, white) 9%,
      color-mix(in srgb, var(--tone-color) 70%, white) 13%
    );
    border-radius: 12px;
    opacity: 0.55;
  }

  .component.kind-heat_pump::after {
    content: "";
    position: absolute;
    right: 12px;
    bottom: 12px;
    width: 46%;
    aspect-ratio: 1;
    background:
      radial-gradient(
        circle at center,
        rgba(255, 255, 255, 0.1) 0 18%,
        transparent 20%
      ),
      radial-gradient(
        circle at center,
        color-mix(in srgb, var(--tone-color) 60%, transparent) 0 58%,
        transparent 60%
      ),
      conic-gradient(
        from 0deg,
        rgba(255, 255, 255, 0.7),
        transparent 25%,
        rgba(255, 255, 255, 0.7) 50%,
        transparent 75%,
        rgba(255, 255, 255, 0.7)
      );
    border-radius: 50%;
    opacity: 0.56;
  }

  .component.kind-manifold::after,
  .component.kind-boiler::after,
  .component.kind-block::after {
    content: "";
    position: absolute;
    inset: 18%;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    opacity: 0.5;
  }

  .component.kind-label {
    background: transparent;
    border: none;
    box-shadow: none;
    padding: 0;
  }

  .component.kind-label::before,
  .component.kind-label::after {
    display: none;
  }

  .component.active {
    box-shadow:
      0 18px 36px rgba(0, 0, 0, 0.24),
      0 0 0 1px color-mix(in srgb, var(--tone-color) 40%, transparent),
      0 0 30px color-mix(in srgb, var(--tone-color) 30%, transparent);
  }

  .component-warning {
    border-color: rgba(255, 193, 7, 0.42);
  }

  .component-critical {
    border-color: rgba(239, 68, 68, 0.5);
  }

  .component-top {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .component-title {
    font-size: 0.94rem;
    font-weight: 700;
    line-height: 1.15;
  }

  .component-subtitle {
    color: var(--phac-text-secondary);
    font-size: 0.76rem;
  }

  .component-metrics {
    position: relative;
    z-index: 1;
    display: grid;
    gap: 4px;
  }

  .metric {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    align-items: baseline;
  }

  .metric-label {
    color: var(--phac-text-secondary);
    font-size: 0.72rem;
  }

  .metric-value {
    font-size: 0.84rem;
    font-weight: 700;
  }

  .severity-warning .metric-value {
    color: #ffd166;
  }

  .severity-critical .metric-value {
    color: #ff8b8b;
  }

  .legend {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.05);
    color: var(--phac-text-secondary);
    font-size: 0.78rem;
  }

  .legend-swatch {
    width: 18px;
    height: 4px;
    border-radius: 999px;
    background: var(--tone-color);
    box-shadow: 0 0 12px color-mix(in srgb, var(--tone-color) 55%, transparent);
  }

  .error {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .error-title {
    font-weight: 700;
  }

  .editor {
    display: grid;
    gap: 16px;
    padding: 16px;
    font-family: var(--phac-font-family);
  }

  .editor-grid {
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }

  .field {
    display: grid;
    gap: 6px;
  }

  .field label {
    font-size: 0.78rem;
    color: var(--secondary-text-color, #617087);
    font-weight: 600;
  }

  .field input,
  .field select,
  .field textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid rgba(120, 136, 161, 0.28);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color, #111);
    font: inherit;
  }

  .field textarea {
    min-height: 320px;
    resize: vertical;
    font-family: "Cascadia Code", "SFMono-Regular", Consolas, monospace;
    font-size: 0.84rem;
    line-height: 1.5;
  }

  .switch-row {
    display: flex;
    gap: 16px;
    flex-wrap: wrap;
  }

  .switch {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 0.86rem;
  }

  button {
    width: fit-content;
    padding: 10px 14px;
    border-radius: 999px;
    border: 1px solid rgba(120, 136, 161, 0.28);
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.98),
      rgba(240, 244, 250, 0.98)
    );
    color: #12233b;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .hint {
    color: var(--secondary-text-color, #617087);
    font-size: 0.8rem;
    line-height: 1.45;
  }

  .hint.error-text {
    color: #c62828;
  }

  @keyframes phac-flow {
    from {
      stroke-dashoffset: 0;
    }
    to {
      stroke-dashoffset: -14;
    }
  }

  @media (max-width: 800px) {
    .shell {
      padding: 14px;
      gap: 12px;
    }

    .header {
      flex-direction: column;
      align-items: stretch;
    }

    .diagram-shell {
      min-height: max(360px, var(--phac-min-height));
    }
  }
`;
