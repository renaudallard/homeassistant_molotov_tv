var ti=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var _e=(m,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;m.removeChild(t),t=n}};var xt=`{{lit-${String(Math.random()).slice(2)}}}`,ei=`<!--${xt}-->`,bi=new RegExp(`${xt}|${ei}`),$e="$lit$",ge=class{constructor(t,e){this.parts=[],this.element=e;let n=[],s=[],u=document.createTreeWalker(e.content,133,null,!1),b=0,P=-1,T=0,{strings:z,values:{length:Y}}=t;for(;T<Y;){let q=u.nextNode();if(q===null){u.currentNode=s.pop();continue}if(P++,q.nodeType===1){if(q.hasAttributes()){let tt=q.attributes,{length:Z}=tt,et=0;for(let ot=0;ot<Z;ot++)vi(tt[ot].name,$e)&&et++;for(;et-- >0;){let ot=z[T],Vt=kn.exec(ot)[2],gt=Vt.toLowerCase()+$e,pt=q.getAttribute(gt);q.removeAttribute(gt);let nt=pt.split(bi);this.parts.push({type:"attribute",index:P,name:Vt,strings:nt}),T+=nt.length-1}}q.tagName==="TEMPLATE"&&(s.push(q),u.currentNode=q.content)}else if(q.nodeType===3){let tt=q.data;if(tt.indexOf(xt)>=0){let Z=q.parentNode,et=tt.split(bi),ot=et.length-1;for(let Vt=0;Vt<ot;Vt++){let gt,pt=et[Vt];if(pt==="")gt=Ot();else{let nt=kn.exec(pt);nt!==null&&vi(nt[2],$e)&&(pt=pt.slice(0,nt.index)+nt[1]+nt[2].slice(0,-$e.length)+nt[3]),gt=document.createTextNode(pt)}Z.insertBefore(gt,q),this.parts.push({type:"node",index:++P})}et[ot]===""?(Z.insertBefore(Ot(),q),n.push(q)):q.data=et[ot],T+=ot}}else if(q.nodeType===8)if(q.data===xt){let tt=q.parentNode;(q.previousSibling===null||P===b)&&(P++,tt.insertBefore(Ot(),q)),b=P,this.parts.push({type:"node",index:P}),q.nextSibling===null?q.data="":(n.push(q),P--),T++}else{let tt=-1;for(;(tt=q.data.indexOf(xt,tt+1))!==-1;)this.parts.push({type:"node",index:-1}),T++}}for(let q of n)q.parentNode.removeChild(q)}},vi=(m,t)=>{let e=m.length-t.length;return e>=0&&m.slice(e)===t},nn=m=>m.index!==-1,Ot=()=>document.createComment(""),kn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ni=133;function ii(m,t){let{element:{content:e},parts:n}=m,s=document.createTreeWalker(e,ni,null,!1),u=sn(n),b=n[u],P=-1,T=0,z=[],Y=null;for(;s.nextNode();){P++;let q=s.currentNode;for(q.previousSibling===Y&&(Y=null),t.has(q)&&(z.push(q),Y===null&&(Y=q)),Y!==null&&T++;b!==void 0&&b.index===P;)b.index=Y!==null?-1:b.index-T,u=sn(n,u),b=n[u]}z.forEach(q=>q.parentNode.removeChild(q))}var Bi=m=>{let t=m.nodeType===11?0:1,e=document.createTreeWalker(m,ni,null,!1);for(;e.nextNode();)t++;return t},sn=(m,t=-1)=>{for(let e=t+1;e<m.length;e++){let n=m[e];if(nn(n))return e}return-1};function xi(m,t,e=null){let{element:{content:n},parts:s}=m;if(e==null){n.appendChild(t);return}let u=document.createTreeWalker(n,ni,null,!1),b=sn(s),P=0,T=-1;for(;u.nextNode();)for(T++,u.currentNode===e&&(P=Bi(t),e.parentNode.insertBefore(t,e));b!==-1&&s[b].index===T;){if(P>0){for(;b!==-1;)s[b].index+=P,b=sn(s,b);return}b=sn(s,b)}}var ji=new WeakMap;var me=m=>typeof m=="function"&&ji.has(m);var _t={},En={};var ee=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=ti?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,s=document.createTreeWalker(t,133,null,!1),u=0,b=0,P,T=s.nextNode();for(;u<n.length;){if(P=n[u],!nn(P)){this.__parts.push(void 0),u++;continue}for(;b<P.index;)b++,T.nodeName==="TEMPLATE"&&(e.push(T),s.currentNode=T.content),(T=s.nextNode())===null&&(s.currentNode=e.pop(),T=s.nextNode());if(P.type==="node"){let z=this.processor.handleTextExpression(this.options);z.insertAfterNode(T.previousSibling),this.__parts.push(z)}else this.__parts.push(...this.processor.handleAttributeExpressions(T,P.name,P.strings,this.options));u++}return ti&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Si=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:m=>m}),Gi=` ${xt} `,Gt=class{constructor(t,e,n,s){this.strings=t,this.values=e,this.type=n,this.processor=s}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let s=0;s<t;s++){let u=this.strings[s],b=u.lastIndexOf("<!--");n=(b>-1||n)&&u.indexOf("-->",b+1)===-1;let P=kn.exec(u);P===null?e+=u+(n?Gi:ei):e+=u.substr(0,P.index)+P[1]+P[2]+$e+P[3]+xt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Si!==void 0&&(e=Si.createHTML(e)),t.innerHTML=e,t}};var An=m=>m===null||!(typeof m=="object"||typeof m=="function"),Pn=m=>Array.isArray(m)||!!(m&&m[Symbol.iterator]),Oe=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let s=0;s<n.length-1;s++)this.parts[s]=this._createPart()}_createPart(){return new rn(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let u=n[0].value;if(typeof u=="symbol")return String(u);if(typeof u=="string"||!Pn(u))return u}let s="";for(let u=0;u<e;u++){s+=t[u];let b=n[u];if(b!==void 0){let P=b.value;if(An(P)||!Pn(P))s+=typeof P=="string"?P:String(P);else for(let T of P)s+=typeof T=="string"?T:String(T)}}return s+=t[e],s}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},rn=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==_t&&(!An(t)||t!==this.value)&&(this.value=t,me(t)||(this.committer.dirty=!0))}commit(){for(;me(this.value);){let t=this.value;this.value=_t,t(this)}this.value!==_t&&this.committer.commit()}},ye=class m{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ot()),this.endNode=t.appendChild(Ot())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ot()),t.__insert(this.endNode=Ot())}insertAfterPart(t){t.__insert(this.startNode=Ot()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}let t=this.__pendingValue;t!==_t&&(An(t)?t!==this.value&&this.__commitText(t):t instanceof Gt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Pn(t)?this.__commitIterable(t):t===En?(this.value=En,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ee&&this.value.template===e)this.value.update(t.values);else{let n=new ee(e,t.processor,this.options),s=n._clone();n.update(t.values),this.__commitNode(s),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,s;for(let u of t)s=e[n],s===void 0&&(s=new m(this.options),e.push(s),n===0?s.appendIntoPart(this):s.insertAfterPart(e[n-1])),s.setValue(u),s.commit(),n++;n<e.length&&(e.length=n,this.clear(s&&s.endNode))}clear(t=this.startNode){_e(this.startNode.parentNode,t.nextSibling,this.endNode)}},on=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}if(this.__pendingValue===_t)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=_t}},an=class extends Oe{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Tn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Tn=class extends rn{},wi=!1;(()=>{try{let m={get capture(){return wi=!0,!1}};window.addEventListener("test",m,m),window.removeEventListener("test",m,m)}catch{}})();var ln=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=s=>this.handleEvent(s)}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let u=this.__pendingValue;this.__pendingValue=_t,u(this)}if(this.__pendingValue===_t)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),s=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=Vi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=_t}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Vi=m=>m&&(wi?{capture:m.capture,passive:m.passive,once:m.once}:m.capture);function si(m){let t=be.get(m.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},be.set(m.type,t));let e=t.stringsArray.get(m.strings);if(e!==void 0)return e;let n=m.strings.join(xt);return e=t.keyString.get(n),e===void 0&&(e=new ge(m,m.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(m.strings,e),e}var be=new Map;var ne=new WeakMap,ri=(m,t,e)=>{let n=ne.get(t);n===void 0&&(_e(t,t.firstChild),ne.set(t,n=new ye(Object.assign({templateFactory:si},e))),n.appendInto(t)),n.setValue(m),n.commit()};var In=class{handleAttributeExpressions(t,e,n,s){let u=e[0];return u==="."?new an(t,e.slice(1),n).parts:u==="@"?[new ln(t,e.slice(1),s.eventContext)]:u==="?"?[new on(t,e.slice(1),n)]:new Oe(t,e,n).parts}handleTextExpression(t){return new ye(t)}},oi=new In;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var N=(m,...t)=>new Gt(m,t,"html",oi);var Ei=(m,t)=>`${m}--${t}`,Mn=!0;typeof window.ShadyCSS>"u"?Mn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Mn=!1);var Hi=m=>t=>{let e=Ei(t.type,m),n=be.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},be.set(e,n));let s=n.stringsArray.get(t.strings);if(s!==void 0)return s;let u=t.strings.join(xt);if(s=n.keyString.get(u),s===void 0){let b=t.getTemplateElement();Mn&&window.ShadyCSS.prepareTemplateDom(b,m),s=new ge(t,b),n.keyString.set(u,s)}return n.stringsArray.set(t.strings,s),s},Wi=["html","svg"],Ki=m=>{Wi.forEach(t=>{let e=be.get(Ei(t,m));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:s}}=n,u=new Set;Array.from(s.querySelectorAll("style")).forEach(b=>{u.add(b)}),ii(n,u)})})},Pi=new Set,Yi=(m,t,e)=>{Pi.add(m);let n=e?e.element:document.createElement("template"),s=t.querySelectorAll("style"),{length:u}=s;if(u===0){window.ShadyCSS.prepareTemplateStyles(n,m);return}let b=document.createElement("style");for(let z=0;z<u;z++){let Y=s[z];Y.parentNode.removeChild(Y),b.textContent+=Y.textContent}Ki(m);let P=n.content;e?xi(e,b,P.firstChild):P.insertBefore(b,P.firstChild),window.ShadyCSS.prepareTemplateStyles(n,m);let T=P.querySelector("style");if(window.ShadyCSS.nativeShadow&&T!==null)t.insertBefore(T.cloneNode(!0),t.firstChild);else if(e){P.insertBefore(b,P.firstChild);let z=new Set;z.add(b),ii(e,z)}},Ti=(m,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,s=ne.has(t),u=Mn&&t.nodeType===11&&!!t.host,b=u&&!Pi.has(n),P=b?document.createDocumentFragment():t;if(ri(m,P,Object.assign({templateFactory:Hi(n)},e)),b){let T=ne.get(P);ne.delete(P);let z=T.value instanceof ee?T.value.template:void 0;Yi(n,P,z),_e(t,t.firstChild),t.appendChild(P),ne.set(t,T)}!s&&u&&window.ShadyCSS.styleElement(t.host)};var Ai;window.JSCompiler_renameProperty=(m,t)=>m;var ui={toAttribute(m,t){switch(t){case Boolean:return m?"":null;case Object:case Array:return m==null?m:JSON.stringify(m)}return m},fromAttribute(m,t){switch(t){case Boolean:return m!==null;case Number:return m===null?null:Number(m);case Object:case Array:return JSON.parse(m)}return m}},Ii=(m,t)=>t!==m&&(t===t||m===m),ai={attribute:!0,type:String,converter:ui,reflect:!1,hasChanged:Ii},li=1,ci=4,di=8,hi=16,pi="finalized",Le=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let s=this._attributeNameForProperty(n,e);s!==void 0&&(this._attributeToPropertyMap.set(s,n),t.push(s))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=ai){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Object.defineProperty(this.prototype,t,s)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(s){let u=this[t];this[e]=s,this.requestUpdateInternal(t,u,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ai}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(pi)||t.finalize(),this[pi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let s of n)this.createProperty(s,e[s])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Ii){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,s=e.converter||ui,u=typeof s=="function"?s:s.fromAttribute;return u?u(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,s=e.converter;return(s&&s.toAttribute||ui.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=ai){let s=this.constructor,u=s._attributeNameForProperty(t,n);if(u!==void 0){let b=s._propertyValueToAttribute(e,n);if(b===void 0)return;this._updateState=this._updateState|di,b==null?this.removeAttribute(u):this.setAttribute(u,b),this._updateState=this._updateState&~di}}_attributeToProperty(t,e){if(this._updateState&di)return;let n=this.constructor,s=n._attributeToPropertyMap.get(t);if(s!==void 0){let u=n.getPropertyOptions(s);this._updateState=this._updateState|hi,this[s]=n._propertyValueFromAttribute(e,u),this._updateState=this._updateState&~hi}}requestUpdateInternal(t,e,n){let s=!0;if(t!==void 0){let u=this.constructor;n=n||u.getPropertyOptions(t),u._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&hi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):s=!1}!this._hasRequestedUpdate&&s&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ci;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ci}get hasUpdated(){return this._updateState&li}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&li||(this._updateState=this._updateState|li,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ci}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ai=pi;Le[Ai]=!0;var Mi=Element.prototype,nr=Mi.msMatchesSelector||Mi.webkitMatchesSelector;var Cn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,fi=Symbol(),cn=class{constructor(t,e){if(e!==fi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Cn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ci=m=>new cn(String(m),fi),Xi=m=>{if(m instanceof cn)return m.cssText;if(typeof m=="number")return m;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${m}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ri=(m,...t)=>{let e=t.reduce((n,s,u)=>n+Xi(s)+m[u+1],m[0]);return new cn(e,fi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Ni={},ve=class extends Le{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(u,b)=>u.reduceRight((P,T)=>Array.isArray(T)?e(T,P):(P.add(T),P),b),n=e(t,new Set),s=[];n.forEach(u=>s.unshift(u)),this._styles=s}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Cn){let n=Array.prototype.slice.call(e.cssRules).reduce((s,u)=>s+u.cssText,"");return Ci(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Cn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Ni&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let s=document.createElement("style");s.textContent=n.cssText,this.renderRoot.appendChild(s)}))}render(){return Ni}};ve.finalized=!0;ve.render=Ti;ve.shadowRootOptions={mode:"open"};var j=(()=>{function it(i,d){let c=[],o=0;for(;o<i.length;){if(!i[o]){o++;continue}let a=o,h=o+1;for(;h<i.length&&h-a<=d+1;)i[h]&&(a=h),h++;c.push([o,a]),o=a+1}return c}function Un(i,d,c){let o=0;for(let _ of i)_&&o++;if(!(c>0)||o*2<i.length)return null;let a=it(i,3).filter(_=>(_[1]-_[0]+1)*c>=60),h=[];for(let _=0;_+1<a.length;_++){let w=a[_],k=a[_+1],R=d+(w[1]+1)*c,E=d+k[0]*c,C=0;for(let $=w[1]+1;$<k[0];$++)i[$]&&C++;E-R>=150&&E-R<=800&&C*2<k[0]-w[1]-1&&h.push([R,E])}return h}function qt(i,d,c){let o=new Array(i.length).fill(!1);for(let a=0;a<i.length;a++){if(!c[a])continue;let h=[];for(let _=Math.max(0,a-2);_<=Math.min(i.length-1,a+2);_++)c[_]&&h.push(i[_]);h.sort((_,w)=>_-w),o[a]=h[h.length>>1]<.5*d}return o}function xe(i){let d=new Array(i.length).fill(!1);for(let c of it(i,0))if(c[1]-c[0]+1>=5)for(let o=c[0];o<=c[1];o++)d[o]=!0;return d}function De(i,d,c,o,a){let h=xe(i),_=(C,$)=>{if(C<0||$>h.length)return!1;let r=0;for(let l=C;l<$;l++)h[l]||r++;return r>=8},w=C=>{let $=(C[1]+1-C[0])*d;return _(C[0]-15,C[0])&&_(C[1]+1,C[1]+1+15)&&$>=150&&$<=1200},k=it(h,7);if(!c||!o)return k.filter(w);let R=a?k.filter(C=>C[1]-C[0]+1>=10):k,E=[];for(let C of dn(R,c,o,d)){let $=R.filter(r=>r[0]>=C[0]&&r[1]<=C[1]);if(w(C)&&(!a||$.length===1||$.some(w)))E.push(C);else for(let r of $)w(r)&&E.push([r[0],r[1]])}return E}function dn(i,d,c,o){let a=[];for(let h of i){let _=a[a.length-1];_&&(h[1]+1-_[0])*o<=1200&&Fn(_[1]+1,h[0],d,c)?_[1]=h[1]:a.push([h[0],h[1]])}return a}function Fn(i,d,c,o){let a=0;for(let h=i;h<d;h++)(c[h]||o[h])&&a++;return d-i<=29&&a>=d-i-7&&hn(c,i,d)<=10&&hn(o,i,d)<=12}function hn(i,d,c){let o=0,a=0;for(let h=d;h<c;h++)o=i[h]?o+1:0,a=Math.max(a,o);return a}function un(i,d,c,o){let a=i,h=o?i.map((E,C)=>!E&&o[C]):null,_=o?i.map((E,C)=>E&&!o[C]):null,w=De(a,c,_,h,!0);if(o){a=new Array(i.length).fill(!1);let E=new Array(i.length).fill(!1);for(let C of w)for(let $=C[0];$<=C[1];$++)a[$]=i[$]&&o[$],E[$]=i[$]&&!o[$];w=De(a,c,E,h)}let k=xe(a),R=o?jn(i,o,w,d,c):[];return w.map(E=>{let C=it(k.slice(E[0],E[1]+1),0),$=pn(o?fn(C,E[0],i,o):C);return[d+(E[0]+$[0])*c,d+(E[0]+$[1]+1)*c]}).concat(R)}function pn(i){let d=0,c=i.length-1;for(;c>d&&i[c][1]-i[c][0]+1<10;)c--;for(;d<c&&i[d][1]-i[d][0]+1<10;)d++;return[i[d][0],i[c][1]]}function fn(i,d,c,o){let a=[];for(let h of i){let _=a[a.length-1];_&&!Bn(d+_[1]+1,d+h[0],c,o)?_[1]=h[1]:a.push([h[0],h[1]])}return a}function Bn(i,d,c,o){let a=0;for(let h=i;h<d;h++)if(!c[h]&&!o[h]||(a=o[h]?0:a+1,a>=5))return!0;return!1}function jn(i,d,c,o,a){let h=xe(i),_=(k,R)=>{if(k<0||R>h.length)return!1;let E=0;for(let C=k;C<R;C++)h[C]||E++;return E>=12},w=[];for(let k of De(d,a)){if(c.some(r=>r[0]<=k[1]&&k[0]<=r[1]))continue;let R=0;for(let r=k[0];r<=k[1];r++)i[r]&&R++;if(R<.5*(k[1]-k[0]+1))continue;let E=-1,C=-1;for(let r=k[0];r<=k[1];r++)h[r]&&(E<0&&(E=r),C=r+1);if(E<0||(C-E)*a<150||!_(E-15,E)||!_(C,C+15))continue;let $=pn(fn(it(h.slice(k[0],k[1]+1),0),k[0],i,d));w.push([o+(k[0]+$[0])*a,o+(k[0]+$[1]+1)*a])}return w}function zn(i,d){if(i===null)return d||[];if(d===null)return i;let c=[];for(let o of i)for(let a of d){let h=Math.max(o[0],a[0]),_=Math.min(o[1],a[1]);_-h<60||c.push([Math.abs(o[0]-a[0])<=90?a[0]:h,Math.abs(o[1]-a[1])<=90?a[1]:_])}return c}function _n(i,d,c){let o=Math.floor(d*.22),a=Math.floor(c*.22),h=o-1,_=a-1,w=h*_,k=[[0,0],[d-o,0],[0,c-a],[d-o,c-a]],R=k.map(()=>new Uint8Array(w>0?i*w:0)),E=new Array(i).fill(!1),C=-1;function $(g,A){if(!(w<=0||g<0||g>=i||A.length<d*c)){for(let I=0;I<k.length;I++){let L=k[I][0],D=k[I][1],M=R[I],O=g*w;for(let U=0;U<_;U++){let G=(D+U)*d+L;for(let F=0;F<h;F++){let B=A[G];M[O++]=Math.min(255,Math.abs(A[G+1]-B)+Math.abs(A[G+d]-B)),G++}}}E[g]=!0}}function r(g,A,I){let L=R[g],D=new Uint8Array(w);for(let G=0;G<w;G++){I.fill(0);for(let V of A)I[L[V*w+G]]++;let F=0,B=0;for(;F+I[B]<=A.length>>1;)F+=I[B++];D[G]=B}let M=Math.max(1,Array.from(D).sort((G,F)=>G-F)[Math.floor(w*.92)]),O=[],U=0;for(let G=0;G<w;G++)D[G]>=M&&(O.push(G),U+=D[G]);return O.length===0?null:{corner:g,median:D,mask:O,strength:U/O.length,whole:U}}function l(g,A,I,L){let D=null;for(let M=g;M<A;M++){let O=r(M,I,L);O!==null&&(D===null||O.strength>D.strength)&&(D=O)}return D}function p(g,A){let I=R[g.corner],L=new Float64Array(i),D=[];for(let M of A){let O=M*w,U=0;for(let G of g.mask)U+=Math.min(I[O+G],g.median[G]);L[M]=U/g.whole,D.push(L[M])}return D.sort((M,O)=>M-O),g.score=L,g.usual=D[D.length>>1],g}function y(){let g=[];for(let U=0;U<i;U++)E[U]&&g.push(U);if(w<=0||g.length<30)return null;let A=new Int32Array(256),I=U=>U!==null&&U.strength>=25?U:null,L=U=>U!==null&&U.strength>=30?U:null,D=l(2,R.length,g,A),M=C<0?I(l(0,2,g,A)):C<2?r(C,g,A):null,O=M!==null?M:C<0?I(D):r(C,g,A);return O===null?null:(C=O.corner,p(O,g),O.lower=M!==null&&L(D)!==null?p(D,g):null,O)}function f(g){let A=k[g.corner][0],I=k[g.corner][1];return{width:d,points:g.mask.map(L=>(I+Math.floor(L/h))*d+A+L%h),pattern:g.mask.map(L=>g.median[L]),whole:g.whole,usual:g.usual,strength:g.strength,lower:g.lower?f(g.lower):null,channel:g.corner<2}}function x(){let g=y();return g===null?null:f(g)}function v(){let g=y();return g===null?null:qt(g.score,g.usual,E)}function S(){let g=y();if(g===null)return null;let A=qt(g.score,g.usual,E),I=g.lower,L=f(g);return{channel:L.channel,strong:Zn(L),each:E.map((D,M)=>D?[g.score[M]/g.usual,I?I.score[M]/I.usual:null,A[M]]:null)}}return{add:$,logo:x,gone:v,pictures:S,breaks:(g,A)=>{let I=y();if(I===null)return null;let L=I.lower?qt(I.lower.score,I.lower.usual,E):null;return un(qt(I.score,I.usual,E),g,A,L)}}}function gn(i){return i.lower?Object.assign({},i,{lower:null}):i}function Gn(i,d,c){let o=0;for(let a of d)mn(i,a)>=.5*i.usual&&o++;return o>=c*d.length}function mn(i,d){let c=0;for(let o=0;o<i.points.length;o++){let a=i.points[o],h=d[a];c+=Math.min(Math.abs(d[a+1]-h)+Math.abs(d[a+i.width]-h),i.pattern[o])}return c/i.whole}function Vn(i){let d=String(i).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let c of d){let o;try{o=atob(c)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let a=h=>{if(h<0||h>=o.length)throw new RangeError("short");return o.charCodeAt(h)};try{if(a(13)===5&&!(a(18)&128))return(a(19)&128)!==0;for(let h=16;h+4<=o.length;h++){if(o.substr(h,4)!=="CUEI"||a(h-2)!==2)continue;let _=h+8;if(a(_)&128)continue;_++;let w=a(_);_++,w&128||(_+=1+6*a(_)),w&64&&(_+=5),_+=2+a(_+1);let k=a(_);if([34,48,50,52,54].indexOf(k)>=0)return!0;if([35,49,51,53,55].indexOf(k)>=0)return!1}}catch{return null}return null}return null}function Ue(i){let d=[];if(i.some(c=>c.signalled))for(let c of i)for(let o of c.marks){if(!o.opens)continue;let a=null;if(o.duration!==null)a=o.at+o.duration;else{let h=c.marks.filter(_=>_.at>o.at).map(_=>_.at);a=h.length>0?Math.min.apply(null,h):c.end}a!==null&&a>o.at&&d.push([o.at,a])}else{let c=o=>o.end-o.start;for(let o=1;o+1<i.length;o++){let a=i[o-1],h=i[o],_=i[o+1];if(a.end===null||h.end===null||_.end===null)continue;c(h)<10&&c(a)>=60&&c(a)<=420&&c(_)>=60&&c(_)<=420&&d.push([a.start,_.end])}if(d.length>0)for(let o=1;o+1<i.length;o++){let a=i[o-1],h=i[o],_=i[o+1];if(a.end===null||h.end===null)continue;c(h)>=60&&c(h)<=420&&c(a)>420&&(_.end===null||c(_)>420)&&d.push([h.start,h.end])}}return st(d,10)}function st(i,d){let c=[];for(let o of i.slice().sort((a,h)=>a[0]-h[0])){let a=c[c.length-1];a&&o[0]-a[1]<=d?a[1]=Math.max(a[1],o[1]):c.push([o[0],o[1]])}return c}let at={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},H=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},at),Dt=10,Ht=20,wt=10,lt=.05,ie=.01,kt=.1,rt=.2,Wt=6,yn=90,Et=60,ct=100,Kt=3,Pt=.25,St=.7,Tt=5,bn=40,Yt=2,Xt=24,Fe=3,Ut=2,mt=.4,At=16,Be=4,X=15,Se=5,we=3,se=.02,je=.1,It=32,dt=90,yt=6,bt=4,ke=2,vn=12,Mt=360,Ee=90,Ft=60,Ct=2,re=5,Bt=.5,oe=.09,ze=.05,ft=1,vt=10,ae=90,Ge=2,Jt=4,le=180,ht=20,jt=24,ce=4,Pe=3,Rt=.5,Te=60,Ae=20,Nt=27,Qt=65536,Ve=1e4;function Ie(i,d){return String.fromCharCode(i[d+4],i[d+5],i[d+6],i[d+7])}function Me(i){let d=new DataView(i.buffer,i.byteOffset,i.byteLength),c=0;for(;i.length-c>=8;){let o=d.getUint32(c);if(o<8||c+o>Qt)return null;if(Ie(i,c)==="moof")return c+o;c+=o}return null}function Ce(i,d,c,o){let a=[],h=c;for(;o-h>=8;){let _=d.getUint32(h);if(_<8||_>o-h)break;a.push({type:Ie(i,h),from:h+8,to:h+_}),h+=_}return a}function qn(i){let d=Me(i);if(d===null||d>i.length)return null;let c=new DataView(i.buffer,i.byteOffset,i.byteLength),o=Ce(i,c,0,d).pop();if(!o||o.type!=="moof")return null;let a=Ce(i,c,o.from,o.to).filter(w=>w.type==="traf")[0];if(!a)return null;let h=[],_=-1;for(let w of Ce(i,c,a.from,a.to)){if(w.type!=="tfhd"&&w.type!=="trun")continue;let k=w.from;if(w.to-k<8)return null;let R=c.getUint32(k)&16777215;if(w.type==="tfhd"){let E=k+8;if(R&1&&(E+=8),R&2&&(E+=4),R&8&&(E+=4),R&16){if(E+4>w.to)return null;_=c.getUint32(E)}}else{let E=c.getUint32(k+4),C=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,$=k+8+(R&1?4:0)+(R&4?4:0);if(E>Ve-h.length||$+E*C>w.to||!(R&512)&&_<0)return null;for(let r=0;r<E;r++)h.push(R&512?c.getUint32($+(R&256?4:0)):_),$+=C}}return h}function xn(i,d,c,o){let a=[],h=0,_=0;for(let w=0;w<i.length;w++){let k=i[w];if(k>=0&&k<o.tiny){h++,_+=k;continue}h>=Dt&&h<=Ht&&_<=o.mean*h&&k>o.key&&a.push(d+w*c),h=0,_=0}return a}function zt(i,d,c){let o=0,a=0;for(let k=i.length-1;k>=0&&i[k]<c.tiny;k--)o++,a+=i[k];let h=0,_=0;for(let k=1;k<i.length&&i[k]<c.tiny;k++)h++,_+=i[k];let w=i[0]<c.key/wt&&h<Dt&&i[1+h]>c.key;return{tail:o,tailBytes:a,head:w?h:-1,headBytes:_,frame:d}}function de(i,d,c,o){if(i.tail<1||d.head<0)return null;let a=i.tail+1+d.head;return a<Dt||a>Ht||i.tailBytes+d.headBytes>o.mean*(a-1)?null:c+(1+d.head)*d.frame}function Re(i,d){let c={time:i.time,end:i.time+i.duration,height:i.height,ends:[],edges:null};if(d===null)return c;let o=i.duration/d.length;return o>=ie&&o<=kt&&(c.ends=xn(d,i.time,o,at[i.height]),c.edges=zt(d,o,at[i.height])),c}function qe(i,d){let c=[];for(let a of i)c.push(...a.ends);if(!d)return c;let o=i.slice().sort((a,h)=>a.height-h.height||a.time-h.time);for(let a=1;a<o.length;a++){let h=o[a-1],_=o[a];if(h.height!==_.height||Math.abs(_.time-h.end)>lt||h.edges===null||_.edges===null)continue;let w=de(h.edges,_.edges,_.time,at[_.height]);w!==null&&c.push(w)}return c}function Zt(i){let d=[];for(let o of i.slice().sort((a,h)=>a-h)){let a=d[d.length-1];a&&o-a[a.length-1]<=rt||(a&&o-a[a.length-1]<=Et?a.push(o):d.push([o]))}let c=[];for(let o=0;o<d.length;o++){let a=d[o],h=d[o+1],_=c[c.length-1];_&&!(_.length>=Kt&&a[0]-_[_.length-1]<=ct)&&(_=null),_&&a.length>=Kt?_.push(...a):_&&h&&h.length>=Kt&&h[0]-a[a.length-1]<=ct?(_.push(...a,...h),o++):c.push(a)}return c.filter(o=>o.length>=Wt&&o[o.length-1]-o[0]>=yn).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function W(i,d){let c=d.filter(o=>o[0]<i[1]&&o[1]>i[1])[0];return c?[i[0],c[1]]:i}function Q(i,d){let c=d.filter(o=>o.first!==void 0&&o[0]<i[1]&&o[1]>i[0]).map(o=>o.first);return c.length>0?Math.max(i[0],Math.min.apply(null,c)):i[0]}function te(i,d){return d.filter(c=>c[0]<i[1]&&c[1]>i[1]).reduce((c,o)=>Math.max(c,o[1]),i[1])}function He(i,d,c){let o=c>0?d:d-Tt+1;if(o<0||o+Tt>i.length)return null;let a=i.slice(o,o+Tt);if(a.some(_=>_[1]===null))return null;let h=_=>_[2]===null||c>0&&_[2]<.5?_[1]:(_[1]+_[2])/2;return h(i[d])>=.5&&a.map(h).sort((_,w)=>_-w)[Tt>>1]>=St}let $t=i=>i[2]===null?i[1]:Math.max(i[1],i[2]);function he(i,d){let c=d.filter(R=>R[1]!==null&&R[0]>=i[0]&&R[0]<=i[1]),o=c.filter(R=>R[3]).map(R=>R[0]-i[0]).concat([1/0])[0],a=null;for(let R=d.findIndex(E=>E[0]>=i[0])-1;R>=0;R--){let E=He(d,R,-1);if(E===null)break;if(E){a=d[R+1][0];break}}let h=null,_=d.findIndex(R=>R[0]>i[0]),w=d.findIndex(R=>R[0]>i[1]),k=w>0?He(d,w,1):null;for(;k===!1;)k=He(d,++w,1);if(k){let R=$=>$>_&&d[$][1]!==null&&$t(d[$])>=mt,E=1,C=-1;for(;;){if(R(w-1)){w--;continue}let $=0;for(let l=2;l<=Ut+2&&$===0;l++)w-l<=_||d.slice(w-l,w).some(p=>p[1]===null)||($t(d[w-l])>=(l>Ut+1?St:.5)||l<=Ut+1&&R(w-l)&&R(w-l-1)&&d[w][0]-d[w-l-1][0]<=At)&&($=l);if($!==0){w-=$;continue}let r=E-- >0?Hn(d,w,_):w;if(r===w)break;C=w,w=r}C>=0&&d[w-1][1]===null&&(w=C),d[w-1][1]!==null&&(h=d[w-1][0])}return{from:a,to:h,gone:c.filter(R=>R[3]).length/Math.max(1,c.length),seen:c.length,away:o}}function Hn(i,d,c){let o=a=>i[a][1]!==null&&i[a+1][1]!==null&&i[a][3]&&i[a+1][3]&&Math.abs(i[a][1]-i[a+1][1])<=se&&i[a+1][0]-i[a][0]<=Se;for(let a=d-1;a>=Math.max(d-1-we,c+1);a--){if(i[a][1]===null)return d;let h=a;for(;h-1>c&&o(h-1);)h--;let _=a-h+1;if(_>X||h-1===c&&o(c))return d;if(_>=Be&&i[h][1]>=je)return i[h-1][1]!==null?h:d}return d}function We(i){let d=[];for(let c of i.slice().sort((o,a)=>o-a))(d.length===0||c-d[d.length-1]>rt)&&d.push(c);return d}function Ne(i){for(let d of[1,2]){let c=i-d*Bt,o=Math.round(c/re),a=c-o*re;if(o>=d&&o*re<=d*It&&a>=-oe&&a<=ze)return!0}return!1}function Wn(i,d,c,o){let a=i[d][0],h=i[c][0],_=-1;for(;_+1<o.length&&o[_+1]<=a+ft;)_++;let w=o.findIndex(E=>E>h+vt);if(_<0||w<0||!o.some(E=>E>a+vt&&E<h+ft))return!1;for(let E=_+1;E<=w;E++)if(!Ne(o[E]-o[E-1]))return!1;let k=null,R=h;for(let E=c+1;E<i.length&&i[E][1]!==null&&i[E][3];E++)k===null&&(k=i[E][0]),R=i[E][0];return k!==null&&R-h>=Ft&&o.filter(E=>E>k+vt&&E<=R+ft).length>=Ct}function ue(i,d,c,o){let a=i.filter(E=>E[0]>=d&&E[0]<=c),h=We(o),_=0,w=null,k=null,R=()=>{w!==null&&a[k][0]-a[w][0]>_&&!Wn(a,w,k,h)&&(_=a[k][0]-a[w][0]),w=null};return a.forEach((E,C)=>{E[1]!==null&&(E[3]?R():(w===null&&(w=C),k=C))}),R(),_}function Kn(i,d,c,o){let a=E=>{let C=c.filter(r=>r[0]>=E&&r[1]!==null),$=0;for(;$<C.length&&$t(C[$])>=mt;)$++;return $>0?C[$-1][0]+o:E};if(d.from===null)return a(i[0]);let h=c.filter(E=>E[0]<=i.first),_=h.some((E,C)=>C>=yt-1&&i.first-E[0]<=dt&&h.slice(C+1-yt,C+1).filter($=>$t($)>=.5).length>=bt),w=c[h.length],k=w!==void 0&&$t(w)>=mt,R=h.length;for(;_&&!k&&R>0&&h[R-1][1]!==null&&$t(h[R-1])<mt;)R--;return R<h.length&&ue(h,d.from,h[R][0],[])<=It?a(Math.max(d.from,h[R][0])):a(Math.max(d.from,Ne(i[0]-i.first)?i.first:i[0]))}function Yn(i,d,c,o,a,h){if(d.from===null)return c;let _=d.from,w=1;for(let k of o.filter(R=>R[0]>=d.from&&R[0]<=i.first))w=$t(k)>=mt?w+1:0,w>=ke&&(k[0]-_<=vn||(w-1)*a>It)&&(_=k[0]+a);return i.first-_>h?c:Math.min(c,_)}function Xn(i,d,c,o,a,h,_){let w=[];for(let k of i){let R=h&&c!==null?he(k,c):null,E=R===null?null:a?Kn(k,R,c,o):k[0],C=R===null?null:Ze(R,o,a);if(R!==null&&Qe(R)&&C!==null&&C>E){let $=C-E>1200?Math.min(C,k[1]):C;if($>E&&ue(c,E,C,[])<=It){let r=Yn(k,R,E,c,o,_?Mt:Ee),l=i.some(p=>p[1]>=r-Et&&p[1]<=E)||d.some(p=>p[1]>=r&&p[1]<=E)||ue(c.map(p=>[p[0],p[1],p[2],$t(p)<St]),r,E,[])>It;w.push(Object.assign([k[0],k[1]],{first:k.first,from:E,to:$,offered:l?E:r}))}}else{if(R!==null&&Qe(R)&&C!==null)continue;d.some($=>$[0]<=k[0]&&k[1]<=$[1])&&w.push(k)}}return w}function Ke(i,d,c,o,a=[]){if(!o)return i;let h=he(i,d),_=Ze(h,c,!1);if(_===null)return i;let w=()=>_>i[0]&&ue(d,i[0],_,a)<=It,k=Object.assign([i[0],_],{first:i.first,placed:!0});return Qe(h)?w()?k:null:Jn(i,h,d,_,a)&&w()?k:i}function Jn(i,d,c,o,a){if(d.gone<Pt)return!1;let h=c.filter(E=>E[0]>=i[0]&&E[0]<=o),_=h.findIndex(E=>E[1]!==null&&E[3]);if(_<1)return!1;let w=We(a),k=w.findIndex(E=>Math.abs(E-i.first)<=rt),R=w.findIndex(E=>E>h[_-1][0]+vt);if(k<0||R-k<Fe)return!1;for(let E=k+1;E<=R;E++)if(!Ne(w[E]-w[E-1]))return!1;return!0}function Sn(i,d,c,o){let a=[],h=null,_=0,w=!1;for(let C=0;C<d.length;C++){let $=d[C];$[1]!==null&&$[3]?(h===null?(h=[$[0],$[0]],w=C>0&&d[C-1][1]!==null&&!d[C-1][3]):h[1]=$[0],_=0):h!==null&&++_>Ge&&(w&&a.push(h),h=null,_=0)}h!==null&&w&&a.push(h);let k=i.slice().sort((C,$)=>C-$),R=(C,$)=>$.some(r=>C.first<r[1]&&C[1]>r.first),E=[];for(let C of a){if(C[1]-C[0]<ae||C[1]-C[0]>1200)continue;let $=[];for(let l of k)l<=C[0]-c||l>C[1]+ht||($.length===0||l-$[$.length-1]>rt)&&$.push(l);if($.length<Jt||$.some((l,p)=>p>0&&l-$[p-1]>le))continue;let r=Object.assign([$[1],$[$.length-2]],{first:$[0]});!R(r,o)&&!R(r,E)&&E.push(r)}return E}function Ye(i,d,c,o,a){let h=a?Sn(d,c,o,i).map(_=>Ke(_,c,o,!0,d)).filter(_=>_!==null&&_.placed):[];return i.map(_=>Ke(_,c,o,a,d)).filter(_=>_!==null).concat(h)}function Xe(i,d){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(i)||i.indexOf("<![CDATA[")!==-1)return null;let c=[],o=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,a=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,h;for(;(h=o.exec(i))!==null;){if(h[1].slice(-1)==="/")continue;a.lastIndex=o.lastIndex;let _=a.exec(i);if(_===null)return null;let w=i.slice(o.lastIndex,_.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(w!==""){let k=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(h[1]);if(k===null)return null;c.push([d+Number(k[1])*3600+Number(k[2])*60+Number(k[3]),w])}o.lastIndex=a.lastIndex}return c}function pe(i,d){let c=d,o=[];for(let a of i)if(!(a.time+a.duration<=c)){if(!Array.isArray(a.cues)||!(a.duration>0)||!(a.time<=c+Rt)||a.cues.some(h=>!(h[0]>=a.time-Rt&&h[0]<=a.time+a.duration+Rt)))break;for(let h of a.cues)o.push(h);c=a.time+a.duration}return o.sort((a,h)=>a[0]-h[0]||a[1].length-h[1].length),{until:c,each:o}}function Je(i){for(let d=1;d<i.length;d++){let c=i[d-1],o=i[d];if(c[1].length>=ce&&o[1].length>c[1].length&&o[1].indexOf(c[1])===0&&o[0]-c[0]<=Pe)return c[0]}return null}function wn(i,d,c,o){if(!c)return null;let a=he(Object.assign([i,i],{first:i}),d).to;if(a===null)return null;let h=a;if(o!==null){let _=pe(o===void 0?[]:o,i);if(!(_.until>=a+Pe))return null;let w=Je(_.each.filter(k=>k[0]>=i));if(w!==null&&w<a&&(h=w),Qn(i,h-jt,d,_.each))return null}return h-jt>i?h-jt:null}function Qn(i,d,c,o){let a=Math.min(d,i+Te);if(a-i<Ae)return!1;let h=new Set(o.filter(k=>k[0]>=i&&k[0]<a).map(k=>k[0]+" "+k[1])).size,_=c.filter(k=>k[1]!==null&&k[0]>i&&k[0]<=a),w=_.filter(k=>k[1]>=mt).length;return h*60>=Nt*(a-i)&&_.length>0&&w*5>=_.length*2}function Qe(i){return i.seen>0&&i.gone>=Pt&&i.away<=Xt}function Ze(i,d,c){return i.to===null?null:i.to-(c?0:Yt*d)}function Zn(i){return i.channel&&i.strength>=bn}function tn(i,d){let c=[],o=[];for(let a of i.concat([[1/0,null,null,!1]])){if(a[1]!==null&&a[3]){o.push(a[0]);continue}o.length>=d&&c.push([o[0],o[o.length-1]]),o=[]}return c}return{runs:it,captionBreaks:Un,gone:qt,solid:xe,logoBreaks:un,combine:zn,track:_n,score:mn,alone:gn,seenIn:Gn,opens:Vn,markedBreaks:Ue,merge:st,moofEnd:Me,frameSizes:qn,separatorEnds:xn,segmentBlacks:Re,blackEnds:qe,separatedBreaks:Zt,reachSeparated:W,offeredFrom:Q,askedEnd:te,placed:he,recordingSeparated:Xn,livePlaced:Ke,awaySeparated:Sn,liveSeparated:Ye,tail:wn,cues:Xe,captions:pe,typed:Je,away:tn,BLACKS:at,PLAYED:H,SEP_WIDE_GAP_S:ct,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function $i(m){let gt=j.LOGO_MAX_S+160,pt=gt+120,nt=3,mi=2e4,$n=1e6,yi=400,On=4096,Lt=Math.min.apply(null,Object.keys(j.BLACKS).map(Number)),Ln=6,Dn=2,it=480,Un=20,qt=8,xe=20,De=64,dn=5,Fn=1,hn=8,un=60,pn=4,fn=3e4,Bn=4e3,jn=60,zn=j.LOGO_MAX_S,_n=150,gn=1e4,Gn=5*60*1e3,mn=10,Vn=2,Ue=2e4,st=240,at=135,H=0,Dt=null,Ht=!1,wt=null,lt=null,ie=[],kt=[],rt="none",Wt=null,yn=null,Et=!1,ct=!1,Kt=[],Pt=new Map,St=new Map,Tt=[],bn=0,Yt=new Map,Xt=[],Fe=0,Ut="none",mt=[],At=null,Be=[],X=null,Se="none",we=-1/0,se=0,je=new Map,It=null,dt=new Map,yt=new Map,bt=new Map,ke=0,vn=0,Mt=null,Ee=!1,Ft=null,Ct=!1,re=!1,Bt="none",oe=[],ze=0,ft=new Map,vt=new Map,ae=[],Ge=[],Jt=0,le="",ht=!1,jt=[],ce=[],Pe=-1/0,Rt=[],Te=0,Ae=new Map,Nt=[],Qt=null,Ve=0,Ie=[],Me=0;function Ce(r){let l=String(r).indexOf("?");return l<0?String(r):String(r).slice(0,l)}function qn(r,l){try{let p=r&&r.contentId,y=!!m.isLive(),f=p?Ce(p):null;wt=p||null;let x=l&&l.live_thumbnails_url;lt=y&&typeof x=="string"&&x.indexOf("https://")===0?x.replace(/\/+$/,""):null;let v=l&&l.tail_thumbnails_url;ct=lt===null&&y&&typeof v=="string"&&v.indexOf("https://")===0,ct&&(lt=v.replace(/\/+$/,"")),Ct=y&&!!(l&&l.separated_breaks===!0),re=!!(l&&l.edge_joined===!0);let S=!y&&!!(l&&l.recording)&&f!==null;if(yn=S?xn(l.sheets):null,Et=(S||Ct)&&l.placed_breaks===!0,f!==null&&f===Dt&&y===Ht){S&&/^error/.test(rt)&&(Wt={url:wt,name:Dt,mine:H});return}H++,Dt=f,Ht=y,Mt=null,Ee=m.show(!1),ie=[],kt=[],rt=S?"waiting":"none",Xt=[],Fe=0,Ut="none",mt=[],At=null,Be=[],Kt=[],Pt=new Map,St=new Map,Tt=[],X=null,Se="none",we=-1/0,se=0,It=null,dt=new Map,yt=new Map,bt=new Map,Bt=Ct?"waiting":"none",oe=[],ze=0,ft=new Map,vt=new Map,ae=[],Ge=[],Jt=0,le="",ht=!1,jt=[],ce=[],Pe=-1/0,Rt=[],Te=0,Ae=new Map,Nt=[],Qt=null,Ve=0,Ie=[],Me=0,Wt=S?{url:wt,name:Dt,mine:H}:null,bn=0}catch{rt="error"}}function xn(r){if(!r||typeof r!="object")return null;let{interval:l,first:p,last:y,across:f,urls:x}=r,v=S=>Number.isInteger(S)&&S>=0;return!(typeof l=="number"&&l>0&&l<=600)||!v(p)||!v(y)||p>y||!Number.isInteger(f)||f<1||f>100||!Array.isArray(x)||x.length===0||x.length>_n||!x.every(S=>typeof S=="string"&&S.indexOf("https://")===0)?null:{interval:l,first:p,last:y,across:f,urls:x.slice()}}function zt(r,l,p){let y=new Array(r.length),f=0,x=async()=>{for(;f<r.length;){let S=f++;y[S]=await p(r[S],S)}},v=[];for(let S=0;S<Math.min(l,r.length);S++)v.push(x());return Promise.all(v).then(()=>y)}async function de(r,l){let p=new AbortController,y=setTimeout(()=>p.abort(),Ue);try{let f=await fetch(r,{credentials:"omit",signal:p.signal});if(!f.ok)throw new Error("http "+f.status);if(l===void 0)return await f.text();let x=f.body.getReader(),v=new TextDecoder,S="",g=0;for(;;){let{done:A,value:I}=await x.read();if(A)return S+v.decode();if(g+=I.length,g>l)return p.abort(),null;S+=v.decode(I,{stream:!0})}}finally{clearTimeout(y)}}function Re(r,l,p){return new Promise(y=>{let f=new Image,x=setTimeout(()=>{f.onload=null,f.onerror=null,y(null)},Ue);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(x);try{Ft===null&&(Ft=document.createElement("canvas")),(Ft.width!==l||Ft.height!==p)&&(Ft.width=l,Ft.height=p);let v=Ft.getContext("2d",{willReadFrequently:!0});v.drawImage(f,0,0,l,p),y(v.getImageData(0,0,l,p).data)}catch{y(null)}},f.onerror=()=>{clearTimeout(x),y(null)},f.src=r})}function qe(r,l,p){let y=new Uint8Array(st*at),f=0;for(let x=0;x<at;x++){let v=(x*l+p)*4;for(let S=0;S<st;S++)y[f++]=r[v]*77+r[v+1]*150+r[v+2]*29>>8,v+=4}return y}function Zt(r){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function W(r,l){let p=[];for(let y=r.firstElementChild;y;y=y.nextElementSibling)y.localName===l&&p.push(y);return p}function Q(r,l){let p=W(r,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),l).href:l}function te(r,l,p,y){let f=y||W(r,"Representation")[0];if(!f)return[];let x=W(r,"SegmentTemplate")[0]||W(f,"SegmentTemplate")[0],v=x&&x.getAttribute("media");if(!v)return[];let S=Number(x.getAttribute("timescale")||1),g=Number(x.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(v))return[];let A=(F,B,V)=>F.replace(new RegExp("\\$"+B+"(?:%0(\\d{1,2})d)?\\$","g"),(K,J)=>J?String(V).padStart(Number(J),"0"):String(V)),I=(F,B)=>new URL(A(A(v.split("$RepresentationID$").join(f.getAttribute("id")),"Time",F),"Number",B),l).href,L=[],D=W(x,"SegmentTimeline")[0];if(D){let F=0,B=Number(x.getAttribute("startNumber")||1),V=W(D,"S");for(let K=0;K<V.length;K++){let J=V[K];J.getAttribute("t")!==null&&(F=Number(J.getAttribute("t")));let ut=Number(J.getAttribute("d")),fe=Number(J.getAttribute("r")||0);if(!(ut>0))return[];if(fe<0){let en=K+1<V.length?V[K+1].getAttribute("t"):null,Fi=en!==null?Number(en):p*S+g;fe=Math.ceil((Fi-F)/ut)-1}if(!(fe>=0))return[];for(let en=0;en<=fe;en++)if(L.push({time:(F-g)/S,duration:ut/S,url:I(F,B)}),F+=ut,B++,L.length>gn)return[]}return L}let M=Number(x.getAttribute("duration"))/S,O=Number(x.getAttribute("startNumber")||1);if(!(M>0))return[];let U=0;x.getAttribute("eptDelta")!==null?U=Number(x.getAttribute("eptDelta"))/S:U=(O-1)*M-g/S,U<0&&-U<M||(U=0);let G=x.getAttribute("endNumber")!==null?Number(x.getAttribute("endNumber")):O+Math.ceil((p-U)/M)-1;if(!(G>=O)||G-O+1>gn)return[];for(let F=O;F<=G;F++)L.push({time:(F-O)*M+U,duration:M,url:I("",F)});return L}function He(r){for(let l of W(r,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let p=W(l,"Representation")[0],y=W(l,"SegmentTemplate")[0]||p&&W(p,"SegmentTemplate")[0];if(!y)continue;let f=Number(y.getAttribute("presentationTimeOffset")||0)/Number(y.getAttribute("timescale")||1);return f>0&&isFinite(f)?f:0}return 0}async function $t(r,l){if(r.length===0)return null;let p=/<p\b[^<>]*>/g,y=0,f=await zt(r,4,async x=>{if(l!==H||y*20>r.length)return!0;try{let v=await de(x.url,$n).catch(()=>de(x.url,$n));if(v===null)throw new Error("too long");for(p.lastIndex=0;p.exec(v)!==null;){let S=v.indexOf("</p>",p.lastIndex);if(S<0)break;if(v.slice(p.lastIndex,S).replace(/<[^<>]*>/g,"").trim()!=="")return!0;p.lastIndex=S+4}return!1}catch{return y++,!0}});if(l!==H)throw new Error("superseded");if(y*20>f.length)throw new Error("captions unread");return j.captionBreaks(f,r[0].time,r[0].duration)}async function he(r,l,p,y,f,x,v){if(r.length===0||r.length>_n||p!==1||!(l>0))return null;let S=l,g=r[0].duration/S,A=j.track(r.length*S,st,at),I=async B=>(await zt(B,1,async K=>{if(f!==H)return!1;let J=await Re(r[K].url,l*st,at);if(J===null&&f===H&&(J=await Re(r[K].url,l*st,at)),J===null)return!1;for(let ut=0;ut<S;ut++)x(K*S+ut)&&A.add(K*S+ut,qe(J,l*st,ut*st));return!0})).every(K=>K),L=r.map((B,V)=>V).filter(B=>Array.from({length:S},(V,K)=>B*S+K).some(x));if(!await I(v?L:L.filter(B=>B%2===0)))throw new Error("thumbnails unread");let D=A.gone();if(D===null)return null;let M=B=>{if(B<0||B>=r.length)return!1;for(let V=B*S;V<(B+1)*S;V++)if(D[V])return!0;return!1};if(!v&&!await I(L.filter(B=>B%2===1&&(M(B-1)||M(B+1)))))throw new Error("thumbnails unread");let O=A.pictures();if(O===null)return null;let U=[];O.each.forEach((B,V)=>{let K=r[0].time+V*g;K>=0&&K<=y&&U.push(B===null?[K,null,null,!1]:[K,B[0],B[1],B[2]])});let G=Math.max(0,g-4);return{breaks:(A.breaks(r[0].time,g)||[]).map(B=>[B[0],B[1]-G]).filter(B=>B[1]>B[0]),pictures:U,step:g,strong:O.strong,channel:O.channel}}async function Hn(r,l,p){if(Yt.has(l)){let y=Yt.get(l);ie=y.breaks,kt=y.blacks===null?[]:Ne(y),rt="known",y.blacks===null&&await We(y,p);return}rt="searching";try{let y=new DOMParser().parseFromString(await de(r),"application/xml").documentElement,f=y?W(y,"Period"):[],x=y?Zt(y.getAttribute("mediaPresentationDuration")):NaN;if(y&&(y.getAttribute("type")==="dynamic"||!(x>0)))throw new Error("not whole yet");if(!y||f.length!==1){p===H&&(rt="not a recording");return}let v=Q(f[0],Q(y,r)),S=null,g=null,A=!1;for(let O of W(f[0],"AdaptationSet")){let U=W(O,"Representation")[0],G=O.getAttribute("mimeType")||U&&U.getAttribute("mimeType")||"",F=O.getAttribute("contentType")||G.split("/")[0];if(F==="text"&&S===null)S=await $t(te(O,v,x),p);else if(F==="image"&&!A){A=!0;let B=W(O,"EssentialProperty").concat(U?W(U,"EssentialProperty"):[]).filter(K=>/thumbnail_tile$/.test(K.getAttribute("schemeIdUri")||""))[0],V=/^(\d+)x(\d+)$/.exec(B&&B.getAttribute("value")||"");V&&(g=await he(te(O,v,x),Number(V[1]),Number(V[2]),x,p,()=>!0,Et))}if(p!==H)return}let I=A?null:yn;if(I!==null){let O=He(f[0]),U=I.urls.map((G,F)=>({time:F*I.across*I.interval-O,duration:I.across*I.interval,url:G}));if(g=await he(U,I.across,1,x,p,G=>G>=I.first&&G<=I.last,!0),p!==H)return}let L=g===null?null:g.breaks,D=j.combine(S,L).filter(O=>O[0]>0&&O[1]<x),M={breaks:D,blacks:null,pictures:g&&g.pictures,step:g&&g.step,strong:!!g&&g.strong,channel:!!g&&g.channel,period:f[0],base:v,total:x};if(Yt.set(l,M),Yt.size>20&&Yt.delete(Yt.keys().next().value),p!==H)return;ie=D,rt="found "+D.length+" (captions "+(S===null?"none":S.length)+", logo "+(L===null?"none":L.length)+(I!==null?" from sheets":"")+")",await We(M,p)}catch(y){p===H&&(rt="error: "+String(y&&y.message).slice(0,40),setTimeout(()=>{p===H&&/^error/.test(rt)&&(Wt={url:r,name:l,mine:p})},Gn*2**Math.min(bn++,12)))}}async function We(r,l){let p=r.breaks.concat(Et&&r.pictures!==null?j.away(r.pictures,Vn):[]);if(p.length===0){r.blacks=[];return}let y=await Wn(r.period,r.base,r.total,p,l);y!==null&&(r.blacks=y,l===H&&(kt=Ne(r),Bt+=", breaks "+kt.length+" (placed "+kt.filter(f=>f.to!==void 0).length+")"))}function Ne(r){return j.recordingSeparated(r.blacks,r.breaks,r.pictures,r.step,r.strong,Et,r.channel)}async function Wn(r,l,p,y,f){let x=[];Xe(r).forEach((M,O)=>{for(let U of te(M.set,Q(M.rep,Q(M.set,l)),p,M.rep))x.push({time:U.time,duration:U.duration,url:U.url,height:O})});let v=new Map,S=j.SEP_WIDE_GAP_S,g=y.map(M=>[Math.max(0,M[0]-S),Math.min(p,M[1]+S)]),A=()=>j.blackEnds(Array.from(v.values()).filter(M=>typeof M!="string"),re);for(;;){let M=[];x.forEach((U,G)=>{!v.has(G)&&(!ht||U.height===Lt)&&g.some(F=>U.time+U.duration>F[0]&&U.time<F[1])&&M.push(G)});for(let U=0;U<nt&&M.length>0;U++){let G=await zt(M,ht?Dn:Ln,B=>f===H?Je(x[B]):"stopped");if(f!==H)return null;let F=await wn(M.map(B=>x[B]),G);if(f!==H)return null;if(F){ht=!0,M=M.filter(B=>x[B].height===Lt),U=-1;continue}M.forEach((B,V)=>v.set(B,G[V])),M=M.filter((B,V)=>typeof G[V]=="string")}let O=ue(g,A(),0,p);if(O.every((U,G)=>U[0]===g[G][0]&&U[1]===g[G][1]))break;g=O}let I=Array.from(v.entries()).filter(([M])=>!ht||x[M].height===Lt);if(I.length===0)return null;let L=I.filter(([,M])=>typeof M=="string").length,D=A();return Bt="segments "+I.length+(ht?" whole "+Lt+"p":"")+", blacks "+D.length+(L>0?", failed "+L:""),L*mn>I.length?null:j.separatedBreaks(D)}function ue(r,l,p,y){let f=j.SEP_WIDE_GAP_S,x=v=>l.some(S=>S>v-f&&S<v+f);return r.map(v=>[v[0]>p&&x(v[0])?Math.max(p,v[0]-f):v[0],v[1]<y&&x(v[1])?Math.min(y,v[1]+f):v[1]])}function Kn(r,l,p,y,f){let x=j.SEP_WIDE_GAP_S,v=r.slice();y?v.push([p-it,p+x]):l===null&&!f&&v.push([p-it,p+it]);for(let g of l||[])v.some(A=>g>=A[0]&&g<=A[1])||v.push([g-x,g+x]);v.sort((g,A)=>g[0]-A[0]);let S=[];for(let g of v){let A=S[S.length-1];A&&g[0]<=A[1]?A[1]=Math.max(A[1],g[1]):S.push([g[0],g[1]])}return S.filter(g=>g[1]>=p-2*it)}async function Yn(r){try{let l=new DOMParser().parseFromString(await de(wt),"application/xml").documentElement;if(!l||r!==H)return;let p=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){Ut="no start time";return}let y=W(l,"Period"),f=y.map(S=>Zt(S.getAttribute("start"))),x=null,v=y.map((S,g)=>{let A=isFinite(f[g])?p+f[g]:x!==null?x:p,I=Zt(S.getAttribute("duration")),L=isFinite(I)?A+I:g+1<f.length&&isFinite(f[g+1])?p+f[g+1]:null,D=W(S,"EventStream").filter(O=>(O.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),M=[];for(let O of D){let U=Number(O.getAttribute("timescale")||1),G=Number(O.getAttribute("presentationTimeOffset")||0);for(let F of W(O,"Event")){let B=j.opens(new XMLSerializer().serializeToString(F));if(B===null)continue;let V=Number(F.getAttribute("duration")||0)/U;M.push({at:A+(Number(F.getAttribute("presentationTime")||0)-G)/U,duration:V>0?V:null,opens:B})}}return x=L,{start:A,end:L,marks:M,signalled:D.length>0}});Xt=j.markedBreaks(v),Ut="periods "+y.length+", breaks "+Xt.length,ct&&(Kt=Xn(l,p)),Ct&&(oe=Jn(l,p),Ae=Sn(l,p,oe),ze=Date.now()/1e3,Rt=Rt.filter(S=>{let g=Ae.get(S.name);return g&&Ze(g,S.sizes),!g}))}catch(l){r===H&&(Ut="error: "+String(l&&l.message).slice(0,40))}}function Xn(r,l){let p=[],y=Date.now()/1e3,f=Q(r,wt);for(let x of W(r,"Period")){let v=l+(Zt(x.getAttribute("start"))||0),S=W(x,"AdaptationSet").filter(M=>M.getAttribute("contentType")==="text"),g=S.filter(M=>W(M,"Role").some(O=>O.getAttribute("value")==="caption"))[0]||S[S.length-1],A=g&&W(g,"Representation")[0],I=A&&(W(g,"SegmentTemplate")[0]||W(A,"SegmentTemplate")[0]);if(!I||!W(I,"SegmentTimeline")[0])continue;let L=v-Number(I.getAttribute("presentationTimeOffset")||0)/Number(I.getAttribute("timescale")||1),D=Q(A,Q(g,Q(x,f)));for(let M of te(g,D,y-v,A)){let O=v+M.time;p.push({time:O,duration:M.duration,url:M.url,origin:L,key:Math.round(O*100)})}}return p}async function Ke(r,l,p){let y=Kt.filter(v=>v.time<l&&v.time+v.duration>r).slice(0,yi),f=y.filter(v=>!Pt.has(v.key)&&(St.get(v.key)||0)<nt);if(await zt(f,4,async v=>{if(p===H)try{let S=await de(v.url,mi);if(p!==H)return;let g=S===null?null:j.cues(S,v.origin);if(g===null)throw new Error("not a caption segment");Pt.set(v.key,g),St.delete(v.key)}catch{p===H&&St.set(v.key,(St.get(v.key)||0)+1)}}),p!==H)return[];let x=(r-pt)*100;for(let v of Array.from(Pt.keys()))v<x&&Pt.delete(v);for(let v of Array.from(St.keys()))v<x&&St.delete(v);return y.map(v=>({time:v.time,duration:v.duration,cues:Pt.has(v.key)?Pt.get(v.key):null}))}function Jn(r,l){let p=[],y=Date.now()/1e3,f=Q(r,wt);for(let x of W(r,"Period")){let v=l+(Zt(x.getAttribute("start"))||0);Xe(x).forEach((S,g)=>{let A=W(S.set,"SegmentTemplate")[0]||W(S.rep,"SegmentTemplate")[0];if(!A||!W(A,"SegmentTimeline")[0])return;let I=Q(S.rep,Q(S.set,Q(x,f)));for(let L of te(S.set,I,y-v,S.rep)){let D=v+L.time;p.push({time:D,duration:L.duration,url:L.url,height:g,key:g+" "+D})}})}return p}function Sn(r,l,p){let y=new Map(p.map(v=>[Ye(v.url),v])),f=Date.now()/1e3,x=Q(r,wt);for(let v of W(r,"Period")){let S=l+(Zt(v.getAttribute("start"))||0),g=new Set(Array.from(Xe(v).values()).map(A=>A.rep));for(let A of W(v,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let I of W(A,"Representation")){let L=Number(I.getAttribute("height")||A.getAttribute("height"));if(!j.PLAYED[L]||g.has(I))continue;let D=W(A,"SegmentTemplate")[0]||W(I,"SegmentTemplate")[0];if(!D||!W(D,"SegmentTimeline")[0])continue;let M=Q(I,Q(A,Q(v,x)));for(let O of te(A,M,f-S,I))y.set(Ye(O.url),{time:S+O.time,duration:O.duration,height:L})}}return y}function Ye(r){let l=Ce(r);return l.slice(l.lastIndexOf("/")+1)}function Xe(r){let l=new Map;for(let p of W(r,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let y of W(p,"Representation")){let f=Number(y.getAttribute("bandwidth")),x=Number(y.getAttribute("height")||p.getAttribute("height"));if(!(f>0)||!j.BLACKS[x])continue;let v=l.get(x);(!v||f<Number(v.rep.getAttribute("bandwidth")))&&l.set(x,{set:p,rep:y})}return l}async function pe(r,l){let p=new AbortController,y=setTimeout(()=>p.abort(),Ue);try{let f={credentials:"omit",signal:p.signal};l!==null&&(f.headers={Range:"bytes=0-"+(l-1)});let x=await fetch(r,f);if(!x.ok)return"http "+x.status;let v=new Uint8Array(await x.arrayBuffer());return l!==null&&v.length>l?v.subarray(0,l):v}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(y)}}async function Je(r){let l=await pe(r.url,ht?null:On);if(typeof l=="string")return l;let p=j.moofEnd(l);if(p===null)return"no header";if(p>l.length&&(l=await pe(r.url,p)),typeof l=="string")return l;let y=j.frameSizes(l);return y===null||y.length===0?"no frames":j.segmentBlacks(r,y)}async function wn(r,l){if(ht||r.length===0||!l.every(x=>x==="TypeError"))return!1;let p=r.filter(x=>x.height===Lt).pop(),y=p?await pe(p.url,null):"none",f=typeof y=="string"?y:await pe(p.url,On);return typeof y!="string"&&f==="TypeError"}function Qn(r){if(r===void 0)return!1;let l=r.times-nt;return l<0||l<pn&&Date.now()/1e3-r.at>=un*2**l}function Qe(r,l){try{if(!Ct||!l)return;let p=j.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(p===null||p.length===0)return;let y=Ye(r),f=Ae.get(y);f?Ze(f,p):(Rt.push({name:y,sizes:p}),Rt.length>De&&Rt.shift())}catch{}}function Ze(r,l){for(let f of j.separatorEnds(l,r.time,r.duration/l.length,j.PLAYED[r.height]))jt.push(f);let p=[];for(let f of ce.concat([[r.time,r.time+r.duration]]).sort((x,v)=>x[0]-v[0])){let x=p[p.length-1];x&&f[0]<=x[1]+.1?x[1]=Math.max(x[1],f[1]):p.push([f[0],f[1]])}Pe=r.time,Te++;let y=Pe-2*it;jt=jt.filter(f=>f>=y),ce=p.filter(f=>f[1]>=y).map(f=>[Math.max(f[0],y),f[1]])}async function Zn(r,l,p,y,f){let x=r-it,S=oe.reduce((F,B)=>Math.max(F,B.time+B.duration),-1/0)+(Date.now()/1e3-ze)-hn,g=Math.min(l-Fn,S,r+it),A=p,I=Qt===null||r<Qt-dn||r>Qt+(A-Ve)+dn,L=ce.some(F=>F[0]<=r&&F[1]>=r+Un),D=y.some(F=>F[0]<=r-qt&&F[1]>=r-qt),M=I&&(Qt===null||!(L&&D));Qt=r,Ve=A,M&&(Me=A),Nt=Kn(Nt,L?jt:null,r,M,A-Me<xe);let O=()=>j.blackEnds(Array.from(ft.values()),re),U=new Set;for(;;){let F=oe.filter(V=>(!ht||V.height===Lt)&&V.time+V.duration>x&&V.time<g&&!U.has(V.key)&&Nt.some(K=>V.time+V.duration>K[0]&&V.time<K[1])&&(!ft.has(V.key)||Qn(vt.get(V.key))));if(F.forEach(V=>U.add(V.key)),F.length>0){let V=await zt(F,ht?Dn:Ln,Je);if(f!==H)return;let K=await wn(F,V);if(f!==H)return;if(K){ht=!0,Jt+=F.length,le="TypeError",Bt="segments "+ft.size+", whole "+Lt+"p next, failed "+Jt+" ("+le+")";return}F.forEach((J,ut)=>{let fe=typeof V[ut]=="string";fe?(vt.set(J.key,{times:(vt.has(J.key)?vt.get(J.key).times:0)+1,at:Date.now()/1e3}),Jt++,le=V[ut]):vt.delete(J.key),ft.set(J.key,fe?j.segmentBlacks(J,null):V[ut])})}let B=ue(Nt,O(),x,g);if(B.every((V,K)=>V[0]===Nt[K][0]&&V[1]===Nt[K][1]))break;Nt=B}for(let F of Array.from(ft.keys()))ft.get(F).time>=r-2*it||(ft.delete(F),vt.delete(F));let G=O();ae=j.separatedBreaks(G),Ge=G,Bt="segments "+ft.size+(ht?" whole "+Lt+"p":"")+", blacks "+G.length+", breaks "+ae.length+(Jt>0?", failed "+Jt+" ("+le+")":"")+(Te>0?", played "+Te:"")}async function tn(r,l,p){let y=[];for(let S=r;S<=l;S+=4)(!dt.has(S)||bt.has(S)&&bt.get(S)<nt)&&y.push(S);if(y.length===0)return;let f=X,x=lt,v=await zt(y,4,async S=>{if(p!==H)return null;let g=await Re(x+"/"+S,st,at);if(g===null)return null;let A=qe(g,st,0);return[j.score(f,A),f.lower?j.score(f.lower,A):null]});p!==H||f!==X||y.forEach((S,g)=>{v[g]===null?bt.set(S,(bt.get(S)||0)+1):bt.delete(S),dt.set(S,v[g]===null?f.usual:v[g][0]),f.lower&&yt.set(S,v[g]===null?f.lower.usual:v[g][1])})}async function i(r,l){let p=lt;return(await zt(r,4,async y=>{if(l!==H)return null;let f=await Re(p+"/"+y,st,at);return f===null?null:qe(f,st,0)})).filter(y=>y!==null)}function d(r){if(r.length===0)return null;let l=j.track(r.length,st,at);return r.forEach((p,y)=>l.add(y,p)),l.logo()}async function c(r,l,p){let y=[];for(let S=r-1200;S<=Math.min(l,r+1200);S+=28)y.push(S);let f=await i(y,p);if(p!==H)return;if(f.length===0){o(r);return}let x=d(f);x!==null&&x.channel&&je.set(lt,j.alone(x));let v=null;if(x===null){let S=je.get(lt);if(S&&j.seenIn(S,f,.4))v=S;else if(It!==lt){let g=await a(r,p);if(p!==H)return;g!==null&&(je.set(lt,g),j.seenIn(g,f,.4)&&(v=g))}}we=r,X=v||x,dt=new Map,yt=new Map,bt=new Map,Se=X===null?"none in "+f.length+" pictures":"strength "+Math.round(X.strength)+(X.lower?", lower one "+Math.round(X.lower.strength):"")+(v!==null?", kept":""),X===null?o(r):se=0}function o(r){we=r-900+Math.min(900,120*2**se),120*2**se<900&&se++}async function a(r,l){let p=null;for(let y=0;y<3;y++){let f=r-1200-y*2*1200,x=[];for(let g=f-2*1200;g<f;g+=28)x.push(g);let v=await i(x,l);if(l!==H)return null;if(v.length===0){if(y===0)return null;break}let S=d(v);if(S!==null&&S.channel){p=j.alone(S);break}}return It=lt,p}function h(r){let l=r;for(;dt.has(l-4);)l-=4;let p=[],y=[];for(let x=l;dt.has(x);x+=4)p.push(dt.get(x)),X.lower&&y.push(yt.has(x)?yt.get(x):X.lower.usual);let f=p.map(()=>!0);return{first:l,gone:j.gone(p,X.usual,f),lowerGone:X.lower?j.gone(y,X.lower.usual,f):null}}async function _(r,l,p,y=!0){let f=Math.floor(r/4)*4,x=Math.floor((l-12)/4)*4;if(f>x)return;let v=Math.abs(f-we),S=mt.some(A=>A[0]<=f&&f<=A[1])&&v<=900+j.LOGO_MAX_S;if(v>900&&!S&&await c(f,x,p),X===null||p!==H)return;await tn(f-64,Math.min(x,f+88),p);for(let A=0;A<4;A++){if(p!==H||!dt.has(f))return;let I=h(f),L=I.gone.length,D=I.first+L*4,M=j.runs(j.solid(I.gone),j.BRIDGE).concat(I.lowerGone?j.runs(j.solid(I.lowerGone),j.BRIDGE):[]),O=M.some(F=>F[1]+j.AROUND>=L&&(L-F[0])*4<=gt),U=(f-I.first)/4,G=M.some(F=>F[0]<j.AROUND&&F[1]>=U&&(F[1]+1)*4<=gt);if(O&&D<=x)await tn(D,Math.min(x,D+120),p);else if(y&&G&&I.first>f-gt)await tn(I.first-120,I.first-4,p);else break}if(p!==H||X===null||!dt.has(f))return;let g=h(f);if(mt=ct?[]:j.logoBreaks(g.gone,g.first,4,g.lowerGone),Et||ct){let A=g.gone.map((I,L)=>{let D=g.first+L*4;if(bt.has(D))return[D,null,null,!1];let M=X.lower&&yt.has(D)?yt.get(D)/X.lower.usual:null;return[D,dt.get(D)/X.usual,M,I]});if(ct){let I=X.channel&&A.length>0?await Ke(A[0][0],A[A.length-1][0],p):[];if(p!==H)return;Tt=I}At={channel:X.channel,each:A}}for(let A of Array.from(dt.keys()))A<f-pt&&dt.delete(A);for(let A of Array.from(yt.keys()))A<f-pt&&yt.delete(A);for(let A of Array.from(bt.keys()))A<f-pt&&bt.delete(A)}function w(r){let l=Xt.filter(p=>p[0]<=r+jn).pop();return l&&r<l[1]+zn?l[1]:null}function k(){let r=m.liveRange(),l=m.currentTime();if(!r||typeof l!="number"||!isFinite(l)||!isFinite(r.end))return null;let p=m.absoluteTime(l),y=m.absoluteTime(r.end),f=Date.now()/1e3;return typeof p!="number"||typeof y!="number"||!(p>f-86400&&p<f+600)||!(y>=p)?null:{at:p,end:y,wall:f}}async function R(r){if(ke!==r){ke=r;try{let l=k(),p=Ie;if(Ie=ce,l===null)return;let y=l.end-l.at>60;if((y||Ct)&&Date.now()-Fe>=fn&&wt&&(Fe=Date.now(),await Yn(r)),!y)return;if(Ct&&r===H&&await Zn(l.at,l.end,l.wall,p,r),lt!==null&&r===H){let f=ct?w(l.at):l.at;f!==null&&await _(f,l.end,r,!ct)}}catch(l){Se="error: "+String(l&&l.message).slice(0,40)}finally{ke===r&&(ke=0)}}}function E(){let r=null;try{let l=m.state();if(Dt!==null&&(l==="playing"||l==="paused")){let p=m.currentTime();if(Wt!==null&&l==="playing"){let f=Wt;Wt=null,f.mine===H&&Hn(f.url,f.name,f.mine)}let y=f=>[f[0],f[1]-32];if(Ht){if(!m.joining()){let f=k();if(f!==null){let x=M=>f.at>=M[0]&&f.at<M[1]-1&&M[1]<=f.end-2,v=Et&&At!==null?j.liveSeparated(ae,Ge,At.each,4,At.channel):ae;Be=v.filter(M=>M.placed).map(M=>[Math.round(M[0]),Math.round(M[1])]);let S=v.filter(M=>M.placed),g=mt.map(M=>[j.offeredFrom(M,v),j.reachSeparated(y(M),S)[1]]),A=v.filter(x)[0],I=g.filter(M=>M[1]<=f.end-2),L=M=>{let O=ct&&At!==null?j.tail(M[1],At.each,At.channel,Tt):null;return O===null?M:j.reachSeparated([M[0],O],Xt)},D=Xt.map(L).filter(x)[0]||A&&[A[0],A.placed?A[1]:j.askedEnd(A,I)]||g.filter(x)[0];if(D){let M=m.mediaTime(D[1]);typeof M=="number"&&isFinite(M)&&M>p&&(r=M)}}Date.now()-vn>=Bn&&(vn=Date.now(),R(H))}}else{let f=I=>p>=I[0]&&p<I[1]-1,x=kt.map(I=>I.to===void 0?I:Object.assign([I.offered,I.to],{first:I.first,placed:!0})),v=I=>[I[0],x.filter(L=>L.placed&&L[0]<I[1]&&L[1]>I[0]).reduce((L,D)=>Math.min(L,D[1]),I[1])],S=x.filter(f)[0],g=ie.map(I=>v([j.offeredFrom(I,x),j.reachSeparated(y(I),x.filter(L=>L.placed))[1]])),A=S?[S[0],S.placed?S[1]:j.askedEnd(S,g)]:g.filter(f)[0];A&&(r=A[1])}}}catch{r=null}Mt=r,Ee=m.show(Mt!==null)}function C(){if(Mt===null||!Ee)return!1;let r=Mt;return Mt=null,Ee=m.show(!1),m.seek(r),!0}function $(){let r={live:Ht,offered:Mt!==null,skip_to:Mt};if(Ht){r.marked=Ut,r.logo=lt===null?"no pictures":Se,r.found=mt.length,Ct&&(r.separators=Bt),Et&&(r.placed=Be),ct&&(r.captions="segments "+Kt.length+", read "+Tt.filter(l=>l.cues!==null).length+" of "+Tt.length);try{let l=k();r.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=rt,r.breaks=ie.map(l=>[Math.round(l[0]),Math.round(l[1])]),r.separators=Bt,r.separated=kt.map(l=>[Math.round(l[0]),Math.round(l[1])]),r.placed=kt.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return r}return{load:qn,tick:E,skip:C,report:$,played:Qe}}var Ji=new Set([16,33]),Qi=new Set([23,24,35,112]),Zi=15;function ts(m){return Math.max(0,m.getCurrentLiveLatency()-m.getTargetLiveDelay())||0}var Rn=class{constructor({mediaId:t,reload:e,waiting:n,giveUp:s}){Object.assign(this,{mediaId:t,_reload:e,_waiting:n,_giveUp:s}),this.start=void 0,this.paused=!1,this._tries=0,this._held=0,this._onPlay=()=>this.paused=!1,this._onPause=()=>{this._begun&&this._video.readyState>0&&(this.paused=!0)},this._onSeeking=()=>{!this._ready||!this._video.readyState||(this._notePlace(),this._still=0)}}watch(t,e){this.drop(),Object.assign(this,{_player:t,_video:e}),this._failure=null,this._gaveUp=!1,this._ready=!1,this._begun=!1,this._bringing=!1,this._last=null,this._still=0,e.addEventListener("play",this._onPlay),e.addEventListener("pause",this._onPause),e.addEventListener("seeking",this._onSeeking),this.resume()}drop(){this.hold(),this._video?.removeEventListener("play",this._onPlay),this._video?.removeEventListener("pause",this._onPause),this._video?.removeEventListener("seeking",this._onSeeking)}hold(){clearInterval(this._interval),clearTimeout(this._timer),this._interval=this._timer=null}resume(){this.hold(),!(!this._video||this._gaveUp)&&(this._interval=setInterval(()=>this._look(),1e3))}failed(t){let{code:e,message:n}=t||{};Ji.has(e)||(this._failure=n||"Erreur de lecture",this._outlived=0,Qi.has(e)&&this._stop())}_look(){let{currentTime:t,paused:e,readyState:n,seeking:s,ended:u}=this._video;if(u)return;this._ready||=n>1;let b=n>1&&t!==this._last;(b||n>1&&e)&&this._notePlace(),b&&!e&&!s&&t>this._last&&this._last!==null&&(this._begun=!0,this._held++,this._failure&&++this._outlived>90&&(this._failure=null),this._bringing&&!this._asking&&this._goesOn()),this._still=b?0:this._still+1,this._last=t;let P=e?this._bringing||n<(this._begun?1:2):this._still>=3;this._failure&&P&&!this._timer&&!this._asking&&this._bringBack()}_notePlace(){let t=this._player;if(!t.isDynamic())this.start=t.time();else if(ts(t)<=Zi)this.start=NaN;else{let e=t.timeAsUTC();Number.isFinite(e)&&(this.start=`posix:${e}`)}}_goesOn(){clearTimeout(this._timer),this._timer=null,this._bringing=!1,this._waiting(!1)}_bringBack(){if(this._held>60&&(this._tries=0),this._held=0,this._tries>=5){this._stop();return}let t=this._tries?2e3<<this._tries-1:0;this._tries++,this._bringing=!0,console.warn(`[Molotov Panel] Playback failed, try ${this._tries} in ${t} ms:`,this._failure),this._waiting(!0),this._timer=setTimeout(async()=>{this._timer=null,this._asking=!0;try{await this._reload()&&(this._failure=null)}catch(e){this._failure=e.message||this._failure}this._asking=!1},t)}get failing(){return!!this._failure}_stop(){this.hold(),this._gaveUp=!0,this._giveUp(this._failure)}};var Ui="0.1.22";function es(){let m=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(m),e=/wv|WebView/i.test(m)||window.navigator.standalone===!0;return t||e}var ns={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Oi(m){if(!m)return"Inconnu";let t=m.toLowerCase();return ns[t]||m.toUpperCase()}function Li(m){let t=m.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,s=e.length%4;s&&(n+="=".repeat(4-s));let u=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(u)}catch{return null}}function is(m,t){let e=m.map(({title:T})=>{let[,z,Y]=/^(?:S(\d+) ?)?(?:E(\d+))?/.exec(T),q=T.replace(/^S\d+ E\d+ (S\d+ E\d+ - )?/,"");return{season:z,number:Number(Y),name:q}}),n=0;for(let T=1;T<e.length;T++)e[T].season===e[T-1].season&&(n+=Math.sign(e[T].number-e[T-1].number)||0);let s=e[t],u=T=>T&&T.season===s.season&&T.number===s.number&&T.name===s.name,b=n>0?1:-1,P=t+b;for(;u(e[P]);)P+=b;return b<0||P<e.length&&e[P].season===s.season?P:e.findIndex(T=>Number(T.season)===Number(s.season)+1)}var Nn={live:!1,start:0,end:0,at:0},ss=1e4,rs=5*6e4;function _i(m){let[t,e,,n]=m.split(":");return t==="program"&&n*1e3<=Date.now()?`live:${e}`:m}function Di(m,t){let e=u=>t.find(([b,P])=>b<=u&&u<P),[n,s]=e(m)||e(m+60)||[0,0];return{live:!0,start:n,end:s,at:m}}var gi=class extends ve{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_continue:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_localBar:{type:Object},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_castPaused:{type:Boolean},_castVolume:{type:Number},_castMuted:{type:Boolean},_castTime:{type:Number},_castDuration:{type:Number},_castIsLive:{type:Boolean},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ri`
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

      .continue-title {
        margin: 0 0 8px;
        font-size: 16px;
        font-weight: 500;
      }

      .continue-row {
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
        padding-bottom: 8px;
        overflow-x: auto;
      }

      .continue-card {
        flex: 0 0 160px;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 6px;
        cursor: pointer;
        font-size: 13px;
      }

      .continue-card img {
        width: 160px;
        height: 90px;
        object-fit: cover;
        border-radius: 6px;
      }

      .continue-card span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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

      .dead {
        opacity: 0.6;
        pointer-events: none;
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._boundRenewChannels=this._renewChannels.bind(this),this._channels=[],this._channelsAt=0,this._continue=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._pageWatch=null,this._recovery=null,this._nextRecovery=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._localBar=Nn,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._localPrograms=[],this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=es(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castPaused=!1,this._castVolume=.5,this._castMuted=!1,this._castTime=0,this._castAsked=null,this._castDuration=0,this._castIsLive=!1,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ui}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick),document.addEventListener("visibilitychange",this._boundRenewChannels),this._renewInterval=setInterval(this._boundRenewChannels,3e4)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}))}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),document.removeEventListener("visibilitychange",this._boundRenewChannels),clearInterval(this._renewInterval),this._endPageWatch()}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){if(t.has("hass")&&this.hass){this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels());let e=this.hass.connected&&t.get("hass")?.connected===!1;e&&this._pageWatch&&this._watchPage(),e&&(this._channelsAt=0),this._syncWithEntity()}this._renewChannels()}async _fetchChannels(t){return((await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"}))?.children||[]).map(n=>this._parseChannel(n))}async _renewChannels(){if(Date.now()-this._channelsAt<rs)return;let t=this._getEntityId(),e=this.isConnected&&document.visibilityState==="visible"&&this._activeTab==="live"&&!this._showingSearch&&!this._isPlayerShown();if(!(!t||!e)){this._channelsAt=Date.now(),this._loadContinue();try{let n=await this._fetchChannels(t);if(n.length===0||t!==this._getEntityId())return;this._channels=n,this._loading=!1,this._error&&(this._error=null,await this._fetchCastTargets(t,n[0].mediaContentId))}catch(n){console.warn("[Molotov Panel] Failed to renew the channels:",n)}}}async _loadChannels(){this._channelsAt=Date.now(),this._loadContinue(),this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this._fetchChannels(t);if(t!==this._getEntityId())return;this._channels=e,console.log(`[Molotov Panel] Loaded ${e.length} channels`),e.length>0&&await this._fetchCastTargets(t,e[0].mediaContentId),this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _loadContinue(){let t=this._getEntityId();if(t)try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"continue_watching",media_content_type:"directory"});if(t!==this._getEntityId())return;this._continue=(e?.children||[]).map(n=>this._parseItem(n)).filter(n=>!n.isDead)}catch(e){console.warn("[Molotov Panel] Failed to load what to continue:",e)}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let s=n.children.filter(u=>u.media_content_id.startsWith("cast:")).map(u=>({mediaContentId:u.media_content_id,title:u.title}));this._castTargets=s,this._isMobile&&s.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=s[0].mediaContentId),console.log(`[Molotov Panel] Found ${s.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="live"&&this._loadContinue(),t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(s=>{let u=Li(s.media_content_id);return{mediaContentId:s.media_content_id,title:s.title,thumbnail:s.thumbnail,description:u?.desc||null,isFolder:!!u?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let u of e.children){if(!u.media_content_id.startsWith("tonight_program:"))continue;let b=u.media_content_id.split(":");if(b.length<6)continue;let P=b[1],T=decodeURIComponent(b[2]),z=decodeURIComponent(b[3]),Y=parseInt(b[4])*1e3,q=parseInt(b[5])*1e3,tt=b.length>6?decodeURIComponent(b.slice(6).join(":")):"",Z=u.title;Z.startsWith("\u{1F534} ")&&(Z=Z.substring(3));let et=Z.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);et&&(Z=et[1]);let ot={mediaContentId:u.media_content_id,title:Z,thumbnail:u.thumbnail,start:Y,end:q,description:tt};n.has(P)||n.set(P,{id:P,name:T,thumbnail:z,programs:[]}),n.get(P).programs.push(ot)}let s=Array.from(n.values());for(let u of s)u.programs.sort((b,P)=>b.start-P.start);this._tonightChannels=s,console.log(`[Molotov Panel] Loaded tonight EPG for ${s.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}if(!this._recordingEpisodes[n]&&(await this._fetchRecordingEpisodes(e),!this.isConnected&&this._isLocalPlayback()))return;let s=this._recordingEpisodes[n]||[];if(s.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(s.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(s[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title}},this._playerError=null,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10)),await this._play(e,`replay:${n}`)}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture"}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(s&&s.children){let u=this._parseEpisodeChildren(s.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:u},console.log(`[Molotov Panel] Found ${u.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch recording episodes:",s),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e}},this._playerError=null,this._initPlaybackFlags();try{await this._play(n,t.mediaContentId)}catch(s){console.error("[Molotov Panel] Play recording episode failed:",s),this._onEpisodeFailed(s)}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");return e.length>=2?`cast:${e[1]}:${t}`:t}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>/^(episode|recording):/.test(e.media_content_id)).map(e=>this._parseItem(e))}_parseItem(t){return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,isSeries:t.media_content_id.startsWith("program_episodes:"),isDead:!t.can_play&&!t.can_expand,description:Li(t.media_content_id)?.desc||null}}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1,this._watchPage()):this._castLoading=!0}async _play(t,e){this._tellPlace();let n=this._isLocalPlayback()?null:{};n?this._lastCast=n:this._recovery?.hold();let s=n?null:this._makeRecovery(t,e);s&&(this._nextRecovery=s);try{await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:this._buildPlayMediaId(e),media_content_type:"video"}),s&&this._nextRecovery===s&&this._isFor(this._recovery,e)&&this._startAgain()}catch(u){throw s&&this._nextRecovery===s&&(this._nextRecovery=null,this._recovery?.resume()),u}finally{n&&this._lastCast===n&&(this._castLoading=!1)}}_makeRecovery(t,e){return new Rn({mediaId:e,reload:()=>this._playAgain(t,e),waiting:n=>{this._playerLoading=n,n&&(this._showPlayOverlay=!1)},giveUp:n=>{this._playerError=n,this._playerLoading=!1,this._showPlayOverlay=!1}})}async _playAgain(t,e){let n=this._streamData;return await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`play_local:${this._sessionId}:${_i(e)}`,media_content_type:"video"},void 0,!1),this._nextRecovery?!1:(this._streamData===n&&this._startAgain(),!0)}_isFor(t,e){return!!t&&[t.mediaId,_i(t.mediaId)].includes(e)}_startAgain(){this._currentStreamUrl=null,this._syncWithEntity()}_watchPage(){this._endPageWatch();let{connection:t}=this.hass;this._pageWatch=t.subscribeMessage(()=>{},{type:"molotov_tv/page",session_id:this._sessionId},{resubscribe:!1}).then(e=>{let{socket:n}=t;return()=>t.socket===n&&e()}),this._pageWatch.catch(e=>{console.warn("[Molotov Panel] This page is not watched:",e)})}_endPageWatch(){this._pageWatch?.then(t=>t()).catch(()=>{}),this._pageWatch=null}_parseChannel(t){let e=t.media_content_id,[n,s]=e.split("|"),u=null;if(s)try{let Z=s,et=s.length%4;et&&(Z+="=".repeat(4-et)),u=decodeURIComponent(escape(atob(Z.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let b=n.split(":"),P,T,z;b[0]==="program"?(P=b[1],T=b[2]?parseInt(b[2])*1e3:null,z=b[3]?parseInt(b[3])*1e3:null):b[0]==="live"&&(P=b[1]);let Y=t.title.split(" - "),q=Y[0],tt=Y.slice(1).join(" - ")||"Direct";return{id:P,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:tt,description:u,start:T,end:z},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._localPlaybackInitiated&&e&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._continue=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(s&&s.children){let u=s.children.filter(b=>/^(replay|program_episodes|root)(:|$)/.test(b.media_content_id)).map(b=>({...this._parseItem(b),channelName:t.name}));this._channelPrograms={...this._channelPrograms,[n]:u}}}catch(s){console.error("[Molotov Panel] Failed to fetch channel replays:",s),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title}},this._playerError=null,this._initPlaybackFlags();try{await this._play(e,t.mediaContentId)}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${t}`,media_content_type:"search"});if(n!==this._searchToken)return;this._searchResults=(s?.children||[]).filter(u=>/^(search_result|program_episodes|live|root)(:|$)/.test(u.media_content_id)).map(u=>this._parseItem(u)),console.log(`[Molotov Panel] Found ${this._searchResults.length} results for "${t}"`)}catch(s){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",s),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}_playResult(t){return t.mediaContentId.startsWith("live:")?this._playChannel({name:t.title,mediaContentId:t.mediaContentId}):this._playEpisode(t,t.title)}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(s&&s.children){let u=this._parseEpisodeChildren(s.children);this._resultEpisodes={...this._resultEpisodes,[n]:u},console.log(`[Molotov Panel] Found ${u.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch episodes:",s),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,s){for(let u of[...Object.values(n),this._episodePlaylist]){let b=u.findIndex(P=>P.mediaContentId===t.mediaContentId);if(b!==-1){this._episodePlaylist=u,this._episodeIndex=b,this._episodeParentTitle=e,this._episodeIsRecording=s;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e}},this._playerError=null,this._initPlaybackFlags();try{await this._play(n,t.mediaContentId)}catch(s){console.error("[Molotov Panel] Play episode failed:",s),this._onEpisodeFailed(s)}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],s=(e.attributes.local_streams||{})[this._sessionId];if(s&&s.url&&this._localPlaybackInitiated){this._localPrograms=s.programs||[];let u=s.url,b=s.drm,P=this._isFor(this._nextRecovery,s.media_id),T=this._isFor(this._recovery,s.media_id),z=s.selected_track;(!this._playing||this._currentStreamUrl!==u||P&&!T)&&(this._currentStreamUrl=u,this._streamData={url:u,drm:b,selectedTrack:z,start:s.start,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:s.live_thumbnails_url,tail_thumbnails_url:s.tail_thumbnails_url,recording:s.recording,separated_breaks:s.separated_breaks,edge_joined:s.edge_joined,placed_breaks:s.placed_breaks,sheets:s.sheets}},this._playing=!0,(P||!T)&&(this._recovery?.drop(),this._recovery=P?this._nextRecovery:this._makeRecovery(t,s.media_id),P&&(this._nextRecovery=null),this._localMinimized=!1),this._showPlayOverlay=!1,this._playerError=null,this._playerLoading=!0,this.updateComplete.then(()=>this._initDashPlayer()))}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let u=e.attributes.active_casts,b=e.attributes.cast_target;this._activeCasts=u,this._focusedCastHost=b||null;let P=b?u[b]?.skip_to:null;this._castSkipTo=typeof P=="number"?P:null,(!this._castPlaying||this._castTarget!==b)&&(this._castMinimized=this._isMobile||!this._castPlaying&&this._castMinimized,this._castPlaying=!0,this._castTarget=b,this._castAsked=null,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",b,"total casts:",Object.keys(u).length));let T=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,z=T!==this._castPositionUpdatedAt;z&&T===null&&(this._castAsked=null),this._castPositionUpdatedAt=T,this._castBasePosition=e.attributes.media_position||0,this._castDuration=e.attributes.media_duration||0,this._castVolume=e.attributes.volume_level??.5,this._castMuted=e.attributes.is_volume_muted||!1,this._castPaused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._castIsLive=e.attributes.is_live||!1,z&&this._updateCastProgress()}else if(this._castPlaying){this._castPlaying=!1;let u=this._episodePlaylist[this._episodeIndex];(!(u&&e.attributes.cast_finished===u.mediaContentId)||!this._onPlaybackEnded())&&this._resetCast()}}_resetCast(){this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()}_onEpisodeFailed(t){this._playerError=t.message||"Erreur de lecture",this._castPlaying||this._resetCast()}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags();try{await this._play(e,_i(t.mediaContentId))}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture"}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}if(!(!window.dashjs&&(await this._loadDashJs(),!this.isConnected||!this._streamData))){this._stopTellingPlace(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._localBar=Nn,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e;let n=this._recovery,s=n.start??this._streamData.start??NaN,u=n.paused;this._toldPlace=s||0,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let b=this._streamData.drm;b&&b.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:b.license_url,httpRequestHeaders:b.headers||{}}})),e.initialize(t,this._streamData.url,!u,s),n.watch(e,t),this._nextRecovery&&n.hold(),this._adSkip=$i(this._adSkipEnv(t,e));let P=this._streamData.selectedTrack,T="fr";P?.track_audio&&(T=P.track_audio),e.setInitialMediaSettingsFor("audio",{lang:T}),P?.track_text&&e.setInitialMediaSettingsFor("text",{lang:P.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,({error:z})=>{console.error("[Molotov Panel] Player error:",z),this._player===e&&n.failed(z)}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,P),this._updateTracks(),this._localMinimized||this._startProgressUpdate(),u&&(this._playerLoading=!1),!(this._player!==e||this._placeInterval)&&(this._placeInterval=setInterval(()=>{t.paused||this._tellPlace()},ss))}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,z=>{this._player===e&&this._adSkip&&z.request&&z.request.mediaType==="video"&&z.response&&this._adSkip.played(z.request.url,z.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this._tellPlace(),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_SEEKED,()=>this._tellPlace()),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._player===e&&n.watch(e,t),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&this._playerLoading&&!u&&!n.failing&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}}_adSkipEnv(t,e){let n=()=>{try{let s=e.timeAsUTC();return typeof s=="number"&&isFinite(s)?s:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:s=>{let u=n();return u===null?null:u+(s-t.currentTime)},mediaTime:s=>{let u=n();return u===null?null:t.currentTime+(s-u)},show:s=>(this._adOffer!==s&&(this._adOffer=s,this.requestUpdate()),s),seek:s=>{t.currentTime=s}}}_tellPlace(){let t=this._player;if(!this._placeInterval||t.isDynamic())return;let[e,n]=[t.time(),t.duration()];!Number.isFinite(e)||!Number.isFinite(n)||e!==this._toldPlace&&this.hass.connection.sendMessagePromise({type:"molotov_tv/place",session_id:this._sessionId,stream:t.getSource(),position:Math.max(0,e),duration:n}).then(()=>{this._player===t&&(this._toldPlace=e)}).catch(s=>console.warn("[Molotov Panel] Place not saved:",s))}_stopTellingPlace(){clearInterval(this._placeInterval),this._placeInterval=null}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_readLocalBar(){let t=this._player;return t.isDynamic()?Di(t.timeAsUTC(),this._localPrograms):{live:!1,start:0,end:t.duration(),at:t.time()}}_updateProgress(){let t=this.shadowRoot?.querySelector("video");!t||!this._player||(this._localBar=this._readLocalBar(),this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this.requestUpdate())}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._castPaused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._castTime=this._castBasePosition+e}else this._castTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((u,b)=>({index:b,lang:u.lang,label:Oi(u.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(u=>u.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((u,b)=>({index:b,lang:u.lang,label:Oi(u.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let u=this._player.getCurrentTrackFor("text");u&&(this._selectedTextIndex=n.findIndex(b=>b.index===u.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let u=t.getCurrentTrackFor("audio")?.lang||"",b="fr";if(e?.track_audio&&(b=e.track_audio),u!==b&&u!=="fra"&&u!=="fre"){let P=n.find(T=>T.lang===b||T.lang==="fra"||T.lang==="fre");!P&&(u==="en"||u==="eng"||u==="qaa")&&(P=n.find(T=>T.lang!=="en"&&T.lang!=="eng"&&T.lang!=="qaa")),P&&(console.log("[Molotov Panel] Switching audio to:",P.lang),t.setCurrentTrack(P))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._stopTellingPlace(),this._recovery?.drop(),this._recovery=this._nextRecovery=null,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._localBar=Nn,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=is(this._episodePlaylist,this._episodeIndex);if(t<0)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this._player;if(!e)return;let n=(e.duration()||1/0)-1;e.seek(Math.max(0,Math.min(n,e.time()+t)))}_localSeekTo(t){this._player&&this._localSeek(t-this._readLocalBar().at)}_localSeekBeginning(){(this._localBar.start||!this._localBar.live)&&this._localSeekTo(this._localBar.start)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${n}:${s.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_castBar(){if(!this._castIsLive)return{live:!1,start:0,end:this._castDuration,at:this._castTime};let{clock:t,programs:e}=this._activeCasts[this._castTarget]||{};return t?Di(t+this._castTime,e):{...Nn,live:!0}}_renderProgress({live:t,start:e,end:n,at:s},u){let b=Y=>t?this._formatClockTime(Y*1e3):this._formatTime(Y),P=n-e,T=P>0?Math.min(100,Math.max(0,(s-e)/P*100)):0,z=Y=>{let q=Y.currentTarget.getBoundingClientRect();P>0&&u(e+(Y.clientX-q.left)/q.width*P)};return N`
      <span>${b(s)}</span>
      <div class="progress-bar" @click=${z}>
        <div class="progress-filled" style="width: ${T}%"></div>
      </div>
      <span>${b(n)}</span>
    `}_isPlayerShown(){return!!(this._playing&&this._streamData&&!this._localMinimized)||this._castPlaying&&!this._castMinimized}render(){let t=this._playing&&this._streamData,e=this._castPlaying&&!this._castMinimized;return N`
      ${t?N`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${e?this._renderCastPlayer():""}
      ${this._isPlayerShown()?"":this._renderChannelList()}
    `}_renderChannelList(){return N`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?N`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>N`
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
              ${this._isMobile?"":N`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>N`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?N`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return N`
      <div class="content">
        ${this._loading?N`<div class="loading">Chargement des chaines...</div>`:this._error?N`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:N`
              ${this._renderContinue()}
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderContinue(){return this._continue.length===0?"":N`
      <h2 class="continue-title">Continuer à regarder</h2>
      <div class="continue-row">
        ${this._continue.map(t=>N`
            <div
              class="continue-card"
              role="button"
              tabindex="0"
              title=${t.title}
              @click=${()=>this._playReplay(t)}
              @keydown=${e=>this._activateOnKey(e,()=>this._playReplay(t))}
            >
              ${t.thumbnail?N`<img src=${t.thumbnail} alt="" loading="lazy" @load=${e=>e.target.style.visibility=""} @error=${e=>e.target.style.visibility="hidden"} />`:""}
              <span>${t.title}</span>
            </div>
          `)}
      </div>
    `}_renderRecordings(){return N`
      <div class="content">
        ${this._loadingRecordings?N`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?N`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:N`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return N`
      <div class="content">
        ${this._loadingTonight?N`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?N`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:N`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return N`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),s=this._formatClockTime(t.end),u=Date.now(),b=t.start<=u&&t.end>u,P=t.end<=u;return N`
      <div
        class="tonight-program ${b?"live":""} ${P?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${T=>this._activateOnKey(T,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?N`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${s}
            ${b?N`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?N`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let s=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:s,currentProgram:{title:t.title}},this._playerError=null,this._initPlaybackFlags();try{await this._play(n,s)}catch(u){console.error("[Molotov Panel] Play tonight program failed:",u),this._playerError=u.message||"Erreur de lecture"}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],s=this._recordingEpisodes[e]||[],u=this._loadingRecordingEpisodes[e],b=this._recordingEpisodes[e]!==void 0,P=!t.isFolder||b&&s.length<=1;return N`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${T=>this._toggleRecordingExpand(T,t)}
          @keydown=${T=>this._activateOnKey(T,()=>this._toggleRecordingExpand(T,t))}
        >
          ${P?N`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:N`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?N`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"}
              />`:N`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?N`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?this._renderEpisodes(s,u,T=>this._playRecordingEpisode(T,t.title)):""}
      </div>
    `}_renderEpisodes(t,e,n){return N`
      <div class="episodes-list">
        ${e?N`<div class="episodes-loading">Chargement des episodes...</div>`:t.length>0?t.map(s=>N`
                <div
                  class="episode-item"
                  role="button"
                  tabindex="0"
                  @click=${()=>n(s)}
                  @keydown=${u=>this._activateOnKey(u,()=>n(s))}
                >
                  ${s.thumbnail?N`<img class="episode-thumb" src=${s.thumbnail} loading="lazy" @load=${u=>u.target.style.display=""} @error=${u=>u.target.style.display="none"} />`:""}
                  <div class="episode-info">
                    <div class="episode-title">${s.title}</div>
                    ${s.description?N`<div class="episode-desc">${s.description}</div>`:""}
                  </div>
                </div>
              `):N`<div class="episodes-empty">Aucun episode disponible</div>`}
      </div>
    `}_renderSearchResults(){return N`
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
        ${this._searching?N`<div class="loading">Recherche...</div>`:this._searchResults.length>0?N`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:N`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=this._resultEpisodes[e]||[],u=this._loadingEpisodes[e],b=T=>t.isSeries?this._toggleResultExpand(T,t):this._playResult(t),P=N`
      ${t.thumbnail?N`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"} />`:""}
      <div class="search-result-info">
        <div class="search-result-title">${t.title}</div>
        ${t.description?N`<div class="search-result-subtitle">${t.description}</div>`:""}
      </div>
    `;return t.isDead?N`<div class="search-result-row"><div class="search-result-main dead">${P}</div></div>`:N`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${b}
          @keydown=${T=>this._activateOnKey(T,()=>b(T))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon=${t.isSeries?"mdi:chevron-right":"mdi:play-circle-outline"}
          ></ha-icon>
          ${P}
        </div>
        ${n?this._renderEpisodes(s,u,T=>this._playEpisode(T,t.title)):""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",s=e?.end?this._formatClockTime(e.end):"",u=n&&s?`${n} - ${s}`:"",b=this._expandedChannels[t.id],P=this._channelPrograms[t.id]||[],T=this._loadingPrograms[t.id];return N`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${z=>z.target.style.display=""} @error=${z=>z.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${z=>this._activateOnKey(z,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${u?N`<span class="program-time">(${u})</span>`:""}
              </div>
              ${e?.description?N`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${b?"expanded":""}"
              @click=${z=>this._toggleChannelExpand(z,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${b?N`
              <div class="replay-list">
                ${T?N`<div class="replay-loading">Chargement...</div>`:P.length>0?P.map(z=>this._renderReplayItem(z)):N`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderReplayItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=b=>t.isSeries?this._toggleResultExpand(b,t):this._playReplay(t),u=N`
      ${t.thumbnail?N`<img class="replay-thumb" src=${t.thumbnail} loading="lazy" @load=${b=>b.target.style.display=""} @error=${b=>b.target.style.display="none"} />`:""}
      <div class="replay-item-info">
        <span class="replay-item-title">${t.title}</span>
        ${t.description?N`<span class="replay-item-desc">${t.description}</span>`:""}
      </div>
    `;return t.isDead?N`<div class="replay-item dead">${u}</div>`:N`
      <div
        class="replay-item"
        role="button"
        tabindex="0"
        @click=${s}
        @keydown=${b=>this._activateOnKey(b,()=>s(b))}
      >
        ${t.isSeries?N`<ha-icon
              class="expand-icon ${n?"expanded":""}"
              icon="mdi:chevron-right"
            ></ha-icon>`:""}
        ${u}
      </div>
      ${n?this._renderEpisodes(this._resultEpisodes[e]||[],this._loadingEpisodes[e],b=>this._playEpisode(b,t.title)):""}
    `}_renderMiniCastBar(){return N`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._castIsLive?N`
            <span class="mini-live-badge">DIRECT</span>
          `:""}
          <button class="icon-btn" @click=${this._toggleCastPlayPause}>
            <ha-icon icon=${this._castPaused?"mdi:play":"mdi:pause"}></ha-icon>
          </button>
          <button class="icon-btn" @click=${this._stopCastPlayback}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>
        </div>
      </div>
    `}_renderPlayer(){let t=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",e=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return N`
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

            ${this._playerLoading?N`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?N`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?N`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._renderProgress(this._localBar,n=>this._localSeekTo(n))}
                ${this._localBar.live?N`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?N`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?N`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${t}</span>
                          </button>
                          ${this._showAudioMenu?N`
                                <div class="track-menu">
                                  ${this._audioTracks.map(n=>N`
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

                  ${this._textTracks.length>0?N`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showTextMenu?N`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(n=>N`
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
            ${this._selectedChannel?.name||(this._localBar.live?"En direct":"")}
          </div>
          <div class="now-playing-program">
            ${this._streamData?.title||this._selectedChannel?.currentProgram?.title||""}
          </div>
        </div>
      </div>
    `}_renderCastPlayer(){return N`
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
                ${this._renderProgress(this._castBar(),t=>this._castSeekTo(t))}
              </div>

              <div class="controls-row">
                <div class="controls-left">
                  <button class="icon-btn" @click=${this._castSeekBeginning}>
                    <ha-icon icon="mdi:skip-previous"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${()=>this._castSkip(-30)}>
                    <ha-icon icon="mdi:rewind-30"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${()=>this._castSkip(-10)}>
                    <ha-icon icon="mdi:rewind-10"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._toggleCastPlayPause}>
                    <ha-icon icon=${this._castPaused?"mdi:play":"mdi:pause"}></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${()=>this._castSkip(30)}>
                    <ha-icon icon="mdi:fast-forward-30"></ha-icon>
                  </button>
                  ${this._castSkipTo!==null?N`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
                        <ha-icon icon="mdi:skip-forward"></ha-icon>
                        <span class="pubs-label">Passer la pub</span>
                      </button>`:""}

                  <div class="volume-container">
                    <button class="icon-btn" @click=${this._toggleCastMute}>
                      <ha-icon
                        icon=${this._castMuted||this._castVolume===0?"mdi:volume-off":this._castVolume<.5?"mdi:volume-medium":"mdi:volume-high"}
                      ></ha-icon>
                    </button>
                    <input
                      type="range"
                      class="volume-slider"
                      min="0"
                      max="1"
                      step="0.05"
                      .value=${this._castMuted?0:this._castVolume}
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":N`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let s=e===this._focusedCastHost,u=n.title||e,b=n.state==="playing";return N`
            <div
              class="cast-chip ${s?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${P=>this._activateOnKey(P,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${b?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${u}</span>
              <span class="chip-stop" @click=${P=>this._stopSpecificCast(P,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let s=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:s}),this._focusedCastHost=t,this._castTarget=t,this._castAsked=null,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(u){console.error("[Molotov Panel] Focus cast failed:",u)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let u=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:u}),await new Promise(b=>setTimeout(b,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(b){console.error("[Molotov Panel] Stop specific cast failed:",b)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._resetCast(),this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._castPaused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSeek(t){await this._castMove(t,"media_seek",{seek_position:t})}async _castMove(t,e,n){let s=this._getEntityId();if(s){this._castAsked=t;try{await this.hass.callService("media_player",e,{entity_id:s,...n})}catch(u){console.error("[Molotov Panel] Cast seek failed:",u)}this._castAsked===t&&(this._castAsked=null)}}async _castSeekTo(t){await this._castSeek(Math.max(0,this._castTime+t-this._castBar().at))}async _castSeekBeginning(){let{live:t,start:e}=this._castBar();(e||!t)&&await this._castSeekTo(e)}async _castSkip(t){let e=Math.max(0,(this._castAsked??this._castTime)+t);t===30&&this._castAsked===null?await this._castMove(e,"media_next_track"):await this._castSeek(e)}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._castVolume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(s){console.error("[Molotov Panel] Volume change failed:",s)}}async _toggleCastMute(){let t=this._getEntityId();if(!t)return;let e=!this._castMuted;try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:e}),this._castMuted=e}catch(n){console.error("[Molotov Panel] Mute toggle failed:",n)}}};customElements.define("molotov-panel",gi);console.log(`[Molotov Panel] Registered - v${Ui}`);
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
