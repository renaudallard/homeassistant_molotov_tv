var ti=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var Kt=(h,t,e=null)=>{for(;t!==e;){let i=t.nextSibling;h.removeChild(t),t=i}};var mt=`{{lit-${String(Math.random()).slice(2)}}}`,ei=`<!--${mt}-->`,Pi=new RegExp(`${mt}|${ei}`),ce="$lit$",Yt=class{constructor(t,e){this.parts=[],this.element=e;let i=[],n=[],s=document.createTreeWalker(e.content,133,null,!1),l=0,m=-1,E=0,{strings:O,values:{length:J}}=t;for(;E<J;){let F=s.nextNode();if(F===null){s.currentNode=n.pop();continue}if(m++,F.nodeType===1){if(F.hasAttributes()){let ot=F.attributes,{length:rt}=ot,at=0;for(let ct=0;ct<rt;ct++)Ti(ot[ct].name,ce)&&at++;for(;at-- >0;){let ct=O[E],Nt=Ne.exec(ct)[2],ft=Nt.toLowerCase()+ce,_t=F.getAttribute(ft);F.removeAttribute(ft);let dt=_t.split(Pi);this.parts.push({type:"attribute",index:m,name:Nt,strings:dt}),E+=dt.length-1}}F.tagName==="TEMPLATE"&&(n.push(F),s.currentNode=F.content)}else if(F.nodeType===3){let ot=F.data;if(ot.indexOf(mt)>=0){let rt=F.parentNode,at=ot.split(Pi),ct=at.length-1;for(let Nt=0;Nt<ct;Nt++){let ft,_t=at[Nt];if(_t==="")ft=Pt();else{let dt=Ne.exec(_t);dt!==null&&Ti(dt[2],ce)&&(_t=_t.slice(0,dt.index)+dt[1]+dt[2].slice(0,-ce.length)+dt[3]),ft=document.createTextNode(_t)}rt.insertBefore(ft,F),this.parts.push({type:"node",index:++m})}at[ct]===""?(rt.insertBefore(Pt(),F),i.push(F)):F.data=at[ct],E+=ct}}else if(F.nodeType===8)if(F.data===mt){let ot=F.parentNode;(F.previousSibling===null||m===l)&&(m++,ot.insertBefore(Pt(),F)),l=m,this.parts.push({type:"node",index:m}),F.nextSibling===null?F.data="":(i.push(F),m--),E++}else{let ot=-1;for(;(ot=F.data.indexOf(mt,ot+1))!==-1;)this.parts.push({type:"node",index:-1}),E++}}for(let F of i)F.parentNode.removeChild(F)}},Ti=(h,t)=>{let e=h.length-t.length;return e>=0&&h.slice(e)===t},ye=h=>h.index!==-1,Pt=()=>document.createComment(""),Ne=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ii=133;function ni(h,t){let{element:{content:e},parts:i}=h,n=document.createTreeWalker(e,ii,null,!1),s=be(i),l=i[s],m=-1,E=0,O=[],J=null;for(;n.nextNode();){m++;let F=n.currentNode;for(F.previousSibling===J&&(J=null),t.has(F)&&(O.push(F),J===null&&(J=F)),J!==null&&E++;l!==void 0&&l.index===m;)l.index=J!==null?-1:l.index-E,s=be(i,s),l=i[s]}O.forEach(F=>F.parentNode.removeChild(F))}var an=h=>{let t=h.nodeType===11?0:1,e=document.createTreeWalker(h,ii,null,!1);for(;e.nextNode();)t++;return t},be=(h,t=-1)=>{for(let e=t+1;e<h.length;e++){let i=h[e];if(ye(i))return e}return-1};function Ai(h,t,e=null){let{element:{content:i},parts:n}=h;if(e==null){i.appendChild(t);return}let s=document.createTreeWalker(i,ii,null,!1),l=be(n),m=0,E=-1;for(;s.nextNode();)for(E++,s.currentNode===e&&(m=an(t),e.parentNode.insertBefore(t,e));l!==-1&&n[l].index===E;){if(m>0){for(;l!==-1;)n[l].index+=m,l=be(n,l);return}l=be(n,l)}}var ln=new WeakMap;var Xt=h=>typeof h=="function"&&ln.has(h);var pt={},Le={};var Ft=class{constructor(t,e,i){this.__parts=[],this.template=t,this.processor=e,this.options=i}update(t){let e=0;for(let i of this.__parts)i!==void 0&&i.setValue(t[e]),e++;for(let i of this.__parts)i!==void 0&&i.commit()}_clone(){let t=ti?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],i=this.template.parts,n=document.createTreeWalker(t,133,null,!1),s=0,l=0,m,E=n.nextNode();for(;s<i.length;){if(m=i[s],!ye(m)){this.__parts.push(void 0),s++;continue}for(;l<m.index;)l++,E.nodeName==="TEMPLATE"&&(e.push(E),n.currentNode=E.content),(E=n.nextNode())===null&&(n.currentNode=e.pop(),E=n.nextNode());if(m.type==="node"){let O=this.processor.handleTextExpression(this.options);O.insertAfterNode(E.previousSibling),this.__parts.push(O)}else this.__parts.push(...this.processor.handleAttributeExpressions(E,m.name,m.strings,this.options));s++}return ti&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Ci=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:h=>h}),dn=` ${mt} `,$t=class{constructor(t,e,i,n){this.strings=t,this.values=e,this.type=i,this.processor=n}getHTML(){let t=this.strings.length-1,e="",i=!1;for(let n=0;n<t;n++){let s=this.strings[n],l=s.lastIndexOf("<!--");i=(l>-1||i)&&s.indexOf("-->",l+1)===-1;let m=Ne.exec(s);m===null?e+=s+(i?dn:ei):e+=s.substr(0,m.index)+m[1]+m[2]+ce+m[3]+mt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Ci!==void 0&&(e=Ci.createHTML(e)),t.innerHTML=e,t}};var De=h=>h===null||!(typeof h=="object"||typeof h=="function"),Oe=h=>Array.isArray(h)||!!(h&&h[Symbol.iterator]),de=class{constructor(t,e,i){this.dirty=!0,this.element=t,this.name=e,this.strings=i,this.parts=[];for(let n=0;n<i.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new ve(this)}_getValue(){let t=this.strings,e=t.length-1,i=this.parts;if(e===1&&t[0]===""&&t[1]===""){let s=i[0].value;if(typeof s=="symbol")return String(s);if(typeof s=="string"||!Oe(s))return s}let n="";for(let s=0;s<e;s++){n+=t[s];let l=i[s];if(l!==void 0){let m=l.value;if(De(m)||!Oe(m))n+=typeof m=="string"?m:String(m);else for(let E of m)n+=typeof E=="string"?E:String(E)}}return n+=t[e],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},ve=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==pt&&(!De(t)||t!==this.value)&&(this.value=t,Xt(t)||(this.committer.dirty=!0))}commit(){for(;Xt(this.value);){let t=this.value;this.value=pt,t(this)}this.value!==pt&&this.committer.commit()}},Qt=class h{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Pt()),this.endNode=t.appendChild(Pt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Pt()),t.__insert(this.endNode=Pt())}insertAfterPart(t){t.__insert(this.startNode=Pt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Xt(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=pt,e(this)}let t=this.__pendingValue;t!==pt&&(De(t)?t!==this.value&&this.__commitText(t):t instanceof $t?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Oe(t)?this.__commitIterable(t):t===Le?(this.value=Le,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let i=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=i:this.__commitNode(document.createTextNode(i)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Ft&&this.value.template===e)this.value.update(t.values);else{let i=new Ft(e,t.processor,this.options),n=i._clone();i.update(t.values),this.__commitNode(n),this.value=i}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,i=0,n;for(let s of t)n=e[i],n===void 0&&(n=new h(this.options),e.push(n),i===0?n.appendIntoPart(this):n.insertAfterPart(e[i-1])),n.setValue(s),n.commit(),i++;i<e.length&&(e.length=i,this.clear(n&&n.endNode))}clear(t=this.startNode){Kt(this.startNode.parentNode,t.nextSibling,this.endNode)}},xe=class{constructor(t,e,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=i}setValue(t){this.__pendingValue=t}commit(){for(;Xt(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=pt,e(this)}if(this.__pendingValue===pt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=pt}},we=class extends de{constructor(t,e,i){super(t,e,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new Ue(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Ue=class extends ve{},Ii=!1;(()=>{try{let h={get capture(){return Ii=!0,!1}};window.addEventListener("test",h,h),window.removeEventListener("test",h,h)}catch{}})();var Se=class{constructor(t,e,i){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=i,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(t){this.__pendingValue=t}commit(){for(;Xt(this.__pendingValue);){let s=this.__pendingValue;this.__pendingValue=pt,s(this)}if(this.__pendingValue===pt)return;let t=this.__pendingValue,e=this.value,i=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),n=t!=null&&(e==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=hn(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=pt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},hn=h=>h&&(Ii?{capture:h.capture,passive:h.passive,once:h.once}:h.capture);function si(h){let t=Jt.get(h.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Jt.set(h.type,t));let e=t.stringsArray.get(h.strings);if(e!==void 0)return e;let i=h.strings.join(mt);return e=t.keyString.get(i),e===void 0&&(e=new Yt(h,h.getTemplateElement()),t.keyString.set(i,e)),t.stringsArray.set(h.strings,e),e}var Jt=new Map;var Bt=new WeakMap,ri=(h,t,e)=>{let i=Bt.get(t);i===void 0&&(Kt(t,t.firstChild),Bt.set(t,i=new Qt(Object.assign({templateFactory:si},e))),i.appendInto(t)),i.setValue(h),i.commit()};var Fe=class{handleAttributeExpressions(t,e,i,n){let s=e[0];return s==="."?new we(t,e.slice(1),i).parts:s==="@"?[new Se(t,e.slice(1),n.eventContext)]:s==="?"?[new xe(t,e.slice(1),i)]:new de(t,e,i).parts}handleTextExpression(t){return new Qt(t)}},oi=new Fe;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(h,...t)=>new $t(h,t,"html",oi);var Ri=(h,t)=>`${h}--${t}`,Be=!0;typeof window.ShadyCSS>"u"?Be=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Be=!1);var pn=h=>t=>{let e=Ri(t.type,h),i=Jt.get(e);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},Jt.set(e,i));let n=i.stringsArray.get(t.strings);if(n!==void 0)return n;let s=t.strings.join(mt);if(n=i.keyString.get(s),n===void 0){let l=t.getTemplateElement();Be&&window.ShadyCSS.prepareTemplateDom(l,h),n=new Yt(t,l),i.keyString.set(s,n)}return i.stringsArray.set(t.strings,n),n},fn=["html","svg"],_n=h=>{fn.forEach(t=>{let e=Jt.get(Ri(t,h));e!==void 0&&e.keyString.forEach(i=>{let{element:{content:n}}=i,s=new Set;Array.from(n.querySelectorAll("style")).forEach(l=>{s.add(l)}),ni(i,s)})})},$i=new Set,gn=(h,t,e)=>{$i.add(h);let i=e?e.element:document.createElement("template"),n=t.querySelectorAll("style"),{length:s}=n;if(s===0){window.ShadyCSS.prepareTemplateStyles(i,h);return}let l=document.createElement("style");for(let O=0;O<s;O++){let J=n[O];J.parentNode.removeChild(J),l.textContent+=J.textContent}_n(h);let m=i.content;e?Ai(e,l,m.firstChild):m.insertBefore(l,m.firstChild),window.ShadyCSS.prepareTemplateStyles(i,h);let E=m.querySelector("style");if(window.ShadyCSS.nativeShadow&&E!==null)t.insertBefore(E.cloneNode(!0),t.firstChild);else if(e){m.insertBefore(l,m.firstChild);let O=new Set;O.add(l),ni(e,O)}},Ni=(h,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let i=e.scopeName,n=Bt.has(t),s=Be&&t.nodeType===11&&!!t.host,l=s&&!$i.has(i),m=l?document.createDocumentFragment():t;if(ri(h,m,Object.assign({templateFactory:pn(i)},e)),l){let E=Bt.get(m);Bt.delete(m);let O=E.value instanceof Ft?E.value.template:void 0;gn(i,m,O),Kt(t,t.firstChild),t.appendChild(m),Bt.set(t,E)}!n&&s&&window.ShadyCSS.styleElement(t.host)};var Li;window.JSCompiler_renameProperty=(h,t)=>h;var ui={toAttribute(h,t){switch(t){case Boolean:return h?"":null;case Object:case Array:return h==null?h:JSON.stringify(h)}return h},fromAttribute(h,t){switch(t){case Boolean:return h!==null;case Number:return h===null?null:Number(h);case Object:case Array:return JSON.parse(h)}return h}},Oi=(h,t)=>t!==h&&(t===t||h===h),ai={attribute:!0,type:String,converter:ui,reflect:!1,hasChanged:Oi},li=1,ci=4,di=8,hi=16,pi="finalized",he=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,i)=>{let n=this._attributeNameForProperty(i,e);n!==void 0&&(this._attributeToPropertyMap.set(n,i),t.push(n))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,i)=>this._classProperties.set(i,e))}}static createProperty(t,e=ai){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let i=typeof t=="symbol"?Symbol():`__${t}`,n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Object.defineProperty(this.prototype,t,n)}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){let s=this[t];this[e]=n,this.requestUpdateInternal(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ai}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(pi)||t.finalize(),this[pi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,i=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let n of i)this.createProperty(n,e[n])}}static _attributeNameForProperty(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,i=Oi){return i(t,e)}static _propertyValueFromAttribute(t,e){let i=e.type,n=e.converter||ui,s=typeof n=="function"?n:n.fromAttribute;return s?s(t,i):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let i=e.type,n=e.converter;return(n&&n.toAttribute||ui.toAttribute)(t,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let i=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,i){e!==i&&this._attributeToProperty(t,i)}_propertyToAttribute(t,e,i=ai){let n=this.constructor,s=n._attributeNameForProperty(t,i);if(s!==void 0){let l=n._propertyValueToAttribute(e,i);if(l===void 0)return;this._updateState=this._updateState|di,l==null?this.removeAttribute(s):this.setAttribute(s,l),this._updateState=this._updateState&~di}}_attributeToProperty(t,e){if(this._updateState&di)return;let i=this.constructor,n=i._attributeToPropertyMap.get(t);if(n!==void 0){let s=i.getPropertyOptions(n);this._updateState=this._updateState|hi,this[n]=i._propertyValueFromAttribute(e,s),this._updateState=this._updateState&~hi}}requestUpdateInternal(t,e,i){let n=!0;if(t!==void 0){let s=this.constructor;i=i||s.getPropertyOptions(t),s._valueHasChanged(this[t],e,i.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),i.reflect===!0&&!(this._updateState&hi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,i))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ci;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ci}get hasUpdated(){return this._updateState&li}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(i){throw t=!1,this._markUpdated(),i}t&&(this._updateState&li||(this._updateState=this._updateState|li,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ci}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,i)=>this._propertyToAttribute(i,this[i],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Li=pi;he[Li]=!0;var Ui=Element.prototype,gs=Ui.msMatchesSelector||Ui.webkitMatchesSelector;var ze=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,fi=Symbol(),ke=class{constructor(t,e){if(e!==fi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(ze?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Di=h=>new ke(String(h),fi),mn=h=>{if(h instanceof ke)return h.cssText;if(typeof h=="number")return h;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${h}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Fi=(h,...t)=>{let e=t.reduce((i,n,s)=>i+mn(n)+h[s+1],h[0]);return new ke(e,fi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Bi={},Zt=class extends he{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(s,l)=>s.reduceRight((m,E)=>Array.isArray(E)?e(E,m):(m.add(E),m),l),i=e(t,new Set),n=[];i.forEach(s=>n.unshift(s)),this._styles=n}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!ze){let i=Array.prototype.slice.call(e.cssRules).reduce((n,s)=>n+s.cssText,"");return Di(i)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):ze?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Bi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{let n=document.createElement("style");n.textContent=i.cssText,this.renderRoot.appendChild(n)}))}render(){return Bi}};Zt.finalized=!0;Zt.render=Ni;Zt.shadowRootOptions={mode:"open"};var U=(()=>{function Ct(c,y){let _=[],r=0;for(;r<c.length;){if(!c[r]){r++;continue}let p=r,g=r+1;for(;g<c.length&&g-p<=y+1;)c[g]&&(p=g),g++;_.push([r,p]),r=p+1}return _}function He(c,y,_){let r=0;for(let w of c)w&&r++;if(!(_>0)||r*2<c.length)return null;let p=Ct(c,3).filter(w=>(w[1]-w[0]+1)*_>=60),g=[];for(let w=0;w+1<p.length;w++){let C=p[w],R=p[w+1],j=y+(C[1]+1)*_,T=y+R[0]*_,M=0;for(let B=C[1]+1;B<R[0];B++)c[B]&&M++;T-j>=150&&T-j<=800&&M*2<R[0]-C[1]-1&&g.push([j,T])}return g}function te(c,y,_){let r=new Array(c.length).fill(!1);for(let p=0;p<c.length;p++){if(!_[p])continue;let g=[];for(let w=Math.max(0,p-2);w<=Math.min(c.length-1,p+2);w++)_[w]&&g.push(c[w]);g.sort((w,C)=>w-C),r[p]=g[g.length>>1]<.5*y}return r}function ee(c){let y=new Array(c.length).fill(!1);for(let _ of Ct(c,0))if(_[1]-_[0]+1>=5)for(let r=_[0];r<=_[1];r++)y[r]=!0;return y}function ue(c,y,_,r,p){let g=ee(c),w=(M,B)=>{if(M<0||B>g.length)return!1;let W=0;for(let kt=M;kt<B;kt++)g[kt]||W++;return W>=8},C=M=>{let B=(M[1]+1-M[0])*y;return w(M[0]-15,M[0])&&w(M[1]+1,M[1]+1+15)&&B>=150&&B<=1200},R=Ct(g,7);if(!_||!r)return R.filter(C);let j=p?R.filter(M=>M[1]-M[0]+1>=10):R,T=[];for(let M of We(j,_,r,y)){let B=j.filter(W=>W[0]>=M[0]&&W[1]<=M[1]);if(C(M)&&(!p||B.length===1||B.some(C)))T.push(M);else for(let W of B)C(W)&&T.push([W[0],W[1]])}return T}function We(c,y,_,r){let p=[];for(let g of c){let w=p[p.length-1];w&&(g[1]+1-w[0])*r<=1200&&Ke(w[1]+1,g[0],y,_)?w[1]=g[1]:p.push([g[0],g[1]])}return p}function Ke(c,y,_,r){let p=0;for(let g=c;g<y;g++)(_[g]||r[g])&&p++;return y-c<=29&&p>=y-c-7&&Ee(_,c,y)<=10&&Ee(r,c,y)<=12}function Ee(c,y,_){let r=0,p=0;for(let g=y;g<_;g++)r=c[g]?r+1:0,p=Math.max(p,r);return p}function pe(c,y,_,r){let p=c,g=r?c.map((T,M)=>!T&&r[M]):null,w=r?c.map((T,M)=>T&&!r[M]):null,C=ue(p,_,w,g,!0);if(r){p=new Array(c.length).fill(!1);let T=new Array(c.length).fill(!1);for(let M of C)for(let B=M[0];B<=M[1];B++)p[B]=c[B]&&r[B],T[B]=c[B]&&!r[B];C=ue(p,_,T,g)}let R=ee(p),j=r?ht(c,r,C,y,_):[];return C.map(T=>{let M=Ct(R.slice(T[0],T[1]+1),0),B=Pe(r?Te(M,T[0],c,r):M);return[y+(T[0]+B[0])*_,y+(T[0]+B[1]+1)*_]}).concat(j)}function Pe(c){let y=0,_=c.length-1;for(;_>y&&c[_][1]-c[_][0]+1<10;)_--;for(;y<_&&c[y][1]-c[y][0]+1<10;)y++;return[c[y][0],c[_][1]]}function Te(c,y,_,r){let p=[];for(let g of c){let w=p[p.length-1];w&&!fe(y+w[1]+1,y+g[0],_,r)?w[1]=g[1]:p.push([g[0],g[1]])}return p}function fe(c,y,_,r){let p=0;for(let g=c;g<y;g++)if(!_[g]&&!r[g]||(p=r[g]?0:p+1,p>=5))return!0;return!1}function ht(c,y,_,r,p){let g=ee(c),w=(R,j)=>{if(R<0||j>g.length)return!1;let T=0;for(let M=R;M<j;M++)g[M]||T++;return T>=12},C=[];for(let R of ue(y,p)){if(_.some(W=>W[0]<=R[1]&&R[0]<=W[1]))continue;let j=0;for(let W=R[0];W<=R[1];W++)c[W]&&j++;if(j<.5*(R[1]-R[0]+1))continue;let T=-1,M=-1;for(let W=R[0];W<=R[1];W++)g[W]&&(T<0&&(T=W),M=W+1);if(T<0||(M-T)*p<150||!w(T-15,T)||!w(M,M+15))continue;let B=Pe(Te(Ct(g.slice(R[0],R[1]+1),0),R[0],c,y));C.push([r+(R[0]+B[0])*p,r+(R[0]+B[1]+1)*p])}return C}function vt(c,y){if(c===null)return y||[];if(y===null)return c;let _=[];for(let r of c)for(let p of y){let g=Math.max(r[0],p[0]),w=Math.min(r[1],p[1]);w-g<60||_.push([Math.abs(r[0]-p[0])<=90?p[0]:g,Math.abs(r[1]-p[1])<=90?p[1]:w])}return _}function H(c,y,_){let r=Math.floor(y*.22),p=Math.floor(_*.22),g=r-1,w=p-1,C=g*w,R=[[0,0],[y-r,0],[0,_-p],[y-r,_-p]],j=R.map(()=>new Uint8Array(C>0?c*C:0)),T=new Array(c).fill(!1),M=-1;function B($,X){if(!(C<=0||$<0||$>=c||X.length<y*_)){for(let K=0;K<R.length;K++){let tt=R[K][0],Z=R[K][1],et=j[K],L=$*C;for(let V=0;V<w;V++){let Q=(Z+V)*y+tt;for(let Rt=0;Rt<g;Rt++){let Dt=X[Q];et[L++]=Math.min(255,Math.abs(X[Q+1]-Dt)+Math.abs(X[Q+y]-Dt)),Q++}}}T[$]=!0}}function W($,X,K){let tt=j[$],Z=new Uint8Array(C);for(let Q=0;Q<C;Q++){K.fill(0);for(let Ye of X)K[tt[Ye*C+Q]]++;let Rt=0,Dt=0;for(;Rt+K[Dt]<=X.length>>1;)Rt+=K[Dt++];Z[Q]=Dt}let et=Math.max(1,Array.from(Z).sort((Q,Rt)=>Q-Rt)[Math.floor(C*.92)]),L=[],V=0;for(let Q=0;Q<C;Q++)Z[Q]>=et&&(L.push(Q),V+=Z[Q]);return L.length===0?null:{corner:$,median:Z,mask:L,strength:V/L.length,whole:V}}function kt($,X,K,tt){let Z=null;for(let et=$;et<X;et++){let L=W(et,K,tt);L!==null&&(Z===null||L.strength>Z.strength)&&(Z=L)}return Z}function bt($,X){let K=j[$.corner],tt=new Float64Array(c),Z=[];for(let et of X){let L=et*C,V=0;for(let Q of $.mask)V+=Math.min(K[L+Q],$.median[Q]);tt[et]=V/$.whole,Z.push(tt[et])}return Z.sort((et,L)=>et-L),$.score=tt,$.usual=Z[Z.length>>1],$}function Mt(){let $=[];for(let V=0;V<c;V++)T[V]&&$.push(V);if(C<=0||$.length<30)return null;let X=new Int32Array(256),K=V=>V!==null&&V.strength>=25?V:null,tt=V=>V!==null&&V.strength>=30?V:null,Z=kt(2,j.length,$,X),et=M<0?K(kt(0,2,$,X)):M<2?W(M,$,X):null,L=et!==null?et:M<0?K(Z):W(M,$,X);return L===null?null:(M=L.corner,bt(L,$),L.lower=et!==null&&tt(Z)!==null?bt(Z,$):null,L)}function le($){let X=R[$.corner][0],K=R[$.corner][1];return{width:y,points:$.mask.map(tt=>(K+Math.floor(tt/g))*y+X+tt%g),pattern:$.mask.map(tt=>$.median[tt]),whole:$.whole,usual:$.usual,strength:$.strength,lower:$.lower?le($.lower):null,channel:$.corner<2}}function ge(){let $=Mt();return $===null?null:le($)}function Ie(){let $=Mt();return $===null?null:te($.score,$.usual,T)}return{add:B,logo:ge,gone:Ie,breaks:($,X)=>{let K=Mt();if(K===null)return null;let tt=K.lower?te(K.lower.score,K.lower.usual,T):null;return pe(te(K.score,K.usual,T),$,X,tt)}}}function zt(c){return c.lower?Object.assign({},c,{lower:null}):c}function jt(c,y,_){let r=0;for(let p of y)xt(c,p)>=.5*c.usual&&r++;return r>=_*y.length}function xt(c,y){let _=0;for(let r=0;r<c.points.length;r++){let p=c.points[r],g=y[p];_+=Math.min(Math.abs(y[p+1]-g)+Math.abs(y[p+c.width]-g),c.pattern[r])}return _/c.whole}function gt(c){let y=String(c).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let _ of y){let r;try{r=atob(_)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let p=g=>{if(g<0||g>=r.length)throw new RangeError("short");return r.charCodeAt(g)};try{if(p(13)===5&&!(p(18)&128))return(p(19)&128)!==0;for(let g=16;g+4<=r.length;g++){if(r.substr(g,4)!=="CUEI"||p(g-2)!==2)continue;let w=g+8;if(p(w)&128)continue;w++;let C=p(w);w++,C&128||(w+=1+6*p(w)),C&64&&(w+=5),w+=2+p(w+1);let R=p(w);if([34,48,50,52,54].indexOf(R)>=0)return!0;if([35,49,51,53,55].indexOf(R)>=0)return!1}}catch{return null}return null}return null}function qt(c){let y=[];if(c.some(_=>_.signalled))for(let _ of c)for(let r of _.marks){if(!r.opens)continue;let p=null;if(r.duration!==null)p=r.at+r.duration;else{let g=_.marks.filter(w=>w.at>r.at).map(w=>w.at);p=g.length>0?Math.min.apply(null,g):_.end}p!==null&&p>r.at&&y.push([r.at,p])}else{let _=r=>r.end-r.start;for(let r=1;r+1<c.length;r++){let p=c[r-1],g=c[r],w=c[r+1];if(p.end===null||g.end===null||w.end===null)continue;_(g)<10&&_(p)>=60&&_(p)<=420&&_(w)>=60&&_(w)<=420&&y.push([p.start,w.end])}if(y.length>0)for(let r=1;r+1<c.length;r++){let p=c[r-1],g=c[r],w=c[r+1];if(p.end===null||g.end===null)continue;_(g)>=60&&_(g)<=420&&_(p)>420&&(w.end===null||_(w)>420)&&y.push([g.start,g.end])}}return wt(y,10)}function wt(c,y){let _=[];for(let r of c.slice().sort((p,g)=>p[0]-g[0])){let p=_[_.length-1];p&&r[0]-p[1]<=y?p[1]=Math.max(p[1],r[1]):_.push([r[0],r[1]])}return _}let ut={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},Lt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},ut),Ae=10,Ot=20,ie=.2,_e=6,Gt=90,Vt=60,nt=100,Ut=3,ne=65536,Ht=1e4;function se(c,y){return String.fromCharCode(c[y+4],c[y+5],c[y+6],c[y+7])}function re(c){let y=new DataView(c.buffer,c.byteOffset,c.byteLength),_=0;for(;c.length-_>=8;){let r=y.getUint32(_);if(r<8||_+r>ne)return null;if(se(c,_)==="moof")return _+r;_+=r}return null}function lt(c,y,_,r){let p=[],g=_;for(;r-g>=8;){let w=y.getUint32(g);if(w<8||w>r-g)break;p.push({type:se(c,g),from:g+8,to:g+w}),g+=w}return p}function It(c){let y=re(c);if(y===null||y>c.length)return null;let _=new DataView(c.buffer,c.byteOffset,c.byteLength),r=lt(c,_,0,y).pop();if(!r||r.type!=="moof")return null;let p=lt(c,_,r.from,r.to).filter(C=>C.type==="traf")[0];if(!p)return null;let g=[],w=-1;for(let C of lt(c,_,p.from,p.to)){if(C.type!=="tfhd"&&C.type!=="trun")continue;let R=C.from;if(C.to-R<8)return null;let j=_.getUint32(R)&16777215;if(C.type==="tfhd"){let T=R+8;if(j&1&&(T+=8),j&2&&(T+=4),j&8&&(T+=4),j&16){if(T+4>C.to)return null;w=_.getUint32(T)}}else{let T=_.getUint32(R+4),M=((j&256?1:0)+(j&512?1:0)+(j&1024?1:0)+(j&2048?1:0))*4,B=R+8+(j&1?4:0)+(j&4?4:0);if(T>Ht||B+T*M>C.to||!(j&512)&&w<0)return null;for(let W=0;W<T;W++)g.push(j&512?_.getUint32(B+(j&256?4:0)):w),B+=M}}return g}function yt(c,y,_,r){let p=[],g=0,w=0;for(let C=0;C<c.length;C++){let R=c[C];if(R>=0&&R<r.tiny){g++,w+=R;continue}g>=Ae&&g<=Ot&&w<=r.mean*g&&R>r.key&&p.push(y+C*_),g=0,w=0}return p}function oe(c){let y=[];for(let r of c.slice().sort((p,g)=>p-g)){let p=y[y.length-1];p&&r-p[p.length-1]<=ie||(p&&r-p[p.length-1]<=Vt?p.push(r):y.push([r]))}let _=[];for(let r=0;r<y.length;r++){let p=y[r],g=y[r+1],w=_[_.length-1];w&&!(w.length>=Ut&&p[0]-w[w.length-1]<=nt)&&(w=null),w&&p.length>=Ut?w.push(...p):w&&g&&g.length>=Ut&&g[0]-p[p.length-1]<=nt?(w.push(...p,...g),r++):_.push(p)}return _.filter(r=>r.length>=_e&&r[r.length-1]-r[0]>=Gt).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function Ce(c,y){let _=y.filter(r=>r[0]<c[1]&&r[1]>c[1])[0];return _?[c[0],_[1]]:c}function St(c,y){let _=y.filter(r=>r.first!==void 0&&r[0]<c[1]&&r[1]>c[0]).map(r=>r.first);return _.length>0?Math.max(c[0],Math.min.apply(null,_)):c[0]}function ae(c,y){return y.filter(_=>_[0]<c[1]&&_[1]>c[1]).reduce((_,r)=>Math.max(_,r[1]),c[1])}return{runs:Ct,captionBreaks:He,gone:te,solid:ee,logoBreaks:pe,combine:vt,track:H,score:xt,alone:zt,seenIn:jt,opens:gt,markedBreaks:qt,merge:wt,moofEnd:re,frameSizes:It,separatorEnds:yt,separatedBreaks:oe,reachSeparated:Ce,offeredFrom:St,askedEnd:ae,BLACKS:ut,PLAYED:Lt,SEP_WIDE_GAP_S:nt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function zi(h){let ft=U.LOGO_MAX_S+160,_t=ft+120,dt=3,qe=4096,Tt=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),Ge=6,Ve=2,At=480,gi=20,mi=20,Ct=5,He=1,te=8,ee=60,ue=4,We=3e4,Ke=4e3,Ee=150,pe=1e4,Pe=5*60*1e3,Te=10,fe=2e4,ht=240,vt=135,H=0,zt=null,jt=!1,xt=null,gt=null,qt=[],wt=[],ut="none",Lt=null,Ae=0,Ot=new Map,ie=[],_e=0,Gt="none",Vt=[],nt=null,Ut="none",ne=-1/0,Ht=0,se=new Map,re=null,lt=new Map,It=new Map,yt=new Map,oe=0,Ce=0,St=null,ae=!1,c=null,y=!1,_="none",r=[],p=0,g=new Map,w=new Map,C=[],R=0,j="",T=!1,M=[],B=-1/0,W=0,kt=new Map,bt=[],Mt=null,le=0,ge=0;function Ie(o){let a=String(o).indexOf("?");return a<0?String(o):String(o).slice(0,a)}function $(o,a){try{let u=o&&o.contentId,d=!!h.isLive(),f=u?Ie(u):null;xt=u||null;let b=a&&a.live_thumbnails_url;gt=d&&typeof b=="string"&&b.indexOf("https://")===0?b.replace(/\/+$/,""):null,y=d&&!!(a&&a.separated_breaks===!0);let v=!d&&!!(a&&a.recording)&&f!==null;if(f!==null&&f===zt&&d===jt){v&&/^error/.test(ut)&&(Lt={url:xt,name:zt,mine:H});return}H++,zt=f,jt=d,St=null,ae=h.show(!1),qt=[],wt=[],ut=v?"waiting":"none",ie=[],_e=0,Gt="none",Vt=[],nt=null,Ut="none",ne=-1/0,Ht=0,re=null,lt=new Map,It=new Map,yt=new Map,_=y?"waiting":"none",r=[],p=0,g=new Map,w=new Map,C=[],R=0,j="",T=!1,M=[],B=-1/0,W=0,kt=new Map,bt=[],Mt=null,le=0,ge=0,Lt=v?{url:xt,name:zt,mine:H}:null,Ae=0}catch{ut="error"}}function X(o,a,u){let d=new Array(o.length),f=0,b=async()=>{for(;f<o.length;){let x=f++;d[x]=await u(o[x],x)}},v=[];for(let x=0;x<Math.min(a,o.length);x++)v.push(b());return Promise.all(v).then(()=>d)}async function K(o){let a=new AbortController,u=setTimeout(()=>a.abort(),fe);try{let d=await fetch(o,{credentials:"omit",signal:a.signal});if(!d.ok)throw new Error("http "+d.status);return await d.text()}finally{clearTimeout(u)}}function tt(o,a,u){return new Promise(d=>{let f=new Image,b=setTimeout(()=>{f.onload=null,f.onerror=null,d(null)},fe);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(b);try{c===null&&(c=document.createElement("canvas")),(c.width!==a||c.height!==u)&&(c.width=a,c.height=u);let v=c.getContext("2d",{willReadFrequently:!0});v.drawImage(f,0,0,a,u),d(v.getImageData(0,0,a,u).data)}catch{d(null)}},f.onerror=()=>{clearTimeout(b),d(null)},f.src=o})}function Z(o,a,u){let d=new Uint8Array(ht*vt),f=0;for(let b=0;b<vt;b++){let v=(b*a+u)*4;for(let x=0;x<ht;x++)d[f++]=o[v]*77+o[v+1]*150+o[v+2]*29>>8,v+=4}return d}function et(o){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(o||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function L(o,a){let u=[];for(let d=o.firstElementChild;d;d=d.nextElementSibling)d.localName===a&&u.push(d);return u}function V(o,a){let u=L(o,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),a).href:a}function Q(o,a,u,d){let f=d||L(o,"Representation")[0];if(!f)return[];let b=L(o,"SegmentTemplate")[0]||L(f,"SegmentTemplate")[0],v=b&&b.getAttribute("media");if(!v)return[];let x=Number(b.getAttribute("timescale")||1),S=Number(b.getAttribute("presentationTimeOffset")||0),A=(G,st,it)=>G.replace(new RegExp("\\$"+st+"(?:%0(\\d+)d)?\\$","g"),(Et,Wt)=>Wt?String(it).padStart(Number(Wt),"0"):String(it)),I=(G,st)=>new URL(A(A(v.split("$RepresentationID$").join(f.getAttribute("id")),"Time",G),"Number",st),a).href,D=[],Y=L(b,"SegmentTimeline")[0];if(Y){let G=0,st=Number(b.getAttribute("startNumber")||1),it=L(Y,"S");for(let Et=0;Et<it.length;Et++){let Wt=it[Et];Wt.getAttribute("t")!==null&&(G=Number(Wt.getAttribute("t")));let Re=Number(Wt.getAttribute("d")),$e=Number(Wt.getAttribute("r")||0);if(!(Re>0))return[];if($e<0){let me=Et+1<it.length?it[Et+1].getAttribute("t"):null,on=me!==null?Number(me):u*x+S;$e=Math.ceil((on-G)/Re)-1}if(!($e>=0))return[];for(let me=0;me<=$e;me++)if(D.push({time:(G-S)/x,duration:Re/x,url:I(G,st)}),G+=Re,st++,D.length>pe)return[]}return D}let q=Number(b.getAttribute("duration"))/x,P=Number(b.getAttribute("startNumber")||1);if(!(q>0))return[];let N=0;b.getAttribute("eptDelta")!==null?N=Number(b.getAttribute("eptDelta"))/x:N=(P-1)*q-S/x,N<0&&-N<q||(N=0);let z=b.getAttribute("endNumber")!==null?Number(b.getAttribute("endNumber")):P+Math.ceil((u-N)/q)-1;if(!(z>=P)||z-P+1>pe)return[];for(let G=P;G<=z;G++)D.push({time:(G-P)*q+N,duration:q,url:I("",G)});return D}async function Rt(o,a){if(o.length===0)return null;let u=/<p\b[^>]*>([\s\S]*?)<\/p>/g,d=0,f=await X(o,4,async b=>{if(a!==H)return!0;try{let v=await K(b.url).catch(()=>K(b.url)),x;for(u.lastIndex=0;(x=u.exec(v))!==null;)if(x[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return d++,!0}});if(a!==H)throw new Error("superseded");if(d*20>f.length)throw new Error("captions unread");return U.captionBreaks(f,o[0].time,o[0].duration)}async function Dt(o,a,u,d){if(o.length===0||o.length>Ee||u!==1||!(a>0))return null;let f=a,b=U.track(o.length*f,ht,vt),v=async I=>(await X(I,1,async Y=>{if(d!==H)return!1;let q=await tt(o[Y].url,a*ht,vt);if(q===null&&d===H&&(q=await tt(o[Y].url,a*ht,vt)),q===null)return!1;for(let P=0;P<f;P++)b.add(Y*f+P,Z(q,a*ht,P*ht));return!0})).every(Y=>Y),x=o.map((I,D)=>D);if(!await v(x.filter(I=>I%2===0)))throw new Error("thumbnails unread");let S=b.gone();if(S===null)return null;let A=I=>{if(I<0||I>=o.length)return!1;for(let D=I*f;D<(I+1)*f;D++)if(S[D])return!0;return!1};if(!await v(x.filter(I=>I%2===1&&(A(I-1)||A(I+1)))))throw new Error("thumbnails unread");return b.breaks(o[0].time,o[0].duration/f)}async function Ye(o,a,u){if(Ot.has(a)){let d=Ot.get(a);qt=d.breaks,wt=d.separated||[],ut="known",d.separated===null&&await yi(d,u);return}ut="searching";try{let d=new DOMParser().parseFromString(await K(o),"application/xml").documentElement,f=d?L(d,"Period"):[],b=d?et(d.getAttribute("mediaPresentationDuration")):NaN;if(d&&(d.getAttribute("type")==="dynamic"||!(b>0)))throw new Error("not whole yet");if(!d||f.length!==1){u===H&&(ut="not a recording");return}let v=V(f[0],V(d,o)),x=null,S=null;for(let D of L(f[0],"AdaptationSet")){let Y=L(D,"Representation")[0],q=D.getAttribute("mimeType")||Y&&Y.getAttribute("mimeType")||"",P=D.getAttribute("contentType")||q.split("/")[0];if(P==="text"&&x===null)x=await Rt(Q(D,v,b),u);else if(P==="image"&&S===null){let N=L(D,"EssentialProperty").concat(Y?L(Y,"EssentialProperty"):[]).filter(G=>/thumbnail_tile$/.test(G.getAttribute("schemeIdUri")||""))[0],z=/^(\d+)x(\d+)$/.exec(N&&N.getAttribute("value")||"");z&&(S=await Dt(Q(D,v,b),Number(z[1]),Number(z[2]),u))}if(u!==H)return}let A=U.combine(x,S).filter(D=>D[0]>0&&D[1]<b),I={breaks:A,separated:null,period:f[0],base:v,total:b};if(Ot.set(a,I),Ot.size>20&&Ot.delete(Ot.keys().next().value),u!==H)return;qt=A,ut="found "+A.length+" (captions "+(x===null?"none":x.length)+", logo "+(S===null?"none":S.length)+")",await yi(I,u)}catch(d){u===H&&(ut="error: "+String(d&&d.message).slice(0,40),setTimeout(()=>{u===H&&/^error/.test(ut)&&(Lt={url:o,name:a,mine:u})},Pe*2**Math.min(Ae++,12)))}}async function yi(o,a){if(o.breaks.length===0){o.separated=[];return}let u=await Gi(o.period,o.base,o.total,o.breaks,a);u!==null&&(o.separated=u,a===H&&(wt=u))}async function Gi(o,a,u,d,f){let b=[];Qe(o).forEach((P,N)=>{for(let z of Q(P.set,V(P.rep,V(P.set,a)),u,P.rep))b.push({time:z.time,duration:z.duration,url:z.url,height:N})});let v=new Map,x=U.SEP_WIDE_GAP_S,S=d.map(P=>[Math.max(0,P[0]-x),Math.min(u,P[1]+x)]),A=()=>{let P=[];return v.forEach(N=>{typeof N!="string"&&P.push(...N)}),P};for(;;){let P=[];b.forEach((z,G)=>{!v.has(G)&&(!T||z.height===Tt)&&S.some(st=>z.time+z.duration>st[0]&&z.time<st[1])&&P.push(G)});for(let z=0;z<dt&&P.length>0;z++){let G=await X(P,T?Ve:Ge,it=>f===H?vi(b[it]):"stopped");if(f!==H)return null;let st=await xi(P.map(it=>b[it]),G);if(f!==H)return null;if(st){T=!0,P=P.filter(it=>b[it].height===Tt),z=-1;continue}P.forEach((it,Et)=>v.set(it,G[Et])),P=P.filter((it,Et)=>typeof G[Et]=="string")}let N=bi(S,A(),0,u);if(N.every((z,G)=>z[0]===S[G][0]&&z[1]===S[G][1]))break;S=N}let I=Array.from(v.entries()).filter(([P])=>!T||b[P].height===Tt);if(I.length===0)return null;let D=I.filter(([,P])=>typeof P=="string").length,Y=A();if(_="segments "+I.length+(T?" whole "+Tt+"p":"")+", blacks "+Y.length+(D>0?", failed "+D:""),D*Te>I.length)return null;let q=U.separatedBreaks(Y).filter(P=>d.some(N=>N[0]<=P[0]&&P[1]<=N[1]));return _+=", breaks "+q.length,q}function bi(o,a,u,d){let f=U.SEP_WIDE_GAP_S,b=v=>a.some(x=>x>v-f&&x<v+f);return o.map(v=>[v[0]>u&&b(v[0])?Math.max(u,v[0]-f):v[0],v[1]<d&&b(v[1])?Math.min(d,v[1]+f):v[1]])}function Vi(o,a,u,d,f){let b=U.SEP_WIDE_GAP_S,v=o.slice();d?v.push([u-At,u+b]):a===null&&!f&&v.push([u-At,u+At]);for(let S of a||[])v.some(A=>S>=A[0]&&S<=A[1])||v.push([S-b,S+b]);v.sort((S,A)=>S[0]-A[0]);let x=[];for(let S of v){let A=x[x.length-1];A&&S[0]<=A[1]?A[1]=Math.max(A[1],S[1]):x.push([S[0],S[1]])}return x.filter(S=>S[1]>=u-2*At)}async function Hi(o){try{let a=new DOMParser().parseFromString(await K(xt),"application/xml").documentElement;if(!a||o!==H)return;let u=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){Gt="no start time";return}let d=L(a,"Period"),f=d.map(x=>et(x.getAttribute("start"))),b=null,v=d.map((x,S)=>{let A=isFinite(f[S])?u+f[S]:b!==null?b:u,I=et(x.getAttribute("duration")),D=isFinite(I)?A+I:S+1<f.length&&isFinite(f[S+1])?u+f[S+1]:null,Y=L(x,"EventStream").filter(P=>(P.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),q=[];for(let P of Y){let N=Number(P.getAttribute("timescale")||1),z=Number(P.getAttribute("presentationTimeOffset")||0);for(let G of L(P,"Event")){let st=U.opens(new XMLSerializer().serializeToString(G));if(st===null)continue;let it=Number(G.getAttribute("duration")||0)/N;q.push({at:A+(Number(G.getAttribute("presentationTime")||0)-z)/N,duration:it>0?it:null,opens:st})}}return b=D,{start:A,end:D,marks:q,signalled:Y.length>0}});ie=U.markedBreaks(v),Gt="periods "+d.length+", breaks "+ie.length,y&&(r=Wi(a,u),kt=Ki(a,u,r),p=Date.now()/1e3)}catch(a){o===H&&(Gt="error: "+String(a&&a.message).slice(0,40))}}function Wi(o,a){let u=[],d=Date.now()/1e3,f=V(o,xt);for(let b of L(o,"Period")){let v=a+(et(b.getAttribute("start"))||0);Qe(b).forEach((x,S)=>{let A=L(x.set,"SegmentTemplate")[0]||L(x.rep,"SegmentTemplate")[0];if(!A||!L(A,"SegmentTimeline")[0])return;let I=V(x.rep,V(x.set,V(b,f)));for(let D of Q(x.set,I,d-v,x.rep)){let Y=v+D.time;u.push({time:Y,duration:D.duration,url:D.url,height:S,key:S+" "+Y})}})}return u}function Ki(o,a,u){let d=new Map(u.map(v=>[Xe(v.url),v])),f=Date.now()/1e3,b=V(o,xt);for(let v of L(o,"Period")){let x=a+(et(v.getAttribute("start"))||0),S=new Set(Array.from(Qe(v).values()).map(A=>A.rep));for(let A of L(v,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let I of L(A,"Representation")){let D=Number(I.getAttribute("height")||A.getAttribute("height"));if(!U.PLAYED[D]||S.has(I))continue;let Y=L(A,"SegmentTemplate")[0]||L(I,"SegmentTemplate")[0];if(!Y||!L(Y,"SegmentTimeline")[0])continue;let q=V(I,V(A,V(v,b)));for(let P of Q(A,q,f-x,I))d.set(Xe(P.url),{time:x+P.time,duration:P.duration,height:D})}}return d}function Xe(o){let a=Ie(o);return a.slice(a.lastIndexOf("/")+1)}function Qe(o){let a=new Map;for(let u of L(o,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let d of L(u,"Representation")){let f=Number(d.getAttribute("bandwidth")),b=Number(d.getAttribute("height")||u.getAttribute("height"));if(!(f>0)||!U.BLACKS[b])continue;let v=a.get(b);(!v||f<Number(v.rep.getAttribute("bandwidth")))&&a.set(b,{set:u,rep:d})}return a}async function Me(o,a){let u=new AbortController,d=setTimeout(()=>u.abort(),fe);try{let f={credentials:"omit",signal:u.signal};a!==null&&(f.headers={Range:"bytes=0-"+(a-1)});let b=await fetch(o,f);if(!b.ok)return"http "+b.status;let v=new Uint8Array(await b.arrayBuffer());return a!==null&&v.length>a?v.subarray(0,a):v}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(d)}}async function vi(o){let a=await Me(o.url,T?null:qe);if(typeof a=="string")return a;let u=U.moofEnd(a);if(u===null)return"no header";if(u>a.length&&(a=await Me(o.url,u)),typeof a=="string")return a;let d=U.frameSizes(a);return d===null||d.length===0?"no frames":U.separatorEnds(d,o.time,o.duration/d.length,U.BLACKS[o.height])}async function xi(o,a){if(T||o.length===0||!a.every(b=>b==="TypeError"))return!1;let u=o.filter(b=>b.height===Tt).pop(),d=u?await Me(u.url,null):"none",f=typeof d=="string"?d:await Me(u.url,qe);return typeof d!="string"&&f==="TypeError"}function Yi(o){if(o===void 0)return!1;let a=o.times-dt;return a<0||a<ue&&Date.now()/1e3-o.at>=ee*2**a}function Xi(o,a){try{if(!y||!a)return;let u=kt.get(Xe(o));if(!u)return;let d=U.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(d===null||d.length===0)return;for(let f of U.separatorEnds(d,u.time,u.duration/d.length,U.PLAYED[u.height]))M.push(f);B=Math.max(B,u.time+u.duration),W++,M=M.filter(f=>f>=B-2*At)}catch{}}async function Qi(o,a,u,d){let f=o-At,v=r.reduce((q,P)=>Math.max(q,P.time+P.duration),-1/0)+(Date.now()/1e3-p)-te,x=Math.min(a-He,v,o+At),S=u,A=Mt===null||o<Mt-Ct||o>Mt+(S-le)+Ct;Mt=o,le=S,A&&(B=-1/0,ge=S),bt=Vi(bt,B>=o+gi?M:null,o,A,S-ge<mi);let I=()=>{let q=[];for(let P of g.values())for(let N of P.ends)q.push(N);return q},D=new Set;for(;;){let q=r.filter(N=>(!T||N.height===Tt)&&N.time+N.duration>f&&N.time<x&&!D.has(N.key)&&bt.some(z=>N.time+N.duration>z[0]&&N.time<z[1])&&(!g.has(N.key)||Yi(w.get(N.key))));if(q.forEach(N=>D.add(N.key)),q.length>0){let N=await X(q,T?Ve:Ge,vi);if(d!==H)return;let z=await xi(q,N);if(d!==H)return;if(z){T=!0,R+=q.length,j="TypeError",_="segments "+g.size+", whole "+Tt+"p next, failed "+R+" ("+j+")";return}q.forEach((G,st)=>{let it=typeof N[st]=="string";it?(w.set(G.key,{times:(w.has(G.key)?w.get(G.key).times:0)+1,at:Date.now()/1e3}),R++,j=N[st]):w.delete(G.key),g.set(G.key,{time:G.time,ends:it?[]:N[st]})})}let P=bi(bt,I(),f,x);if(P.every((N,z)=>N[0]===bt[z][0]&&N[1]===bt[z][1]))break;bt=P}for(let q of Array.from(g.keys()))g.get(q).time>=o-2*At||(g.delete(q),w.delete(q));let Y=I();C=U.separatedBreaks(Y),_="segments "+g.size+(T?" whole "+Tt+"p":"")+", blacks "+Y.length+", breaks "+C.length+(R>0?", failed "+R+" ("+j+")":"")+(W>0?", played "+W:"")}async function Je(o,a,u){let d=[];for(let x=o;x<=a;x+=4)(!lt.has(x)||yt.has(x)&&yt.get(x)<dt)&&d.push(x);if(d.length===0)return;let f=nt,b=gt,v=await X(d,4,async x=>{if(u!==H)return null;let S=await tt(b+"/"+x,ht,vt);if(S===null)return null;let A=Z(S,ht,0);return[U.score(f,A),f.lower?U.score(f.lower,A):null]});u!==H||f!==nt||d.forEach((x,S)=>{v[S]===null?yt.set(x,(yt.get(x)||0)+1):yt.delete(x),lt.set(x,v[S]===null?f.usual:v[S][0]),f.lower&&It.set(x,v[S]===null?f.lower.usual:v[S][1])})}async function wi(o,a){let u=gt;return(await X(o,4,async d=>{if(a!==H)return null;let f=await tt(u+"/"+d,ht,vt);return f===null?null:Z(f,ht,0)})).filter(d=>d!==null)}function Si(o){if(o.length===0)return null;let a=U.track(o.length,ht,vt);return o.forEach((u,d)=>a.add(d,u)),a.logo()}async function Ji(o,a,u){let d=[];for(let x=o-1200;x<=Math.min(a,o+1200);x+=28)d.push(x);let f=await wi(d,u);if(u!==H)return;if(f.length===0){ki(o);return}let b=Si(f);b!==null&&b.channel&&se.set(gt,U.alone(b));let v=null;if(b===null){let x=se.get(gt);if(x&&U.seenIn(x,f,.4))v=x;else if(re!==gt){let S=await Zi(o,u);if(u!==H)return;S!==null&&(se.set(gt,S),U.seenIn(S,f,.4)&&(v=S))}}ne=o,nt=v||b,lt=new Map,It=new Map,yt=new Map,Ut=nt===null?"none in "+f.length+" pictures":"strength "+Math.round(nt.strength)+(nt.lower?", lower one "+Math.round(nt.lower.strength):"")+(v!==null?", kept":""),nt===null?ki(o):Ht=0}function ki(o){ne=o-900+Math.min(900,120*2**Ht),120*2**Ht<900&&Ht++}async function Zi(o,a){let u=null;for(let d=0;d<3;d++){let f=o-1200-d*2*1200,b=[];for(let S=f-2*1200;S<f;S+=28)b.push(S);let v=await wi(b,a);if(a!==H)return null;if(v.length===0){if(d===0)return null;break}let x=Si(v);if(x!==null&&x.channel){u=U.alone(x);break}}return re=gt,u}function Ei(o){let a=o;for(;lt.has(a-4);)a-=4;let u=[],d=[];for(let b=a;lt.has(b);b+=4)u.push(lt.get(b)),nt.lower&&d.push(It.has(b)?It.get(b):nt.lower.usual);let f=u.map(()=>!0);return{first:a,gone:U.gone(u,nt.usual,f),lowerGone:nt.lower?U.gone(d,nt.lower.usual,f):null}}async function tn(o,a,u){let d=Math.floor(o/4)*4,f=Math.floor((a-12)/4)*4;if(d>f)return;let b=Math.abs(d-ne),v=Vt.some(S=>S[0]<=d&&d<=S[1])&&b<=900+U.LOGO_MAX_S;if(b>900&&!v&&await Ji(d,f,u),nt===null||u!==H)return;await Je(d-64,Math.min(f,d+88),u);for(let S=0;S<4;S++){if(u!==H||!lt.has(d))return;let A=Ei(d),I=A.gone.length,D=A.first+I*4,Y=U.runs(U.solid(A.gone),U.BRIDGE).concat(A.lowerGone?U.runs(U.solid(A.lowerGone),U.BRIDGE):[]),q=Y.some(z=>z[1]+U.AROUND>=I&&(I-z[0])*4<=ft),P=(d-A.first)/4,N=Y.some(z=>z[0]<U.AROUND&&z[1]>=P&&(z[1]+1)*4<=ft);if(q&&D<=f)await Je(D,Math.min(f,D+120),u);else if(N&&A.first>d-ft)await Je(A.first-120,A.first-4,u);else break}if(u!==H||nt===null||!lt.has(d))return;let x=Ei(d);Vt=U.logoBreaks(x.gone,x.first,4,x.lowerGone);for(let S of Array.from(lt.keys()))S<d-_t&&lt.delete(S);for(let S of Array.from(It.keys()))S<d-_t&&It.delete(S);for(let S of Array.from(yt.keys()))S<d-_t&&yt.delete(S)}function Ze(){let o=h.liveRange(),a=h.currentTime();if(!o||typeof a!="number"||!isFinite(a)||!isFinite(o.end))return null;let u=h.absoluteTime(a),d=h.absoluteTime(o.end),f=Date.now()/1e3;return typeof u!="number"||typeof d!="number"||!(u>f-86400&&u<f+600)||!(d>=u)?null:{at:u,end:d,wall:f}}async function en(o){if(oe!==o){oe=o;try{let a=Ze();if(a===null||a.end-a.at<=60)return;Date.now()-_e>=We&&xt&&(_e=Date.now(),await Hi(o)),y&&o===H&&await Qi(a.at,a.end,a.wall,o),gt!==null&&o===H&&await tn(a.at,a.end,o)}catch(a){Ut="error: "+String(a&&a.message).slice(0,40)}finally{oe===o&&(oe=0)}}}function nn(){let o=null;try{let a=h.state();if(zt!==null&&(a==="playing"||a==="paused")){let u=h.currentTime();if(Lt!==null&&a==="playing"){let f=Lt;Lt=null,f.mine===H&&Ye(f.url,f.name,f.mine)}let d=f=>[f[0],f[1]-32];if(jt){if(!h.joining()){let f=Ze();if(f!==null){let b=I=>f.at>=I[0]&&f.at<I[1]-1&&I[1]<=f.end-2,v=Vt.map(I=>[U.offeredFrom(I,C),U.reachSeparated(d(I),C)[1]]),x=C.filter(b)[0],S=v.filter(I=>I[1]<=f.end-2),A=ie.filter(b)[0]||x&&[x[0],U.askedEnd(x,S)]||v.filter(b)[0];if(A){let I=h.mediaTime(A[1]);typeof I=="number"&&isFinite(I)&&I>u&&(o=I)}}Date.now()-Ce>=Ke&&(Ce=Date.now(),en(H))}}else{let f=S=>u>=S[0]&&u<S[1]-1,b=wt.filter(f)[0],v=qt.map(S=>[U.offeredFrom(S,wt),U.reachSeparated(d(S),wt)[1]]),x=b?[b[0],U.askedEnd(b,v)]:v.filter(f)[0];x&&(o=x[1])}}}catch{o=null}St=o,ae=h.show(St!==null)}function sn(){if(St===null||!ae)return!1;let o=St;return St=null,ae=h.show(!1),h.seek(o),!0}function rn(){let o={live:jt,offered:St!==null,skip_to:St};if(jt){o.marked=Gt,o.logo=gt===null?"no pictures":Ut,o.found=Vt.length,y&&(o.separators=_);try{let a=Ze();o.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{o.clock="error"}}else o.recording=ut,o.breaks=qt.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.separators=_,o.separated=wt.map(a=>[Math.round(a[0]),Math.round(a[1])]);return o}return{load:$,tick:nn,skip:sn,report:rn,played:Xi}}var qi="0.1.22";function yn(){let h=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(h),e=/wv|WebView/i.test(h)||window.navigator.standalone===!0;return t||e}var bn={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ji(h){if(!h)return"Inconnu";let t=h.toLowerCase();return bn[t]||h.toUpperCase()}function je(h){let t=h.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let i=e,n=e.length%4;n&&(i+="=".repeat(4-n));let s=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(s)}catch{return null}}var _i=class extends Zt{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Fi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=yn(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${qi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(i=>this._parseChannel(i)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(i&&i.children){let n=i.children.filter(s=>s.media_content_id.startsWith("cast:")).map(s=>({mediaContentId:s.media_content_id,title:s.title}));this._castTargets=n,this._isMobile&&n.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=n[0].mediaContentId),console.log(`[Molotov Panel] Found ${n.length} cast targets`)}}catch(i){console.error("[Molotov Panel] Failed to fetch cast targets:",i),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});i&&i.children?(this._recordings=i.children.map(n=>{let s=je(n.media_content_id);return{mediaContentId:n.media_content_id,title:n.title,thumbnail:n.thumbnail,description:s?.desc||null,isFolder:!!s?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(i){console.error("[Molotov Panel] Failed to load recordings:",i),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(i=>i.isFolder);e.length>0&&(await Promise.all(e.map(i=>this._fetchRecordingEpisodes(i))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let i=new Map;for(let s of e.children){if(!s.media_content_id.startsWith("tonight_program:"))continue;let l=s.media_content_id.split(":");if(l.length<6)continue;let m=l[1],E=decodeURIComponent(l[2]),O=decodeURIComponent(l[3]),J=parseInt(l[4])*1e3,F=parseInt(l[5])*1e3,ot=l.length>6?decodeURIComponent(l.slice(6).join(":")):"",rt=s.title;rt.startsWith("\u{1F534} ")&&(rt=rt.substring(3));let at=rt.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);at&&(rt=at[1]);let ct={mediaContentId:s.media_content_id,title:rt,thumbnail:s.thumbnail,start:J,end:F,description:ot};i.has(m)||i.set(m,{id:m,name:E,thumbnail:O,programs:[]}),i.get(m).programs.push(ct)}let n=Array.from(i.values());for(let s of n)s.programs.sort((l,m)=>l.start-m.start);this._tonightChannels=n,console.log(`[Molotov Panel] Loaded tonight EPG for ${n.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedRecordings[i]){this._expandedRecordings={...this._expandedRecordings,[i]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[i]||await this._fetchRecordingEpisodes(e);let n=this._recordingEpisodes[i]||[];if(n.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(n.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(n[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[i]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=t.mediaContentId;i.startsWith("recording:")&&(i=i.substring(10));let n=this._buildPlayMediaId(`replay:${i}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"recording"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._recordingEpisodes={...this._recordingEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch recording episodes:",n),this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording episode failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let i=e[1],n=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return n?`cast:${i}:${n}:${t}`:`cast:${i}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let i=je(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:i?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[i,n]=e.split("|"),s=null;if(n)try{let rt=n,at=n.length%4;at&&(rt+="=".repeat(4-at)),s=decodeURIComponent(escape(atob(rt.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let l=i.split(":"),m,E,O;l[0]==="program"?(m=l[1],E=l[2]?parseInt(l[2])*1e3:null,O=l[3]?parseInt(l[3])*1e3:null):l[0]==="live"&&(m=l[1]);let J=t.title.split(" - "),F=J[0],ot=J.slice(1).join(" - ")||"Direct";return{id:m,name:F,thumbnail:t.thumbnail,mediaContentId:i,currentProgram:{title:ot,description:s,start:E,end:O},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let i=e.id;if(this._expandedChannels[i]){this._expandedChannels={...this._expandedChannels,[i]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[i]:!0},this._channelPrograms[i]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let i=t.id;this._loadingPrograms={...this._loadingPrograms,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${i}`,media_content_type:"channel"});if(n&&n.children){let s=n.children.filter(l=>l.media_content_id.startsWith("replay:")).map(l=>this._parseReplayItem(l,t));this._channelPrograms={...this._channelPrograms,[i]:s}}}catch(n){console.error("[Molotov Panel] Failed to fetch channel replays:",n),this._channelPrograms={...this._channelPrograms,[i]:[]}}this._loadingPrograms={...this._loadingPrograms,[i]:!1},this.requestUpdate()}_parseReplayItem(t,e){let i=je(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:i?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play replay failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let i=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(i!==this._searchToken)return;if(n&&n.children){let s=n.children.filter(m=>m.media_content_id.startsWith("search_result:")).map(m=>this._parseSearchResult(m)),l=await this._filterResultsWithEpisodes(s,e,i);if(i!==this._searchToken)return;this._searchResults=l,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(n){if(i!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",n),this._searchResults=[]}i===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,i){let n=t.map(async l=>{try{let m=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:l.mediaContentId,media_content_type:"search_result"});if(m&&m.children){let E=this._parseEpisodeChildren(m.children);if(E.length>0)return(i===void 0||i===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[l.mediaContentId]:E}),l}return null}catch(m){return console.error(`[Molotov Panel] Failed to check episodes for "${l.title}":`,m),null}});return(await Promise.all(n)).filter(l=>l!==null)}_parseSearchResult(t){let e=je(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedResults[i]){this._expandedResults={...this._expandedResults,[i]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[i]:!0},this._resultEpisodes[i]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"search_result"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._resultEpisodes={...this._resultEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch episodes:",n),this._resultEpisodes={...this._resultEpisodes,[i]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[i]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,i,n){for(let s of Object.values(i)){let l=s.findIndex(m=>m.mediaContentId===t.mediaContentId);if(l!==-1){this._episodePlaylist=s,this._episodeIndex=l,this._episodeParentTitle=e,this._episodeIsRecording=n;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play episode failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],n=(e.attributes.local_streams||{})[this._sessionId];if(n&&n.url&&this._localPlaybackInitiated){let s=n.url,l=n.drm,m=n.selected_track;if(!this._playing||this._currentStreamUrl!==s){this._currentStreamUrl=s,this._streamData={url:s,drm:l,selectedTrack:m,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:n.live_thumbnails_url,recording:n.recording,separated_breaks:n.separated_breaks}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let E=this._selectedChannel;E?.currentProgram?.start&&E?.currentProgram?.end?(this._isLive=!0,this._programStart=E.currentProgram.start,this._programEnd=E.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let s=e.attributes.active_casts,l=e.attributes.cast_target;this._activeCasts=s,this._focusedCastHost=l||null;let m=l?s[l]?.skip_to:null;this._castSkipTo=typeof m=="number"?m:null,(!this._castPlaying||this._castTarget!==l)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=l,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",l,"total casts:",Object.keys(s).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let i=this._streamData.drm;i&&i.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:i.license_url,httpRequestHeaders:i.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=zi(this._adSkipEnv(t,e));let n=this._streamData.selectedTrack,s="fr";n?.track_audio&&(s=n.track_audio),e.setInitialMediaSettingsFor("audio",{lang:s}),n?.track_text&&e.setInitialMediaSettingsFor("text",{lang:n.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,l=>{let m=l.error?.message||l.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",m),this._playerError=m,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,n),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,l=>{this._player===e&&this._adSkip&&l.request&&l.request.mediaType==="video"&&l.response&&this._adSkip.played(l.request.url,l.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let i=()=>{try{let n=e.timeAsUTC();return typeof n=="number"&&isFinite(n)?n:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:n=>{let s=i();return s===null?null:s+(n-t.currentTime)},mediaTime:n=>{let s=i();return s===null?null:t.currentTime+(n-s)},show:n=>(this._adOffer!==n&&(this._adOffer=n,this.requestUpdate()),n),seek:n=>{t.currentTime=n}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((s,l)=>({index:l,lang:s.lang,label:ji(s.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(s=>s.index===e.index));let i=this._player.getTracksFor("text")||[];if(this._textTracks=i.map((s,l)=>({index:l,lang:s.lang,label:ji(s.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let s=this._player.getCurrentTrackFor("text");s&&(this._selectedTextIndex=i.findIndex(l=>l.index===s.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let i=t.getTracksFor("audio");if(!i||i.length===0)return;let s=t.getCurrentTrackFor("audio")?.lang||"",l="fr";if(e?.track_audio&&(l=e.track_audio),s!==l&&s!=="fra"&&s!=="fre"){let m=i.find(E=>E.lang===l||E.lang==="fra"||E.lang==="fre");!m&&(s==="en"||s==="eng"||s==="qaa")&&(m=i.find(E=>E.lang!=="en"&&E.lang!=="eng"&&E.lang!=="qaa")),m&&(console.log("[Molotov Panel] Switching audio to:",m.lang),t.setCurrentTrack(m))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let i=document.createElement("script");i.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",i.crossOrigin="anonymous",i.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},i.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(i)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let i=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,i))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let i=t.currentTarget.getBoundingClientRect(),n=(t.clientX-i.left)/i.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let l=this._player.duration(),m=n*l;this._player.seek(m)}}else if(this._duration){let s=this.shadowRoot.querySelector("video");s&&(s.currentTime=n*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let i=this.shadowRoot.querySelector("video");i&&(i.volume=e,i.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Math.floor(t%60);return e>0?`${e}:${i.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`:`${i}:${n.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let i=t-this._programStart;return Math.min(100,Math.max(0,i/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,i=this._castPlaying&&!this._castMinimized,n=!e&&!i;return k`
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
