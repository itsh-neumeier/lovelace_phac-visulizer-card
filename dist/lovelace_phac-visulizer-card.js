/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const W = globalThis, te = W.ShadowRoot && (W.ShadyCSS === void 0 || W.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ie = Symbol(), ce = /* @__PURE__ */ new WeakMap();
let Ce = class {
  constructor(e, i, n) {
    if (this._$cssResult$ = !0, n !== ie) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = i;
  }
  get styleSheet() {
    let e = this.o;
    const i = this.t;
    if (te && e === void 0) {
      const n = i !== void 0 && i.length === 1;
      n && (e = ce.get(i)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ce.set(i, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const We = (t) => new Ce(typeof t == "string" ? t : t + "", void 0, ie), Je = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((n, r, o) => n + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[o + 1], t[0]);
  return new Ce(i, t, ie);
}, Ge = (t, e) => {
  if (te) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const n = document.createElement("style"), r = W.litNonce;
    r !== void 0 && n.setAttribute("nonce", r), n.textContent = i.cssText, t.appendChild(n);
  }
}, de = te ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const n of e.cssRules) i += n.cssText;
  return We(i);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ke, defineProperty: Xe, getOwnPropertyDescriptor: Ye, getOwnPropertyNames: Ze, getOwnPropertySymbols: Qe, getPrototypeOf: et } = Object, X = globalThis, he = X.trustedTypes, tt = he ? he.emptyScript : "", it = X.reactiveElementPolyfillSupport, R = (t, e) => t, J = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? tt : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, ne = (t, e) => !Ke(t, e), pe = { attribute: !0, type: String, converter: J, reflect: !1, useDefault: !1, hasChanged: ne };
Symbol.metadata ??= Symbol("metadata"), X.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let H = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, i = pe) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(e, i), !i.noAccessor) {
      const n = Symbol(), r = this.getPropertyDescriptor(e, n, i);
      r !== void 0 && Xe(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, i, n) {
    const { get: r, set: o } = Ye(this.prototype, e) ?? { get() {
      return this[i];
    }, set(s) {
      this[i] = s;
    } };
    return { get: r, set(s) {
      const c = r?.call(this);
      o?.call(this, s), this.requestUpdate(e, c, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? pe;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const e = et(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const i = this.properties, n = [...Ze(i), ...Qe(i)];
      for (const r of n) this.createProperty(r, i[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const i = litPropertyMetadata.get(e);
      if (i !== void 0) for (const [n, r] of i) this.elementProperties.set(n, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, n] of this.elementProperties) {
      const r = this._$Eu(i, n);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const i = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const r of n) i.unshift(de(r));
    } else e !== void 0 && i.push(de(e));
    return i;
  }
  static _$Eu(e, i) {
    const n = i.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const n of i.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Ge(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, i, n) {
    this._$AK(e, n);
  }
  _$ET(e, i) {
    const n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
    if (r !== void 0 && n.reflect === !0) {
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : J).toAttribute(i, n.type);
      this._$Em = e, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(e, i) {
    const n = this.constructor, r = n._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = n.getPropertyOptions(r), s = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : J;
      this._$Em = r;
      const c = s.fromAttribute(i, o.type);
      this[r] = c ?? this._$Ej?.get(r) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, i, n, r = !1, o) {
    if (e !== void 0) {
      const s = this.constructor;
      if (r === !1 && (o = this[e]), n ??= s.getPropertyOptions(e), !((n.hasChanged ?? ne)(o, i) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(s._$Eu(e, n)))) return;
      this.C(e, i, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, i, { useDefault: n, reflect: r, wrapped: o }, s) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, s ?? i ?? this[e]), o !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (i = void 0), this._$AL.set(e, i)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [r, o] of n) {
        const { wrapped: s } = o, c = this[r];
        s !== !0 || this._$AL.has(r) || c === void 0 || this.C(r, void 0, o, c);
      }
    }
    let e = !1;
    const i = this._$AL;
    try {
      e = this.shouldUpdate(i), e ? (this.willUpdate(i), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(i);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
H.elementStyles = [], H.shadowRootOptions = { mode: "open" }, H[R("elementProperties")] = /* @__PURE__ */ new Map(), H[R("finalized")] = /* @__PURE__ */ new Map(), it?.({ ReactiveElement: H }), (X.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const re = globalThis, ue = (t) => t, G = re.trustedTypes, ge = G ? G.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, ke = "$lit$", $ = `lit$${Math.random().toFixed(9).slice(2)}$`, Ae = "?" + $, nt = `<${Ae}>`, M = document, U = () => M.createComment(""), F = (t) => t === null || typeof t != "object" && typeof t != "function", oe = Array.isArray, rt = (t) => oe(t) || typeof t?.[Symbol.iterator] == "function", Q = `[ 	
\f\r]`, N = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _e = /-->/g, me = />/g, C = RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), be = /'/g, fe = /"/g, Se = /^(?:script|style|textarea|title)$/i, Ee = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), d = Ee(1), ee = Ee(2), x = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), ye = /* @__PURE__ */ new WeakMap(), S = M.createTreeWalker(M, 129);
function Pe(t, e) {
  if (!oe(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ge !== void 0 ? ge.createHTML(e) : e;
}
const ot = (t, e) => {
  const i = t.length - 1, n = [];
  let r, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = N;
  for (let c = 0; c < i; c++) {
    const l = t[c];
    let p, g, u = -1, b = 0;
    for (; b < l.length && (s.lastIndex = b, g = s.exec(l), g !== null); ) b = s.lastIndex, s === N ? g[1] === "!--" ? s = _e : g[1] !== void 0 ? s = me : g[2] !== void 0 ? (Se.test(g[2]) && (r = RegExp("</" + g[2], "g")), s = C) : g[3] !== void 0 && (s = C) : s === C ? g[0] === ">" ? (s = r ?? N, u = -1) : g[1] === void 0 ? u = -2 : (u = s.lastIndex - g[2].length, p = g[1], s = g[3] === void 0 ? C : g[3] === '"' ? fe : be) : s === fe || s === be ? s = C : s === _e || s === me ? s = N : (s = C, r = void 0);
    const y = s === C && t[c + 1].startsWith("/>") ? " " : "";
    o += s === N ? l + nt : u >= 0 ? (n.push(p), l.slice(0, u) + ke + l.slice(u) + $ + y) : l + $ + (u === -2 ? c : y);
  }
  return [Pe(t, o + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class z {
  constructor({ strings: e, _$litType$: i }, n) {
    let r;
    this.parts = [];
    let o = 0, s = 0;
    const c = e.length - 1, l = this.parts, [p, g] = ot(e, i);
    if (this.el = z.createElement(p, n), S.currentNode = this.el.content, i === 2 || i === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (r = S.nextNode()) !== null && l.length < c; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const u of r.getAttributeNames()) if (u.endsWith(ke)) {
          const b = g[s++], y = r.getAttribute(u).split($), T = /([.?@])?(.*)/.exec(b);
          l.push({ type: 1, index: o, name: T[2], strings: y, ctor: T[1] === "." ? at : T[1] === "?" ? lt : T[1] === "@" ? ct : Y }), r.removeAttribute(u);
        } else u.startsWith($) && (l.push({ type: 6, index: o }), r.removeAttribute(u));
        if (Se.test(r.tagName)) {
          const u = r.textContent.split($), b = u.length - 1;
          if (b > 0) {
            r.textContent = G ? G.emptyScript : "";
            for (let y = 0; y < b; y++) r.append(u[y], U()), S.nextNode(), l.push({ type: 2, index: ++o });
            r.append(u[b], U());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Ae) l.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = r.data.indexOf($, u + 1)) !== -1; ) l.push({ type: 7, index: o }), u += $.length - 1;
      }
      o++;
    }
  }
  static createElement(e, i) {
    const n = M.createElement("template");
    return n.innerHTML = e, n;
  }
}
function L(t, e, i = t, n) {
  if (e === x) return e;
  let r = n !== void 0 ? i._$Co?.[n] : i._$Cl;
  const o = F(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== o && (r?._$AO?.(!1), o === void 0 ? r = void 0 : (r = new o(t), r._$AT(t, i, n)), n !== void 0 ? (i._$Co ??= [])[n] = r : i._$Cl = r), r !== void 0 && (e = L(t, r._$AS(t, e.values), r, n)), e;
}
class st {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: n } = this._$AD, r = (e?.creationScope ?? M).importNode(i, !0);
    S.currentNode = r;
    let o = S.nextNode(), s = 0, c = 0, l = n[0];
    for (; l !== void 0; ) {
      if (s === l.index) {
        let p;
        l.type === 2 ? p = new I(o, o.nextSibling, this, e) : l.type === 1 ? p = new l.ctor(o, l.name, l.strings, this, e) : l.type === 6 && (p = new dt(o, this, e)), this._$AV.push(p), l = n[++c];
      }
      s !== l?.index && (o = S.nextNode(), s++);
    }
    return S.currentNode = M, r;
  }
  p(e) {
    let i = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, i), i += n.strings.length - 2) : n._$AI(e[i])), i++;
  }
}
class I {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, n, r) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && e?.nodeType === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = L(this, e, i), F(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== x && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : rt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && F(this._$AH) ? this._$AA.nextSibling.data = e : this.T(M.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: i, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = z.createElement(Pe(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === r) this._$AH.p(i);
    else {
      const o = new st(r, this), s = o.u(this.options);
      o.p(i), this.T(s), this._$AH = o;
    }
  }
  _$AC(e) {
    let i = ye.get(e.strings);
    return i === void 0 && ye.set(e.strings, i = new z(e)), i;
  }
  k(e) {
    oe(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let n, r = 0;
    for (const o of e) r === i.length ? i.push(n = new I(this.O(U()), this.O(U()), this, this.options)) : n = i[r], n._$AI(o), r++;
    r < i.length && (this._$AR(n && n._$AB.nextSibling, r), i.length = r);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); e !== this._$AB; ) {
      const n = ue(e).nextSibling;
      ue(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Y {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, n, r, o) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = e, this.name = i, this._$AM = r, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = h;
  }
  _$AI(e, i = this, n, r) {
    const o = this.strings;
    let s = !1;
    if (o === void 0) e = L(this, e, i, 0), s = !F(e) || e !== this._$AH && e !== x, s && (this._$AH = e);
    else {
      const c = e;
      let l, p;
      for (e = o[0], l = 0; l < o.length - 1; l++) p = L(this, c[n + l], i, l), p === x && (p = this._$AH[l]), s ||= !F(p) || p !== this._$AH[l], p === h ? e = h : e !== h && (e += (p ?? "") + o[l + 1]), this._$AH[l] = p;
    }
    s && !r && this.j(e);
  }
  j(e) {
    e === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class at extends Y {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === h ? void 0 : e;
  }
}
class lt extends Y {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== h);
  }
}
class ct extends Y {
  constructor(e, i, n, r, o) {
    super(e, i, n, r, o), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = L(this, e, i, 0) ?? h) === x) return;
    const n = this._$AH, r = e === h && n !== h || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== h && (n === h || r);
    r && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class dt {
  constructor(e, i, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    L(this, e);
  }
}
const ht = re.litHtmlPolyfillSupport;
ht?.(z, I), (re.litHtmlVersions ??= []).push("3.3.2");
const pt = (t, e, i) => {
  const n = i?.renderBefore ?? e;
  let r = n._$litPart$;
  if (r === void 0) {
    const o = i?.renderBefore ?? null;
    n._$litPart$ = r = new I(e.insertBefore(U(), o), o, void 0, i ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const se = globalThis;
let O = class extends H {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = pt(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return x;
  }
};
O._$litElement$ = !0, O.finalized = !0, se.litElementHydrateSupport?.({ LitElement: O });
const ut = se.litElementPolyfillSupport;
ut?.({ LitElement: O });
(se.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Me = (t) => (e, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(t, e);
  }) : customElements.define(t, e);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const gt = { attribute: !0, type: String, converter: J, reflect: !1, hasChanged: ne }, _t = (t = gt, e, i) => {
  const { kind: n, metadata: r } = i;
  let o = globalThis.litPropertyMetadata.get(r);
  if (o === void 0 && globalThis.litPropertyMetadata.set(r, o = /* @__PURE__ */ new Map()), n === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(i.name, t), n === "accessor") {
    const { name: s } = i;
    return { set(c) {
      const l = e.get.call(this);
      e.set.call(this, c), this.requestUpdate(s, l, t, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(s, void 0, t, c), c;
    } };
  }
  if (n === "setter") {
    const { name: s } = i;
    return function(c) {
      const l = this[s];
      e.call(this, c), this.requestUpdate(s, l, t, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function ae(t) {
  return (e, i) => typeof i == "object" ? _t(t, e, i) : ((n, r, o) => {
    const s = r.hasOwnProperty(o);
    return r.constructor.createProperty(o, n), s ? Object.getOwnPropertyDescriptor(r, o) : void 0;
  })(t, e, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Z(t) {
  return ae({ ...t, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Te = { ATTRIBUTE: 1 }, He = (t) => (...e) => ({ _$litDirective$: t, values: e });
let Oe = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, i, n) {
    this._$Ct = e, this._$AM = i, this._$Ci = n;
  }
  _$AS(e, i) {
    return this.update(e, i);
  }
  update(e, i) {
    return this.render(...i);
  }
};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const q = He(class extends Oe {
  constructor(t) {
    if (super(t), t.type !== Te.ATTRIBUTE || t.name !== "class" || t.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return " " + Object.keys(t).filter((e) => t[e]).join(" ") + " ";
  }
  update(t, [e]) {
    if (this.st === void 0) {
      this.st = /* @__PURE__ */ new Set(), t.strings !== void 0 && (this.nt = new Set(t.strings.join(" ").split(/\s/).filter((n) => n !== "")));
      for (const n in e) e[n] && !this.nt?.has(n) && this.st.add(n);
      return this.render(e);
    }
    const i = t.element.classList;
    for (const n of this.st) n in e || (i.remove(n), this.st.delete(n));
    for (const n in e) {
      const r = !!e[n];
      r === this.st.has(n) || this.nt?.has(n) || (r ? (i.add(n), this.st.add(n)) : (i.remove(n), this.st.delete(n)));
    }
    return x;
  }
});
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Le = "important", mt = " !" + Le, B = He(class extends Oe {
  constructor(t) {
    if (super(t), t.type !== Te.ATTRIBUTE || t.name !== "style" || t.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return Object.keys(t).reduce((e, i) => {
      const n = t[i];
      return n == null ? e : e + `${i = i.includes("-") ? i : i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${n};`;
    }, "");
  }
  update(t, [e]) {
    const { style: i } = t.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const n of this.ft) e[n] == null && (this.ft.delete(n), n.includes("-") ? i.removeProperty(n) : i[n] = null);
    for (const n in e) {
      const r = e[n];
      if (r != null) {
        this.ft.add(n);
        const o = typeof r == "string" && r.endsWith(mt);
        n.includes("-") || o ? i.setProperty(n, o ? r.slice(0, -11) : r, o ? Le : "") : i[n] = r;
      }
    }
    return x;
  }
}), Ne = "PHAC Visulizer", bt = "Animated SHK/HVAC process schematic card for Home Assistant", Be = "phac-visulizer-card", Re = "phac-visulizer-card-editor", Ue = "16 / 9", Fe = 420, ft = 12, ve = 6, ze = "heat_pump_hybrid", De = "aurora", yt = 100, vt = 100, $t = {
  en: {
    cardTitleFallback: "PHAC Visulizer",
    configInvalid: "Invalid card configuration",
    configMissing: "Configuration missing",
    configMissingBody: "Add either a supported preset or a custom schema with components and connections.",
    componentsRequired: "At least one component is required.",
    connectionsRequired: "At least one connection is required.",
    unavailable: "Unavailable",
    unknown: "Unknown",
    missingEntity: "Entity missing",
    legendHot: "Heating circuit",
    legendCold: "Cooling / return",
    legendMixed: "Mixed / transfer",
    legendNeutral: "Auxiliary",
    editorTitle: "Title",
    editorSubtitle: "Subtitle",
    editorLanguage: "Language",
    editorTheme: "Theme mode",
    editorAspectRatio: "Aspect ratio",
    editorPreset: "Preset",
    editorComponents: "Components",
    editorConnections: "Connections",
    editorMetrics: "Metrics",
    editorAddComponent: "Add component",
    editorAddConnection: "Add connection",
    editorAddMetric: "Add metric",
    editorRemove: "Remove",
    editorKind: "Kind",
    editorAccent: "Accent",
    editorMedium: "Medium",
    editorPoints: "Points",
    editorStateEntity: "State entity",
    editorAdvancedJson: "Advanced JSON fallback",
    editorSchema: "Advanced schema JSON",
    editorSchemaHelp: "Edit components, connections, annotations and header_badges as JSON. The editor only saves valid schemas.",
    editorLoadPreset: "Load preset schema",
    editorShowLegend: "Show legend",
    editorAnimateFlow: "Animate flow",
    editorMinHeight: "Minimum height",
    editorInvalidJson: "JSON could not be parsed or failed validation.",
    editorThemeAuto: "Auto",
    editorThemeLight: "Light",
    editorThemeDark: "Dark",
    editorLanguageSystem: "System",
    editorLanguageEnglish: "English",
    editorLanguageGerman: "German",
    presetHeatPumpHybrid: "Solar + heat pump hybrid",
    presetBufferCore: "Buffer core",
    presetOilBoilerClassic: "Oil boiler + DHW + radiator loop",
    presetGasCondensing: "Gas condensing + hydraulic separator",
    presetPelletBuffer: "Pellet boiler + buffer + underfloor heating",
    presetLogwoodPelletHybrid: "Log wood + pellet hybrid boiler plant",
    presetCustom: "Custom schema"
  },
  de: {
    cardTitleFallback: "PHAC Visulizer",
    configInvalid: "Ungueltige Kartenkonfiguration",
    configMissing: "Konfiguration fehlt",
    configMissingBody: "Bitte ein unterstuetztes Preset oder ein eigenes Schema mit Komponenten und Verbindungen angeben.",
    componentsRequired: "Mindestens eine Komponente ist erforderlich.",
    connectionsRequired: "Mindestens eine Verbindung ist erforderlich.",
    unavailable: "Nicht verfuegbar",
    unknown: "Unbekannt",
    missingEntity: "Entity fehlt",
    legendHot: "Heizkreis",
    legendCold: "Kuehlung / Ruecklauf",
    legendMixed: "Mischkreis / Uebergabe",
    legendNeutral: "Hilfskreis",
    editorTitle: "Titel",
    editorSubtitle: "Untertitel",
    editorLanguage: "Sprache",
    editorTheme: "Theme-Modus",
    editorAspectRatio: "Seitenverhaeltnis",
    editorPreset: "Preset",
    editorComponents: "Komponenten",
    editorConnections: "Verbindungen",
    editorMetrics: "Messpunkte",
    editorAddComponent: "Komponente hinzufuegen",
    editorAddConnection: "Verbindung hinzufuegen",
    editorAddMetric: "Messpunkt hinzufuegen",
    editorRemove: "Entfernen",
    editorKind: "Typ",
    editorAccent: "Akzent",
    editorMedium: "Medium",
    editorPoints: "Punkte",
    editorStateEntity: "State-Entity",
    editorAdvancedJson: "Erweitertes JSON als Fallback",
    editorSchema: "Erweitertes Schema-JSON",
    editorSchemaHelp: "Komponenten, Verbindungen, Annotationen und header_badges als JSON bearbeiten. Gespeichert werden nur gueltige Schemas.",
    editorLoadPreset: "Preset-Schema laden",
    editorShowLegend: "Legende anzeigen",
    editorAnimateFlow: "Flow animieren",
    editorMinHeight: "Mindesthoehe",
    editorInvalidJson: "JSON konnte nicht gelesen werden oder ist ungueltig.",
    editorThemeAuto: "Auto",
    editorThemeLight: "Hell",
    editorThemeDark: "Dunkel",
    editorLanguageSystem: "System",
    editorLanguageEnglish: "Englisch",
    editorLanguageGerman: "Deutsch",
    presetHeatPumpHybrid: "Solar + Waermepumpen-Hybrid",
    presetBufferCore: "Pufferspeicher kompakt",
    presetOilBoilerClassic: "Oelkessel + Brauchwasser + Heizkreis",
    presetGasCondensing: "Gas-Brennwert + hydraulische Weiche",
    presetPelletBuffer: "Pelletkessel + Puffer + Fussbodenheizung",
    presetLogwoodPelletHybrid: "Scheitholz + Pellet Hybridkessel",
    presetCustom: "Eigenes Schema"
  }
}, xt = (t, e) => t && t !== "system" ? t : (e?.language ?? e?.locale?.language ?? (typeof navigator < "u" ? navigator.language : "en")).toLowerCase().startsWith("de") ? "de" : "en", a = (t, e, i) => $t[xt(e, i)][t], wt = {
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
        unit: "degC"
      }
    },
    {
      id: "return",
      label: "Return",
      tone: "cold",
      binding: {
        entity: "sensor.heat_pump_return",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "cop",
      label: "COP",
      tone: "mixed",
      binding: { entity: "sensor.heat_pump_cop", precision: 2 }
    }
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
        unit: "degC"
      }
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
      metrics: [
        {
          entity: "sensor.dhw_top_temp",
          label: "Top",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.dhw_bottom_temp",
          label: "Bottom",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.dhw_charge_level",
          label: "Charge",
          precision: 0,
          unit: "%"
        }
      ],
      primary: { entity: "sensor.dhw_top_temp", precision: 1, unit: "degC" },
      secondary: {
        entity: "sensor.dhw_bottom_temp",
        precision: 1,
        unit: "degC"
      }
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
      metrics: [
        {
          entity: "sensor.buffer_top_temp",
          label: "Top",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_mid_temp",
          label: "Middle",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_bottom_temp",
          label: "Bottom",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_charge_level",
          label: "Charge",
          precision: 0,
          unit: "%"
        }
      ],
      primary: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" },
      secondary: {
        entity: "sensor.buffer_mid_temp",
        precision: 1,
        unit: "degC"
      },
      tertiary: {
        entity: "sensor.buffer_bottom_temp",
        precision: 1,
        unit: "degC"
      }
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
      primary: { entity: "sensor.solar_loop_temp", precision: 1, unit: "degC" }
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
        unit: "degC"
      },
      secondary: {
        entity: "sensor.heating_return_temp",
        precision: 1,
        unit: "degC"
      }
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
      primary: { entity: "sensor.boiler_temp", precision: 1, unit: "degC" }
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
        unit: "degC"
      },
      secondary: {
        entity: "sensor.heat_pump_return",
        precision: 1,
        unit: "degC"
      },
      tertiary: { entity: "sensor.heat_pump_cop", precision: 2 }
    }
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
        { x: 34, y: 63 }
      ],
      flow: {
        entity: "binary_sensor.solar_pump_active",
        active_states: ["on"]
      }
    },
    {
      id: "solar_cold",
      medium: "cold",
      width: 1.2,
      points: [
        { x: 12, y: 27 },
        { x: 24, y: 27 },
        { x: 24, y: 75 },
        { x: 34, y: 75 }
      ],
      flow: {
        entity: "binary_sensor.solar_pump_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "buffer_to_radiator",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 52, y: 44 },
        { x: 60, y: 44 },
        { x: 60, y: 19 },
        { x: 66, y: 19 }
      ],
      binding: {
        entity: "sensor.heating_supply_temp",
        precision: 1,
        unit: "degC"
      },
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "radiator_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 82, y: 19 },
        { x: 97, y: 19 },
        { x: 97, y: 88 },
        { x: 52, y: 88 }
      ],
      binding: {
        entity: "sensor.heating_return_temp",
        precision: 1,
        unit: "degC"
      },
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "boiler_supply",
      medium: "hot",
      width: 1.2,
      points: [
        { x: 52, y: 50 },
        { x: 66, y: 50 },
        { x: 66, y: 44 },
        { x: 74, y: 44 }
      ],
      flow: { entity: "binary_sensor.boiler_active", active_states: ["on"] }
    },
    {
      id: "boiler_return",
      medium: "cold",
      width: 1.2,
      points: [
        { x: 74, y: 54 },
        { x: 64, y: 54 },
        { x: 64, y: 72 },
        { x: 52, y: 72 }
      ],
      flow: {
        entity: "binary_sensor.boiler_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "heatpump_supply",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 73, y: 72 },
        { x: 66, y: 72 },
        { x: 66, y: 58 },
        { x: 52, y: 58 }
      ],
      binding: {
        entity: "sensor.heat_pump_supply",
        precision: 1,
        unit: "degC"
      },
      flow: { entity: "binary_sensor.heat_pump_active", active_states: ["on"] }
    },
    {
      id: "heatpump_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 52, y: 78 },
        { x: 68, y: 78 },
        { x: 68, y: 84 },
        { x: 73, y: 84 }
      ],
      binding: {
        entity: "sensor.heat_pump_return",
        precision: 1,
        unit: "degC"
      },
      flow: {
        entity: "binary_sensor.heat_pump_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "buffer_to_dhw_hot",
      medium: "hot",
      width: 1.1,
      points: [
        { x: 34, y: 62 },
        { x: 24, y: 62 },
        { x: 24, y: 67 },
        { x: 22, y: 67 }
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"]
      }
    },
    {
      id: "dhw_return",
      medium: "cold",
      width: 1.1,
      points: [
        { x: 22, y: 80 },
        { x: 32, y: 80 },
        { x: 32, y: 72 },
        { x: 34, y: 72 }
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"],
        direction: "reverse"
      }
    }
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
        unit: "degC"
      },
      tone: "cold",
      align: "end"
    }
  ]
}, Ct = {
  title: "Buffer overview",
  subtitle: "Compact storage and transfer layout",
  header_badges: [
    {
      id: "buffer_top",
      label: "Buffer top",
      tone: "hot",
      binding: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" }
    },
    {
      id: "buffer_bottom",
      label: "Buffer bottom",
      tone: "cold",
      binding: {
        entity: "sensor.buffer_bottom_temp",
        precision: 1,
        unit: "degC"
      }
    }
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
      metrics: [
        {
          entity: "sensor.buffer_top_temp",
          label: "Top",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_mid_temp",
          label: "Middle",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_bottom_temp",
          label: "Bottom",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_charge_level",
          label: "Charge",
          precision: 0,
          unit: "%"
        }
      ],
      primary: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" },
      secondary: {
        entity: "sensor.buffer_mid_temp",
        precision: 1,
        unit: "degC"
      },
      tertiary: {
        entity: "sensor.buffer_bottom_temp",
        precision: 1,
        unit: "degC"
      }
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
        unit: "degC"
      }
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
        unit: "degC"
      }
    }
  ],
  connections: [
    {
      id: "source_supply",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 28, y: 35 },
        { x: 38, y: 35 }
      ],
      flow: {
        entity: "binary_sensor.primary_source_active",
        active_states: ["on"]
      }
    },
    {
      id: "source_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 38, y: 55 },
        { x: 28, y: 55 }
      ],
      flow: {
        entity: "binary_sensor.primary_source_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "load_supply",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 62, y: 34 },
        { x: 72, y: 34 }
      ],
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "load_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 72, y: 46 },
        { x: 62, y: 46 }
      ],
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    }
  ],
  annotations: []
}, kt = {
  title: "Oil boiler system",
  subtitle: "Classic oil heating with DHW tank and radiator loop",
  header_badges: [
    {
      id: "oil_supply",
      label: "Flow",
      tone: "hot",
      binding: {
        entity: "sensor.oil_boiler_supply",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "oil_return",
      label: "Return",
      tone: "cold",
      binding: {
        entity: "sensor.oil_boiler_return",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "burner_hours",
      label: "Burner h",
      tone: "neutral",
      binding: { entity: "sensor.oil_burner_hours", precision: 0, unit: "h" }
    }
  ],
  components: [
    {
      id: "oil_boiler",
      kind: "oil_boiler",
      label: "Oil boiler",
      subtitle: "Low-temp / condensing",
      x: 8,
      y: 34,
      width: 18,
      height: 22,
      accent: "hot",
      state_entity: "binary_sensor.oil_burner_active",
      primary: {
        entity: "sensor.oil_boiler_supply",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.oil_boiler_return",
        label: "Return",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "chimney",
      kind: "chimney",
      label: "Flue",
      subtitle: "Exhaust path",
      x: 12,
      y: 12,
      width: 8,
      height: 16,
      accent: "neutral",
      primary: {
        entity: "sensor.oil_exhaust_temp",
        label: "Exhaust",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "dhw",
      kind: "tank",
      label: "DHW tank",
      subtitle: "Indirect cylinder",
      x: 34,
      y: 22,
      width: 16,
      height: 48,
      accent: "mixed",
      metrics: [
        {
          entity: "sensor.dhw_top_temp",
          label: "Top",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.dhw_mid_temp",
          label: "Middle",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.dhw_bottom_temp",
          label: "Bottom",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.dhw_charge_level",
          label: "Charge",
          precision: 0,
          unit: "%"
        }
      ],
      primary: {
        entity: "sensor.dhw_top_temp",
        label: "Top",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.dhw_bottom_temp",
        label: "Bottom",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "manifold",
      kind: "manifold",
      label: "Pump group",
      subtitle: "Mixer + circulation",
      x: 56,
      y: 36,
      width: 11,
      height: 18,
      accent: "neutral",
      primary: {
        entity: "sensor.heating_supply_temp",
        label: "Flow",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "radiator",
      kind: "radiator",
      label: "Radiator circuit",
      subtitle: "High-temp heating",
      x: 74,
      y: 22,
      width: 18,
      height: 16,
      accent: "hot",
      state_entity: "binary_sensor.heating_circuit_active",
      primary: {
        entity: "sensor.heating_supply_temp",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.heating_return_temp",
        label: "Return",
        precision: 1,
        unit: "degC"
      }
    }
  ],
  connections: [
    {
      id: "oil_to_dhw",
      medium: "hot",
      width: 1.3,
      points: [
        { x: 26, y: 40 },
        { x: 34, y: 40 }
      ],
      flow: {
        entity: "binary_sensor.oil_burner_active",
        active_states: ["on"]
      }
    },
    {
      id: "dhw_to_oil",
      medium: "cold",
      width: 1.3,
      points: [
        { x: 34, y: 54 },
        { x: 26, y: 54 }
      ],
      flow: {
        entity: "binary_sensor.oil_burner_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "boiler_to_manifold",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 26, y: 46 },
        { x: 56, y: 46 }
      ],
      binding: {
        entity: "sensor.oil_boiler_supply",
        precision: 1,
        unit: "degC"
      },
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "manifold_to_radiator",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 67, y: 42 },
        { x: 74, y: 42 },
        { x: 74, y: 30 }
      ],
      binding: {
        entity: "sensor.heating_supply_temp",
        precision: 1,
        unit: "degC"
      },
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "radiator_to_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 92, y: 30 },
        { x: 96, y: 30 },
        { x: 96, y: 70 },
        { x: 22, y: 70 },
        { x: 22, y: 56 }
      ],
      binding: {
        entity: "sensor.heating_return_temp",
        precision: 1,
        unit: "degC"
      },
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    }
  ],
  annotations: [
    {
      id: "oil_level",
      x: 10,
      y: 62,
      text: "Oil tank",
      binding: { entity: "sensor.oil_tank_level", precision: 0, unit: "%" },
      tone: "neutral",
      align: "start"
    }
  ]
}, At = {
  title: "Gas condensing system",
  subtitle: "Wall-hung gas boiler with separator, radiator and underfloor loops",
  header_badges: [
    {
      id: "gas_flow",
      label: "Flow",
      tone: "hot",
      binding: {
        entity: "sensor.gas_boiler_supply",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "gas_return",
      label: "Return",
      tone: "cold",
      binding: {
        entity: "sensor.gas_boiler_return",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "modulation",
      label: "Mod.",
      tone: "mixed",
      binding: {
        entity: "sensor.gas_burner_modulation",
        precision: 0,
        unit: "%"
      }
    }
  ],
  components: [
    {
      id: "gas_boiler",
      kind: "gas_boiler",
      label: "Gas condensing",
      subtitle: "Wall-hung boiler",
      x: 8,
      y: 30,
      width: 16,
      height: 24,
      accent: "hot",
      state_entity: "binary_sensor.gas_boiler_active",
      primary: {
        entity: "sensor.gas_boiler_supply",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.gas_boiler_return",
        label: "Return",
        precision: 1,
        unit: "degC"
      },
      tertiary: {
        entity: "sensor.gas_burner_modulation",
        label: "Mod.",
        precision: 0,
        unit: "%"
      }
    },
    {
      id: "separator",
      kind: "hydraulic_separator",
      label: "Hydraulic separator",
      subtitle: "Primary / secondary",
      x: 38,
      y: 24,
      width: 14,
      height: 42,
      accent: "mixed",
      primary: {
        entity: "sensor.separator_top_temp",
        label: "Top",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.separator_bottom_temp",
        label: "Bottom",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "radiator",
      kind: "radiator",
      label: "Radiators",
      subtitle: "Upper floor",
      x: 72,
      y: 18,
      width: 18,
      height: 16,
      accent: "hot",
      state_entity: "binary_sensor.radiator_circuit_active",
      primary: {
        entity: "sensor.radiator_supply_temp",
        label: "Flow",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "ufh",
      kind: "underfloor",
      label: "Underfloor heating",
      subtitle: "Low-temp loop",
      x: 68,
      y: 52,
      width: 24,
      height: 18,
      accent: "cold",
      state_entity: "binary_sensor.ufh_circuit_active",
      primary: {
        entity: "sensor.ufh_supply_temp",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.ufh_return_temp",
        label: "Return",
        precision: 1,
        unit: "degC"
      }
    }
  ],
  connections: [
    {
      id: "gas_to_separator",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 24, y: 38 },
        { x: 38, y: 38 }
      ],
      flow: {
        entity: "binary_sensor.gas_boiler_active",
        active_states: ["on"]
      }
    },
    {
      id: "separator_to_gas",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 38, y: 52 },
        { x: 24, y: 52 }
      ],
      flow: {
        entity: "binary_sensor.gas_boiler_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "separator_to_radiator",
      medium: "hot",
      width: 1.3,
      points: [
        { x: 52, y: 32 },
        { x: 72, y: 32 },
        { x: 72, y: 26 }
      ],
      flow: {
        entity: "binary_sensor.radiator_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "radiator_return",
      medium: "cold",
      width: 1.3,
      points: [
        { x: 90, y: 26 },
        { x: 95, y: 26 },
        { x: 95, y: 60 },
        { x: 52, y: 60 }
      ],
      flow: {
        entity: "binary_sensor.radiator_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "separator_to_ufh",
      medium: "mixed",
      width: 1.3,
      points: [
        { x: 52, y: 46 },
        { x: 60, y: 46 },
        { x: 60, y: 61 },
        { x: 68, y: 61 }
      ],
      binding: { entity: "sensor.ufh_supply_temp", precision: 1, unit: "degC" },
      flow: {
        entity: "binary_sensor.ufh_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "ufh_return",
      medium: "cold",
      width: 1.3,
      points: [
        { x: 68, y: 68 },
        { x: 58, y: 68 },
        { x: 58, y: 58 },
        { x: 52, y: 58 }
      ],
      binding: { entity: "sensor.ufh_return_temp", precision: 1, unit: "degC" },
      flow: {
        entity: "binary_sensor.ufh_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    }
  ],
  annotations: [
    {
      id: "outside",
      x: 91,
      y: 80,
      text: "Outdoor",
      binding: {
        entity: "sensor.outdoor_temperature",
        precision: 1,
        unit: "degC"
      },
      tone: "cold",
      align: "end"
    }
  ]
}, St = {
  title: "Pellet + buffer system",
  subtitle: "Pellet boiler with stratified storage, DHW station and underfloor heating",
  header_badges: [
    {
      id: "pellet_flow",
      label: "Flow",
      tone: "hot",
      binding: {
        entity: "sensor.pellet_boiler_supply",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "buffer_top",
      label: "Buffer top",
      tone: "mixed",
      binding: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" }
    },
    {
      id: "silo",
      label: "Silo",
      tone: "neutral",
      binding: {
        entity: "sensor.pellet_storage_level",
        precision: 0,
        unit: "%"
      }
    }
  ],
  components: [
    {
      id: "pellet_boiler",
      kind: "pellet_boiler",
      label: "Pellet boiler",
      subtitle: "Modulating biomass",
      x: 8,
      y: 34,
      width: 18,
      height: 24,
      accent: "hot",
      state_entity: "binary_sensor.pellet_boiler_active",
      primary: {
        entity: "sensor.pellet_boiler_supply",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.pellet_boiler_return",
        label: "Return",
        precision: 1,
        unit: "degC"
      },
      tertiary: {
        entity: "sensor.pellet_storage_level",
        label: "Silo",
        precision: 0,
        unit: "%"
      }
    },
    {
      id: "buffer",
      kind: "tank",
      label: "Buffer tank",
      subtitle: "1000 l",
      x: 34,
      y: 18,
      width: 18,
      height: 58,
      accent: "mixed",
      metrics: [
        {
          entity: "sensor.buffer_top_temp",
          label: "Top",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_mid_temp",
          label: "Middle",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_bottom_temp",
          label: "Bottom",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_charge_level",
          label: "Charge",
          precision: 0,
          unit: "%"
        }
      ],
      primary: {
        entity: "sensor.buffer_top_temp",
        label: "Top",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.buffer_mid_temp",
        label: "Middle",
        precision: 1,
        unit: "degC"
      },
      tertiary: {
        entity: "sensor.buffer_bottom_temp",
        label: "Bottom",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "frischwasser",
      kind: "freshwater_station",
      label: "Freshwater station",
      subtitle: "Instant DHW",
      x: 60,
      y: 22,
      width: 12,
      height: 18,
      accent: "mixed",
      state_entity: "binary_sensor.dhw_charge_active",
      primary: {
        entity: "sensor.dhw_supply_temp",
        label: "DHW",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "ufh",
      kind: "underfloor",
      label: "Underfloor loop",
      subtitle: "Mixed circuit",
      x: 68,
      y: 52,
      width: 24,
      height: 18,
      accent: "cold",
      state_entity: "binary_sensor.ufh_circuit_active",
      primary: {
        entity: "sensor.ufh_supply_temp",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.ufh_return_temp",
        label: "Return",
        precision: 1,
        unit: "degC"
      }
    }
  ],
  connections: [
    {
      id: "pellet_supply",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 26, y: 42 },
        { x: 34, y: 42 }
      ],
      flow: {
        entity: "binary_sensor.pellet_boiler_active",
        active_states: ["on"]
      }
    },
    {
      id: "pellet_return",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 34, y: 58 },
        { x: 26, y: 58 }
      ],
      flow: {
        entity: "binary_sensor.pellet_boiler_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "buffer_to_dhw",
      medium: "hot",
      width: 1.2,
      points: [
        { x: 52, y: 30 },
        { x: 60, y: 30 }
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"]
      }
    },
    {
      id: "dhw_return",
      medium: "cold",
      width: 1.2,
      points: [
        { x: 60, y: 36 },
        { x: 52, y: 36 }
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "buffer_to_ufh",
      medium: "mixed",
      width: 1.3,
      points: [
        { x: 52, y: 52 },
        { x: 60, y: 52 },
        { x: 60, y: 61 },
        { x: 68, y: 61 }
      ],
      binding: { entity: "sensor.ufh_supply_temp", precision: 1, unit: "degC" },
      flow: {
        entity: "binary_sensor.ufh_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "ufh_return",
      medium: "cold",
      width: 1.3,
      points: [
        { x: 68, y: 68 },
        { x: 58, y: 68 },
        { x: 58, y: 66 },
        { x: 52, y: 66 }
      ],
      binding: { entity: "sensor.ufh_return_temp", precision: 1, unit: "degC" },
      flow: {
        entity: "binary_sensor.ufh_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    }
  ],
  annotations: [
    {
      id: "pellets",
      x: 10,
      y: 66,
      text: "Pellet stock",
      binding: {
        entity: "sensor.pellet_storage_level",
        precision: 0,
        unit: "%"
      },
      tone: "neutral"
    }
  ]
}, Et = {
  title: "Log wood + pellet hybrid",
  subtitle: "Combined biomass plant with log boiler, pellet boiler and central buffer",
  header_badges: [
    {
      id: "buffer_top",
      label: "Buffer top",
      tone: "hot",
      binding: { entity: "sensor.buffer_top_temp", precision: 1, unit: "degC" }
    },
    {
      id: "log_flow",
      label: "Log boiler",
      tone: "mixed",
      binding: {
        entity: "sensor.log_boiler_supply",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "pellet_flow",
      label: "Pellet boiler",
      tone: "hot",
      binding: {
        entity: "sensor.pellet_boiler_supply",
        precision: 1,
        unit: "degC"
      }
    }
  ],
  components: [
    {
      id: "log_boiler",
      kind: "log_boiler",
      label: "Log boiler",
      subtitle: "Batch-fired wood",
      x: 8,
      y: 18,
      width: 18,
      height: 24,
      accent: "hot",
      state_entity: "binary_sensor.log_boiler_active",
      primary: {
        entity: "sensor.log_boiler_supply",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.log_boiler_return",
        label: "Return",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "pellet_boiler",
      kind: "pellet_boiler",
      label: "Pellet boiler",
      subtitle: "Automatic backup",
      x: 8,
      y: 52,
      width: 18,
      height: 24,
      accent: "mixed",
      state_entity: "binary_sensor.pellet_boiler_active",
      primary: {
        entity: "sensor.pellet_boiler_supply",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.pellet_boiler_return",
        label: "Return",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "buffer",
      kind: "tank",
      label: "Hybrid buffer",
      subtitle: "1500 l",
      x: 36,
      y: 18,
      width: 18,
      height: 62,
      accent: "mixed",
      metrics: [
        {
          entity: "sensor.buffer_top_temp",
          label: "Top",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_mid_temp",
          label: "Middle",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_bottom_temp",
          label: "Bottom",
          precision: 1,
          unit: "degC"
        },
        {
          entity: "sensor.buffer_charge_level",
          label: "Charge",
          precision: 0,
          unit: "%"
        }
      ],
      primary: {
        entity: "sensor.buffer_top_temp",
        label: "Top",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.buffer_mid_temp",
        label: "Middle",
        precision: 1,
        unit: "degC"
      },
      tertiary: {
        entity: "sensor.buffer_bottom_temp",
        label: "Bottom",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "frischwasser",
      kind: "freshwater_station",
      label: "Freshwater station",
      subtitle: "DHW module",
      x: 64,
      y: 20,
      width: 12,
      height: 18,
      accent: "mixed",
      state_entity: "binary_sensor.dhw_charge_active",
      primary: {
        entity: "sensor.dhw_supply_temp",
        label: "DHW",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "radiator",
      kind: "radiator",
      label: "Radiator circuit",
      subtitle: "High-temp loop",
      x: 78,
      y: 18,
      width: 16,
      height: 14,
      accent: "hot",
      state_entity: "binary_sensor.heating_circuit_active",
      primary: {
        entity: "sensor.heating_supply_temp",
        label: "Flow",
        precision: 1,
        unit: "degC"
      }
    },
    {
      id: "ufh",
      kind: "underfloor",
      label: "Underfloor circuit",
      subtitle: "Low-temp loop",
      x: 72,
      y: 54,
      width: 22,
      height: 18,
      accent: "cold",
      state_entity: "binary_sensor.ufh_circuit_active",
      primary: {
        entity: "sensor.ufh_supply_temp",
        label: "Flow",
        precision: 1,
        unit: "degC"
      },
      secondary: {
        entity: "sensor.ufh_return_temp",
        label: "Return",
        precision: 1,
        unit: "degC"
      }
    }
  ],
  connections: [
    {
      id: "log_to_buffer",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 26, y: 30 },
        { x: 36, y: 30 }
      ],
      flow: {
        entity: "binary_sensor.log_boiler_active",
        active_states: ["on"]
      }
    },
    {
      id: "buffer_to_log",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 36, y: 38 },
        { x: 26, y: 38 }
      ],
      flow: {
        entity: "binary_sensor.log_boiler_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "pellet_to_buffer",
      medium: "hot",
      width: 1.4,
      points: [
        { x: 26, y: 64 },
        { x: 36, y: 64 }
      ],
      flow: {
        entity: "binary_sensor.pellet_boiler_active",
        active_states: ["on"]
      }
    },
    {
      id: "buffer_to_pellet",
      medium: "cold",
      width: 1.4,
      points: [
        { x: 36, y: 72 },
        { x: 26, y: 72 }
      ],
      flow: {
        entity: "binary_sensor.pellet_boiler_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "buffer_to_dhw",
      medium: "hot",
      width: 1.2,
      points: [
        { x: 54, y: 28 },
        { x: 64, y: 28 }
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"]
      }
    },
    {
      id: "dhw_return",
      medium: "cold",
      width: 1.2,
      points: [
        { x: 64, y: 34 },
        { x: 54, y: 34 }
      ],
      flow: {
        entity: "binary_sensor.dhw_charge_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "buffer_to_radiator",
      medium: "hot",
      width: 1.3,
      points: [
        { x: 54, y: 40 },
        { x: 68, y: 40 },
        { x: 68, y: 25 },
        { x: 78, y: 25 }
      ],
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "radiator_return",
      medium: "cold",
      width: 1.3,
      points: [
        { x: 94, y: 25 },
        { x: 97, y: 25 },
        { x: 97, y: 82 },
        { x: 54, y: 82 }
      ],
      flow: {
        entity: "binary_sensor.heating_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    },
    {
      id: "buffer_to_ufh",
      medium: "mixed",
      width: 1.3,
      points: [
        { x: 54, y: 58 },
        { x: 64, y: 58 },
        { x: 64, y: 63 },
        { x: 72, y: 63 }
      ],
      binding: { entity: "sensor.ufh_supply_temp", precision: 1, unit: "degC" },
      flow: {
        entity: "binary_sensor.ufh_circuit_active",
        active_states: ["on"]
      }
    },
    {
      id: "ufh_return",
      medium: "cold",
      width: 1.3,
      points: [
        { x: 72, y: 68 },
        { x: 62, y: 68 },
        { x: 62, y: 76 },
        { x: 54, y: 76 }
      ],
      binding: { entity: "sensor.ufh_return_temp", precision: 1, unit: "degC" },
      flow: {
        entity: "binary_sensor.ufh_circuit_active",
        active_states: ["on"],
        direction: "reverse"
      }
    }
  ],
  annotations: [
    {
      id: "storage",
      x: 8,
      y: 84,
      text: "Pellet silo",
      binding: {
        entity: "sensor.pellet_storage_level",
        precision: 0,
        unit: "%"
      },
      tone: "neutral"
    }
  ]
}, Ie = (t) => {
  switch (t) {
    case "heat_pump_hybrid":
      return wt;
    case "buffer_core":
      return Ct;
    case "oil_boiler_classic":
      return kt;
    case "gas_condensing":
      return At;
    case "pellet_buffer":
      return St;
    case "logwood_pellet_hybrid":
      return Et;
    default:
      return;
  }
}, je = (t) => {
  const e = Ie(t);
  if (!e)
    throw new Error(`Unknown preset: ${t}`);
  return {
    preset: t,
    title: e.title,
    subtitle: e.subtitle,
    components: e.components,
    connections: e.connections,
    annotations: e.annotations,
    header_badges: e.header_badges
  };
}, v = (t, e) => {
  if (!t || typeof t != "object" || Array.isArray(t))
    throw new Error(`${e} must be an object.`);
  return t;
}, _ = (t, e, { required: i = !1 } = {}) => {
  if (t == null || t === "") {
    if (i)
      throw new Error(`${e} is required.`);
    return;
  }
  if (typeof t != "string")
    throw new Error(`${e} must be a string.`);
  return t;
}, m = (t, e, { required: i = !1 } = {}) => {
  if (t == null || t === "") {
    if (i)
      throw new Error(`${e} is required.`);
    return;
  }
  if (typeof t != "number" || Number.isNaN(t))
    throw new Error(`${e} must be a number.`);
  return t;
}, $e = (t, e) => typeof t == "boolean" ? t : e, f = (t, e, i, n) => {
  if (t == null || t === "")
    return n;
  if (typeof t != "string" || !i.includes(t))
    throw new Error(`${e} must be one of: ${i.join(", ")}.`);
  return t;
}, E = (t, e, i) => {
  if (t == null)
    return [];
  if (!Array.isArray(t))
    throw new Error(`${e} must be an array.`);
  return t.map(i);
}, Pt = (t, e) => {
  const i = v(t, `point[${e}]`);
  return {
    x: m(i.x, `point[${e}].x`, { required: !0 }),
    y: m(i.y, `point[${e}].y`, { required: !0 })
  };
}, P = (t, e) => {
  if (t == null)
    return;
  const i = v(t, e), n = i.thresholds === void 0 ? void 0 : {
    warning: m(
      v(i.thresholds, `${e}.thresholds`).warning,
      `${e}.thresholds.warning`
    ),
    critical: m(
      v(i.thresholds, `${e}.thresholds`).critical,
      `${e}.thresholds.critical`
    )
  };
  return {
    entity: _(i.entity, `${e}.entity`, { required: !0 }),
    attribute: _(i.attribute, `${e}.attribute`),
    label: _(i.label, `${e}.label`),
    unit: _(i.unit, `${e}.unit`),
    precision: m(i.precision, `${e}.precision`),
    thresholds: n,
    unavailable_label: _(
      i.unavailable_label,
      `${e}.unavailable_label`
    )
  };
}, Mt = (t, e, i) => {
  const n = P(t, `${i}[${e}]`);
  if (!n?.label)
    throw new Error(`${i}[${e}].label is required.`);
  return {
    ...n,
    label: n.label
  };
}, Tt = (t, e) => {
  if (t == null)
    return;
  const i = v(t, e);
  return {
    entity: _(i.entity, `${e}.entity`),
    attribute: _(i.attribute, `${e}.attribute`),
    active_states: E(
      i.active_states,
      `${e}.active_states`,
      (n, r) => _(n, `${e}.active_states[${r}]`, { required: !0 })
    ),
    active_above: m(i.active_above, `${e}.active_above`),
    direction: f(
      i.direction,
      `${e}.direction`,
      ["forward", "reverse"],
      "forward"
    )
  };
}, Ht = (t, e) => {
  const i = v(t, `components[${e}]`);
  return {
    id: _(i.id, `components[${e}].id`, { required: !0 }),
    kind: f(
      i.kind,
      `components[${e}].kind`,
      [
        "tank",
        "solar",
        "heat_pump",
        "boiler",
        "oil_boiler",
        "gas_boiler",
        "pellet_boiler",
        "log_boiler",
        "radiator",
        "underfloor",
        "manifold",
        "hydraulic_separator",
        "freshwater_station",
        "chimney",
        "pump",
        "valve",
        "block",
        "label"
      ],
      "block"
    ),
    x: m(i.x, `components[${e}].x`, { required: !0 }),
    y: m(i.y, `components[${e}].y`, { required: !0 }),
    width: m(i.width, `components[${e}].width`, {
      required: !0
    }),
    height: m(i.height, `components[${e}].height`, {
      required: !0
    }),
    label: _(i.label, `components[${e}].label`, {
      required: !0
    }),
    subtitle: _(i.subtitle, `components[${e}].subtitle`),
    accent: f(
      i.accent,
      `components[${e}].accent`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    state_entity: _(
      i.state_entity,
      `components[${e}].state_entity`
    ),
    metrics: E(
      i.metrics,
      `components[${e}].metrics`,
      (n, r) => Mt(n, r, `components[${e}].metrics`)
    ),
    primary: P(i.primary, `components[${e}].primary`),
    secondary: P(
      i.secondary,
      `components[${e}].secondary`
    ),
    tertiary: P(
      i.tertiary,
      `components[${e}].tertiary`
    ),
    rotation: m(i.rotation, `components[${e}].rotation`)
  };
}, Ot = (t, e) => {
  const i = v(t, `connections[${e}]`), n = E(
    i.points,
    `connections[${e}].points`,
    Pt
  );
  if (n.length < 2)
    throw new Error(
      `connections[${e}].points must contain at least 2 points.`
    );
  return {
    id: _(i.id, `connections[${e}].id`, {
      required: !0
    }),
    points: n,
    medium: f(
      i.medium,
      `connections[${e}].medium`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    width: m(i.width, `connections[${e}].width`) ?? 1.1,
    label: _(i.label, `connections[${e}].label`),
    binding: P(
      i.binding,
      `connections[${e}].binding`
    ),
    flow: Tt(i.flow, `connections[${e}].flow`)
  };
}, Lt = (t, e) => {
  const i = v(t, `annotations[${e}]`);
  return {
    id: _(i.id, `annotations[${e}].id`, {
      required: !0
    }),
    x: m(i.x, `annotations[${e}].x`, { required: !0 }),
    y: m(i.y, `annotations[${e}].y`, { required: !0 }),
    text: _(i.text, `annotations[${e}].text`),
    binding: P(
      i.binding,
      `annotations[${e}].binding`
    ),
    tone: f(
      i.tone,
      `annotations[${e}].tone`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    align: f(
      i.align,
      `annotations[${e}].align`,
      ["start", "middle", "end"],
      "start"
    )
  };
}, Nt = (t, e) => {
  const i = v(t, `header_badges[${e}]`);
  return {
    id: _(i.id, `header_badges[${e}].id`, { required: !0 }),
    label: _(i.label, `header_badges[${e}].label`, {
      required: !0
    }),
    tone: f(
      i.tone,
      `header_badges[${e}].tone`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    binding: P(i.binding, `header_badges[${e}].binding`)
  };
}, K = (t) => {
  if (!t || typeof t != "object")
    throw new Error("Card configuration must be an object.");
  if (!t.type)
    throw new Error("Missing Lovelace card type.");
  const e = f(
    t.preset,
    "preset",
    [
      "heat_pump_hybrid",
      "buffer_core",
      "oil_boiler_classic",
      "gas_condensing",
      "pellet_buffer",
      "logwood_pellet_hybrid",
      "custom"
    ],
    ze
  ), i = e === "custom" ? void 0 : Ie(e), n = E(
    t.components,
    "components",
    Ht
  ), r = E(
    t.connections,
    "connections",
    Ot
  ), o = E(
    t.annotations,
    "annotations",
    Lt
  ), s = E(
    t.header_badges,
    "header_badges",
    Nt
  ), c = n.length > 0 ? n : i?.components ?? [], l = r.length > 0 ? r : i?.connections ?? [], p = o.length > 0 ? o : i?.annotations ?? [], g = s.length > 0 ? s : i?.header_badges ?? [];
  if (c.length === 0)
    throw new Error(a("componentsRequired", t.language));
  if (l.length === 0)
    throw new Error(a("connectionsRequired", t.language));
  return {
    ...t,
    preset: e,
    title: t.title ?? i?.title,
    subtitle: t.subtitle ?? i?.subtitle,
    language: f(
      t.language,
      "language",
      ["system", "en", "de"],
      "system"
    ),
    theme_mode: f(
      t.theme_mode,
      "theme_mode",
      ["auto", "light", "dark"],
      "auto"
    ),
    aspect_ratio: _(t.aspect_ratio, "aspect_ratio") ?? Ue,
    min_card_height: m(t.min_card_height, "min_card_height") ?? Fe,
    background_style: f(
      t.background_style,
      "background_style",
      ["aurora", "grid", "flat"],
      De
    ),
    flow_animation: $e(t.flow_animation, !0),
    show_legend: $e(t.show_legend, !0),
    components: c,
    connections: l,
    annotations: p,
    header_badges: g
  };
}, Bt = () => ({
  type: "custom:phac-visulizer-card",
  ...je(ze),
  language: "system",
  theme_mode: "auto",
  background_style: De,
  aspect_ratio: Ue,
  min_card_height: Fe,
  flow_animation: !0,
  show_legend: !0
}), Rt = (t, e) => e.attribute ? t.attributes[e.attribute] : t.state, qe = (t) => {
  if (typeof t == "number")
    return Number.isFinite(t) ? t : void 0;
  if (typeof t == "string" && t.trim() !== "") {
    const e = Number(t);
    return Number.isFinite(e) ? e : void 0;
  }
}, k = (t, e, i) => {
  if (!e)
    return;
  const n = t?.states[e.entity];
  if (!n)
    return {
      text: e.unavailable_label ?? a("missingEntity", i),
      raw: void 0,
      status: "missing",
      severity: "warning"
    };
  const r = Rt(n, e);
  if (r === "unavailable")
    return {
      text: e.unavailable_label ?? a("unavailable", i, t),
      raw: r,
      status: "unavailable",
      severity: "warning"
    };
  if (r === "unknown" || r === void 0 || r === null || r === "")
    return {
      text: e.unavailable_label ?? a("unknown", i, t),
      raw: r,
      status: "unknown",
      severity: "warning"
    };
  const o = qe(r), s = e.unit?.replace("degC", "°C") ?? (typeof n.attributes.unit_of_measurement == "string" ? n.attributes.unit_of_measurement : void 0);
  let c = String(r);
  if (o !== void 0) {
    const p = e.precision ?? 0;
    c = `${o.toFixed(p)}${s ? ` ${s.replace("degC", "°C")}` : ""}`;
  }
  let l = "normal";
  return o !== void 0 && e.thresholds?.critical !== void 0 && (l = o >= e.thresholds.critical ? "critical" : l), o !== void 0 && e.thresholds?.warning !== void 0 && l !== "critical" && (l = o >= e.thresholds.warning ? "warning" : l), {
    text: c,
    raw: r,
    numeric: o,
    unit: s,
    status: "ok",
    severity: l
  };
}, Ut = (t, e) => {
  if (!e?.entity || !t)
    return !1;
  const i = t.states[e.entity];
  if (!i)
    return !1;
  const n = e.attribute ? i.attributes[e.attribute] : i.state, r = qe(n);
  return r !== void 0 && e.active_above !== void 0 ? r > e.active_above : typeof n == "string" && e.active_states && e.active_states.length > 0 ? e.active_states.includes(n) : n === "on" || n === !0;
}, V = (t) => `var(--phac-${t ?? "neutral"})`, Ft = (t, e = 1.6) => {
  if (t.length < 2)
    return "";
  if (t.length === 2)
    return `M ${t[0].x} ${t[0].y} L ${t[1].x} ${t[1].y}`;
  let i = `M ${t[0].x} ${t[0].y}`;
  for (let r = 1; r < t.length - 1; r += 1) {
    const o = t[r - 1], s = t[r], c = t[r + 1], l = Math.hypot(
      s.x - o.x,
      s.y - o.y
    ), p = Math.hypot(c.x - s.x, c.y - s.y), g = Math.min(
      e,
      l / 2,
      p / 2
    ), u = s.x - (s.x - o.x) / l * g, b = s.y - (s.y - o.y) / l * g, y = s.x + (c.x - s.x) / p * g, T = s.y + (c.y - s.y) / p * g;
    i += ` L ${u} ${b} Q ${s.x} ${s.y} ${y} ${T}`;
  }
  const n = t[t.length - 1];
  return i += ` L ${n.x} ${n.y}`, i;
}, A = (t, e) => {
  t?.entity && e.add(t.entity);
}, zt = (t) => {
  const e = /* @__PURE__ */ new Set();
  for (const i of t.components) {
    i.state_entity && e.add(i.state_entity), A(i.primary, e), A(i.secondary, e), A(i.tertiary, e);
    for (const n of i.metrics ?? [])
      A(n, e);
  }
  for (const i of t.connections)
    A(i.binding, e), i.flow?.entity && e.add(i.flow.entity);
  for (const i of t.annotations)
    A(i.binding, e);
  for (const i of t.header_badges)
    A(i.binding, e);
  return [...e];
}, xe = (t, e) => t ? e.map((i) => {
  const n = t.states[i];
  return n ? `${i}:${n.state}:${JSON.stringify(n.attributes)}` : `${i}:missing`;
}).join("|") : "missing-hass", we = (t) => JSON.stringify(
  {
    components: t.components,
    connections: t.connections,
    annotations: t.annotations,
    header_badges: t.header_badges
  },
  null,
  2
), Dt = (t, e) => {
  const i = JSON.parse(t), n = K({
    ...e,
    preset: "custom",
    components: i.components,
    connections: i.connections,
    annotations: i.annotations,
    header_badges: i.header_badges
  });
  return {
    preset: "custom",
    components: n.components,
    connections: n.connections,
    annotations: n.annotations,
    header_badges: n.header_badges
  };
}, Ve = Je`
  :host {
    --phac-hot: var(
      --state-climate-heat-color,
      var(--state-icon-active-color, #ff6b4a)
    );
    --phac-cold: var(--blue-color, #36c4ff);
    --phac-mixed: var(--purple-color, #9d5cff);
    --phac-neutral: var(--secondary-text-color, #8ea0b8);
    --phac-surface: color-mix(
      in srgb,
      var(--ha-card-background, var(--card-background-color, #111827)) 82%,
      transparent
    );
    --phac-surface-strong: color-mix(
      in srgb,
      var(--ha-card-background, var(--card-background-color, #111827)) 94%,
      black 6%
    );
    --phac-border: color-mix(
      in srgb,
      var(--divider-color, rgba(255, 255, 255, 0.12)) 70%,
      transparent
    );
    --phac-text-primary: var(--primary-text-color, #edf4ff);
    --phac-text-secondary: var(
      --secondary-text-color,
      rgba(225, 236, 255, 0.7)
    );
    --phac-font-family:
      var(--paper-font-body1_-_font-family, "Segoe UI Variable"), "Avenir Next",
      "Trebuchet MS", sans-serif;
    display: block;
  }

  :host([theme-mode="light"]) {
    --phac-surface: color-mix(
      in srgb,
      var(--ha-card-background, var(--card-background-color, #ffffff)) 92%,
      white 8%
    );
    --phac-surface-strong: color-mix(
      in srgb,
      var(--ha-card-background, var(--card-background-color, #ffffff)) 96%,
      white 4%
    );
  }

  ha-card {
    overflow: hidden;
    border: 1px solid var(--phac-border);
    background:
      radial-gradient(
        circle at 12% 18%,
        color-mix(in srgb, var(--phac-hot) 24%, transparent),
        transparent 28%
      ),
      radial-gradient(
        circle at 84% 14%,
        color-mix(in srgb, var(--phac-cold) 24%, transparent),
        transparent 30%
      ),
      radial-gradient(
        circle at 50% 80%,
        color-mix(in srgb, var(--phac-mixed) 20%, transparent),
        transparent 30%
      ),
      linear-gradient(
        155deg,
        color-mix(
          in srgb,
          var(--ha-card-background, var(--card-background-color, #101924)) 72%,
          black 28%
        ),
        color-mix(
          in srgb,
          var(--ha-card-background, var(--card-background-color, #101924)) 82%,
          black 18%
        )
      );
    color: var(--phac-text-primary);
    font-family: var(--phac-font-family);
    box-shadow: var(--ha-card-box-shadow, none);
  }

  .theme-light ha-card {
    background:
      radial-gradient(
        circle at 12% 18%,
        color-mix(in srgb, var(--phac-hot) 14%, transparent),
        transparent 28%
      ),
      radial-gradient(
        circle at 84% 14%,
        color-mix(in srgb, var(--phac-cold) 14%, transparent),
        transparent 30%
      ),
      radial-gradient(
        circle at 50% 80%,
        color-mix(in srgb, var(--phac-mixed) 12%, transparent),
        transparent 30%
      ),
      linear-gradient(
        155deg,
        color-mix(
          in srgb,
          var(--ha-card-background, var(--card-background-color, #ffffff)) 95%,
          white 5%
        ),
        color-mix(
          in srgb,
          var(--ha-card-background, var(--card-background-color, #ffffff)) 88%,
          var(--primary-background-color, #edf3fa) 12%
        )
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
      color-mix(in srgb, var(--phac-text-primary) 7%, transparent),
      color-mix(in srgb, var(--phac-text-primary) 3%, transparent)
    );
    border: 1px solid color-mix(in srgb, var(--phac-border) 85%, transparent);
    box-shadow: inset 0 1px 0
      color-mix(in srgb, var(--phac-text-primary) 5%, transparent);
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
      color-mix(in srgb, var(--phac-surface-strong) 72%, transparent),
      color-mix(in srgb, var(--phac-surface-strong) 92%, transparent)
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
        color-mix(in srgb, var(--phac-text-primary) 8%, transparent),
        color-mix(in srgb, var(--phac-text-primary) 3%, transparent)
      ),
      var(--phac-surface);
    border: 1px solid color-mix(in srgb, var(--phac-border) 85%, transparent);
    box-shadow:
      0 16px 30px rgba(0, 0, 0, 0.18),
      inset 0 1px 0 color-mix(in srgb, var(--phac-text-primary) 6%, transparent);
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

  .component.kind-underfloor::after {
    content: "";
    position: absolute;
    inset: 20% 14%;
    border-radius: 16px;
    background:
      repeating-linear-gradient(
        0deg,
        transparent 0,
        transparent 12%,
        color-mix(in srgb, var(--tone-color) 68%, white) 12%,
        color-mix(in srgb, var(--tone-color) 68%, white) 16%
      ),
      linear-gradient(
        90deg,
        color-mix(in srgb, var(--tone-color) 26%, transparent),
        transparent
      );
    opacity: 0.5;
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

  .component.kind-oil_boiler::after,
  .component.kind-gas_boiler::after,
  .component.kind-pellet_boiler::after,
  .component.kind-log_boiler::after {
    content: "";
    position: absolute;
    inset: 18%;
    border-radius: 12px;
    border: 1px solid
      color-mix(in srgb, var(--phac-text-primary) 14%, transparent);
    opacity: 0.7;
  }

  .component.kind-oil_boiler::before,
  .component.kind-gas_boiler::before,
  .component.kind-pellet_boiler::before,
  .component.kind-log_boiler::before {
    height: 46%;
  }

  .component.kind-oil_boiler::after {
    background:
      radial-gradient(
        circle at 30% 35%,
        color-mix(in srgb, var(--tone-color) 42%, transparent) 0 18%,
        transparent 19%
      ),
      linear-gradient(
        90deg,
        transparent 0 58%,
        color-mix(in srgb, var(--tone-color) 70%, white) 58% 64%,
        transparent 64% 100%
      );
  }

  .component.kind-gas_boiler::after {
    background:
      radial-gradient(
        circle at 32% 34%,
        color-mix(in srgb, var(--tone-color) 52%, transparent) 0 17%,
        transparent 18%
      ),
      radial-gradient(
        circle at 65% 34%,
        color-mix(in srgb, var(--phac-cold) 40%, transparent) 0 10%,
        transparent 11%
      ),
      linear-gradient(
        180deg,
        transparent 0 58%,
        color-mix(in srgb, var(--tone-color) 60%, transparent) 58% 64%,
        transparent 64% 100%
      );
  }

  .component.kind-pellet_boiler::after {
    background:
      radial-gradient(
        circle at 32% 34%,
        color-mix(in srgb, #d9b36c 72%, transparent) 0 8%,
        transparent 9%
      ),
      radial-gradient(
        circle at 50% 34%,
        color-mix(in srgb, #d9b36c 72%, transparent) 0 8%,
        transparent 9%
      ),
      radial-gradient(
        circle at 68% 34%,
        color-mix(in srgb, #d9b36c 72%, transparent) 0 8%,
        transparent 9%
      ),
      linear-gradient(
        180deg,
        transparent 0 54%,
        color-mix(in srgb, var(--tone-color) 60%, transparent) 54% 60%,
        transparent 60% 100%
      );
  }

  .component.kind-log_boiler::after {
    background:
      linear-gradient(
        45deg,
        transparent 0 42%,
        color-mix(in srgb, #9a6234 80%, transparent) 42% 48%,
        transparent 48% 100%
      ),
      linear-gradient(
        -45deg,
        transparent 0 42%,
        color-mix(in srgb, #9a6234 80%, transparent) 42% 48%,
        transparent 48% 100%
      ),
      radial-gradient(
        circle at center,
        color-mix(in srgb, var(--tone-color) 44%, transparent) 0 18%,
        transparent 19%
      );
  }

  .component.kind-manifold::after,
  .component.kind-boiler::after,
  .component.kind-hydraulic_separator::after,
  .component.kind-freshwater_station::after,
  .component.kind-block::after {
    content: "";
    position: absolute;
    inset: 18%;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    opacity: 0.5;
  }

  .component.kind-hydraulic_separator {
    border-radius: 28px;
  }

  .component.kind-hydraulic_separator::after {
    inset: 10% 34%;
    border-radius: 999px;
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--tone-color) 55%, transparent),
      color-mix(in srgb, var(--phac-cold) 32%, transparent)
    );
  }

  .component.kind-freshwater_station::after {
    background:
      linear-gradient(
        90deg,
        transparent 0 32%,
        color-mix(in srgb, var(--tone-color) 64%, transparent) 32% 38%,
        transparent 38% 100%
      ),
      linear-gradient(
        180deg,
        transparent 0 40%,
        color-mix(in srgb, var(--phac-cold) 46%, transparent) 40% 46%,
        transparent 46% 100%
      ),
      radial-gradient(
        circle at 68% 64%,
        color-mix(in srgb, var(--tone-color) 48%, transparent) 0 16%,
        transparent 17%
      );
  }

  .component.kind-chimney {
    border-radius: 18px 18px 10px 10px;
  }

  .component.kind-chimney::after {
    content: "";
    position: absolute;
    inset: 14% 30%;
    border-radius: 10px 10px 0 0;
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--tone-color) 24%, transparent),
      color-mix(in srgb, var(--phac-neutral) 64%, transparent)
    );
    opacity: 0.55;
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

  .builder-section {
    display: grid;
    gap: 12px;
    padding: 14px;
    border-radius: 18px;
    border: 1px solid color-mix(in srgb, var(--phac-border) 85%, transparent);
    background: color-mix(in srgb, var(--phac-surface) 92%, transparent);
  }

  .builder-header,
  .builder-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .builder-title,
  .subsection-title {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--phac-text-primary);
  }

  .builder-card,
  .builder-subcard {
    display: grid;
    gap: 10px;
    padding: 12px;
    border-radius: 14px;
    border: 1px solid color-mix(in srgb, var(--phac-border) 72%, transparent);
    background: color-mix(in srgb, var(--phac-surface-strong) 88%, transparent);
  }

  .inline-grid {
    display: grid;
    gap: 10px;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }

  .field-span {
    grid-column: 1 / -1;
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
var It = Object.defineProperty, jt = Object.getOwnPropertyDescriptor, le = (t, e, i, n) => {
  for (var r = n > 1 ? void 0 : n ? jt(e, i) : e, o = t.length - 1, s; o >= 0; o--)
    (s = t[o]) && (r = (n ? s(e, i, r) : s(r)) || r);
  return n && r && It(e, i, r), r;
};
const qt = (t) => t ? ["on", "heat", "heating", "running", "active", "open"].includes(
  t.toLowerCase()
) : !1;
let D = class extends O {
  constructor() {
    super(...arguments), this._trackedEntities = [];
  }
  static async getConfigElement() {
    return await Promise.resolve().then(() => Xt), document.createElement(Re);
  }
  static getStubConfig() {
    return Bt();
  }
  setConfig(t) {
    try {
      this._config = K(t), this._trackedEntities = zt(this._config);
    } catch (e) {
      const i = e instanceof Error ? e.message : String(e);
      throw new Error(
        `${a("configInvalid", t.language)}: ${i}`
      );
    }
  }
  getCardSize() {
    return this._config ? Math.max(4, Math.ceil(this._config.min_card_height / 90)) : 4;
  }
  getGridOptions() {
    const t = this._config ? Math.max(
      ve,
      Math.ceil(this._config.min_card_height / 90)
    ) : ve;
    return {
      columns: ft,
      rows: t,
      min_rows: t
    };
  }
  shouldUpdate(t) {
    if (t.has("_config"))
      return !0;
    if (t.has("hass")) {
      const e = t.get("hass");
      return xe(e, this._trackedEntities) !== xe(this.hass, this._trackedEntities);
    }
    return !0;
  }
  render() {
    if (!this._config)
      return this.renderError(
        a("configMissing", "system", this.hass),
        a("configMissingBody", "system", this.hass)
      );
    const t = this._config.theme_mode === "auto" ? window.matchMedia("(prefers-color-scheme: light)").matches ? "theme-light" : this._config.background_style === "grid" ? "theme-grid" : this._config.background_style === "flat" ? "theme-flat" : "theme-dark" : this._config.theme_mode === "light" ? "theme-light" : this._config.background_style === "grid" ? "theme-grid" : this._config.background_style === "flat" ? "theme-flat" : "theme-dark";
    return d`
      <ha-card>
        <div
          class=${q({
      shell: !0,
      [t]: !0
    })}
          style=${B({
      "--phac-aspect-ratio": this._config.aspect_ratio,
      "--phac-min-height": `${this._config.min_card_height}px`
    })}
        >
          <div class="header">
            <div class="headline">
              <div class="title">
                ${this._config.title ?? a("cardTitleFallback", this._config.language, this.hass)}
              </div>
              ${this._config.subtitle ? d`<div class="subtitle">${this._config.subtitle}</div>` : h}
            </div>
            ${this._config.header_badges.length > 0 ? d`<div class="badge-row">
                  ${this._config.header_badges.map(
      (e) => this.renderBadge(e)
    )}
                </div>` : h}
          </div>

          <div class="diagram-shell">
            <div class="panel-grid"></div>
            <svg
              viewBox=${`0 0 ${yt} ${vt}`}
              role="img"
              aria-label=${this._config.title ?? Ne}
            >
              ${this._config.connections.map(
      (e) => this.renderConnection(e)
    )}
              ${this._config.annotations.map(
      (e) => this.renderAnnotation(e)
    )}
            </svg>
            <div class="components">
              ${this._config.components.map(
      (e) => this.renderComponent(e)
    )}
            </div>
          </div>

          ${this._config.show_legend ? this.renderLegend() : h}
        </div>
      </ha-card>
    `;
  }
  renderError(t, e) {
    return d`
      <ha-card>
        <div class="error">
          <div class="error-title">${t}</div>
          <div>${e}</div>
        </div>
      </ha-card>
    `;
  }
  renderBadge(t) {
    const e = k(
      this.hass,
      t.binding,
      this._config?.language
    );
    return d`
      <div
        class="badge"
        style=${B({ "--tone-color": V(t.tone) })}
      >
        <span class="badge-label">${t.label}</span>
        <span class="badge-value"
          >${e?.text ?? a("unknown", this._config?.language, this.hass)}</span
        >
      </div>
    `;
  }
  renderConnection(t) {
    const e = Ft(t.points), i = this._config?.flow_animation ? Ut(this.hass, t.flow) : !1, n = t.flow?.direction === "reverse", r = this.getConnectionLabel(t), o = t.points[Math.floor(t.points.length / 2)];
    return ee`
      <g class=${q({ flowing: i, reverse: n })} style=${B({ color: V(t.medium) })}>
        <path class="pipe-base" d=${e} stroke="currentColor" stroke-width=${(t.width ?? 1.1) * 1.85}></path>
        <path class="pipe-core" d=${e} stroke="currentColor" stroke-width=${t.width ?? 1.1}></path>
        <path class="pipe-trace" d=${e}></path>
        ${r && o ? ee`
              <g class="pipe-label" transform=${`translate(${o.x}, ${o.y - 2.8})`}>
                <rect x="-7.2" y="-1.9" width="14.4" height="4.2"></rect>
                <text text-anchor="middle" dominant-baseline="middle">${r}</text>
              </g>
            ` : h}
      </g>
    `;
  }
  renderAnnotation(t) {
    const e = k(
      this.hass,
      t.binding,
      this._config?.language
    ), i = [t.text, e?.text].filter(Boolean).join(": ");
    return i ? ee`
      <g class="annotation" transform=${`translate(${t.x}, ${t.y})`}>
        <rect x="-6.5" y="-1.9" width="13" height="4.2"></rect>
        <text text-anchor=${t.align ?? "start"} dominant-baseline="middle">${i}</text>
      </g>
    ` : h;
  }
  renderComponent(t) {
    const e = t.state_entity ? this.hass?.states[t.state_entity]?.state : void 0, i = qt(e), n = this.getComponentMetrics(t), r = n.some(
      ([, o]) => o.severity === "critical"
    ) ? "component-critical" : n.some(([, o]) => o.severity === "warning") ? "component-warning" : "";
    return d`
      <div
        class=${q({
      component: !0,
      [`kind-${t.kind}`]: !0,
      active: i,
      [r]: !!r
    })}
        style=${B({
      left: `${t.x}%`,
      top: `${t.y}%`,
      width: `${t.width}%`,
      height: `${t.height}%`,
      transform: t.rotation ? `rotate(${t.rotation}deg)` : void 0,
      "--tone-color": V(t.accent)
    })}
      >
        <div class="component-top">
          <div class="component-title">${t.label}</div>
          ${t.subtitle ? d`<div class="component-subtitle">${t.subtitle}</div>` : h}
        </div>

        ${n.length > 0 ? d`
              <div class="component-metrics">
                ${n.map(
      ([o, s]) => d`
                    <div
                      class=${q({
        metric: !0,
        [`severity-${s.severity}`]: !0
      })}
                    >
                      <span class="metric-label">${o}</span>
                      <span class="metric-value">${s.text}</span>
                    </div>
                  `
    )}
              </div>
            ` : h}
      </div>
    `;
  }
  getComponentMetrics(t) {
    return t.metrics && t.metrics.length > 0 ? t.metrics.map(
      (e) => [
        e.label,
        k(this.hass, e, this._config?.language)
      ]
    ).filter(
      (e) => !!e[1]
    ) : [
      [
        t.primary?.label ?? "Main",
        k(this.hass, t.primary, this._config?.language)
      ],
      [
        t.secondary?.label ?? "Secondary",
        k(this.hass, t.secondary, this._config?.language)
      ],
      [
        t.tertiary?.label ?? "Tertiary",
        k(this.hass, t.tertiary, this._config?.language)
      ]
    ].filter((e) => !!e[1]);
  }
  renderLegend() {
    return this._config ? d`
      <div class="legend">
        ${this.renderLegendItem(
      "hot",
      a("legendHot", this._config.language, this.hass)
    )}
        ${this.renderLegendItem(
      "cold",
      a("legendCold", this._config.language, this.hass)
    )}
        ${this.renderLegendItem(
      "mixed",
      a("legendMixed", this._config.language, this.hass)
    )}
        ${this.renderLegendItem(
      "neutral",
      a("legendNeutral", this._config.language, this.hass)
    )}
      </div>
    ` : h;
  }
  renderLegendItem(t, e) {
    return d`
      <div
        class="legend-item"
        style=${B({ "--tone-color": V(t) })}
      >
        <span class="legend-swatch"></span>
        <span>${e}</span>
      </div>
    `;
  }
  getConnectionLabel(t) {
    const e = k(
      this.hass,
      t.binding,
      this._config?.language
    );
    return t.label && e?.text ? `${t.label}: ${e.text}` : e?.text ?? t.label;
  }
};
D.styles = Ve;
le([
  ae({ attribute: !1 })
], D.prototype, "hass", 2);
le([
  Z()
], D.prototype, "_config", 2);
D = le([
  Me(Be)
], D);
window.customCards = window.customCards || [];
window.customCards.push({
  type: Be,
  name: Ne,
  preview: !0,
  description: bt
});
var Vt = Object.defineProperty, Wt = Object.getOwnPropertyDescriptor, j = (t, e, i, n) => {
  for (var r = n > 1 ? void 0 : n ? Wt(e, i) : e, o = t.length - 1, s; o >= 0; o--)
    (s = t[o]) && (r = (n ? s(e, i, r) : s(r)) || r);
  return n && r && Vt(e, i, r), r;
};
const Jt = [
  "tank",
  "solar",
  "heat_pump",
  "boiler",
  "oil_boiler",
  "gas_boiler",
  "pellet_boiler",
  "log_boiler",
  "radiator",
  "underfloor",
  "manifold",
  "hydraulic_separator",
  "freshwater_station",
  "chimney",
  "pump",
  "valve",
  "block",
  "label"
], Gt = ["hot", "cold", "mixed", "neutral"], Kt = ["hot", "cold", "mixed", "neutral"];
let w = class extends O {
  constructor() {
    super(...arguments), this._schema = "", this.addComponent = () => {
      if (!this._config)
        return;
      const t = [
        ...this._config.components ?? [],
        {
          id: `component_${(this._config.components ?? []).length + 1}`,
          kind: "block",
          label: "New component",
          x: 10,
          y: 10,
          width: 18,
          height: 18,
          accent: "neutral",
          metrics: []
        }
      ];
      this.updateConfig({
        ...this._config,
        preset: "custom",
        components: t
      });
    }, this.addConnection = () => {
      if (!this._config)
        return;
      const t = [
        ...this._config.connections ?? [],
        {
          id: `connection_${(this._config.connections ?? []).length + 1}`,
          medium: "neutral",
          width: 1.1,
          points: [
            { x: 10, y: 20 },
            { x: 30, y: 20 }
          ]
        }
      ];
      this.updateConfig({
        ...this._config,
        preset: "custom",
        connections: t
      });
    }, this.loadSelectedPreset = () => {
      if (!this._config || !this._config.preset || this._config.preset === "custom")
        return;
      const t = je(
        this._config.preset
      );
      this.updateConfig({
        ...this._config,
        ...t
      });
    };
  }
  setConfig(t) {
    this._config = t, this._schema = we(K(t)), this._error = void 0;
  }
  render() {
    return this._config ? d`
      <div class="editor">
        <div class="editor-grid">
          ${this.renderTopLevelInput(
      "title",
      a("editorTitle", this._config.language, this.hass),
      this._config.title ?? ""
    )}
          ${this.renderTopLevelInput(
      "subtitle",
      a("editorSubtitle", this._config.language, this.hass),
      this._config.subtitle ?? ""
    )}
          ${this.renderTopLevelSelect(
      "language",
      a("editorLanguage", this._config.language, this.hass),
      this._config.language ?? "system",
      [
        [
          "system",
          a(
            "editorLanguageSystem",
            this._config.language,
            this.hass
          )
        ],
        [
          "en",
          a(
            "editorLanguageEnglish",
            this._config.language,
            this.hass
          )
        ],
        [
          "de",
          a(
            "editorLanguageGerman",
            this._config.language,
            this.hass
          )
        ]
      ]
    )}
          ${this.renderTopLevelSelect(
      "theme_mode",
      a("editorTheme", this._config.language, this.hass),
      this._config.theme_mode ?? "auto",
      [
        [
          "auto",
          a("editorThemeAuto", this._config.language, this.hass)
        ],
        [
          "light",
          a("editorThemeLight", this._config.language, this.hass)
        ],
        [
          "dark",
          a("editorThemeDark", this._config.language, this.hass)
        ]
      ]
    )}
          ${this.renderTopLevelInput(
      "aspect_ratio",
      a("editorAspectRatio", this._config.language, this.hass),
      this._config.aspect_ratio ?? "16 / 9"
    )}
          ${this.renderTopLevelInput(
      "min_card_height",
      a("editorMinHeight", this._config.language, this.hass),
      String(this._config.min_card_height ?? 420),
      "number"
    )}
          ${this.renderPresetSelect()}
        </div>

        <div class="switch-row">
          ${this.renderCheckbox(
      "show_legend",
      a("editorShowLegend", this._config.language, this.hass),
      this._config.show_legend ?? !0
    )}
          ${this.renderCheckbox(
      "flow_animation",
      a("editorAnimateFlow", this._config.language, this.hass),
      this._config.flow_animation ?? !0
    )}
        </div>

        <button type="button" @click=${this.loadSelectedPreset}>
          ${a("editorLoadPreset", this._config.language, this.hass)}
        </button>

        ${this.renderComponentBuilder()} ${this.renderConnectionBuilder()}
        ${this.renderAdvancedJson()}
      </div>
    ` : d``;
  }
  renderTopLevelInput(t, e, i, n = "text") {
    return d`
      <div class="field">
        <label for=${String(t)}>${e}</label>
        <input
          id=${String(t)}
          type=${n}
          .value=${i}
          @change=${(r) => this.updateScalar(
      t,
      r.target.value,
      n
    )}
        />
      </div>
    `;
  }
  renderTopLevelSelect(t, e, i, n) {
    return d`
      <div class="field">
        <label for=${String(t)}>${e}</label>
        <select
          id=${String(t)}
          .value=${i}
          @change=${(r) => this.updateScalar(t, r.target.value)}
        >
          ${n.map(
      ([r, o]) => d`<option value=${r}>${o}</option>`
    )}
        </select>
      </div>
    `;
  }
  renderPresetSelect() {
    const t = this._config;
    if (!t)
      return null;
    const e = t.language;
    return this.renderTopLevelSelect(
      "preset",
      a("editorPreset", e, this.hass),
      t.preset ?? "heat_pump_hybrid",
      [
        [
          "heat_pump_hybrid",
          a("presetHeatPumpHybrid", e, this.hass)
        ],
        ["buffer_core", a("presetBufferCore", e, this.hass)],
        [
          "oil_boiler_classic",
          a("presetOilBoilerClassic", e, this.hass)
        ],
        [
          "gas_condensing",
          a("presetGasCondensing", e, this.hass)
        ],
        ["pellet_buffer", a("presetPelletBuffer", e, this.hass)],
        [
          "logwood_pellet_hybrid",
          a("presetLogwoodPelletHybrid", e, this.hass)
        ],
        ["custom", a("presetCustom", e, this.hass)]
      ]
    );
  }
  renderCheckbox(t, e, i) {
    return d`
      <label class="switch">
        <input
          type="checkbox"
          .checked=${i}
          @change=${(n) => this.updateBoolean(t, n.target.checked)}
        />
        <span>${e}</span>
      </label>
    `;
  }
  renderComponentBuilder() {
    const t = this._config;
    if (!t)
      return h;
    const e = t.components ?? [];
    return d`
      <section class="builder-section">
        <div class="builder-header">
          <div class="builder-title">
            ${a("editorComponents", t.language, this.hass)}
          </div>
          <button type="button" @click=${this.addComponent}>
            ${a("editorAddComponent", t.language, this.hass)}
          </button>
        </div>

        ${e.map(
      (i, n) => d`
            <div class="builder-card">
              <div class="inline-grid">
                ${this.renderComponentField(
        n,
        "label",
        i.label,
        "Label"
      )}
                ${this.renderComponentField(
        n,
        "subtitle",
        i.subtitle ?? "",
        "Subtitle"
      )}
                ${this.renderComponentSelect(
        n,
        "kind",
        a("editorKind", t.language, this.hass),
        i.kind,
        Jt
      )}
                ${this.renderComponentSelect(
        n,
        "accent",
        a("editorAccent", t.language, this.hass),
        i.accent ?? "neutral",
        Gt
      )}
                ${this.renderComponentField(
        n,
        "state_entity",
        i.state_entity ?? "",
        a("editorStateEntity", t.language, this.hass)
      )}
                ${this.renderComponentField(
        n,
        "x",
        String(i.x),
        "X",
        "number"
      )}
                ${this.renderComponentField(
        n,
        "y",
        String(i.y),
        "Y",
        "number"
      )}
                ${this.renderComponentField(
        n,
        "width",
        String(i.width),
        "Width",
        "number"
      )}
                ${this.renderComponentField(
        n,
        "height",
        String(i.height),
        "Height",
        "number"
      )}
              </div>

              <div class="subsection-title">
                ${a("editorMetrics", t.language, this.hass)}
              </div>
              ${(i.metrics ?? []).map(
        (r, o) => d`
                  <div class="builder-subcard">
                    <div class="inline-grid">
                      <div class="field">
                        <label>Label</label>
                        <input
                          .value=${r.label}
                          @change=${(s) => this.updateMetricField(
          n,
          o,
          "label",
          s.target.value
        )}
                        />
                      </div>
                      <div class="field">
                        <label>Entity</label>
                        <input
                          .value=${r.entity}
                          @change=${(s) => this.updateMetricField(
          n,
          o,
          "entity",
          s.target.value
        )}
                        />
                      </div>
                      <div class="field">
                        <label>Unit</label>
                        <input
                          .value=${r.unit ?? ""}
                          @change=${(s) => this.updateMetricField(
          n,
          o,
          "unit",
          s.target.value
        )}
                        />
                      </div>
                      <div class="field">
                        <label>Precision</label>
                        <input
                          type="number"
                          .value=${String(r.precision ?? 0)}
                          @change=${(s) => this.updateMetricField(
          n,
          o,
          "precision",
          s.target.value,
          "number"
        )}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      @click=${() => this.removeMetric(n, o)}
                    >
                      ${a("editorRemove", t.language, this.hass)}
                    </button>
                  </div>
                `
      )}
              <div class="builder-actions">
                <button type="button" @click=${() => this.addMetric(n)}>
                  ${a("editorAddMetric", t.language, this.hass)}
                </button>
                <button
                  type="button"
                  @click=${() => this.removeComponent(n)}
                >
                  ${a("editorRemove", t.language, this.hass)}
                </button>
              </div>
            </div>
          `
    )}
      </section>
    `;
  }
  renderConnectionBuilder() {
    const t = this._config;
    if (!t)
      return h;
    const e = t.connections ?? [];
    return d`
      <section class="builder-section">
        <div class="builder-header">
          <div class="builder-title">
            ${a("editorConnections", t.language, this.hass)}
          </div>
          <button type="button" @click=${this.addConnection}>
            ${a("editorAddConnection", t.language, this.hass)}
          </button>
        </div>

        ${e.map(
      (i, n) => d`
            <div class="builder-card">
              <div class="inline-grid">
                ${this.renderConnectionField(n, "id", i.id, "ID")}
                ${this.renderConnectionField(
        n,
        "label",
        i.label ?? "",
        "Label"
      )}
                ${this.renderConnectionSelect(
        n,
        "medium",
        a("editorMedium", t.language, this.hass),
        i.medium ?? "neutral",
        Kt
      )}
                ${this.renderConnectionField(
        n,
        "width",
        String(i.width ?? 1.1),
        "Width",
        "number"
      )}
                <div class="field field-span">
                  <label
                    >${a(
        "editorPoints",
        t.language,
        this.hass
      )}</label
                  >
                  <input
                    .value=${this.formatPoints(i)}
                    @change=${(r) => this.updateConnectionPoints(
        n,
        r.target.value
      )}
                  />
                </div>
                <div class="field">
                  <label>Binding entity</label>
                  <input
                    .value=${i.binding?.entity ?? ""}
                    @change=${(r) => this.updateConnectionNested(
        n,
        "binding",
        "entity",
        r.target.value
      )}
                  />
                </div>
                <div class="field">
                  <label>Flow entity</label>
                  <input
                    .value=${i.flow?.entity ?? ""}
                    @change=${(r) => this.updateConnectionNested(
        n,
        "flow",
        "entity",
        r.target.value
      )}
                  />
                </div>
                <div class="field">
                  <label>Active states</label>
                  <input
                    .value=${(i.flow?.active_states ?? []).join(", ")}
                    @change=${(r) => this.updateConnectionActiveStates(
        n,
        r.target.value
      )}
                  />
                </div>
                <div class="field">
                  <label>Direction</label>
                  <select
                    .value=${i.flow?.direction ?? "forward"}
                    @change=${(r) => this.updateConnectionNested(
        n,
        "flow",
        "direction",
        r.target.value
      )}
                  >
                    <option value="forward">forward</option>
                    <option value="reverse">reverse</option>
                  </select>
                </div>
              </div>
              <div class="builder-actions">
                <button
                  type="button"
                  @click=${() => this.removeConnection(n)}
                >
                  ${a("editorRemove", t.language, this.hass)}
                </button>
              </div>
            </div>
          `
    )}
      </section>
    `;
  }
  renderAdvancedJson() {
    const t = this._config;
    return t ? d`
      <section class="builder-section">
        <div class="builder-title">
          ${a("editorAdvancedJson", t.language, this.hass)}
        </div>
        <div class="field">
          <label for="schema">
            ${a("editorSchema", t.language, this.hass)}
          </label>
          <textarea
            id="schema"
            .value=${this._schema}
            @input=${this.onSchemaInput}
            @change=${this.applySchema}
          ></textarea>
          <div class="hint">
            ${a("editorSchemaHelp", t.language, this.hass)}
          </div>
          ${this._error ? d`<div class="hint error-text">${this._error}</div>` : h}
        </div>
      </section>
    ` : h;
  }
  renderComponentField(t, e, i, n, r = "text") {
    return d`
      <div class="field">
        <label>${n}</label>
        <input
          type=${r}
          .value=${i}
          @change=${(o) => this.updateComponentField(
      t,
      e,
      o.target.value,
      r
    )}
        />
      </div>
    `;
  }
  renderComponentSelect(t, e, i, n, r) {
    return d`
      <div class="field">
        <label>${i}</label>
        <select
          .value=${n}
          @change=${(o) => this.updateComponentField(
      t,
      e,
      o.target.value
    )}
        >
          ${r.map(
      (o) => d`<option value=${o}>${o}</option>`
    )}
        </select>
      </div>
    `;
  }
  renderConnectionField(t, e, i, n, r = "text") {
    return d`
      <div class="field">
        <label>${n}</label>
        <input
          type=${r}
          .value=${i}
          @change=${(o) => this.updateConnectionField(
      t,
      e,
      o.target.value,
      r
    )}
        />
      </div>
    `;
  }
  renderConnectionSelect(t, e, i, n, r) {
    return d`
      <div class="field">
        <label>${i}</label>
        <select
          .value=${n}
          @change=${(o) => this.updateConnectionField(
      t,
      e,
      o.target.value
    )}
        >
          ${r.map(
      (o) => d`<option value=${o}>${o}</option>`
    )}
        </select>
      </div>
    `;
  }
  updateScalar(t, e, i = "text") {
    if (!this._config)
      return;
    const n = i === "number" ? Number(e || 0) : e === "" ? void 0 : e;
    this.updateConfig({
      ...this._config,
      [t]: n
    });
  }
  updateBoolean(t, e) {
    this._config && this.updateConfig({
      ...this._config,
      [t]: e
    });
  }
  updateComponentField(t, e, i, n = "text") {
    if (!this._config)
      return;
    const r = [...this._config.components ?? []], o = r[t], s = n === "number" ? Number(i || 0) : i || void 0;
    r[t] = {
      ...o,
      [e]: s
    }, this.updateConfig({
      ...this._config,
      preset: "custom",
      components: r
    });
  }
  removeComponent(t) {
    if (!this._config)
      return;
    const e = (this._config.components ?? []).filter(
      (i, n) => n !== t
    );
    this.updateConfig({
      ...this._config,
      preset: "custom",
      components: e
    });
  }
  addMetric(t) {
    if (!this._config)
      return;
    const e = [...this._config.components ?? []], i = e[t];
    e[t] = {
      ...i,
      metrics: [
        ...i.metrics ?? [],
        {
          label: "Metric",
          entity: "sensor.example",
          precision: 1
        }
      ]
    }, this.updateConfig({
      ...this._config,
      preset: "custom",
      components: e
    });
  }
  updateMetricField(t, e, i, n, r = "text") {
    if (!this._config)
      return;
    const o = [...this._config.components ?? []], s = o[t], c = [...s.metrics ?? []], l = c[e];
    c[e] = {
      ...l,
      [i]: r === "number" ? Number(n || 0) : n
    }, o[t] = {
      ...s,
      metrics: c
    }, this.updateConfig({
      ...this._config,
      preset: "custom",
      components: o
    });
  }
  removeMetric(t, e) {
    if (!this._config)
      return;
    const i = [...this._config.components ?? []], n = i[t];
    i[t] = {
      ...n,
      metrics: (n.metrics ?? []).filter(
        (r, o) => o !== e
      )
    }, this.updateConfig({
      ...this._config,
      preset: "custom",
      components: i
    });
  }
  updateConnectionField(t, e, i, n = "text") {
    if (!this._config)
      return;
    const r = [...this._config.connections ?? []], o = r[t];
    r[t] = {
      ...o,
      [e]: n === "number" ? Number(i || 0) : i || void 0
    }, this.updateConfig({
      ...this._config,
      preset: "custom",
      connections: r
    });
  }
  updateConnectionPoints(t, e) {
    if (this._config)
      try {
        const i = [...this._config.connections ?? []];
        i[t] = {
          ...i[t],
          points: this.parsePoints(e)
        }, this._error = void 0, this.updateConfig({
          ...this._config,
          preset: "custom",
          connections: i
        });
      } catch (i) {
        this._error = i instanceof Error ? i.message : String(i);
      }
  }
  updateConnectionNested(t, e, i, n) {
    if (!this._config)
      return;
    const r = [...this._config.connections ?? []], o = r[t], s = {
      ...o[e] ?? {},
      [i]: n || void 0
    };
    r[t] = {
      ...o,
      [e]: s
    }, this.updateConfig({
      ...this._config,
      preset: "custom",
      connections: r
    });
  }
  updateConnectionActiveStates(t, e) {
    if (!this._config)
      return;
    const i = [...this._config.connections ?? []], n = i[t];
    i[t] = {
      ...n,
      flow: {
        ...n.flow ?? {},
        active_states: e.split(",").map((r) => r.trim()).filter(Boolean)
      }
    }, this.updateConfig({
      ...this._config,
      preset: "custom",
      connections: i
    });
  }
  removeConnection(t) {
    if (!this._config)
      return;
    const e = (this._config.connections ?? []).filter(
      (i, n) => n !== t
    );
    this.updateConfig({
      ...this._config,
      preset: "custom",
      connections: e
    });
  }
  formatPoints(t) {
    return t.points.map((e) => `${e.x},${e.y}`).join(" | ");
  }
  parsePoints(t) {
    const e = t.split("|").map((i) => i.trim()).filter(Boolean).map((i) => {
      const [n, r] = i.split(",").map((c) => c.trim()), o = Number(n), s = Number(r);
      if (Number.isNaN(o) || Number.isNaN(s))
        throw new Error("Points must be provided as x,y | x,y.");
      return { x: o, y: s };
    });
    if (e.length < 2)
      throw new Error("At least two points are required.");
    return e;
  }
  onSchemaInput(t) {
    this._schema = t.target.value;
  }
  applySchema() {
    if (this._config)
      try {
        const t = Dt(this._schema, this._config);
        this._error = void 0, this.updateConfig({
          ...this._config,
          ...t
        });
      } catch (t) {
        this._error = t instanceof Error ? t.message : a("editorInvalidJson", this._config.language, this.hass);
      }
  }
  updateConfig(t) {
    const e = K(t);
    this._config = {
      ...t,
      components: e.components,
      connections: e.connections,
      annotations: e.annotations,
      header_badges: e.header_badges
    }, this._schema = we(e), this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
w.styles = Ve;
j([
  ae({ attribute: !1 })
], w.prototype, "hass", 2);
j([
  Z()
], w.prototype, "_config", 2);
j([
  Z()
], w.prototype, "_schema", 2);
j([
  Z()
], w.prototype, "_error", 2);
w = j([
  Me(Re)
], w);
const Xt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get PhacVisulizerEditor() {
    return w;
  }
}, Symbol.toStringTag, { value: "Module" }));
