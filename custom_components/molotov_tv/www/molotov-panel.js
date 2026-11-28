var ei=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var Qt=(h,t,e=null)=>{for(;t!==e;){let i=t.nextSibling;h.removeChild(t),t=i}};var yt=`{{lit-${String(Math.random()).slice(2)}}}`,ii=`<!--${yt}-->`,Ei=new RegExp(`${yt}|${ii}`),de="$lit$",Jt=class{constructor(t,e){this.parts=[],this.element=e;let i=[],n=[],s=document.createTreeWalker(e.content,133,null,!1),a=0,m=-1,k=0,{strings:L,values:{length:Q}}=t;for(;k<Q;){let B=s.nextNode();if(B===null){s.currentNode=n.pop();continue}if(m++,B.nodeType===1){if(B.hasAttributes()){let ot=B.attributes,{length:st}=ot,at=0;for(let ct=0;ct<st;ct++)Pi(ot[ct].name,de)&&at++;for(;at-- >0;){let ct=L[k],$t=$e.exec(ct)[2],gt=$t.toLowerCase()+de,mt=B.getAttribute(gt);B.removeAttribute(gt);let dt=mt.split(Ei);this.parts.push({type:"attribute",index:m,name:$t,strings:dt}),k+=dt.length-1}}B.tagName==="TEMPLATE"&&(n.push(B),s.currentNode=B.content)}else if(B.nodeType===3){let ot=B.data;if(ot.indexOf(yt)>=0){let st=B.parentNode,at=ot.split(Ei),ct=at.length-1;for(let $t=0;$t<ct;$t++){let gt,mt=at[$t];if(mt==="")gt=kt();else{let dt=$e.exec(mt);dt!==null&&Pi(dt[2],de)&&(mt=mt.slice(0,dt.index)+dt[1]+dt[2].slice(0,-de.length)+dt[3]),gt=document.createTextNode(mt)}st.insertBefore(gt,B),this.parts.push({type:"node",index:++m})}at[ct]===""?(st.insertBefore(kt(),B),i.push(B)):B.data=at[ct],k+=ct}}else if(B.nodeType===8)if(B.data===yt){let ot=B.parentNode;(B.previousSibling===null||m===a)&&(m++,ot.insertBefore(kt(),B)),a=m,this.parts.push({type:"node",index:m}),B.nextSibling===null?B.data="":(i.push(B),m--),k++}else{let ot=-1;for(;(ot=B.data.indexOf(yt,ot+1))!==-1;)this.parts.push({type:"node",index:-1}),k++}}for(let B of i)B.parentNode.removeChild(B)}},Pi=(h,t)=>{let e=h.length-t.length;return e>=0&&h.slice(e)===t},be=h=>h.index!==-1,kt=()=>document.createComment(""),$e=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ni=133;function si(h,t){let{element:{content:e},parts:i}=h,n=document.createTreeWalker(e,ni,null,!1),s=ve(i),a=i[s],m=-1,k=0,L=[],Q=null;for(;n.nextNode();){m++;let B=n.currentNode;for(B.previousSibling===Q&&(Q=null),t.has(B)&&(L.push(B),Q===null&&(Q=B)),Q!==null&&k++;a!==void 0&&a.index===m;)a.index=Q!==null?-1:a.index-k,s=ve(i,s),a=i[s]}L.forEach(B=>B.parentNode.removeChild(B))}var rn=h=>{let t=h.nodeType===11?0:1,e=document.createTreeWalker(h,ni,null,!1);for(;e.nextNode();)t++;return t},ve=(h,t=-1)=>{for(let e=t+1;e<h.length;e++){let i=h[e];if(be(i))return e}return-1};function Ti(h,t,e=null){let{element:{content:i},parts:n}=h;if(e==null){i.appendChild(t);return}let s=document.createTreeWalker(i,ni,null,!1),a=ve(n),m=0,k=-1;for(;s.nextNode();)for(k++,s.currentNode===e&&(m=rn(t),e.parentNode.insertBefore(t,e));a!==-1&&n[a].index===k;){if(m>0){for(;a!==-1;)n[a].index+=m,a=ve(n,a);return}a=ve(n,a)}}var on=new WeakMap;var Zt=h=>typeof h=="function"&&on.has(h);var _t={},Ne={};var zt=class{constructor(t,e,i){this.__parts=[],this.template=t,this.processor=e,this.options=i}update(t){let e=0;for(let i of this.__parts)i!==void 0&&i.setValue(t[e]),e++;for(let i of this.__parts)i!==void 0&&i.commit()}_clone(){let t=ei?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],i=this.template.parts,n=document.createTreeWalker(t,133,null,!1),s=0,a=0,m,k=n.nextNode();for(;s<i.length;){if(m=i[s],!be(m)){this.__parts.push(void 0),s++;continue}for(;a<m.index;)a++,k.nodeName==="TEMPLATE"&&(e.push(k),n.currentNode=k.content),(k=n.nextNode())===null&&(n.currentNode=e.pop(),k=n.nextNode());if(m.type==="node"){let L=this.processor.handleTextExpression(this.options);L.insertAfterNode(k.previousSibling),this.__parts.push(L)}else this.__parts.push(...this.processor.handleAttributeExpressions(k,m.name,m.strings,this.options));s++}return ei&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Ai=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:h=>h}),ln=` ${yt} `,Rt=class{constructor(t,e,i,n){this.strings=t,this.values=e,this.type=i,this.processor=n}getHTML(){let t=this.strings.length-1,e="",i=!1;for(let n=0;n<t;n++){let s=this.strings[n],a=s.lastIndexOf("<!--");i=(a>-1||i)&&s.indexOf("-->",a+1)===-1;let m=$e.exec(s);m===null?e+=s+(i?ln:ii):e+=s.substr(0,m.index)+m[1]+m[2]+de+m[3]+yt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Ai!==void 0&&(e=Ai.createHTML(e)),t.innerHTML=e,t}};var Ue=h=>h===null||!(typeof h=="object"||typeof h=="function"),Le=h=>Array.isArray(h)||!!(h&&h[Symbol.iterator]),he=class{constructor(t,e,i){this.dirty=!0,this.element=t,this.name=e,this.strings=i,this.parts=[];for(let n=0;n<i.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new xe(this)}_getValue(){let t=this.strings,e=t.length-1,i=this.parts;if(e===1&&t[0]===""&&t[1]===""){let s=i[0].value;if(typeof s=="symbol")return String(s);if(typeof s=="string"||!Le(s))return s}let n="";for(let s=0;s<e;s++){n+=t[s];let a=i[s];if(a!==void 0){let m=a.value;if(Ue(m)||!Le(m))n+=typeof m=="string"?m:String(m);else for(let k of m)n+=typeof k=="string"?k:String(k)}}return n+=t[e],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},xe=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==_t&&(!Ue(t)||t!==this.value)&&(this.value=t,Zt(t)||(this.committer.dirty=!0))}commit(){for(;Zt(this.value);){let t=this.value;this.value=_t,t(this)}this.value!==_t&&this.committer.commit()}},te=class h{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(kt()),this.endNode=t.appendChild(kt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=kt()),t.__insert(this.endNode=kt())}insertAfterPart(t){t.__insert(this.startNode=kt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Zt(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}let t=this.__pendingValue;t!==_t&&(Ue(t)?t!==this.value&&this.__commitText(t):t instanceof Rt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Le(t)?this.__commitIterable(t):t===Ne?(this.value=Ne,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let i=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=i:this.__commitNode(document.createTextNode(i)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof zt&&this.value.template===e)this.value.update(t.values);else{let i=new zt(e,t.processor,this.options),n=i._clone();i.update(t.values),this.__commitNode(n),this.value=i}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,i=0,n;for(let s of t)n=e[i],n===void 0&&(n=new h(this.options),e.push(n),i===0?n.appendIntoPart(this):n.insertAfterPart(e[i-1])),n.setValue(s),n.commit(),i++;i<e.length&&(e.length=i,this.clear(n&&n.endNode))}clear(t=this.startNode){Qt(this.startNode.parentNode,t.nextSibling,this.endNode)}},we=class{constructor(t,e,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=i}setValue(t){this.__pendingValue=t}commit(){for(;Zt(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}if(this.__pendingValue===_t)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=_t}},Se=class extends he{constructor(t,e,i){super(t,e,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new Oe(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Oe=class extends xe{},Ci=!1;(()=>{try{let h={get capture(){return Ci=!0,!1}};window.addEventListener("test",h,h),window.removeEventListener("test",h,h)}catch{}})();var ke=class{constructor(t,e,i){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=i,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(t){this.__pendingValue=t}commit(){for(;Zt(this.__pendingValue);){let s=this.__pendingValue;this.__pendingValue=_t,s(this)}if(this.__pendingValue===_t)return;let t=this.__pendingValue,e=this.value,i=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),n=t!=null&&(e==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=cn(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=_t}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},cn=h=>h&&(Ci?{capture:h.capture,passive:h.passive,once:h.once}:h.capture);function ri(h){let t=ee.get(h.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},ee.set(h.type,t));let e=t.stringsArray.get(h.strings);if(e!==void 0)return e;let i=h.strings.join(yt);return e=t.keyString.get(i),e===void 0&&(e=new Jt(h,h.getTemplateElement()),t.keyString.set(i,e)),t.stringsArray.set(h.strings,e),e}var ee=new Map;var jt=new WeakMap,oi=(h,t,e)=>{let i=jt.get(t);i===void 0&&(Qt(t,t.firstChild),jt.set(t,i=new te(Object.assign({templateFactory:ri},e))),i.appendInto(t)),i.setValue(h),i.commit()};var De=class{handleAttributeExpressions(t,e,i,n){let s=e[0];return s==="."?new Se(t,e.slice(1),i).parts:s==="@"?[new ke(t,e.slice(1),n.eventContext)]:s==="?"?[new we(t,e.slice(1),i)]:new he(t,e,i).parts}handleTextExpression(t){return new te(t)}},ai=new De;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var S=(h,...t)=>new Rt(h,t,"html",ai);var Mi=(h,t)=>`${h}--${t}`,Fe=!0;typeof window.ShadyCSS>"u"?Fe=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Fe=!1);var hn=h=>t=>{let e=Mi(t.type,h),i=ee.get(e);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},ee.set(e,i));let n=i.stringsArray.get(t.strings);if(n!==void 0)return n;let s=t.strings.join(yt);if(n=i.keyString.get(s),n===void 0){let a=t.getTemplateElement();Fe&&window.ShadyCSS.prepareTemplateDom(a,h),n=new Jt(t,a),i.keyString.set(s,n)}return i.stringsArray.set(t.strings,n),n},un=["html","svg"],pn=h=>{un.forEach(t=>{let e=ee.get(Mi(t,h));e!==void 0&&e.keyString.forEach(i=>{let{element:{content:n}}=i,s=new Set;Array.from(n.querySelectorAll("style")).forEach(a=>{s.add(a)}),si(i,s)})})},Ri=new Set,fn=(h,t,e)=>{Ri.add(h);let i=e?e.element:document.createElement("template"),n=t.querySelectorAll("style"),{length:s}=n;if(s===0){window.ShadyCSS.prepareTemplateStyles(i,h);return}let a=document.createElement("style");for(let L=0;L<s;L++){let Q=n[L];Q.parentNode.removeChild(Q),a.textContent+=Q.textContent}pn(h);let m=i.content;e?Ti(e,a,m.firstChild):m.insertBefore(a,m.firstChild),window.ShadyCSS.prepareTemplateStyles(i,h);let k=m.querySelector("style");if(window.ShadyCSS.nativeShadow&&k!==null)t.insertBefore(k.cloneNode(!0),t.firstChild);else if(e){m.insertBefore(a,m.firstChild);let L=new Set;L.add(a),si(e,L)}},$i=(h,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let i=e.scopeName,n=jt.has(t),s=Fe&&t.nodeType===11&&!!t.host,a=s&&!Ri.has(i),m=a?document.createDocumentFragment():t;if(oi(h,m,Object.assign({templateFactory:hn(i)},e)),a){let k=jt.get(m);jt.delete(m);let L=k.value instanceof zt?k.value.template:void 0;fn(i,m,L),Qt(t,t.firstChild),t.appendChild(m),jt.set(t,k)}!n&&s&&window.ShadyCSS.styleElement(t.host)};var Ni;window.JSCompiler_renameProperty=(h,t)=>h;var pi={toAttribute(h,t){switch(t){case Boolean:return h?"":null;case Object:case Array:return h==null?h:JSON.stringify(h)}return h},fromAttribute(h,t){switch(t){case Boolean:return h!==null;case Number:return h===null?null:Number(h);case Object:case Array:return JSON.parse(h)}return h}},Li=(h,t)=>t!==h&&(t===t||h===h),li={attribute:!0,type:String,converter:pi,reflect:!1,hasChanged:Li},ci=1,di=4,hi=8,ui=16,fi="finalized",ue=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,i)=>{let n=this._attributeNameForProperty(i,e);n!==void 0&&(this._attributeToPropertyMap.set(n,i),t.push(n))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,i)=>this._classProperties.set(i,e))}}static createProperty(t,e=li){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let i=typeof t=="symbol"?Symbol():`__${t}`,n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Object.defineProperty(this.prototype,t,n)}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){let s=this[t];this[e]=n,this.requestUpdateInternal(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||li}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(fi)||t.finalize(),this[fi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,i=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let n of i)this.createProperty(n,e[n])}}static _attributeNameForProperty(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,i=Li){return i(t,e)}static _propertyValueFromAttribute(t,e){let i=e.type,n=e.converter||pi,s=typeof n=="function"?n:n.fromAttribute;return s?s(t,i):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let i=e.type,n=e.converter;return(n&&n.toAttribute||pi.toAttribute)(t,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let i=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,i){e!==i&&this._attributeToProperty(t,i)}_propertyToAttribute(t,e,i=li){let n=this.constructor,s=n._attributeNameForProperty(t,i);if(s!==void 0){let a=n._propertyValueToAttribute(e,i);if(a===void 0)return;this._updateState=this._updateState|hi,a==null?this.removeAttribute(s):this.setAttribute(s,a),this._updateState=this._updateState&~hi}}_attributeToProperty(t,e){if(this._updateState&hi)return;let i=this.constructor,n=i._attributeToPropertyMap.get(t);if(n!==void 0){let s=i.getPropertyOptions(n);this._updateState=this._updateState|ui,this[n]=i._propertyValueFromAttribute(e,s),this._updateState=this._updateState&~ui}}requestUpdateInternal(t,e,i){let n=!0;if(t!==void 0){let s=this.constructor;i=i||s.getPropertyOptions(t),s._valueHasChanged(this[t],e,i.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),i.reflect===!0&&!(this._updateState&ui)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,i))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|di;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&di}get hasUpdated(){return this._updateState&ci}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(i){throw t=!1,this._markUpdated(),i}t&&(this._updateState&ci||(this._updateState=this._updateState|ci,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~di}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,i)=>this._propertyToAttribute(i,this[i],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ni=fi;ue[Ni]=!0;var Oi=Element.prototype,fs=Oi.msMatchesSelector||Oi.webkitMatchesSelector;var Be=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,_i=Symbol(),Ee=class{constructor(t,e){if(e!==_i)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Be?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ui=h=>new Ee(String(h),_i),_n=h=>{if(h instanceof Ee)return h.cssText;if(typeof h=="number")return h;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${h}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Di=(h,...t)=>{let e=t.reduce((i,n,s)=>i+_n(n)+h[s+1],h[0]);return new Ee(e,_i)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Fi={},ie=class extends ue{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(s,a)=>s.reduceRight((m,k)=>Array.isArray(k)?e(k,m):(m.add(k),m),a),i=e(t,new Set),n=[];i.forEach(s=>n.unshift(s)),this._styles=n}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Be){let i=Array.prototype.slice.call(e.cssRules).reduce((n,s)=>n+s.cssText,"");return Ui(i)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Be?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Fi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{let n=document.createElement("style");n.textContent=i.cssText,this.renderRoot.appendChild(n)}))}render(){return Fi}};ie.finalized=!0;ie.render=$i;ie.shadowRootOptions={mode:"open"};var U=(()=>{function Lt(c,y){let _=[],r=0;for(;r<c.length;){if(!c[r]){r++;continue}let u=r,g=r+1;for(;g<c.length&&g-u<=y+1;)c[g]&&(u=g),g++;_.push([r,u]),r=u+1}return _}function He(c,y,_){let r=0;for(let w of c)w&&r++;if(!(_>0)||r*2<c.length)return null;let u=Lt(c,3).filter(w=>(w[1]-w[0]+1)*_>=60),g=[];for(let w=0;w+1<u.length;w++){let T=u[w],I=u[w+1],O=y+(T[1]+1)*_,M=y+I[0]*_,A=0;for(let z=T[1]+1;z<I[0];z++)c[z]&&A++;M-O>=150&&M-O<=800&&A*2<I[0]-T[1]-1&&g.push([O,M])}return g}function ne(c,y,_){let r=new Array(c.length).fill(!1);for(let u=0;u<c.length;u++){if(!_[u])continue;let g=[];for(let w=Math.max(0,u-2);w<=Math.min(c.length-1,u+2);w++)_[w]&&g.push(c[w]);g.sort((w,T)=>w-T),r[u]=g[g.length>>1]<.5*y}return r}function se(c){let y=new Array(c.length).fill(!1);for(let _ of Lt(c,0))if(_[1]-_[0]+1>=5)for(let r=_[0];r<=_[1];r++)y[r]=!0;return y}function pe(c,y,_,r,u){let g=se(c),w=(A,z)=>{if(A<0||z>g.length)return!1;let H=0;for(let lt=A;lt<z;lt++)g[lt]||H++;return H>=8},T=A=>{let z=(A[1]+1-A[0])*y;return w(A[0]-15,A[0])&&w(A[1]+1,A[1]+1+15)&&z>=150&&z<=1200},I=Lt(g,7);if(!_||!r)return I.filter(T);let O=u?I.filter(A=>A[1]-A[0]+1>=10):I,M=[];for(let A of We(O,_,r,y)){let z=O.filter(H=>H[0]>=A[0]&&H[1]<=A[1]);if(T(A)&&(!u||z.length===1||z.some(T)))M.push(A);else for(let H of z)T(H)&&M.push([H[0],H[1]])}return M}function We(c,y,_,r){let u=[];for(let g of c){let w=u[u.length-1];w&&(g[1]+1-w[0])*r<=1200&&Ke(w[1]+1,g[0],y,_)?w[1]=g[1]:u.push([g[0],g[1]])}return u}function Ke(c,y,_,r){let u=0;for(let g=c;g<y;g++)(_[g]||r[g])&&u++;return y-c<=29&&u>=y-c-7&&fe(_,c,y)<=10&&fe(r,c,y)<=12}function fe(c,y,_){let r=0,u=0;for(let g=y;g<_;g++)r=c[g]?r+1:0,u=Math.max(u,r);return u}function Pe(c,y,_,r){let u=c,g=r?c.map((M,A)=>!M&&r[A]):null,w=r?c.map((M,A)=>M&&!r[A]):null,T=pe(u,_,w,g,!0);if(r){u=new Array(c.length).fill(!1);let M=new Array(c.length).fill(!1);for(let A of T)for(let z=A[0];z<=A[1];z++)u[z]=c[z]&&r[z],M[z]=c[z]&&!r[z];T=pe(u,_,M,g)}let I=se(u),O=r?xt(c,r,T,y,_):[];return T.map(M=>{let A=Lt(I.slice(M[0],M[1]+1),0),z=Te(r?re(A,M[0],c,r):A);return[y+(M[0]+z[0])*_,y+(M[0]+z[1]+1)*_]}).concat(O)}function Te(c){let y=0,_=c.length-1;for(;_>y&&c[_][1]-c[_][0]+1<10;)_--;for(;y<_&&c[y][1]-c[y][0]+1<10;)y++;return[c[y][0],c[_][1]]}function re(c,y,_,r){let u=[];for(let g of c){let w=u[u.length-1];w&&!ht(y+w[1]+1,y+g[0],_,r)?w[1]=g[1]:u.push([g[0],g[1]])}return u}function ht(c,y,_,r){let u=0;for(let g=c;g<y;g++)if(!_[g]&&!r[g]||(u=r[g]?0:u+1,u>=5))return!0;return!1}function xt(c,y,_,r,u){let g=se(c),w=(I,O)=>{if(I<0||O>g.length)return!1;let M=0;for(let A=I;A<O;A++)g[A]||M++;return M>=12},T=[];for(let I of pe(y,u)){if(_.some(H=>H[0]<=I[1]&&I[0]<=H[1]))continue;let O=0;for(let H=I[0];H<=I[1];H++)c[H]&&O++;if(O<.5*(I[1]-I[0]+1))continue;let M=-1,A=-1;for(let H=I[0];H<=I[1];H++)g[H]&&(M<0&&(M=H),A=H+1);if(M<0||(A-M)*u<150||!w(M-15,M)||!w(A,A+15))continue;let z=Te(re(Lt(g.slice(I[0],I[1]+1),0),I[0],c,y));T.push([r+(I[0]+z[0])*u,r+(I[0]+z[1]+1)*u])}return T}function q(c,y){if(c===null)return y||[];if(y===null)return c;let _=[];for(let r of c)for(let u of y){let g=Math.max(r[0],u[0]),w=Math.min(r[1],u[1]);w-g<60||_.push([Math.abs(r[0]-u[0])<=90?u[0]:g,Math.abs(r[1]-u[1])<=90?u[1]:w])}return _}function qt(c,y,_){let r=Math.floor(y*.22),u=Math.floor(_*.22),g=r-1,w=u-1,T=g*w,I=[[0,0],[y-r,0],[0,_-u],[y-r,_-u]],O=I.map(()=>new Uint8Array(T>0?c*T:0)),M=new Array(c).fill(!1),A=-1;function z(R,J){if(!(T<=0||R<0||R>=c||J.length<y*_)){for(let K=0;K<I.length;K++){let tt=I[K][0],$=I[K][1],Y=O[K],X=R*T;for(let Z=0;Z<w;Z++){let et=($+Z)*y+tt;for(let It=0;It<g;It++){let Mt=J[et];Y[X++]=Math.min(255,Math.abs(J[et+1]-Mt)+Math.abs(J[et+y]-Mt)),et++}}}M[R]=!0}}function H(R,J,K){let tt=O[R],$=new Uint8Array(T);for(let et=0;et<T;et++){K.fill(0);for(let Xe of J)K[tt[Xe*T+et]]++;let It=0,Mt=0;for(;It+K[Mt]<=J.length>>1;)It+=K[Mt++];$[et]=Mt}let Y=Math.max(1,Array.from($).sort((et,It)=>et-It)[Math.floor(T*.92)]),X=[],Z=0;for(let et=0;et<T;et++)$[et]>=Y&&(X.push(et),Z+=$[et]);return X.length===0?null:{corner:R,median:$,mask:X,strength:Z/X.length,whole:Z}}function lt(R,J,K,tt){let $=null;for(let Y=R;Y<J;Y++){let X=H(Y,K,tt);X!==null&&($===null||X.strength>$.strength)&&($=X)}return $}function Ft(R,J){let K=O[R.corner],tt=new Float64Array(c),$=[];for(let Y of J){let X=Y*T,Z=0;for(let et of R.mask)Z+=Math.min(K[X+et],R.median[et]);tt[Y]=Z/R.whole,$.push(tt[Y])}return $.sort((Y,X)=>Y-X),R.score=tt,R.usual=$[$.length>>1],R}function Yt(){let R=[];for(let Z=0;Z<c;Z++)M[Z]&&R.push(Z);if(T<=0||R.length<30)return null;let J=new Int32Array(256),K=Z=>Z!==null&&Z.strength>=25?Z:null,tt=Z=>Z!==null&&Z.strength>=30?Z:null,$=lt(2,O.length,R,J),Y=A<0?K(lt(0,2,R,J)):A<2?H(A,R,J):null,X=Y!==null?Y:A<0?K($):H(A,R,J);return X===null?null:(A=X.corner,Ft(X,R),X.lower=Y!==null&&tt($)!==null?Ft($,R):null,X)}function me(R){let J=I[R.corner][0],K=I[R.corner][1];return{width:y,points:R.mask.map(tt=>(K+Math.floor(tt/g))*y+J+tt%g),pattern:R.mask.map(tt=>R.median[tt]),whole:R.whole,usual:R.usual,strength:R.strength,lower:R.lower?me(R.lower):null,channel:R.corner<2}}function Ye(){let R=Yt();return R===null?null:me(R)}function Bt(){let R=Yt();return R===null?null:ne(R.score,R.usual,M)}return{add:z,logo:Ye,gone:Bt,breaks:(R,J)=>{let K=Yt();if(K===null)return null;let tt=K.lower?ne(K.lower.score,K.lower.usual,M):null;return Pe(ne(K.score,K.usual,M),R,J,tt)}}}function Gt(c){return c.lower?Object.assign({},c,{lower:null}):c}function Pt(c,y,_){let r=0;for(let u of y)pt(c,u)>=.5*c.usual&&r++;return r>=_*y.length}function pt(c,y){let _=0;for(let r=0;r<c.points.length;r++){let u=c.points[r],g=y[u];_+=Math.min(Math.abs(y[u+1]-g)+Math.abs(y[u+c.width]-g),c.pattern[r])}return _/c.whole}function Vt(c){let y=String(c).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let _ of y){let r;try{r=atob(_)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let u=g=>{if(g<0||g>=r.length)throw new RangeError("short");return r.charCodeAt(g)};try{if(u(13)===5&&!(u(18)&128))return(u(19)&128)!==0;for(let g=16;g+4<=r.length;g++){if(r.substr(g,4)!=="CUEI"||u(g-2)!==2)continue;let w=g+8;if(u(w)&128)continue;w++;let T=u(w);w++,T&128||(w+=1+6*u(w)),T&64&&(w+=5),w+=2+u(w+1);let I=u(w);if([34,48,50,52,54].indexOf(I)>=0)return!0;if([35,49,51,53,55].indexOf(I)>=0)return!1}}catch{return null}return null}return null}function Tt(c){let y=[];if(c.some(_=>_.signalled))for(let _ of c)for(let r of _.marks){if(!r.opens)continue;let u=null;if(r.duration!==null)u=r.at+r.duration;else{let g=_.marks.filter(w=>w.at>r.at).map(w=>w.at);u=g.length>0?Math.min.apply(null,g):_.end}u!==null&&u>r.at&&y.push([r.at,u])}else{let _=r=>r.end-r.start;for(let r=1;r+1<c.length;r++){let u=c[r-1],g=c[r],w=c[r+1];if(u.end===null||g.end===null||w.end===null)continue;_(g)<10&&_(u)>=60&&_(u)<=420&&_(w)>=60&&_(w)<=420&&y.push([u.start,w.end])}if(y.length>0)for(let r=1;r+1<c.length;r++){let u=c[r-1],g=c[r],w=c[r+1];if(u.end===null||g.end===null)continue;_(g)>=60&&_(g)<=420&&_(u)>420&&(w.end===null||_(w)>420)&&y.push([g.start,g.end])}}return ft(y,10)}function ft(c,y){let _=[];for(let r of c.slice().sort((u,g)=>u[0]-g[0])){let u=_[_.length-1];u&&r[0]-u[1]<=y?u[1]=Math.max(u[1],r[1]):_.push([r[0],r[1]])}return _}let At={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},Ae=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},At),Ot=10,oe=20,_e=.2,Ht=6,Wt=90,nt=60,Ut=100,Dt=3,Kt=65536,ge=1e4;function ae(c,y){return String.fromCharCode(c[y+4],c[y+5],c[y+6],c[y+7])}function ut(c){let y=new DataView(c.buffer,c.byteOffset,c.byteLength),_=0;for(;c.length-_>=8;){let r=y.getUint32(_);if(r<8||_+r>Kt)return null;if(ae(c,_)==="moof")return _+r;_+=r}return null}function bt(c,y,_,r){let u=[],g=_;for(;r-g>=8;){let w=y.getUint32(g);if(w<8||w>r-g)break;u.push({type:ae(c,g),from:g+8,to:g+w}),g+=w}return u}function vt(c){let y=ut(c);if(y===null||y>c.length)return null;let _=new DataView(c.buffer,c.byteOffset,c.byteLength),r=bt(c,_,0,y).pop();if(!r||r.type!=="moof")return null;let u=bt(c,_,r.from,r.to).filter(T=>T.type==="traf")[0];if(!u)return null;let g=[],w=-1;for(let T of bt(c,_,u.from,u.to)){if(T.type!=="tfhd"&&T.type!=="trun")continue;let I=T.from;if(T.to-I<8)return null;let O=_.getUint32(I)&16777215;if(T.type==="tfhd"){let M=I+8;if(O&1&&(M+=8),O&2&&(M+=4),O&8&&(M+=4),O&16){if(M+4>T.to)return null;w=_.getUint32(M)}}else{let M=_.getUint32(I+4),A=((O&256?1:0)+(O&512?1:0)+(O&1024?1:0)+(O&2048?1:0))*4,z=I+8+(O&1?4:0)+(O&4?4:0);if(M>ge||z+M*A>T.to||!(O&512)&&w<0)return null;for(let H=0;H<M;H++)g.push(O&512?_.getUint32(z+(O&256?4:0)):w),z+=A}}return g}function le(c,y,_,r){let u=[],g=0,w=0;for(let T=0;T<c.length;T++){let I=c[T];if(I>=0&&I<r.tiny){g++,w+=I;continue}g>=Ot&&g<=oe&&w<=r.mean*g&&I>r.key&&u.push(y+T*_),g=0,w=0}return u}function Ce(c){let y=[];for(let r of c.slice().sort((u,g)=>u-g)){let u=y[y.length-1];u&&r-u[u.length-1]<=_e||(u&&r-u[u.length-1]<=nt?u.push(r):y.push([r]))}let _=[];for(let r=0;r<y.length;r++){let u=y[r],g=y[r+1],w=_[_.length-1];w&&!(w.length>=Dt&&u[0]-w[w.length-1]<=Ut)&&(w=null),w&&u.length>=Dt?w.push(...u):w&&g&&g.length>=Dt&&g[0]-u[u.length-1]<=Ut?(w.push(...u,...g),r++):_.push(u)}return _.filter(r=>r.length>=Ht&&r[r.length-1]-r[0]>=Wt).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function wt(c,y){let _=y.filter(r=>r[0]<c[1]&&r[1]>c[1])[0];return _?[c[0],_[1]]:c}function ce(c,y){let _=y.filter(r=>r.first!==void 0&&r[0]<c[1]&&r[1]>c[0]).map(r=>r.first);return _.length>0?Math.max(c[0],Math.min.apply(null,_)):c[0]}function Ct(c,y){return y.filter(_=>_[0]<c[1]&&_[1]>c[1]).reduce((_,r)=>Math.max(_,r[1]),c[1])}return{runs:Lt,captionBreaks:He,gone:ne,solid:se,logoBreaks:Pe,combine:q,track:qt,score:pt,alone:Gt,seenIn:Pt,opens:Vt,markedBreaks:Tt,merge:ft,moofEnd:ut,frameSizes:vt,separatorEnds:le,separatedBreaks:Ce,reachSeparated:wt,offeredFrom:ce,askedEnd:Ct,BLACKS:At,PLAYED:Ae,SEP_WIDE_GAP_S:Ut,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Bi(h){let gt=U.LOGO_MAX_S+160,mt=gt+120,dt=3,je=4096,Et=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),qe=6,Ge=2,Nt=480,mi=20,Ve=5,Lt=1,He=8,ne=60,se=4,pe=3e4,We=4e3,Ke=150,fe=1e4,Pe=5*60*1e3,Te=10,re=2e4,ht=240,xt=135,q=0,qt=null,Gt=!1,Pt=null,pt=null,Vt=[],Tt=[],ft="none",At=null,Ae=0,Ot=new Map,oe=[],_e=0,Ht="none",Wt=[],nt=null,Ut="none",Dt=-1/0,Kt=0,ge=new Map,ae=null,ut=new Map,bt=new Map,vt=new Map,le=0,Ce=0,wt=null,ce=!1,Ct=null,c=!1,y="none",_=[],r=0,u=new Map,g=new Map,w=[],T=0,I="",O=!1,M=[],A=-1/0,z=0,H=new Map,lt=[],Ft=null,Yt=0;function me(o){let l=String(o).indexOf("?");return l<0?String(o):String(o).slice(0,l)}function Ye(o,l){try{let p=o&&o.contentId,d=!!h.isLive(),f=p?me(p):null;Pt=p||null;let b=l&&l.live_thumbnails_url;pt=d&&typeof b=="string"&&b.indexOf("https://")===0?b.replace(/\/+$/,""):null,c=d&&!!(l&&l.separated_breaks===!0);let x=!d&&!!(l&&l.recording)&&f!==null;if(f!==null&&f===qt&&d===Gt){x&&/^error/.test(ft)&&(At={url:Pt,name:qt,mine:q});return}q++,qt=f,Gt=d,wt=null,ce=h.show(!1),Vt=[],Tt=[],ft=x?"waiting":"none",oe=[],_e=0,Ht="none",Wt=[],nt=null,Ut="none",Dt=-1/0,Kt=0,ae=null,ut=new Map,bt=new Map,vt=new Map,y=c?"waiting":"none",_=[],r=0,u=new Map,g=new Map,w=[],T=0,I="",O=!1,M=[],A=-1/0,z=0,H=new Map,lt=[],Ft=null,Yt=0,At=x?{url:Pt,name:qt,mine:q}:null,Ae=0}catch{ft="error"}}function Bt(o,l,p){let d=new Array(o.length),f=0,b=async()=>{for(;f<o.length;){let v=f++;d[v]=await p(o[v],v)}},x=[];for(let v=0;v<Math.min(l,o.length);v++)x.push(b());return Promise.all(x).then(()=>d)}async function R(o){let l=new AbortController,p=setTimeout(()=>l.abort(),re);try{let d=await fetch(o,{credentials:"omit",signal:l.signal});if(!d.ok)throw new Error("http "+d.status);return await d.text()}finally{clearTimeout(p)}}function J(o,l,p){return new Promise(d=>{let f=new Image,b=setTimeout(()=>{f.onload=null,f.onerror=null,d(null)},re);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(b);try{Ct===null&&(Ct=document.createElement("canvas")),(Ct.width!==l||Ct.height!==p)&&(Ct.width=l,Ct.height=p);let x=Ct.getContext("2d",{willReadFrequently:!0});x.drawImage(f,0,0,l,p),d(x.getImageData(0,0,l,p).data)}catch{d(null)}},f.onerror=()=>{clearTimeout(b),d(null)},f.src=o})}function K(o,l,p){let d=new Uint8Array(ht*xt),f=0;for(let b=0;b<xt;b++){let x=(b*l+p)*4;for(let v=0;v<ht;v++)d[f++]=o[x]*77+o[x+1]*150+o[x+2]*29>>8,x+=4}return d}function tt(o){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(o||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function $(o,l){let p=[];for(let d=o.firstElementChild;d;d=d.nextElementSibling)d.localName===l&&p.push(d);return p}function Y(o,l){let p=$(o,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),l).href:l}function X(o,l,p,d){let f=d||$(o,"Representation")[0];if(!f)return[];let b=$(o,"SegmentTemplate")[0]||$(f,"SegmentTemplate")[0],x=b&&b.getAttribute("media");if(!x)return[];let v=Number(b.getAttribute("timescale")||1),E=Number(b.getAttribute("presentationTimeOffset")||0),N=(V,rt,it)=>V.replace(new RegExp("\\$"+rt+"(?:%0(\\d+)d)?\\$","g"),(St,Xt)=>Xt?String(it).padStart(Number(Xt),"0"):String(it)),C=(V,rt)=>new URL(N(N(x.split("$RepresentationID$").join(f.getAttribute("id")),"Time",V),"Number",rt),l).href,F=[],D=$(b,"SegmentTimeline")[0];if(D){let V=0,rt=Number(b.getAttribute("startNumber")||1),it=$(D,"S");for(let St=0;St<it.length;St++){let Xt=it[St];Xt.getAttribute("t")!==null&&(V=Number(Xt.getAttribute("t")));let Me=Number(Xt.getAttribute("d")),Re=Number(Xt.getAttribute("r")||0);if(!(Me>0))return[];if(Re<0){let ye=St+1<it.length?it[St+1].getAttribute("t"):null,sn=ye!==null?Number(ye):p*v+E;Re=Math.ceil((sn-V)/Me)-1}if(!(Re>=0))return[];for(let ye=0;ye<=Re;ye++)if(F.push({time:(V-E)/v,duration:Me/v,url:C(V,rt)}),V+=Me,rt++,F.length>fe)return[]}return F}let W=Number(b.getAttribute("duration"))/v,P=Number(b.getAttribute("startNumber")||1);if(!(W>0))return[];let G=0;b.getAttribute("eptDelta")!==null?G=Number(b.getAttribute("eptDelta"))/v:G=(P-1)*W-E/v,G<0&&-G<W||(G=0);let j=b.getAttribute("endNumber")!==null?Number(b.getAttribute("endNumber")):P+Math.ceil((p-G)/W)-1;if(!(j>=P)||j-P+1>fe)return[];for(let V=P;V<=j;V++)F.push({time:(V-P)*W+G,duration:W,url:C("",V)});return F}async function Z(o,l){if(o.length===0)return null;let p=/<p\b[^>]*>([\s\S]*?)<\/p>/g,d=0,f=await Bt(o,4,async b=>{if(l!==q)return!0;try{let x=await R(b.url).catch(()=>R(b.url)),v;for(p.lastIndex=0;(v=p.exec(x))!==null;)if(v[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return d++,!0}});if(l!==q)throw new Error("superseded");if(d*20>f.length)throw new Error("captions unread");return U.captionBreaks(f,o[0].time,o[0].duration)}async function et(o,l,p,d){if(o.length===0||o.length>Ke||p!==1||!(l>0))return null;let f=l,b=U.track(o.length*f,ht,xt),x=async C=>(await Bt(C,1,async D=>{if(d!==q)return!1;let W=await J(o[D].url,l*ht,xt);if(W===null&&d===q&&(W=await J(o[D].url,l*ht,xt)),W===null)return!1;for(let P=0;P<f;P++)b.add(D*f+P,K(W,l*ht,P*ht));return!0})).every(D=>D),v=o.map((C,F)=>F);if(!await x(v.filter(C=>C%2===0)))throw new Error("thumbnails unread");let E=b.gone();if(E===null)return null;let N=C=>{if(C<0||C>=o.length)return!1;for(let F=C*f;F<(C+1)*f;F++)if(E[F])return!0;return!1};if(!await x(v.filter(C=>C%2===1&&(N(C-1)||N(C+1)))))throw new Error("thumbnails unread");return b.breaks(o[0].time,o[0].duration/f)}async function It(o,l,p){if(Ot.has(l)){let d=Ot.get(l);Vt=d.breaks,Tt=d.separated||[],ft="known",d.separated===null&&await Mt(d,p);return}ft="searching";try{let d=new DOMParser().parseFromString(await R(o),"application/xml").documentElement,f=d?$(d,"Period"):[],b=d?tt(d.getAttribute("mediaPresentationDuration")):NaN;if(d&&(d.getAttribute("type")==="dynamic"||!(b>0)))throw new Error("not whole yet");if(!d||f.length!==1){p===q&&(ft="not a recording");return}let x=Y(f[0],Y(d,o)),v=null,E=null;for(let F of $(f[0],"AdaptationSet")){let D=$(F,"Representation")[0],W=F.getAttribute("mimeType")||D&&D.getAttribute("mimeType")||"",P=F.getAttribute("contentType")||W.split("/")[0];if(P==="text"&&v===null)v=await Z(X(F,x,b),p);else if(P==="image"&&E===null){let G=$(F,"EssentialProperty").concat(D?$(D,"EssentialProperty"):[]).filter(V=>/thumbnail_tile$/.test(V.getAttribute("schemeIdUri")||""))[0],j=/^(\d+)x(\d+)$/.exec(G&&G.getAttribute("value")||"");j&&(E=await et(X(F,x,b),Number(j[1]),Number(j[2]),p))}if(p!==q)return}let N=U.combine(v,E).filter(F=>F[0]>0&&F[1]<b),C={breaks:N,separated:null,period:f[0],base:x,total:b};if(Ot.set(l,C),Ot.size>20&&Ot.delete(Ot.keys().next().value),p!==q)return;Vt=N,ft="found "+N.length+" (captions "+(v===null?"none":v.length)+", logo "+(E===null?"none":E.length)+")",await Mt(C,p)}catch(d){p===q&&(ft="error: "+String(d&&d.message).slice(0,40),setTimeout(()=>{p===q&&/^error/.test(ft)&&(At={url:o,name:l,mine:p})},Pe*2**Math.min(Ae++,12)))}}async function Mt(o,l){if(o.breaks.length===0){o.separated=[];return}let p=await Xe(o.period,o.base,o.total,o.breaks,l);p!==null&&(o.separated=p,l===q&&(Tt=p))}async function Xe(o,l,p,d,f){let b=[];Je(o).forEach((P,G)=>{for(let j of X(P.set,Y(P.rep,Y(P.set,l)),p,P.rep))b.push({time:j.time,duration:j.duration,url:j.url,height:G})});let x=new Map,v=U.SEP_WIDE_GAP_S,E=d.map(P=>[Math.max(0,P[0]-v),Math.min(p,P[1]+v)]),N=()=>{let P=[];return x.forEach(G=>{typeof G!="string"&&P.push(...G)}),P};for(;;){let P=[];b.forEach((j,V)=>{!x.has(V)&&(!O||j.height===Et)&&E.some(rt=>j.time+j.duration>rt[0]&&j.time<rt[1])&&P.push(V)});for(let j=0;j<dt&&P.length>0;j++){let V=await Bt(P,O?Ge:qe,it=>f===q?bi(b[it]):"stopped");if(f!==q)return null;let rt=await vi(P.map(it=>b[it]),V);if(f!==q)return null;if(rt){O=!0,P=P.filter(it=>b[it].height===Et),j=-1;continue}P.forEach((it,St)=>x.set(it,V[St])),P=P.filter((it,St)=>typeof V[St]=="string")}let G=yi(E,N(),0,p);if(G.every((j,V)=>j[0]===E[V][0]&&j[1]===E[V][1]))break;E=G}let C=Array.from(x.entries()).filter(([P])=>!O||b[P].height===Et);if(C.length===0)return null;let F=C.filter(([,P])=>typeof P=="string").length,D=N();if(y="segments "+C.length+(O?" whole "+Et+"p":"")+", blacks "+D.length+(F>0?", failed "+F:""),F*Te>C.length)return null;let W=U.separatedBreaks(D).filter(P=>d.some(G=>G[0]<=P[0]&&P[1]<=G[1]));return y+=", breaks "+W.length,W}function yi(o,l,p,d){let f=U.SEP_WIDE_GAP_S,b=x=>l.some(v=>v>x-f&&v<x+f);return o.map(x=>[x[0]>p&&b(x[0])?Math.max(p,x[0]-f):x[0],x[1]<d&&b(x[1])?Math.min(d,x[1]+f):x[1]])}function qi(o,l,p,d){let f=U.SEP_WIDE_GAP_S,b=o.slice();(d||l===null)&&b.push([p-Nt,p+Nt]);for(let v of l||[])b.some(E=>v>=E[0]&&v<=E[1])||b.push([v-f,v+f]);b.sort((v,E)=>v[0]-E[0]);let x=[];for(let v of b){let E=x[x.length-1];E&&v[0]<=E[1]?E[1]=Math.max(E[1],v[1]):x.push([v[0],v[1]])}return x.filter(v=>v[1]>=p-2*Nt)}async function Gi(o){try{let l=new DOMParser().parseFromString(await R(Pt),"application/xml").documentElement;if(!l||o!==q)return;let p=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){Ht="no start time";return}let d=$(l,"Period"),f=d.map(v=>tt(v.getAttribute("start"))),b=null,x=d.map((v,E)=>{let N=isFinite(f[E])?p+f[E]:b!==null?b:p,C=tt(v.getAttribute("duration")),F=isFinite(C)?N+C:E+1<f.length&&isFinite(f[E+1])?p+f[E+1]:null,D=$(v,"EventStream").filter(P=>(P.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),W=[];for(let P of D){let G=Number(P.getAttribute("timescale")||1),j=Number(P.getAttribute("presentationTimeOffset")||0);for(let V of $(P,"Event")){let rt=U.opens(new XMLSerializer().serializeToString(V));if(rt===null)continue;let it=Number(V.getAttribute("duration")||0)/G;W.push({at:N+(Number(V.getAttribute("presentationTime")||0)-j)/G,duration:it>0?it:null,opens:rt})}}return b=F,{start:N,end:F,marks:W,signalled:D.length>0}});oe=U.markedBreaks(x),Ht="periods "+d.length+", breaks "+oe.length,c&&(_=Vi(l,p),H=Hi(l,p,_),r=Date.now()/1e3)}catch(l){o===q&&(Ht="error: "+String(l&&l.message).slice(0,40))}}function Vi(o,l){let p=[],d=Date.now()/1e3,f=Y(o,Pt);for(let b of $(o,"Period")){let x=l+(tt(b.getAttribute("start"))||0);Je(b).forEach((v,E)=>{let N=$(v.set,"SegmentTemplate")[0]||$(v.rep,"SegmentTemplate")[0];if(!N||!$(N,"SegmentTimeline")[0])return;let C=Y(v.rep,Y(v.set,Y(b,f)));for(let F of X(v.set,C,d-x,v.rep)){let D=x+F.time;p.push({time:D,duration:F.duration,url:F.url,height:E,key:E+" "+D})}})}return p}function Hi(o,l,p){let d=new Map(p.map(x=>[Qe(x.url),x])),f=Date.now()/1e3,b=Y(o,Pt);for(let x of $(o,"Period")){let v=l+(tt(x.getAttribute("start"))||0),E=new Set(Array.from(Je(x).values()).map(N=>N.rep));for(let N of $(x,"AdaptationSet"))if(!(N.getAttribute("contentType")!=="video"&&!/^video\//.test(N.getAttribute("mimeType")||"")))for(let C of $(N,"Representation")){let F=Number(C.getAttribute("height")||N.getAttribute("height"));if(!U.PLAYED[F]||E.has(C))continue;let D=$(N,"SegmentTemplate")[0]||$(C,"SegmentTemplate")[0];if(!D||!$(D,"SegmentTimeline")[0])continue;let W=Y(C,Y(N,Y(x,b)));for(let P of X(N,W,f-v,C))d.set(Qe(P.url),{time:v+P.time,duration:P.duration,height:F})}}return d}function Qe(o){let l=me(o);return l.slice(l.lastIndexOf("/")+1)}function Je(o){let l=new Map;for(let p of $(o,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let d of $(p,"Representation")){let f=Number(d.getAttribute("bandwidth")),b=Number(d.getAttribute("height")||p.getAttribute("height"));if(!(f>0)||!U.BLACKS[b])continue;let x=l.get(b);(!x||f<Number(x.rep.getAttribute("bandwidth")))&&l.set(b,{set:p,rep:d})}return l}async function Ie(o,l){let p=new AbortController,d=setTimeout(()=>p.abort(),re);try{let f={credentials:"omit",signal:p.signal};l!==null&&(f.headers={Range:"bytes=0-"+(l-1)});let b=await fetch(o,f);if(!b.ok)return"http "+b.status;let x=new Uint8Array(await b.arrayBuffer());return l!==null&&x.length>l?x.subarray(0,l):x}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(d)}}async function bi(o){let l=await Ie(o.url,O?null:je);if(typeof l=="string")return l;let p=U.moofEnd(l);if(p===null)return"no header";if(p>l.length&&(l=await Ie(o.url,p)),typeof l=="string")return l;let d=U.frameSizes(l);return d===null||d.length===0?"no frames":U.separatorEnds(d,o.time,o.duration/d.length,U.BLACKS[o.height])}async function vi(o,l){if(O||o.length===0||!l.every(b=>b==="TypeError"))return!1;let p=o.filter(b=>b.height===Et).pop(),d=p?await Ie(p.url,null):"none",f=typeof d=="string"?d:await Ie(p.url,je);return typeof d!="string"&&f==="TypeError"}function Wi(o){if(o===void 0)return!1;let l=o.times-dt;return l<0||l<se&&Date.now()/1e3-o.at>=ne*2**l}function Ki(o,l){try{if(!c||!l)return;let p=H.get(Qe(o));if(!p)return;let d=U.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(d===null||d.length===0)return;for(let f of U.separatorEnds(d,p.time,p.duration/d.length,U.PLAYED[p.height]))M.push(f);A=Math.max(A,p.time+p.duration),z++,M=M.filter(f=>f>=A-2*Nt)}catch{}}async function Yi(o,l,p){let d=o-Nt,b=_.reduce((D,W)=>Math.max(D,W.time+W.duration),-1/0)+(Date.now()/1e3-r)-He,x=Math.min(l-Lt,b,o+Nt),v=Date.now()/1e3,E=Ft===null||o<Ft-Ve||o>Ft+(v-Yt)+Ve;Ft=o,Yt=v,E&&(A=-1/0),lt=qi(lt,A>=o+mi?M:null,o,E);let N=()=>{let D=[];for(let W of u.values())for(let P of W.ends)D.push(P);return D},C=new Set;for(;;){let D=_.filter(P=>(!O||P.height===Et)&&P.time+P.duration>d&&P.time<x&&!C.has(P.key)&&lt.some(G=>P.time+P.duration>G[0]&&P.time<G[1])&&(!u.has(P.key)||Wi(g.get(P.key))));if(D.forEach(P=>C.add(P.key)),D.length>0){let P=await Bt(D,O?Ge:qe,bi);if(p!==q)return;let G=await vi(D,P);if(p!==q)return;if(G){O=!0,T+=D.length,I="TypeError",y="segments "+u.size+", whole "+Et+"p next, failed "+T+" ("+I+")";return}D.forEach((j,V)=>{let rt=typeof P[V]=="string";rt?(g.set(j.key,{times:(g.has(j.key)?g.get(j.key).times:0)+1,at:Date.now()/1e3}),T++,I=P[V]):g.delete(j.key),u.set(j.key,{time:j.time,ends:rt?[]:P[V]})})}let W=yi(lt,N(),d,x);if(W.every((P,G)=>P[0]===lt[G][0]&&P[1]===lt[G][1]))break;lt=W}for(let D of Array.from(u.keys()))u.get(D).time>=o-2*Nt||(u.delete(D),g.delete(D));let F=N();w=U.separatedBreaks(F),y="segments "+u.size+(O?" whole "+Et+"p":"")+", blacks "+F.length+", breaks "+w.length+(T>0?", failed "+T+" ("+I+")":"")+(z>0?", played "+z:"")}async function Ze(o,l,p){let d=[];for(let v=o;v<=l;v+=4)(!ut.has(v)||vt.has(v)&&vt.get(v)<dt)&&d.push(v);if(d.length===0)return;let f=nt,b=pt,x=await Bt(d,4,async v=>{if(p!==q)return null;let E=await J(b+"/"+v,ht,xt);if(E===null)return null;let N=K(E,ht,0);return[U.score(f,N),f.lower?U.score(f.lower,N):null]});p!==q||f!==nt||d.forEach((v,E)=>{x[E]===null?vt.set(v,(vt.get(v)||0)+1):vt.delete(v),ut.set(v,x[E]===null?f.usual:x[E][0]),f.lower&&bt.set(v,x[E]===null?f.lower.usual:x[E][1])})}async function xi(o,l){let p=pt;return(await Bt(o,4,async d=>{if(l!==q)return null;let f=await J(p+"/"+d,ht,xt);return f===null?null:K(f,ht,0)})).filter(d=>d!==null)}function wi(o){if(o.length===0)return null;let l=U.track(o.length,ht,xt);return o.forEach((p,d)=>l.add(d,p)),l.logo()}async function Xi(o,l,p){let d=[];for(let v=o-1200;v<=Math.min(l,o+1200);v+=28)d.push(v);let f=await xi(d,p);if(p!==q)return;if(f.length===0){Si(o);return}let b=wi(f);b!==null&&b.channel&&ge.set(pt,U.alone(b));let x=null;if(b===null){let v=ge.get(pt);if(v&&U.seenIn(v,f,.4))x=v;else if(ae!==pt){let E=await Qi(o,p);if(p!==q)return;E!==null&&(ge.set(pt,E),U.seenIn(E,f,.4)&&(x=E))}}Dt=o,nt=x||b,ut=new Map,bt=new Map,vt=new Map,Ut=nt===null?"none in "+f.length+" pictures":"strength "+Math.round(nt.strength)+(nt.lower?", lower one "+Math.round(nt.lower.strength):"")+(x!==null?", kept":""),nt===null?Si(o):Kt=0}function Si(o){Dt=o-900+Math.min(900,120*2**Kt),120*2**Kt<900&&Kt++}async function Qi(o,l){let p=null;for(let d=0;d<3;d++){let f=o-1200-d*2*1200,b=[];for(let E=f-2*1200;E<f;E+=28)b.push(E);let x=await xi(b,l);if(l!==q)return null;if(x.length===0){if(d===0)return null;break}let v=wi(x);if(v!==null&&v.channel){p=U.alone(v);break}}return ae=pt,p}function ki(o){let l=o;for(;ut.has(l-4);)l-=4;let p=[],d=[];for(let b=l;ut.has(b);b+=4)p.push(ut.get(b)),nt.lower&&d.push(bt.has(b)?bt.get(b):nt.lower.usual);let f=p.map(()=>!0);return{first:l,gone:U.gone(p,nt.usual,f),lowerGone:nt.lower?U.gone(d,nt.lower.usual,f):null}}async function Ji(o,l,p){let d=Math.floor(o/4)*4,f=Math.floor((l-12)/4)*4;if(d>f)return;let b=Math.abs(d-Dt),x=Wt.some(E=>E[0]<=d&&d<=E[1])&&b<=900+U.LOGO_MAX_S;if(b>900&&!x&&await Xi(d,f,p),nt===null||p!==q)return;await Ze(d-64,Math.min(f,d+88),p);for(let E=0;E<4;E++){if(p!==q||!ut.has(d))return;let N=ki(d),C=N.gone.length,F=N.first+C*4,D=U.runs(U.solid(N.gone),U.BRIDGE).concat(N.lowerGone?U.runs(U.solid(N.lowerGone),U.BRIDGE):[]),W=D.some(j=>j[1]+U.AROUND>=C&&(C-j[0])*4<=gt),P=(d-N.first)/4,G=D.some(j=>j[0]<U.AROUND&&j[1]>=P&&(j[1]+1)*4<=gt);if(W&&F<=f)await Ze(F,Math.min(f,F+120),p);else if(G&&N.first>d-gt)await Ze(N.first-120,N.first-4,p);else break}if(p!==q||nt===null||!ut.has(d))return;let v=ki(d);Wt=U.logoBreaks(v.gone,v.first,4,v.lowerGone);for(let E of Array.from(ut.keys()))E<d-mt&&ut.delete(E);for(let E of Array.from(bt.keys()))E<d-mt&&bt.delete(E);for(let E of Array.from(vt.keys()))E<d-mt&&vt.delete(E)}function ti(){let o=h.liveRange(),l=h.currentTime();if(!o||typeof l!="number"||!isFinite(l)||!isFinite(o.end))return null;let p=h.absoluteTime(l),d=h.absoluteTime(o.end),f=Date.now()/1e3;return typeof p!="number"||typeof d!="number"||!(p>f-86400&&p<f+600)||!(d>=p)?null:{at:p,end:d}}async function Zi(o){if(le!==o){le=o;try{let l=ti();if(l===null||l.end-l.at<=60)return;Date.now()-_e>=pe&&Pt&&(_e=Date.now(),await Gi(o)),c&&o===q&&await Yi(l.at,l.end,o),pt!==null&&o===q&&await Ji(l.at,l.end,o)}catch(l){Ut="error: "+String(l&&l.message).slice(0,40)}finally{le===o&&(le=0)}}}function tn(){let o=null;try{let l=h.state();if(qt!==null&&(l==="playing"||l==="paused")){let p=h.currentTime();if(At!==null&&l==="playing"){let f=At;At=null,f.mine===q&&It(f.url,f.name,f.mine)}let d=f=>[f[0],f[1]-32];if(Gt){if(!h.joining()){let f=ti();if(f!==null){let b=C=>f.at>=C[0]&&f.at<C[1]-1&&C[1]<=f.end-2,x=Wt.map(C=>[U.offeredFrom(C,w),U.reachSeparated(d(C),w)[1]]),v=w.filter(b)[0],E=x.filter(C=>C[1]<=f.end-2),N=oe.filter(b)[0]||v&&[v[0],U.askedEnd(v,E)]||x.filter(b)[0];if(N){let C=h.mediaTime(N[1]);typeof C=="number"&&isFinite(C)&&C>p&&(o=C)}}Date.now()-Ce>=We&&(Ce=Date.now(),Zi(q))}}else{let f=E=>p>=E[0]&&p<E[1]-1,b=Tt.filter(f)[0],x=Vt.map(E=>[U.offeredFrom(E,Tt),U.reachSeparated(d(E),Tt)[1]]),v=b?[b[0],U.askedEnd(b,x)]:x.filter(f)[0];v&&(o=v[1])}}}catch{o=null}wt=o,ce=h.show(wt!==null)}function en(){if(wt===null||!ce)return!1;let o=wt;return wt=null,ce=h.show(!1),h.seek(o),!0}function nn(){let o={live:Gt,offered:wt!==null,skip_to:wt};if(Gt){o.marked=Ht,o.logo=pt===null?"no pictures":Ut,o.found=Wt.length,c&&(o.separators=y);try{let l=ti();o.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{o.clock="error"}}else o.recording=ft,o.breaks=Vt.map(l=>[Math.round(l[0]),Math.round(l[1])]),o.separators=y,o.separated=Tt.map(l=>[Math.round(l[0]),Math.round(l[1])]);return o}return{load:Ye,tick:tn,skip:en,report:nn,played:Ki}}var ji="0.1.22";function gn(){let h=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(h),e=/wv|WebView/i.test(h)||window.navigator.standalone===!0;return t||e}var mn={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function zi(h){if(!h)return"Inconnu";let t=h.toLowerCase();return mn[t]||h.toUpperCase()}function ze(h){let t=h.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let i=e,n=e.length%4;n&&(i+="=".repeat(4-n));let s=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(s)}catch{return null}}var gi=class extends ie{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Di`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=gn(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${ji}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(i=>this._parseChannel(i)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(i&&i.children){let n=i.children.filter(s=>s.media_content_id.startsWith("cast:")).map(s=>({mediaContentId:s.media_content_id,title:s.title}));this._castTargets=n,this._isMobile&&n.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=n[0].mediaContentId),console.log(`[Molotov Panel] Found ${n.length} cast targets`)}}catch(i){console.error("[Molotov Panel] Failed to fetch cast targets:",i),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});i&&i.children?(this._recordings=i.children.map(n=>{let s=ze(n.media_content_id);return{mediaContentId:n.media_content_id,title:n.title,thumbnail:n.thumbnail,description:s?.desc||null,isFolder:!!s?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(i){console.error("[Molotov Panel] Failed to load recordings:",i),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(i=>i.isFolder);e.length>0&&(await Promise.all(e.map(i=>this._fetchRecordingEpisodes(i))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let i=new Map;for(let s of e.children){if(!s.media_content_id.startsWith("tonight_program:"))continue;let a=s.media_content_id.split(":");if(a.length<6)continue;let m=a[1],k=decodeURIComponent(a[2]),L=decodeURIComponent(a[3]),Q=parseInt(a[4])*1e3,B=parseInt(a[5])*1e3,ot=a.length>6?decodeURIComponent(a.slice(6).join(":")):"",st=s.title;st.startsWith("\u{1F534} ")&&(st=st.substring(3));let at=st.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);at&&(st=at[1]);let ct={mediaContentId:s.media_content_id,title:st,thumbnail:s.thumbnail,start:Q,end:B,description:ot};i.has(m)||i.set(m,{id:m,name:k,thumbnail:L,programs:[]}),i.get(m).programs.push(ct)}let n=Array.from(i.values());for(let s of n)s.programs.sort((a,m)=>a.start-m.start);this._tonightChannels=n,console.log(`[Molotov Panel] Loaded tonight EPG for ${n.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedRecordings[i]){this._expandedRecordings={...this._expandedRecordings,[i]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[i]||await this._fetchRecordingEpisodes(e);let n=this._recordingEpisodes[i]||[];if(n.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(n.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(n[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[i]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=t.mediaContentId;i.startsWith("recording:")&&(i=i.substring(10));let n=this._buildPlayMediaId(`replay:${i}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"recording"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._recordingEpisodes={...this._recordingEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch recording episodes:",n),this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording episode failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let i=e[1],n=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return n?`cast:${i}:${n}:${t}`:`cast:${i}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let i=ze(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:i?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[i,n]=e.split("|"),s=null;if(n)try{let st=n,at=n.length%4;at&&(st+="=".repeat(4-at)),s=decodeURIComponent(escape(atob(st.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let a=i.split(":"),m,k,L;a[0]==="program"?(m=a[1],k=a[2]?parseInt(a[2])*1e3:null,L=a[3]?parseInt(a[3])*1e3:null):a[0]==="live"&&(m=a[1]);let Q=t.title.split(" - "),B=Q[0],ot=Q.slice(1).join(" - ")||"Direct";return{id:m,name:B,thumbnail:t.thumbnail,mediaContentId:i,currentProgram:{title:ot,description:s,start:k,end:L},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let i=e.id;if(this._expandedChannels[i]){this._expandedChannels={...this._expandedChannels,[i]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[i]:!0},this._channelPrograms[i]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let i=t.id;this._loadingPrograms={...this._loadingPrograms,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${i}`,media_content_type:"channel"});if(n&&n.children){let s=n.children.filter(a=>a.media_content_id.startsWith("replay:")).map(a=>this._parseReplayItem(a,t));this._channelPrograms={...this._channelPrograms,[i]:s}}}catch(n){console.error("[Molotov Panel] Failed to fetch channel replays:",n),this._channelPrograms={...this._channelPrograms,[i]:[]}}this._loadingPrograms={...this._loadingPrograms,[i]:!1},this.requestUpdate()}_parseReplayItem(t,e){let i=ze(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:i?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play replay failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let i=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(i!==this._searchToken)return;if(n&&n.children){let s=n.children.filter(m=>m.media_content_id.startsWith("search_result:")).map(m=>this._parseSearchResult(m)),a=await this._filterResultsWithEpisodes(s,e,i);if(i!==this._searchToken)return;this._searchResults=a,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(n){if(i!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",n),this._searchResults=[]}i===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,i){let n=t.map(async a=>{try{let m=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:a.mediaContentId,media_content_type:"search_result"});if(m&&m.children){let k=this._parseEpisodeChildren(m.children);if(k.length>0)return(i===void 0||i===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[a.mediaContentId]:k}),a}return null}catch(m){return console.error(`[Molotov Panel] Failed to check episodes for "${a.title}":`,m),null}});return(await Promise.all(n)).filter(a=>a!==null)}_parseSearchResult(t){let e=ze(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedResults[i]){this._expandedResults={...this._expandedResults,[i]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[i]:!0},this._resultEpisodes[i]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"search_result"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._resultEpisodes={...this._resultEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch episodes:",n),this._resultEpisodes={...this._resultEpisodes,[i]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[i]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,i,n){for(let s of Object.values(i)){let a=s.findIndex(m=>m.mediaContentId===t.mediaContentId);if(a!==-1){this._episodePlaylist=s,this._episodeIndex=a,this._episodeParentTitle=e,this._episodeIsRecording=n;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play episode failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],n=(e.attributes.local_streams||{})[this._sessionId];if(n&&n.url&&this._localPlaybackInitiated){let s=n.url,a=n.drm,m=n.selected_track;if(!this._playing||this._currentStreamUrl!==s){this._currentStreamUrl=s,this._streamData={url:s,drm:a,selectedTrack:m,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:n.live_thumbnails_url,recording:n.recording,separated_breaks:n.separated_breaks}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let k=this._selectedChannel;k?.currentProgram?.start&&k?.currentProgram?.end?(this._isLive=!0,this._programStart=k.currentProgram.start,this._programEnd=k.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let s=e.attributes.active_casts,a=e.attributes.cast_target;this._activeCasts=s,this._focusedCastHost=a||null;let m=a?s[a]?.skip_to:null;this._castSkipTo=typeof m=="number"?m:null,(!this._castPlaying||this._castTarget!==a)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=a,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",a,"total casts:",Object.keys(s).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let i=this._streamData.drm;i&&i.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:i.license_url,httpRequestHeaders:i.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Bi(this._adSkipEnv(t,e));let n=this._streamData.selectedTrack,s="fr";n?.track_audio&&(s=n.track_audio),e.setInitialMediaSettingsFor("audio",{lang:s}),n?.track_text&&e.setInitialMediaSettingsFor("text",{lang:n.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,a=>{let m=a.error?.message||a.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",m),this._playerError=m,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,n),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,a=>{this._player===e&&this._adSkip&&a.request&&a.request.mediaType==="video"&&a.response&&this._adSkip.played(a.request.url,a.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let i=()=>{try{let n=e.timeAsUTC();return typeof n=="number"&&isFinite(n)?n:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:n=>{let s=i();return s===null?null:s+(n-t.currentTime)},mediaTime:n=>{let s=i();return s===null?null:t.currentTime+(n-s)},show:n=>(this._adOffer!==n&&(this._adOffer=n,this.requestUpdate()),n),seek:n=>{t.currentTime=n}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((s,a)=>({index:a,lang:s.lang,label:zi(s.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(s=>s.index===e.index));let i=this._player.getTracksFor("text")||[];if(this._textTracks=i.map((s,a)=>({index:a,lang:s.lang,label:zi(s.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let s=this._player.getCurrentTrackFor("text");s&&(this._selectedTextIndex=i.findIndex(a=>a.index===s.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let i=t.getTracksFor("audio");if(!i||i.length===0)return;let s=t.getCurrentTrackFor("audio")?.lang||"",a="fr";if(e?.track_audio&&(a=e.track_audio),s!==a&&s!=="fra"&&s!=="fre"){let m=i.find(k=>k.lang===a||k.lang==="fra"||k.lang==="fre");!m&&(s==="en"||s==="eng"||s==="qaa")&&(m=i.find(k=>k.lang!=="en"&&k.lang!=="eng"&&k.lang!=="qaa")),m&&(console.log("[Molotov Panel] Switching audio to:",m.lang),t.setCurrentTrack(m))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let i=document.createElement("script");i.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",i.crossOrigin="anonymous",i.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},i.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(i)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let i=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,i))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let i=t.currentTarget.getBoundingClientRect(),n=(t.clientX-i.left)/i.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let a=this._player.duration(),m=n*a;this._player.seek(m)}}else if(this._duration){let s=this.shadowRoot.querySelector("video");s&&(s.currentTime=n*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let i=this.shadowRoot.querySelector("video");i&&(i.volume=e,i.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Math.floor(t%60);return e>0?`${e}:${i.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`:`${i}:${n.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let i=t-this._programStart;return Math.min(100,Math.max(0,i/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,i=this._castPlaying&&!this._castMinimized,n=!e&&!i;return S`
      ${t?S`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${i?this._renderCastPlayer():""}
      ${n?this._renderChannelList():""}
    `}_renderChannelList(){return S`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?S`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>S`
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
              ${this._isMobile?"":S`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>S`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?S`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return S`
      <div class="content">
        ${this._loading?S`<div class="loading">Chargement des chaines...</div>`:this._error?S`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:S`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return S`
      <div class="content">
        ${this._loadingRecordings?S`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?S`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:S`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return S`
      <div class="content">
        ${this._loadingTonight?S`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?S`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:S`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return S`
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
    `}_renderTonightProgram(t,e){let i=this._formatClockTime(t.start),n=this._formatClockTime(t.end),s=Date.now(),a=t.start<=s&&t.end>s,m=t.end<=s;return S`
      <div
        class="tonight-program ${a?"live":""} ${m?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${k=>this._activateOnKey(k,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?S`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${k=>k.target.style.display=""} @error=${k=>k.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${i} - ${n}
            ${a?S`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?S`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let i=this._getEntityId();if(!i)return;this._episodePlaylist=[],this._episodeIndex=-1;let n=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let s=Date.now();this._isLive=t.start<=s&&t.end>s,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let a=this._buildPlayMediaId(n);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:a,media_content_type:"video"})}catch(a){console.error("[Molotov Panel] Play tonight program failed:",a),this._playerError=a.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,i=this._expandedRecordings[e],n=this._recordingEpisodes[e]||[],s=this._loadingRecordingEpisodes[e],a=this._recordingEpisodes[e]!==void 0,m=!t.isFolder||a&&n.length<=1;return S`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${k=>this._toggleRecordingExpand(k,t)}
          @keydown=${k=>this._activateOnKey(k,()=>this._toggleRecordingExpand(k,t))}
        >
          ${m?S`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:S`<ha-icon
                class="expand-icon ${i?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?S`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${k=>k.target.style.display=""} @error=${k=>k.target.style.display="none"}
              />`:S`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?S`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${i?S`
              <div class="episodes-list">
                ${s?S`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(k=>S`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(k,t.title)}
                          @keydown=${L=>this._activateOnKey(L,()=>this._playRecordingEpisode(k,t.title))}
                        >
                          ${k.thumbnail?S`<img class="episode-thumb" src=${k.thumbnail} loading="lazy" @load=${L=>L.target.style.display=""} @error=${L=>L.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${k.title}</div>
                            ${k.description?S`<div class="episode-desc">${k.description}</div>`:""}
                          </div>
                        </div>
                      `):S`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return S`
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
        ${this._searching?S`<div class="loading">Recherche...</div>`:this._searchResults.length>0?S`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:S`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,i=this._expandedResults[e],n=this._resultEpisodes[e]||[],s=this._loadingEpisodes[e];return S`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${a=>this._toggleResultExpand(a,t)}
          @keydown=${a=>this._activateOnKey(a,()=>this._toggleResultExpand(a,t))}
        >
          <ha-icon
            class="expand-icon ${i?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?S`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${a=>a.target.style.display=""} @error=${a=>a.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?S`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${i?S`
              <div class="episodes-list">
                ${s?S`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(a=>S`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(a,t.title)}
                          @keydown=${m=>this._activateOnKey(m,()=>this._playEpisode(a,t.title))}
                        >
                          ${a.thumbnail?S`<img class="episode-thumb" src=${a.thumbnail} loading="lazy" @load=${m=>m.target.style.display=""} @error=${m=>m.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${a.title}</div>
                            ${a.description?S`<div class="episode-desc">${a.description}</div>`:""}
                          </div>
                        </div>
                      `):S`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,i=e?.start?this._formatClockTime(e.start):"",n=e?.end?this._formatClockTime(e.end):"",s=i&&n?`${i} - ${n}`:"",a=this._expandedChannels[t.id],m=this._channelPrograms[t.id]||[],k=this._loadingPrograms[t.id];return S`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${L=>L.target.style.display=""} @error=${L=>L.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${L=>this._activateOnKey(L,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${s?S`<span class="program-time">(${s})</span>`:""}
              </div>
              ${e?.description?S`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${a?"expanded":""}"
              @click=${L=>this._toggleChannelExpand(L,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${a?S`
              <div class="replay-list">
                ${k?S`<div class="replay-loading">Chargement...</div>`:m.length>0?m.map(L=>S`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(L)}
                          @keydown=${Q=>this._activateOnKey(Q,()=>this._playReplay(L))}
                        >
                          ${L.thumbnail?S`<img class="replay-thumb" src=${L.thumbnail} loading="lazy" @load=${Q=>Q.target.style.display=""} @error=${Q=>Q.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${L.title}</span>
                            ${L.description?S`<span class="replay-item-desc">${L.description}</span>`:""}
                          </div>
                        </div>
                      `):S`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return S`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?S`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",i=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return S`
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

            ${this._playerLoading?S`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?S`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?S`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?S`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:S`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?S`<span>${this._formatClockTime(this._programEnd)}</span>`:S`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?S`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?S`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?S`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?S`
                                <div class="track-menu">
                                  ${this._audioTracks.map(n=>S`
                                      <div
                                        class="track-menu-item ${this._selectedAudioIndex===n.index?"selected":""}"
                                        @click=${()=>this._selectAudioTrack(n.index)}
                                      >
                                        ${n.label}
                                      </div>
                                    `)}
                                </div>
                              `:""}
                        </div>
                      `:""}

                  ${this._textTracks.length>0?S`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${i}</span>
                          </button>
                          ${this._showTextMenu?S`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(n=>S`
                                      <div
                                        class="track-menu-item ${this._selectedTextIndex===n.index?"selected":""}"
                                        @click=${()=>this._selectTextTrack(n.index)}
                                      >
                                        ${n.label}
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return S`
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
                ${this._isLive&&this._programStart?S`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:S`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?S`<span>${this._formatClockTime(this._programEnd)}</span>`:S`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?S`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":S`
      <div class="multi-cast-bar">
        ${t.map(([e,i])=>{let n=e===this._focusedCastHost,s=i.title||e,a=i.state==="playing";return S`
            <div
              class="cast-chip ${n?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${m=>this._activateOnKey(m,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${a?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${s}</span>
              <span class="chip-stop" @click=${m=>this._stopSpecificCast(m,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let i=this._activeCasts[t];if(!i)return;let n=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:n}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=i.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(s){console.error("[Molotov Panel] Focus cast failed:",s)}}async _stopSpecificCast(t,e){t.stopPropagation();let i=this._getEntityId();if(!i||!this._activeCasts[e])return;let s=e;try{await this.hass.callService("media_player","select_source",{entity_id:i,source:s}),await new Promise(a=>setTimeout(a,200)),await this.hass.callService("media_player","media_stop",{entity_id:i}),console.log("[Molotov Panel] Stopped cast:",e)}catch(a){console.error("[Molotov Panel] Stop specific cast failed:",a)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(i){console.error("[Molotov Panel] Cast seek failed:",i)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let n=t.currentTarget.getBoundingClientRect(),a=(t.clientX-n.left)/n.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:a}),this._setCastPosition(a)}catch(m){console.error("[Molotov Panel] Seek failed:",m)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let i=parseFloat(t.target.value);this._volume=i;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:i})}catch(n){console.error("[Molotov Panel] Volume change failed:",n)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",gi);console.log(`[Molotov Panel] Registered - v${ji}`);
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
