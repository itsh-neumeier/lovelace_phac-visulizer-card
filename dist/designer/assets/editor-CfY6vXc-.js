import{i as _,g as v,t as p,n as f,b as c,l as a,A as u,p as b,c as $,a as C,r as g,d as y,C as S}from"./designer-C-9VxZw_.js";var w=Object.defineProperty,P=Object.getOwnPropertyDescriptor,d=(e,i,t,s)=>{for(var n=s>1?void 0:s?P(i,t):i,o=e.length-1,r;o>=0;o--)(r=e[o])&&(n=(s?r(i,t,n):r(n))||n);return s&&n&&w(i,t,n),n};const F=["tank","solar","heat_pump","boiler","oil_boiler","gas_boiler","pellet_boiler","log_boiler","radiator","underfloor","manifold","hydraulic_separator","freshwater_station","chimney","pump","valve","block","label"],N=["hot","cold","mixed","neutral"],L=["hot","cold","mixed","neutral"];let l=class extends _{constructor(){super(...arguments),this._schema="",this.addComponent=()=>{if(!this._config)return;const e=[...this._config.components??[],{id:`component_${(this._config.components??[]).length+1}`,kind:"block",label:"New component",x:10,y:10,width:18,height:18,accent:"neutral",metrics:[]}];this.updateConfig({...this._config,preset:"custom",components:e})},this.addConnection=()=>{if(!this._config)return;const e=[...this._config.connections??[],{id:`connection_${(this._config.connections??[]).length+1}`,medium:"neutral",width:1.1,points:[{x:10,y:20},{x:30,y:20}]}];this.updateConfig({...this._config,preset:"custom",connections:e})},this.loadSelectedPreset=()=>{if(!this._config||!this._config.preset||this._config.preset==="custom")return;const e=v(this._config.preset);this.updateConfig({...this._config,...e})}}setConfig(e){this._config=e,this._schema=p(f(e)),this._error=void 0}render(){return this._config?c`
      <div class="editor">
        <div class="editor-grid">
          ${this.renderTopLevelInput("title",a("editorTitle",this._config.language,this.hass),this._config.title??"")}
          ${this.renderTopLevelInput("subtitle",a("editorSubtitle",this._config.language,this.hass),this._config.subtitle??"")}
          ${this.renderTopLevelSelect("language",a("editorLanguage",this._config.language,this.hass),this._config.language??"system",[["system",a("editorLanguageSystem",this._config.language,this.hass)],["en",a("editorLanguageEnglish",this._config.language,this.hass)],["de",a("editorLanguageGerman",this._config.language,this.hass)]])}
          ${this.renderTopLevelSelect("theme_mode",a("editorTheme",this._config.language,this.hass),this._config.theme_mode??"auto",[["auto",a("editorThemeAuto",this._config.language,this.hass)],["light",a("editorThemeLight",this._config.language,this.hass)],["dark",a("editorThemeDark",this._config.language,this.hass)]])}
          ${this.renderTopLevelInput("aspect_ratio",a("editorAspectRatio",this._config.language,this.hass),this._config.aspect_ratio??"16 / 9")}
          ${this.renderTopLevelInput("min_card_height",a("editorMinHeight",this._config.language,this.hass),String(this._config.min_card_height??420),"number")}
          ${this.renderPresetSelect()}
        </div>

        <div class="switch-row">
          ${this.renderCheckbox("show_legend",a("editorShowLegend",this._config.language,this.hass),this._config.show_legend??!0)}
          ${this.renderCheckbox("flow_animation",a("editorAnimateFlow",this._config.language,this.hass),this._config.flow_animation??!0)}
        </div>

        <button type="button" @click=${this.loadSelectedPreset}>
          ${a("editorLoadPreset",this._config.language,this.hass)}
        </button>

        ${this.renderComponentBuilder()} ${this.renderConnectionBuilder()}
        ${this.renderAdvancedJson()}
      </div>
    `:c``}renderTopLevelInput(e,i,t,s="text"){return c`
      <div class="field">
        <label for=${String(e)}>${i}</label>
        <input
          id=${String(e)}
          type=${s}
          .value=${t}
          @change=${n=>this.updateScalar(e,n.target.value,s)}
        />
      </div>
    `}renderTopLevelSelect(e,i,t,s){return c`
      <div class="field">
        <label for=${String(e)}>${i}</label>
        <select
          id=${String(e)}
          .value=${t}
          @change=${n=>this.updateScalar(e,n.target.value)}
        >
          ${s.map(([n,o])=>c`<option value=${n}>${o}</option>`)}
        </select>
      </div>
    `}renderPresetSelect(){const e=this._config;if(!e)return null;const i=e.language;return this.renderTopLevelSelect("preset",a("editorPreset",i,this.hass),e.preset??"heat_pump_hybrid",[["heat_pump_hybrid",a("presetHeatPumpHybrid",i,this.hass)],["buffer_core",a("presetBufferCore",i,this.hass)],["oil_boiler_classic",a("presetOilBoilerClassic",i,this.hass)],["gas_condensing",a("presetGasCondensing",i,this.hass)],["pellet_buffer",a("presetPelletBuffer",i,this.hass)],["logwood_pellet_hybrid",a("presetLogwoodPelletHybrid",i,this.hass)],["custom",a("presetCustom",i,this.hass)]])}renderCheckbox(e,i,t){return c`
      <label class="switch">
        <input
          type="checkbox"
          .checked=${t}
          @change=${s=>this.updateBoolean(e,s.target.checked)}
        />
        <span>${i}</span>
      </label>
    `}renderComponentBuilder(){const e=this._config;if(!e)return u;const i=e.components??[];return c`
      <section class="builder-section">
        <div class="builder-header">
          <div class="builder-title">
            ${a("editorComponents",e.language,this.hass)}
          </div>
          <button type="button" @click=${this.addComponent}>
            ${a("editorAddComponent",e.language,this.hass)}
          </button>
        </div>

        ${i.map((t,s)=>c`
            <div class="builder-card">
              <div class="inline-grid">
                ${this.renderComponentField(s,"label",t.label,"Label")}
                ${this.renderComponentField(s,"subtitle",t.subtitle??"","Subtitle")}
                ${this.renderComponentSelect(s,"kind",a("editorKind",e.language,this.hass),t.kind,F)}
                ${this.renderComponentSelect(s,"accent",a("editorAccent",e.language,this.hass),t.accent??"neutral",N)}
                ${this.renderComponentField(s,"state_entity",t.state_entity??"",a("editorStateEntity",e.language,this.hass))}
                ${this.renderComponentField(s,"x",String(t.x),"X","number")}
                ${this.renderComponentField(s,"y",String(t.y),"Y","number")}
                ${this.renderComponentField(s,"width",String(t.width),"Width","number")}
                ${this.renderComponentField(s,"height",String(t.height),"Height","number")}
              </div>

              <div class="subsection-title">
                ${a("editorMetrics",e.language,this.hass)}
              </div>
              ${(t.metrics??[]).map((n,o)=>c`
                  <div class="builder-subcard">
                    <div class="inline-grid">
                      <div class="field">
                        <label>Label</label>
                        <input
                          .value=${n.label}
                          @change=${r=>this.updateMetricField(s,o,"label",r.target.value)}
                        />
                      </div>
                      <div class="field">
                        <label>Entity</label>
                        <input
                          .value=${n.entity}
                          @change=${r=>this.updateMetricField(s,o,"entity",r.target.value)}
                        />
                      </div>
                      <div class="field">
                        <label>Unit</label>
                        <input
                          .value=${n.unit??""}
                          @change=${r=>this.updateMetricField(s,o,"unit",r.target.value)}
                        />
                      </div>
                      <div class="field">
                        <label>Precision</label>
                        <input
                          type="number"
                          .value=${String(n.precision??0)}
                          @change=${r=>this.updateMetricField(s,o,"precision",r.target.value,"number")}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      @click=${()=>this.removeMetric(s,o)}
                    >
                      ${a("editorRemove",e.language,this.hass)}
                    </button>
                  </div>
                `)}
              <div class="builder-actions">
                <button type="button" @click=${()=>this.addMetric(s)}>
                  ${a("editorAddMetric",e.language,this.hass)}
                </button>
                <button
                  type="button"
                  @click=${()=>this.removeComponent(s)}
                >
                  ${a("editorRemove",e.language,this.hass)}
                </button>
              </div>
            </div>
          `)}
      </section>
    `}renderConnectionBuilder(){const e=this._config;if(!e)return u;const i=e.connections??[];return c`
      <section class="builder-section">
        <div class="builder-header">
          <div class="builder-title">
            ${a("editorConnections",e.language,this.hass)}
          </div>
          <button type="button" @click=${this.addConnection}>
            ${a("editorAddConnection",e.language,this.hass)}
          </button>
        </div>

        ${i.map((t,s)=>c`
            <div class="builder-card">
              <div class="inline-grid">
                ${this.renderConnectionField(s,"id",t.id,"ID")}
                ${this.renderConnectionField(s,"label",t.label??"","Label")}
                ${this.renderConnectionSelect(s,"medium",a("editorMedium",e.language,this.hass),t.medium??"neutral",L)}
                ${this.renderConnectionField(s,"width",String(t.width??1.1),"Width","number")}
                <div class="field field-span">
                  <label
                    >${a("editorPoints",e.language,this.hass)}</label
                  >
                  <input
                    .value=${this.formatPoints(t)}
                    @change=${n=>this.updateConnectionPoints(s,n.target.value)}
                  />
                </div>
                <div class="field">
                  <label>Binding entity</label>
                  <input
                    .value=${t.binding?.entity??""}
                    @change=${n=>this.updateConnectionNested(s,"binding","entity",n.target.value)}
                  />
                </div>
                <div class="field">
                  <label>Flow entity</label>
                  <input
                    .value=${t.flow?.entity??""}
                    @change=${n=>this.updateConnectionNested(s,"flow","entity",n.target.value)}
                  />
                </div>
                <div class="field">
                  <label>Active states</label>
                  <input
                    .value=${(t.flow?.active_states??[]).join(", ")}
                    @change=${n=>this.updateConnectionActiveStates(s,n.target.value)}
                  />
                </div>
                <div class="field">
                  <label>Direction</label>
                  <select
                    .value=${t.flow?.direction??"forward"}
                    @change=${n=>this.updateConnectionNested(s,"flow","direction",n.target.value)}
                  >
                    <option value="forward">forward</option>
                    <option value="reverse">reverse</option>
                  </select>
                </div>
              </div>
              <div class="builder-actions">
                <button
                  type="button"
                  @click=${()=>this.removeConnection(s)}
                >
                  ${a("editorRemove",e.language,this.hass)}
                </button>
              </div>
            </div>
          `)}
      </section>
    `}renderAdvancedJson(){const e=this._config;return e?c`
      <section class="builder-section">
        <div class="builder-title">
          ${a("editorAdvancedJson",e.language,this.hass)}
        </div>
        <div class="field">
          <label for="schema">
            ${a("editorSchema",e.language,this.hass)}
          </label>
          <textarea
            id="schema"
            .value=${this._schema}
            @input=${this.onSchemaInput}
            @change=${this.applySchema}
          ></textarea>
          <div class="hint">
            ${a("editorSchemaHelp",e.language,this.hass)}
          </div>
          ${this._error?c`<div class="hint error-text">${this._error}</div>`:u}
        </div>
      </section>
    `:u}renderComponentField(e,i,t,s,n="text"){return c`
      <div class="field">
        <label>${s}</label>
        <input
          type=${n}
          .value=${t}
          @change=${o=>this.updateComponentField(e,i,o.target.value,n)}
        />
      </div>
    `}renderComponentSelect(e,i,t,s,n){return c`
      <div class="field">
        <label>${t}</label>
        <select
          .value=${s}
          @change=${o=>this.updateComponentField(e,i,o.target.value)}
        >
          ${n.map(o=>c`<option value=${o}>${o}</option>`)}
        </select>
      </div>
    `}renderConnectionField(e,i,t,s,n="text"){return c`
      <div class="field">
        <label>${s}</label>
        <input
          type=${n}
          .value=${t}
          @change=${o=>this.updateConnectionField(e,i,o.target.value,n)}
        />
      </div>
    `}renderConnectionSelect(e,i,t,s,n){return c`
      <div class="field">
        <label>${t}</label>
        <select
          .value=${s}
          @change=${o=>this.updateConnectionField(e,i,o.target.value)}
        >
          ${n.map(o=>c`<option value=${o}>${o}</option>`)}
        </select>
      </div>
    `}updateScalar(e,i,t="text"){if(!this._config)return;const s=t==="number"?Number(i||0):i===""?void 0:i;this.updateConfig({...this._config,[e]:s})}updateBoolean(e,i){this._config&&this.updateConfig({...this._config,[e]:i})}updateComponentField(e,i,t,s="text"){if(!this._config)return;const n=[...this._config.components??[]],o=n[e],r=s==="number"?Number(t||0):t||void 0;n[e]={...o,[i]:r},this.updateConfig({...this._config,preset:"custom",components:n})}removeComponent(e){if(!this._config)return;const i=(this._config.components??[]).filter((t,s)=>s!==e);this.updateConfig({...this._config,preset:"custom",components:i})}addMetric(e){if(!this._config)return;const i=[...this._config.components??[]],t=i[e];i[e]={...t,metrics:[...t.metrics??[],{label:"Metric",entity:"sensor.example",precision:1}]},this.updateConfig({...this._config,preset:"custom",components:i})}updateMetricField(e,i,t,s,n="text"){if(!this._config)return;const o=[...this._config.components??[]],r=o[e],h=[...r.metrics??[]],m=h[i];h[i]={...m,[t]:n==="number"?Number(s||0):s},o[e]={...r,metrics:h},this.updateConfig({...this._config,preset:"custom",components:o})}removeMetric(e,i){if(!this._config)return;const t=[...this._config.components??[]],s=t[e];t[e]={...s,metrics:(s.metrics??[]).filter((n,o)=>o!==i)},this.updateConfig({...this._config,preset:"custom",components:t})}updateConnectionField(e,i,t,s="text"){if(!this._config)return;const n=[...this._config.connections??[]],o=n[e];n[e]={...o,[i]:s==="number"?Number(t||0):t||void 0},this.updateConfig({...this._config,preset:"custom",connections:n})}updateConnectionPoints(e,i){if(this._config)try{const t=[...this._config.connections??[]];t[e]={...t[e],points:this.parsePoints(i)},this._error=void 0,this.updateConfig({...this._config,preset:"custom",connections:t})}catch(t){this._error=t instanceof Error?t.message:String(t)}}updateConnectionNested(e,i,t,s){if(!this._config)return;const n=[...this._config.connections??[]],o=n[e],r={...o[i]??{},[t]:s||void 0};n[e]={...o,[i]:r},this.updateConfig({...this._config,preset:"custom",connections:n})}updateConnectionActiveStates(e,i){if(!this._config)return;const t=[...this._config.connections??[]],s=t[e];t[e]={...s,flow:{...s.flow??{},active_states:i.split(",").map(n=>n.trim()).filter(Boolean)}},this.updateConfig({...this._config,preset:"custom",connections:t})}removeConnection(e){if(!this._config)return;const i=(this._config.connections??[]).filter((t,s)=>s!==e);this.updateConfig({...this._config,preset:"custom",connections:i})}formatPoints(e){return e.points.map(i=>`${i.x},${i.y}`).join(" | ")}parsePoints(e){const i=e.split("|").map(t=>t.trim()).filter(Boolean).map(t=>{const[s,n]=t.split(",").map(h=>h.trim()),o=Number(s),r=Number(n);if(Number.isNaN(o)||Number.isNaN(r))throw new Error("Points must be provided as x,y | x,y.");return{x:o,y:r}});if(i.length<2)throw new Error("At least two points are required.");return i}onSchemaInput(e){this._schema=e.target.value}applySchema(){if(this._config)try{const e=b(this._schema,this._config);this._error=void 0,this.updateConfig({...this._config,...e})}catch(e){this._error=e instanceof Error?e.message:a("editorInvalidJson",this._config.language,this.hass)}}updateConfig(e){const i=f(e);this._config={...e,components:i.components,connections:i.connections,annotations:i.annotations,header_badges:i.header_badges},this._schema=p(i),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0}))}};l.styles=$;d([C({attribute:!1})],l.prototype,"hass",2);d([g()],l.prototype,"_config",2);d([g()],l.prototype,"_schema",2);d([g()],l.prototype,"_error",2);l=d([y(S)],l);export{l as PhacVisulizerEditor};
