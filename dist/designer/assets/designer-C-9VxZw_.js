(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(n){if(n.ep)return;n.ep=!0;const o=i(n);fetch(n.href,o)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const J=globalThis,ie=J.ShadowRoot&&(J.ShadyCSS===void 0||J.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,re=Symbol(),ce=new WeakMap;let Pe=class{constructor(e,i,r){if(this._$cssResult$=!0,r!==re)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=i}get styleSheet(){let e=this.o;const i=this.t;if(ie&&e===void 0){const r=i!==void 0&&i.length===1;r&&(e=ce.get(i)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&ce.set(i,e))}return e}toString(){return this.cssText}};const Qe=t=>new Pe(typeof t=="string"?t:t+"",void 0,re),Me=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((r,n,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[o+1],t[0]);return new Pe(i,t,re)},et=(t,e)=>{if(ie)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const r=document.createElement("style"),n=J.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=i.cssText,t.appendChild(r)}},pe=ie?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const r of e.cssRules)i+=r.cssText;return Qe(i)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:tt,defineProperty:it,getOwnPropertyDescriptor:rt,getOwnPropertyNames:nt,getOwnPropertySymbols:ot,getPrototypeOf:st}=Object,X=globalThis,he=X.trustedTypes,at=he?he.emptyScript:"",lt=X.reactiveElementPolyfillSupport,z=(t,e)=>t,G={toAttribute(t,e){switch(e){case Boolean:t=t?at:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},ne=(t,e)=>!tt(t,e),ue={attribute:!0,type:String,converter:G,reflect:!1,useDefault:!1,hasChanged:ne};Symbol.metadata??=Symbol("metadata"),X.litPropertyMetadata??=new WeakMap;let H=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,i=ue){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(e,i),!i.noAccessor){const r=Symbol(),n=this.getPropertyDescriptor(e,r,i);n!==void 0&&it(this.prototype,e,n)}}static getPropertyDescriptor(e,i,r){const{get:n,set:o}=rt(this.prototype,e)??{get(){return this[i]},set(s){this[i]=s}};return{get:n,set(s){const l=n?.call(this);o?.call(this,s),this.requestUpdate(e,l,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ue}static _$Ei(){if(this.hasOwnProperty(z("elementProperties")))return;const e=st(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(z("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(z("properties"))){const i=this.properties,r=[...nt(i),...ot(i)];for(const n of r)this.createProperty(n,i[n])}const e=this[Symbol.metadata];if(e!==null){const i=litPropertyMetadata.get(e);if(i!==void 0)for(const[r,n]of i)this.elementProperties.set(r,n)}this._$Eh=new Map;for(const[i,r]of this.elementProperties){const n=this._$Eu(i,r);n!==void 0&&this._$Eh.set(n,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const i=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const n of r)i.unshift(pe(n))}else e!==void 0&&i.push(pe(e));return i}static _$Eu(e,i){const r=i.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,i=this.constructor.elementProperties;for(const r of i.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return et(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,i,r){this._$AK(e,r)}_$ET(e,i){const r=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,r);if(n!==void 0&&r.reflect===!0){const o=(r.converter?.toAttribute!==void 0?r.converter:G).toAttribute(i,r.type);this._$Em=e,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(e,i){const r=this.constructor,n=r._$Eh.get(e);if(n!==void 0&&this._$Em!==n){const o=r.getPropertyOptions(n),s=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:G;this._$Em=n;const l=s.fromAttribute(i,o.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(e,i,r,n=!1,o){if(e!==void 0){const s=this.constructor;if(n===!1&&(o=this[e]),r??=s.getPropertyOptions(e),!((r.hasChanged??ne)(o,i)||r.useDefault&&r.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,r))))return;this.C(e,i,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,i,{useDefault:r,reflect:n,wrapped:o},s){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??i??this[e]),o!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(i=void 0),this._$AL.set(e,i)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[n,o]of r){const{wrapped:s}=o,l=this[n];s!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,o,l)}}let e=!1;const i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(i)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(i)}willUpdate(e){}_$AE(e){this._$EO?.forEach(i=>i.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(i=>this._$ET(i,this[i])),this._$EM()}updated(e){}firstUpdated(e){}};H.elementStyles=[],H.shadowRootOptions={mode:"open"},H[z("elementProperties")]=new Map,H[z("finalized")]=new Map,lt?.({ReactiveElement:H}),(X.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const oe=globalThis,ge=t=>t,Y=oe.trustedTypes,me=Y?Y.createPolicy("lit-html",{createHTML:t=>t}):void 0,je="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,Te="?"+k,dt=`<${Te}>`,L=document,D=()=>L.createComment(""),I=t=>t===null||typeof t!="object"&&typeof t!="function",se=Array.isArray,ct=t=>se(t)||typeof t?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,be=/-->/g,fe=/>/g,S=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ye=/'/g,_e=/"/g,Le=/^(?:script|style|textarea|title)$/i,He=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),h=He(1),K=He(2),A=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),ve=new WeakMap,M=L.createTreeWalker(L,129);function Oe(t,e){if(!se(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return me!==void 0?me.createHTML(e):e}const pt=(t,e)=>{const i=t.length-1,r=[];let n,o=e===2?"<svg>":e===3?"<math>":"",s=R;for(let l=0;l<i;l++){const a=t[l];let d,p,c=-1,g=0;for(;g<a.length&&(s.lastIndex=g,p=s.exec(a),p!==null);)g=s.lastIndex,s===R?p[1]==="!--"?s=be:p[1]!==void 0?s=fe:p[2]!==void 0?(Le.test(p[2])&&(n=RegExp("</"+p[2],"g")),s=S):p[3]!==void 0&&(s=S):s===S?p[0]===">"?(s=n??R,c=-1):p[1]===void 0?c=-2:(c=s.lastIndex-p[2].length,d=p[1],s=p[3]===void 0?S:p[3]==='"'?_e:ye):s===_e||s===ye?s=S:s===be||s===fe?s=R:(s=S,n=void 0);const b=s===S&&t[l+1].startsWith("/>")?" ":"";o+=s===R?a+dt:c>=0?(r.push(d),a.slice(0,c)+je+a.slice(c)+k+b):a+k+(c===-2?l:b)}return[Oe(t,o+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]};class F{constructor({strings:e,_$litType$:i},r){let n;this.parts=[];let o=0,s=0;const l=e.length-1,a=this.parts,[d,p]=pt(e,i);if(this.el=F.createElement(d,r),M.currentNode=this.el.content,i===2||i===3){const c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(n=M.nextNode())!==null&&a.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(const c of n.getAttributeNames())if(c.endsWith(je)){const g=p[s++],b=n.getAttribute(c).split(k),C=/([.?@])?(.*)/.exec(g);a.push({type:1,index:o,name:C[2],strings:b,ctor:C[1]==="."?ut:C[1]==="?"?gt:C[1]==="@"?mt:Z}),n.removeAttribute(c)}else c.startsWith(k)&&(a.push({type:6,index:o}),n.removeAttribute(c));if(Le.test(n.tagName)){const c=n.textContent.split(k),g=c.length-1;if(g>0){n.textContent=Y?Y.emptyScript:"";for(let b=0;b<g;b++)n.append(c[b],D()),M.nextNode(),a.push({type:2,index:++o});n.append(c[g],D())}}}else if(n.nodeType===8)if(n.data===Te)a.push({type:2,index:o});else{let c=-1;for(;(c=n.data.indexOf(k,c+1))!==-1;)a.push({type:7,index:o}),c+=k.length-1}o++}}static createElement(e,i){const r=L.createElement("template");return r.innerHTML=e,r}}function N(t,e,i=t,r){if(e===A)return e;let n=r!==void 0?i._$Co?.[r]:i._$Cl;const o=I(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),o===void 0?n=void 0:(n=new o(t),n._$AT(t,i,r)),r!==void 0?(i._$Co??=[])[r]=n:i._$Cl=n),n!==void 0&&(e=N(t,n._$AS(t,e.values),n,r)),e}class ht{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:i},parts:r}=this._$AD,n=(e?.creationScope??L).importNode(i,!0);M.currentNode=n;let o=M.nextNode(),s=0,l=0,a=r[0];for(;a!==void 0;){if(s===a.index){let d;a.type===2?d=new W(o,o.nextSibling,this,e):a.type===1?d=new a.ctor(o,a.name,a.strings,this,e):a.type===6&&(d=new bt(o,this,e)),this._$AV.push(d),a=r[++l]}s!==a?.index&&(o=M.nextNode(),s++)}return M.currentNode=L,n}p(e){let i=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,i),i+=r.strings.length-2):r._$AI(e[i])),i++}}class W{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,i,r,n){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&e?.nodeType===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=N(this,e,i),I(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==A&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ct(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&I(this._$AH)?this._$AA.nextSibling.data=e:this.T(L.createTextNode(e)),this._$AH=e}$(e){const{values:i,_$litType$:r}=e,n=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=F.createElement(Oe(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(i);else{const o=new ht(n,this),s=o.u(this.options);o.p(i),this.T(s),this._$AH=o}}_$AC(e){let i=ve.get(e.strings);return i===void 0&&ve.set(e.strings,i=new F(e)),i}k(e){se(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,n=0;for(const o of e)n===i.length?i.push(r=new W(this.O(D()),this.O(D()),this,this.options)):r=i[n],r._$AI(o),n++;n<i.length&&(this._$AR(r&&r._$AB.nextSibling,n),i.length=n)}_$AR(e=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);e!==this._$AB;){const r=ge(e).nextSibling;ge(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Z{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,i,r,n,o){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=i,this._$AM=n,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=u}_$AI(e,i=this,r,n){const o=this.strings;let s=!1;if(o===void 0)e=N(this,e,i,0),s=!I(e)||e!==this._$AH&&e!==A,s&&(this._$AH=e);else{const l=e;let a,d;for(e=o[0],a=0;a<o.length-1;a++)d=N(this,l[r+a],i,a),d===A&&(d=this._$AH[a]),s||=!I(d)||d!==this._$AH[a],d===u?e=u:e!==u&&(e+=(d??"")+o[a+1]),this._$AH[a]=d}s&&!n&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ut extends Z{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}}class gt extends Z{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}}class mt extends Z{constructor(e,i,r,n,o){super(e,i,r,n,o),this.type=5}_$AI(e,i=this){if((e=N(this,e,i,0)??u)===A)return;const r=this._$AH,n=e===u&&r!==u||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==u&&(r===u||n);n&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class bt{constructor(e,i,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}}const ft=oe.litHtmlPolyfillSupport;ft?.(F,W),(oe.litHtmlVersions??=[]).push("3.3.2");const yt=(t,e,i)=>{const r=i?.renderBefore??e;let n=r._$litPart$;if(n===void 0){const o=i?.renderBefore??null;r._$litPart$=n=new W(e.insertBefore(D(),o),o,void 0,i??{})}return n._$AI(t),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ae=globalThis;let O=class extends H{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=yt(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};O._$litElement$=!0,O.finalized=!0,ae.litElementHydrateSupport?.({LitElement:O});const _t=ae.litElementPolyfillSupport;_t?.({LitElement:O});(ae.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ne=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vt={attribute:!0,type:String,converter:G,reflect:!1,hasChanged:ne},xt=(t=vt,e,i)=>{const{kind:r,metadata:n}=i;let o=globalThis.litPropertyMetadata.get(n);if(o===void 0&&globalThis.litPropertyMetadata.set(n,o=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),r==="accessor"){const{name:s}=i;return{set(l){const a=e.get.call(this);e.set.call(this,l),this.requestUpdate(s,a,t,!0,l)},init(l){return l!==void 0&&this.C(s,void 0,t,l),l}}}if(r==="setter"){const{name:s}=i;return function(l){const a=this[s];e.call(this,l),this.requestUpdate(s,a,t,!0,l)}}throw Error("Unsupported decorator location: "+r)};function Re(t){return(e,i)=>typeof i=="object"?xt(t,e,i):((r,n,o)=>{const s=n.hasOwnProperty(o);return n.constructor.createProperty(o,r),s?Object.getOwnPropertyDescriptor(n,o):void 0})(t,e,i)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function w(t){return Re({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const wt=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,i),i);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Ue(t,e){return(i,r,n)=>{const o=s=>s.renderRoot?.querySelector(t)??null;return wt(i,r,{get(){return o(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Be={ATTRIBUTE:1},ze=t=>(...e)=>({_$litDirective$:t,values:e});let De=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,i,r){this._$Ct=e,this._$AM=i,this._$Ci=r}_$AS(e,i){return this.update(e,i)}update(e,i){return this.render(...i)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const B=ze(class extends De{constructor(t){if(super(t),t.type!==Be.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}const i=t.element.classList;for(const r of this.st)r in e||(i.remove(r),this.st.delete(r));for(const r in e){const n=!!e[r];n===this.st.has(r)||this.nt?.has(r)||(n?(i.add(r),this.st.add(r)):(i.remove(r),this.st.delete(r)))}return A}}),$t="modulepreload",Ct=function(t){return"/"+t},xe={},kt=function(e,i,r){let n=Promise.resolve();if(i&&i.length>0){let s=function(d){return Promise.all(d.map(p=>Promise.resolve(p).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),a=l?.nonce||l?.getAttribute("nonce");n=s(i.map(d=>{if(d=Ct(d),d in xe)return;xe[d]=!0;const p=d.endsWith(".css"),c=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${c}`))return;const g=document.createElement("link");if(g.rel=p?"stylesheet":$t,p||(g.as="script"),g.crossOrigin="",g.href=d,a&&g.setAttribute("nonce",a),document.head.appendChild(g),p)return new Promise((b,C)=>{g.addEventListener("load",b),g.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return n.then(s=>{for(const l of s||[])l.status==="rejected"&&o(l.reason);return e().catch(o)})};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ie="important",At=" !"+Ie,U=ze(class extends De{constructor(t){if(super(t),t.type!==Be.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const r=t[i];return r==null?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(t,[e]){const{style:i}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const r of this.ft)e[r]==null&&(this.ft.delete(r),r.includes("-")?i.removeProperty(r):i[r]=null);for(const r in e){const n=e[r];if(n!=null){this.ft.add(r);const o=typeof n=="string"&&n.endsWith(At);r.includes("-")||o?i.setProperty(r,o?n.slice(0,-11):n,o?Ie:""):i[r]=n}}return A}}),Fe="PHAC Visulizer",St="Animated SHK/HVAC process schematic card for Home Assistant",qe="phac-visulizer-card",Et="phac-visulizer-card-editor",We="16 / 9",Ve=420,Pt=12,we=6,Je="heat_pump_hybrid",Ke="aurora",Mt=100,jt=100,Tt={en:{cardTitleFallback:"PHAC Visulizer",configInvalid:"Invalid card configuration",configMissing:"Configuration missing",configMissingBody:"Add either a supported preset or a custom schema with components and connections.",componentsRequired:"At least one component is required.",connectionsRequired:"At least one connection is required.",unavailable:"Unavailable",unknown:"Unknown",missingEntity:"Entity missing",legendHot:"Heating circuit",legendCold:"Cooling / return",legendMixed:"Mixed / transfer",legendNeutral:"Auxiliary",editorTitle:"Title",editorSubtitle:"Subtitle",editorLanguage:"Language",editorTheme:"Theme mode",editorAspectRatio:"Aspect ratio",editorPreset:"Preset",editorComponents:"Components",editorConnections:"Connections",editorMetrics:"Metrics",editorAddComponent:"Add component",editorAddConnection:"Add connection",editorAddMetric:"Add metric",editorRemove:"Remove",editorKind:"Kind",editorAccent:"Accent",editorMedium:"Medium",editorPoints:"Points",editorStateEntity:"State entity",editorAdvancedJson:"Advanced JSON fallback",editorSchema:"Advanced schema JSON",editorSchemaHelp:"Edit components, connections, annotations and header_badges as JSON. The editor only saves valid schemas.",editorLoadPreset:"Load preset schema",editorShowLegend:"Show legend",editorAnimateFlow:"Animate flow",editorMinHeight:"Minimum height",editorInvalidJson:"JSON could not be parsed or failed validation.",editorThemeAuto:"Auto",editorThemeLight:"Light",editorThemeDark:"Dark",editorLanguageSystem:"System",editorLanguageEnglish:"English",editorLanguageGerman:"German",presetHeatPumpHybrid:"Solar + heat pump hybrid",presetBufferCore:"Buffer core",presetOilBoilerClassic:"Oil boiler + DHW + radiator loop",presetGasCondensing:"Gas condensing + hydraulic separator",presetPelletBuffer:"Pellet boiler + buffer + underfloor heating",presetLogwoodPelletHybrid:"Log wood + pellet hybrid boiler plant",presetCustom:"Custom schema"},de:{cardTitleFallback:"PHAC Visulizer",configInvalid:"Ungueltige Kartenkonfiguration",configMissing:"Konfiguration fehlt",configMissingBody:"Bitte ein unterstuetztes Preset oder ein eigenes Schema mit Komponenten und Verbindungen angeben.",componentsRequired:"Mindestens eine Komponente ist erforderlich.",connectionsRequired:"Mindestens eine Verbindung ist erforderlich.",unavailable:"Nicht verfuegbar",unknown:"Unbekannt",missingEntity:"Entity fehlt",legendHot:"Heizkreis",legendCold:"Kuehlung / Ruecklauf",legendMixed:"Mischkreis / Uebergabe",legendNeutral:"Hilfskreis",editorTitle:"Titel",editorSubtitle:"Untertitel",editorLanguage:"Sprache",editorTheme:"Theme-Modus",editorAspectRatio:"Seitenverhaeltnis",editorPreset:"Preset",editorComponents:"Komponenten",editorConnections:"Verbindungen",editorMetrics:"Messpunkte",editorAddComponent:"Komponente hinzufuegen",editorAddConnection:"Verbindung hinzufuegen",editorAddMetric:"Messpunkt hinzufuegen",editorRemove:"Entfernen",editorKind:"Typ",editorAccent:"Akzent",editorMedium:"Medium",editorPoints:"Punkte",editorStateEntity:"State-Entity",editorAdvancedJson:"Erweitertes JSON als Fallback",editorSchema:"Erweitertes Schema-JSON",editorSchemaHelp:"Komponenten, Verbindungen, Annotationen und header_badges als JSON bearbeiten. Gespeichert werden nur gueltige Schemas.",editorLoadPreset:"Preset-Schema laden",editorShowLegend:"Legende anzeigen",editorAnimateFlow:"Flow animieren",editorMinHeight:"Mindesthoehe",editorInvalidJson:"JSON konnte nicht gelesen werden oder ist ungueltig.",editorThemeAuto:"Auto",editorThemeLight:"Hell",editorThemeDark:"Dunkel",editorLanguageSystem:"System",editorLanguageEnglish:"Englisch",editorLanguageGerman:"Deutsch",presetHeatPumpHybrid:"Solar + Waermepumpen-Hybrid",presetBufferCore:"Pufferspeicher kompakt",presetOilBoilerClassic:"Oelkessel + Brauchwasser + Heizkreis",presetGasCondensing:"Gas-Brennwert + hydraulische Weiche",presetPelletBuffer:"Pelletkessel + Puffer + Fussbodenheizung",presetLogwoodPelletHybrid:"Scheitholz + Pellet Hybridkessel",presetCustom:"Eigenes Schema"}},Lt=(t,e)=>t&&t!=="system"?t:(e?.language??e?.locale?.language??(typeof navigator<"u"?navigator.language:"en")).toLowerCase().startsWith("de")?"de":"en",y=(t,e,i)=>Tt[Lt(e,i)][t],Ht={title:"Hybrid SHK Flow",subtitle:"Solar, buffer, DHW and heat pump in one animated scheme",header_badges:[{id:"supply",label:"Supply",tone:"hot",binding:{entity:"sensor.heat_pump_supply",precision:1,unit:"degC"}},{id:"return",label:"Return",tone:"cold",binding:{entity:"sensor.heat_pump_return",precision:1,unit:"degC"}},{id:"cop",label:"COP",tone:"mixed",binding:{entity:"sensor.heat_pump_cop",precision:2}}],components:[{id:"solar",kind:"solar",label:"Solar field",subtitle:"Collector",x:5,y:10,width:10,height:18,accent:"hot",primary:{entity:"sensor.solar_collector_temp",precision:1,unit:"degC"}},{id:"dhw",kind:"tank",label:"Domestic hot water",subtitle:"300 l",x:8,y:56,width:14,height:28,accent:"mixed",metrics:[{entity:"sensor.dhw_top_temp",label:"Top",precision:1,unit:"degC"},{entity:"sensor.dhw_bottom_temp",label:"Bottom",precision:1,unit:"degC"},{entity:"sensor.dhw_charge_level",label:"Charge",precision:0,unit:"%"}],primary:{entity:"sensor.dhw_top_temp",precision:1,unit:"degC"},secondary:{entity:"sensor.dhw_bottom_temp",precision:1,unit:"degC"}},{id:"buffer",kind:"tank",label:"Buffer tank",subtitle:"800 l",x:34,y:36,width:18,height:48,accent:"mixed",metrics:[{entity:"sensor.buffer_top_temp",label:"Top",precision:1,unit:"degC"},{entity:"sensor.buffer_mid_temp",label:"Middle",precision:1,unit:"degC"},{entity:"sensor.buffer_bottom_temp",label:"Bottom",precision:1,unit:"degC"},{entity:"sensor.buffer_charge_level",label:"Charge",precision:0,unit:"%"}],primary:{entity:"sensor.buffer_top_temp",precision:1,unit:"degC"},secondary:{entity:"sensor.buffer_mid_temp",precision:1,unit:"degC"},tertiary:{entity:"sensor.buffer_bottom_temp",precision:1,unit:"degC"}},{id:"manifold",kind:"manifold",label:"Hydraulic module",subtitle:"Mixing & pump group",x:23,y:27,width:9,height:18,accent:"neutral",primary:{entity:"sensor.solar_loop_temp",precision:1,unit:"degC"}},{id:"radiator",kind:"radiator",label:"Heating circuit",subtitle:"Convectors",x:66,y:12,width:16,height:14,accent:"hot",primary:{entity:"sensor.heating_supply_temp",precision:1,unit:"degC"},secondary:{entity:"sensor.heating_return_temp",precision:1,unit:"degC"}},{id:"boiler",kind:"boiler",label:"Boiler",subtitle:"Backup heat source",x:74,y:38,width:14,height:22,accent:"mixed",primary:{entity:"sensor.boiler_temp",precision:1,unit:"degC"}},{id:"heatpump",kind:"heat_pump",label:"Heat pump",subtitle:"Monoblock",x:73,y:62,width:21,height:24,accent:"cold",primary:{entity:"sensor.heat_pump_supply",precision:1,unit:"degC"},secondary:{entity:"sensor.heat_pump_return",precision:1,unit:"degC"},tertiary:{entity:"sensor.heat_pump_cop",precision:2}}],connections:[{id:"solar_hot",medium:"hot",width:1.2,points:[{x:14,y:17},{x:30,y:17},{x:30,y:63},{x:34,y:63}],flow:{entity:"binary_sensor.solar_pump_active",active_states:["on"]}},{id:"solar_cold",medium:"cold",width:1.2,points:[{x:12,y:27},{x:24,y:27},{x:24,y:75},{x:34,y:75}],flow:{entity:"binary_sensor.solar_pump_active",active_states:["on"],direction:"reverse"}},{id:"buffer_to_radiator",medium:"hot",width:1.4,points:[{x:52,y:44},{x:60,y:44},{x:60,y:19},{x:66,y:19}],binding:{entity:"sensor.heating_supply_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"]}},{id:"radiator_return",medium:"cold",width:1.4,points:[{x:82,y:19},{x:97,y:19},{x:97,y:88},{x:52,y:88}],binding:{entity:"sensor.heating_return_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"],direction:"reverse"}},{id:"boiler_supply",medium:"hot",width:1.2,points:[{x:52,y:50},{x:66,y:50},{x:66,y:44},{x:74,y:44}],flow:{entity:"binary_sensor.boiler_active",active_states:["on"]}},{id:"boiler_return",medium:"cold",width:1.2,points:[{x:74,y:54},{x:64,y:54},{x:64,y:72},{x:52,y:72}],flow:{entity:"binary_sensor.boiler_active",active_states:["on"],direction:"reverse"}},{id:"heatpump_supply",medium:"hot",width:1.4,points:[{x:73,y:72},{x:66,y:72},{x:66,y:58},{x:52,y:58}],binding:{entity:"sensor.heat_pump_supply",precision:1,unit:"degC"},flow:{entity:"binary_sensor.heat_pump_active",active_states:["on"]}},{id:"heatpump_return",medium:"cold",width:1.4,points:[{x:52,y:78},{x:68,y:78},{x:68,y:84},{x:73,y:84}],binding:{entity:"sensor.heat_pump_return",precision:1,unit:"degC"},flow:{entity:"binary_sensor.heat_pump_active",active_states:["on"],direction:"reverse"}},{id:"buffer_to_dhw_hot",medium:"hot",width:1.1,points:[{x:34,y:62},{x:24,y:62},{x:24,y:67},{x:22,y:67}],flow:{entity:"binary_sensor.dhw_charge_active",active_states:["on"]}},{id:"dhw_return",medium:"cold",width:1.1,points:[{x:22,y:80},{x:32,y:80},{x:32,y:72},{x:34,y:72}],flow:{entity:"binary_sensor.dhw_charge_active",active_states:["on"],direction:"reverse"}}],annotations:[{id:"ambient",x:92,y:60,text:"Outdoor",binding:{entity:"sensor.outdoor_temperature",precision:1,unit:"degC"},tone:"cold",align:"end"}]},Ot={title:"Buffer overview",subtitle:"Compact storage and transfer layout",header_badges:[{id:"buffer_top",label:"Buffer top",tone:"hot",binding:{entity:"sensor.buffer_top_temp",precision:1,unit:"degC"}},{id:"buffer_bottom",label:"Buffer bottom",tone:"cold",binding:{entity:"sensor.buffer_bottom_temp",precision:1,unit:"degC"}}],components:[{id:"buffer",kind:"tank",label:"Buffer tank",subtitle:"Stratified storage",x:38,y:18,width:24,height:58,accent:"mixed",metrics:[{entity:"sensor.buffer_top_temp",label:"Top",precision:1,unit:"degC"},{entity:"sensor.buffer_mid_temp",label:"Middle",precision:1,unit:"degC"},{entity:"sensor.buffer_bottom_temp",label:"Bottom",precision:1,unit:"degC"},{entity:"sensor.buffer_charge_level",label:"Charge",precision:0,unit:"%"}],primary:{entity:"sensor.buffer_top_temp",precision:1,unit:"degC"},secondary:{entity:"sensor.buffer_mid_temp",precision:1,unit:"degC"},tertiary:{entity:"sensor.buffer_bottom_temp",precision:1,unit:"degC"}},{id:"source",kind:"block",label:"Primary source",subtitle:"Heat generator",x:10,y:28,width:18,height:18,accent:"hot",primary:{entity:"sensor.primary_supply_temp",precision:1,unit:"degC"}},{id:"load",kind:"radiator",label:"Consumer",subtitle:"Heating circuit",x:72,y:28,width:16,height:16,accent:"cold",primary:{entity:"sensor.heating_supply_temp",precision:1,unit:"degC"}}],connections:[{id:"source_supply",medium:"hot",width:1.4,points:[{x:28,y:35},{x:38,y:35}],flow:{entity:"binary_sensor.primary_source_active",active_states:["on"]}},{id:"source_return",medium:"cold",width:1.4,points:[{x:38,y:55},{x:28,y:55}],flow:{entity:"binary_sensor.primary_source_active",active_states:["on"],direction:"reverse"}},{id:"load_supply",medium:"hot",width:1.4,points:[{x:62,y:34},{x:72,y:34}],flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"]}},{id:"load_return",medium:"cold",width:1.4,points:[{x:72,y:46},{x:62,y:46}],flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"],direction:"reverse"}}],annotations:[]},Nt={title:"Oil boiler system",subtitle:"Classic oil heating with DHW tank and radiator loop",header_badges:[{id:"oil_supply",label:"Flow",tone:"hot",binding:{entity:"sensor.oil_boiler_supply",precision:1,unit:"degC"}},{id:"oil_return",label:"Return",tone:"cold",binding:{entity:"sensor.oil_boiler_return",precision:1,unit:"degC"}},{id:"burner_hours",label:"Burner h",tone:"neutral",binding:{entity:"sensor.oil_burner_hours",precision:0,unit:"h"}}],components:[{id:"oil_boiler",kind:"oil_boiler",label:"Oil boiler",subtitle:"Low-temp / condensing",x:8,y:34,width:18,height:22,accent:"hot",state_entity:"binary_sensor.oil_burner_active",primary:{entity:"sensor.oil_boiler_supply",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.oil_boiler_return",label:"Return",precision:1,unit:"degC"}},{id:"chimney",kind:"chimney",label:"Flue",subtitle:"Exhaust path",x:12,y:12,width:8,height:16,accent:"neutral",primary:{entity:"sensor.oil_exhaust_temp",label:"Exhaust",precision:1,unit:"degC"}},{id:"dhw",kind:"tank",label:"DHW tank",subtitle:"Indirect cylinder",x:34,y:22,width:16,height:48,accent:"mixed",metrics:[{entity:"sensor.dhw_top_temp",label:"Top",precision:1,unit:"degC"},{entity:"sensor.dhw_mid_temp",label:"Middle",precision:1,unit:"degC"},{entity:"sensor.dhw_bottom_temp",label:"Bottom",precision:1,unit:"degC"},{entity:"sensor.dhw_charge_level",label:"Charge",precision:0,unit:"%"}],primary:{entity:"sensor.dhw_top_temp",label:"Top",precision:1,unit:"degC"},secondary:{entity:"sensor.dhw_bottom_temp",label:"Bottom",precision:1,unit:"degC"}},{id:"manifold",kind:"manifold",label:"Pump group",subtitle:"Mixer + circulation",x:56,y:36,width:11,height:18,accent:"neutral",primary:{entity:"sensor.heating_supply_temp",label:"Flow",precision:1,unit:"degC"}},{id:"radiator",kind:"radiator",label:"Radiator circuit",subtitle:"High-temp heating",x:74,y:22,width:18,height:16,accent:"hot",state_entity:"binary_sensor.heating_circuit_active",primary:{entity:"sensor.heating_supply_temp",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.heating_return_temp",label:"Return",precision:1,unit:"degC"}}],connections:[{id:"oil_to_dhw",medium:"hot",width:1.3,points:[{x:26,y:40},{x:34,y:40}],flow:{entity:"binary_sensor.oil_burner_active",active_states:["on"]}},{id:"dhw_to_oil",medium:"cold",width:1.3,points:[{x:34,y:54},{x:26,y:54}],flow:{entity:"binary_sensor.oil_burner_active",active_states:["on"],direction:"reverse"}},{id:"boiler_to_manifold",medium:"hot",width:1.4,points:[{x:26,y:46},{x:56,y:46}],binding:{entity:"sensor.oil_boiler_supply",precision:1,unit:"degC"},flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"]}},{id:"manifold_to_radiator",medium:"hot",width:1.4,points:[{x:67,y:42},{x:74,y:42},{x:74,y:30}],binding:{entity:"sensor.heating_supply_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"]}},{id:"radiator_to_return",medium:"cold",width:1.4,points:[{x:92,y:30},{x:96,y:30},{x:96,y:70},{x:22,y:70},{x:22,y:56}],binding:{entity:"sensor.heating_return_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"],direction:"reverse"}}],annotations:[{id:"oil_level",x:10,y:62,text:"Oil tank",binding:{entity:"sensor.oil_tank_level",precision:0,unit:"%"},tone:"neutral",align:"start"}]},Rt={title:"Gas condensing system",subtitle:"Wall-hung gas boiler with separator, radiator and underfloor loops",header_badges:[{id:"gas_flow",label:"Flow",tone:"hot",binding:{entity:"sensor.gas_boiler_supply",precision:1,unit:"degC"}},{id:"gas_return",label:"Return",tone:"cold",binding:{entity:"sensor.gas_boiler_return",precision:1,unit:"degC"}},{id:"modulation",label:"Mod.",tone:"mixed",binding:{entity:"sensor.gas_burner_modulation",precision:0,unit:"%"}}],components:[{id:"gas_boiler",kind:"gas_boiler",label:"Gas condensing",subtitle:"Wall-hung boiler",x:8,y:30,width:16,height:24,accent:"hot",state_entity:"binary_sensor.gas_boiler_active",primary:{entity:"sensor.gas_boiler_supply",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.gas_boiler_return",label:"Return",precision:1,unit:"degC"},tertiary:{entity:"sensor.gas_burner_modulation",label:"Mod.",precision:0,unit:"%"}},{id:"separator",kind:"hydraulic_separator",label:"Hydraulic separator",subtitle:"Primary / secondary",x:38,y:24,width:14,height:42,accent:"mixed",primary:{entity:"sensor.separator_top_temp",label:"Top",precision:1,unit:"degC"},secondary:{entity:"sensor.separator_bottom_temp",label:"Bottom",precision:1,unit:"degC"}},{id:"radiator",kind:"radiator",label:"Radiators",subtitle:"Upper floor",x:72,y:18,width:18,height:16,accent:"hot",state_entity:"binary_sensor.radiator_circuit_active",primary:{entity:"sensor.radiator_supply_temp",label:"Flow",precision:1,unit:"degC"}},{id:"ufh",kind:"underfloor",label:"Underfloor heating",subtitle:"Low-temp loop",x:68,y:52,width:24,height:18,accent:"cold",state_entity:"binary_sensor.ufh_circuit_active",primary:{entity:"sensor.ufh_supply_temp",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.ufh_return_temp",label:"Return",precision:1,unit:"degC"}}],connections:[{id:"gas_to_separator",medium:"hot",width:1.4,points:[{x:24,y:38},{x:38,y:38}],flow:{entity:"binary_sensor.gas_boiler_active",active_states:["on"]}},{id:"separator_to_gas",medium:"cold",width:1.4,points:[{x:38,y:52},{x:24,y:52}],flow:{entity:"binary_sensor.gas_boiler_active",active_states:["on"],direction:"reverse"}},{id:"separator_to_radiator",medium:"hot",width:1.3,points:[{x:52,y:32},{x:72,y:32},{x:72,y:26}],flow:{entity:"binary_sensor.radiator_circuit_active",active_states:["on"]}},{id:"radiator_return",medium:"cold",width:1.3,points:[{x:90,y:26},{x:95,y:26},{x:95,y:60},{x:52,y:60}],flow:{entity:"binary_sensor.radiator_circuit_active",active_states:["on"],direction:"reverse"}},{id:"separator_to_ufh",medium:"mixed",width:1.3,points:[{x:52,y:46},{x:60,y:46},{x:60,y:61},{x:68,y:61}],binding:{entity:"sensor.ufh_supply_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.ufh_circuit_active",active_states:["on"]}},{id:"ufh_return",medium:"cold",width:1.3,points:[{x:68,y:68},{x:58,y:68},{x:58,y:58},{x:52,y:58}],binding:{entity:"sensor.ufh_return_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.ufh_circuit_active",active_states:["on"],direction:"reverse"}}],annotations:[{id:"outside",x:91,y:80,text:"Outdoor",binding:{entity:"sensor.outdoor_temperature",precision:1,unit:"degC"},tone:"cold",align:"end"}]},Ut={title:"Pellet + buffer system",subtitle:"Pellet boiler with stratified storage, DHW station and underfloor heating",header_badges:[{id:"pellet_flow",label:"Flow",tone:"hot",binding:{entity:"sensor.pellet_boiler_supply",precision:1,unit:"degC"}},{id:"buffer_top",label:"Buffer top",tone:"mixed",binding:{entity:"sensor.buffer_top_temp",precision:1,unit:"degC"}},{id:"silo",label:"Silo",tone:"neutral",binding:{entity:"sensor.pellet_storage_level",precision:0,unit:"%"}}],components:[{id:"pellet_boiler",kind:"pellet_boiler",label:"Pellet boiler",subtitle:"Modulating biomass",x:8,y:34,width:18,height:24,accent:"hot",state_entity:"binary_sensor.pellet_boiler_active",primary:{entity:"sensor.pellet_boiler_supply",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.pellet_boiler_return",label:"Return",precision:1,unit:"degC"},tertiary:{entity:"sensor.pellet_storage_level",label:"Silo",precision:0,unit:"%"}},{id:"buffer",kind:"tank",label:"Buffer tank",subtitle:"1000 l",x:34,y:18,width:18,height:58,accent:"mixed",metrics:[{entity:"sensor.buffer_top_temp",label:"Top",precision:1,unit:"degC"},{entity:"sensor.buffer_mid_temp",label:"Middle",precision:1,unit:"degC"},{entity:"sensor.buffer_bottom_temp",label:"Bottom",precision:1,unit:"degC"},{entity:"sensor.buffer_charge_level",label:"Charge",precision:0,unit:"%"}],primary:{entity:"sensor.buffer_top_temp",label:"Top",precision:1,unit:"degC"},secondary:{entity:"sensor.buffer_mid_temp",label:"Middle",precision:1,unit:"degC"},tertiary:{entity:"sensor.buffer_bottom_temp",label:"Bottom",precision:1,unit:"degC"}},{id:"frischwasser",kind:"freshwater_station",label:"Freshwater station",subtitle:"Instant DHW",x:60,y:22,width:12,height:18,accent:"mixed",state_entity:"binary_sensor.dhw_charge_active",primary:{entity:"sensor.dhw_supply_temp",label:"DHW",precision:1,unit:"degC"}},{id:"ufh",kind:"underfloor",label:"Underfloor loop",subtitle:"Mixed circuit",x:68,y:52,width:24,height:18,accent:"cold",state_entity:"binary_sensor.ufh_circuit_active",primary:{entity:"sensor.ufh_supply_temp",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.ufh_return_temp",label:"Return",precision:1,unit:"degC"}}],connections:[{id:"pellet_supply",medium:"hot",width:1.4,points:[{x:26,y:42},{x:34,y:42}],flow:{entity:"binary_sensor.pellet_boiler_active",active_states:["on"]}},{id:"pellet_return",medium:"cold",width:1.4,points:[{x:34,y:58},{x:26,y:58}],flow:{entity:"binary_sensor.pellet_boiler_active",active_states:["on"],direction:"reverse"}},{id:"buffer_to_dhw",medium:"hot",width:1.2,points:[{x:52,y:30},{x:60,y:30}],flow:{entity:"binary_sensor.dhw_charge_active",active_states:["on"]}},{id:"dhw_return",medium:"cold",width:1.2,points:[{x:60,y:36},{x:52,y:36}],flow:{entity:"binary_sensor.dhw_charge_active",active_states:["on"],direction:"reverse"}},{id:"buffer_to_ufh",medium:"mixed",width:1.3,points:[{x:52,y:52},{x:60,y:52},{x:60,y:61},{x:68,y:61}],binding:{entity:"sensor.ufh_supply_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.ufh_circuit_active",active_states:["on"]}},{id:"ufh_return",medium:"cold",width:1.3,points:[{x:68,y:68},{x:58,y:68},{x:58,y:66},{x:52,y:66}],binding:{entity:"sensor.ufh_return_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.ufh_circuit_active",active_states:["on"],direction:"reverse"}}],annotations:[{id:"pellets",x:10,y:66,text:"Pellet stock",binding:{entity:"sensor.pellet_storage_level",precision:0,unit:"%"},tone:"neutral"}]},Bt={title:"Log wood + pellet hybrid",subtitle:"Combined biomass plant with log boiler, pellet boiler and central buffer",header_badges:[{id:"buffer_top",label:"Buffer top",tone:"hot",binding:{entity:"sensor.buffer_top_temp",precision:1,unit:"degC"}},{id:"log_flow",label:"Log boiler",tone:"mixed",binding:{entity:"sensor.log_boiler_supply",precision:1,unit:"degC"}},{id:"pellet_flow",label:"Pellet boiler",tone:"hot",binding:{entity:"sensor.pellet_boiler_supply",precision:1,unit:"degC"}}],components:[{id:"log_boiler",kind:"log_boiler",label:"Log boiler",subtitle:"Batch-fired wood",x:8,y:18,width:18,height:24,accent:"hot",state_entity:"binary_sensor.log_boiler_active",primary:{entity:"sensor.log_boiler_supply",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.log_boiler_return",label:"Return",precision:1,unit:"degC"}},{id:"pellet_boiler",kind:"pellet_boiler",label:"Pellet boiler",subtitle:"Automatic backup",x:8,y:52,width:18,height:24,accent:"mixed",state_entity:"binary_sensor.pellet_boiler_active",primary:{entity:"sensor.pellet_boiler_supply",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.pellet_boiler_return",label:"Return",precision:1,unit:"degC"}},{id:"buffer",kind:"tank",label:"Hybrid buffer",subtitle:"1500 l",x:36,y:18,width:18,height:62,accent:"mixed",metrics:[{entity:"sensor.buffer_top_temp",label:"Top",precision:1,unit:"degC"},{entity:"sensor.buffer_mid_temp",label:"Middle",precision:1,unit:"degC"},{entity:"sensor.buffer_bottom_temp",label:"Bottom",precision:1,unit:"degC"},{entity:"sensor.buffer_charge_level",label:"Charge",precision:0,unit:"%"}],primary:{entity:"sensor.buffer_top_temp",label:"Top",precision:1,unit:"degC"},secondary:{entity:"sensor.buffer_mid_temp",label:"Middle",precision:1,unit:"degC"},tertiary:{entity:"sensor.buffer_bottom_temp",label:"Bottom",precision:1,unit:"degC"}},{id:"frischwasser",kind:"freshwater_station",label:"Freshwater station",subtitle:"DHW module",x:64,y:20,width:12,height:18,accent:"mixed",state_entity:"binary_sensor.dhw_charge_active",primary:{entity:"sensor.dhw_supply_temp",label:"DHW",precision:1,unit:"degC"}},{id:"radiator",kind:"radiator",label:"Radiator circuit",subtitle:"High-temp loop",x:78,y:18,width:16,height:14,accent:"hot",state_entity:"binary_sensor.heating_circuit_active",primary:{entity:"sensor.heating_supply_temp",label:"Flow",precision:1,unit:"degC"}},{id:"ufh",kind:"underfloor",label:"Underfloor circuit",subtitle:"Low-temp loop",x:72,y:54,width:22,height:18,accent:"cold",state_entity:"binary_sensor.ufh_circuit_active",primary:{entity:"sensor.ufh_supply_temp",label:"Flow",precision:1,unit:"degC"},secondary:{entity:"sensor.ufh_return_temp",label:"Return",precision:1,unit:"degC"}}],connections:[{id:"log_to_buffer",medium:"hot",width:1.4,points:[{x:26,y:30},{x:36,y:30}],flow:{entity:"binary_sensor.log_boiler_active",active_states:["on"]}},{id:"buffer_to_log",medium:"cold",width:1.4,points:[{x:36,y:38},{x:26,y:38}],flow:{entity:"binary_sensor.log_boiler_active",active_states:["on"],direction:"reverse"}},{id:"pellet_to_buffer",medium:"hot",width:1.4,points:[{x:26,y:64},{x:36,y:64}],flow:{entity:"binary_sensor.pellet_boiler_active",active_states:["on"]}},{id:"buffer_to_pellet",medium:"cold",width:1.4,points:[{x:36,y:72},{x:26,y:72}],flow:{entity:"binary_sensor.pellet_boiler_active",active_states:["on"],direction:"reverse"}},{id:"buffer_to_dhw",medium:"hot",width:1.2,points:[{x:54,y:28},{x:64,y:28}],flow:{entity:"binary_sensor.dhw_charge_active",active_states:["on"]}},{id:"dhw_return",medium:"cold",width:1.2,points:[{x:64,y:34},{x:54,y:34}],flow:{entity:"binary_sensor.dhw_charge_active",active_states:["on"],direction:"reverse"}},{id:"buffer_to_radiator",medium:"hot",width:1.3,points:[{x:54,y:40},{x:68,y:40},{x:68,y:25},{x:78,y:25}],flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"]}},{id:"radiator_return",medium:"cold",width:1.3,points:[{x:94,y:25},{x:97,y:25},{x:97,y:82},{x:54,y:82}],flow:{entity:"binary_sensor.heating_circuit_active",active_states:["on"],direction:"reverse"}},{id:"buffer_to_ufh",medium:"mixed",width:1.3,points:[{x:54,y:58},{x:64,y:58},{x:64,y:63},{x:72,y:63}],binding:{entity:"sensor.ufh_supply_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.ufh_circuit_active",active_states:["on"]}},{id:"ufh_return",medium:"cold",width:1.3,points:[{x:72,y:68},{x:62,y:68},{x:62,y:76},{x:54,y:76}],binding:{entity:"sensor.ufh_return_temp",precision:1,unit:"degC"},flow:{entity:"binary_sensor.ufh_circuit_active",active_states:["on"],direction:"reverse"}}],annotations:[{id:"storage",x:8,y:84,text:"Pellet silo",binding:{entity:"sensor.pellet_storage_level",precision:0,unit:"%"},tone:"neutral"}]},Ge=t=>{switch(t){case"heat_pump_hybrid":return Ht;case"buffer_core":return Ot;case"oil_boiler_classic":return Nt;case"gas_condensing":return Rt;case"pellet_buffer":return Ut;case"logwood_pellet_hybrid":return Bt;default:return}},zt=t=>{const e=Ge(t);if(!e)throw new Error(`Unknown preset: ${t}`);return{preset:t,title:e.title,subtitle:e.subtitle,components:e.components,connections:e.connections,annotations:e.annotations,header_badges:e.header_badges}},$=(t,e)=>{if(!t||typeof t!="object"||Array.isArray(t))throw new Error(`${e} must be an object.`);return t},m=(t,e,{required:i=!1}={})=>{if(t==null||t===""){if(i)throw new Error(`${e} is required.`);return}if(typeof t!="string")throw new Error(`${e} must be a string.`);return t},f=(t,e,{required:i=!1}={})=>{if(t==null||t===""){if(i)throw new Error(`${e} is required.`);return}if(typeof t!="number"||Number.isNaN(t))throw new Error(`${e} must be a number.`);return t},$e=(t,e)=>typeof t=="boolean"?t:e,x=(t,e,i,r)=>{if(t==null||t==="")return r;if(typeof t!="string"||!i.includes(t))throw new Error(`${e} must be one of: ${i.join(", ")}.`);return t},j=(t,e,i)=>{if(t==null)return[];if(!Array.isArray(t))throw new Error(`${e} must be an array.`);return t.map(i)},Dt=(t,e)=>{const i=$(t,`point[${e}]`);return{x:f(i.x,`point[${e}].x`,{required:!0}),y:f(i.y,`point[${e}].y`,{required:!0})}},T=(t,e)=>{if(t==null)return;const i=$(t,e),r=i.thresholds===void 0?void 0:{warning:f($(i.thresholds,`${e}.thresholds`).warning,`${e}.thresholds.warning`),critical:f($(i.thresholds,`${e}.thresholds`).critical,`${e}.thresholds.critical`)};return{entity:m(i.entity,`${e}.entity`,{required:!0}),attribute:m(i.attribute,`${e}.attribute`),label:m(i.label,`${e}.label`),unit:m(i.unit,`${e}.unit`),precision:f(i.precision,`${e}.precision`),thresholds:r,unavailable_label:m(i.unavailable_label,`${e}.unavailable_label`)}},It=(t,e,i)=>{const r=T(t,`${i}[${e}]`);if(!r?.label)throw new Error(`${i}[${e}].label is required.`);return{...r,label:r.label}},Ft=(t,e)=>{if(t==null)return;const i=$(t,e);return{entity:m(i.entity,`${e}.entity`),attribute:m(i.attribute,`${e}.attribute`),active_states:j(i.active_states,`${e}.active_states`,(r,n)=>m(r,`${e}.active_states[${n}]`,{required:!0})),active_above:f(i.active_above,`${e}.active_above`),direction:x(i.direction,`${e}.direction`,["forward","reverse"],"forward")}},qt=(t,e)=>{const i=$(t,`components[${e}]`);return{id:m(i.id,`components[${e}].id`,{required:!0}),kind:x(i.kind,`components[${e}].kind`,["tank","solar","heat_pump","boiler","oil_boiler","gas_boiler","pellet_boiler","log_boiler","radiator","underfloor","manifold","hydraulic_separator","freshwater_station","chimney","pump","valve","block","label"],"block"),x:f(i.x,`components[${e}].x`,{required:!0}),y:f(i.y,`components[${e}].y`,{required:!0}),width:f(i.width,`components[${e}].width`,{required:!0}),height:f(i.height,`components[${e}].height`,{required:!0}),label:m(i.label,`components[${e}].label`,{required:!0}),subtitle:m(i.subtitle,`components[${e}].subtitle`),accent:x(i.accent,`components[${e}].accent`,["hot","cold","mixed","neutral"],"neutral"),state_entity:m(i.state_entity,`components[${e}].state_entity`),metrics:j(i.metrics,`components[${e}].metrics`,(r,n)=>It(r,n,`components[${e}].metrics`)),primary:T(i.primary,`components[${e}].primary`),secondary:T(i.secondary,`components[${e}].secondary`),tertiary:T(i.tertiary,`components[${e}].tertiary`),rotation:f(i.rotation,`components[${e}].rotation`)}},Wt=(t,e)=>{const i=$(t,`connections[${e}]`),r=j(i.points,`connections[${e}].points`,Dt);if(r.length<2)throw new Error(`connections[${e}].points must contain at least 2 points.`);return{id:m(i.id,`connections[${e}].id`,{required:!0}),points:r,medium:x(i.medium,`connections[${e}].medium`,["hot","cold","mixed","neutral"],"neutral"),width:f(i.width,`connections[${e}].width`)??1.1,label:m(i.label,`connections[${e}].label`),binding:T(i.binding,`connections[${e}].binding`),flow:Ft(i.flow,`connections[${e}].flow`)}},Vt=(t,e)=>{const i=$(t,`annotations[${e}]`);return{id:m(i.id,`annotations[${e}].id`,{required:!0}),x:f(i.x,`annotations[${e}].x`,{required:!0}),y:f(i.y,`annotations[${e}].y`,{required:!0}),text:m(i.text,`annotations[${e}].text`),binding:T(i.binding,`annotations[${e}].binding`),tone:x(i.tone,`annotations[${e}].tone`,["hot","cold","mixed","neutral"],"neutral"),align:x(i.align,`annotations[${e}].align`,["start","middle","end"],"start")}},Jt=(t,e)=>{const i=$(t,`header_badges[${e}]`);return{id:m(i.id,`header_badges[${e}].id`,{required:!0}),label:m(i.label,`header_badges[${e}].label`,{required:!0}),tone:x(i.tone,`header_badges[${e}].tone`,["hot","cold","mixed","neutral"],"neutral"),binding:T(i.binding,`header_badges[${e}].binding`)}},le=t=>{if(!t||typeof t!="object")throw new Error("Card configuration must be an object.");if(!t.type)throw new Error("Missing Lovelace card type.");const e=x(t.preset,"preset",["heat_pump_hybrid","buffer_core","oil_boiler_classic","gas_condensing","pellet_buffer","logwood_pellet_hybrid","custom"],Je),i=e==="custom"?void 0:Ge(e),r=j(t.components,"components",qt),n=j(t.connections,"connections",Wt),o=j(t.annotations,"annotations",Vt),s=j(t.header_badges,"header_badges",Jt),l=r.length>0?r:i?.components??[],a=n.length>0?n:i?.connections??[],d=o.length>0?o:i?.annotations??[],p=s.length>0?s:i?.header_badges??[];if(l.length===0)throw new Error(y("componentsRequired",t.language));if(a.length===0)throw new Error(y("connectionsRequired",t.language));return{...t,preset:e,title:t.title??i?.title,subtitle:t.subtitle??i?.subtitle,language:x(t.language,"language",["system","en","de"],"system"),theme_mode:x(t.theme_mode,"theme_mode",["auto","light","dark"],"auto"),aspect_ratio:m(t.aspect_ratio,"aspect_ratio")??We,min_card_height:f(t.min_card_height,"min_card_height")??Ve,background_style:x(t.background_style,"background_style",["aurora","grid","flat"],Ke),flow_animation:$e(t.flow_animation,!0),show_legend:$e(t.show_legend,!0),components:l,connections:a,annotations:d,header_badges:p}},Kt=()=>({type:"custom:phac-visulizer-card",...zt(Je),language:"system",theme_mode:"auto",background_style:Ke,aspect_ratio:We,min_card_height:Ve,flow_animation:!0,show_legend:!0}),Gt=(t,e)=>e.attribute?t.attributes[e.attribute]:t.state,Ye=t=>{if(typeof t=="number")return Number.isFinite(t)?t:void 0;if(typeof t=="string"&&t.trim()!==""){const e=Number(t);return Number.isFinite(e)?e:void 0}},E=(t,e,i)=>{if(!e)return;const r=t?.states[e.entity];if(!r)return{text:e.unavailable_label??y("missingEntity",i),raw:void 0,status:"missing",severity:"warning"};const n=Gt(r,e);if(n==="unavailable")return{text:e.unavailable_label??y("unavailable",i,t),raw:n,status:"unavailable",severity:"warning"};if(n==="unknown"||n===void 0||n===null||n==="")return{text:e.unavailable_label??y("unknown",i,t),raw:n,status:"unknown",severity:"warning"};const o=Ye(n),s=e.unit?.replace("degC","°C")??(typeof r.attributes.unit_of_measurement=="string"?r.attributes.unit_of_measurement:void 0);let l=String(n);if(o!==void 0){const d=e.precision??0;l=`${o.toFixed(d)}${s?` ${s.replace("degC","°C")}`:""}`}let a="normal";return o!==void 0&&e.thresholds?.critical!==void 0&&(a=o>=e.thresholds.critical?"critical":a),o!==void 0&&e.thresholds?.warning!==void 0&&a!=="critical"&&(a=o>=e.thresholds.warning?"warning":a),{text:l,raw:n,numeric:o,unit:s,status:"ok",severity:a}},Yt=(t,e)=>{if(!e?.entity||!t)return!1;const i=t.states[e.entity];if(!i)return!1;const r=e.attribute?i.attributes[e.attribute]:i.state,n=Ye(r);return n!==void 0&&e.active_above!==void 0?n>e.active_above:typeof r=="string"&&e.active_states&&e.active_states.length>0?e.active_states.includes(r):r==="on"||r===!0},V=t=>`var(--phac-${t??"neutral"})`,Xe=(t,e=1.6)=>{if(t.length<2)return"";if(t.length===2)return`M ${t[0].x} ${t[0].y} L ${t[1].x} ${t[1].y}`;let i=`M ${t[0].x} ${t[0].y}`;for(let n=1;n<t.length-1;n+=1){const o=t[n-1],s=t[n],l=t[n+1],a=Math.hypot(s.x-o.x,s.y-o.y),d=Math.hypot(l.x-s.x,l.y-s.y),p=Math.min(e,a/2,d/2),c=s.x-(s.x-o.x)/a*p,g=s.y-(s.y-o.y)/a*p,b=s.x+(l.x-s.x)/d*p,C=s.y+(l.y-s.y)/d*p;i+=` L ${c} ${g} Q ${s.x} ${s.y} ${b} ${C}`}const r=t[t.length-1];return i+=` L ${r.x} ${r.y}`,i},P=(t,e)=>{t?.entity&&e.add(t.entity)},Xt=t=>{const e=new Set;for(const i of t.components){i.state_entity&&e.add(i.state_entity),P(i.primary,e),P(i.secondary,e),P(i.tertiary,e);for(const r of i.metrics??[])P(r,e)}for(const i of t.connections)P(i.binding,e),i.flow?.entity&&e.add(i.flow.entity);for(const i of t.annotations)P(i.binding,e);for(const i of t.header_badges)P(i.binding,e);return[...e]},Ce=(t,e)=>t?e.map(i=>{const r=t.states[i];return r?`${i}:${r.state}:${JSON.stringify(r.attributes)}`:`${i}:missing`}).join("|"):"missing-hass",ui=t=>JSON.stringify({components:t.components,connections:t.connections,annotations:t.annotations,header_badges:t.header_badges},null,2),gi=(t,e)=>{const i=JSON.parse(t),r=le({...e,preset:"custom",components:i.components,connections:i.connections,annotations:i.annotations,header_badges:i.header_badges});return{preset:"custom",components:r.components,connections:r.connections,annotations:r.annotations,header_badges:r.header_badges}},Zt=Me`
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
`;var Qt=Object.defineProperty,ei=Object.getOwnPropertyDescriptor,de=(t,e,i,r)=>{for(var n=r>1?void 0:r?ei(e,i):e,o=t.length-1,s;o>=0;o--)(s=t[o])&&(n=(r?s(e,i,n):s(n))||n);return r&&n&&Qt(e,i,n),n};const ti=t=>t?["on","heat","heating","running","active","open"].includes(t.toLowerCase()):!1;let q=class extends O{constructor(){super(...arguments),this._trackedEntities=[]}static async getConfigElement(){return await kt(()=>import("./editor-CfY6vXc-.js"),[]),document.createElement(Et)}static getStubConfig(){return Kt()}setConfig(t){try{this._config=le(t),this._trackedEntities=Xt(this._config)}catch(e){const i=e instanceof Error?e.message:String(e);throw new Error(`${y("configInvalid",t.language)}: ${i}`)}}getCardSize(){return this._config?Math.max(4,Math.ceil(this._config.min_card_height/90)):4}getGridOptions(){const t=this._config?Math.max(we,Math.ceil(this._config.min_card_height/90)):we;return{columns:Pt,rows:t,min_rows:t}}shouldUpdate(t){if(t.has("_config"))return!0;if(t.has("hass")){const e=t.get("hass");return Ce(e,this._trackedEntities)!==Ce(this.hass,this._trackedEntities)}return!0}render(){if(!this._config)return this.renderError(y("configMissing","system",this.hass),y("configMissingBody","system",this.hass));const t=this._config.theme_mode==="auto"?window.matchMedia("(prefers-color-scheme: light)").matches?"theme-light":this._config.background_style==="grid"?"theme-grid":this._config.background_style==="flat"?"theme-flat":"theme-dark":this._config.theme_mode==="light"?"theme-light":this._config.background_style==="grid"?"theme-grid":this._config.background_style==="flat"?"theme-flat":"theme-dark";return h`
      <ha-card>
        <div
          class=${B({shell:!0,[t]:!0})}
          style=${U({"--phac-aspect-ratio":this._config.aspect_ratio,"--phac-min-height":`${this._config.min_card_height}px`})}
        >
          <div class="header">
            <div class="headline">
              <div class="title">
                ${this._config.title??y("cardTitleFallback",this._config.language,this.hass)}
              </div>
              ${this._config.subtitle?h`<div class="subtitle">${this._config.subtitle}</div>`:u}
            </div>
            ${this._config.header_badges.length>0?h`<div class="badge-row">
                  ${this._config.header_badges.map(e=>this.renderBadge(e))}
                </div>`:u}
          </div>

          <div class="diagram-shell">
            <div class="panel-grid"></div>
            <svg
              viewBox=${`0 0 ${Mt} ${jt}`}
              role="img"
              aria-label=${this._config.title??Fe}
            >
              ${this._config.connections.map(e=>this.renderConnection(e))}
              ${this._config.annotations.map(e=>this.renderAnnotation(e))}
            </svg>
            <div class="components">
              ${this._config.components.map(e=>this.renderComponent(e))}
            </div>
          </div>

          ${this._config.show_legend?this.renderLegend():u}
        </div>
      </ha-card>
    `}renderError(t,e){return h`
      <ha-card>
        <div class="error">
          <div class="error-title">${t}</div>
          <div>${e}</div>
        </div>
      </ha-card>
    `}renderBadge(t){const e=E(this.hass,t.binding,this._config?.language);return h`
      <div
        class="badge"
        style=${U({"--tone-color":V(t.tone)})}
      >
        <span class="badge-label">${t.label}</span>
        <span class="badge-value"
          >${e?.text??y("unknown",this._config?.language,this.hass)}</span
        >
      </div>
    `}renderConnection(t){const e=Xe(t.points),i=this._config?.flow_animation?Yt(this.hass,t.flow):!1,r=t.flow?.direction==="reverse",n=this.getConnectionLabel(t),o=t.points[Math.floor(t.points.length/2)];return K`
      <g class=${B({flowing:i,reverse:r})} style=${U({color:V(t.medium)})}>
        <path class="pipe-base" d=${e} stroke="currentColor" stroke-width=${(t.width??1.1)*1.85}></path>
        <path class="pipe-core" d=${e} stroke="currentColor" stroke-width=${t.width??1.1}></path>
        <path class="pipe-trace" d=${e}></path>
        ${n&&o?K`
              <g class="pipe-label" transform=${`translate(${o.x}, ${o.y-2.8})`}>
                <rect x="-7.2" y="-1.9" width="14.4" height="4.2"></rect>
                <text text-anchor="middle" dominant-baseline="middle">${n}</text>
              </g>
            `:u}
      </g>
    `}renderAnnotation(t){const e=E(this.hass,t.binding,this._config?.language),i=[t.text,e?.text].filter(Boolean).join(": ");return i?K`
      <g class="annotation" transform=${`translate(${t.x}, ${t.y})`}>
        <rect x="-6.5" y="-1.9" width="13" height="4.2"></rect>
        <text text-anchor=${t.align??"start"} dominant-baseline="middle">${i}</text>
      </g>
    `:u}renderComponent(t){const e=t.state_entity?this.hass?.states[t.state_entity]?.state:void 0,i=ti(e),r=this.getComponentMetrics(t),n=r.some(([,o])=>o.severity==="critical")?"component-critical":r.some(([,o])=>o.severity==="warning")?"component-warning":"";return h`
      <div
        class=${B({component:!0,[`kind-${t.kind}`]:!0,active:i,[n]:!!n})}
        style=${U({left:`${t.x}%`,top:`${t.y}%`,width:`${t.width}%`,height:`${t.height}%`,transform:t.rotation?`rotate(${t.rotation}deg)`:void 0,"--tone-color":V(t.accent)})}
      >
        <div class="component-top">
          <div class="component-title">${t.label}</div>
          ${t.subtitle?h`<div class="component-subtitle">${t.subtitle}</div>`:u}
        </div>

        ${r.length>0?h`
              <div class="component-metrics">
                ${r.map(([o,s])=>h`
                    <div
                      class=${B({metric:!0,[`severity-${s.severity}`]:!0})}
                    >
                      <span class="metric-label">${o}</span>
                      <span class="metric-value">${s.text}</span>
                    </div>
                  `)}
              </div>
            `:u}
      </div>
    `}getComponentMetrics(t){return t.metrics&&t.metrics.length>0?t.metrics.map(e=>[e.label,E(this.hass,e,this._config?.language)]).filter(e=>!!e[1]):[[t.primary?.label??"Main",E(this.hass,t.primary,this._config?.language)],[t.secondary?.label??"Secondary",E(this.hass,t.secondary,this._config?.language)],[t.tertiary?.label??"Tertiary",E(this.hass,t.tertiary,this._config?.language)]].filter(e=>!!e[1])}renderLegend(){return this._config?h`
      <div class="legend">
        ${this.renderLegendItem("hot",y("legendHot",this._config.language,this.hass))}
        ${this.renderLegendItem("cold",y("legendCold",this._config.language,this.hass))}
        ${this.renderLegendItem("mixed",y("legendMixed",this._config.language,this.hass))}
        ${this.renderLegendItem("neutral",y("legendNeutral",this._config.language,this.hass))}
      </div>
    `:u}renderLegendItem(t,e){return h`
      <div
        class="legend-item"
        style=${U({"--tone-color":V(t)})}
      >
        <span class="legend-swatch"></span>
        <span>${e}</span>
      </div>
    `}getConnectionLabel(t){const e=E(this.hass,t.binding,this._config?.language);return t.label&&e?.text?`${t.label}: ${e.text}`:e?.text??t.label}};q.styles=Zt;de([Re({attribute:!1})],q.prototype,"hass",2);de([w()],q.prototype,"_config",2);q=de([Ne(qe)],q);window.customCards=window.customCards||[];window.customCards.push({type:qe,name:Fe,preview:!0,description:St});const ii={tank:{width:18,height:44},solar:{width:12,height:18},heat_pump:{width:20,height:22},boiler:{width:16,height:20},oil_boiler:{width:18,height:22},gas_boiler:{width:16,height:20},pellet_boiler:{width:18,height:22},log_boiler:{width:18,height:22},radiator:{width:18,height:14},underfloor:{width:22,height:16},manifold:{width:12,height:18},hydraulic_separator:{width:14,height:28},freshwater_station:{width:14,height:18},chimney:{width:10,height:18},pump:{width:12,height:12},valve:{width:12,height:12},block:{width:16,height:16},label:{width:16,height:8}},ke=()=>({title:"New SHK scheme",subtitle:"Standalone visual designer",language:"system",theme_mode:"auto",background_style:"aurora",aspect_ratio:"16 / 9",min_card_height:520,show_legend:!0,flow_animation:!0,components:[],links:[]}),ri=t=>t.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" "),ni=(t,e)=>{const i=ii[t],r=Math.floor(e/3),n=e%3;return{id:`${t}_${e+1}`,kind:t,label:ri(t),subtitle:"",x:8+n*24,y:10+r*20,width:i.width,height:i.height,accent:t==="heat_pump"||t==="underfloor"?"cold":t==="tank"||t==="hydraulic_separator"?"mixed":"hot",metrics:[]}},Ae=t=>({x:t.x+t.width/2,y:t.y+t.height/2}),Ze=(t,e)=>{const i=Ae(t),r=Ae(e),n=t.x+t.width,o=e.x,s=t.y+t.height,l=e.y;if(Math.abs(i.x-r.x)>=Math.abs(i.y-r.y)){const c=i.x<=r.x?n:t.x,g=i.x<=r.x?o:e.x+e.width,b=(c+g)/2;return[{x:c,y:i.y},{x:b,y:i.y},{x:b,y:r.y},{x:g,y:r.y}]}const a=i.y<=r.y?s:t.y,d=i.y<=r.y?l:e.y+e.height,p=(a+d)/2;return[{x:i.x,y:a},{x:i.x,y:p},{x:r.x,y:p},{x:r.x,y:d}]},oi=t=>{const e=new Map(t.components.map(n=>[n.id,n])),i=t.links.reduce((n,o)=>{const s=e.get(o.from),l=e.get(o.to);return!s||!l||n.push({id:o.id,medium:o.medium,width:o.width,label:o.label,points:Ze(s,l),binding:o.binding_entity?{entity:o.binding_entity,precision:1}:void 0,flow:o.flow_entity?{entity:o.flow_entity,active_states:["on"],direction:o.direction??"forward"}:void 0}),n},[]),r={type:"custom:phac-visulizer-card",title:t.title,subtitle:t.subtitle,language:t.language,theme_mode:t.theme_mode,background_style:t.background_style,aspect_ratio:t.aspect_ratio,min_card_height:t.min_card_height,show_legend:t.show_legend,flow_animation:t.flow_animation,preset:"custom",components:t.components,connections:i,annotations:[],header_badges:[]};return le(r)},si=t=>t===""||/[:#[\]{},%-]|^\s|\s$/.test(t),ee=t=>{if(t==null)return"null";if(typeof t=="number"||typeof t=="boolean")return String(t);const e=String(t);return si(e)?JSON.stringify(e):e},te=(t,e=0)=>{const i=" ".repeat(e);return Array.isArray(t)?t.map(r=>{if(r&&typeof r=="object"){const n=te(r,e+2),[o,...s]=n.split(`
`);return`${i}- ${o.trimStart()}${s.length>0?`
${s.join(`
`)}`:""}`}return`${i}- ${ee(r)}`}).join(`
`):t&&typeof t=="object"?Object.entries(t).filter(([,r])=>r!==void 0).map(([r,n])=>Array.isArray(n)||n&&typeof n=="object"?`${i}${r}:
${te(n,e+2)}`:`${i}${r}: ${ee(n)}`).join(`
`):`${i}${ee(t)}`};var ai=Object.defineProperty,li=Object.getOwnPropertyDescriptor,v=(t,e,i,r)=>{for(var n=r>1?void 0:r?li(e,i):e,o=t.length-1,s;o>=0;o--)(s=t[o])&&(n=(r?s(e,i,n):s(n))||n);return r&&n&&ai(e,i,n),n};const Se=["tank","solar","heat_pump","oil_boiler","gas_boiler","pellet_boiler","log_boiler","radiator","underfloor","hydraulic_separator","freshwater_station","manifold","block","chimney"],Ee=["hot","cold","mixed","neutral"];let _=class extends O{constructor(){super(...arguments),this.project=ke(),this.entityIds=[],this.fetchedStates={},this.haUrl=typeof window<"u"?window.location.origin:"",this.haToken="",this.status="Not connected",this.exportStatus="",this.previewError="",this.addConnection=()=>{if(this.project.components.length<2){this.exportStatus="Add at least two components first.";return}const[t,e]=this.project.components;this.project={...this.project,links:[...this.project.links,{id:`connection_${this.project.links.length+1}`,from:t.id,to:e.id,medium:"hot",width:1.2,direction:"forward"}]}},this.reset=()=>{this.project=ke(),this.selectedId=void 0,this.exportStatus="",this.previewError=""},this.onMove=t=>{if(!this.drag||!this.canvas)return;const e=this.project.components.find(o=>o.id===this.drag?.id);if(!e)return;const i=this.canvas.getBoundingClientRect(),r=(t.clientX-i.left)/i.width*100-this.drag.dx,n=(t.clientY-i.top)/i.height*100-this.drag.dy;this.patchComponent(e.id,{x:Math.max(0,Math.min(100-e.width,Number(r.toFixed(2)))),y:Math.max(0,Math.min(100-e.height,Number(n.toFixed(2))))})},this.onUp=()=>{this.drag=void 0}}connectedCallback(){super.connectedCallback(),window.addEventListener("pointermove",this.onMove),window.addEventListener("pointerup",this.onUp)}disconnectedCallback(){window.removeEventListener("pointermove",this.onMove),window.removeEventListener("pointerup",this.onUp),super.disconnectedCallback()}updated(){this.syncPreview()}render(){const t=this.project.components.find(n=>n.id===this.selectedId),e=this.safeConfig(),i=e?JSON.stringify(e,null,2):"",r=e?te(e):"";return h`
      <div class="app">
        <div class="panel">
          <div class="title">PHAC Visual Designer</div>
          <div class="muted">
            Standalone drag-and-drop editor. It can be hosted standalone or
            inside Home Assistant under <code>/local/</code>.
          </div>
          <div class="field">
            <span class="label">Project title</span
            ><input
              .value=${this.project.title}
              @input=${n=>this.patchProject("title",n.target.value)}
            />
          </div>
          <div class="field">
            <span class="label">Subtitle</span
            ><input
              .value=${this.project.subtitle??""}
              @input=${n=>this.patchProject("subtitle",n.target.value)}
            />
          </div>
          <div class="two">
            <div class="field">
              <span class="label">Theme</span
              ><select
                .value=${this.project.theme_mode}
                @change=${n=>this.patchProject("theme_mode",n.target.value)}
              >
                <option value="auto">auto</option>
                <option value="light">light</option>
                <option value="dark">dark</option>
              </select>
            </div>
            <div class="field">
              <span class="label">Background</span
              ><select
                .value=${this.project.background_style}
                @change=${n=>this.patchProject("background_style",n.target.value)}
              >
                <option value="aurora">aurora</option>
                <option value="grid">grid</option>
                <option value="flat">flat</option>
              </select>
            </div>
          </div>
          <div class="two">
            <div class="field">
              <span class="label">Aspect ratio</span
              ><input
                .value=${this.project.aspect_ratio}
                @input=${n=>this.patchProject("aspect_ratio",n.target.value)}
              />
            </div>
            <div class="field">
              <span class="label">Min height</span
              ><input
                type="number"
                .value=${String(this.project.min_card_height)}
                @input=${n=>this.patchProject("min_card_height",Number(n.target.value||0))}
              />
            </div>
          </div>
          <div class="section">Home Assistant entities</div>
          <div class="field">
            <span class="label">Home Assistant URL</span
            ><input
              .value=${this.haUrl}
              @input=${n=>{this.haUrl=n.target.value}}
            />
          </div>
          <div class="field">
            <span class="label">Long-lived token</span
            ><input
              type="password"
              .value=${this.haToken}
              @input=${n=>{this.haToken=n.target.value}}
            />
          </div>
          <div class="bar">
            <button class="primary" @click=${this.connectHa}>Connect</button
            ><button @click=${this.connectHa}>Refresh</button>
          </div>
          <div class="status">${this.status}</div>
          <div class="section">Component library</div>
          <div class="lib">
            ${Se.map(n=>h`<button @click=${()=>this.addComponent(n)}>
                  ${n}
                </button>`)}
          </div>
        </div>

        <div class="panel">
          <div class="bar">
            <button @click=${this.addConnection}>Add connection</button
            ><button @click=${this.reset}>New project</button>
          </div>
          <div class="canvas-wrap">
            <div
              class="canvas"
              @pointerdown=${()=>{this.selectedId=void 0}}
            >
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                ${this.project.links.map(n=>this.renderLink(n))}
              </svg>
              ${this.project.components.map(n=>this.renderComponent(n))}
            </div>
          </div>
          <div class="muted">
            Drag components freely. Connections auto-route from source to target
            components and update live while moving.
          </div>
        </div>

        <div class="panel right">
          <div class="section">Inspector</div>
          ${t?this.renderInspector(t):h`<div class="muted">
                Select a component to edit labels, dimensions, state entity and
                metrics.
              </div>`}
          <div class="section">Connections</div>
          <div class="list">
            ${this.project.links.map((n,o)=>this.renderConnection(n,o))}
          </div>
          <div class="section">Live preview</div>
          ${this.previewError?h`<div class="status">${this.previewError}</div>`:u}
          <phac-visulizer-card></phac-visulizer-card>
          <div class="section">Export</div>
          <div class="bar">
            <button @click=${()=>this.copy(i,"JSON copied")}>
              Copy JSON</button
            ><button @click=${()=>this.copy(r,"YAML copied")}>
              Copy YAML
            </button>
          </div>
          ${this.exportStatus?h`<div class="status">${this.exportStatus}</div>`:u}
          <div class="field">
            <span class="label">JSON</span
            ><textarea readonly .value=${i}></textarea>
          </div>
          <div class="field">
            <span class="label">YAML</span
            ><textarea readonly .value=${r}></textarea>
          </div>
        </div>

        <datalist id="designer-entities">
          ${this.entityIds.map(n=>h`<option value=${n}></option>`)}
        </datalist>
      </div>
    `}renderLink(t){const e=this.project.components.find(n=>n.id===t.from),i=this.project.components.find(n=>n.id===t.to);if(!e||!i)return u;const r=t.medium==="hot"?"#ff7043":t.medium==="cold"?"#35b7ff":t.medium==="mixed"?"#9d5cff":"#8ea0b8";return K`<path class="wire" d=${Xe(Ze(e,i))} stroke=${r}></path>`}renderComponent(t){return h`<div
      class=${B({comp:!0,sel:this.selectedId===t.id})}
      style=${`left:${t.x}%;top:${t.y}%;width:${t.width}%;height:${t.height}%;`}
      @pointerdown=${e=>this.startDrag(t.id,e)}
    >
      <div class="ct">${t.label}</div>
      ${t.subtitle?h`<div class="cs">${t.subtitle}</div>`:u}
      ${t.metrics?.length?h`<div class="chips">
            ${t.metrics.map(e=>h`<span class="chip">${e.label}</span>`)}
          </div>`:h`<div class="metric">${t.kind}</div>`}
    </div>`}renderInspector(t){return h`
      <div class="field">
        <span class="label">Label</span
        ><input
          .value=${t.label}
          @input=${e=>this.patchComponent(t.id,{label:e.target.value})}
        />
      </div>
      <div class="field">
        <span class="label">Subtitle</span
        ><input
          .value=${t.subtitle??""}
          @input=${e=>this.patchComponent(t.id,{subtitle:e.target.value})}
        />
      </div>
      <div class="two">
        <div class="field">
          <span class="label">Kind</span
          ><select
            .value=${t.kind}
            @change=${e=>this.patchComponent(t.id,{kind:e.target.value})}
          >
            ${Se.map(e=>h`<option value=${e}>${e}</option>`)}
          </select>
        </div>
        <div class="field">
          <span class="label">Accent</span
          ><select
            .value=${t.accent??"neutral"}
            @change=${e=>this.patchComponent(t.id,{accent:e.target.value})}
          >
            ${Ee.map(e=>h`<option value=${e}>${e}</option>`)}
          </select>
        </div>
      </div>
      <div class="two">
        <div class="field">
          <span class="label">X</span
          ><input
            type="number"
            .value=${String(t.x)}
            @input=${e=>this.patchComponent(t.id,{x:Number(e.target.value||0)})}
          />
        </div>
        <div class="field">
          <span class="label">Y</span
          ><input
            type="number"
            .value=${String(t.y)}
            @input=${e=>this.patchComponent(t.id,{y:Number(e.target.value||0)})}
          />
        </div>
      </div>
      <div class="two">
        <div class="field">
          <span class="label">Width</span
          ><input
            type="number"
            .value=${String(t.width)}
            @input=${e=>this.patchComponent(t.id,{width:Number(e.target.value||0)})}
          />
        </div>
        <div class="field">
          <span class="label">Height</span
          ><input
            type="number"
            .value=${String(t.height)}
            @input=${e=>this.patchComponent(t.id,{height:Number(e.target.value||0)})}
          />
        </div>
      </div>
      <div class="field">
        <span class="label">State entity</span
        ><input
          list="designer-entities"
          .value=${t.state_entity??""}
          @input=${e=>this.patchComponent(t.id,{state_entity:e.target.value})}
        />
      </div>
      <div class="section">Metrics</div>
      ${(t.metrics??[]).map((e,i)=>h`<div class="card">
            <div class="two">
              <div class="field">
                <span class="label">Label</span
                ><input
                  .value=${e.label}
                  @input=${r=>this.patchMetric(t.id,i,"label",r.target.value)}
                />
              </div>
              <div class="field">
                <span class="label">Entity</span
                ><input
                  list="designer-entities"
                  .value=${e.entity}
                  @input=${r=>this.patchMetric(t.id,i,"entity",r.target.value)}
                />
              </div>
            </div>
            <div class="two">
              <div class="field">
                <span class="label">Unit</span
                ><input
                  .value=${e.unit??""}
                  @input=${r=>this.patchMetric(t.id,i,"unit",r.target.value)}
                />
              </div>
              <div class="field">
                <span class="label">Precision</span
                ><input
                  type="number"
                  .value=${String(e.precision??0)}
                  @input=${r=>this.patchMetric(t.id,i,"precision",Number(r.target.value||0))}
                />
              </div>
            </div>
            <button @click=${()=>this.removeMetric(t.id,i)}>
              Remove metric
            </button>
          </div>`)}
      <div class="bar">
        <button @click=${()=>this.addMetric(t.id)}>Add metric</button
        ><button @click=${()=>this.removeComponent(t.id)}>
          Remove component
        </button>
      </div>
    `}renderConnection(t,e){return h`<div class="card">
      <div class="two">
        <div class="field">
          <span class="label">From</span
          ><select
            .value=${t.from}
            @change=${i=>this.patchLink(e,{from:i.target.value})}
          >
            ${this.project.components.map(i=>h`<option value=${i.id}>${i.label}</option>`)}
          </select>
        </div>
        <div class="field">
          <span class="label">To</span
          ><select
            .value=${t.to}
            @change=${i=>this.patchLink(e,{to:i.target.value})}
          >
            ${this.project.components.map(i=>h`<option value=${i.id}>${i.label}</option>`)}
          </select>
        </div>
      </div>
      <div class="two">
        <div class="field">
          <span class="label">Medium</span
          ><select
            .value=${t.medium}
            @change=${i=>this.patchLink(e,{medium:i.target.value})}
          >
            ${Ee.map(i=>h`<option value=${i}>${i}</option>`)}
          </select>
        </div>
        <div class="field">
          <span class="label">Direction</span
          ><select
            .value=${t.direction??"forward"}
            @change=${i=>this.patchLink(e,{direction:i.target.value})}
          >
            <option value="forward">forward</option>
            <option value="reverse">reverse</option>
          </select>
        </div>
      </div>
      <div class="two">
        <div class="field">
          <span class="label">Binding entity</span
          ><input
            list="designer-entities"
            .value=${t.binding_entity??""}
            @input=${i=>this.patchLink(e,{binding_entity:i.target.value})}
          />
        </div>
        <div class="field">
          <span class="label">Flow entity</span
          ><input
            list="designer-entities"
            .value=${t.flow_entity??""}
            @input=${i=>this.patchLink(e,{flow_entity:i.target.value})}
          />
        </div>
      </div>
      <button @click=${()=>this.removeConnection(e)}>
        Remove connection
      </button>
    </div>`}patchProject(t,e){this.project={...this.project,[t]:e}}addComponent(t){const e=ni(t,this.project.components.length);this.project={...this.project,components:[...this.project.components,e]},this.selectedId=e.id}patchComponent(t,e){this.project={...this.project,components:this.project.components.map(i=>i.id===t?{...i,...e}:i)}}removeComponent(t){this.project={...this.project,components:this.project.components.filter(e=>e.id!==t),links:this.project.links.filter(e=>e.from!==t&&e.to!==t)},this.selectedId===t&&(this.selectedId=void 0)}addMetric(t){this.project={...this.project,components:this.project.components.map(e=>e.id===t?{...e,metrics:[...e.metrics??[],{label:"Metric",entity:"sensor.example",precision:1}]}:e)}}patchMetric(t,e,i,r){this.project={...this.project,components:this.project.components.map(n=>{if(n.id!==t)return n;const o=[...n.metrics??[]],s=o[e];return s?(o[e]={...s,[i]:r},{...n,metrics:o}):n})}}removeMetric(t,e){this.project={...this.project,components:this.project.components.map(i=>i.id===t?{...i,metrics:(i.metrics??[]).filter((r,n)=>n!==e)}:i)}}patchLink(t,e){this.project={...this.project,links:this.project.links.map((i,r)=>r===t?{...i,...e}:i)}}removeConnection(t){this.project={...this.project,links:this.project.links.filter((e,i)=>i!==t)}}startDrag(t,e){e.stopPropagation();const i=this.project.components.find(o=>o.id===t),r=this.canvas;if(!i||!r)return;const n=r.getBoundingClientRect();this.selectedId=t,this.drag={id:t,dx:(e.clientX-n.left)/n.width*100-i.x,dy:(e.clientY-n.top)/n.height*100-i.y}}async connectHa(){try{const t=await fetch(`${this.haUrl.replace(/\/$/,"")}/api/states`,{headers:this.haToken?{Authorization:`Bearer ${this.haToken}`,"Content-Type":"application/json"}:void 0,credentials:"include",cache:"no-store"});if(!t.ok)throw new Error(`Home Assistant responded with ${t.status}.`);const e=await t.json();this.fetchedStates=Object.fromEntries(e.map(i=>[i.entity_id,i])),this.entityIds=e.map(i=>i.entity_id).sort(),this.status=`Connected: ${e.length} entities loaded`}catch(t){this.status=t instanceof Error?t.message:String(t)}}safeConfig(){try{return this.previewError="",oi(this.project)}catch(t){this.previewError=t instanceof Error?t.message:String(t);return}}syncPreview(){const t=this.safeConfig();if(!(!this.preview||!t))try{this.preview.setConfig(t),this.preview.hass={states:this.fetchedStates,language:"en",locale:{language:"en"}}}catch(e){this.previewError=e instanceof Error?e.message:String(e)}}async copy(t,e){try{await navigator.clipboard.writeText(t),this.exportStatus=e}catch{this.exportStatus="Clipboard access failed."}}};_.styles=Me`
    :host {
      display: block;
      min-height: 100vh;
      color: #e8eef8;
      font:
        14px "Segoe UI Variable",
        "Avenir Next",
        sans-serif;
      background: linear-gradient(180deg, #0d1521, #111b2a);
    }
    .app {
      display: grid;
      grid-template-columns: 290px 1fr 420px;
      gap: 16px;
      padding: 16px;
      box-sizing: border-box;
    }
    .panel {
      display: grid;
      gap: 12px;
      align-content: start;
      padding: 16px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 18px;
      background: rgba(12, 20, 32, 0.84);
    }
    .title {
      font-size: 1.1rem;
      font-weight: 700;
    }
    .muted {
      color: rgba(232, 238, 248, 0.68);
      line-height: 1.45;
    }
    .label {
      font-size: 0.76rem;
      color: rgba(232, 238, 248, 0.78);
    }
    .section {
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: rgba(232, 238, 248, 0.6);
    }
    .field,
    .two,
    .list {
      display: grid;
      gap: 6px;
    }
    .two {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    input,
    select,
    textarea,
    button {
      font: inherit;
    }
    input,
    select,
    textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.05);
      color: inherit;
    }
    textarea {
      min-height: 150px;
      resize: vertical;
      font-family: "Cascadia Code", Consolas, monospace;
      font-size: 0.8rem;
    }
    button {
      padding: 10px 14px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(255, 255, 255, 0.07);
      color: inherit;
      cursor: pointer;
      font-weight: 700;
    }
    .primary {
      background: rgba(54, 196, 255, 0.16);
    }
    .bar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .lib {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .canvas-wrap {
      position: relative;
      min-height: 560px;
      aspect-ratio: 16/9;
      border-radius: 22px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background:
        linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(180deg, #0d1622, #132132);
      background-size:
        8% 8%,
        8% 8%,
        auto;
    }
    .canvas,
    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .wire {
      fill: none;
      stroke-width: 1.15;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .comp {
      position: absolute;
      box-sizing: border-box;
      padding: 10px;
      border-radius: 18px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background:
        linear-gradient(
          180deg,
          rgba(255, 255, 255, 0.1),
          rgba(255, 255, 255, 0.03)
        ),
        rgba(12, 20, 30, 0.82);
      display: grid;
      gap: 6px;
      cursor: grab;
      user-select: none;
      box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
    }
    .comp.sel {
      outline: 2px solid rgba(54, 196, 255, 0.82);
    }
    .ct {
      font-size: 0.84rem;
      font-weight: 700;
      line-height: 1.1;
    }
    .cs,
    .metric {
      font-size: 0.72rem;
      color: rgba(232, 238, 248, 0.72);
    }
    .chips {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .chip,
    .status {
      padding: 6px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      font-size: 0.72rem;
    }
    .card {
      display: grid;
      gap: 8px;
      padding: 12px;
      border-radius: 14px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.04);
    }
    phac-visulizer-card {
      display: block;
    }
    @media (max-width: 1400px) {
      .app {
        grid-template-columns: 290px 1fr;
      }
      .right {
        grid-column: 1/-1;
      }
    }
    @media (max-width: 980px) {
      .app {
        grid-template-columns: 1fr;
      }
    }
  `;v([w()],_.prototype,"project",2);v([w()],_.prototype,"selectedId",2);v([w()],_.prototype,"entityIds",2);v([w()],_.prototype,"fetchedStates",2);v([w()],_.prototype,"haUrl",2);v([w()],_.prototype,"haToken",2);v([w()],_.prototype,"status",2);v([w()],_.prototype,"exportStatus",2);v([w()],_.prototype,"previewError",2);v([Ue(".canvas")],_.prototype,"canvas",2);v([Ue("phac-visulizer-card")],_.prototype,"preview",2);_=v([Ne("phac-designer-app")],_);export{u as A,Et as C,Re as a,h as b,Zt as c,Ne as d,zt as g,O as i,y as l,le as n,gi as p,w as r,ui as t};
