var Jn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var Pe=(b,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;b.removeChild(t),t=n}};var Ct=`{{lit-${String(Math.random()).slice(2)}}}`,Zn=`<!--${Ct}-->`,gi=new RegExp(`${Ct}|${Zn}`),je="$lit$",Ae=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],h=document.createTreeWalker(e.content,133,null,!1),_=0,w=-1,I=0,{strings:q,values:{length:Z}}=t;for(;I<Z;){let G=h.nextNode();if(G===null){h.currentNode=i.pop();continue}if(w++,G.nodeType===1){if(G.hasAttributes()){let ht=G.attributes,{length:ut}=ht,pt=0;for(let bt=0;bt<ut;bt++)mi(ht[bt].name,je)&&pt++;for(;pt-- >0;){let bt=q[I],ee=An.exec(bt)[2],It=ee.toLowerCase()+je,Et=G.getAttribute(It);G.removeAttribute(It);let ft=Et.split(gi);this.parts.push({type:"attribute",index:w,name:ee,strings:ft}),I+=ft.length-1}}G.tagName==="TEMPLATE"&&(i.push(G),h.currentNode=G.content)}else if(G.nodeType===3){let ht=G.data;if(ht.indexOf(Ct)>=0){let ut=G.parentNode,pt=ht.split(gi),bt=pt.length-1;for(let ee=0;ee<bt;ee++){let It,Et=pt[ee];if(Et==="")It=qt();else{let ft=An.exec(Et);ft!==null&&mi(ft[2],je)&&(Et=Et.slice(0,ft.index)+ft[1]+ft[2].slice(0,-je.length)+ft[3]),It=document.createTextNode(Et)}ut.insertBefore(It,G),this.parts.push({type:"node",index:++w})}pt[bt]===""?(ut.insertBefore(qt(),G),n.push(G)):G.data=pt[bt],I+=bt}}else if(G.nodeType===8)if(G.data===Ct){let ht=G.parentNode;(G.previousSibling===null||w===_)&&(w++,ht.insertBefore(qt(),G)),_=w,this.parts.push({type:"node",index:w}),G.nextSibling===null?G.data="":(n.push(G),w--),I++}else{let ht=-1;for(;(ht=G.data.indexOf(Ct,ht+1))!==-1;)this.parts.push({type:"node",index:-1}),I++}}for(let G of n)G.parentNode.removeChild(G)}},mi=(b,t)=>{let e=b.length-t.length;return e>=0&&b.slice(e)===t},on=b=>b.index!==-1,qt=()=>document.createComment(""),An=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ti=133;function ei(b,t){let{element:{content:e},parts:n}=b,i=document.createTreeWalker(e,ti,null,!1),h=an(n),_=n[h],w=-1,I=0,q=[],Z=null;for(;i.nextNode();){w++;let G=i.currentNode;for(G.previousSibling===Z&&(Z=null),t.has(G)&&(q.push(G),Z===null&&(Z=G)),Z!==null&&I++;_!==void 0&&_.index===w;)_.index=Z!==null?-1:_.index-I,h=an(n,h),_=n[h]}q.forEach(G=>G.parentNode.removeChild(G))}var Oi=b=>{let t=b.nodeType===11?0:1,e=document.createTreeWalker(b,ti,null,!1);for(;e.nextNode();)t++;return t},an=(b,t=-1)=>{for(let e=t+1;e<b.length;e++){let n=b[e];if(on(n))return e}return-1};function yi(b,t,e=null){let{element:{content:n},parts:i}=b;if(e==null){n.appendChild(t);return}let h=document.createTreeWalker(n,ti,null,!1),_=an(i),w=0,I=-1;for(;h.nextNode();)for(I++,h.currentNode===e&&(w=Oi(t),e.parentNode.insertBefore(t,e));_!==-1&&i[_].index===I;){if(w>0){for(;_!==-1;)i[_].index+=w,_=an(i,_);return}_=an(i,_)}}var Li=new WeakMap;var Ie=b=>typeof b=="function"&&Li.has(b);var At={},In={};var ue=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Jn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),h=0,_=0,w,I=i.nextNode();for(;h<n.length;){if(w=n[h],!on(w)){this.__parts.push(void 0),h++;continue}for(;_<w.index;)_++,I.nodeName==="TEMPLATE"&&(e.push(I),i.currentNode=I.content),(I=i.nextNode())===null&&(i.currentNode=e.pop(),I=i.nextNode());if(w.type==="node"){let q=this.processor.handleTextExpression(this.options);q.insertAfterNode(I.previousSibling),this.__parts.push(q)}else this.__parts.push(...this.processor.handleAttributeExpressions(I,w.name,w.strings,this.options));h++}return Jn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var bi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:b=>b}),Di=` ${Ct} `,te=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let h=this.strings[i],_=h.lastIndexOf("<!--");n=(_>-1||n)&&h.indexOf("-->",_+1)===-1;let w=An.exec(h);w===null?e+=h+(n?Di:Zn):e+=h.substr(0,w.index)+w[1]+w[2]+je+w[3]+Ct}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return bi!==void 0&&(e=bi.createHTML(e)),t.innerHTML=e,t}};var Rn=b=>b===null||!(typeof b=="object"||typeof b=="function"),Cn=b=>Array.isArray(b)||!!(b&&b[Symbol.iterator]),qe=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new ln(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let h=n[0].value;if(typeof h=="symbol")return String(h);if(typeof h=="string"||!Cn(h))return h}let i="";for(let h=0;h<e;h++){i+=t[h];let _=n[h];if(_!==void 0){let w=_.value;if(Rn(w)||!Cn(w))i+=typeof w=="string"?w:String(w);else for(let I of w)i+=typeof I=="string"?I:String(I)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},ln=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==At&&(!Rn(t)||t!==this.value)&&(this.value=t,Ie(t)||(this.committer.dirty=!0))}commit(){for(;Ie(this.value);){let t=this.value;this.value=At,t(this)}this.value!==At&&this.committer.commit()}},Ce=class b{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(qt()),this.endNode=t.appendChild(qt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=qt()),t.__insert(this.endNode=qt())}insertAfterPart(t){t.__insert(this.startNode=qt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=At,e(this)}let t=this.__pendingValue;t!==At&&(Rn(t)?t!==this.value&&this.__commitText(t):t instanceof te?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Cn(t)?this.__commitIterable(t):t===In?(this.value=In,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ue&&this.value.template===e)this.value.update(t.values);else{let n=new ue(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let h of t)i=e[n],i===void 0&&(i=new b(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(h),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){Pe(this.startNode.parentNode,t.nextSibling,this.endNode)}},cn=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=At,e(this)}if(this.__pendingValue===At)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=At}},dn=class extends qe{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Mn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Mn=class extends ln{},vi=!1;(()=>{try{let b={get capture(){return vi=!0,!1}};window.addEventListener("test",b,b),window.removeEventListener("test",b,b)}catch{}})();var un=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;Ie(this.__pendingValue);){let h=this.__pendingValue;this.__pendingValue=At,h(this)}if(this.__pendingValue===At)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Fi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=At}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Fi=b=>b&&(vi?{capture:b.capture,passive:b.passive,once:b.once}:b.capture);function ni(b){let t=Me.get(b.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Me.set(b.type,t));let e=t.stringsArray.get(b.strings);if(e!==void 0)return e;let n=b.strings.join(Ct);return e=t.keyString.get(n),e===void 0&&(e=new Ae(b,b.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(b.strings,e),e}var Me=new Map;var he=new WeakMap,ii=(b,t,e)=>{let n=he.get(t);n===void 0&&(Pe(t,t.firstChild),he.set(t,n=new Ce(Object.assign({templateFactory:ni},e))),n.appendInto(t)),n.setValue(b),n.commit()};var $n=class{handleAttributeExpressions(t,e,n,i){let h=e[0];return h==="."?new dn(t,e.slice(1),n).parts:h==="@"?[new un(t,e.slice(1),i.eventContext)]:h==="?"?[new cn(t,e.slice(1),n)]:new qe(t,e,n).parts}handleTextExpression(t){return new Ce(t)}},si=new $n;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var P=(b,...t)=>new te(b,t,"html",si);var Si=(b,t)=>`${b}--${t}`,Nn=!0;typeof window.ShadyCSS>"u"?Nn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Nn=!1);var zi=b=>t=>{let e=Si(t.type,b),n=Me.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},Me.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let h=t.strings.join(Ct);if(i=n.keyString.get(h),i===void 0){let _=t.getTemplateElement();Nn&&window.ShadyCSS.prepareTemplateDom(_,b),i=new Ae(t,_),n.keyString.set(h,i)}return n.stringsArray.set(t.strings,i),i},ji=["html","svg"],qi=b=>{ji.forEach(t=>{let e=Me.get(Si(t,b));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,h=new Set;Array.from(i.querySelectorAll("style")).forEach(_=>{h.add(_)}),ei(n,h)})})},wi=new Set,Gi=(b,t,e)=>{wi.add(b);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:h}=i;if(h===0){window.ShadyCSS.prepareTemplateStyles(n,b);return}let _=document.createElement("style");for(let q=0;q<h;q++){let Z=i[q];Z.parentNode.removeChild(Z),_.textContent+=Z.textContent}qi(b);let w=n.content;e?yi(e,_,w.firstChild):w.insertBefore(_,w.firstChild),window.ShadyCSS.prepareTemplateStyles(n,b);let I=w.querySelector("style");if(window.ShadyCSS.nativeShadow&&I!==null)t.insertBefore(I.cloneNode(!0),t.firstChild);else if(e){w.insertBefore(_,w.firstChild);let q=new Set;q.add(_),ei(e,q)}},ki=(b,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=he.has(t),h=Nn&&t.nodeType===11&&!!t.host,_=h&&!wi.has(n),w=_?document.createDocumentFragment():t;if(ii(b,w,Object.assign({templateFactory:zi(n)},e)),_){let I=he.get(w);he.delete(w);let q=I.value instanceof ue?I.value.template:void 0;Gi(n,w,q),Pe(t,t.firstChild),t.appendChild(w),he.set(t,I)}!i&&h&&window.ShadyCSS.styleElement(t.host)};var Ei;window.JSCompiler_renameProperty=(b,t)=>b;var di={toAttribute(b,t){switch(t){case Boolean:return b?"":null;case Object:case Array:return b==null?b:JSON.stringify(b)}return b},fromAttribute(b,t){switch(t){case Boolean:return b!==null;case Number:return b===null?null:Number(b);case Object:case Array:return JSON.parse(b)}return b}},Ti=(b,t)=>t!==b&&(t===t||b===b),ri={attribute:!0,type:String,converter:di,reflect:!1,hasChanged:Ti},oi=1,ai=4,li=8,ci=16,ui="finalized",Ge=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=ri){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let h=this[t];this[e]=i,this.requestUpdateInternal(t,h,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ri}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(ui)||t.finalize(),this[ui]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Ti){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||di,h=typeof i=="function"?i:i.fromAttribute;return h?h(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||di.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=ri){let i=this.constructor,h=i._attributeNameForProperty(t,n);if(h!==void 0){let _=i._propertyValueToAttribute(e,n);if(_===void 0)return;this._updateState=this._updateState|li,_==null?this.removeAttribute(h):this.setAttribute(h,_),this._updateState=this._updateState&~li}}_attributeToProperty(t,e){if(this._updateState&li)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let h=n.getPropertyOptions(i);this._updateState=this._updateState|ci,this[i]=n._propertyValueFromAttribute(e,h),this._updateState=this._updateState&~ci}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let h=this.constructor;n=n||h.getPropertyOptions(t),h._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&ci)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ai;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ai}get hasUpdated(){return this._updateState&oi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&oi||(this._updateState=this._updateState|oi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ai}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ei=ui;Ge[Ei]=!0;var Pi=Element.prototype,Gs=Pi.msMatchesSelector||Pi.webkitMatchesSelector;var On=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,hi=Symbol(),hn=class{constructor(t,e){if(e!==hi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(On?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ai=b=>new hn(String(b),hi),Vi=b=>{if(b instanceof hn)return b.cssText;if(typeof b=="number")return b;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${b}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ii=(b,...t)=>{let e=t.reduce((n,i,h)=>n+Vi(i)+b[h+1],b[0]);return new hn(e,hi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Ci={},Re=class extends Ge{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(h,_)=>h.reduceRight((w,I)=>Array.isArray(I)?e(I,w):(w.add(I),w),_),n=e(t,new Set),i=[];n.forEach(h=>i.unshift(h)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!On){let n=Array.prototype.slice.call(e.cssRules).reduce((i,h)=>i+h.cssText,"");return Ai(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):On?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Ci&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return Ci}};Re.finalized=!0;Re.render=ki;Re.shadowRootOptions={mode:"open"};var F=(()=>{function _t(s,c){let d=[],r=0;for(;r<s.length;){if(!s[r]){r++;continue}let o=r,u=r+1;for(;u<s.length&&u-o<=c+1;)s[u]&&(o=u),u++;d.push([r,o]),r=o+1}return d}function zn(s,c,d){let r=0;for(let g of s)g&&r++;if(!(d>0)||r*2<s.length)return null;let o=_t(s,3).filter(g=>(g[1]-g[0]+1)*d>=60),u=[];for(let g=0;g+1<o.length;g++){let S=o[g],E=o[g+1],R=c+(S[1]+1)*d,k=c+E[0]*d,M=0;for(let N=S[1]+1;N<E[0];N++)s[N]&&M++;k-R>=150&&k-R<=800&&M*2<E[0]-S[1]-1&&u.push([R,k])}return u}function ne(s,c,d){let r=new Array(s.length).fill(!1);for(let o=0;o<s.length;o++){if(!d[o])continue;let u=[];for(let g=Math.max(0,o-2);g<=Math.min(s.length-1,o+2);g++)d[g]&&u.push(s[g]);u.sort((g,S)=>g-S),r[o]=u[u.length>>1]<.5*c}return r}function $e(s){let c=new Array(s.length).fill(!1);for(let d of _t(s,0))if(d[1]-d[0]+1>=5)for(let r=d[0];r<=d[1];r++)c[r]=!0;return c}function Ve(s,c,d,r,o){let u=$e(s),g=(M,N)=>{if(M<0||N>u.length)return!1;let B=0;for(let ot=M;ot<N;ot++)u[ot]||B++;return B>=8},S=M=>{let N=(M[1]+1-M[0])*c;return g(M[0]-15,M[0])&&g(M[1]+1,M[1]+1+15)&&N>=150&&N<=1200},E=_t(u,7);if(!d||!r)return E.filter(S);let R=o?E.filter(M=>M[1]-M[0]+1>=10):E,k=[];for(let M of pn(R,d,r,c)){let N=R.filter(B=>B[0]>=M[0]&&B[1]<=M[1]);if(S(M)&&(!o||N.length===1||N.some(S)))k.push(M);else for(let B of N)S(B)&&k.push([B[0],B[1]])}return k}function pn(s,c,d,r){let o=[];for(let u of s){let g=o[o.length-1];g&&(u[1]+1-g[0])*r<=1200&&jn(g[1]+1,u[0],c,d)?g[1]=u[1]:o.push([u[0],u[1]])}return o}function jn(s,c,d,r){let o=0;for(let u=s;u<c;u++)(d[u]||r[u])&&o++;return c-s<=29&&o>=c-s-7&&fn(d,s,c)<=10&&fn(r,s,c)<=12}function fn(s,c,d){let r=0,o=0;for(let u=c;u<d;u++)r=s[u]?r+1:0,o=Math.max(o,r);return o}function _n(s,c,d,r){let o=s,u=r?s.map((k,M)=>!k&&r[M]):null,g=r?s.map((k,M)=>k&&!r[M]):null,S=Ve(o,d,g,u,!0);if(r){o=new Array(s.length).fill(!1);let k=new Array(s.length).fill(!1);for(let M of S)for(let N=M[0];N<=M[1];N++)o[N]=s[N]&&r[N],k[N]=s[N]&&!r[N];S=Ve(o,d,k,u)}let E=$e(o),R=r?Gn(s,r,S,c,d):[];return S.map(k=>{let M=_t(E.slice(k[0],k[1]+1),0),N=gn(r?mn(M,k[0],s,r):M);return[c+(k[0]+N[0])*d,c+(k[0]+N[1]+1)*d]}).concat(R)}function gn(s){let c=0,d=s.length-1;for(;d>c&&s[d][1]-s[d][0]+1<10;)d--;for(;c<d&&s[c][1]-s[c][0]+1<10;)c++;return[s[c][0],s[d][1]]}function mn(s,c,d,r){let o=[];for(let u of s){let g=o[o.length-1];g&&!qn(c+g[1]+1,c+u[0],d,r)?g[1]=u[1]:o.push([u[0],u[1]])}return o}function qn(s,c,d,r){let o=0;for(let u=s;u<c;u++)if(!d[u]&&!r[u]||(o=r[u]?0:o+1,o>=5))return!0;return!1}function Gn(s,c,d,r,o){let u=$e(s),g=(E,R)=>{if(E<0||R>u.length)return!1;let k=0;for(let M=E;M<R;M++)u[M]||k++;return k>=12},S=[];for(let E of Ve(c,o)){if(d.some(B=>B[0]<=E[1]&&E[0]<=B[1]))continue;let R=0;for(let B=E[0];B<=E[1];B++)s[B]&&R++;if(R<.5*(E[1]-E[0]+1))continue;let k=-1,M=-1;for(let B=E[0];B<=E[1];B++)u[B]&&(k<0&&(k=B),M=B+1);if(k<0||(M-k)*o<150||!g(k-15,k)||!g(M,M+15))continue;let N=gn(mn(_t(u.slice(E[0],E[1]+1),0),E[0],s,c));S.push([r+(E[0]+N[0])*o,r+(E[0]+N[1]+1)*o])}return S}function Vn(s,c){if(s===null)return c||[];if(c===null)return s;let d=[];for(let r of s)for(let o of c){let u=Math.max(r[0],o[0]),g=Math.min(r[1],o[1]);g-u<60||d.push([Math.abs(r[0]-o[0])<=90?o[0]:u,Math.abs(r[1]-o[1])<=90?o[1]:g])}return d}function yn(s,c,d){let r=Math.floor(c*.22),o=Math.floor(d*.22),u=r-1,g=o-1,S=u*g,E=[[0,0],[c-r,0],[0,d-o],[c-r,d-o]],R=E.map(()=>new Uint8Array(S>0?s*S:0)),k=new Array(s).fill(!1),M=-1;function N(L,tt){if(!(S<=0||L<0||L>=s||tt.length<c*d)){for(let Y=0;Y<E.length;Y++){let it=E[Y][0],J=E[Y][1],lt=R[Y],st=L*S;for(let et=0;et<g;et++){let rt=(J+et)*c+it;for(let a=0;a<u;a++){let l=tt[rt];lt[st++]=Math.min(255,Math.abs(tt[rt+1]-l)+Math.abs(tt[rt+c]-l)),rt++}}}k[L]=!0}}function B(L,tt,Y){let it=R[L],J=new Uint8Array(S);for(let rt=0;rt<S;rt++){Y.fill(0);for(let f of tt)Y[it[f*S+rt]]++;let a=0,l=0;for(;a+Y[l]<=tt.length>>1;)a+=Y[l++];J[rt]=l}let lt=Math.max(1,Array.from(J).sort((rt,a)=>rt-a)[Math.floor(S*.92)]),st=[],et=0;for(let rt=0;rt<S;rt++)J[rt]>=lt&&(st.push(rt),et+=J[rt]);return st.length===0?null:{corner:L,median:J,mask:st,strength:et/st.length,whole:et}}function ot(L,tt,Y,it){let J=null;for(let lt=L;lt<tt;lt++){let st=B(lt,Y,it);st!==null&&(J===null||st.strength>J.strength)&&(J=st)}return J}function at(L,tt){let Y=R[L.corner],it=new Float64Array(s),J=[];for(let lt of tt){let st=lt*S,et=0;for(let rt of L.mask)et+=Math.min(Y[st+rt],L.median[rt]);it[lt]=et/L.whole,J.push(it[lt])}return J.sort((lt,st)=>lt-st),L.score=it,L.usual=J[J.length>>1],L}function jt(){let L=[];for(let et=0;et<s;et++)k[et]&&L.push(et);if(S<=0||L.length<30)return null;let tt=new Int32Array(256),Y=et=>et!==null&&et.strength>=25?et:null,it=et=>et!==null&&et.strength>=30?et:null,J=ot(2,R.length,L,tt),lt=M<0?Y(ot(0,2,L,tt)):M<2?B(M,L,tt):null,st=lt!==null?lt:M<0?Y(J):B(M,L,tt);return st===null?null:(M=st.corner,at(st,L),st.lower=lt!==null&&it(J)!==null?at(J,L):null,st)}function ze(L){let tt=E[L.corner][0],Y=E[L.corner][1];return{width:c,points:L.mask.map(it=>(Y+Math.floor(it/u))*c+tt+it%u),pattern:L.mask.map(it=>L.median[it]),whole:L.whole,usual:L.usual,strength:L.strength,lower:L.lower?ze(L.lower):null,channel:L.corner<2}}function Tn(){let L=jt();return L===null?null:ze(L)}function Qn(){let L=jt();return L===null?null:ne(L.score,L.usual,k)}function Pn(){let L=jt();if(L===null)return null;let tt=ne(L.score,L.usual,k),Y=L.lower;return{strong:En(ze(L)),each:k.map((it,J)=>it?[L.score[J]/L.usual,Y?Y.score[J]/Y.usual:null,tt[J]]:null)}}return{add:N,logo:Tn,gone:Qn,pictures:Pn,breaks:(L,tt)=>{let Y=jt();if(Y===null)return null;let it=Y.lower?ne(Y.lower.score,Y.lower.usual,k):null;return _n(ne(Y.score,Y.usual,k),L,tt,it)}}}function bn(s){return s.lower?Object.assign({},s,{lower:null}):s}function Hn(s,c,d){let r=0;for(let o of c)vn(s,o)>=.5*s.usual&&r++;return r>=d*c.length}function vn(s,c){let d=0;for(let r=0;r<s.points.length;r++){let o=s.points[r],u=c[o];d+=Math.min(Math.abs(c[o+1]-u)+Math.abs(c[o+s.width]-u),s.pattern[r])}return d/s.whole}function Wn(s){let c=String(s).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of c){let r;try{r=atob(d)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let o=u=>{if(u<0||u>=r.length)throw new RangeError("short");return r.charCodeAt(u)};try{if(o(13)===5&&!(o(18)&128))return(o(19)&128)!==0;for(let u=16;u+4<=r.length;u++){if(r.substr(u,4)!=="CUEI"||o(u-2)!==2)continue;let g=u+8;if(o(g)&128)continue;g++;let S=o(g);g++,S&128||(g+=1+6*o(g)),S&64&&(g+=5),g+=2+o(g+1);let E=o(g);if([34,48,50,52,54].indexOf(E)>=0)return!0;if([35,49,51,53,55].indexOf(E)>=0)return!1}}catch{return null}return null}return null}function He(s){let c=[];if(s.some(d=>d.signalled))for(let d of s)for(let r of d.marks){if(!r.opens)continue;let o=null;if(r.duration!==null)o=r.at+r.duration;else{let u=d.marks.filter(g=>g.at>r.at).map(g=>g.at);o=u.length>0?Math.min.apply(null,u):d.end}o!==null&&o>r.at&&c.push([r.at,o])}else{let d=r=>r.end-r.start;for(let r=1;r+1<s.length;r++){let o=s[r-1],u=s[r],g=s[r+1];if(o.end===null||u.end===null||g.end===null)continue;d(u)<10&&d(o)>=60&&d(o)<=420&&d(g)>=60&&d(g)<=420&&c.push([o.start,g.end])}if(c.length>0)for(let r=1;r+1<s.length;r++){let o=s[r-1],u=s[r],g=s[r+1];if(o.end===null||u.end===null)continue;d(u)>=60&&d(u)<=420&&d(o)>420&&(g.end===null||d(g)>420)&&c.push([u.start,u.end])}}return gt(c,10)}function gt(s,c){let d=[];for(let r of s.slice().sort((o,u)=>o[0]-u[0])){let o=d[d.length-1];o&&r[0]-o[1]<=c?o[1]=Math.max(o[1],r[1]):d.push([r[0],r[1]])}return d}let Mt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},V=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},Mt),pe=10,fe=20,Tt=.2,vt=6,_e=90,Nt=60,xt=100,Ot=3,We=.25,Lt=.7,mt=5,Ne=40,Vt=2,Ht=24,ge=3,Oe=2,Wt=.4,ie=16,Ke=4,me=15,ye=5,Ut=3,Ye=.02,nt=.1,se=32,Le=60,be=2,ve=5,Xe=.5,St=.09,Rt=.05,wt=1,Kt=10,xn=90,Dt=2,Ue=4,Yt=180,Ft=20,$t=24,xe=4,De=3,Pt=.5,Xt=60,Se=20,Qe=27,re=65536,we=1e4;function yt(s,c){return String.fromCharCode(s[c+4],s[c+5],s[c+6],s[c+7])}function oe(s){let c=new DataView(s.buffer,s.byteOffset,s.byteLength),d=0;for(;s.length-d>=8;){let r=c.getUint32(d);if(r<8||d+r>re)return null;if(yt(s,d)==="moof")return d+r;d+=r}return null}function Qt(s,c,d,r){let o=[],u=d;for(;r-u>=8;){let g=c.getUint32(u);if(g<8||g>r-u)break;o.push({type:yt(s,u),from:u+8,to:u+g}),u+=g}return o}function Je(s){let c=oe(s);if(c===null||c>s.length)return null;let d=new DataView(s.buffer,s.byteOffset,s.byteLength),r=Qt(s,d,0,c).pop();if(!r||r.type!=="moof")return null;let o=Qt(s,d,r.from,r.to).filter(S=>S.type==="traf")[0];if(!o)return null;let u=[],g=-1;for(let S of Qt(s,d,o.from,o.to)){if(S.type!=="tfhd"&&S.type!=="trun")continue;let E=S.from;if(S.to-E<8)return null;let R=d.getUint32(E)&16777215;if(S.type==="tfhd"){let k=E+8;if(R&1&&(k+=8),R&2&&(k+=4),R&8&&(k+=4),R&16){if(k+4>S.to)return null;g=d.getUint32(k)}}else{let k=d.getUint32(E+4),M=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,N=E+8+(R&1?4:0)+(R&4?4:0);if(k>we-u.length||N+k*M>S.to||!(R&512)&&g<0)return null;for(let B=0;B<k;B++)u.push(R&512?d.getUint32(N+(R&256?4:0)):g),N+=M}}return u}function ae(s,c,d,r){let o=[],u=0,g=0;for(let S=0;S<s.length;S++){let E=s[S];if(E>=0&&E<r.tiny){u++,g+=E;continue}u>=pe&&u<=fe&&g<=r.mean*u&&E>r.key&&o.push(c+S*d),u=0,g=0}return o}function Fe(s){let c=[];for(let r of s.slice().sort((o,u)=>o-u)){let o=c[c.length-1];o&&r-o[o.length-1]<=Tt||(o&&r-o[o.length-1]<=Nt?o.push(r):c.push([r]))}let d=[];for(let r=0;r<c.length;r++){let o=c[r],u=c[r+1],g=d[d.length-1];g&&!(g.length>=Ot&&o[0]-g[g.length-1]<=xt)&&(g=null),g&&o.length>=Ot?g.push(...o):g&&u&&u.length>=Ot&&u[0]-o[o.length-1]<=xt?(g.push(...o,...u),r++):d.push(o)}return d.filter(r=>r.length>=vt&&r[r.length-1]-r[0]>=_e).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function Be(s,c){let d=c.filter(r=>r[0]<s[1]&&r[1]>s[1])[0];return d?[s[0],d[1]]:s}function Bt(s,c){let d=c.filter(r=>r.first!==void 0&&r[0]<s[1]&&r[1]>s[0]).map(r=>r.first);return d.length>0?Math.max(s[0],Math.min.apply(null,d)):s[0]}function le(s,c){return c.filter(d=>d[0]<s[1]&&d[1]>s[1]).reduce((d,r)=>Math.max(d,r[1]),s[1])}function ke(s,c,d){let r=d>0?c:c-mt+1;if(r<0||r+mt>s.length)return null;let o=s.slice(r,r+mt);if(o.some(g=>g[1]===null))return null;let u=g=>g[2]===null||d>0&&g[2]<.5?g[1]:(g[1]+g[2])/2;return u(s[c])>=.5&&o.map(u).sort((g,S)=>g-S)[mt>>1]>=Lt}function ce(s,c){let d=c.filter(R=>R[1]!==null&&R[0]>=s[0]&&R[0]<=s[1]),r=d.filter(R=>R[3]).map(R=>R[0]-s[0]).concat([1/0])[0],o=null;for(let R=c.findIndex(k=>k[0]>=s[0])-1;R>=0;R--){let k=ke(c,R,-1);if(k===null)break;if(k){o=c[R+1][0];break}}let u=null,g=c.findIndex(R=>R[0]>s[0]),S=c.findIndex(R=>R[0]>s[1]),E=S>0?ke(c,S,1):null;for(;E===!1;)E=ke(c,++S,1);if(E){let R=B=>B[2]===null?B[1]:Math.max(B[1],B[2]),k=B=>B>g&&c[B][1]!==null&&R(c[B])>=Wt,M=1,N=-1;for(;;){if(k(S-1)){S--;continue}let B=0;for(let at=2;at<=Oe+2&&B===0;at++)S-at<=g||c.slice(S-at,S).some(jt=>jt[1]===null)||(R(c[S-at])>=(at>Oe+1?Lt:.5)||at<=Oe+1&&k(S-at)&&k(S-at-1)&&c[S][0]-c[S-at-1][0]<=ie)&&(B=at);if(B!==0){S-=B;continue}let ot=M-- >0?Ze(c,S,g):S;if(ot===S)break;N=S,S=ot}N>=0&&c[S-1][1]===null&&(S=N),c[S-1][1]!==null&&(u=c[S-1][0])}return{from:o,to:u,gone:d.filter(R=>R[3]).length/Math.max(1,d.length),seen:d.length,away:r}}function Ze(s,c,d){let r=o=>s[o][1]!==null&&s[o+1][1]!==null&&s[o][3]&&s[o+1][3]&&Math.abs(s[o][1]-s[o+1][1])<=Ye&&s[o+1][0]-s[o][0]<=ye;for(let o=c-1;o>=Math.max(c-1-Ut,d+1);o--){if(s[o][1]===null)return c;let u=o;for(;u-1>d&&r(u-1);)u--;let g=o-u+1;if(g>me||u-1===d&&r(d))return c;if(g>=Ke&&s[u][1]>=nt)return s[u-1][1]!==null?u:c}return c}function tn(s){let c=[];for(let d of s.slice().sort((r,o)=>r-o))(c.length===0||d-c[c.length-1]>Tt)&&c.push(d);return c}function Sn(s){for(let c of[1,2]){let d=s-c*Xe,r=Math.round(d/ve),o=d-r*ve;if(r>=c&&r*ve<=c*se&&o>=-St&&o<=Rt)return!0}return!1}function Kn(s,c,d,r){let o=s[c][0],u=s[d][0],g=-1;for(;g+1<r.length&&r[g+1]<=o+wt;)g++;let S=r.findIndex(k=>k>u+Kt);if(g<0||S<0||!r.some(k=>k>o+Kt&&k<u+wt))return!1;for(let k=g+1;k<=S;k++)if(!Sn(r[k]-r[k-1]))return!1;let E=null,R=u;for(let k=d+1;k<s.length&&s[k][1]!==null&&s[k][3];k++)E===null&&(E=s[k][0]),R=s[k][0];return E!==null&&R-u>=Le&&r.filter(k=>k>E+Kt&&k<=R+wt).length>=be}function zt(s,c,d,r){let o=s.filter(k=>k[0]>=c&&k[0]<=d),u=tn(r),g=0,S=null,E=null,R=()=>{S!==null&&o[E][0]-o[S][0]>g&&!Kn(o,S,E,u)&&(g=o[E][0]-o[S][0]),S=null};return o.forEach((k,M)=>{k[1]!==null&&(k[3]?R():(S===null&&(S=M),E=M))}),R(),g}function Ee(s,c,d,r,o,u){let g=[];for(let S of s){let E=u&&d!==null?ce(S,d):null,R=E===null?null:o&&E.from!==null?E.from:S[0],k=E===null?null:sn(E,r,o);if(E!==null&&nn(E)&&k!==null&&k>R)zt(d,R,k,[])<=se&&g.push(Object.assign([S[0],S[1]],{first:S.first,from:R,to:k}));else{if(E!==null&&nn(E)&&k!==null)continue;c.some(M=>M[0]<=S[0]&&S[1]<=M[1])&&g.push(S)}}return g}function de(s,c,d,r,o=[]){if(!r)return s;let u=ce(s,c),g=sn(u,d,!1);if(g===null)return s;let S=()=>g>s[0]&&zt(c,s[0],g,o)<=se,E=Object.assign([s[0],g],{first:s.first,placed:!0});return nn(u)?S()?E:null:en(s,u,c,g,o)&&S()?E:s}function en(s,c,d,r,o){if(c.gone<We)return!1;let u=d.filter(k=>k[0]>=s[0]&&k[0]<=r),g=u.findIndex(k=>k[1]!==null&&k[3]);if(g<1)return!1;let S=tn(o),E=S.findIndex(k=>Math.abs(k-s.first)<=Tt),R=S.findIndex(k=>k>u[g-1][0]+Kt);if(E<0||R-E<ge)return!1;for(let k=E+1;k<=R;k++)if(!Sn(S[k]-S[k-1]))return!1;return!0}function Jt(s,c,d,r){let o=[],u=null,g=0,S=!1;for(let M=0;M<c.length;M++){let N=c[M];N[1]!==null&&N[3]?(u===null?(u=[N[0],N[0]],S=M>0&&c[M-1][1]!==null&&!c[M-1][3]):u[1]=N[0],g=0):u!==null&&++g>Dt&&(S&&o.push(u),u=null,g=0)}u!==null&&S&&o.push(u);let E=s.slice().sort((M,N)=>M-N),R=(M,N)=>N.some(B=>M.first<B[1]&&M[1]>B.first),k=[];for(let M of o){if(M[1]-M[0]<xn||M[1]-M[0]>1200)continue;let N=[];for(let ot of E)ot<=M[0]-d||ot>M[1]+Ft||(N.length===0||ot-N[N.length-1]>Tt)&&N.push(ot);if(N.length<Ue||N.some((ot,at)=>at>0&&ot-N[at-1]>Yt))continue;let B=Object.assign([N[1],N[N.length-2]],{first:N[0]});!R(B,r)&&!R(B,k)&&k.push(B)}return k}function K(s,c,d,r,o){let u=o?Jt(c,d,r,s).map(g=>de(g,d,r,!0,c)).filter(g=>g!==null&&g.placed):[];return s.map(g=>de(g,d,r,o,c)).filter(g=>g!==null).concat(u)}function dt(s,c){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(s)||s.indexOf("<![CDATA[")!==-1)return null;let d=[],r=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,o=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=r.exec(s))!==null;){if(u[1].slice(-1)==="/")continue;o.lastIndex=r.lastIndex;let g=o.exec(s);if(g===null)return null;let S=s.slice(r.lastIndex,g.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(S!==""){let E=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(E===null)return null;d.push([c+Number(E[1])*3600+Number(E[2])*60+Number(E[3]),S])}r.lastIndex=o.lastIndex}return d}function Zt(s,c){let d=c,r=[];for(let o of s)if(!(o.time+o.duration<=d)){if(!Array.isArray(o.cues)||!(o.duration>0)||!(o.time<=d+Pt)||o.cues.some(u=>!(u[0]>=o.time-Pt&&u[0]<=o.time+o.duration+Pt)))break;for(let u of o.cues)r.push(u);d=o.time+o.duration}return r.sort((o,u)=>o[0]-u[0]||o[1].length-u[1].length),{until:d,each:r}}function wn(s){for(let c=1;c<s.length;c++){let d=s[c-1],r=s[c];if(d[1].length>=xe&&r[1].length>d[1].length&&r[1].indexOf(d[1])===0&&r[0]-d[0]<=De)return d[0]}return null}function Yn(s,c,d,r){if(!d)return null;let o=ce(Object.assign([s,s],{first:s}),c).to;if(o===null)return null;let u=o;if(r!==null){let g=Zt(r===void 0?[]:r,s);if(!(g.until>=o+De))return null;let S=wn(g.each.filter(E=>E[0]>=s));if(S!==null&&S<o&&(u=S),kn(s,u-$t,c,g.each))return null}return u-$t>s?u-$t:null}function kn(s,c,d,r){let o=Math.min(c,s+Xt);if(o-s<Se)return!1;let u=new Set(r.filter(E=>E[0]>=s&&E[0]<o).map(E=>E[0]+" "+E[1])).size,g=d.filter(E=>E[1]!==null&&E[0]>s&&E[0]<=o),S=g.filter(E=>E[1]>=Wt).length;return u*60>=Qe*(o-s)&&g.length>0&&S*5>=g.length*2}function nn(s){return s.seen>0&&s.gone>=We&&s.away<=Ht}function sn(s,c,d){return s.to===null?null:s.to-(d?0:Vt*c)}function En(s){return s.channel&&s.strength>=Ne}function Xn(s,c){let d=[],r=[];for(let o of s.concat([[1/0,null,null,!1]])){if(o[1]!==null&&o[3]){r.push(o[0]);continue}r.length>=c&&d.push([r[0],r[r.length-1]]),r=[]}return d}return{runs:_t,captionBreaks:zn,gone:ne,solid:$e,logoBreaks:_n,combine:Vn,track:yn,score:vn,alone:bn,seenIn:Hn,opens:Wn,markedBreaks:He,merge:gt,moofEnd:oe,frameSizes:Je,separatorEnds:ae,separatedBreaks:Fe,reachSeparated:Be,offeredFrom:Bt,askedEnd:le,placed:ce,recordingSeparated:Ee,livePlaced:de,awaySeparated:Jt,liveSeparated:K,tail:Yn,cues:dt,captions:Zt,typed:wn,away:Xn,BLACKS:Mt,PLAYED:V,SEP_WIDE_GAP_S:xt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Mi(b){let It=F.LOGO_MAX_S+160,Et=It+120,ft=3,fi=2e4,Un=1e6,_i=400,Dn=4096,Gt=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),Fn=6,Bn=2,_t=480,zn=20,ne=8,$e=20,Ve=64,pn=5,jn=1,fn=8,_n=60,gn=4,mn=3e4,qn=4e3,Gn=60,Vn=F.LOGO_MAX_S,yn=150,bn=1e4,Hn=5*60*1e3,vn=10,Wn=2,He=2e4,gt=240,Mt=135,V=0,pe=null,fe=!1,Tt=null,vt=null,_e=[],Nt=[],xt="none",Ot=null,We=null,Lt=!1,mt=!1,Ne=[],Vt=new Map,Ht=new Map,ge=[],Oe=0,Wt=new Map,ie=[],Ke=0,me="none",ye=[],Ut=null,Ye=[],nt=null,se="none",Le=-1/0,be=0,ve=new Map,Xe=null,St=new Map,Rt=new Map,wt=new Map,Kt=0,xn=0,Dt=null,Ue=!1,Yt=null,Ft=!1,$t="none",xe=[],De=0,Pt=new Map,Xt=new Map,Se=[],Qe=[],re=0,we="",yt=!1,oe=[],Qt=[],Je=-1/0,ae=[],Fe=0,Be=new Map,Bt=[],le=null,ke=0,ce=[],Ze=0;function tn(a){let l=String(a).indexOf("?");return l<0?String(a):String(a).slice(0,l)}function Sn(a,l){try{let f=a&&a.contentId,m=!!b.isLive(),p=f?tn(f):null;Tt=f||null;let v=l&&l.live_thumbnails_url;vt=m&&typeof v=="string"&&v.indexOf("https://")===0?v.replace(/\/+$/,""):null;let y=l&&l.tail_thumbnails_url;mt=vt===null&&m&&typeof y=="string"&&y.indexOf("https://")===0,mt&&(vt=y.replace(/\/+$/,"")),Ft=m&&!!(l&&l.separated_breaks===!0);let x=!m&&!!(l&&l.recording)&&p!==null;if(We=x?Kn(l.sheets):null,Lt=(x||Ft)&&l.placed_breaks===!0,p!==null&&p===pe&&m===fe){x&&/^error/.test(xt)&&(Ot={url:Tt,name:pe,mine:V});return}V++,pe=p,fe=m,Dt=null,Ue=b.show(!1),_e=[],Nt=[],xt=x?"waiting":"none",ie=[],Ke=0,me="none",ye=[],Ut=null,Ye=[],Ne=[],Vt=new Map,Ht=new Map,ge=[],nt=null,se="none",Le=-1/0,be=0,Xe=null,St=new Map,Rt=new Map,wt=new Map,$t=Ft?"waiting":"none",xe=[],De=0,Pt=new Map,Xt=new Map,Se=[],Qe=[],re=0,we="",yt=!1,oe=[],Qt=[],Je=-1/0,ae=[],Fe=0,Be=new Map,Bt=[],le=null,ke=0,ce=[],Ze=0,Ot=x?{url:Tt,name:pe,mine:V}:null,Oe=0}catch{xt="error"}}function Kn(a){if(!a||typeof a!="object")return null;let{interval:l,first:f,last:m,across:p,urls:v}=a,y=x=>Number.isInteger(x)&&x>=0;return!(typeof l=="number"&&l>0&&l<=600)||!y(f)||!y(m)||f>m||!Number.isInteger(p)||p<1||p>100||!Array.isArray(v)||v.length===0||v.length>yn||!v.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:l,first:f,last:m,across:p,urls:v.slice()}}function zt(a,l,f){let m=new Array(a.length),p=0,v=async()=>{for(;p<a.length;){let x=p++;m[x]=await f(a[x],x)}},y=[];for(let x=0;x<Math.min(l,a.length);x++)y.push(v());return Promise.all(y).then(()=>m)}async function Ee(a,l){let f=new AbortController,m=setTimeout(()=>f.abort(),He);try{let p=await fetch(a,{credentials:"omit",signal:f.signal});if(!p.ok)throw new Error("http "+p.status);if(l===void 0)return await p.text();let v=p.body.getReader(),y=new TextDecoder,x="",T=0;for(;;){let{done:A,value:$}=await v.read();if(A)return x+y.decode();if(T+=$.length,T>l)return f.abort(),null;x+=y.decode($,{stream:!0})}}finally{clearTimeout(m)}}function de(a,l,f){return new Promise(m=>{let p=new Image,v=setTimeout(()=>{p.onload=null,p.onerror=null,m(null)},He);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(v);try{Yt===null&&(Yt=document.createElement("canvas")),(Yt.width!==l||Yt.height!==f)&&(Yt.width=l,Yt.height=f);let y=Yt.getContext("2d",{willReadFrequently:!0});y.drawImage(p,0,0,l,f),m(y.getImageData(0,0,l,f).data)}catch{m(null)}},p.onerror=()=>{clearTimeout(v),m(null)},p.src=a})}function en(a,l,f){let m=new Uint8Array(gt*Mt),p=0;for(let v=0;v<Mt;v++){let y=(v*l+f)*4;for(let x=0;x<gt;x++)m[p++]=a[y]*77+a[y+1]*150+a[y+2]*29>>8,y+=4}return m}function Jt(a){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function K(a,l){let f=[];for(let m=a.firstElementChild;m;m=m.nextElementSibling)m.localName===l&&f.push(m);return f}function dt(a,l){let f=K(a,"BaseURL")[0];return f&&f.textContent?new URL(f.textContent.trim(),l).href:l}function Zt(a,l,f,m){let p=m||K(a,"Representation")[0];if(!p)return[];let v=K(a,"SegmentTemplate")[0]||K(p,"SegmentTemplate")[0],y=v&&v.getAttribute("media");if(!y)return[];let x=Number(v.getAttribute("timescale")||1),T=Number(v.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(y))return[];let A=(O,U,z)=>O.replace(new RegExp("\\$"+U+"(?:%0(\\d{1,2})d)?\\$","g"),(Q,ct)=>ct?String(z).padStart(Number(ct),"0"):String(z)),$=(O,U)=>new URL(A(A(y.split("$RepresentationID$").join(p.getAttribute("id")),"Time",O),"Number",U),l).href,j=[],H=K(v,"SegmentTimeline")[0];if(H){let O=0,U=Number(v.getAttribute("startNumber")||1),z=K(H,"S");for(let Q=0;Q<z.length;Q++){let ct=z[Q];ct.getAttribute("t")!==null&&(O=Number(ct.getAttribute("t")));let kt=Number(ct.getAttribute("d")),Te=Number(ct.getAttribute("r")||0);if(!(kt>0))return[];if(Te<0){let rn=Q+1<z.length?z[Q+1].getAttribute("t"):null,Ni=rn!==null?Number(rn):f*x+T;Te=Math.ceil((Ni-O)/kt)-1}if(!(Te>=0))return[];for(let rn=0;rn<=Te;rn++)if(j.push({time:(O-T)/x,duration:kt/x,url:$(O,U)}),O+=kt,U++,j.length>bn)return[]}return j}let C=Number(v.getAttribute("duration"))/x,D=Number(v.getAttribute("startNumber")||1);if(!(C>0))return[];let W=0;v.getAttribute("eptDelta")!==null?W=Number(v.getAttribute("eptDelta"))/x:W=(D-1)*C-T/x,W<0&&-W<C||(W=0);let X=v.getAttribute("endNumber")!==null?Number(v.getAttribute("endNumber")):D+Math.ceil((f-W)/C)-1;if(!(X>=D)||X-D+1>bn)return[];for(let O=D;O<=X;O++)j.push({time:(O-D)*C+W,duration:C,url:$("",O)});return j}function wn(a){for(let l of K(a,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let f=K(l,"Representation")[0],m=K(l,"SegmentTemplate")[0]||f&&K(f,"SegmentTemplate")[0];if(!m)continue;let p=Number(m.getAttribute("presentationTimeOffset")||0)/Number(m.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function Yn(a,l){if(a.length===0)return null;let f=/<p\b[^<>]*>/g,m=0,p=await zt(a,4,async v=>{if(l!==V||m*20>a.length)return!0;try{let y=await Ee(v.url,Un).catch(()=>Ee(v.url,Un));if(y===null)throw new Error("too long");for(f.lastIndex=0;f.exec(y)!==null;){let x=y.indexOf("</p>",f.lastIndex);if(x<0)break;if(y.slice(f.lastIndex,x).replace(/<[^<>]*>/g,"").trim()!=="")return!0;f.lastIndex=x+4}return!1}catch{return m++,!0}});if(l!==V)throw new Error("superseded");if(m*20>p.length)throw new Error("captions unread");return F.captionBreaks(p,a[0].time,a[0].duration)}async function kn(a,l,f,m,p,v,y){if(a.length===0||a.length>yn||f!==1||!(l>0))return null;let x=l,T=a[0].duration/x,A=F.track(a.length*x,gt,Mt),$=async U=>(await zt(U,1,async Q=>{if(p!==V)return!1;let ct=await de(a[Q].url,l*gt,Mt);if(ct===null&&p===V&&(ct=await de(a[Q].url,l*gt,Mt)),ct===null)return!1;for(let kt=0;kt<x;kt++)v(Q*x+kt)&&A.add(Q*x+kt,en(ct,l*gt,kt*gt));return!0})).every(Q=>Q),j=a.map((U,z)=>z).filter(U=>Array.from({length:x},(z,Q)=>U*x+Q).some(v));if(!await $(y?j:j.filter(U=>U%2===0)))throw new Error("thumbnails unread");let H=A.gone();if(H===null)return null;let C=U=>{if(U<0||U>=a.length)return!1;for(let z=U*x;z<(U+1)*x;z++)if(H[z])return!0;return!1};if(!y&&!await $(j.filter(U=>U%2===1&&(C(U-1)||C(U+1)))))throw new Error("thumbnails unread");let D=A.pictures();if(D===null)return null;let W=[];D.each.forEach((U,z)=>{let Q=a[0].time+z*T;Q>=0&&Q<=m&&W.push(U===null?[Q,null,null,!1]:[Q,U[0],U[1],U[2]])});let X=Math.max(0,T-4);return{breaks:(A.breaks(a[0].time,T)||[]).map(U=>[U[0],U[1]-X]).filter(U=>U[1]>U[0]),pictures:W,step:T,strong:D.strong}}async function nn(a,l,f){if(Wt.has(l)){let m=Wt.get(l);_e=m.breaks,Nt=m.blacks===null?[]:En(m),xt="known",m.blacks===null&&await sn(m,f);return}xt="searching";try{let m=new DOMParser().parseFromString(await Ee(a),"application/xml").documentElement,p=m?K(m,"Period"):[],v=m?Jt(m.getAttribute("mediaPresentationDuration")):NaN;if(m&&(m.getAttribute("type")==="dynamic"||!(v>0)))throw new Error("not whole yet");if(!m||p.length!==1){f===V&&(xt="not a recording");return}let y=dt(p[0],dt(m,a)),x=null,T=null,A=!1;for(let D of K(p[0],"AdaptationSet")){let W=K(D,"Representation")[0],X=D.getAttribute("mimeType")||W&&W.getAttribute("mimeType")||"",O=D.getAttribute("contentType")||X.split("/")[0];if(O==="text"&&x===null)x=await Yn(Zt(D,y,v),f);else if(O==="image"&&!A){A=!0;let U=K(D,"EssentialProperty").concat(W?K(W,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],z=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");z&&(T=await kn(Zt(D,y,v),Number(z[1]),Number(z[2]),v,f,()=>!0,Lt))}if(f!==V)return}let $=A?null:We;if($!==null){let D=wn(p[0]),W=$.urls.map((X,O)=>({time:O*$.across*$.interval-D,duration:$.across*$.interval,url:X}));if(T=await kn(W,$.across,1,v,f,X=>X>=$.first&&X<=$.last,!0),f!==V)return}let j=T===null?null:T.breaks,H=F.combine(x,j).filter(D=>D[0]>0&&D[1]<v),C={breaks:H,blacks:null,pictures:T&&T.pictures,step:T&&T.step,strong:!!T&&T.strong,period:p[0],base:y,total:v};if(Wt.set(l,C),Wt.size>20&&Wt.delete(Wt.keys().next().value),f!==V)return;_e=H,xt="found "+H.length+" (captions "+(x===null?"none":x.length)+", logo "+(j===null?"none":j.length)+($!==null?" from sheets":"")+")",await sn(C,f)}catch(m){f===V&&(xt="error: "+String(m&&m.message).slice(0,40),setTimeout(()=>{f===V&&/^error/.test(xt)&&(Ot={url:a,name:l,mine:f})},Hn*2**Math.min(Oe++,12)))}}async function sn(a,l){let f=a.breaks.concat(Lt&&a.pictures!==null?F.away(a.pictures,Wn):[]);if(f.length===0){a.blacks=[];return}let m=await Xn(a.period,a.base,a.total,f,l);m!==null&&(a.blacks=m,l===V&&(Nt=En(a),$t+=", breaks "+Nt.length+" (placed "+Nt.filter(p=>p.to!==void 0).length+")"))}function En(a){return F.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,Lt)}async function Xn(a,l,f,m,p){let v=[];E(a).forEach((C,D)=>{for(let W of Zt(C.set,dt(C.rep,dt(C.set,l)),f,C.rep))v.push({time:W.time,duration:W.duration,url:W.url,height:D})});let y=new Map,x=F.SEP_WIDE_GAP_S,T=m.map(C=>[Math.max(0,C[0]-x),Math.min(f,C[1]+x)]),A=()=>{let C=[];return y.forEach(D=>{typeof D!="string"&&C.push(...D)}),C};for(;;){let C=[];v.forEach((W,X)=>{!y.has(X)&&(!yt||W.height===Gt)&&T.some(O=>W.time+W.duration>O[0]&&W.time<O[1])&&C.push(X)});for(let W=0;W<ft&&C.length>0;W++){let X=await zt(C,yt?Bn:Fn,U=>p===V?k(v[U]):"stopped");if(p!==V)return null;let O=await M(C.map(U=>v[U]),X);if(p!==V)return null;if(O){yt=!0,C=C.filter(U=>v[U].height===Gt),W=-1;continue}C.forEach((U,z)=>y.set(U,X[z])),C=C.filter((U,z)=>typeof X[z]=="string")}let D=s(T,A(),0,f);if(D.every((W,X)=>W[0]===T[X][0]&&W[1]===T[X][1]))break;T=D}let $=Array.from(y.entries()).filter(([C])=>!yt||v[C].height===Gt);if($.length===0)return null;let j=$.filter(([,C])=>typeof C=="string").length,H=A();return $t="segments "+$.length+(yt?" whole "+Gt+"p":"")+", blacks "+H.length+(j>0?", failed "+j:""),j*vn>$.length?null:F.separatedBreaks(H)}function s(a,l,f,m){let p=F.SEP_WIDE_GAP_S,v=y=>l.some(x=>x>y-p&&x<y+p);return a.map(y=>[y[0]>f&&v(y[0])?Math.max(f,y[0]-p):y[0],y[1]<m&&v(y[1])?Math.min(m,y[1]+p):y[1]])}function c(a,l,f,m,p){let v=F.SEP_WIDE_GAP_S,y=a.slice();m?y.push([f-_t,f+v]):l===null&&!p&&y.push([f-_t,f+_t]);for(let T of l||[])y.some(A=>T>=A[0]&&T<=A[1])||y.push([T-v,T+v]);y.sort((T,A)=>T[0]-A[0]);let x=[];for(let T of y){let A=x[x.length-1];A&&T[0]<=A[1]?A[1]=Math.max(A[1],T[1]):x.push([T[0],T[1]])}return x.filter(T=>T[1]>=f-2*_t)}async function d(a){try{let l=new DOMParser().parseFromString(await Ee(Tt),"application/xml").documentElement;if(!l||a!==V)return;let f=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(f)){me="no start time";return}let m=K(l,"Period"),p=m.map(x=>Jt(x.getAttribute("start"))),v=null,y=m.map((x,T)=>{let A=isFinite(p[T])?f+p[T]:v!==null?v:f,$=Jt(x.getAttribute("duration")),j=isFinite($)?A+$:T+1<p.length&&isFinite(p[T+1])?f+p[T+1]:null,H=K(x,"EventStream").filter(D=>(D.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),C=[];for(let D of H){let W=Number(D.getAttribute("timescale")||1),X=Number(D.getAttribute("presentationTimeOffset")||0);for(let O of K(D,"Event")){let U=F.opens(new XMLSerializer().serializeToString(O));if(U===null)continue;let z=Number(O.getAttribute("duration")||0)/W;C.push({at:A+(Number(O.getAttribute("presentationTime")||0)-X)/W,duration:z>0?z:null,opens:U})}}return v=j,{start:A,end:j,marks:C,signalled:H.length>0}});ie=F.markedBreaks(y),me="periods "+m.length+", breaks "+ie.length,mt&&(Ne=r(l,f)),Ft&&(xe=u(l,f),Be=g(l,f,xe),De=Date.now()/1e3,ae=ae.filter(x=>{let T=Be.get(x.name);return T&&ot(T,x.sizes),!T}))}catch(l){a===V&&(me="error: "+String(l&&l.message).slice(0,40))}}function r(a,l){let f=[],m=Date.now()/1e3,p=dt(a,Tt);for(let v of K(a,"Period")){let y=l+(Jt(v.getAttribute("start"))||0),x=K(v,"AdaptationSet").filter(C=>C.getAttribute("contentType")==="text"),T=x.filter(C=>K(C,"Role").some(D=>D.getAttribute("value")==="caption"))[0]||x[x.length-1],A=T&&K(T,"Representation")[0],$=A&&(K(T,"SegmentTemplate")[0]||K(A,"SegmentTemplate")[0]);if(!$||!K($,"SegmentTimeline")[0])continue;let j=y-Number($.getAttribute("presentationTimeOffset")||0)/Number($.getAttribute("timescale")||1),H=dt(A,dt(T,dt(v,p)));for(let C of Zt(T,H,m-y,A)){let D=y+C.time;f.push({time:D,duration:C.duration,url:C.url,origin:j,key:Math.round(D*100)})}}return f}async function o(a,l,f){let m=Ne.filter(y=>y.time<l&&y.time+y.duration>a).slice(0,_i),p=m.filter(y=>!Vt.has(y.key)&&(Ht.get(y.key)||0)<ft);if(await zt(p,4,async y=>{if(f===V)try{let x=await Ee(y.url,fi);if(f!==V)return;let T=x===null?null:F.cues(x,y.origin);if(T===null)throw new Error("not a caption segment");Vt.set(y.key,T),Ht.delete(y.key)}catch{f===V&&Ht.set(y.key,(Ht.get(y.key)||0)+1)}}),f!==V)return[];let v=(a-Et)*100;for(let y of Array.from(Vt.keys()))y<v&&Vt.delete(y);for(let y of Array.from(Ht.keys()))y<v&&Ht.delete(y);return m.map(y=>({time:y.time,duration:y.duration,cues:Vt.has(y.key)?Vt.get(y.key):null}))}function u(a,l){let f=[],m=Date.now()/1e3,p=dt(a,Tt);for(let v of K(a,"Period")){let y=l+(Jt(v.getAttribute("start"))||0);E(v).forEach((x,T)=>{let A=K(x.set,"SegmentTemplate")[0]||K(x.rep,"SegmentTemplate")[0];if(!A||!K(A,"SegmentTimeline")[0])return;let $=dt(x.rep,dt(x.set,dt(v,p)));for(let j of Zt(x.set,$,m-y,x.rep)){let H=y+j.time;f.push({time:H,duration:j.duration,url:j.url,height:T,key:T+" "+H})}})}return f}function g(a,l,f){let m=new Map(f.map(y=>[S(y.url),y])),p=Date.now()/1e3,v=dt(a,Tt);for(let y of K(a,"Period")){let x=l+(Jt(y.getAttribute("start"))||0),T=new Set(Array.from(E(y).values()).map(A=>A.rep));for(let A of K(y,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let $ of K(A,"Representation")){let j=Number($.getAttribute("height")||A.getAttribute("height"));if(!F.PLAYED[j]||T.has($))continue;let H=K(A,"SegmentTemplate")[0]||K($,"SegmentTemplate")[0];if(!H||!K(H,"SegmentTimeline")[0])continue;let C=dt($,dt(A,dt(y,v)));for(let D of Zt(A,C,p-x,$))m.set(S(D.url),{time:x+D.time,duration:D.duration,height:j})}}return m}function S(a){let l=tn(a);return l.slice(l.lastIndexOf("/")+1)}function E(a){let l=new Map;for(let f of K(a,"AdaptationSet"))if(!(f.getAttribute("contentType")!=="video"&&!/^video\//.test(f.getAttribute("mimeType")||"")))for(let m of K(f,"Representation")){let p=Number(m.getAttribute("bandwidth")),v=Number(m.getAttribute("height")||f.getAttribute("height"));if(!(p>0)||!F.BLACKS[v])continue;let y=l.get(v);(!y||p<Number(y.rep.getAttribute("bandwidth")))&&l.set(v,{set:f,rep:m})}return l}async function R(a,l){let f=new AbortController,m=setTimeout(()=>f.abort(),He);try{let p={credentials:"omit",signal:f.signal};l!==null&&(p.headers={Range:"bytes=0-"+(l-1)});let v=await fetch(a,p);if(!v.ok)return"http "+v.status;let y=new Uint8Array(await v.arrayBuffer());return l!==null&&y.length>l?y.subarray(0,l):y}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(m)}}async function k(a){let l=await R(a.url,yt?null:Dn);if(typeof l=="string")return l;let f=F.moofEnd(l);if(f===null)return"no header";if(f>l.length&&(l=await R(a.url,f)),typeof l=="string")return l;let m=F.frameSizes(l);return m===null||m.length===0?"no frames":F.separatorEnds(m,a.time,a.duration/m.length,F.BLACKS[a.height])}async function M(a,l){if(yt||a.length===0||!l.every(v=>v==="TypeError"))return!1;let f=a.filter(v=>v.height===Gt).pop(),m=f?await R(f.url,null):"none",p=typeof m=="string"?m:await R(f.url,Dn);return typeof m!="string"&&p==="TypeError"}function N(a){if(a===void 0)return!1;let l=a.times-ft;return l<0||l<gn&&Date.now()/1e3-a.at>=_n*2**l}function B(a,l){try{if(!Ft||!l)return;let f=F.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(f===null||f.length===0)return;let m=S(a),p=Be.get(m);p?ot(p,f):(ae.push({name:m,sizes:f}),ae.length>Ve&&ae.shift())}catch{}}function ot(a,l){for(let p of F.separatorEnds(l,a.time,a.duration/l.length,F.PLAYED[a.height]))oe.push(p);let f=[];for(let p of Qt.concat([[a.time,a.time+a.duration]]).sort((v,y)=>v[0]-y[0])){let v=f[f.length-1];v&&p[0]<=v[1]+.1?v[1]=Math.max(v[1],p[1]):f.push([p[0],p[1]])}Je=a.time,Fe++;let m=Je-2*_t;oe=oe.filter(p=>p>=m),Qt=f.filter(p=>p[1]>=m).map(p=>[Math.max(p[0],m),p[1]])}async function at(a,l,f,m,p){let v=a-_t,x=xe.reduce((O,U)=>Math.max(O,U.time+U.duration),-1/0)+(Date.now()/1e3-De)-fn,T=Math.min(l-jn,x,a+_t),A=f,$=le===null||a<le-pn||a>le+(A-ke)+pn,j=Qt.some(O=>O[0]<=a&&O[1]>=a+zn),H=m.some(O=>O[0]<=a-ne&&O[1]>=a-ne),C=$&&(le===null||!(j&&H));le=a,ke=A,C&&(Ze=A),Bt=c(Bt,j?oe:null,a,C,A-Ze<$e);let D=()=>{let O=[];for(let U of Pt.values())for(let z of U.ends)O.push(z);return O},W=new Set;for(;;){let O=xe.filter(z=>(!yt||z.height===Gt)&&z.time+z.duration>v&&z.time<T&&!W.has(z.key)&&Bt.some(Q=>z.time+z.duration>Q[0]&&z.time<Q[1])&&(!Pt.has(z.key)||N(Xt.get(z.key))));if(O.forEach(z=>W.add(z.key)),O.length>0){let z=await zt(O,yt?Bn:Fn,k);if(p!==V)return;let Q=await M(O,z);if(p!==V)return;if(Q){yt=!0,re+=O.length,we="TypeError",$t="segments "+Pt.size+", whole "+Gt+"p next, failed "+re+" ("+we+")";return}O.forEach((ct,kt)=>{let Te=typeof z[kt]=="string";Te?(Xt.set(ct.key,{times:(Xt.has(ct.key)?Xt.get(ct.key).times:0)+1,at:Date.now()/1e3}),re++,we=z[kt]):Xt.delete(ct.key),Pt.set(ct.key,{time:ct.time,ends:Te?[]:z[kt]})})}let U=s(Bt,D(),v,T);if(U.every((z,Q)=>z[0]===Bt[Q][0]&&z[1]===Bt[Q][1]))break;Bt=U}for(let O of Array.from(Pt.keys()))Pt.get(O).time>=a-2*_t||(Pt.delete(O),Xt.delete(O));let X=D();Se=F.separatedBreaks(X),Qe=X,$t="segments "+Pt.size+(yt?" whole "+Gt+"p":"")+", blacks "+X.length+", breaks "+Se.length+(re>0?", failed "+re+" ("+we+")":"")+(Fe>0?", played "+Fe:"")}async function jt(a,l,f){let m=[];for(let x=a;x<=l;x+=4)(!St.has(x)||wt.has(x)&&wt.get(x)<ft)&&m.push(x);if(m.length===0)return;let p=nt,v=vt,y=await zt(m,4,async x=>{if(f!==V)return null;let T=await de(v+"/"+x,gt,Mt);if(T===null)return null;let A=en(T,gt,0);return[F.score(p,A),p.lower?F.score(p.lower,A):null]});f!==V||p!==nt||m.forEach((x,T)=>{y[T]===null?wt.set(x,(wt.get(x)||0)+1):wt.delete(x),St.set(x,y[T]===null?p.usual:y[T][0]),p.lower&&Rt.set(x,y[T]===null?p.lower.usual:y[T][1])})}async function ze(a,l){let f=vt;return(await zt(a,4,async m=>{if(l!==V)return null;let p=await de(f+"/"+m,gt,Mt);return p===null?null:en(p,gt,0)})).filter(m=>m!==null)}function Tn(a){if(a.length===0)return null;let l=F.track(a.length,gt,Mt);return a.forEach((f,m)=>l.add(m,f)),l.logo()}async function Qn(a,l,f){let m=[];for(let x=a-1200;x<=Math.min(l,a+1200);x+=28)m.push(x);let p=await ze(m,f);if(f!==V)return;if(p.length===0){Pn(a);return}let v=Tn(p);v!==null&&v.channel&&ve.set(vt,F.alone(v));let y=null;if(v===null){let x=ve.get(vt);if(x&&F.seenIn(x,p,.4))y=x;else if(Xe!==vt){let T=await L(a,f);if(f!==V)return;T!==null&&(ve.set(vt,T),F.seenIn(T,p,.4)&&(y=T))}}Le=a,nt=y||v,St=new Map,Rt=new Map,wt=new Map,se=nt===null?"none in "+p.length+" pictures":"strength "+Math.round(nt.strength)+(nt.lower?", lower one "+Math.round(nt.lower.strength):"")+(y!==null?", kept":""),nt===null?Pn(a):be=0}function Pn(a){Le=a-900+Math.min(900,120*2**be),120*2**be<900&&be++}async function L(a,l){let f=null;for(let m=0;m<3;m++){let p=a-1200-m*2*1200,v=[];for(let T=p-2*1200;T<p;T+=28)v.push(T);let y=await ze(v,l);if(l!==V)return null;if(y.length===0){if(m===0)return null;break}let x=Tn(y);if(x!==null&&x.channel){f=F.alone(x);break}}return Xe=vt,f}function tt(a){let l=a;for(;St.has(l-4);)l-=4;let f=[],m=[];for(let v=l;St.has(v);v+=4)f.push(St.get(v)),nt.lower&&m.push(Rt.has(v)?Rt.get(v):nt.lower.usual);let p=f.map(()=>!0);return{first:l,gone:F.gone(f,nt.usual,p),lowerGone:nt.lower?F.gone(m,nt.lower.usual,p):null}}async function Y(a,l,f,m=!0){let p=Math.floor(a/4)*4,v=Math.floor((l-12)/4)*4;if(p>v)return;let y=Math.abs(p-Le),x=ye.some(A=>A[0]<=p&&p<=A[1])&&y<=900+F.LOGO_MAX_S;if(y>900&&!x&&await Qn(p,v,f),nt===null||f!==V)return;await jt(p-64,Math.min(v,p+88),f);for(let A=0;A<4;A++){if(f!==V||!St.has(p))return;let $=tt(p),j=$.gone.length,H=$.first+j*4,C=F.runs(F.solid($.gone),F.BRIDGE).concat($.lowerGone?F.runs(F.solid($.lowerGone),F.BRIDGE):[]),D=C.some(O=>O[1]+F.AROUND>=j&&(j-O[0])*4<=It),W=(p-$.first)/4,X=C.some(O=>O[0]<F.AROUND&&O[1]>=W&&(O[1]+1)*4<=It);if(D&&H<=v)await jt(H,Math.min(v,H+120),f);else if(m&&X&&$.first>p-It)await jt($.first-120,$.first-4,f);else break}if(f!==V||nt===null||!St.has(p))return;let T=tt(p);if(ye=mt?[]:F.logoBreaks(T.gone,T.first,4,T.lowerGone),Lt||mt){let A=T.gone.map(($,j)=>{let H=T.first+j*4;if(wt.has(H))return[H,null,null,!1];let C=nt.lower&&Rt.has(H)?Rt.get(H)/nt.lower.usual:null;return[H,St.get(H)/nt.usual,C,$]});if(mt){let $=nt.channel&&A.length>0?await o(A[0][0],A[A.length-1][0],f):[];if(f!==V)return;ge=$}Ut={channel:nt.channel,each:A}}for(let A of Array.from(St.keys()))A<p-Et&&St.delete(A);for(let A of Array.from(Rt.keys()))A<p-Et&&Rt.delete(A);for(let A of Array.from(wt.keys()))A<p-Et&&wt.delete(A)}function it(a){let l=ie.filter(f=>f[0]<=a+Gn).pop();return l&&a<l[1]+Vn?l[1]:null}function J(){let a=b.liveRange(),l=b.currentTime();if(!a||typeof l!="number"||!isFinite(l)||!isFinite(a.end))return null;let f=b.absoluteTime(l),m=b.absoluteTime(a.end),p=Date.now()/1e3;return typeof f!="number"||typeof m!="number"||!(f>p-86400&&f<p+600)||!(m>=f)?null:{at:f,end:m,wall:p}}async function lt(a){if(Kt!==a){Kt=a;try{let l=J(),f=ce;if(ce=Qt,l===null)return;let m=l.end-l.at>60;if((m||Ft)&&Date.now()-Ke>=mn&&Tt&&(Ke=Date.now(),await d(a)),!m)return;if(Ft&&a===V&&await at(l.at,l.end,l.wall,f,a),vt!==null&&a===V){let p=mt?it(l.at):l.at;p!==null&&await Y(p,l.end,a,!mt)}}catch(l){se="error: "+String(l&&l.message).slice(0,40)}finally{Kt===a&&(Kt=0)}}}function st(){let a=null;try{let l=b.state();if(pe!==null&&(l==="playing"||l==="paused")){let f=b.currentTime();if(Ot!==null&&l==="playing"){let p=Ot;Ot=null,p.mine===V&&nn(p.url,p.name,p.mine)}let m=p=>[p[0],p[1]-32];if(fe){if(!b.joining()){let p=J();if(p!==null){let v=C=>p.at>=C[0]&&p.at<C[1]-1&&C[1]<=p.end-2,y=Lt&&Ut!==null?F.liveSeparated(Se,Qe,Ut.each,4,Ut.channel):Se;Ye=y.filter(C=>C.placed).map(C=>[Math.round(C[0]),Math.round(C[1])]);let x=y.filter(C=>C.placed),T=ye.map(C=>[F.offeredFrom(C,y),F.reachSeparated(m(C),x)[1]]),A=y.filter(v)[0],$=T.filter(C=>C[1]<=p.end-2),j=C=>{let D=mt&&Ut!==null?F.tail(C[1],Ut.each,Ut.channel,ge):null;return D===null?C:F.reachSeparated([C[0],D],ie)},H=ie.map(j).filter(v)[0]||A&&[A[0],A.placed?A[1]:F.askedEnd(A,$)]||T.filter(v)[0];if(H){let C=b.mediaTime(H[1]);typeof C=="number"&&isFinite(C)&&C>f&&(a=C)}}Date.now()-xn>=qn&&(xn=Date.now(),lt(V))}}else{let p=$=>f>=$[0]&&f<$[1]-1,v=Nt.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),y=$=>[$[0],v.filter(j=>j.placed&&j[0]<$[1]&&j[1]>$[0]).reduce((j,H)=>Math.min(j,H[1]),$[1])],x=v.filter(p)[0],T=_e.map($=>y([F.offeredFrom($,v),F.reachSeparated(m($),v.filter(j=>j.placed))[1]])),A=x?[x[0],x.placed?x[1]:F.askedEnd(x,T)]:T.filter(p)[0];A&&(a=A[1])}}}catch{a=null}Dt=a,Ue=b.show(Dt!==null)}function et(){if(Dt===null||!Ue)return!1;let a=Dt;return Dt=null,Ue=b.show(!1),b.seek(a),!0}function rt(){let a={live:fe,offered:Dt!==null,skip_to:Dt};if(fe){a.marked=me,a.logo=vt===null?"no pictures":se,a.found=ye.length,Ft&&(a.separators=$t),Lt&&(a.placed=Ye),mt&&(a.captions="segments "+Ne.length+", read "+ge.filter(l=>l.cues!==null).length+" of "+ge.length);try{let l=J();a.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=xt,a.breaks=_e.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.separators=$t,a.separated=Nt.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.placed=Nt.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return a}return{load:Sn,tick:st,skip:et,report:rt,played:B}}var $i="0.1.22";function Hi(){let b=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(b),e=/wv|WebView/i.test(b)||window.navigator.standalone===!0;return t||e}var Wi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Ri(b){if(!b)return"Inconnu";let t=b.toLowerCase();return Wi[t]||b.toUpperCase()}function Ln(b){let t=b.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let h=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(h)}catch{return null}}var pi=class extends Re{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ii`
      :host {
        display: block;
        height: 100%;
        background: var(--primary-background-color);
        overflow: hidden;
      }

      .container {
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .header h1 {
        margin: 0;
        font-size: 20px;
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .header-actions {
        display: flex;
        gap: 8px;
        align-items: center;
      }

      .cast-select {
        padding: 8px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 4px;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
        font-size: 14px;
        cursor: pointer;
        min-width: 100px;
        max-width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .cast-select:focus {
        outline: none;
        border-color: var(--primary-color);
      }

      /* Tabs */
      .tabs {
        display: flex;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .tabs::-webkit-scrollbar {
        display: none;
      }

      .tab {
        flex: 0 0 auto;
        padding: 12px 16px;
        white-space: nowrap;
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        color: var(--secondary-text-color);
        font-size: 14px;
        cursor: pointer;
        transition: all 0.2s;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }

      .tab:hover {
        color: var(--primary-text-color);
        background: var(--secondary-background-color);
      }

      .tab.active {
        color: var(--primary-color);
        border-bottom-color: var(--primary-color);
      }

      /* Recording item */
      .recording-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: var(--card-background-color);
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .recording-item:hover {
        background: var(--secondary-background-color);
      }

      .recording-thumb {
        width: 100px;
        height: 56px;
        object-fit: cover;
        border-radius: 4px;
        background: #000;
        flex-shrink: 0;
      }

      .recording-info {
        flex: 1;
        min-width: 0;
      }

      .recording-title {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .recording-subtitle {
        font-size: 12px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      button {
        background: var(--primary-color);
        color: var(--text-primary-color);
        border: none;
        padding: 8px 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      button:hover {
        opacity: 0.9;
      }

      button.secondary {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }

      button.danger {
        background: #f44336;
      }

      button.icon-btn {
        padding: 8px;
        background: transparent;
        color: #fff;
      }

      button.icon-btn:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .pubs-btn {
        display: flex;
        align-items: center;
        gap: 2px;
      }

      .pubs-label {
        font-size: 10px;
        opacity: 0.8;
      }

      .content {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
      }

      .loading,
      .error {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 200px;
        color: var(--secondary-text-color);
      }

      .error {
        color: var(--error-color);
        flex-direction: column;
        gap: 16px;
      }

      .channel-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }


      .channel-logo {
        width: 48px;
        height: 48px;
        object-fit: contain;
        border-radius: 4px;
        background: #000;
        flex-shrink: 0;
      }

      .channel-info {
        flex: 1;
        min-width: 0;
      }

      .channel-name {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 4px;
      }

      .program-info {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      .program-now {
        margin-bottom: 2px;
      }

      .program-next {
        opacity: 0.7;
        font-size: 12px;
      }

      .program-time {
        color: var(--primary-color);
        font-weight: 500;
      }

      /* Player view */
      .player-view {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
      }

      .player-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
        flex-shrink: 0;
      }

      .player-header-left {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .player-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        background: #000;
        position: relative;
        min-height: 0;
        overflow: hidden;
      }

      .video-wrapper {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        min-height: 0;
        overflow: hidden;
      }

      video {
        width: 100%;
        height: 100%;
        object-fit: contain;
        background: #000;
      }

      .player-info {
        padding: 12px 16px;
        background: var(--card-background-color);
        flex-shrink: 0;
      }

      .now-playing-title {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 4px;
      }

      .now-playing-program {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      .player-error {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: #fff;
        padding: 16px 24px;
        border-radius: 8px;
        text-align: center;
        max-width: 80%;
      }

      .player-loading {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        z-index: 5;
      }

      .loading-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top-color: var(--primary-color, #03a9f4);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .loading-text {
        color: #fff;
        font-size: 14px;
      }

      .cast-loading-banner {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        background: var(--primary-color);
        color: #fff;
        font-size: 14px;
      }

      .cast-loading-banner .loading-spinner {
        width: 20px;
        height: 20px;
        border-width: 2px;
        flex-shrink: 0;
      }

      .play-overlay {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.6);
        border-radius: 50%;
        width: 80px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.2s;
      }

      .play-overlay:hover {
        background: rgba(0, 0, 0, 0.8);
      }

      .play-overlay svg {
        width: 40px;
        height: 40px;
        fill: #fff;
      }

      /* Custom controls */
      .custom-controls {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        opacity: 1;
        transition: opacity 0.3s;
      }

      .video-wrapper:not(:hover) .custom-controls.autohide {
        opacity: 0;
      }

      .progress-container {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #fff;
        font-size: 12px;
      }

      .progress-bar {
        flex: 1;
        height: 4px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 2px;
        cursor: pointer;
        position: relative;
      }

      .progress-bar:hover {
        height: 6px;
      }

      .progress-filled {
        height: 100%;
        background: var(--primary-color);
        border-radius: 2px;
        position: relative;
      }

      .progress-filled::after {
        content: "";
        position: absolute;
        right: -6px;
        top: 50%;
        transform: translateY(-50%);
        width: 12px;
        height: 12px;
        background: #fff;
        border-radius: 50%;
        opacity: 0;
        transition: opacity 0.2s;
      }

      .progress-bar:hover .progress-filled::after {
        opacity: 1;
      }

      .controls-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .controls-left,
      .controls-right {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .volume-container {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .volume-slider {
        width: 60px;
        height: 4px;
        -webkit-appearance: none;
        appearance: none;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 2px;
        cursor: pointer;
      }

      .volume-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 12px;
        height: 12px;
        background: #fff;
        border-radius: 50%;
        cursor: pointer;
      }

      .track-menu-container {
        position: relative;
      }

      .track-menu {
        position: absolute;
        bottom: 100%;
        right: 0;
        background: rgba(0, 0, 0, 0.9);
        border-radius: 4px;
        padding: 4px 0;
        min-width: 120px;
        margin-bottom: 8px;
      }

      .track-menu-item {
        padding: 8px 16px;
        color: #fff;
        cursor: pointer;
        font-size: 13px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .track-menu-item:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .track-menu-item.selected {
        color: var(--primary-color);
      }

      .track-menu-item.selected::before {
        content: "\\2713";
      }

      .live-badge {
        background: #f44336;
        color: #fff;
        padding: 2px 6px;
        border-radius: 3px;
        font-size: 10px;
        font-weight: bold;
        margin-left: 8px;
      }

      .hidden {
        display: none !important;
      }

      /* Channel row with replay button */
      .channel-row {
        display: flex;
        flex-direction: column;
        background: var(--card-background-color);
        border-radius: 8px;
        overflow: hidden;
      }

      .channel-main {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .channel-main:hover {
        background: var(--secondary-background-color);
      }

      .channel-actions {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-left: auto;
        flex-shrink: 0;
      }

      .replay-btn {
        background: transparent;
        color: var(--primary-color);
        border: 1px solid var(--primary-color);
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .replay-btn:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .replay-btn.expanded {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .replay-list {
        background: var(--secondary-background-color);
        padding: 8px 12px 12px 72px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .replay-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        background: var(--card-background-color);
        border-radius: 6px;
        cursor: pointer;
        font-size: 13px;
        transition: background 0.2s;
      }

      .replay-item:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .replay-thumb {
        width: 60px;
        height: 34px;
        object-fit: cover;
        border-radius: 4px;
        flex-shrink: 0;
      }

      .replay-item-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .replay-item-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .replay-item-desc {
        font-size: 11px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-top: 2px;
      }

      .replay-loading {
        padding: 12px;
        color: var(--secondary-text-color);
        font-size: 13px;
      }

      .replay-empty {
        padding: 12px;
        color: var(--secondary-text-color);
        font-size: 13px;
        font-style: italic;
      }

      /* Search bar */
      .search-bar {
        display: flex;
        gap: 8px;
        padding: 12px 16px;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .search-input {
        flex: 1;
        padding: 10px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 4px;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
        font-size: 14px;
      }

      .search-input:focus {
        outline: none;
        border-color: var(--primary-color);
      }

      .search-input::placeholder {
        color: var(--secondary-text-color);
      }

      .search-btn {
        padding: 10px 16px;
      }

      .search-results-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background: var(--secondary-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .search-results-title {
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .search-result-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: var(--card-background-color);
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .search-result-item:hover {
        background: var(--secondary-background-color);
      }

      .search-result-thumb {
        width: 80px;
        height: 45px;
        object-fit: cover;
        border-radius: 4px;
        background: #000;
        flex-shrink: 0;
      }

      .search-result-info {
        flex: 1;
        min-width: 0;
      }

      .search-result-title {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 2px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .search-result-subtitle {
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      /* Search result row with expand */
      .search-result-row {
        background: var(--card-background-color);
        border-radius: 8px;
        overflow: hidden;
      }

      .search-result-main {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .search-result-main:hover {
        background: var(--secondary-background-color);
      }

      .expand-icon {
        color: var(--secondary-text-color);
        transition: transform 0.2s;
      }

      .expand-icon.expanded {
        transform: rotate(90deg);
      }

      .episodes-list {
        background: var(--secondary-background-color);
        padding: 8px 12px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .episode-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        background: var(--card-background-color);
        border-radius: 6px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .episode-item:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .episode-thumb {
        width: 80px;
        height: 45px;
        object-fit: cover;
        border-radius: 4px;
        flex-shrink: 0;
        background: #000;
      }

      .episode-info {
        flex: 1;
        min-width: 0;
      }

      .episode-title {
        font-size: 13px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .episode-desc {
        font-size: 11px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-top: 2px;
      }

      .episodes-loading,
      .episodes-empty {
        padding: 12px;
        color: var(--secondary-text-color);
        font-size: 13px;
      }

      /* Tonight EPG styles */
      .tonight-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .tonight-channel {
        background: var(--card-background-color);
        border-radius: 8px;
        overflow: hidden;
      }

      .tonight-channel-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: var(--secondary-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .tonight-channel-logo {
        width: 40px;
        height: 40px;
        object-fit: contain;
        border-radius: 4px;
        background: #000;
      }

      .tonight-channel-name {
        font-weight: 500;
        font-size: 16px;
        color: var(--primary-text-color);
      }

      .tonight-programs {
        display: flex;
        flex-direction: column;
      }

      .tonight-program {
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        gap: 10px;
        padding: 10px 12px;
        cursor: pointer;
        border-bottom: 1px solid var(--divider-color);
        transition: background 0.2s;
      }

      .tonight-program-thumb {
        width: 50px;
        height: 70px;
        object-fit: cover;
        border-radius: 4px;
        flex-shrink: 0;
      }

      .tonight-program-info {
        display: flex;
        flex-direction: column;
        min-width: 0;
        flex: 1;
      }

      .tonight-program:last-child {
        border-bottom: none;
      }

      .tonight-program:hover {
        background: var(--secondary-background-color);
      }

      .tonight-program.live {
        background: rgba(var(--rgb-primary-color), 0.1);
        border-left: 3px solid var(--primary-color);
      }

      .tonight-program.past {
        opacity: 0.5;
      }

      .tonight-program-time {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .tonight-program-title {
        font-size: 14px;
        color: var(--primary-text-color);
      }

      .tonight-program-description {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 4px;
        line-height: 1.4;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .live-indicator {
        background: #f44336;
        color: #fff;
        padding: 2px 6px;
        border-radius: 3px;
        font-size: 10px;
        font-weight: bold;
      }

      /* Cast player placeholder */
      .cast-placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      }

      .cast-info {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #fff;
        text-align: center;
        padding: 32px;
        flex: 1;
      }

      .cast-info ha-icon {
        --mdc-icon-size: 64px;
        color: var(--primary-color);
        margin-bottom: 16px;
      }

      .cast-title {
        font-size: 24px;
        font-weight: 500;
        margin-bottom: 8px;
      }

      .cast-target {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.7);
      }

      /* Mini cast bar (shown over channel list while casting) */
      .mini-cast-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 16px;
        background: var(--card-background-color);
        border-top: 2px solid var(--primary-color);
        box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.2);
        flex-shrink: 0;
      }

      .mini-cast-info {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex: 1;
      }

      .mini-cast-title {
        font-size: 14px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .mini-cast-controls {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }

      .mini-live-badge {
        background: #e53935;
        color: white;
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: bold;
      }

      /* Multi-cast bar */
      .multi-cast-bar {
        display: flex;
        gap: 8px;
        padding: 8px 16px;
        background: var(--card-background-color);
        border-top: 1px solid var(--divider-color);
        overflow-x: auto;
        flex-shrink: 0;
      }

      .cast-chip {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        background: var(--secondary-background-color);
        border: 2px solid transparent;
        border-radius: 20px;
        cursor: pointer;
        font-size: 13px;
        color: var(--primary-text-color);
        white-space: nowrap;
        transition: all 0.2s;
        flex-shrink: 0;
      }

      .cast-chip:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .cast-chip.focused {
        border-color: var(--primary-color);
        background: rgba(var(--rgb-primary-color), 0.15);
      }

      .cast-chip .chip-icon {
        display: flex;
        align-items: center;
      }

      .cast-chip .chip-stop {
        display: flex;
        align-items: center;
        padding: 2px;
        border-radius: 50%;
        cursor: pointer;
        color: var(--error-color);
      }

      .cast-chip .chip-stop:hover {
        background: var(--error-color);
        color: #fff;
      }
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Hi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${$i}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(h=>h.media_content_id.startsWith("cast:")).map(h=>({mediaContentId:h.media_content_id,title:h.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let h=Ln(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:h?.desc||null,isFolder:!!h?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let h of e.children){if(!h.media_content_id.startsWith("tonight_program:"))continue;let _=h.media_content_id.split(":");if(_.length<6)continue;let w=_[1],I=decodeURIComponent(_[2]),q=decodeURIComponent(_[3]),Z=parseInt(_[4])*1e3,G=parseInt(_[5])*1e3,ht=_.length>6?decodeURIComponent(_.slice(6).join(":")):"",ut=h.title;ut.startsWith("\u{1F534} ")&&(ut=ut.substring(3));let pt=ut.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);pt&&(ut=pt[1]);let bt={mediaContentId:h.media_content_id,title:ut,thumbnail:h.thumbnail,start:Z,end:G,description:ht};n.has(w)||n.set(w,{id:w,name:I,thumbnail:q,programs:[]}),n.get(w).programs.push(bt)}let i=Array.from(n.values());for(let h of i)h.programs.sort((_,w)=>_.start-w.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let h=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:h},console.log(`[Molotov Panel] Found ${h.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=Ln(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),h=null;if(i)try{let ut=i,pt=i.length%4;pt&&(ut+="=".repeat(4-pt)),h=decodeURIComponent(escape(atob(ut.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let _=n.split(":"),w,I,q;_[0]==="program"?(w=_[1],I=_[2]?parseInt(_[2])*1e3:null,q=_[3]?parseInt(_[3])*1e3:null):_[0]==="live"&&(w=_[1]);let Z=t.title.split(" - "),G=Z[0],ht=Z.slice(1).join(" - ")||"Direct";return{id:w,name:G,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:ht,description:h,start:I,end:q},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let h=i.children.filter(_=>_.media_content_id.startsWith("replay:")).map(_=>this._parseReplayItem(_,t));this._channelPrograms={...this._channelPrograms,[n]:h}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=Ln(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let h=i.children.filter(w=>w.media_content_id.startsWith("search_result:")).map(w=>this._parseSearchResult(w)),_=await this._filterResultsWithEpisodes(h,e,n);if(n!==this._searchToken)return;this._searchResults=_,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async _=>{try{let w=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:_.mediaContentId,media_content_type:"search_result"});if(w&&w.children){let I=this._parseEpisodeChildren(w.children);if(I.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[_.mediaContentId]:I}),_}return null}catch(w){return console.error(`[Molotov Panel] Failed to check episodes for "${_.title}":`,w),null}});return(await Promise.all(i)).filter(_=>_!==null)}_parseSearchResult(t){let e=Ln(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let h=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:h},console.log(`[Molotov Panel] Found ${h.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let h of Object.values(n)){let _=h.findIndex(w=>w.mediaContentId===t.mediaContentId);if(_!==-1){this._episodePlaylist=h,this._episodeIndex=_,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let h=i.url,_=i.drm,w=i.selected_track;if(!this._playing||this._currentStreamUrl!==h){this._currentStreamUrl=h,this._streamData={url:h,drm:_,selectedTrack:w,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let I=this._selectedChannel;I?.currentProgram?.start&&I?.currentProgram?.end?(this._isLive=!0,this._programStart=I.currentProgram.start,this._programEnd=I.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let h=e.attributes.active_casts,_=e.attributes.cast_target;this._activeCasts=h,this._focusedCastHost=_||null;let w=_?h[_]?.skip_to:null;this._castSkipTo=typeof w=="number"?w:null,(!this._castPlaying||this._castTarget!==_)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=_,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",_,"total casts:",Object.keys(h).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Mi(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,h="fr";i?.track_audio&&(h=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:h}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,_=>{let w=_.error?.message||_.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",w),this._playerError=w,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,_=>{this._player===e&&this._adSkip&&_.request&&_.request.mediaType==="video"&&_.response&&this._adSkip.played(_.request.url,_.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let h=n();return h===null?null:h+(i-t.currentTime)},mediaTime:i=>{let h=n();return h===null?null:t.currentTime+(i-h)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((h,_)=>({index:_,lang:h.lang,label:Ri(h.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(h=>h.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((h,_)=>({index:_,lang:h.lang,label:Ri(h.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let h=this._player.getCurrentTrackFor("text");h&&(this._selectedTextIndex=n.findIndex(_=>_.index===h.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let h=t.getCurrentTrackFor("audio")?.lang||"",_="fr";if(e?.track_audio&&(_=e.track_audio),h!==_&&h!=="fra"&&h!=="fre"){let w=n.find(I=>I.lang===_||I.lang==="fra"||I.lang==="fre");!w&&(h==="en"||h==="eng"||h==="qaa")&&(w=n.find(I=>I.lang!=="en"&&I.lang!=="eng"&&I.lang!=="qaa")),w&&(console.log("[Molotov Panel] Switching audio to:",w.lang),t.setCurrentTrack(w))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let _=this._player.duration(),w=i*_;this._player.seek(w)}}else if(this._duration){let h=this.shadowRoot.querySelector("video");h&&(h.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return P`
      ${t?P`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
    `}_renderChannelList(){return P`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?P`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>P`
                    <option value=${t}>
                      ${this.hass.states[t]?.attributes?.friendly_name||t}
                    </option>
                  `)}
              </select>
            `:""}
            <button @click=${this._handleRefresh}>
              <ha-icon icon="mdi:refresh"></ha-icon>
              Actualiser
            </button>
            <select class="cast-select" @change=${this._handleTargetChange} .value=${this._selectedTarget}>
              ${this._isMobile?"":P`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>P`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?P`
          <div class="cast-loading-banner">
            <div class="loading-spinner"></div>
            Lancement sur Chromecast...
          </div>
        `:""}

        <div class="tabs">
          <button class="tab ${this._activeTab==="live"?"active":""}" @click=${()=>this._switchTab("live")}>
            <ha-icon icon="mdi:television-play"></ha-icon>
            Direct
          </button>
          <button class="tab ${this._activeTab==="tonight"?"active":""}" @click=${()=>this._switchTab("tonight")}>
            <ha-icon icon="mdi:weather-night"></ha-icon>
            Ce soir
          </button>
          <button class="tab ${this._activeTab==="recordings"?"active":""}" @click=${()=>this._switchTab("recordings")}>
            <ha-icon icon="mdi:bookmark"></ha-icon>
            Enregistrements
          </button>
          <button class="tab" @click=${this._expandCurrentPlayback}>
            <ha-icon icon="mdi:play-circle"></ha-icon>
            En cours
          </button>
        </div>

        <div class="search-bar">
          <input
            type="text"
            class="search-input"
            placeholder="Rechercher un programme..."
            .value=${this._searchQuery}
            @input=${this._handleSearchInput}
            @keydown=${this._handleSearchKeydown}
          />
          <button class="search-btn" @click=${this._performSearch}>
            <ha-icon icon="mdi:magnify"></ha-icon>
          </button>
        </div>

        ${this._showingSearch?this._renderSearchResults():this._activeTab==="live"?this._renderChannels():this._activeTab==="tonight"?this._renderTonight():this._renderRecordings()}
      ${this._castPlaying?this._renderMiniCastBar():""}
      </div>
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return P`
      <div class="content">
        ${this._loading?P`<div class="loading">Chargement des chaines...</div>`:this._error?P`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:P`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return P`
      <div class="content">
        ${this._loadingRecordings?P`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?P`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:P`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return P`
      <div class="content">
        ${this._loadingTonight?P`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?P`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:P`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return P`
      <div class="tonight-channel">
        <div class="tonight-channel-header">
          <img
            class="tonight-channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${e=>e.target.style.display=""} @error=${e=>e.target.style.display="none"}
          />
          <div class="tonight-channel-name">${t.name}</div>
        </div>
        <div class="tonight-programs">
          ${t.programs.map(e=>this._renderTonightProgram(e,t))}
        </div>
      </div>
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),h=Date.now(),_=t.start<=h&&t.end>h,w=t.end<=h;return P`
      <div
        class="tonight-program ${_?"live":""} ${w?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${I=>this._activateOnKey(I,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?P`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${I=>I.target.style.display=""} @error=${I=>I.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${_?P`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?P`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let h=Date.now();this._isLive=t.start<=h&&t.end>h,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let _=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:_,media_content_type:"video"})}catch(_){console.error("[Molotov Panel] Play tonight program failed:",_),this._playerError=_.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],h=this._loadingRecordingEpisodes[e],_=this._recordingEpisodes[e]!==void 0,w=!t.isFolder||_&&i.length<=1;return P`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${I=>this._toggleRecordingExpand(I,t)}
          @keydown=${I=>this._activateOnKey(I,()=>this._toggleRecordingExpand(I,t))}
        >
          ${w?P`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:P`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?P`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${I=>I.target.style.display=""} @error=${I=>I.target.style.display="none"}
              />`:P`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?P`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?P`
              <div class="episodes-list">
                ${h?P`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(I=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(I,t.title)}
                          @keydown=${q=>this._activateOnKey(q,()=>this._playRecordingEpisode(I,t.title))}
                        >
                          ${I.thumbnail?P`<img class="episode-thumb" src=${I.thumbnail} loading="lazy" @load=${q=>q.target.style.display=""} @error=${q=>q.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${I.title}</div>
                            ${I.description?P`<div class="episode-desc">${I.description}</div>`:""}
                          </div>
                        </div>
                      `):P`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return P`
      <div class="search-results-header">
        <span class="search-results-title">
          ${this._searching?"Recherche en cours...":`${this._searchResults.length} resultat(s) pour "${this._searchQuery}"`}
        </span>
        <button class="secondary" @click=${this._clearSearch}>
          <ha-icon icon="mdi:close"></ha-icon>
          Fermer
        </button>
      </div>
      <div class="content">
        ${this._searching?P`<div class="loading">Recherche...</div>`:this._searchResults.length>0?P`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:P`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],h=this._loadingEpisodes[e];return P`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${_=>this._toggleResultExpand(_,t)}
          @keydown=${_=>this._activateOnKey(_,()=>this._toggleResultExpand(_,t))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?P`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${_=>_.target.style.display=""} @error=${_=>_.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?P`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?P`
              <div class="episodes-list">
                ${h?P`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(_=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(_,t.title)}
                          @keydown=${w=>this._activateOnKey(w,()=>this._playEpisode(_,t.title))}
                        >
                          ${_.thumbnail?P`<img class="episode-thumb" src=${_.thumbnail} loading="lazy" @load=${w=>w.target.style.display=""} @error=${w=>w.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${_.title}</div>
                            ${_.description?P`<div class="episode-desc">${_.description}</div>`:""}
                          </div>
                        </div>
                      `):P`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",h=n&&i?`${n} - ${i}`:"",_=this._expandedChannels[t.id],w=this._channelPrograms[t.id]||[],I=this._loadingPrograms[t.id];return P`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${q=>q.target.style.display=""} @error=${q=>q.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${q=>this._activateOnKey(q,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${h?P`<span class="program-time">(${h})</span>`:""}
              </div>
              ${e?.description?P`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${_?"expanded":""}"
              @click=${q=>this._toggleChannelExpand(q,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${_?P`
              <div class="replay-list">
                ${I?P`<div class="replay-loading">Chargement...</div>`:w.length>0?w.map(q=>P`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(q)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(q))}
                        >
                          ${q.thumbnail?P`<img class="replay-thumb" src=${q.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${q.title}</span>
                            ${q.description?P`<span class="replay-item-desc">${q.description}</span>`:""}
                          </div>
                        </div>
                      `):P`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return P`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?P`
            <span class="mini-live-badge">DIRECT</span>
          `:""}
          <button class="icon-btn" @click=${this._toggleCastPlayPause}>
            <ha-icon icon=${this._paused?"mdi:play":"mdi:pause"}></ha-icon>
          </button>
          <button class="icon-btn" @click=${this._stopCastPlayback}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>
        </div>
      </div>
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return P`
      <div class="player-view">
        <div class="player-header">
          <div class="player-header-left">
            <button class="secondary" @click=${this._goBackFromPlayer}>
              <ha-icon icon="mdi:arrow-left"></ha-icon>
              Retour
            </button>
          </div>
          <div class="header-actions">
            <button class="danger" @click=${this._stopPlayback}>
              <ha-icon icon="mdi:stop"></ha-icon>
              Arreter
            </button>
          </div>
        </div>

        <div class="player-container">
          <div class="video-wrapper">
            <video playsinline></video>

            ${this._playerLoading?P`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?P`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?P`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?P`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:P`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?P`<span>${this._formatClockTime(this._programEnd)}</span>`:P`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?P`<span class="live-badge">LIVE</span>`:""}
              </div>

              <div class="controls-row">
                <div class="controls-left">
                  <button class="icon-btn" @click=${this._localSeekBeginning}>
                    <ha-icon icon="mdi:skip-previous"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._localSkipBack30}>
                    <ha-icon icon="mdi:rewind-30"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._localSkipBack10}>
                    <ha-icon icon="mdi:rewind-10"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._togglePlayPause}>
                    <ha-icon icon=${this._paused?"mdi:play":"mdi:pause"}></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._localSkipForward30}>
                    <ha-icon icon="mdi:fast-forward-30"></ha-icon>
                  </button>
                  ${this._adOffer?P`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
                        <ha-icon icon="mdi:skip-forward"></ha-icon>
                        <span class="pubs-label">Passer la pub</span>
                      </button>`:""}

                  <div class="volume-container">
                    <button class="icon-btn" @click=${this._toggleMute}>
                      <ha-icon
                        icon=${this._muted||this._volume===0?"mdi:volume-off":this._volume<.5?"mdi:volume-medium":"mdi:volume-high"}
                      ></ha-icon>
                    </button>
                    <input
                      type="range"
                      class="volume-slider"
                      min="0"
                      max="1"
                      step="0.05"
                      .value=${this._muted?0:this._volume}
                      @input=${this._handleVolumeChange}
                    />
                  </div>
                </div>

                <div class="controls-right">
                  ${this._audioTracks.length>1?P`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?P`
                                <div class="track-menu">
                                  ${this._audioTracks.map(i=>P`
                                      <div
                                        class="track-menu-item ${this._selectedAudioIndex===i.index?"selected":""}"
                                        @click=${()=>this._selectAudioTrack(i.index)}
                                      >
                                        ${i.label}
                                      </div>
                                    `)}
                                </div>
                              `:""}
                        </div>
                      `:""}

                  ${this._textTracks.length>0?P`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?P`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(i=>P`
                                      <div
                                        class="track-menu-item ${this._selectedTextIndex===i.index?"selected":""}"
                                        @click=${()=>this._selectTextTrack(i.index)}
                                      >
                                        ${i.label}
                                      </div>
                                    `)}
                                </div>
                              `:""}
                        </div>
                      `:""}

                  <button class="icon-btn" @click=${this._toggleFullscreen}>
                    <ha-icon icon=${this._isFullscreen?"mdi:fullscreen-exit":"mdi:fullscreen"}></ha-icon>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="player-info">
          <div class="now-playing-title">
            ${this._selectedChannel?.name||"En direct"}
          </div>
          <div class="now-playing-program">
            ${this._streamData?.title||this._selectedChannel?.currentProgram?.title||""}
          </div>
        </div>
      </div>
    `}_renderCastPlayer(){let t=this._getProgressPercent();return P`
      <div class="player-view">
        <div class="player-header">
          <div class="player-header-left">
            <button class="secondary" @click=${this._goBackFromCast}>
              <ha-icon icon="mdi:arrow-left"></ha-icon>
              Retour
            </button>
          </div>
          <div class="header-actions">
            <ha-icon icon="mdi:cast-connected" style="color: var(--primary-color); margin-right: 8px;"></ha-icon>
            <button class="danger" @click=${this._stopCastPlayback}>
              <ha-icon icon="mdi:stop"></ha-icon>
              Arreter
            </button>
          </div>
        </div>

        <div class="player-container">
          <div class="video-wrapper cast-placeholder">
            <div class="cast-info">
              <ha-icon icon="mdi:cast-connected" style="font-size: 64px; margin-bottom: 16px;"></ha-icon>
              <div class="cast-title">${this._castTitle||"En cours de lecture"}</div>
              <div class="cast-target">Sur Chromecast</div>
            </div>

            <!-- Cast controls -->
            <div class="custom-controls">
              <div class="progress-container">
                ${this._isLive&&this._programStart?P`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:P`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?P`<span>${this._formatClockTime(this._programEnd)}</span>`:P`<span>${this._formatTime(this._duration)}</span>`}
              </div>

              <div class="controls-row">
                <div class="controls-left">
                  <button class="icon-btn" @click=${this._castSeekBeginning}>
                    <ha-icon icon="mdi:skip-previous"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._castSkipBack30}>
                    <ha-icon icon="mdi:rewind-30"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._castSkipBack10}>
                    <ha-icon icon="mdi:rewind-10"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._toggleCastPlayPause}>
                    <ha-icon icon=${this._paused?"mdi:play":"mdi:pause"}></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._castSkipForward}>
                    <ha-icon icon="mdi:fast-forward-30"></ha-icon>
                  </button>
                  ${this._castSkipTo!==null?P`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
                        <ha-icon icon="mdi:skip-forward"></ha-icon>
                        <span class="pubs-label">Passer la pub</span>
                      </button>`:""}

                  <div class="volume-container">
                    <button class="icon-btn" @click=${this._toggleCastMute}>
                      <ha-icon
                        icon=${this._muted||this._volume===0?"mdi:volume-off":this._volume<.5?"mdi:volume-medium":"mdi:volume-high"}
                      ></ha-icon>
                    </button>
                    <input
                      type="range"
                      class="volume-slider"
                      min="0"
                      max="1"
                      step="0.05"
                      .value=${this._muted?0:this._volume}
                      @input=${this._handleCastVolumeChange}
                    />
                  </div>
                </div>

                <div class="controls-right">
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="player-info">
          <div class="now-playing-title">
            <ha-icon icon="mdi:cast" style="margin-right: 8px;"></ha-icon>
            Chromecast
          </div>
          <div class="now-playing-program">
            ${this._castTitle||""}
          </div>
        </div>

        ${this._renderMultiCastBar()}
      </div>
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":P`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,h=n.title||e,_=n.state==="playing";return P`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${w=>this._activateOnKey(w,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${_?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${h}</span>
              <span class="chip-stop" @click=${w=>this._stopSpecificCast(w,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(h){console.error("[Molotov Panel] Focus cast failed:",h)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let h=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:h}),await new Promise(_=>setTimeout(_,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(_){console.error("[Molotov Panel] Stop specific cast failed:",_)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),_=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:_}),this._setCastPosition(_)}catch(w){console.error("[Molotov Panel] Seek failed:",w)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",pi);console.log(`[Molotov Panel] Registered - v${$i}`);
/*! Bundled license information:

lit-html/lib/dom.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/template.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/modify-template.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/directive.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/part.js:
  (**
   * @license
   * Copyright (c) 2018 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/template-instance.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/template-result.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/parts.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/template-factory.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/render.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/default-template-processor.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-html/lib/shady-render.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-element/lib/updating-element.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-element/lib/decorators.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)

lit-element/lib/css-tag.js:
  (**
  @license
  Copyright (c) 2019 The Polymer Project Authors. All rights reserved.
  This code may only be used under the BSD style license found at
  http://polymer.github.io/LICENSE.txt The complete set of authors may be found at
  http://polymer.github.io/AUTHORS.txt The complete set of contributors may be
  found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by Google as
  part of the polymer project is also subject to an additional IP rights grant
  found at http://polymer.github.io/PATENTS.txt
  *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
   * This code may only be used under the BSD style license found at
   * http://polymer.github.io/LICENSE.txt
   * The complete set of authors may be found at
   * http://polymer.github.io/AUTHORS.txt
   * The complete set of contributors may be found at
   * http://polymer.github.io/CONTRIBUTORS.txt
   * Code distributed by Google as part of the polymer project is also
   * subject to an additional IP rights grant found at
   * http://polymer.github.io/PATENTS.txt
   *)
*/
