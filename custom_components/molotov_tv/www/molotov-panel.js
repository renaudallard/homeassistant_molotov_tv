var ti=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var Kt=(h,t,e=null)=>{for(;t!==e;){let i=t.nextSibling;h.removeChild(t),t=i}};var vt=`{{lit-${String(Math.random()).slice(2)}}}`,ei=`<!--${vt}-->`,Pi=new RegExp(`${vt}|${ei}`),le="$lit$",Yt=class{constructor(t,e){this.parts=[],this.element=e;let i=[],n=[],s=document.createTreeWalker(e.content,133,null,!1),l=0,m=-1,E=0,{strings:O,values:{length:J}}=t;for(;E<J;){let F=s.nextNode();if(F===null){s.currentNode=n.pop();continue}if(m++,F.nodeType===1){if(F.hasAttributes()){let ot=F.attributes,{length:rt}=ot,at=0;for(let lt=0;lt<rt;lt++)Ti(ot[lt].name,le)&&at++;for(;at-- >0;){let lt=O[E],Lt=$e.exec(lt)[2],_t=Lt.toLowerCase()+le,gt=F.getAttribute(_t);F.removeAttribute(_t);let ct=gt.split(Pi);this.parts.push({type:"attribute",index:m,name:Lt,strings:ct}),E+=ct.length-1}}F.tagName==="TEMPLATE"&&(n.push(F),s.currentNode=F.content)}else if(F.nodeType===3){let ot=F.data;if(ot.indexOf(vt)>=0){let rt=F.parentNode,at=ot.split(Pi),lt=at.length-1;for(let Lt=0;Lt<lt;Lt++){let _t,gt=at[Lt];if(gt==="")_t=Tt();else{let ct=$e.exec(gt);ct!==null&&Ti(ct[2],le)&&(gt=gt.slice(0,ct.index)+ct[1]+ct[2].slice(0,-le.length)+ct[3]),_t=document.createTextNode(gt)}rt.insertBefore(_t,F),this.parts.push({type:"node",index:++m})}at[lt]===""?(rt.insertBefore(Tt(),F),i.push(F)):F.data=at[lt],E+=lt}}else if(F.nodeType===8)if(F.data===vt){let ot=F.parentNode;(F.previousSibling===null||m===l)&&(m++,ot.insertBefore(Tt(),F)),l=m,this.parts.push({type:"node",index:m}),F.nextSibling===null?F.data="":(i.push(F),m--),E++}else{let ot=-1;for(;(ot=F.data.indexOf(vt,ot+1))!==-1;)this.parts.push({type:"node",index:-1}),E++}}for(let F of i)F.parentNode.removeChild(F)}},Ti=(h,t)=>{let e=h.length-t.length;return e>=0&&h.slice(e)===t},ye=h=>h.index!==-1,Tt=()=>document.createComment(""),$e=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ii=133;function ni(h,t){let{element:{content:e},parts:i}=h,n=document.createTreeWalker(e,ii,null,!1),s=be(i),l=i[s],m=-1,E=0,O=[],J=null;for(;n.nextNode();){m++;let F=n.currentNode;for(F.previousSibling===J&&(J=null),t.has(F)&&(O.push(F),J===null&&(J=F)),J!==null&&E++;l!==void 0&&l.index===m;)l.index=J!==null?-1:l.index-E,s=be(i,s),l=i[s]}O.forEach(F=>F.parentNode.removeChild(F))}var ln=h=>{let t=h.nodeType===11?0:1,e=document.createTreeWalker(h,ii,null,!1);for(;e.nextNode();)t++;return t},be=(h,t=-1)=>{for(let e=t+1;e<h.length;e++){let i=h[e];if(ye(i))return e}return-1};function Ai(h,t,e=null){let{element:{content:i},parts:n}=h;if(e==null){i.appendChild(t);return}let s=document.createTreeWalker(i,ii,null,!1),l=be(n),m=0,E=-1;for(;s.nextNode();)for(E++,s.currentNode===e&&(m=ln(t),e.parentNode.insertBefore(t,e));l!==-1&&n[l].index===E;){if(m>0){for(;l!==-1;)n[l].index+=m,l=be(n,l);return}l=be(n,l)}}var cn=new WeakMap;var Xt=h=>typeof h=="function"&&cn.has(h);var ft={},Ne={};var jt=class{constructor(t,e,i){this.__parts=[],this.template=t,this.processor=e,this.options=i}update(t){let e=0;for(let i of this.__parts)i!==void 0&&i.setValue(t[e]),e++;for(let i of this.__parts)i!==void 0&&i.commit()}_clone(){let t=ti?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],i=this.template.parts,n=document.createTreeWalker(t,133,null,!1),s=0,l=0,m,E=n.nextNode();for(;s<i.length;){if(m=i[s],!ye(m)){this.__parts.push(void 0),s++;continue}for(;l<m.index;)l++,E.nodeName==="TEMPLATE"&&(e.push(E),n.currentNode=E.content),(E=n.nextNode())===null&&(n.currentNode=e.pop(),E=n.nextNode());if(m.type==="node"){let O=this.processor.handleTextExpression(this.options);O.insertAfterNode(E.previousSibling),this.__parts.push(O)}else this.__parts.push(...this.processor.handleAttributeExpressions(E,m.name,m.strings,this.options));s++}return ti&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Ci=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:h=>h}),hn=` ${vt} `,Nt=class{constructor(t,e,i,n){this.strings=t,this.values=e,this.type=i,this.processor=n}getHTML(){let t=this.strings.length-1,e="",i=!1;for(let n=0;n<t;n++){let s=this.strings[n],l=s.lastIndexOf("<!--");i=(l>-1||i)&&s.indexOf("-->",l+1)===-1;let m=$e.exec(s);m===null?e+=s+(i?hn:ei):e+=s.substr(0,m.index)+m[1]+m[2]+le+m[3]+vt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Ci!==void 0&&(e=Ci.createHTML(e)),t.innerHTML=e,t}};var Ue=h=>h===null||!(typeof h=="object"||typeof h=="function"),Le=h=>Array.isArray(h)||!!(h&&h[Symbol.iterator]),ce=class{constructor(t,e,i){this.dirty=!0,this.element=t,this.name=e,this.strings=i,this.parts=[];for(let n=0;n<i.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new ve(this)}_getValue(){let t=this.strings,e=t.length-1,i=this.parts;if(e===1&&t[0]===""&&t[1]===""){let s=i[0].value;if(typeof s=="symbol")return String(s);if(typeof s=="string"||!Le(s))return s}let n="";for(let s=0;s<e;s++){n+=t[s];let l=i[s];if(l!==void 0){let m=l.value;if(Ue(m)||!Le(m))n+=typeof m=="string"?m:String(m);else for(let E of m)n+=typeof E=="string"?E:String(E)}}return n+=t[e],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},ve=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==ft&&(!Ue(t)||t!==this.value)&&(this.value=t,Xt(t)||(this.committer.dirty=!0))}commit(){for(;Xt(this.value);){let t=this.value;this.value=ft,t(this)}this.value!==ft&&this.committer.commit()}},Qt=class h{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Tt()),this.endNode=t.appendChild(Tt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Tt()),t.__insert(this.endNode=Tt())}insertAfterPart(t){t.__insert(this.startNode=Tt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Xt(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=ft,e(this)}let t=this.__pendingValue;t!==ft&&(Ue(t)?t!==this.value&&this.__commitText(t):t instanceof Nt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Le(t)?this.__commitIterable(t):t===Ne?(this.value=Ne,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let i=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=i:this.__commitNode(document.createTextNode(i)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof jt&&this.value.template===e)this.value.update(t.values);else{let i=new jt(e,t.processor,this.options),n=i._clone();i.update(t.values),this.__commitNode(n),this.value=i}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,i=0,n;for(let s of t)n=e[i],n===void 0&&(n=new h(this.options),e.push(n),i===0?n.appendIntoPart(this):n.insertAfterPart(e[i-1])),n.setValue(s),n.commit(),i++;i<e.length&&(e.length=i,this.clear(n&&n.endNode))}clear(t=this.startNode){Kt(this.startNode.parentNode,t.nextSibling,this.endNode)}},xe=class{constructor(t,e,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=i}setValue(t){this.__pendingValue=t}commit(){for(;Xt(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=ft,e(this)}if(this.__pendingValue===ft)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=ft}},we=class extends ce{constructor(t,e,i){super(t,e,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new Oe(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Oe=class extends ve{},Ii=!1;(()=>{try{let h={get capture(){return Ii=!0,!1}};window.addEventListener("test",h,h),window.removeEventListener("test",h,h)}catch{}})();var Se=class{constructor(t,e,i){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=i,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(t){this.__pendingValue=t}commit(){for(;Xt(this.__pendingValue);){let s=this.__pendingValue;this.__pendingValue=ft,s(this)}if(this.__pendingValue===ft)return;let t=this.__pendingValue,e=this.value,i=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),n=t!=null&&(e==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=un(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=ft}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},un=h=>h&&(Ii?{capture:h.capture,passive:h.passive,once:h.once}:h.capture);function si(h){let t=Jt.get(h.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Jt.set(h.type,t));let e=t.stringsArray.get(h.strings);if(e!==void 0)return e;let i=h.strings.join(vt);return e=t.keyString.get(i),e===void 0&&(e=new Yt(h,h.getTemplateElement()),t.keyString.set(i,e)),t.stringsArray.set(h.strings,e),e}var Jt=new Map;var qt=new WeakMap,ri=(h,t,e)=>{let i=qt.get(t);i===void 0&&(Kt(t,t.firstChild),qt.set(t,i=new Qt(Object.assign({templateFactory:si},e))),i.appendInto(t)),i.setValue(h),i.commit()};var De=class{handleAttributeExpressions(t,e,i,n){let s=e[0];return s==="."?new we(t,e.slice(1),i).parts:s==="@"?[new Se(t,e.slice(1),n.eventContext)]:s==="?"?[new xe(t,e.slice(1),i)]:new ce(t,e,i).parts}handleTextExpression(t){return new Qt(t)}},oi=new De;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(h,...t)=>new Nt(h,t,"html",oi);var Ri=(h,t)=>`${h}--${t}`,Fe=!0;typeof window.ShadyCSS>"u"?Fe=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Fe=!1);var fn=h=>t=>{let e=Ri(t.type,h),i=Jt.get(e);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},Jt.set(e,i));let n=i.stringsArray.get(t.strings);if(n!==void 0)return n;let s=t.strings.join(vt);if(n=i.keyString.get(s),n===void 0){let l=t.getTemplateElement();Fe&&window.ShadyCSS.prepareTemplateDom(l,h),n=new Yt(t,l),i.keyString.set(s,n)}return i.stringsArray.set(t.strings,n),n},_n=["html","svg"],gn=h=>{_n.forEach(t=>{let e=Jt.get(Ri(t,h));e!==void 0&&e.keyString.forEach(i=>{let{element:{content:n}}=i,s=new Set;Array.from(n.querySelectorAll("style")).forEach(l=>{s.add(l)}),ni(i,s)})})},$i=new Set,mn=(h,t,e)=>{$i.add(h);let i=e?e.element:document.createElement("template"),n=t.querySelectorAll("style"),{length:s}=n;if(s===0){window.ShadyCSS.prepareTemplateStyles(i,h);return}let l=document.createElement("style");for(let O=0;O<s;O++){let J=n[O];J.parentNode.removeChild(J),l.textContent+=J.textContent}gn(h);let m=i.content;e?Ai(e,l,m.firstChild):m.insertBefore(l,m.firstChild),window.ShadyCSS.prepareTemplateStyles(i,h);let E=m.querySelector("style");if(window.ShadyCSS.nativeShadow&&E!==null)t.insertBefore(E.cloneNode(!0),t.firstChild);else if(e){m.insertBefore(l,m.firstChild);let O=new Set;O.add(l),ni(e,O)}},Ni=(h,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let i=e.scopeName,n=qt.has(t),s=Fe&&t.nodeType===11&&!!t.host,l=s&&!$i.has(i),m=l?document.createDocumentFragment():t;if(ri(h,m,Object.assign({templateFactory:fn(i)},e)),l){let E=qt.get(m);qt.delete(m);let O=E.value instanceof jt?E.value.template:void 0;mn(i,m,O),Kt(t,t.firstChild),t.appendChild(m),qt.set(t,E)}!n&&s&&window.ShadyCSS.styleElement(t.host)};var Li;window.JSCompiler_renameProperty=(h,t)=>h;var ui={toAttribute(h,t){switch(t){case Boolean:return h?"":null;case Object:case Array:return h==null?h:JSON.stringify(h)}return h},fromAttribute(h,t){switch(t){case Boolean:return h!==null;case Number:return h===null?null:Number(h);case Object:case Array:return JSON.parse(h)}return h}},Oi=(h,t)=>t!==h&&(t===t||h===h),ai={attribute:!0,type:String,converter:ui,reflect:!1,hasChanged:Oi},li=1,ci=4,di=8,hi=16,pi="finalized",de=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,i)=>{let n=this._attributeNameForProperty(i,e);n!==void 0&&(this._attributeToPropertyMap.set(n,i),t.push(n))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,i)=>this._classProperties.set(i,e))}}static createProperty(t,e=ai){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let i=typeof t=="symbol"?Symbol():`__${t}`,n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Object.defineProperty(this.prototype,t,n)}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){let s=this[t];this[e]=n,this.requestUpdateInternal(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ai}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(pi)||t.finalize(),this[pi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,i=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let n of i)this.createProperty(n,e[n])}}static _attributeNameForProperty(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,i=Oi){return i(t,e)}static _propertyValueFromAttribute(t,e){let i=e.type,n=e.converter||ui,s=typeof n=="function"?n:n.fromAttribute;return s?s(t,i):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let i=e.type,n=e.converter;return(n&&n.toAttribute||ui.toAttribute)(t,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let i=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,i){e!==i&&this._attributeToProperty(t,i)}_propertyToAttribute(t,e,i=ai){let n=this.constructor,s=n._attributeNameForProperty(t,i);if(s!==void 0){let l=n._propertyValueToAttribute(e,i);if(l===void 0)return;this._updateState=this._updateState|di,l==null?this.removeAttribute(s):this.setAttribute(s,l),this._updateState=this._updateState&~di}}_attributeToProperty(t,e){if(this._updateState&di)return;let i=this.constructor,n=i._attributeToPropertyMap.get(t);if(n!==void 0){let s=i.getPropertyOptions(n);this._updateState=this._updateState|hi,this[n]=i._propertyValueFromAttribute(e,s),this._updateState=this._updateState&~hi}}requestUpdateInternal(t,e,i){let n=!0;if(t!==void 0){let s=this.constructor;i=i||s.getPropertyOptions(t),s._valueHasChanged(this[t],e,i.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),i.reflect===!0&&!(this._updateState&hi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,i))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ci;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ci}get hasUpdated(){return this._updateState&li}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(i){throw t=!1,this._markUpdated(),i}t&&(this._updateState&li||(this._updateState=this._updateState|li,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ci}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,i)=>this._propertyToAttribute(i,this[i],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Li=pi;de[Li]=!0;var Ui=Element.prototype,ms=Ui.msMatchesSelector||Ui.webkitMatchesSelector;var Be=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,fi=Symbol(),ke=class{constructor(t,e){if(e!==fi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Be?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Di=h=>new ke(String(h),fi),yn=h=>{if(h instanceof ke)return h.cssText;if(typeof h=="number")return h;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${h}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Fi=(h,...t)=>{let e=t.reduce((i,n,s)=>i+yn(n)+h[s+1],h[0]);return new ke(e,fi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Bi={},Zt=class extends de{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(s,l)=>s.reduceRight((m,E)=>Array.isArray(E)?e(E,m):(m.add(E),m),l),i=e(t,new Set),n=[];i.forEach(s=>n.unshift(s)),this._styles=n}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Be){let i=Array.prototype.slice.call(e.cssRules).reduce((n,s)=>n+s.cssText,"");return Di(i)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Be?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Bi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{let n=document.createElement("style");n.textContent=i.cssText,this.renderRoot.appendChild(n)}))}render(){return Bi}};Zt.finalized=!0;Zt.render=Ni;Zt.shadowRootOptions={mode:"open"};var U=(()=>{function It(c,y){let _=[],r=0;for(;r<c.length;){if(!c[r]){r++;continue}let p=r,g=r+1;for(;g<c.length&&g-p<=y+1;)c[g]&&(p=g),g++;_.push([r,p]),r=p+1}return _}function Ve(c,y,_){let r=0;for(let x of c)x&&r++;if(!(_>0)||r*2<c.length)return null;let p=It(c,3).filter(x=>(x[1]-x[0]+1)*_>=60),g=[];for(let x=0;x+1<p.length;x++){let A=p[x],R=p[x+1],B=y+(A[1]+1)*_,$=y+R[0]*_,T=0;for(let z=A[1]+1;z<R[0];z++)c[z]&&T++;$-B>=150&&$-B<=800&&T*2<R[0]-A[1]-1&&g.push([B,$])}return g}function te(c,y,_){let r=new Array(c.length).fill(!1);for(let p=0;p<c.length;p++){if(!_[p])continue;let g=[];for(let x=Math.max(0,p-2);x<=Math.min(c.length-1,p+2);x++)_[x]&&g.push(c[x]);g.sort((x,A)=>x-A),r[p]=g[g.length>>1]<.5*y}return r}function ee(c){let y=new Array(c.length).fill(!1);for(let _ of It(c,0))if(_[1]-_[0]+1>=5)for(let r=_[0];r<=_[1];r++)y[r]=!0;return y}function he(c,y,_,r,p){let g=ee(c),x=(T,z)=>{if(T<0||z>g.length)return!1;let q=0;for(let wt=T;wt<z;wt++)g[wt]||q++;return q>=8},A=T=>{let z=(T[1]+1-T[0])*y;return x(T[0]-15,T[0])&&x(T[1]+1,T[1]+1+15)&&z>=150&&z<=1200},R=It(g,7);if(!_||!r)return R.filter(A);let B=p?R.filter(T=>T[1]-T[0]+1>=10):R,$=[];for(let T of He(B,_,r,y)){let z=B.filter(q=>q[0]>=T[0]&&q[1]<=T[1]);if(A(T)&&(!p||z.length===1||z.some(A)))$.push(T);else for(let q of z)A(q)&&$.push([q[0],q[1]])}return $}function He(c,y,_,r){let p=[];for(let g of c){let x=p[p.length-1];x&&(g[1]+1-x[0])*r<=1200&&We(x[1]+1,g[0],y,_)?x[1]=g[1]:p.push([g[0],g[1]])}return p}function We(c,y,_,r){let p=0;for(let g=c;g<y;g++)(_[g]||r[g])&&p++;return y-c<=29&&p>=y-c-7&&Ee(_,c,y)<=10&&Ee(r,c,y)<=12}function Ee(c,y,_){let r=0,p=0;for(let g=y;g<_;g++)r=c[g]?r+1:0,p=Math.max(p,r);return p}function Pe(c,y,_,r){let p=c,g=r?c.map(($,T)=>!$&&r[T]):null,x=r?c.map(($,T)=>$&&!r[T]):null,A=he(p,_,x,g,!0);if(r){p=new Array(c.length).fill(!1);let $=new Array(c.length).fill(!1);for(let T of A)for(let z=T[0];z<=T[1];z++)p[z]=c[z]&&r[z],$[z]=c[z]&&!r[z];A=he(p,_,$,g)}let R=ee(p),B=r?pe(c,r,A,y,_):[];return A.map($=>{let T=It(R.slice($[0],$[1]+1),0),z=ue(r?Te(T,$[0],c,r):T);return[y+($[0]+z[0])*_,y+($[0]+z[1]+1)*_]}).concat(B)}function ue(c){let y=0,_=c.length-1;for(;_>y&&c[_][1]-c[_][0]+1<10;)_--;for(;y<_&&c[y][1]-c[y][0]+1<10;)y++;return[c[y][0],c[_][1]]}function Te(c,y,_,r){let p=[];for(let g of c){let x=p[p.length-1];x&&!Ke(y+x[1]+1,y+g[0],_,r)?x[1]=g[1]:p.push([g[0],g[1]])}return p}function Ke(c,y,_,r){let p=0;for(let g=c;g<y;g++)if(!_[g]&&!r[g]||(p=r[g]?0:p+1,p>=5))return!0;return!1}function pe(c,y,_,r,p){let g=ee(c),x=(R,B)=>{if(R<0||B>g.length)return!1;let $=0;for(let T=R;T<B;T++)g[T]||$++;return $>=12},A=[];for(let R of he(y,p)){if(_.some(q=>q[0]<=R[1]&&R[0]<=q[1]))continue;let B=0;for(let q=R[0];q<=R[1];q++)c[q]&&B++;if(B<.5*(R[1]-R[0]+1))continue;let $=-1,T=-1;for(let q=R[0];q<=R[1];q++)g[q]&&($<0&&($=q),T=q+1);if($<0||(T-$)*p<150||!x($-15,$)||!x(T,T+15))continue;let z=ue(Te(It(g.slice(R[0],R[1]+1),0),R[0],c,y));A.push([r+(R[0]+z[0])*p,r+(R[0]+z[1]+1)*p])}return A}function dt(c,y){if(c===null)return y||[];if(y===null)return c;let _=[];for(let r of c)for(let p of y){let g=Math.max(r[0],p[0]),x=Math.min(r[1],p[1]);x-g<60||_.push([Math.abs(r[0]-p[0])<=90?p[0]:g,Math.abs(r[1]-p[1])<=90?p[1]:x])}return _}function St(c,y,_){let r=Math.floor(y*.22),p=Math.floor(_*.22),g=r-1,x=p-1,A=g*x,R=[[0,0],[y-r,0],[0,_-p],[y-r,_-p]],B=R.map(()=>new Uint8Array(A>0?c*A:0)),$=new Array(c).fill(!1),T=-1;function z(N,et){if(!(A<=0||N<0||N>=c||et.length<y*_)){for(let H=0;H<R.length;H++){let Z=R[H][0],Y=R[H][1],it=B[H],X=N*A;for(let L=0;L<x;L++){let W=(Y+L)*y+Z;for(let ut=0;ut<g;ut++){let zt=et[W];it[X++]=Math.min(255,Math.abs(et[W+1]-zt)+Math.abs(et[W+y]-zt)),W++}}}$[N]=!0}}function q(N,et,H){let Z=B[N],Y=new Uint8Array(A);for(let W=0;W<A;W++){H.fill(0);for(let Ye of et)H[Z[Ye*A+W]]++;let ut=0,zt=0;for(;ut+H[zt]<=et.length>>1;)ut+=H[zt++];Y[W]=zt}let it=Math.max(1,Array.from(Y).sort((W,ut)=>W-ut)[Math.floor(A*.92)]),X=[],L=0;for(let W=0;W<A;W++)Y[W]>=it&&(X.push(W),L+=Y[W]);return X.length===0?null:{corner:N,median:Y,mask:X,strength:L/X.length,whole:L}}function wt(N,et,H,Z){let Y=null;for(let it=N;it<et;it++){let X=q(it,H,Z);X!==null&&(Y===null||X.strength>Y.strength)&&(Y=X)}return Y}function ae(N,et){let H=B[N.corner],Z=new Float64Array(c),Y=[];for(let it of et){let X=it*A,L=0;for(let W of N.mask)L+=Math.min(H[X+W],N.median[W]);Z[it]=L/N.whole,Y.push(Z[it])}return Y.sort((it,X)=>it-X),N.score=Z,N.usual=Y[Y.length>>1],N}function bt(){let N=[];for(let L=0;L<c;L++)$[L]&&N.push(L);if(A<=0||N.length<30)return null;let et=new Int32Array(256),H=L=>L!==null&&L.strength>=25?L:null,Z=L=>L!==null&&L.strength>=30?L:null,Y=wt(2,B.length,N,et),it=T<0?H(wt(0,2,N,et)):T<2?q(T,N,et):null,X=it!==null?it:T<0?H(Y):q(T,N,et);return X===null?null:(T=X.corner,ae(X,N),X.lower=it!==null&&Z(Y)!==null?ae(Y,N):null,X)}function Pt(N){let et=R[N.corner][0],H=R[N.corner][1];return{width:y,points:N.mask.map(Z=>(H+Math.floor(Z/g))*y+et+Z%g),pattern:N.mask.map(Z=>N.median[Z]),whole:N.whole,usual:N.usual,strength:N.strength,lower:N.lower?Pt(N.lower):null,channel:N.corner<2}}function _e(){let N=bt();return N===null?null:Pt(N)}function ge(){let N=bt();return N===null?null:te(N.score,N.usual,$)}return{add:z,logo:_e,gone:ge,breaks:(N,et)=>{let H=bt();if(H===null)return null;let Z=H.lower?te(H.lower.score,H.lower.usual,$):null;return Pe(te(H.score,H.usual,$),N,et,Z)}}}function G(c){return c.lower?Object.assign({},c,{lower:null}):c}function Gt(c,y,_){let r=0;for(let p of y)Ot(c,p)>=.5*c.usual&&r++;return r>=_*y.length}function Ot(c,y){let _=0;for(let r=0;r<c.points.length;r++){let p=c.points[r],g=y[p];_+=Math.min(Math.abs(y[p+1]-g)+Math.abs(y[p+c.width]-g),c.pattern[r])}return _/c.whole}function Mt(c){let y=String(c).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let _ of y){let r;try{r=atob(_)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let p=g=>{if(g<0||g>=r.length)throw new RangeError("short");return r.charCodeAt(g)};try{if(p(13)===5&&!(p(18)&128))return(p(19)&128)!==0;for(let g=16;g+4<=r.length;g++){if(r.substr(g,4)!=="CUEI"||p(g-2)!==2)continue;let x=g+8;if(p(x)&128)continue;x++;let A=p(x);x++,A&128||(x+=1+6*p(x)),A&64&&(x+=5),x+=2+p(x+1);let R=p(x);if([34,48,50,52,54].indexOf(R)>=0)return!0;if([35,49,51,53,55].indexOf(R)>=0)return!1}}catch{return null}return null}return null}function mt(c){let y=[];if(c.some(_=>_.signalled))for(let _ of c)for(let r of _.marks){if(!r.opens)continue;let p=null;if(r.duration!==null)p=r.at+r.duration;else{let g=_.marks.filter(x=>x.at>r.at).map(x=>x.at);p=g.length>0?Math.min.apply(null,g):_.end}p!==null&&p>r.at&&y.push([r.at,p])}else{let _=r=>r.end-r.start;for(let r=1;r+1<c.length;r++){let p=c[r-1],g=c[r],x=c[r+1];if(p.end===null||g.end===null||x.end===null)continue;_(g)<10&&_(p)>=60&&_(p)<=420&&_(x)>=60&&_(x)<=420&&y.push([p.start,x.end])}if(y.length>0)for(let r=1;r+1<c.length;r++){let p=c[r-1],g=c[r],x=c[r+1];if(p.end===null||g.end===null)continue;_(g)>=60&&_(g)<=420&&_(p)>420&&(x.end===null||_(x)>420)&&y.push([g.start,g.end])}}return Ut(y,10)}function Ut(c,y){let _=[];for(let r of c.slice().sort((p,g)=>p[0]-g[0])){let p=_[_.length-1];p&&r[0]-p[1]<=y?p[1]=Math.max(p[1],r[1]):_.push([r[0],r[1]])}return _}let kt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},yt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},kt),Dt=10,Ae=20,Ft=.2,ie=6,fe=90,Vt=60,Rt=100,st=3,ne=65536,se=1e4;function Bt(c,y){return String.fromCharCode(c[y+4],c[y+5],c[y+6],c[y+7])}function re(c){let y=new DataView(c.buffer,c.byteOffset,c.byteLength),_=0;for(;c.length-_>=8;){let r=y.getUint32(_);if(r<8||_+r>ne)return null;if(Bt(c,_)==="moof")return _+r;_+=r}return null}function Ht(c,y,_,r){let p=[],g=_;for(;r-g>=8;){let x=y.getUint32(g);if(x<8||x>r-g)break;p.push({type:Bt(c,g),from:g+8,to:g+x}),g+=x}return p}function ht(c){let y=re(c);if(y===null||y>c.length)return null;let _=new DataView(c.buffer,c.byteOffset,c.byteLength),r=Ht(c,_,0,y).pop();if(!r||r.type!=="moof")return null;let p=Ht(c,_,r.from,r.to).filter(A=>A.type==="traf")[0];if(!p)return null;let g=[],x=-1;for(let A of Ht(c,_,p.from,p.to)){if(A.type!=="tfhd"&&A.type!=="trun")continue;let R=A.from;if(A.to-R<8)return null;let B=_.getUint32(R)&16777215;if(A.type==="tfhd"){let $=R+8;if(B&1&&($+=8),B&2&&($+=4),B&8&&($+=4),B&16){if($+4>A.to)return null;x=_.getUint32($)}}else{let $=_.getUint32(R+4),T=((B&256?1:0)+(B&512?1:0)+(B&1024?1:0)+(B&2048?1:0))*4,z=R+8+(B&1?4:0)+(B&4?4:0);if($>se||z+$*T>A.to||!(B&512)&&x<0)return null;for(let q=0;q<$;q++)g.push(B&512?_.getUint32(z+(B&256?4:0)):x),z+=T}}return g}function $t(c,y,_,r){let p=[],g=0,x=0;for(let A=0;A<c.length;A++){let R=c[A];if(R>=0&&R<r.tiny){g++,x+=R;continue}g>=Dt&&g<=Ae&&x<=r.mean*g&&R>r.key&&p.push(y+A*_),g=0,x=0}return p}function xt(c){let y=[];for(let r of c.slice().sort((p,g)=>p-g)){let p=y[y.length-1];p&&r-p[p.length-1]<=Ft||(p&&r-p[p.length-1]<=Vt?p.push(r):y.push([r]))}let _=[];for(let r=0;r<y.length;r++){let p=y[r],g=y[r+1],x=_[_.length-1];x&&!(x.length>=st&&p[0]-x[x.length-1]<=Rt)&&(x=null),x&&p.length>=st?x.push(...p):x&&g&&g.length>=st&&g[0]-p[p.length-1]<=Rt?(x.push(...p,...g),r++):_.push(p)}return _.filter(r=>r.length>=ie&&r[r.length-1]-r[0]>=fe).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function oe(c,y){let _=y.filter(r=>r[0]<c[1]&&r[1]>c[1])[0];return _?[c[0],_[1]]:c}function Ce(c,y){let _=y.filter(r=>r.first!==void 0&&r[0]<c[1]&&r[1]>c[0]).map(r=>r.first);return _.length>0?Math.max(c[0],Math.min.apply(null,_)):c[0]}function Et(c,y){return y.filter(_=>_[0]<c[1]&&_[1]>c[1]).reduce((_,r)=>Math.max(_,r[1]),c[1])}return{runs:It,captionBreaks:Ve,gone:te,solid:ee,logoBreaks:Pe,combine:dt,track:St,score:Ot,alone:G,seenIn:Gt,opens:Mt,markedBreaks:mt,merge:Ut,moofEnd:re,frameSizes:ht,separatorEnds:$t,separatedBreaks:xt,reachSeparated:oe,offeredFrom:Ce,askedEnd:Et,BLACKS:kt,PLAYED:yt,SEP_WIDE_GAP_S:Rt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function zi(h){let _t=U.LOGO_MAX_S+160,gt=_t+120,ct=3,je=4096,At=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),qe=6,Ge=2,Ct=480,gi=20,mi=20,It=5,Ve=30,te=1,ee=8,he=60,He=4,We=3e4,Ee=4e3,Pe=150,ue=1e4,Te=5*60*1e3,Ke=10,pe=2e4,dt=240,St=135,G=0,Gt=null,Ot=!1,Mt=null,mt=null,Ut=[],kt=[],yt="none",Dt=null,Ae=0,Ft=new Map,ie=[],fe=0,Vt="none",Rt=[],st=null,ne="none",se=-1/0,Bt=0,re=new Map,Ht=null,ht=new Map,$t=new Map,xt=new Map,oe=0,Ce=0,Et=null,c=!1,y=null,_=!1,r="none",p=[],g=0,x=new Map,A=new Map,R=[],B=0,$="",T=!1,z=[],q=-1/0,wt=0,ae=new Map,bt=[],Pt=null,_e=0,ge=0;function N(o){let a=String(o).indexOf("?");return a<0?String(o):String(o).slice(0,a)}function et(o,a){try{let u=o&&o.contentId,d=!!h.isLive(),f=u?N(u):null;Mt=u||null;let b=a&&a.live_thumbnails_url;mt=d&&typeof b=="string"&&b.indexOf("https://")===0?b.replace(/\/+$/,""):null,_=d&&!!(a&&a.separated_breaks===!0);let v=!d&&!!(a&&a.recording)&&f!==null;if(f!==null&&f===Gt&&d===Ot){v&&/^error/.test(yt)&&(Dt={url:Mt,name:Gt,mine:G});return}G++,Gt=f,Ot=d,Et=null,c=h.show(!1),Ut=[],kt=[],yt=v?"waiting":"none",ie=[],fe=0,Vt="none",Rt=[],st=null,ne="none",se=-1/0,Bt=0,Ht=null,ht=new Map,$t=new Map,xt=new Map,r=_?"waiting":"none",p=[],g=0,x=new Map,A=new Map,R=[],B=0,$="",T=!1,z=[],q=-1/0,wt=0,ae=new Map,bt=[],Pt=null,_e=0,ge=0,Dt=v?{url:Mt,name:Gt,mine:G}:null,Ae=0}catch{yt="error"}}function H(o,a,u){let d=new Array(o.length),f=0,b=async()=>{for(;f<o.length;){let w=f++;d[w]=await u(o[w],w)}},v=[];for(let w=0;w<Math.min(a,o.length);w++)v.push(b());return Promise.all(v).then(()=>d)}async function Z(o){let a=new AbortController,u=setTimeout(()=>a.abort(),pe);try{let d=await fetch(o,{credentials:"omit",signal:a.signal});if(!d.ok)throw new Error("http "+d.status);return await d.text()}finally{clearTimeout(u)}}function Y(o,a,u){return new Promise(d=>{let f=new Image,b=setTimeout(()=>{f.onload=null,f.onerror=null,d(null)},pe);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(b);try{y===null&&(y=document.createElement("canvas")),(y.width!==a||y.height!==u)&&(y.width=a,y.height=u);let v=y.getContext("2d",{willReadFrequently:!0});v.drawImage(f,0,0,a,u),d(v.getImageData(0,0,a,u).data)}catch{d(null)}},f.onerror=()=>{clearTimeout(b),d(null)},f.src=o})}function it(o,a,u){let d=new Uint8Array(dt*St),f=0;for(let b=0;b<St;b++){let v=(b*a+u)*4;for(let w=0;w<dt;w++)d[f++]=o[v]*77+o[v+1]*150+o[v+2]*29>>8,v+=4}return d}function X(o){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(o||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function L(o,a){let u=[];for(let d=o.firstElementChild;d;d=d.nextElementSibling)d.localName===a&&u.push(d);return u}function W(o,a){let u=L(o,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),a).href:a}function ut(o,a,u,d){let f=d||L(o,"Representation")[0];if(!f)return[];let b=L(o,"SegmentTemplate")[0]||L(f,"SegmentTemplate")[0],v=b&&b.getAttribute("media");if(!v)return[];let w=Number(b.getAttribute("timescale")||1),S=Number(b.getAttribute("presentationTimeOffset")||0),C=(j,nt,tt)=>j.replace(new RegExp("\\$"+nt+"(?:%0(\\d+)d)?\\$","g"),(pt,Wt)=>Wt?String(tt).padStart(Number(Wt),"0"):String(tt)),I=(j,nt)=>new URL(C(C(v.split("$RepresentationID$").join(f.getAttribute("id")),"Time",j),"Number",nt),a).href,D=[],K=L(b,"SegmentTimeline")[0];if(K){let j=0,nt=Number(b.getAttribute("startNumber")||1),tt=L(K,"S");for(let pt=0;pt<tt.length;pt++){let Wt=tt[pt];Wt.getAttribute("t")!==null&&(j=Number(Wt.getAttribute("t")));let Me=Number(Wt.getAttribute("d")),Re=Number(Wt.getAttribute("r")||0);if(!(Me>0))return[];if(Re<0){let me=pt+1<tt.length?tt[pt+1].getAttribute("t"):null,an=me!==null?Number(me):u*w+S;Re=Math.ceil((an-j)/Me)-1}if(!(Re>=0))return[];for(let me=0;me<=Re;me++)if(D.push({time:(j-S)/w,duration:Me/w,url:I(j,nt)}),j+=Me,nt++,D.length>ue)return[]}return D}let Q=Number(b.getAttribute("duration"))/w,P=Number(b.getAttribute("startNumber")||1);if(!(Q>0))return[];let V=0;b.getAttribute("eptDelta")!==null?V=Number(b.getAttribute("eptDelta"))/w:V=(P-1)*Q-S/w,V<0&&-V<Q||(V=0);let M=b.getAttribute("endNumber")!==null?Number(b.getAttribute("endNumber")):P+Math.ceil((u-V)/Q)-1;if(!(M>=P)||M-P+1>ue)return[];for(let j=P;j<=M;j++)D.push({time:(j-P)*Q+V,duration:Q,url:I("",j)});return D}async function zt(o,a){if(o.length===0)return null;let u=/<p\b[^>]*>([\s\S]*?)<\/p>/g,d=0,f=await H(o,4,async b=>{if(a!==G)return!0;try{let v=await Z(b.url).catch(()=>Z(b.url)),w;for(u.lastIndex=0;(w=u.exec(v))!==null;)if(w[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return d++,!0}});if(a!==G)throw new Error("superseded");if(d*20>f.length)throw new Error("captions unread");return U.captionBreaks(f,o[0].time,o[0].duration)}async function Ye(o,a,u,d){if(o.length===0||o.length>Pe||u!==1||!(a>0))return null;let f=a,b=U.track(o.length*f,dt,St),v=async I=>(await H(I,1,async K=>{if(d!==G)return!1;let Q=await Y(o[K].url,a*dt,St);if(Q===null&&d===G&&(Q=await Y(o[K].url,a*dt,St)),Q===null)return!1;for(let P=0;P<f;P++)b.add(K*f+P,it(Q,a*dt,P*dt));return!0})).every(K=>K),w=o.map((I,D)=>D);if(!await v(w.filter(I=>I%2===0)))throw new Error("thumbnails unread");let S=b.gone();if(S===null)return null;let C=I=>{if(I<0||I>=o.length)return!1;for(let D=I*f;D<(I+1)*f;D++)if(S[D])return!0;return!1};if(!await v(w.filter(I=>I%2===1&&(C(I-1)||C(I+1)))))throw new Error("thumbnails unread");return b.breaks(o[0].time,o[0].duration/f)}async function Gi(o,a,u){if(Ft.has(a)){let d=Ft.get(a);Ut=d.breaks,kt=d.separated||[],yt="known",d.separated===null&&await yi(d,u);return}yt="searching";try{let d=new DOMParser().parseFromString(await Z(o),"application/xml").documentElement,f=d?L(d,"Period"):[],b=d?X(d.getAttribute("mediaPresentationDuration")):NaN;if(d&&(d.getAttribute("type")==="dynamic"||!(b>0)))throw new Error("not whole yet");if(!d||f.length!==1){u===G&&(yt="not a recording");return}let v=W(f[0],W(d,o)),w=null,S=null;for(let D of L(f[0],"AdaptationSet")){let K=L(D,"Representation")[0],Q=D.getAttribute("mimeType")||K&&K.getAttribute("mimeType")||"",P=D.getAttribute("contentType")||Q.split("/")[0];if(P==="text"&&w===null)w=await zt(ut(D,v,b),u);else if(P==="image"&&S===null){let V=L(D,"EssentialProperty").concat(K?L(K,"EssentialProperty"):[]).filter(j=>/thumbnail_tile$/.test(j.getAttribute("schemeIdUri")||""))[0],M=/^(\d+)x(\d+)$/.exec(V&&V.getAttribute("value")||"");M&&(S=await Ye(ut(D,v,b),Number(M[1]),Number(M[2]),u))}if(u!==G)return}let C=U.combine(w,S).filter(D=>D[0]>0&&D[1]<b),I={breaks:C,separated:null,period:f[0],base:v,total:b};if(Ft.set(a,I),Ft.size>20&&Ft.delete(Ft.keys().next().value),u!==G)return;Ut=C,yt="found "+C.length+" (captions "+(w===null?"none":w.length)+", logo "+(S===null?"none":S.length)+")",await yi(I,u)}catch(d){u===G&&(yt="error: "+String(d&&d.message).slice(0,40),setTimeout(()=>{u===G&&/^error/.test(yt)&&(Dt={url:o,name:a,mine:u})},Te*2**Math.min(Ae++,12)))}}async function yi(o,a){if(o.breaks.length===0){o.separated=[];return}let u=await Vi(o.period,o.base,o.total,o.breaks,a);u!==null&&(o.separated=u,a===G&&(kt=u))}async function Vi(o,a,u,d,f){let b=[];Qe(o).forEach((P,V)=>{for(let M of ut(P.set,W(P.rep,W(P.set,a)),u,P.rep))b.push({time:M.time,duration:M.duration,url:M.url,height:V})});let v=new Map,w=U.SEP_WIDE_GAP_S,S=d.map(P=>[Math.max(0,P[0]-w),Math.min(u,P[1]+w)]),C=()=>{let P=[];return v.forEach(V=>{typeof V!="string"&&P.push(...V)}),P};for(;;){let P=[];b.forEach((M,j)=>{!v.has(j)&&(!T||M.height===At)&&S.some(nt=>M.time+M.duration>nt[0]&&M.time<nt[1])&&P.push(j)});for(let M=0;M<ct&&P.length>0;M++){let j=await H(P,T?Ge:qe,tt=>f===G?vi(b[tt]):"stopped");if(f!==G)return null;let nt=await xi(P.map(tt=>b[tt]),j);if(f!==G)return null;if(nt){T=!0,P=P.filter(tt=>b[tt].height===At),M=-1;continue}P.forEach((tt,pt)=>v.set(tt,j[pt])),P=P.filter((tt,pt)=>typeof j[pt]=="string")}let V=bi(S,C(),0,u);if(V.every((M,j)=>M[0]===S[j][0]&&M[1]===S[j][1]))break;S=V}let I=Array.from(v.entries()).filter(([P])=>!T||b[P].height===At);if(I.length===0)return null;let D=I.filter(([,P])=>typeof P=="string").length,K=C();if(r="segments "+I.length+(T?" whole "+At+"p":"")+", blacks "+K.length+(D>0?", failed "+D:""),D*Ke>I.length)return null;let Q=U.separatedBreaks(K).filter(P=>d.some(V=>V[0]<=P[0]&&P[1]<=V[1]));return r+=", breaks "+Q.length,Q}function bi(o,a,u,d){let f=U.SEP_WIDE_GAP_S,b=v=>a.some(w=>w>v-f&&w<v+f);return o.map(v=>[v[0]>u&&b(v[0])?Math.max(u,v[0]-f):v[0],v[1]<d&&b(v[1])?Math.min(d,v[1]+f):v[1]])}function Hi(o,a,u,d,f){let b=U.SEP_WIDE_GAP_S,v=o.slice();d?v.push([u-Ct,u+b]):a===null&&!f&&v.push([u-Ct,u+Ct]);for(let S of a||[])v.some(C=>S>=C[0]&&S<=C[1])||v.push([S-b,S+b]);v.sort((S,C)=>S[0]-C[0]);let w=[];for(let S of v){let C=w[w.length-1];C&&S[0]<=C[1]?C[1]=Math.max(C[1],S[1]):w.push([S[0],S[1]])}return w.filter(S=>S[1]>=u-2*Ct)}async function Wi(o){try{let a=new DOMParser().parseFromString(await Z(Mt),"application/xml").documentElement;if(!a||o!==G)return;let u=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){Vt="no start time";return}let d=L(a,"Period"),f=d.map(w=>X(w.getAttribute("start"))),b=null,v=d.map((w,S)=>{let C=isFinite(f[S])?u+f[S]:b!==null?b:u,I=X(w.getAttribute("duration")),D=isFinite(I)?C+I:S+1<f.length&&isFinite(f[S+1])?u+f[S+1]:null,K=L(w,"EventStream").filter(P=>(P.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),Q=[];for(let P of K){let V=Number(P.getAttribute("timescale")||1),M=Number(P.getAttribute("presentationTimeOffset")||0);for(let j of L(P,"Event")){let nt=U.opens(new XMLSerializer().serializeToString(j));if(nt===null)continue;let tt=Number(j.getAttribute("duration")||0)/V;Q.push({at:C+(Number(j.getAttribute("presentationTime")||0)-M)/V,duration:tt>0?tt:null,opens:nt})}}return b=D,{start:C,end:D,marks:Q,signalled:K.length>0}});ie=U.markedBreaks(v),Vt="periods "+d.length+", breaks "+ie.length,_&&(p=Ki(a,u),ae=Yi(a,u,p),g=Date.now()/1e3)}catch(a){o===G&&(Vt="error: "+String(a&&a.message).slice(0,40))}}function Ki(o,a){let u=[],d=Date.now()/1e3,f=W(o,Mt);for(let b of L(o,"Period")){let v=a+(X(b.getAttribute("start"))||0);Qe(b).forEach((w,S)=>{let C=L(w.set,"SegmentTemplate")[0]||L(w.rep,"SegmentTemplate")[0];if(!C||!L(C,"SegmentTimeline")[0])return;let I=W(w.rep,W(w.set,W(b,f)));for(let D of ut(w.set,I,d-v,w.rep)){let K=v+D.time;u.push({time:K,duration:D.duration,url:D.url,height:S,key:S+" "+K})}})}return u}function Yi(o,a,u){let d=new Map(u.map(v=>[Xe(v.url),v])),f=Date.now()/1e3,b=W(o,Mt);for(let v of L(o,"Period")){let w=a+(X(v.getAttribute("start"))||0),S=new Set(Array.from(Qe(v).values()).map(C=>C.rep));for(let C of L(v,"AdaptationSet"))if(!(C.getAttribute("contentType")!=="video"&&!/^video\//.test(C.getAttribute("mimeType")||"")))for(let I of L(C,"Representation")){let D=Number(I.getAttribute("height")||C.getAttribute("height"));if(!U.PLAYED[D]||S.has(I))continue;let K=L(C,"SegmentTemplate")[0]||L(I,"SegmentTemplate")[0];if(!K||!L(K,"SegmentTimeline")[0])continue;let Q=W(I,W(C,W(v,b)));for(let P of ut(C,Q,f-w,I))d.set(Xe(P.url),{time:w+P.time,duration:P.duration,height:D})}}return d}function Xe(o){let a=N(o);return a.slice(a.lastIndexOf("/")+1)}function Qe(o){let a=new Map;for(let u of L(o,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let d of L(u,"Representation")){let f=Number(d.getAttribute("bandwidth")),b=Number(d.getAttribute("height")||u.getAttribute("height"));if(!(f>0)||!U.BLACKS[b])continue;let v=a.get(b);(!v||f<Number(v.rep.getAttribute("bandwidth")))&&a.set(b,{set:u,rep:d})}return a}async function Ie(o,a){let u=new AbortController,d=setTimeout(()=>u.abort(),pe);try{let f={credentials:"omit",signal:u.signal};a!==null&&(f.headers={Range:"bytes=0-"+(a-1)});let b=await fetch(o,f);if(!b.ok)return"http "+b.status;let v=new Uint8Array(await b.arrayBuffer());return a!==null&&v.length>a?v.subarray(0,a):v}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(d)}}async function vi(o){let a=await Ie(o.url,T?null:je);if(typeof a=="string")return a;let u=U.moofEnd(a);if(u===null)return"no header";if(u>a.length&&(a=await Ie(o.url,u)),typeof a=="string")return a;let d=U.frameSizes(a);return d===null||d.length===0?"no frames":U.separatorEnds(d,o.time,o.duration/d.length,U.BLACKS[o.height])}async function xi(o,a){if(T||o.length===0||!a.every(b=>b==="TypeError"))return!1;let u=o.filter(b=>b.height===At).pop(),d=u?await Ie(u.url,null):"none",f=typeof d=="string"?d:await Ie(u.url,je);return typeof d!="string"&&f==="TypeError"}function Xi(o){if(o===void 0)return!1;let a=o.times-ct;return a<0||a<He&&Date.now()/1e3-o.at>=he*2**a}function Qi(o,a){try{if(!_||!a)return;let u=ae.get(Xe(o));if(!u)return;let d=U.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(d===null||d.length===0)return;for(let f of U.separatorEnds(d,u.time,u.duration/d.length,U.PLAYED[u.height]))z.push(f);q=Math.max(q,u.time+u.duration),wt++,z=z.filter(f=>f>=q-2*Ct)}catch{}}async function Ji(o,a,u,d){let f=o-Ct,v=p.reduce((P,V)=>Math.max(P,V.time+V.duration),-1/0)+(Date.now()/1e3-g)-ee,w=Math.min(a-te,v,o+Ct),S=u,I=(Pt===null||o<Pt-It||o>Pt+(S-_e)+It)&&!(Pt!==null&&o>=Pt-Ve&&o<q);Pt=o,_e=S,I&&(q=-1/0,ge=S),bt=Hi(bt,q>=o+gi?z:null,o,I,S-ge<mi);let D=()=>{let P=[];for(let V of x.values())for(let M of V.ends)P.push(M);return P},K=new Set;for(;;){let P=p.filter(M=>(!T||M.height===At)&&M.time+M.duration>f&&M.time<w&&!K.has(M.key)&&bt.some(j=>M.time+M.duration>j[0]&&M.time<j[1])&&(!x.has(M.key)||Xi(A.get(M.key))));if(P.forEach(M=>K.add(M.key)),P.length>0){let M=await H(P,T?Ge:qe,vi);if(d!==G)return;let j=await xi(P,M);if(d!==G)return;if(j){T=!0,B+=P.length,$="TypeError",r="segments "+x.size+", whole "+At+"p next, failed "+B+" ("+$+")";return}P.forEach((nt,tt)=>{let pt=typeof M[tt]=="string";pt?(A.set(nt.key,{times:(A.has(nt.key)?A.get(nt.key).times:0)+1,at:Date.now()/1e3}),B++,$=M[tt]):A.delete(nt.key),x.set(nt.key,{time:nt.time,ends:pt?[]:M[tt]})})}let V=bi(bt,D(),f,w);if(V.every((M,j)=>M[0]===bt[j][0]&&M[1]===bt[j][1]))break;bt=V}for(let P of Array.from(x.keys()))x.get(P).time>=o-2*Ct||(x.delete(P),A.delete(P));let Q=D();R=U.separatedBreaks(Q),r="segments "+x.size+(T?" whole "+At+"p":"")+", blacks "+Q.length+", breaks "+R.length+(B>0?", failed "+B+" ("+$+")":"")+(wt>0?", played "+wt:"")}async function Je(o,a,u){let d=[];for(let w=o;w<=a;w+=4)(!ht.has(w)||xt.has(w)&&xt.get(w)<ct)&&d.push(w);if(d.length===0)return;let f=st,b=mt,v=await H(d,4,async w=>{if(u!==G)return null;let S=await Y(b+"/"+w,dt,St);if(S===null)return null;let C=it(S,dt,0);return[U.score(f,C),f.lower?U.score(f.lower,C):null]});u!==G||f!==st||d.forEach((w,S)=>{v[S]===null?xt.set(w,(xt.get(w)||0)+1):xt.delete(w),ht.set(w,v[S]===null?f.usual:v[S][0]),f.lower&&$t.set(w,v[S]===null?f.lower.usual:v[S][1])})}async function wi(o,a){let u=mt;return(await H(o,4,async d=>{if(a!==G)return null;let f=await Y(u+"/"+d,dt,St);return f===null?null:it(f,dt,0)})).filter(d=>d!==null)}function Si(o){if(o.length===0)return null;let a=U.track(o.length,dt,St);return o.forEach((u,d)=>a.add(d,u)),a.logo()}async function Zi(o,a,u){let d=[];for(let w=o-1200;w<=Math.min(a,o+1200);w+=28)d.push(w);let f=await wi(d,u);if(u!==G)return;if(f.length===0){ki(o);return}let b=Si(f);b!==null&&b.channel&&re.set(mt,U.alone(b));let v=null;if(b===null){let w=re.get(mt);if(w&&U.seenIn(w,f,.4))v=w;else if(Ht!==mt){let S=await tn(o,u);if(u!==G)return;S!==null&&(re.set(mt,S),U.seenIn(S,f,.4)&&(v=S))}}se=o,st=v||b,ht=new Map,$t=new Map,xt=new Map,ne=st===null?"none in "+f.length+" pictures":"strength "+Math.round(st.strength)+(st.lower?", lower one "+Math.round(st.lower.strength):"")+(v!==null?", kept":""),st===null?ki(o):Bt=0}function ki(o){se=o-900+Math.min(900,120*2**Bt),120*2**Bt<900&&Bt++}async function tn(o,a){let u=null;for(let d=0;d<3;d++){let f=o-1200-d*2*1200,b=[];for(let S=f-2*1200;S<f;S+=28)b.push(S);let v=await wi(b,a);if(a!==G)return null;if(v.length===0){if(d===0)return null;break}let w=Si(v);if(w!==null&&w.channel){u=U.alone(w);break}}return Ht=mt,u}function Ei(o){let a=o;for(;ht.has(a-4);)a-=4;let u=[],d=[];for(let b=a;ht.has(b);b+=4)u.push(ht.get(b)),st.lower&&d.push($t.has(b)?$t.get(b):st.lower.usual);let f=u.map(()=>!0);return{first:a,gone:U.gone(u,st.usual,f),lowerGone:st.lower?U.gone(d,st.lower.usual,f):null}}async function en(o,a,u){let d=Math.floor(o/4)*4,f=Math.floor((a-12)/4)*4;if(d>f)return;let b=Math.abs(d-se),v=Rt.some(S=>S[0]<=d&&d<=S[1])&&b<=900+U.LOGO_MAX_S;if(b>900&&!v&&await Zi(d,f,u),st===null||u!==G)return;await Je(d-64,Math.min(f,d+88),u);for(let S=0;S<4;S++){if(u!==G||!ht.has(d))return;let C=Ei(d),I=C.gone.length,D=C.first+I*4,K=U.runs(U.solid(C.gone),U.BRIDGE).concat(C.lowerGone?U.runs(U.solid(C.lowerGone),U.BRIDGE):[]),Q=K.some(M=>M[1]+U.AROUND>=I&&(I-M[0])*4<=_t),P=(d-C.first)/4,V=K.some(M=>M[0]<U.AROUND&&M[1]>=P&&(M[1]+1)*4<=_t);if(Q&&D<=f)await Je(D,Math.min(f,D+120),u);else if(V&&C.first>d-_t)await Je(C.first-120,C.first-4,u);else break}if(u!==G||st===null||!ht.has(d))return;let w=Ei(d);Rt=U.logoBreaks(w.gone,w.first,4,w.lowerGone);for(let S of Array.from(ht.keys()))S<d-gt&&ht.delete(S);for(let S of Array.from($t.keys()))S<d-gt&&$t.delete(S);for(let S of Array.from(xt.keys()))S<d-gt&&xt.delete(S)}function Ze(){let o=h.liveRange(),a=h.currentTime();if(!o||typeof a!="number"||!isFinite(a)||!isFinite(o.end))return null;let u=h.absoluteTime(a),d=h.absoluteTime(o.end),f=Date.now()/1e3;return typeof u!="number"||typeof d!="number"||!(u>f-86400&&u<f+600)||!(d>=u)?null:{at:u,end:d,wall:f}}async function nn(o){if(oe!==o){oe=o;try{let a=Ze();if(a===null||a.end-a.at<=60)return;Date.now()-fe>=We&&Mt&&(fe=Date.now(),await Wi(o)),_&&o===G&&await Ji(a.at,a.end,a.wall,o),mt!==null&&o===G&&await en(a.at,a.end,o)}catch(a){ne="error: "+String(a&&a.message).slice(0,40)}finally{oe===o&&(oe=0)}}}function sn(){let o=null;try{let a=h.state();if(Gt!==null&&(a==="playing"||a==="paused")){let u=h.currentTime();if(Dt!==null&&a==="playing"){let f=Dt;Dt=null,f.mine===G&&Gi(f.url,f.name,f.mine)}let d=f=>[f[0],f[1]-32];if(Ot){if(!h.joining()){let f=Ze();if(f!==null){let b=I=>f.at>=I[0]&&f.at<I[1]-1&&I[1]<=f.end-2,v=Rt.map(I=>[U.offeredFrom(I,R),U.reachSeparated(d(I),R)[1]]),w=R.filter(b)[0],S=v.filter(I=>I[1]<=f.end-2),C=ie.filter(b)[0]||w&&[w[0],U.askedEnd(w,S)]||v.filter(b)[0];if(C){let I=h.mediaTime(C[1]);typeof I=="number"&&isFinite(I)&&I>u&&(o=I)}}Date.now()-Ce>=Ee&&(Ce=Date.now(),nn(G))}}else{let f=S=>u>=S[0]&&u<S[1]-1,b=kt.filter(f)[0],v=Ut.map(S=>[U.offeredFrom(S,kt),U.reachSeparated(d(S),kt)[1]]),w=b?[b[0],U.askedEnd(b,v)]:v.filter(f)[0];w&&(o=w[1])}}}catch{o=null}Et=o,c=h.show(Et!==null)}function rn(){if(Et===null||!c)return!1;let o=Et;return Et=null,c=h.show(!1),h.seek(o),!0}function on(){let o={live:Ot,offered:Et!==null,skip_to:Et};if(Ot){o.marked=Vt,o.logo=mt===null?"no pictures":ne,o.found=Rt.length,_&&(o.separators=r);try{let a=Ze();o.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{o.clock="error"}}else o.recording=yt,o.breaks=Ut.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.separators=r,o.separated=kt.map(a=>[Math.round(a[0]),Math.round(a[1])]);return o}return{load:et,tick:sn,skip:rn,report:on,played:Qi}}var qi="0.1.22";function bn(){let h=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(h),e=/wv|WebView/i.test(h)||window.navigator.standalone===!0;return t||e}var vn={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ji(h){if(!h)return"Inconnu";let t=h.toLowerCase();return vn[t]||h.toUpperCase()}function ze(h){let t=h.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let i=e,n=e.length%4;n&&(i+="=".repeat(4-n));let s=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(s)}catch{return null}}var _i=class extends Zt{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Fi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=bn(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${qi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(i=>this._parseChannel(i)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(i&&i.children){let n=i.children.filter(s=>s.media_content_id.startsWith("cast:")).map(s=>({mediaContentId:s.media_content_id,title:s.title}));this._castTargets=n,this._isMobile&&n.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=n[0].mediaContentId),console.log(`[Molotov Panel] Found ${n.length} cast targets`)}}catch(i){console.error("[Molotov Panel] Failed to fetch cast targets:",i),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});i&&i.children?(this._recordings=i.children.map(n=>{let s=ze(n.media_content_id);return{mediaContentId:n.media_content_id,title:n.title,thumbnail:n.thumbnail,description:s?.desc||null,isFolder:!!s?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(i){console.error("[Molotov Panel] Failed to load recordings:",i),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(i=>i.isFolder);e.length>0&&(await Promise.all(e.map(i=>this._fetchRecordingEpisodes(i))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let i=new Map;for(let s of e.children){if(!s.media_content_id.startsWith("tonight_program:"))continue;let l=s.media_content_id.split(":");if(l.length<6)continue;let m=l[1],E=decodeURIComponent(l[2]),O=decodeURIComponent(l[3]),J=parseInt(l[4])*1e3,F=parseInt(l[5])*1e3,ot=l.length>6?decodeURIComponent(l.slice(6).join(":")):"",rt=s.title;rt.startsWith("\u{1F534} ")&&(rt=rt.substring(3));let at=rt.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);at&&(rt=at[1]);let lt={mediaContentId:s.media_content_id,title:rt,thumbnail:s.thumbnail,start:J,end:F,description:ot};i.has(m)||i.set(m,{id:m,name:E,thumbnail:O,programs:[]}),i.get(m).programs.push(lt)}let n=Array.from(i.values());for(let s of n)s.programs.sort((l,m)=>l.start-m.start);this._tonightChannels=n,console.log(`[Molotov Panel] Loaded tonight EPG for ${n.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedRecordings[i]){this._expandedRecordings={...this._expandedRecordings,[i]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[i]||await this._fetchRecordingEpisodes(e);let n=this._recordingEpisodes[i]||[];if(n.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(n.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(n[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[i]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=t.mediaContentId;i.startsWith("recording:")&&(i=i.substring(10));let n=this._buildPlayMediaId(`replay:${i}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"recording"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._recordingEpisodes={...this._recordingEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch recording episodes:",n),this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording episode failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let i=e[1],n=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return n?`cast:${i}:${n}:${t}`:`cast:${i}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let i=ze(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:i?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[i,n]=e.split("|"),s=null;if(n)try{let rt=n,at=n.length%4;at&&(rt+="=".repeat(4-at)),s=decodeURIComponent(escape(atob(rt.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let l=i.split(":"),m,E,O;l[0]==="program"?(m=l[1],E=l[2]?parseInt(l[2])*1e3:null,O=l[3]?parseInt(l[3])*1e3:null):l[0]==="live"&&(m=l[1]);let J=t.title.split(" - "),F=J[0],ot=J.slice(1).join(" - ")||"Direct";return{id:m,name:F,thumbnail:t.thumbnail,mediaContentId:i,currentProgram:{title:ot,description:s,start:E,end:O},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let i=e.id;if(this._expandedChannels[i]){this._expandedChannels={...this._expandedChannels,[i]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[i]:!0},this._channelPrograms[i]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let i=t.id;this._loadingPrograms={...this._loadingPrograms,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${i}`,media_content_type:"channel"});if(n&&n.children){let s=n.children.filter(l=>l.media_content_id.startsWith("replay:")).map(l=>this._parseReplayItem(l,t));this._channelPrograms={...this._channelPrograms,[i]:s}}}catch(n){console.error("[Molotov Panel] Failed to fetch channel replays:",n),this._channelPrograms={...this._channelPrograms,[i]:[]}}this._loadingPrograms={...this._loadingPrograms,[i]:!1},this.requestUpdate()}_parseReplayItem(t,e){let i=ze(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:i?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play replay failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let i=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(i!==this._searchToken)return;if(n&&n.children){let s=n.children.filter(m=>m.media_content_id.startsWith("search_result:")).map(m=>this._parseSearchResult(m)),l=await this._filterResultsWithEpisodes(s,e,i);if(i!==this._searchToken)return;this._searchResults=l,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(n){if(i!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",n),this._searchResults=[]}i===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,i){let n=t.map(async l=>{try{let m=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:l.mediaContentId,media_content_type:"search_result"});if(m&&m.children){let E=this._parseEpisodeChildren(m.children);if(E.length>0)return(i===void 0||i===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[l.mediaContentId]:E}),l}return null}catch(m){return console.error(`[Molotov Panel] Failed to check episodes for "${l.title}":`,m),null}});return(await Promise.all(n)).filter(l=>l!==null)}_parseSearchResult(t){let e=ze(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedResults[i]){this._expandedResults={...this._expandedResults,[i]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[i]:!0},this._resultEpisodes[i]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"search_result"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._resultEpisodes={...this._resultEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch episodes:",n),this._resultEpisodes={...this._resultEpisodes,[i]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[i]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,i,n){for(let s of Object.values(i)){let l=s.findIndex(m=>m.mediaContentId===t.mediaContentId);if(l!==-1){this._episodePlaylist=s,this._episodeIndex=l,this._episodeParentTitle=e,this._episodeIsRecording=n;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play episode failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],n=(e.attributes.local_streams||{})[this._sessionId];if(n&&n.url&&this._localPlaybackInitiated){let s=n.url,l=n.drm,m=n.selected_track;if(!this._playing||this._currentStreamUrl!==s){this._currentStreamUrl=s,this._streamData={url:s,drm:l,selectedTrack:m,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:n.live_thumbnails_url,recording:n.recording,separated_breaks:n.separated_breaks}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let E=this._selectedChannel;E?.currentProgram?.start&&E?.currentProgram?.end?(this._isLive=!0,this._programStart=E.currentProgram.start,this._programEnd=E.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let s=e.attributes.active_casts,l=e.attributes.cast_target;this._activeCasts=s,this._focusedCastHost=l||null;let m=l?s[l]?.skip_to:null;this._castSkipTo=typeof m=="number"?m:null,(!this._castPlaying||this._castTarget!==l)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=l,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",l,"total casts:",Object.keys(s).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let i=this._streamData.drm;i&&i.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:i.license_url,httpRequestHeaders:i.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=zi(this._adSkipEnv(t,e));let n=this._streamData.selectedTrack,s="fr";n?.track_audio&&(s=n.track_audio),e.setInitialMediaSettingsFor("audio",{lang:s}),n?.track_text&&e.setInitialMediaSettingsFor("text",{lang:n.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,l=>{let m=l.error?.message||l.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",m),this._playerError=m,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,n),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,l=>{this._player===e&&this._adSkip&&l.request&&l.request.mediaType==="video"&&l.response&&this._adSkip.played(l.request.url,l.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let i=()=>{try{let n=e.timeAsUTC();return typeof n=="number"&&isFinite(n)?n:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:n=>{let s=i();return s===null?null:s+(n-t.currentTime)},mediaTime:n=>{let s=i();return s===null?null:t.currentTime+(n-s)},show:n=>(this._adOffer!==n&&(this._adOffer=n,this.requestUpdate()),n),seek:n=>{t.currentTime=n}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((s,l)=>({index:l,lang:s.lang,label:ji(s.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(s=>s.index===e.index));let i=this._player.getTracksFor("text")||[];if(this._textTracks=i.map((s,l)=>({index:l,lang:s.lang,label:ji(s.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let s=this._player.getCurrentTrackFor("text");s&&(this._selectedTextIndex=i.findIndex(l=>l.index===s.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let i=t.getTracksFor("audio");if(!i||i.length===0)return;let s=t.getCurrentTrackFor("audio")?.lang||"",l="fr";if(e?.track_audio&&(l=e.track_audio),s!==l&&s!=="fra"&&s!=="fre"){let m=i.find(E=>E.lang===l||E.lang==="fra"||E.lang==="fre");!m&&(s==="en"||s==="eng"||s==="qaa")&&(m=i.find(E=>E.lang!=="en"&&E.lang!=="eng"&&E.lang!=="qaa")),m&&(console.log("[Molotov Panel] Switching audio to:",m.lang),t.setCurrentTrack(m))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let i=document.createElement("script");i.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",i.crossOrigin="anonymous",i.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},i.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(i)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let i=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,i))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let i=t.currentTarget.getBoundingClientRect(),n=(t.clientX-i.left)/i.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let l=this._player.duration(),m=n*l;this._player.seek(m)}}else if(this._duration){let s=this.shadowRoot.querySelector("video");s&&(s.currentTime=n*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let i=this.shadowRoot.querySelector("video");i&&(i.volume=e,i.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Math.floor(t%60);return e>0?`${e}:${i.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`:`${i}:${n.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let i=t-this._programStart;return Math.min(100,Math.max(0,i/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,i=this._castPlaying&&!this._castMinimized,n=!e&&!i;return k`
      ${t?k`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${i?this._renderCastPlayer():""}
      ${n?this._renderChannelList():""}
    `}_renderChannelList(){return k`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?k`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>k`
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
              ${this._isMobile?"":k`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>k`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?k`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return k`
      <div class="content">
        ${this._loading?k`<div class="loading">Chargement des chaines...</div>`:this._error?k`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:k`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return k`
      <div class="content">
        ${this._loadingRecordings?k`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?k`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:k`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return k`
      <div class="content">
        ${this._loadingTonight?k`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?k`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:k`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return k`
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
    `}_renderTonightProgram(t,e){let i=this._formatClockTime(t.start),n=this._formatClockTime(t.end),s=Date.now(),l=t.start<=s&&t.end>s,m=t.end<=s;return k`
      <div
        class="tonight-program ${l?"live":""} ${m?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${E=>this._activateOnKey(E,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?k`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${E=>E.target.style.display=""} @error=${E=>E.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${i} - ${n}
            ${l?k`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?k`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let i=this._getEntityId();if(!i)return;this._episodePlaylist=[],this._episodeIndex=-1;let n=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let s=Date.now();this._isLive=t.start<=s&&t.end>s,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let l=this._buildPlayMediaId(n);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:l,media_content_type:"video"})}catch(l){console.error("[Molotov Panel] Play tonight program failed:",l),this._playerError=l.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,i=this._expandedRecordings[e],n=this._recordingEpisodes[e]||[],s=this._loadingRecordingEpisodes[e],l=this._recordingEpisodes[e]!==void 0,m=!t.isFolder||l&&n.length<=1;return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${E=>this._toggleRecordingExpand(E,t)}
          @keydown=${E=>this._activateOnKey(E,()=>this._toggleRecordingExpand(E,t))}
        >
          ${m?k`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:k`<ha-icon
                class="expand-icon ${i?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?k`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${E=>E.target.style.display=""} @error=${E=>E.target.style.display="none"}
              />`:k`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?k`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${i?k`
              <div class="episodes-list">
                ${s?k`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(E=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(E,t.title)}
                          @keydown=${O=>this._activateOnKey(O,()=>this._playRecordingEpisode(E,t.title))}
                        >
                          ${E.thumbnail?k`<img class="episode-thumb" src=${E.thumbnail} loading="lazy" @load=${O=>O.target.style.display=""} @error=${O=>O.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${E.title}</div>
                            ${E.description?k`<div class="episode-desc">${E.description}</div>`:""}
                          </div>
                        </div>
                      `):k`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return k`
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
        ${this._searching?k`<div class="loading">Recherche...</div>`:this._searchResults.length>0?k`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:k`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,i=this._expandedResults[e],n=this._resultEpisodes[e]||[],s=this._loadingEpisodes[e];return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${l=>this._toggleResultExpand(l,t)}
          @keydown=${l=>this._activateOnKey(l,()=>this._toggleResultExpand(l,t))}
        >
          <ha-icon
            class="expand-icon ${i?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?k`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${l=>l.target.style.display=""} @error=${l=>l.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?k`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${i?k`
              <div class="episodes-list">
                ${s?k`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(l=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(l,t.title)}
                          @keydown=${m=>this._activateOnKey(m,()=>this._playEpisode(l,t.title))}
                        >
                          ${l.thumbnail?k`<img class="episode-thumb" src=${l.thumbnail} loading="lazy" @load=${m=>m.target.style.display=""} @error=${m=>m.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${l.title}</div>
                            ${l.description?k`<div class="episode-desc">${l.description}</div>`:""}
                          </div>
                        </div>
                      `):k`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,i=e?.start?this._formatClockTime(e.start):"",n=e?.end?this._formatClockTime(e.end):"",s=i&&n?`${i} - ${n}`:"",l=this._expandedChannels[t.id],m=this._channelPrograms[t.id]||[],E=this._loadingPrograms[t.id];return k`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${O=>O.target.style.display=""} @error=${O=>O.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${O=>this._activateOnKey(O,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${s?k`<span class="program-time">(${s})</span>`:""}
              </div>
              ${e?.description?k`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${l?"expanded":""}"
              @click=${O=>this._toggleChannelExpand(O,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${l?k`
              <div class="replay-list">
                ${E?k`<div class="replay-loading">Chargement...</div>`:m.length>0?m.map(O=>k`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(O)}
                          @keydown=${J=>this._activateOnKey(J,()=>this._playReplay(O))}
                        >
                          ${O.thumbnail?k`<img class="replay-thumb" src=${O.thumbnail} loading="lazy" @load=${J=>J.target.style.display=""} @error=${J=>J.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${O.title}</span>
                            ${O.description?k`<span class="replay-item-desc">${O.description}</span>`:""}
                          </div>
                        </div>
                      `):k`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return k`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?k`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",i=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return k`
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

            ${this._playerLoading?k`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?k`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?k`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?k`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:k`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?k`<span>${this._formatClockTime(this._programEnd)}</span>`:k`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?k`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?k`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?k`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?k`
                                <div class="track-menu">
                                  ${this._audioTracks.map(n=>k`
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

                  ${this._textTracks.length>0?k`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${i}</span>
                          </button>
                          ${this._showTextMenu?k`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(n=>k`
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return k`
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
                ${this._isLive&&this._programStart?k`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:k`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?k`<span>${this._formatClockTime(this._programEnd)}</span>`:k`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?k`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":k`
      <div class="multi-cast-bar">
        ${t.map(([e,i])=>{let n=e===this._focusedCastHost,s=i.title||e,l=i.state==="playing";return k`
            <div
              class="cast-chip ${n?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${m=>this._activateOnKey(m,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${l?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${s}</span>
              <span class="chip-stop" @click=${m=>this._stopSpecificCast(m,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let i=this._activeCasts[t];if(!i)return;let n=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:n}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=i.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(s){console.error("[Molotov Panel] Focus cast failed:",s)}}async _stopSpecificCast(t,e){t.stopPropagation();let i=this._getEntityId();if(!i||!this._activeCasts[e])return;let s=e;try{await this.hass.callService("media_player","select_source",{entity_id:i,source:s}),await new Promise(l=>setTimeout(l,200)),await this.hass.callService("media_player","media_stop",{entity_id:i}),console.log("[Molotov Panel] Stopped cast:",e)}catch(l){console.error("[Molotov Panel] Stop specific cast failed:",l)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(i){console.error("[Molotov Panel] Cast seek failed:",i)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let n=t.currentTarget.getBoundingClientRect(),l=(t.clientX-n.left)/n.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:l}),this._setCastPosition(l)}catch(m){console.error("[Molotov Panel] Seek failed:",m)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let i=parseFloat(t.target.value);this._volume=i;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:i})}catch(n){console.error("[Molotov Panel] Volume change failed:",n)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",_i);console.log(`[Molotov Panel] Registered - v${qi}`);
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
