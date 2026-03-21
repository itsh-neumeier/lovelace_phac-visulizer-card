/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const J = globalThis, it = J.ShadowRoot && (J.ShadyCSS === void 0 || J.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, nt = Symbol(), lt = /* @__PURE__ */ new WeakMap();
let St = class {
  constructor(t, i, n) {
    if (this._$cssResult$ = !0, n !== nt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (it && t === void 0) {
      const n = i !== void 0 && i.length === 1;
      n && (t = lt.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && lt.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Wt = (e) => new St(typeof e == "string" ? e : e + "", void 0, nt), Gt = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((n, r, s) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + e[s + 1], e[0]);
  return new St(i, e, nt);
}, Kt = (e, t) => {
  if (it) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const n = document.createElement("style"), r = J.litNonce;
    r !== void 0 && n.setAttribute("nonce", r), n.textContent = i.cssText, e.appendChild(n);
  }
}, ht = it ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const n of t.cssRules) i += n.cssText;
  return Wt(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Xt, defineProperty: Zt, getOwnPropertyDescriptor: Yt, getOwnPropertyNames: Qt, getOwnPropertySymbols: te, getPrototypeOf: ee } = Object, X = globalThis, pt = X.trustedTypes, ie = pt ? pt.emptyScript : "", ne = X.reactiveElementPolyfillSupport, R = (e, t) => e, W = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? ie : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let i = e;
  switch (t) {
    case Boolean:
      i = e !== null;
      break;
    case Number:
      i = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(e);
      } catch {
        i = null;
      }
  }
  return i;
} }, rt = (e, t) => !Xt(e, t), ut = { attribute: !0, type: String, converter: W, reflect: !1, useDefault: !1, hasChanged: rt };
Symbol.metadata ??= Symbol("metadata"), X.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let T = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = ut) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const n = Symbol(), r = this.getPropertyDescriptor(t, n, i);
      r !== void 0 && Zt(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, i, n) {
    const { get: r, set: s } = Yt(this.prototype, t) ?? { get() {
      return this[i];
    }, set(o) {
      this[i] = o;
    } };
    return { get: r, set(o) {
      const c = r?.call(this);
      s?.call(this, o), this.requestUpdate(t, c, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ut;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const t = ee(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const i = this.properties, n = [...Qt(i), ...te(i)];
      for (const r of n) this.createProperty(r, i[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [n, r] of i) this.elementProperties.set(n, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, n] of this.elementProperties) {
      const r = this._$Eu(i, n);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const n = new Set(t.flat(1 / 0).reverse());
      for (const r of n) i.unshift(ht(r));
    } else t !== void 0 && i.push(ht(t));
    return i;
  }
  static _$Eu(t, i) {
    const n = i.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const n of i.keys()) this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Kt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, n) {
    this._$AK(t, n);
  }
  _$ET(t, i) {
    const n = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, n);
    if (r !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : W).toAttribute(i, n.type);
      this._$Em = t, s == null ? this.removeAttribute(r) : this.setAttribute(r, s), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const n = this.constructor, r = n._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const s = n.getPropertyOptions(r), o = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : W;
      this._$Em = r;
      const c = o.fromAttribute(i, s.type);
      this[r] = c ?? this._$Ej?.get(r) ?? c, this._$Em = null;
    }
  }
  requestUpdate(t, i, n, r = !1, s) {
    if (t !== void 0) {
      const o = this.constructor;
      if (r === !1 && (s = this[t]), n ??= o.getPropertyOptions(t), !((n.hasChanged ?? rt)(s, i) || n.useDefault && n.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, n)))) return;
      this.C(t, i, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: n, reflect: r, wrapped: s }, o) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? i ?? this[t]), s !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || n || (i = void 0), this._$AL.set(t, i)), r === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, s] of this._$Ep) this[r] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [r, s] of n) {
        const { wrapped: o } = s, c = this[r];
        o !== !0 || this._$AL.has(r) || c === void 0 || this.C(r, void 0, s, c);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
T.elementStyles = [], T.shadowRootOptions = { mode: "open" }, T[R("elementProperties")] = /* @__PURE__ */ new Map(), T[R("finalized")] = /* @__PURE__ */ new Map(), ne?.({ ReactiveElement: T }), (X.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const st = globalThis, gt = (e) => e, G = st.trustedTypes, mt = G ? G.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, Et = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, Ct = "?" + v, re = `<${Ct}>`, E = document, z = () => E.createComment(""), B = (e) => e === null || typeof e != "object" && typeof e != "function", ot = Array.isArray, se = (e) => ot(e) || typeof e?.[Symbol.iterator] == "function", Q = `[ 	
\f\r]`, U = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ft = /-->/g, _t = />/g, A = RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), bt = /'/g, yt = /"/g, kt = /^(?:script|style|textarea|title)$/i, Pt = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), m = Pt(1), tt = Pt(2), x = Symbol.for("lit-noChange"), p = Symbol.for("lit-nothing"), $t = /* @__PURE__ */ new WeakMap(), S = E.createTreeWalker(E, 129);
function Tt(e, t) {
  if (!ot(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return mt !== void 0 ? mt.createHTML(t) : t;
}
const oe = (e, t) => {
  const i = e.length - 1, n = [];
  let r, s = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = U;
  for (let c = 0; c < i; c++) {
    const a = e[c];
    let l, u, h = -1, _ = 0;
    for (; _ < a.length && (o.lastIndex = _, u = o.exec(a), u !== null); ) _ = o.lastIndex, o === U ? u[1] === "!--" ? o = ft : u[1] !== void 0 ? o = _t : u[2] !== void 0 ? (kt.test(u[2]) && (r = RegExp("</" + u[2], "g")), o = A) : u[3] !== void 0 && (o = A) : o === A ? u[0] === ">" ? (o = r ?? U, h = -1) : u[1] === void 0 ? h = -2 : (h = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? A : u[3] === '"' ? yt : bt) : o === yt || o === bt ? o = A : o === ft || o === _t ? o = U : (o = A, r = void 0);
    const y = o === A && e[c + 1].startsWith("/>") ? " " : "";
    s += o === U ? a + re : h >= 0 ? (n.push(l), a.slice(0, h) + Et + a.slice(h) + v + y) : a + v + (h === -2 ? c : y);
  }
  return [Tt(e, s + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), n];
};
class D {
  constructor({ strings: t, _$litType$: i }, n) {
    let r;
    this.parts = [];
    let s = 0, o = 0;
    const c = t.length - 1, a = this.parts, [l, u] = oe(t, i);
    if (this.el = D.createElement(l, n), S.currentNode = this.el.content, i === 2 || i === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (r = S.nextNode()) !== null && a.length < c; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const h of r.getAttributeNames()) if (h.endsWith(Et)) {
          const _ = u[o++], y = r.getAttribute(h).split(v), C = /([.?@])?(.*)/.exec(_);
          a.push({ type: 1, index: s, name: C[2], strings: y, ctor: C[1] === "." ? ce : C[1] === "?" ? de : C[1] === "@" ? le : Z }), r.removeAttribute(h);
        } else h.startsWith(v) && (a.push({ type: 6, index: s }), r.removeAttribute(h));
        if (kt.test(r.tagName)) {
          const h = r.textContent.split(v), _ = h.length - 1;
          if (_ > 0) {
            r.textContent = G ? G.emptyScript : "";
            for (let y = 0; y < _; y++) r.append(h[y], z()), S.nextNode(), a.push({ type: 2, index: ++s });
            r.append(h[_], z());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Ct) a.push({ type: 2, index: s });
      else {
        let h = -1;
        for (; (h = r.data.indexOf(v, h + 1)) !== -1; ) a.push({ type: 7, index: s }), h += v.length - 1;
      }
      s++;
    }
  }
  static createElement(t, i) {
    const n = E.createElement("template");
    return n.innerHTML = t, n;
  }
}
function L(e, t, i = e, n) {
  if (t === x) return t;
  let r = n !== void 0 ? i._$Co?.[n] : i._$Cl;
  const s = B(t) ? void 0 : t._$litDirective$;
  return r?.constructor !== s && (r?._$AO?.(!1), s === void 0 ? r = void 0 : (r = new s(e), r._$AT(e, i, n)), n !== void 0 ? (i._$Co ??= [])[n] = r : i._$Cl = r), r !== void 0 && (t = L(e, r._$AS(e, t.values), r, n)), t;
}
class ae {
  constructor(t, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: i }, parts: n } = this._$AD, r = (t?.creationScope ?? E).importNode(i, !0);
    S.currentNode = r;
    let s = S.nextNode(), o = 0, c = 0, a = n[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let l;
        a.type === 2 ? l = new j(s, s.nextSibling, this, t) : a.type === 1 ? l = new a.ctor(s, a.name, a.strings, this, t) : a.type === 6 && (l = new he(s, this, t)), this._$AV.push(l), a = n[++c];
      }
      o !== a?.index && (s = S.nextNode(), o++);
    }
    return S.currentNode = E, r;
  }
  p(t) {
    let i = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(t, n, i), i += n.strings.length - 2) : n._$AI(t[i])), i++;
  }
}
class j {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, n, r) {
    this.type = 2, this._$AH = p, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && t?.nodeType === 11 && (t = i.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, i = this) {
    t = L(this, t, i), B(t) ? t === p || t == null || t === "" ? (this._$AH !== p && this._$AR(), this._$AH = p) : t !== this._$AH && t !== x && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : se(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== p && B(this._$AH) ? this._$AA.nextSibling.data = t : this.T(E.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: n } = t, r = typeof n == "number" ? this._$AC(t) : (n.el === void 0 && (n.el = D.createElement(Tt(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === r) this._$AH.p(i);
    else {
      const s = new ae(r, this), o = s.u(this.options);
      s.p(i), this.T(o), this._$AH = s;
    }
  }
  _$AC(t) {
    let i = $t.get(t.strings);
    return i === void 0 && $t.set(t.strings, i = new D(t)), i;
  }
  k(t) {
    ot(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let n, r = 0;
    for (const s of t) r === i.length ? i.push(n = new j(this.O(z()), this.O(z()), this, this.options)) : n = i[r], n._$AI(s), r++;
    r < i.length && (this._$AR(n && n._$AB.nextSibling, r), i.length = r);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const n = gt(t).nextSibling;
      gt(t).remove(), t = n;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class Z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, n, r, s) {
    this.type = 1, this._$AH = p, this._$AN = void 0, this.element = t, this.name = i, this._$AM = r, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = p;
  }
  _$AI(t, i = this, n, r) {
    const s = this.strings;
    let o = !1;
    if (s === void 0) t = L(this, t, i, 0), o = !B(t) || t !== this._$AH && t !== x, o && (this._$AH = t);
    else {
      const c = t;
      let a, l;
      for (t = s[0], a = 0; a < s.length - 1; a++) l = L(this, c[n + a], i, a), l === x && (l = this._$AH[a]), o ||= !B(l) || l !== this._$AH[a], l === p ? t = p : t !== p && (t += (l ?? "") + s[a + 1]), this._$AH[a] = l;
    }
    o && !r && this.j(t);
  }
  j(t) {
    t === p ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ce extends Z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === p ? void 0 : t;
  }
}
class de extends Z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== p);
  }
}
class le extends Z {
  constructor(t, i, n, r, s) {
    super(t, i, n, r, s), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = L(this, t, i, 0) ?? p) === x) return;
    const n = this._$AH, r = t === p && n !== p || t.capture !== n.capture || t.once !== n.once || t.passive !== n.passive, s = t !== p && (n === p || r);
    r && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class he {
  constructor(t, i, n) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    L(this, t);
  }
}
const pe = st.litHtmlPolyfillSupport;
pe?.(D, j), (st.litHtmlVersions ??= []).push("3.3.2");
const ue = (e, t, i) => {
  const n = i?.renderBefore ?? t;
  let r = n._$litPart$;
  if (r === void 0) {
    const s = i?.renderBefore ?? null;
    n._$litPart$ = r = new j(t.insertBefore(z(), s), s, void 0, i ?? {});
  }
  return r._$AI(e), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const at = globalThis;
let H = class extends T {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ue(i, this.renderRoot, this.renderOptions);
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
H._$litElement$ = !0, H.finalized = !0, at.litElementHydrateSupport?.({ LitElement: H });
const ge = at.litElementPolyfillSupport;
ge?.({ LitElement: H });
(at.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Mt = (e) => (t, i) => {
  i !== void 0 ? i.addInitializer(() => {
    customElements.define(e, t);
  }) : customElements.define(e, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const me = { attribute: !0, type: String, converter: W, reflect: !1, hasChanged: rt }, fe = (e = me, t, i) => {
  const { kind: n, metadata: r } = i;
  let s = globalThis.litPropertyMetadata.get(r);
  if (s === void 0 && globalThis.litPropertyMetadata.set(r, s = /* @__PURE__ */ new Map()), n === "setter" && ((e = Object.create(e)).wrapped = !0), s.set(i.name, e), n === "accessor") {
    const { name: o } = i;
    return { set(c) {
      const a = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(o, a, e, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(o, void 0, e, c), c;
    } };
  }
  if (n === "setter") {
    const { name: o } = i;
    return function(c) {
      const a = this[o];
      t.call(this, c), this.requestUpdate(o, a, e, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function ct(e) {
  return (t, i) => typeof i == "object" ? fe(e, t, i) : ((n, r, s) => {
    const o = r.hasOwnProperty(s);
    return r.constructor.createProperty(s, n), o ? Object.getOwnPropertyDescriptor(r, s) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Y(e) {
  return ct({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ht = { ATTRIBUTE: 1 }, Ot = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Lt = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, n) {
    this._$Ct = t, this._$AM = i, this._$Ci = n;
  }
  _$AS(t, i) {
    return this.update(t, i);
  }
  update(t, i) {
    return this.render(...i);
  }
};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const V = Ot(class extends Lt {
  constructor(e) {
    if (super(e), e.type !== Ht.ATTRIBUTE || e.name !== "class" || e.strings?.length > 2) throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.");
  }
  render(e) {
    return " " + Object.keys(e).filter((t) => e[t]).join(" ") + " ";
  }
  update(e, [t]) {
    if (this.st === void 0) {
      this.st = /* @__PURE__ */ new Set(), e.strings !== void 0 && (this.nt = new Set(e.strings.join(" ").split(/\s/).filter((n) => n !== "")));
      for (const n in t) t[n] && !this.nt?.has(n) && this.st.add(n);
      return this.render(t);
    }
    const i = e.element.classList;
    for (const n of this.st) n in t || (i.remove(n), this.st.delete(n));
    for (const n in t) {
      const r = !!t[n];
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
const Ut = "important", _e = " !" + Ut, N = Ot(class extends Lt {
  constructor(e) {
    if (super(e), e.type !== Ht.ATTRIBUTE || e.name !== "style" || e.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(e) {
    return Object.keys(e).reduce((t, i) => {
      const n = e[i];
      return n == null ? t : t + `${i = i.includes("-") ? i : i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${n};`;
    }, "");
  }
  update(e, [t]) {
    const { style: i } = e.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const n of this.ft) t[n] == null && (this.ft.delete(n), n.includes("-") ? i.removeProperty(n) : i[n] = null);
    for (const n in t) {
      const r = t[n];
      if (r != null) {
        this.ft.add(n);
        const s = typeof r == "string" && r.endsWith(_e);
        n.includes("-") || s ? i.setProperty(n, s ? r.slice(0, -11) : r, s ? Ut : "") : i[n] = r;
      }
    }
    return x;
  }
}), Nt = "PHAC Visulizer", be = "Animated SHK/HVAC process schematic card for Home Assistant", Rt = "phac-visulizer-card", zt = "phac-visulizer-card-editor", Bt = "16 / 9", Dt = 420, ye = 12, vt = 6, It = "heat_pump_hybrid", jt = "aurora", $e = 100, ve = 100, xe = {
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
    presetCustom: "Eigenes Schema"
  }
}, we = (e, t) => e && e !== "system" ? e : (t?.language ?? t?.locale?.language ?? (typeof navigator < "u" ? navigator.language : "en")).toLowerCase().startsWith("de") ? "de" : "en", d = (e, t, i) => xe[we(t, i)][e], Ae = {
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
}, Se = {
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
}, qt = (e) => {
  switch (e) {
    case "heat_pump_hybrid":
      return Ae;
    case "buffer_core":
      return Se;
    default:
      return;
  }
}, Vt = (e) => {
  const t = qt(e);
  if (!t)
    throw new Error(`Unknown preset: ${e}`);
  return {
    preset: e,
    title: t.title,
    subtitle: t.subtitle,
    components: t.components,
    connections: t.connections,
    annotations: t.annotations,
    header_badges: t.header_badges
  };
}, $ = (e, t) => {
  if (!e || typeof e != "object" || Array.isArray(e))
    throw new Error(`${t} must be an object.`);
  return e;
}, g = (e, t, { required: i = !1 } = {}) => {
  if (e == null || e === "") {
    if (i)
      throw new Error(`${t} is required.`);
    return;
  }
  if (typeof e != "string")
    throw new Error(`${t} must be a string.`);
  return e;
}, f = (e, t, { required: i = !1 } = {}) => {
  if (e == null || e === "") {
    if (i)
      throw new Error(`${t} is required.`);
    return;
  }
  if (typeof e != "number" || Number.isNaN(e))
    throw new Error(`${t} must be a number.`);
  return e;
}, xt = (e, t) => typeof e == "boolean" ? e : t, b = (e, t, i, n) => {
  if (e == null || e === "")
    return n;
  if (typeof e != "string" || !i.includes(e))
    throw new Error(`${t} must be one of: ${i.join(", ")}.`);
  return e;
}, M = (e, t, i) => {
  if (e == null)
    return [];
  if (!Array.isArray(e))
    throw new Error(`${t} must be an array.`);
  return e.map(i);
}, Ee = (e, t) => {
  const i = $(e, `point[${t}]`);
  return {
    x: f(i.x, `point[${t}].x`, { required: !0 }),
    y: f(i.y, `point[${t}].y`, { required: !0 })
  };
}, O = (e, t) => {
  if (e == null)
    return;
  const i = $(e, t), n = i.thresholds === void 0 ? void 0 : {
    warning: f(
      $(i.thresholds, `${t}.thresholds`).warning,
      `${t}.thresholds.warning`
    ),
    critical: f(
      $(i.thresholds, `${t}.thresholds`).critical,
      `${t}.thresholds.critical`
    )
  };
  return {
    entity: g(i.entity, `${t}.entity`, { required: !0 }),
    attribute: g(i.attribute, `${t}.attribute`),
    label: g(i.label, `${t}.label`),
    unit: g(i.unit, `${t}.unit`),
    precision: f(i.precision, `${t}.precision`),
    thresholds: n,
    unavailable_label: g(
      i.unavailable_label,
      `${t}.unavailable_label`
    )
  };
}, Ce = (e, t) => {
  if (e == null)
    return;
  const i = $(e, t);
  return {
    entity: g(i.entity, `${t}.entity`),
    attribute: g(i.attribute, `${t}.attribute`),
    active_states: M(
      i.active_states,
      `${t}.active_states`,
      (n, r) => g(n, `${t}.active_states[${r}]`, { required: !0 })
    ),
    active_above: f(i.active_above, `${t}.active_above`),
    direction: b(
      i.direction,
      `${t}.direction`,
      ["forward", "reverse"],
      "forward"
    )
  };
}, ke = (e, t) => {
  const i = $(e, `components[${t}]`);
  return {
    id: g(i.id, `components[${t}].id`, { required: !0 }),
    kind: b(
      i.kind,
      `components[${t}].kind`,
      [
        "tank",
        "solar",
        "heat_pump",
        "boiler",
        "radiator",
        "manifold",
        "pump",
        "valve",
        "block",
        "label"
      ],
      "block"
    ),
    x: f(i.x, `components[${t}].x`, { required: !0 }),
    y: f(i.y, `components[${t}].y`, { required: !0 }),
    width: f(i.width, `components[${t}].width`, {
      required: !0
    }),
    height: f(i.height, `components[${t}].height`, {
      required: !0
    }),
    label: g(i.label, `components[${t}].label`, {
      required: !0
    }),
    subtitle: g(i.subtitle, `components[${t}].subtitle`),
    accent: b(
      i.accent,
      `components[${t}].accent`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    state_entity: g(
      i.state_entity,
      `components[${t}].state_entity`
    ),
    primary: O(i.primary, `components[${t}].primary`),
    secondary: O(
      i.secondary,
      `components[${t}].secondary`
    ),
    tertiary: O(
      i.tertiary,
      `components[${t}].tertiary`
    ),
    rotation: f(i.rotation, `components[${t}].rotation`)
  };
}, Pe = (e, t) => {
  const i = $(e, `connections[${t}]`), n = M(
    i.points,
    `connections[${t}].points`,
    Ee
  );
  if (n.length < 2)
    throw new Error(
      `connections[${t}].points must contain at least 2 points.`
    );
  return {
    id: g(i.id, `connections[${t}].id`, {
      required: !0
    }),
    points: n,
    medium: b(
      i.medium,
      `connections[${t}].medium`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    width: f(i.width, `connections[${t}].width`) ?? 1.1,
    label: g(i.label, `connections[${t}].label`),
    binding: O(
      i.binding,
      `connections[${t}].binding`
    ),
    flow: Ce(i.flow, `connections[${t}].flow`)
  };
}, Te = (e, t) => {
  const i = $(e, `annotations[${t}]`);
  return {
    id: g(i.id, `annotations[${t}].id`, {
      required: !0
    }),
    x: f(i.x, `annotations[${t}].x`, { required: !0 }),
    y: f(i.y, `annotations[${t}].y`, { required: !0 }),
    text: g(i.text, `annotations[${t}].text`),
    binding: O(
      i.binding,
      `annotations[${t}].binding`
    ),
    tone: b(
      i.tone,
      `annotations[${t}].tone`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    align: b(
      i.align,
      `annotations[${t}].align`,
      ["start", "middle", "end"],
      "start"
    )
  };
}, Me = (e, t) => {
  const i = $(e, `header_badges[${t}]`);
  return {
    id: g(i.id, `header_badges[${t}].id`, { required: !0 }),
    label: g(i.label, `header_badges[${t}].label`, {
      required: !0
    }),
    tone: b(
      i.tone,
      `header_badges[${t}].tone`,
      ["hot", "cold", "mixed", "neutral"],
      "neutral"
    ),
    binding: O(i.binding, `header_badges[${t}].binding`)
  };
}, K = (e) => {
  if (!e || typeof e != "object")
    throw new Error("Card configuration must be an object.");
  if (!e.type)
    throw new Error("Missing Lovelace card type.");
  const t = b(
    e.preset,
    "preset",
    ["heat_pump_hybrid", "buffer_core", "custom"],
    It
  ), i = t === "custom" ? void 0 : qt(t), n = M(
    e.components,
    "components",
    ke
  ), r = M(
    e.connections,
    "connections",
    Pe
  ), s = M(
    e.annotations,
    "annotations",
    Te
  ), o = M(
    e.header_badges,
    "header_badges",
    Me
  ), c = n.length > 0 ? n : i?.components ?? [], a = r.length > 0 ? r : i?.connections ?? [], l = s.length > 0 ? s : i?.annotations ?? [], u = o.length > 0 ? o : i?.header_badges ?? [];
  if (c.length === 0)
    throw new Error(d("componentsRequired", e.language));
  if (a.length === 0)
    throw new Error(d("connectionsRequired", e.language));
  return {
    ...e,
    preset: t,
    title: e.title ?? i?.title,
    subtitle: e.subtitle ?? i?.subtitle,
    language: b(
      e.language,
      "language",
      ["system", "en", "de"],
      "system"
    ),
    theme_mode: b(
      e.theme_mode,
      "theme_mode",
      ["auto", "light", "dark"],
      "auto"
    ),
    aspect_ratio: g(e.aspect_ratio, "aspect_ratio") ?? Bt,
    min_card_height: f(e.min_card_height, "min_card_height") ?? Dt,
    background_style: b(
      e.background_style,
      "background_style",
      ["aurora", "grid", "flat"],
      jt
    ),
    flow_animation: xt(e.flow_animation, !0),
    show_legend: xt(e.show_legend, !0),
    components: c,
    connections: a,
    annotations: l,
    header_badges: u
  };
}, He = () => ({
  type: "custom:phac-visulizer-card",
  ...Vt(It),
  language: "system",
  theme_mode: "auto",
  background_style: jt,
  aspect_ratio: Bt,
  min_card_height: Dt,
  flow_animation: !0,
  show_legend: !0
}), Oe = (e, t) => t.attribute ? e.attributes[t.attribute] : e.state, Ft = (e) => {
  if (typeof e == "number")
    return Number.isFinite(e) ? e : void 0;
  if (typeof e == "string" && e.trim() !== "") {
    const t = Number(e);
    return Number.isFinite(t) ? t : void 0;
  }
}, k = (e, t, i) => {
  if (!t)
    return;
  const n = e?.states[t.entity];
  if (!n)
    return {
      text: t.unavailable_label ?? d("missingEntity", i),
      raw: void 0,
      status: "missing",
      severity: "warning"
    };
  const r = Oe(n, t);
  if (r === "unavailable")
    return {
      text: t.unavailable_label ?? d("unavailable", i, e),
      raw: r,
      status: "unavailable",
      severity: "warning"
    };
  if (r === "unknown" || r === void 0 || r === null || r === "")
    return {
      text: t.unavailable_label ?? d("unknown", i, e),
      raw: r,
      status: "unknown",
      severity: "warning"
    };
  const s = Ft(r), o = t.unit?.replace("degC", "°C") ?? (typeof n.attributes.unit_of_measurement == "string" ? n.attributes.unit_of_measurement : void 0);
  let c = String(r);
  if (s !== void 0) {
    const l = t.precision ?? 0;
    c = `${s.toFixed(l)}${o ? ` ${o.replace("degC", "°C")}` : ""}`;
  }
  let a = "normal";
  return s !== void 0 && t.thresholds?.critical !== void 0 && (a = s >= t.thresholds.critical ? "critical" : a), s !== void 0 && t.thresholds?.warning !== void 0 && a !== "critical" && (a = s >= t.thresholds.warning ? "warning" : a), {
    text: c,
    raw: r,
    numeric: s,
    unit: o,
    status: "ok",
    severity: a
  };
}, Le = (e, t) => {
  if (!t?.entity || !e)
    return !1;
  const i = e.states[t.entity];
  if (!i)
    return !1;
  const n = t.attribute ? i.attributes[t.attribute] : i.state, r = Ft(n);
  return r !== void 0 && t.active_above !== void 0 ? r > t.active_above : typeof n == "string" && t.active_states && t.active_states.length > 0 ? t.active_states.includes(n) : n === "on" || n === !0;
}, F = (e) => `var(--phac-${e ?? "neutral"})`, Ue = (e, t = 1.6) => {
  if (e.length < 2)
    return "";
  if (e.length === 2)
    return `M ${e[0].x} ${e[0].y} L ${e[1].x} ${e[1].y}`;
  let i = `M ${e[0].x} ${e[0].y}`;
  for (let r = 1; r < e.length - 1; r += 1) {
    const s = e[r - 1], o = e[r], c = e[r + 1], a = Math.hypot(
      o.x - s.x,
      o.y - s.y
    ), l = Math.hypot(c.x - o.x, c.y - o.y), u = Math.min(
      t,
      a / 2,
      l / 2
    ), h = o.x - (o.x - s.x) / a * u, _ = o.y - (o.y - s.y) / a * u, y = o.x + (c.x - o.x) / l * u, C = o.y + (c.y - o.y) / l * u;
    i += ` L ${h} ${_} Q ${o.x} ${o.y} ${y} ${C}`;
  }
  const n = e[e.length - 1];
  return i += ` L ${n.x} ${n.y}`, i;
}, P = (e, t) => {
  e?.entity && t.add(e.entity);
}, Ne = (e) => {
  const t = /* @__PURE__ */ new Set();
  for (const i of e.components)
    i.state_entity && t.add(i.state_entity), P(i.primary, t), P(i.secondary, t), P(i.tertiary, t);
  for (const i of e.connections)
    P(i.binding, t), i.flow?.entity && t.add(i.flow.entity);
  for (const i of e.annotations)
    P(i.binding, t);
  for (const i of e.header_badges)
    P(i.binding, t);
  return [...t];
}, wt = (e, t) => e ? t.map((i) => {
  const n = e.states[i];
  return n ? `${i}:${n.state}:${JSON.stringify(n.attributes)}` : `${i}:missing`;
}).join("|") : "missing-hass", At = (e) => JSON.stringify(
  {
    components: e.components,
    connections: e.connections,
    annotations: e.annotations,
    header_badges: e.header_badges
  },
  null,
  2
), Re = (e, t) => {
  const i = JSON.parse(e), n = K({
    ...t,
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
}, Jt = Gt`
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
var ze = Object.defineProperty, Be = Object.getOwnPropertyDescriptor, dt = (e, t, i, n) => {
  for (var r = n > 1 ? void 0 : n ? Be(t, i) : t, s = e.length - 1, o; s >= 0; s--)
    (o = e[s]) && (r = (n ? o(t, i, r) : o(r)) || r);
  return n && r && ze(t, i, r), r;
};
const De = (e) => e ? ["on", "heat", "heating", "running", "active", "open"].includes(
  e.toLowerCase()
) : !1, et = (e, t) => e?.label ?? t;
let I = class extends H {
  constructor() {
    super(...arguments), this._trackedEntities = [];
  }
  static async getConfigElement() {
    return await Promise.resolve().then(() => qe), document.createElement(zt);
  }
  static getStubConfig() {
    return He();
  }
  setConfig(e) {
    try {
      this._config = K(e), this._trackedEntities = Ne(this._config);
    } catch (t) {
      const i = t instanceof Error ? t.message : String(t);
      throw new Error(
        `${d("configInvalid", e.language)}: ${i}`
      );
    }
  }
  getCardSize() {
    return this._config ? Math.max(4, Math.ceil(this._config.min_card_height / 90)) : 4;
  }
  getGridOptions() {
    const e = this._config ? Math.max(
      vt,
      Math.ceil(this._config.min_card_height / 90)
    ) : vt;
    return {
      columns: ye,
      rows: e,
      min_rows: e
    };
  }
  shouldUpdate(e) {
    if (e.has("_config"))
      return !0;
    if (e.has("hass")) {
      const t = e.get("hass");
      return wt(t, this._trackedEntities) !== wt(this.hass, this._trackedEntities);
    }
    return !0;
  }
  render() {
    if (!this._config)
      return this.renderError(
        d("configMissing", "system", this.hass),
        d("configMissingBody", "system", this.hass)
      );
    const e = this._config.theme_mode === "auto" ? window.matchMedia("(prefers-color-scheme: light)").matches ? "theme-light" : this._config.background_style === "grid" ? "theme-grid" : this._config.background_style === "flat" ? "theme-flat" : "theme-dark" : this._config.theme_mode === "light" ? "theme-light" : this._config.background_style === "grid" ? "theme-grid" : this._config.background_style === "flat" ? "theme-flat" : "theme-dark";
    return m`
      <ha-card>
        <div
          class=${V({
      shell: !0,
      [e]: !0
    })}
          style=${N({
      "--phac-aspect-ratio": this._config.aspect_ratio,
      "--phac-min-height": `${this._config.min_card_height}px`
    })}
        >
          <div class="header">
            <div class="headline">
              <div class="title">
                ${this._config.title ?? d("cardTitleFallback", this._config.language, this.hass)}
              </div>
              ${this._config.subtitle ? m`<div class="subtitle">${this._config.subtitle}</div>` : p}
            </div>
            ${this._config.header_badges.length > 0 ? m`<div class="badge-row">
                  ${this._config.header_badges.map(
      (t) => this.renderBadge(t)
    )}
                </div>` : p}
          </div>

          <div class="diagram-shell">
            <div class="panel-grid"></div>
            <svg
              viewBox=${`0 0 ${$e} ${ve}`}
              role="img"
              aria-label=${this._config.title ?? Nt}
            >
              ${this._config.connections.map(
      (t) => this.renderConnection(t)
    )}
              ${this._config.annotations.map(
      (t) => this.renderAnnotation(t)
    )}
            </svg>
            <div class="components">
              ${this._config.components.map(
      (t) => this.renderComponent(t)
    )}
            </div>
          </div>

          ${this._config.show_legend ? this.renderLegend() : p}
        </div>
      </ha-card>
    `;
  }
  renderError(e, t) {
    return m`
      <ha-card>
        <div class="error">
          <div class="error-title">${e}</div>
          <div>${t}</div>
        </div>
      </ha-card>
    `;
  }
  renderBadge(e) {
    const t = k(
      this.hass,
      e.binding,
      this._config?.language
    );
    return m`
      <div
        class="badge"
        style=${N({ "--tone-color": F(e.tone) })}
      >
        <span class="badge-label">${e.label}</span>
        <span class="badge-value"
          >${t?.text ?? d("unknown", this._config?.language, this.hass)}</span
        >
      </div>
    `;
  }
  renderConnection(e) {
    const t = Ue(e.points), i = this._config?.flow_animation ? Le(this.hass, e.flow) : !1, n = e.flow?.direction === "reverse", r = this.getConnectionLabel(e), s = e.points[Math.floor(e.points.length / 2)];
    return tt`
      <g class=${V({ flowing: i, reverse: n })} style=${N({ color: F(e.medium) })}>
        <path class="pipe-base" d=${t} stroke="currentColor" stroke-width=${(e.width ?? 1.1) * 1.85}></path>
        <path class="pipe-core" d=${t} stroke="currentColor" stroke-width=${e.width ?? 1.1}></path>
        <path class="pipe-trace" d=${t}></path>
        ${r && s ? tt`
              <g class="pipe-label" transform=${`translate(${s.x}, ${s.y - 2.8})`}>
                <rect x="-7.2" y="-1.9" width="14.4" height="4.2"></rect>
                <text text-anchor="middle" dominant-baseline="middle">${r}</text>
              </g>
            ` : p}
      </g>
    `;
  }
  renderAnnotation(e) {
    const t = k(
      this.hass,
      e.binding,
      this._config?.language
    ), i = [e.text, t?.text].filter(Boolean).join(": ");
    return i ? tt`
      <g class="annotation" transform=${`translate(${e.x}, ${e.y})`}>
        <rect x="-6.5" y="-1.9" width="13" height="4.2"></rect>
        <text text-anchor=${e.align ?? "start"} dominant-baseline="middle">${i}</text>
      </g>
    ` : p;
  }
  renderComponent(e) {
    const t = k(
      this.hass,
      e.primary,
      this._config?.language
    ), i = k(
      this.hass,
      e.secondary,
      this._config?.language
    ), n = k(
      this.hass,
      e.tertiary,
      this._config?.language
    ), r = e.state_entity ? this.hass?.states[e.state_entity]?.state : void 0, s = De(r), o = [t, i, n].some(
      (a) => a?.severity === "critical"
    ) ? "component-critical" : [t, i, n].some(
      (a) => a?.severity === "warning"
    ) ? "component-warning" : "", c = [
      [et(e.primary, "Main"), t],
      [et(e.secondary, "Secondary"), i],
      [et(e.tertiary, "Tertiary"), n]
    ].filter((a) => !!a[1]);
    return m`
      <div
        class=${V({
      component: !0,
      [`kind-${e.kind}`]: !0,
      active: s,
      [o]: !!o
    })}
        style=${N({
      left: `${e.x}%`,
      top: `${e.y}%`,
      width: `${e.width}%`,
      height: `${e.height}%`,
      transform: e.rotation ? `rotate(${e.rotation}deg)` : void 0,
      "--tone-color": F(e.accent)
    })}
      >
        <div class="component-top">
          <div class="component-title">${e.label}</div>
          ${e.subtitle ? m`<div class="component-subtitle">${e.subtitle}</div>` : p}
        </div>

        ${c.length > 0 ? m`
              <div class="component-metrics">
                ${c.map(
      ([a, l]) => m`
                    <div
                      class=${V({
        metric: !0,
        [`severity-${l.severity}`]: !0
      })}
                    >
                      <span class="metric-label">${a}</span>
                      <span class="metric-value">${l.text}</span>
                    </div>
                  `
    )}
              </div>
            ` : p}
      </div>
    `;
  }
  renderLegend() {
    return this._config ? m`
      <div class="legend">
        ${this.renderLegendItem(
      "hot",
      d("legendHot", this._config.language, this.hass)
    )}
        ${this.renderLegendItem(
      "cold",
      d("legendCold", this._config.language, this.hass)
    )}
        ${this.renderLegendItem(
      "mixed",
      d("legendMixed", this._config.language, this.hass)
    )}
        ${this.renderLegendItem(
      "neutral",
      d("legendNeutral", this._config.language, this.hass)
    )}
      </div>
    ` : p;
  }
  renderLegendItem(e, t) {
    return m`
      <div
        class="legend-item"
        style=${N({ "--tone-color": F(e) })}
      >
        <span class="legend-swatch"></span>
        <span>${t}</span>
      </div>
    `;
  }
  getConnectionLabel(e) {
    const t = k(
      this.hass,
      e.binding,
      this._config?.language
    );
    return e.label && t?.text ? `${e.label}: ${t.text}` : t?.text ?? e.label;
  }
};
I.styles = Jt;
dt([
  ct({ attribute: !1 })
], I.prototype, "hass", 2);
dt([
  Y()
], I.prototype, "_config", 2);
I = dt([
  Mt(Rt)
], I);
window.customCards = window.customCards || [];
window.customCards.push({
  type: Rt,
  name: Nt,
  preview: !0,
  description: be
});
var Ie = Object.defineProperty, je = Object.getOwnPropertyDescriptor, q = (e, t, i, n) => {
  for (var r = n > 1 ? void 0 : n ? je(t, i) : t, s = e.length - 1, o; s >= 0; s--)
    (o = e[s]) && (r = (n ? o(t, i, r) : o(r)) || r);
  return n && r && Ie(t, i, r), r;
};
let w = class extends H {
  constructor() {
    super(...arguments), this._schema = "", this.loadSelectedPreset = () => {
      if (!this._config || !this._config.preset || this._config.preset === "custom")
        return;
      const e = Vt(
        this._config.preset
      );
      this.updateConfig({
        ...this._config,
        ...e
      });
    };
  }
  setConfig(e) {
    this._config = e, this._schema = At(K(e)), this._error = void 0;
  }
  render() {
    return this._config ? m`
      <div class="editor">
        <div class="editor-grid">
          ${this.renderInput(
      "title",
      d("editorTitle", this._config.language, this.hass),
      this._config.title ?? ""
    )}
          ${this.renderInput(
      "subtitle",
      d("editorSubtitle", this._config.language, this.hass),
      this._config.subtitle ?? ""
    )}
          ${this.renderSelect(
      "language",
      d("editorLanguage", this._config.language, this.hass),
      this._config.language ?? "system",
      [
        [
          "system",
          d(
            "editorLanguageSystem",
            this._config.language,
            this.hass
          )
        ],
        [
          "en",
          d(
            "editorLanguageEnglish",
            this._config.language,
            this.hass
          )
        ],
        [
          "de",
          d(
            "editorLanguageGerman",
            this._config.language,
            this.hass
          )
        ]
      ]
    )}
          ${this.renderSelect(
      "theme_mode",
      d("editorTheme", this._config.language, this.hass),
      this._config.theme_mode ?? "auto",
      [
        [
          "auto",
          d("editorThemeAuto", this._config.language, this.hass)
        ],
        [
          "light",
          d("editorThemeLight", this._config.language, this.hass)
        ],
        [
          "dark",
          d("editorThemeDark", this._config.language, this.hass)
        ]
      ]
    )}
          ${this.renderInput(
      "aspect_ratio",
      d("editorAspectRatio", this._config.language, this.hass),
      this._config.aspect_ratio ?? "16 / 9"
    )}
          ${this.renderInput(
      "min_card_height",
      d("editorMinHeight", this._config.language, this.hass),
      String(this._config.min_card_height ?? 420),
      "number"
    )}
          ${this.renderPresetSelect()}
        </div>

        <div class="switch-row">
          ${this.renderCheckbox(
      "show_legend",
      d("editorShowLegend", this._config.language, this.hass),
      this._config.show_legend ?? !0
    )}
          ${this.renderCheckbox(
      "flow_animation",
      d("editorAnimateFlow", this._config.language, this.hass),
      this._config.flow_animation ?? !0
    )}
        </div>

        <button type="button" @click=${this.loadSelectedPreset}>
          ${d("editorLoadPreset", this._config.language, this.hass)}
        </button>

        <div class="field">
          <label for="schema"
            >${d(
      "editorSchema",
      this._config.language,
      this.hass
    )}</label
          >
          <textarea
            id="schema"
            .value=${this._schema}
            @input=${this.onSchemaInput}
            @change=${this.applySchema}
          ></textarea>
          <div class="hint">
            ${d("editorSchemaHelp", this._config.language, this.hass)}
          </div>
          ${this._error ? m`<div class="hint error-text">${this._error}</div>` : null}
        </div>
      </div>
    ` : m``;
  }
  renderInput(e, t, i, n = "text") {
    return m`
      <div class="field">
        <label for=${String(e)}>${t}</label>
        <input
          id=${String(e)}
          type=${n}
          .value=${i}
          @change=${(r) => this.updateScalar(
      e,
      r.target.value,
      n
    )}
        />
      </div>
    `;
  }
  renderSelect(e, t, i, n) {
    return m`
      <div class="field">
        <label for=${String(e)}>${t}</label>
        <select
          id=${String(e)}
          .value=${i}
          @change=${(r) => this.updateScalar(e, r.target.value)}
        >
          ${n.map(
      ([r, s]) => m`<option value=${r}>${s}</option>`
    )}
        </select>
      </div>
    `;
  }
  renderPresetSelect() {
    if (!this._config)
      return null;
    const e = this._config.language;
    return this.renderSelect(
      "preset",
      d("editorPreset", e, this.hass),
      this._config.preset ?? "heat_pump_hybrid",
      [
        [
          "heat_pump_hybrid",
          d("presetHeatPumpHybrid", e, this.hass)
        ],
        ["buffer_core", d("presetBufferCore", e, this.hass)],
        ["custom", d("presetCustom", e, this.hass)]
      ]
    );
  }
  renderCheckbox(e, t, i) {
    return m`
      <label class="switch">
        <input
          type="checkbox"
          .checked=${i}
          @change=${(n) => this.updateBoolean(e, n.target.checked)}
        />
        <span>${t}</span>
      </label>
    `;
  }
  updateScalar(e, t, i = "text") {
    if (!this._config)
      return;
    const n = i === "number" ? Number(t || 0) : t === "" ? void 0 : t;
    this.updateConfig({
      ...this._config,
      [e]: n
    });
  }
  updateBoolean(e, t) {
    this._config && this.updateConfig({
      ...this._config,
      [e]: t
    });
  }
  onSchemaInput(e) {
    this._schema = e.target.value;
  }
  applySchema() {
    if (this._config)
      try {
        const e = Re(this._schema, this._config);
        this._error = void 0, this.updateConfig({
          ...this._config,
          ...e
        });
      } catch (e) {
        this._error = e instanceof Error ? e.message : d("editorInvalidJson", this._config.language, this.hass);
      }
  }
  updateConfig(e) {
    const t = K(e);
    this._config = {
      ...e,
      components: t.components,
      connections: t.connections,
      annotations: t.annotations,
      header_badges: t.header_badges
    }, this._schema = At(t), this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: !0,
        composed: !0
      })
    );
  }
};
w.styles = Jt;
q([
  ct({ attribute: !1 })
], w.prototype, "hass", 2);
q([
  Y()
], w.prototype, "_config", 2);
q([
  Y()
], w.prototype, "_schema", 2);
q([
  Y()
], w.prototype, "_error", 2);
w = q([
  Mt(zt)
], w);
const qe = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  get PhacVisulizerEditor() {
    return w;
  }
}, Symbol.toStringTag, { value: "Module" }));
