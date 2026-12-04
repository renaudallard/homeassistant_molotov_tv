var Vn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ke=(b,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;b.removeChild(t),t=n}};var At=`{{lit-${String(Math.random()).slice(2)}}}`,Hn=`<!--${At}-->`,di=new RegExp(`${At}|${Hn}`),Be="$lit$",Ee=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],u=document.createTreeWalker(e.content,133,null,!1),_=0,S=-1,C=0,{strings:j,values:{length:Z}}=t;for(;C<Z;){let q=u.nextNode();if(q===null){u.currentNode=i.pop();continue}if(S++,q.nodeType===1){if(q.hasAttributes()){let lt=q.attributes,{length:at}=lt,dt=0;for(let gt=0;gt<at;gt++)ui(lt[gt].name,Be)&&dt++;for(;dt-- >0;){let gt=j[C],Xt=Sn.exec(gt)[2],kt=Xt.toLowerCase()+Be,xt=q.getAttribute(kt);q.removeAttribute(kt);let ut=xt.split(di);this.parts.push({type:"attribute",index:S,name:Xt,strings:ut}),C+=ut.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),u.currentNode=q.content)}else if(q.nodeType===3){let lt=q.data;if(lt.indexOf(At)>=0){let at=q.parentNode,dt=lt.split(di),gt=dt.length-1;for(let Xt=0;Xt<gt;Xt++){let kt,xt=dt[Xt];if(xt==="")kt=zt();else{let ut=Sn.exec(xt);ut!==null&&ui(ut[2],Be)&&(xt=xt.slice(0,ut.index)+ut[1]+ut[2].slice(0,-Be.length)+ut[3]),kt=document.createTextNode(xt)}at.insertBefore(kt,q),this.parts.push({type:"node",index:++S})}dt[gt]===""?(at.insertBefore(zt(),q),n.push(q)):q.data=dt[gt],C+=gt}}else if(q.nodeType===8)if(q.data===At){let lt=q.parentNode;(q.previousSibling===null||S===_)&&(S++,lt.insertBefore(zt(),q)),_=S,this.parts.push({type:"node",index:S}),q.nextSibling===null?q.data="":(n.push(q),S--),C++}else{let lt=-1;for(;(lt=q.data.indexOf(At,lt+1))!==-1;)this.parts.push({type:"node",index:-1}),C++}}for(let q of n)q.parentNode.removeChild(q)}},ui=(b,t)=>{let e=b.length-t.length;return e>=0&&b.slice(e)===t},rn=b=>b.index!==-1,zt=()=>document.createComment(""),Sn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var Wn=133;function Kn(b,t){let{element:{content:e},parts:n}=b,i=document.createTreeWalker(e,Wn,null,!1),u=on(n),_=n[u],S=-1,C=0,j=[],Z=null;for(;i.nextNode();){S++;let q=i.currentNode;for(q.previousSibling===Z&&(Z=null),t.has(q)&&(j.push(q),Z===null&&(Z=q)),Z!==null&&C++;_!==void 0&&_.index===S;)_.index=Z!==null?-1:_.index-C,u=on(n,u),_=n[u]}j.forEach(q=>q.parentNode.removeChild(q))}var Oi=b=>{let t=b.nodeType===11?0:1,e=document.createTreeWalker(b,Wn,null,!1);for(;e.nextNode();)t++;return t},on=(b,t=-1)=>{for(let e=t+1;e<b.length;e++){let n=b[e];if(rn(n))return e}return-1};function hi(b,t,e=null){let{element:{content:n},parts:i}=b;if(e==null){n.appendChild(t);return}let u=document.createTreeWalker(n,Wn,null,!1),_=on(i),S=0,C=-1;for(;u.nextNode();)for(C++,u.currentNode===e&&(S=Oi(t),e.parentNode.insertBefore(t,e));_!==-1&&i[_].index===C;){if(S>0){for(;_!==-1;)i[_].index+=S,_=on(i,_);return}_=on(i,_)}}var Li=new WeakMap;var Te=b=>typeof b=="function"&&Li.has(b);var wt={},wn={};var le=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Vn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),u=0,_=0,S,C=i.nextNode();for(;u<n.length;){if(S=n[u],!rn(S)){this.__parts.push(void 0),u++;continue}for(;_<S.index;)_++,C.nodeName==="TEMPLATE"&&(e.push(C),i.currentNode=C.content),(C=i.nextNode())===null&&(i.currentNode=e.pop(),C=i.nextNode());if(S.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(C.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(C,S.name,S.strings,this.options));u++}return Vn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var pi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:b=>b}),Di=` ${At} `,Yt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let u=this.strings[i],_=u.lastIndexOf("<!--");n=(_>-1||n)&&u.indexOf("-->",_+1)===-1;let S=Sn.exec(u);S===null?e+=u+(n?Di:Hn):e+=u.substr(0,S.index)+S[1]+S[2]+Be+S[3]+At}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return pi!==void 0&&(e=pi.createHTML(e)),t.innerHTML=e,t}};var Tn=b=>b===null||!(typeof b=="object"||typeof b=="function"),kn=b=>Array.isArray(b)||!!(b&&b[Symbol.iterator]),ze=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new an(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let u=n[0].value;if(typeof u=="symbol")return String(u);if(typeof u=="string"||!kn(u))return u}let i="";for(let u=0;u<e;u++){i+=t[u];let _=n[u];if(_!==void 0){let S=_.value;if(Tn(S)||!kn(S))i+=typeof S=="string"?S:String(S);else for(let C of S)i+=typeof C=="string"?C:String(C)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},an=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==wt&&(!Tn(t)||t!==this.value)&&(this.value=t,Te(t)||(this.committer.dirty=!0))}commit(){for(;Te(this.value);){let t=this.value;this.value=wt,t(this)}this.value!==wt&&this.committer.commit()}},Pe=class b{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(zt()),this.endNode=t.appendChild(zt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=zt()),t.__insert(this.endNode=zt())}insertAfterPart(t){t.__insert(this.startNode=zt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Te(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=wt,e(this)}let t=this.__pendingValue;t!==wt&&(Tn(t)?t!==this.value&&this.__commitText(t):t instanceof Yt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):kn(t)?this.__commitIterable(t):t===wn?(this.value=wn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof le&&this.value.template===e)this.value.update(t.values);else{let n=new le(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let u of t)i=e[n],i===void 0&&(i=new b(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(u),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){ke(this.startNode.parentNode,t.nextSibling,this.endNode)}},ln=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Te(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=wt,e(this)}if(this.__pendingValue===wt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=wt}},cn=class extends ze{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new En(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},En=class extends an{},fi=!1;(()=>{try{let b={get capture(){return fi=!0,!1}};window.addEventListener("test",b,b),window.removeEventListener("test",b,b)}catch{}})();var dn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;Te(this.__pendingValue);){let u=this.__pendingValue;this.__pendingValue=wt,u(this)}if(this.__pendingValue===wt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Fi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=wt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Fi=b=>b&&(fi?{capture:b.capture,passive:b.passive,once:b.once}:b.capture);function Yn(b){let t=Ae.get(b.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Ae.set(b.type,t));let e=t.stringsArray.get(b.strings);if(e!==void 0)return e;let n=b.strings.join(At);return e=t.keyString.get(n),e===void 0&&(e=new Ee(b,b.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(b.strings,e),e}var Ae=new Map;var ce=new WeakMap,Xn=(b,t,e)=>{let n=ce.get(t);n===void 0&&(ke(t,t.firstChild),ce.set(t,n=new Pe(Object.assign({templateFactory:Yn},e))),n.appendInto(t)),n.setValue(b),n.commit()};var Pn=class{handleAttributeExpressions(t,e,n,i){let u=e[0];return u==="."?new cn(t,e.slice(1),n).parts:u==="@"?[new dn(t,e.slice(1),i.eventContext)]:u==="?"?[new ln(t,e.slice(1),n)]:new ze(t,e,n).parts}handleTextExpression(t){return new Pe(t)}},Qn=new Pn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var A=(b,...t)=>new Yt(b,t,"html",Qn);var gi=(b,t)=>`${b}--${t}`,An=!0;typeof window.ShadyCSS>"u"?An=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),An=!1);var zi=b=>t=>{let e=gi(t.type,b),n=Ae.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},Ae.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let u=t.strings.join(At);if(i=n.keyString.get(u),i===void 0){let _=t.getTemplateElement();An&&window.ShadyCSS.prepareTemplateDom(_,b),i=new Ee(t,_),n.keyString.set(u,i)}return n.stringsArray.set(t.strings,i),i},ji=["html","svg"],qi=b=>{ji.forEach(t=>{let e=Ae.get(gi(t,b));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,u=new Set;Array.from(i.querySelectorAll("style")).forEach(_=>{u.add(_)}),Kn(n,u)})})},mi=new Set,Gi=(b,t,e)=>{mi.add(b);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:u}=i;if(u===0){window.ShadyCSS.prepareTemplateStyles(n,b);return}let _=document.createElement("style");for(let j=0;j<u;j++){let Z=i[j];Z.parentNode.removeChild(Z),_.textContent+=Z.textContent}qi(b);let S=n.content;e?hi(e,_,S.firstChild):S.insertBefore(_,S.firstChild),window.ShadyCSS.prepareTemplateStyles(n,b);let C=S.querySelector("style");if(window.ShadyCSS.nativeShadow&&C!==null)t.insertBefore(C.cloneNode(!0),t.firstChild);else if(e){S.insertBefore(_,S.firstChild);let j=new Set;j.add(_),Kn(e,j)}},yi=(b,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=ce.has(t),u=An&&t.nodeType===11&&!!t.host,_=u&&!mi.has(n),S=_?document.createDocumentFragment():t;if(Xn(b,S,Object.assign({templateFactory:zi(n)},e)),_){let C=ce.get(S);ce.delete(S);let j=C.value instanceof le?C.value.template:void 0;Gi(n,S,j),ke(t,t.firstChild),t.appendChild(S),ce.set(t,C)}!i&&u&&window.ShadyCSS.styleElement(t.host)};var bi;window.JSCompiler_renameProperty=(b,t)=>b;var ii={toAttribute(b,t){switch(t){case Boolean:return b?"":null;case Object:case Array:return b==null?b:JSON.stringify(b)}return b},fromAttribute(b,t){switch(t){case Boolean:return b!==null;case Number:return b===null?null:Number(b);case Object:case Array:return JSON.parse(b)}return b}},vi=(b,t)=>t!==b&&(t===t||b===b),Jn={attribute:!0,type:String,converter:ii,reflect:!1,hasChanged:vi},Zn=1,ti=4,ei=8,ni=16,si="finalized",je=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Jn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let u=this[t];this[e]=i,this.requestUpdateInternal(t,u,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Jn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(si)||t.finalize(),this[si]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=vi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||ii,u=typeof i=="function"?i:i.fromAttribute;return u?u(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||ii.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Jn){let i=this.constructor,u=i._attributeNameForProperty(t,n);if(u!==void 0){let _=i._propertyValueToAttribute(e,n);if(_===void 0)return;this._updateState=this._updateState|ei,_==null?this.removeAttribute(u):this.setAttribute(u,_),this._updateState=this._updateState&~ei}}_attributeToProperty(t,e){if(this._updateState&ei)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let u=n.getPropertyOptions(i);this._updateState=this._updateState|ni,this[i]=n._propertyValueFromAttribute(e,u),this._updateState=this._updateState&~ni}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let u=this.constructor;n=n||u.getPropertyOptions(t),u._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&ni)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ti;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ti}get hasUpdated(){return this._updateState&Zn}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&Zn||(this._updateState=this._updateState|Zn,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ti}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};bi=si;je[bi]=!0;var xi=Element.prototype,Gs=xi.msMatchesSelector||xi.webkitMatchesSelector;var In=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ri=Symbol(),un=class{constructor(t,e){if(e!==ri)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(In?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Si=b=>new un(String(b),ri),Vi=b=>{if(b instanceof un)return b.cssText;if(typeof b=="number")return b;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${b}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},wi=(b,...t)=>{let e=t.reduce((n,i,u)=>n+Vi(i)+b[u+1],b[0]);return new un(e,ri)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var ki={},Ie=class extends je{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(u,_)=>u.reduceRight((S,C)=>Array.isArray(C)?e(C,S):(S.add(C),S),_),n=e(t,new Set),i=[];n.forEach(u=>i.unshift(u)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!In){let n=Array.prototype.slice.call(e.cssRules).reduce((i,u)=>i+u.cssText,"");return Si(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):In?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==ki&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return ki}};Ie.finalized=!0;Ie.render=yi;Ie.shadowRootOptions={mode:"open"};var F=(()=>{function ht(s,o){let d=[],r=0;for(;r<s.length;){if(!s[r]){r++;continue}let l=r,f=r+1;for(;f<s.length&&f-l<=o+1;)s[f]&&(l=f),f++;d.push([r,l]),r=l+1}return d}function On(s,o,d){let r=0;for(let g of s)g&&r++;if(!(d>0)||r*2<s.length)return null;let l=ht(s,3).filter(g=>(g[1]-g[0]+1)*d>=60),f=[];for(let g=0;g+1<l.length;g++){let w=l[g],P=l[g+1],R=o+(w[1]+1)*d,k=o+P[0]*d,T=0;for(let N=w[1]+1;N<P[0];N++)s[N]&&T++;k-R>=150&&k-R<=800&&T*2<P[0]-w[1]-1&&f.push([R,k])}return f}function Qt(s,o,d){let r=new Array(s.length).fill(!1);for(let l=0;l<s.length;l++){if(!d[l])continue;let f=[];for(let g=Math.max(0,l-2);g<=Math.min(s.length-1,l+2);g++)d[g]&&f.push(s[g]);f.sort((g,w)=>g-w),r[l]=f[f.length>>1]<.5*o}return r}function Ce(s){let o=new Array(s.length).fill(!1);for(let d of ht(s,0))if(d[1]-d[0]+1>=5)for(let r=d[0];r<=d[1];r++)o[r]=!0;return o}function qe(s,o,d,r,l){let f=Ce(s),g=(T,N)=>{if(T<0||N>f.length)return!1;let W=0;for(let _t=T;_t<N;_t++)f[_t]||W++;return W>=8},w=T=>{let N=(T[1]+1-T[0])*o;return g(T[0]-15,T[0])&&g(T[1]+1,T[1]+1+15)&&N>=150&&N<=1200},P=ht(f,7);if(!d||!r)return P.filter(w);let R=l?P.filter(T=>T[1]-T[0]+1>=10):P,k=[];for(let T of hn(R,d,r,o)){let N=R.filter(W=>W[0]>=T[0]&&W[1]<=T[1]);if(w(T)&&(!l||N.length===1||N.some(w)))k.push(T);else for(let W of N)w(W)&&k.push([W[0],W[1]])}return k}function hn(s,o,d,r){let l=[];for(let f of s){let g=l[l.length-1];g&&(f[1]+1-g[0])*r<=1200&&Ln(g[1]+1,f[0],o,d)?g[1]=f[1]:l.push([f[0],f[1]])}return l}function Ln(s,o,d,r){let l=0;for(let f=s;f<o;f++)(d[f]||r[f])&&l++;return o-s<=29&&l>=o-s-7&&pn(d,s,o)<=10&&pn(r,s,o)<=12}function pn(s,o,d){let r=0,l=0;for(let f=o;f<d;f++)r=s[f]?r+1:0,l=Math.max(l,r);return l}function fn(s,o,d,r){let l=s,f=r?s.map((k,T)=>!k&&r[T]):null,g=r?s.map((k,T)=>k&&!r[T]):null,w=qe(l,d,g,f,!0);if(r){l=new Array(s.length).fill(!1);let k=new Array(s.length).fill(!1);for(let T of w)for(let N=T[0];N<=T[1];N++)l[N]=s[N]&&r[N],k[N]=s[N]&&!r[N];w=qe(l,d,k,f)}let P=Ce(l),R=r?Dn(s,r,w,o,d):[];return w.map(k=>{let T=ht(P.slice(k[0],k[1]+1),0),N=_n(r?gn(T,k[0],s,r):T);return[o+(k[0]+N[0])*d,o+(k[0]+N[1]+1)*d]}).concat(R)}function _n(s){let o=0,d=s.length-1;for(;d>o&&s[d][1]-s[d][0]+1<10;)d--;for(;o<d&&s[o][1]-s[o][0]+1<10;)o++;return[s[o][0],s[d][1]]}function gn(s,o,d,r){let l=[];for(let f of s){let g=l[l.length-1];g&&!Un(o+g[1]+1,o+f[0],d,r)?g[1]=f[1]:l.push([f[0],f[1]])}return l}function Un(s,o,d,r){let l=0;for(let f=s;f<o;f++)if(!d[f]&&!r[f]||(l=r[f]?0:l+1,l>=5))return!0;return!1}function Dn(s,o,d,r,l){let f=Ce(s),g=(P,R)=>{if(P<0||R>f.length)return!1;let k=0;for(let T=P;T<R;T++)f[T]||k++;return k>=12},w=[];for(let P of qe(o,l)){if(d.some(W=>W[0]<=P[1]&&P[0]<=W[1]))continue;let R=0;for(let W=P[0];W<=P[1];W++)s[W]&&R++;if(R<.5*(P[1]-P[0]+1))continue;let k=-1,T=-1;for(let W=P[0];W<=P[1];W++)f[W]&&(k<0&&(k=W),T=W+1);if(k<0||(T-k)*l<150||!g(k-15,k)||!g(T,T+15))continue;let N=_n(gn(ht(f.slice(P[0],P[1]+1),0),P[0],s,o));w.push([r+(P[0]+N[0])*l,r+(P[0]+N[1]+1)*l])}return w}function Fn(s,o){if(s===null)return o||[];if(o===null)return s;let d=[];for(let r of s)for(let l of o){let f=Math.max(r[0],l[0]),g=Math.min(r[1],l[1]);g-f<60||d.push([Math.abs(r[0]-l[0])<=90?l[0]:f,Math.abs(r[1]-l[1])<=90?l[1]:g])}return d}function mn(s,o,d){let r=Math.floor(o*.22),l=Math.floor(d*.22),f=r-1,g=l-1,w=f*g,P=[[0,0],[o-r,0],[0,d-l],[o-r,d-l]],R=P.map(()=>new Uint8Array(w>0?s*w:0)),k=new Array(s).fill(!1),T=-1;function N(O,tt){if(!(w<=0||O<0||O>=s||tt.length<o*d)){for(let K=0;K<P.length;K++){let st=P[K][0],Q=P[K][1],rt=R[K],et=O*w;for(let J=0;J<g;J++){let it=(Q+J)*o+st;for(let Wt=0;Wt<f;Wt++){let Kt=tt[it];rt[et++]=Math.min(255,Math.abs(tt[it+1]-Kt)+Math.abs(tt[it+o]-Kt)),it++}}}k[O]=!0}}function W(O,tt,K){let st=R[O],Q=new Uint8Array(w);for(let it=0;it<w;it++){K.fill(0);for(let qn of tt)K[st[qn*w+it]]++;let Wt=0,Kt=0;for(;Wt+K[Kt]<=tt.length>>1;)Wt+=K[Kt++];Q[it]=Kt}let rt=Math.max(1,Array.from(Q).sort((it,Wt)=>it-Wt)[Math.floor(w*.92)]),et=[],J=0;for(let it=0;it<w;it++)Q[it]>=rt&&(et.push(it),J+=Q[it]);return et.length===0?null:{corner:O,median:Q,mask:et,strength:J/et.length,whole:J}}function _t(O,tt,K,st){let Q=null;for(let rt=O;rt<tt;rt++){let et=W(rt,K,st);et!==null&&(Q===null||et.strength>Q.strength)&&(Q=et)}return Q}function Se(O,tt){let K=R[O.corner],st=new Float64Array(s),Q=[];for(let rt of tt){let et=rt*w,J=0;for(let it of O.mask)J+=Math.min(K[et+it],O.median[it]);st[rt]=J/O.whole,Q.push(st[rt])}return Q.sort((rt,et)=>rt-et),O.score=st,O.usual=Q[Q.length>>1],O}function De(){let O=[];for(let J=0;J<s;J++)k[J]&&O.push(J);if(w<=0||O.length<30)return null;let tt=new Int32Array(256),K=J=>J!==null&&J.strength>=25?J:null,st=J=>J!==null&&J.strength>=30?J:null,Q=_t(2,R.length,O,tt),rt=T<0?K(_t(0,2,O,tt)):T<2?W(T,O,tt):null,et=rt!==null?rt:T<0?K(Q):W(T,O,tt);return et===null?null:(T=et.corner,Se(et,O),et.lower=rt!==null&&st(Q)!==null?Se(Q,O):null,et)}function tn(O){let tt=P[O.corner][0],K=P[O.corner][1];return{width:o,points:O.mask.map(st=>(K+Math.floor(st/f))*o+tt+st%f),pattern:O.mask.map(st=>O.median[st]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?tn(O.lower):null,channel:O.corner<2}}function en(){let O=De();return O===null?null:tn(O)}function nn(){let O=De();return O===null?null:Qt(O.score,O.usual,k)}function Fe(){let O=De();if(O===null)return null;let tt=Qt(O.score,O.usual,k),K=O.lower;return{strong:Ue(tn(O)),each:k.map((st,Q)=>st?[O.score[Q]/O.usual,K?K.score[Q]/K.usual:null,tt[Q]]:null)}}return{add:N,logo:en,gone:nn,pictures:Fe,breaks:(O,tt)=>{let K=De();if(K===null)return null;let st=K.lower?Qt(K.lower.score,K.lower.usual,k):null;return fn(Qt(K.score,K.usual,k),O,tt,st)}}}function yn(s){return s.lower?Object.assign({},s,{lower:null}):s}function Bn(s,o,d){let r=0;for(let l of o)bn(s,l)>=.5*s.usual&&r++;return r>=d*o.length}function bn(s,o){let d=0;for(let r=0;r<s.points.length;r++){let l=s.points[r],f=o[l];d+=Math.min(Math.abs(o[l+1]-f)+Math.abs(o[l+s.width]-f),s.pattern[r])}return d/s.whole}function zn(s){let o=String(s).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of o){let r;try{r=atob(d)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let l=f=>{if(f<0||f>=r.length)throw new RangeError("short");return r.charCodeAt(f)};try{if(l(13)===5&&!(l(18)&128))return(l(19)&128)!==0;for(let f=16;f+4<=r.length;f++){if(r.substr(f,4)!=="CUEI"||l(f-2)!==2)continue;let g=f+8;if(l(g)&128)continue;g++;let w=l(g);g++,w&128||(g+=1+6*l(g)),w&64&&(g+=5),g+=2+l(g+1);let P=l(g);if([34,48,50,52,54].indexOf(P)>=0)return!0;if([35,49,51,53,55].indexOf(P)>=0)return!1}}catch{return null}return null}return null}function Ge(s){let o=[];if(s.some(d=>d.signalled))for(let d of s)for(let r of d.marks){if(!r.opens)continue;let l=null;if(r.duration!==null)l=r.at+r.duration;else{let f=d.marks.filter(g=>g.at>r.at).map(g=>g.at);l=f.length>0?Math.min.apply(null,f):d.end}l!==null&&l>r.at&&o.push([r.at,l])}else{let d=r=>r.end-r.start;for(let r=1;r+1<s.length;r++){let l=s[r-1],f=s[r],g=s[r+1];if(l.end===null||f.end===null||g.end===null)continue;d(f)<10&&d(l)>=60&&d(l)<=420&&d(g)>=60&&d(g)<=420&&o.push([l.start,g.end])}if(o.length>0)for(let r=1;r+1<s.length;r++){let l=s[r-1],f=s[r],g=s[r+1];if(l.end===null||f.end===null)continue;d(f)>=60&&d(f)<=420&&d(l)>420&&(g.end===null||d(g)>420)&&o.push([f.start,f.end])}}return pt(o,10)}function pt(s,o){let d=[];for(let r of s.slice().sort((l,f)=>l[0]-f[0])){let l=d[d.length-1];l&&r[0]-l[1]<=o?l[1]=Math.max(l[1],r[1]):d.push([r[0],r[1]])}return d}let It={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},G=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},It),de=10,ue=20,St=.2,mt=6,he=90,Nt=60,yt=100,Ot=3,Ve=.25,Lt=.7,ft=5,Me=40,qt=2,Gt=24,pe=3,Re=2,Jt=.4,Zt=16,fe=32,_e=60,ge=2,Et=5,He=.5,nt=.09,$e=.05,te=1,Ut=10,We=90,Ke=2,bt=4,Ct=180,Tt=20,me=24,vn=4,Mt=3,ee=.5,Vt=65536,Dt=1e4;function Ft(s,o){return String.fromCharCode(s[o+4],s[o+5],s[o+6],s[o+7])}function ne(s){let o=new DataView(s.buffer,s.byteOffset,s.byteLength),d=0;for(;s.length-d>=8;){let r=o.getUint32(d);if(r<8||d+r>Vt)return null;if(Ft(s,d)==="moof")return d+r;d+=r}return null}function ye(s,o,d,r){let l=[],f=d;for(;r-f>=8;){let g=o.getUint32(f);if(g<8||g>r-f)break;l.push({type:Ft(s,f),from:f+8,to:f+g}),f+=g}return l}function Rt(s){let o=ne(s);if(o===null||o>s.length)return null;let d=new DataView(s.buffer,s.byteOffset,s.byteLength),r=ye(s,d,0,o).pop();if(!r||r.type!=="moof")return null;let l=ye(s,d,r.from,r.to).filter(w=>w.type==="traf")[0];if(!l)return null;let f=[],g=-1;for(let w of ye(s,d,l.from,l.to)){if(w.type!=="tfhd"&&w.type!=="trun")continue;let P=w.from;if(w.to-P<8)return null;let R=d.getUint32(P)&16777215;if(w.type==="tfhd"){let k=P+8;if(R&1&&(k+=8),R&2&&(k+=4),R&8&&(k+=4),R&16){if(k+4>w.to)return null;g=d.getUint32(k)}}else{let k=d.getUint32(P+4),T=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,N=P+8+(R&1?4:0)+(R&4?4:0);if(k>Dt||N+k*T>w.to||!(R&512)&&g<0)return null;for(let W=0;W<k;W++)f.push(R&512?d.getUint32(N+(R&256?4:0)):g),N+=T}}return f}function Ht(s,o,d,r){let l=[],f=0,g=0;for(let w=0;w<s.length;w++){let P=s[w];if(P>=0&&P<r.tiny){f++,g+=P;continue}f>=de&&f<=ue&&g<=r.mean*f&&P>r.key&&l.push(o+w*d),f=0,g=0}return l}function be(s){let o=[];for(let r of s.slice().sort((l,f)=>l-f)){let l=o[o.length-1];l&&r-l[l.length-1]<=St||(l&&r-l[l.length-1]<=Nt?l.push(r):o.push([r]))}let d=[];for(let r=0;r<o.length;r++){let l=o[r],f=o[r+1],g=d[d.length-1];g&&!(g.length>=Ot&&l[0]-g[g.length-1]<=yt)&&(g=null),g&&l.length>=Ot?g.push(...l):g&&f&&f.length>=Ot&&f[0]-l[l.length-1]<=yt?(g.push(...l,...f),r++):d.push(l)}return d.filter(r=>r.length>=mt&&r[r.length-1]-r[0]>=he).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function Ye(s,o){let d=o.filter(r=>r[0]<s[1]&&r[1]>s[1])[0];return d?[s[0],d[1]]:s}function ie(s,o){let d=o.filter(r=>r.first!==void 0&&r[0]<s[1]&&r[1]>s[0]).map(r=>r.first);return d.length>0?Math.max(s[0],Math.min.apply(null,d)):s[0]}function ve(s,o){return o.filter(d=>d[0]<s[1]&&d[1]>s[1]).reduce((d,r)=>Math.max(d,r[1]),s[1])}function ct(s,o,d){let r=d>0?o:o-ft+1;if(r<0||r+ft>s.length)return null;let l=s.slice(r,r+ft);if(l.some(g=>g[1]===null))return null;let f=g=>g[2]===null||d>0&&g[2]<.5?g[1]:(g[1]+g[2])/2;return f(s[o])>=.5&&l.map(f).sort((g,w)=>g-w)[ft>>1]>=Lt}function Bt(s,o){let d=o.filter(R=>R[1]!==null&&R[0]>=s[0]&&R[0]<=s[1]),r=d.filter(R=>R[3]).map(R=>R[0]-s[0]).concat([1/0])[0],l=null;for(let R=o.findIndex(k=>k[0]>=s[0])-1;R>=0;R--){let k=ct(o,R,-1);if(k===null)break;if(k){l=o[R+1][0];break}}let f=null,g=o.findIndex(R=>R[0]>s[0]),w=o.findIndex(R=>R[0]>s[1]),P=w>0?ct(o,w,1):null;for(;P===!1;)P=ct(o,++w,1);if(P){let R=T=>T[2]===null?T[1]:Math.max(T[1],T[2]),k=T=>T>g&&o[T][1]!==null&&R(o[T])>=Jt;for(;;){if(k(w-1)){w--;continue}let T=0;for(let N=2;N<=Re+2&&T===0;N++)w-N<=g||o.slice(w-N,w).some(W=>W[1]===null)||(R(o[w-N])>=(N>Re+1?Lt:.5)||N<=Re+1&&k(w-N)&&k(w-N-1)&&o[w][0]-o[w-N-1][0]<=Zt)&&(T=N);if(T===0)break;w-=T}o[w-1][1]!==null&&(f=o[w-1][0])}return{from:l,to:f,gone:d.filter(R=>R[3]).length/Math.max(1,d.length),seen:d.length,away:r}}function se(s){let o=[];for(let d of s.slice().sort((r,l)=>r-l))(o.length===0||d-o[o.length-1]>St)&&o.push(d);return o}function Ne(s){for(let o of[1,2]){let d=s-o*He,r=Math.round(d/Et),l=d-r*Et;if(r>=o&&r*Et<=o*fe&&l>=-nt&&l<=$e)return!0}return!1}function re(s,o,d,r){let l=s[o][0],f=s[d][0],g=-1;for(;g+1<r.length&&r[g+1]<=l+te;)g++;let w=r.findIndex(k=>k>f+Ut);if(g<0||w<0||!r.some(k=>k>l+Ut&&k<f+te))return!1;for(let k=g+1;k<=w;k++)if(!Ne(r[k]-r[k-1]))return!1;let P=null,R=f;for(let k=d+1;k<s.length&&s[k][1]!==null&&s[k][3];k++)P===null&&(P=s[k][0]),R=s[k][0];return P!==null&&R-f>=_e&&r.filter(k=>k>P+Ut&&k<=R+te).length>=ge}function xe(s,o,d,r){let l=s.filter(k=>k[0]>=o&&k[0]<=d),f=se(r),g=0,w=null,P=null,R=()=>{w!==null&&l[P][0]-l[w][0]>g&&!re(l,w,P,f)&&(g=l[P][0]-l[w][0]),w=null};return l.forEach((k,T)=>{k[1]!==null&&(k[3]?R():(w===null&&(w=T),P=T))}),R(),g}function Oe(s,o,d,r,l,f){let g=[];for(let w of s){let P=f&&d!==null?Bt(w,d):null,R=P===null?null:l&&P.from!==null?P.from:w[0],k=P===null?null:ae(P,r,l);if(P!==null&&$t(P)&&k!==null&&k>R)xe(d,R,k,[])<=fe&&g.push(Object.assign([w[0],w[1]],{first:w.first,from:R,to:k}));else{if(P!==null&&$t(P)&&k!==null)continue;o.some(T=>T[0]<=w[0]&&w[1]<=T[1])&&g.push(w)}}return g}function Pt(s,o,d,r,l=[]){if(!r)return s;let f=Bt(s,o),g=ae(f,d,!1);if(g===null)return s;let w=()=>g>s[0]&&xe(o,s[0],g,l)<=fe,P=Object.assign([s[0],g],{first:s.first,placed:!0});return $t(f)?w()?P:null:oe(s,f,o,g,l)&&w()?P:s}function oe(s,o,d,r,l){if(o.gone<Ve)return!1;let f=d.filter(k=>k[0]>=s[0]&&k[0]<=r),g=f.findIndex(k=>k[1]!==null&&k[3]);if(g<1)return!1;let w=se(l),P=w.findIndex(k=>Math.abs(k-s.first)<=St),R=w.findIndex(k=>k>f[g-1][0]+Ut);if(P<0||R-P<pe)return!1;for(let k=P+1;k<=R;k++)if(!Ne(w[k]-w[k-1]))return!1;return!0}function Le(s,o,d,r){let l=[],f=null,g=0,w=!1;for(let T=0;T<o.length;T++){let N=o[T];N[1]!==null&&N[3]?(f===null?(f=[N[0],N[0]],w=T>0&&o[T-1][1]!==null&&!o[T-1][3]):f[1]=N[0],g=0):f!==null&&++g>Ke&&(w&&l.push(f),f=null,g=0)}f!==null&&w&&l.push(f);let P=s.slice().sort((T,N)=>T-N),R=(T,N)=>N.some(W=>T.first<W[1]&&T[1]>W.first),k=[];for(let T of l){if(T[1]-T[0]<We||T[1]-T[0]>1200)continue;let N=[];for(let _t of P)_t<=T[0]-d||_t>T[1]+Tt||(N.length===0||_t-N[N.length-1]>St)&&N.push(_t);if(N.length<bt||N.some((_t,Se)=>Se>0&&_t-N[Se-1]>Ct))continue;let W=Object.assign([N[1],N[N.length-2]],{first:N[0]});!R(W,r)&&!R(W,k)&&k.push(W)}return k}function Xe(s,o,d,r,l){let f=l?Le(o,d,r,s).map(g=>Pt(g,d,r,!0,o)).filter(g=>g!==null&&g.placed):[];return s.map(g=>Pt(g,d,r,l,o)).filter(g=>g!==null).concat(f)}function Qe(s,o){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(s)||s.indexOf("<![CDATA[")!==-1)return null;let d=[],r=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,l=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,f;for(;(f=r.exec(s))!==null;){if(f[1].slice(-1)==="/")continue;l.lastIndex=r.lastIndex;let g=l.exec(s);if(g===null)return null;let w=s.slice(r.lastIndex,g.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(w!==""){let P=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(f[1]);if(P===null)return null;d.push([o+Number(P[1])*3600+Number(P[2])*60+Number(P[3]),w])}r.lastIndex=l.lastIndex}return d}function Je(s,o){let d=o,r=[];for(let l of s)if(!(l.time+l.duration<=d)){if(!Array.isArray(l.cues)||!(l.duration>0)||!(l.time<=d+ee)||l.cues.some(f=>!(f[0]>=l.time-ee&&f[0]<=l.time+l.duration+ee)))break;for(let f of l.cues)r.push(f);d=l.time+l.duration}return r.sort((l,f)=>l[0]-f[0]||l[1].length-f[1].length),{until:d,each:r}}function xn(s){for(let o=1;o<s.length;o++){let d=s[o-1],r=s[o];if(d[1].length>=vn&&r[1].length>d[1].length&&r[1].indexOf(d[1])===0&&r[0]-d[0]<=Mt)return d[0]}return null}function jn(s,o,d,r){if(!d)return null;let l=Bt(Object.assign([s,s],{first:s}),o).to;if(l===null)return null;let f=l;if(r!==null){let g=Je(r===void 0?[]:r,s);if(!(g.until>=l+Mt))return null;let w=xn(g.each.filter(P=>P[0]>=s));w!==null&&w<l&&(f=w)}return f-me>s?f-me:null}function $t(s){return s.seen>0&&s.gone>=Ve&&s.away<=Gt}function ae(s,o,d){return s.to===null?null:s.to-(d?0:qt*o)}function Ue(s){return s.channel&&s.strength>=Me}function Ze(s,o){let d=[],r=[];for(let l of s.concat([[1/0,null,null,!1]])){if(l[1]!==null&&l[3]){r.push(l[0]);continue}r.length>=o&&d.push([r[0],r[r.length-1]]),r=[]}return d}return{runs:ht,captionBreaks:On,gone:Qt,solid:Ce,logoBreaks:fn,combine:Fn,track:mn,score:bn,alone:yn,seenIn:Bn,opens:zn,markedBreaks:Ge,merge:pt,moofEnd:ne,frameSizes:Rt,separatorEnds:Ht,separatedBreaks:be,reachSeparated:Ye,offeredFrom:ie,askedEnd:ve,placed:Bt,recordingSeparated:Oe,livePlaced:Pt,awaySeparated:Le,liveSeparated:Xe,tail:jn,cues:Qe,captions:Je,typed:xn,away:Ze,BLACKS:It,PLAYED:G,SEP_WIDE_GAP_S:yt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Ei(b){let kt=F.LOGO_MAX_S+160,xt=kt+120,ut=3,ai=2e4,Mn=1e6,li=400,Rn=4096,jt=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),$n=6,Nn=2,ht=480,On=20,Qt=8,Ce=20,qe=64,hn=5,Ln=1,pn=8,fn=60,_n=4,gn=3e4,Un=4e3,Dn=60,Fn=F.LOGO_MAX_S,mn=150,yn=1e4,Bn=5*60*1e3,bn=10,zn=2,Ge=2e4,pt=240,It=135,G=0,de=null,ue=!1,St=null,mt=null,he=[],Nt=[],yt="none",Ot=null,Ve=null,Lt=!1,ft=!1,Me=[],qt=new Map,Gt=new Map,pe=[],Re=0,Jt=new Map,Zt=[],fe=0,_e="none",ge=[],Et=null,He=[],nt=null,$e="none",te=-1/0,Ut=0,We=new Map,Ke=null,bt=new Map,Ct=new Map,Tt=new Map,me=0,vn=0,Mt=null,ee=!1,Vt=null,Dt=!1,Ft="none",ne=[],ye=0,Rt=new Map,Ht=new Map,be=[],Ye=[],ie=0,ve="",ct=!1,Bt=[],se=[],Ne=-1/0,re=[],xe=0,Oe=new Map,Pt=[],oe=null,Le=0,Xe=[],Qe=0;function Je(a){let c=String(a).indexOf("?");return c<0?String(a):String(a).slice(0,c)}function xn(a,c){try{let p=a&&a.contentId,m=!!b.isLive(),h=p?Je(p):null;St=p||null;let v=c&&c.live_thumbnails_url;mt=m&&typeof v=="string"&&v.indexOf("https://")===0?v.replace(/\/+$/,""):null;let y=c&&c.tail_thumbnails_url;ft=mt===null&&m&&typeof y=="string"&&y.indexOf("https://")===0,ft&&(mt=y.replace(/\/+$/,"")),Dt=m&&!!(c&&c.separated_breaks===!0);let x=!m&&!!(c&&c.recording)&&h!==null;if(Ve=x?jn(c.sheets):null,Lt=(x||Dt)&&c.placed_breaks===!0,h!==null&&h===de&&m===ue){x&&/^error/.test(yt)&&(Ot={url:St,name:de,mine:G});return}G++,de=h,ue=m,Mt=null,ee=b.show(!1),he=[],Nt=[],yt=x?"waiting":"none",Zt=[],fe=0,_e="none",ge=[],Et=null,He=[],Me=[],qt=new Map,Gt=new Map,pe=[],nt=null,$e="none",te=-1/0,Ut=0,Ke=null,bt=new Map,Ct=new Map,Tt=new Map,Ft=Dt?"waiting":"none",ne=[],ye=0,Rt=new Map,Ht=new Map,be=[],Ye=[],ie=0,ve="",ct=!1,Bt=[],se=[],Ne=-1/0,re=[],xe=0,Oe=new Map,Pt=[],oe=null,Le=0,Xe=[],Qe=0,Ot=x?{url:St,name:de,mine:G}:null,Re=0}catch{yt="error"}}function jn(a){if(!a||typeof a!="object")return null;let{interval:c,first:p,last:m,across:h,urls:v}=a,y=x=>Number.isInteger(x)&&x>=0;return!(typeof c=="number"&&c>0&&c<=600)||!y(p)||!y(m)||p>m||!Number.isInteger(h)||h<1||h>100||!Array.isArray(v)||v.length===0||v.length>mn||!v.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:c,first:p,last:m,across:h,urls:v.slice()}}function $t(a,c,p){let m=new Array(a.length),h=0,v=async()=>{for(;h<a.length;){let x=h++;m[x]=await p(a[x],x)}},y=[];for(let x=0;x<Math.min(c,a.length);x++)y.push(v());return Promise.all(y).then(()=>m)}async function ae(a,c){let p=new AbortController,m=setTimeout(()=>p.abort(),Ge);try{let h=await fetch(a,{credentials:"omit",signal:p.signal});if(!h.ok)throw new Error("http "+h.status);if(c===void 0)return await h.text();let v=h.body.getReader(),y=new TextDecoder,x="",E=0;for(;;){let{done:I,value:$}=await v.read();if(I)return x+y.decode();if(E+=$.length,E>c)return p.abort(),null;x+=y.decode($,{stream:!0})}}finally{clearTimeout(m)}}function Ue(a,c,p){return new Promise(m=>{let h=new Image,v=setTimeout(()=>{h.onload=null,h.onerror=null,m(null)},Ge);h.crossOrigin="anonymous",h.onload=()=>{clearTimeout(v);try{Vt===null&&(Vt=document.createElement("canvas")),(Vt.width!==c||Vt.height!==p)&&(Vt.width=c,Vt.height=p);let y=Vt.getContext("2d",{willReadFrequently:!0});y.drawImage(h,0,0,c,p),m(y.getImageData(0,0,c,p).data)}catch{m(null)}},h.onerror=()=>{clearTimeout(v),m(null)},h.src=a})}function Ze(a,c,p){let m=new Uint8Array(pt*It),h=0;for(let v=0;v<It;v++){let y=(v*c+p)*4;for(let x=0;x<pt;x++)m[h++]=a[y]*77+a[y+1]*150+a[y+2]*29>>8,y+=4}return m}function s(a){let c=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return c?Number(c[1]||0)*3600+Number(c[2]||0)*60+Number(c[3]||0):NaN}function o(a,c){let p=[];for(let m=a.firstElementChild;m;m=m.nextElementSibling)m.localName===c&&p.push(m);return p}function d(a,c){let p=o(a,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),c).href:c}function r(a,c,p,m){let h=m||o(a,"Representation")[0];if(!h)return[];let v=o(a,"SegmentTemplate")[0]||o(h,"SegmentTemplate")[0],y=v&&v.getAttribute("media");if(!y)return[];let x=Number(v.getAttribute("timescale")||1),E=Number(v.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(y))return[];let I=(L,U,B)=>L.replace(new RegExp("\\$"+U+"(?:%0(\\d{1,2})d)?\\$","g"),(X,ot)=>ot?String(B).padStart(Number(ot),"0"):String(B)),$=(L,U)=>new URL(I(I(y.split("$RepresentationID$").join(h.getAttribute("id")),"Time",L),"Number",U),c).href,z=[],V=o(v,"SegmentTimeline")[0];if(V){let L=0,U=Number(v.getAttribute("startNumber")||1),B=o(V,"S");for(let X=0;X<B.length;X++){let ot=B[X];ot.getAttribute("t")!==null&&(L=Number(ot.getAttribute("t")));let vt=Number(ot.getAttribute("d")),we=Number(ot.getAttribute("r")||0);if(!(vt>0))return[];if(we<0){let sn=X+1<B.length?B[X+1].getAttribute("t"):null,Ni=sn!==null?Number(sn):p*x+E;we=Math.ceil((Ni-L)/vt)-1}if(!(we>=0))return[];for(let sn=0;sn<=we;sn++)if(z.push({time:(L-E)/x,duration:vt/x,url:$(L,U)}),L+=vt,U++,z.length>yn)return[]}return z}let M=Number(v.getAttribute("duration"))/x,D=Number(v.getAttribute("startNumber")||1);if(!(M>0))return[];let H=0;v.getAttribute("eptDelta")!==null?H=Number(v.getAttribute("eptDelta"))/x:H=(D-1)*M-E/x,H<0&&-H<M||(H=0);let Y=v.getAttribute("endNumber")!==null?Number(v.getAttribute("endNumber")):D+Math.ceil((p-H)/M)-1;if(!(Y>=D)||Y-D+1>yn)return[];for(let L=D;L<=Y;L++)z.push({time:(L-D)*M+H,duration:M,url:$("",L)});return z}function l(a){for(let c of o(a,"AdaptationSet")){if(c.getAttribute("contentType")!=="video"&&!/^video\//.test(c.getAttribute("mimeType")||""))continue;let p=o(c,"Representation")[0],m=o(c,"SegmentTemplate")[0]||p&&o(p,"SegmentTemplate")[0];if(!m)continue;let h=Number(m.getAttribute("presentationTimeOffset")||0)/Number(m.getAttribute("timescale")||1);return h>0&&isFinite(h)?h:0}return 0}async function f(a,c){if(a.length===0)return null;let p=/<p\b[^<>]*>/g,m=0,h=await $t(a,4,async v=>{if(c!==G||m*20>a.length)return!0;try{let y=await ae(v.url,Mn).catch(()=>ae(v.url,Mn));if(y===null)throw new Error("too long");for(p.lastIndex=0;p.exec(y)!==null;){let x=y.indexOf("</p>",p.lastIndex);if(x<0)break;if(y.slice(p.lastIndex,x).replace(/<[^<>]*>/g,"").trim()!=="")return!0;p.lastIndex=x+4}return!1}catch{return m++,!0}});if(c!==G)throw new Error("superseded");if(m*20>h.length)throw new Error("captions unread");return F.captionBreaks(h,a[0].time,a[0].duration)}async function g(a,c,p,m,h,v,y){if(a.length===0||a.length>mn||p!==1||!(c>0))return null;let x=c,E=a[0].duration/x,I=F.track(a.length*x,pt,It),$=async U=>(await $t(U,1,async X=>{if(h!==G)return!1;let ot=await Ue(a[X].url,c*pt,It);if(ot===null&&h===G&&(ot=await Ue(a[X].url,c*pt,It)),ot===null)return!1;for(let vt=0;vt<x;vt++)v(X*x+vt)&&I.add(X*x+vt,Ze(ot,c*pt,vt*pt));return!0})).every(X=>X),z=a.map((U,B)=>B).filter(U=>Array.from({length:x},(B,X)=>U*x+X).some(v));if(!await $(y?z:z.filter(U=>U%2===0)))throw new Error("thumbnails unread");let V=I.gone();if(V===null)return null;let M=U=>{if(U<0||U>=a.length)return!1;for(let B=U*x;B<(U+1)*x;B++)if(V[B])return!0;return!1};if(!y&&!await $(z.filter(U=>U%2===1&&(M(U-1)||M(U+1)))))throw new Error("thumbnails unread");let D=I.pictures();if(D===null)return null;let H=[];D.each.forEach((U,B)=>{let X=a[0].time+B*E;X>=0&&X<=m&&H.push(U===null?[X,null,null,!1]:[X,U[0],U[1],U[2]])});let Y=Math.max(0,E-4);return{breaks:(I.breaks(a[0].time,E)||[]).map(U=>[U[0],U[1]-Y]).filter(U=>U[1]>U[0]),pictures:H,step:E,strong:D.strong}}async function w(a,c,p){if(Jt.has(c)){let m=Jt.get(c);he=m.breaks,Nt=m.blacks===null?[]:R(m),yt="known",m.blacks===null&&await P(m,p);return}yt="searching";try{let m=new DOMParser().parseFromString(await ae(a),"application/xml").documentElement,h=m?o(m,"Period"):[],v=m?s(m.getAttribute("mediaPresentationDuration")):NaN;if(m&&(m.getAttribute("type")==="dynamic"||!(v>0)))throw new Error("not whole yet");if(!m||h.length!==1){p===G&&(yt="not a recording");return}let y=d(h[0],d(m,a)),x=null,E=null,I=!1;for(let D of o(h[0],"AdaptationSet")){let H=o(D,"Representation")[0],Y=D.getAttribute("mimeType")||H&&H.getAttribute("mimeType")||"",L=D.getAttribute("contentType")||Y.split("/")[0];if(L==="text"&&x===null)x=await f(r(D,y,v),p);else if(L==="image"&&!I){I=!0;let U=o(D,"EssentialProperty").concat(H?o(H,"EssentialProperty"):[]).filter(X=>/thumbnail_tile$/.test(X.getAttribute("schemeIdUri")||""))[0],B=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");B&&(E=await g(r(D,y,v),Number(B[1]),Number(B[2]),v,p,()=>!0,Lt))}if(p!==G)return}let $=I?null:Ve;if($!==null){let D=l(h[0]),H=$.urls.map((Y,L)=>({time:L*$.across*$.interval-D,duration:$.across*$.interval,url:Y}));if(E=await g(H,$.across,1,v,p,Y=>Y>=$.first&&Y<=$.last,!0),p!==G)return}let z=E===null?null:E.breaks,V=F.combine(x,z).filter(D=>D[0]>0&&D[1]<v),M={breaks:V,blacks:null,pictures:E&&E.pictures,step:E&&E.step,strong:!!E&&E.strong,period:h[0],base:y,total:v};if(Jt.set(c,M),Jt.size>20&&Jt.delete(Jt.keys().next().value),p!==G)return;he=V,yt="found "+V.length+" (captions "+(x===null?"none":x.length)+", logo "+(z===null?"none":z.length)+($!==null?" from sheets":"")+")",await P(M,p)}catch(m){p===G&&(yt="error: "+String(m&&m.message).slice(0,40),setTimeout(()=>{p===G&&/^error/.test(yt)&&(Ot={url:a,name:c,mine:p})},Bn*2**Math.min(Re++,12)))}}async function P(a,c){let p=a.breaks.concat(Lt&&a.pictures!==null?F.away(a.pictures,zn):[]);if(p.length===0){a.blacks=[];return}let m=await k(a.period,a.base,a.total,p,c);m!==null&&(a.blacks=m,c===G&&(Nt=R(a),Ft+=", breaks "+Nt.length+" (placed "+Nt.filter(h=>h.to!==void 0).length+")"))}function R(a){return F.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,Lt)}async function k(a,c,p,m,h){let v=[];nn(a).forEach((M,D)=>{for(let H of r(M.set,d(M.rep,d(M.set,c)),p,M.rep))v.push({time:H.time,duration:H.duration,url:H.url,height:D})});let y=new Map,x=F.SEP_WIDE_GAP_S,E=m.map(M=>[Math.max(0,M[0]-x),Math.min(p,M[1]+x)]),I=()=>{let M=[];return y.forEach(D=>{typeof D!="string"&&M.push(...D)}),M};for(;;){let M=[];v.forEach((H,Y)=>{!y.has(Y)&&(!ct||H.height===jt)&&E.some(L=>H.time+H.duration>L[0]&&H.time<L[1])&&M.push(Y)});for(let H=0;H<ut&&M.length>0;H++){let Y=await $t(M,ct?Nn:$n,U=>h===G?O(v[U]):"stopped");if(h!==G)return null;let L=await tt(M.map(U=>v[U]),Y);if(h!==G)return null;if(L){ct=!0,M=M.filter(U=>v[U].height===jt),H=-1;continue}M.forEach((U,B)=>y.set(U,Y[B])),M=M.filter((U,B)=>typeof Y[B]=="string")}let D=T(E,I(),0,p);if(D.every((H,Y)=>H[0]===E[Y][0]&&H[1]===E[Y][1]))break;E=D}let $=Array.from(y.entries()).filter(([M])=>!ct||v[M].height===jt);if($.length===0)return null;let z=$.filter(([,M])=>typeof M=="string").length,V=I();return Ft="segments "+$.length+(ct?" whole "+jt+"p":"")+", blacks "+V.length+(z>0?", failed "+z:""),z*bn>$.length?null:F.separatedBreaks(V)}function T(a,c,p,m){let h=F.SEP_WIDE_GAP_S,v=y=>c.some(x=>x>y-h&&x<y+h);return a.map(y=>[y[0]>p&&v(y[0])?Math.max(p,y[0]-h):y[0],y[1]<m&&v(y[1])?Math.min(m,y[1]+h):y[1]])}function N(a,c,p,m,h){let v=F.SEP_WIDE_GAP_S,y=a.slice();m?y.push([p-ht,p+v]):c===null&&!h&&y.push([p-ht,p+ht]);for(let E of c||[])y.some(I=>E>=I[0]&&E<=I[1])||y.push([E-v,E+v]);y.sort((E,I)=>E[0]-I[0]);let x=[];for(let E of y){let I=x[x.length-1];I&&E[0]<=I[1]?I[1]=Math.max(I[1],E[1]):x.push([E[0],E[1]])}return x.filter(E=>E[1]>=p-2*ht)}async function W(a){try{let c=new DOMParser().parseFromString(await ae(St),"application/xml").documentElement;if(!c||a!==G)return;let p=Date.parse(c.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){_e="no start time";return}let m=o(c,"Period"),h=m.map(x=>s(x.getAttribute("start"))),v=null,y=m.map((x,E)=>{let I=isFinite(h[E])?p+h[E]:v!==null?v:p,$=s(x.getAttribute("duration")),z=isFinite($)?I+$:E+1<h.length&&isFinite(h[E+1])?p+h[E+1]:null,V=o(x,"EventStream").filter(D=>(D.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),M=[];for(let D of V){let H=Number(D.getAttribute("timescale")||1),Y=Number(D.getAttribute("presentationTimeOffset")||0);for(let L of o(D,"Event")){let U=F.opens(new XMLSerializer().serializeToString(L));if(U===null)continue;let B=Number(L.getAttribute("duration")||0)/H;M.push({at:I+(Number(L.getAttribute("presentationTime")||0)-Y)/H,duration:B>0?B:null,opens:U})}}return v=z,{start:I,end:z,marks:M,signalled:V.length>0}});Zt=F.markedBreaks(y),_e="periods "+m.length+", breaks "+Zt.length,ft&&(Me=_t(c,p)),Dt&&(ne=De(c,p),Oe=tn(c,p,ne),ye=Date.now()/1e3,re=re.filter(x=>{let E=Oe.get(x.name);return E&&Q(E,x.sizes),!E}))}catch(c){a===G&&(_e="error: "+String(c&&c.message).slice(0,40))}}function _t(a,c){let p=[],m=Date.now()/1e3,h=d(a,St);for(let v of o(a,"Period")){let y=c+(s(v.getAttribute("start"))||0),x=o(v,"AdaptationSet").filter(M=>M.getAttribute("contentType")==="text"),E=x.filter(M=>o(M,"Role").some(D=>D.getAttribute("value")==="caption"))[0]||x[x.length-1],I=E&&o(E,"Representation")[0],$=I&&(o(E,"SegmentTemplate")[0]||o(I,"SegmentTemplate")[0]);if(!$||!o($,"SegmentTimeline")[0])continue;let z=y-Number($.getAttribute("presentationTimeOffset")||0)/Number($.getAttribute("timescale")||1),V=d(I,d(E,d(v,h)));for(let M of r(E,V,m-y,I)){let D=y+M.time;p.push({time:D,duration:M.duration,url:M.url,origin:z,key:Math.round(D*100)})}}return p}async function Se(a,c,p){let m=Me.filter(y=>y.time<c&&y.time+y.duration>a).slice(0,li),h=m.filter(y=>!qt.has(y.key)&&(Gt.get(y.key)||0)<ut);if(await $t(h,4,async y=>{if(p===G)try{let x=await ae(y.url,ai);if(p!==G)return;let E=x===null?null:F.cues(x,y.origin);if(E===null)throw new Error("not a caption segment");qt.set(y.key,E),Gt.delete(y.key)}catch{p===G&&Gt.set(y.key,(Gt.get(y.key)||0)+1)}}),p!==G)return[];let v=(a-xt)*100;for(let y of Array.from(qt.keys()))y<v&&qt.delete(y);for(let y of Array.from(Gt.keys()))y<v&&Gt.delete(y);return m.map(y=>({time:y.time,duration:y.duration,cues:qt.has(y.key)?qt.get(y.key):null}))}function De(a,c){let p=[],m=Date.now()/1e3,h=d(a,St);for(let v of o(a,"Period")){let y=c+(s(v.getAttribute("start"))||0);nn(v).forEach((x,E)=>{let I=o(x.set,"SegmentTemplate")[0]||o(x.rep,"SegmentTemplate")[0];if(!I||!o(I,"SegmentTimeline")[0])return;let $=d(x.rep,d(x.set,d(v,h)));for(let z of r(x.set,$,m-y,x.rep)){let V=y+z.time;p.push({time:V,duration:z.duration,url:z.url,height:E,key:E+" "+V})}})}return p}function tn(a,c,p){let m=new Map(p.map(y=>[en(y.url),y])),h=Date.now()/1e3,v=d(a,St);for(let y of o(a,"Period")){let x=c+(s(y.getAttribute("start"))||0),E=new Set(Array.from(nn(y).values()).map(I=>I.rep));for(let I of o(y,"AdaptationSet"))if(!(I.getAttribute("contentType")!=="video"&&!/^video\//.test(I.getAttribute("mimeType")||"")))for(let $ of o(I,"Representation")){let z=Number($.getAttribute("height")||I.getAttribute("height"));if(!F.PLAYED[z]||E.has($))continue;let V=o(I,"SegmentTemplate")[0]||o($,"SegmentTemplate")[0];if(!V||!o(V,"SegmentTimeline")[0])continue;let M=d($,d(I,d(y,v)));for(let D of r(I,M,h-x,$))m.set(en(D.url),{time:x+D.time,duration:D.duration,height:z})}}return m}function en(a){let c=Je(a);return c.slice(c.lastIndexOf("/")+1)}function nn(a){let c=new Map;for(let p of o(a,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let m of o(p,"Representation")){let h=Number(m.getAttribute("bandwidth")),v=Number(m.getAttribute("height")||p.getAttribute("height"));if(!(h>0)||!F.BLACKS[v])continue;let y=c.get(v);(!y||h<Number(y.rep.getAttribute("bandwidth")))&&c.set(v,{set:p,rep:m})}return c}async function Fe(a,c){let p=new AbortController,m=setTimeout(()=>p.abort(),Ge);try{let h={credentials:"omit",signal:p.signal};c!==null&&(h.headers={Range:"bytes=0-"+(c-1)});let v=await fetch(a,h);if(!v.ok)return"http "+v.status;let y=new Uint8Array(await v.arrayBuffer());return c!==null&&y.length>c?y.subarray(0,c):y}catch(h){return String(h&&h.name||"error")}finally{clearTimeout(m)}}async function O(a){let c=await Fe(a.url,ct?null:Rn);if(typeof c=="string")return c;let p=F.moofEnd(c);if(p===null)return"no header";if(p>c.length&&(c=await Fe(a.url,p)),typeof c=="string")return c;let m=F.frameSizes(c);return m===null||m.length===0?"no frames":F.separatorEnds(m,a.time,a.duration/m.length,F.BLACKS[a.height])}async function tt(a,c){if(ct||a.length===0||!c.every(v=>v==="TypeError"))return!1;let p=a.filter(v=>v.height===jt).pop(),m=p?await Fe(p.url,null):"none",h=typeof m=="string"?m:await Fe(p.url,Rn);return typeof m!="string"&&h==="TypeError"}function K(a){if(a===void 0)return!1;let c=a.times-ut;return c<0||c<_n&&Date.now()/1e3-a.at>=fn*2**c}function st(a,c){try{if(!Dt||!c)return;let p=F.frameSizes(c instanceof Uint8Array?c:new Uint8Array(c));if(p===null||p.length===0)return;let m=en(a),h=Oe.get(m);h?Q(h,p):(re.push({name:m,sizes:p}),re.length>qe&&re.shift())}catch{}}function Q(a,c){for(let h of F.separatorEnds(c,a.time,a.duration/c.length,F.PLAYED[a.height]))Bt.push(h);let p=[];for(let h of se.concat([[a.time,a.time+a.duration]]).sort((v,y)=>v[0]-y[0])){let v=p[p.length-1];v&&h[0]<=v[1]+.1?v[1]=Math.max(v[1],h[1]):p.push([h[0],h[1]])}Ne=a.time,xe++;let m=Ne-2*ht;Bt=Bt.filter(h=>h>=m),se=p.filter(h=>h[1]>=m).map(h=>[Math.max(h[0],m),h[1]])}async function rt(a,c,p,m,h){let v=a-ht,x=ne.reduce((L,U)=>Math.max(L,U.time+U.duration),-1/0)+(Date.now()/1e3-ye)-pn,E=Math.min(c-Ln,x,a+ht),I=p,$=oe===null||a<oe-hn||a>oe+(I-Le)+hn,z=se.some(L=>L[0]<=a&&L[1]>=a+On),V=m.some(L=>L[0]<=a-Qt&&L[1]>=a-Qt),M=$&&(oe===null||!(z&&V));oe=a,Le=I,M&&(Qe=I),Pt=N(Pt,z?Bt:null,a,M,I-Qe<Ce);let D=()=>{let L=[];for(let U of Rt.values())for(let B of U.ends)L.push(B);return L},H=new Set;for(;;){let L=ne.filter(B=>(!ct||B.height===jt)&&B.time+B.duration>v&&B.time<E&&!H.has(B.key)&&Pt.some(X=>B.time+B.duration>X[0]&&B.time<X[1])&&(!Rt.has(B.key)||K(Ht.get(B.key))));if(L.forEach(B=>H.add(B.key)),L.length>0){let B=await $t(L,ct?Nn:$n,O);if(h!==G)return;let X=await tt(L,B);if(h!==G)return;if(X){ct=!0,ie+=L.length,ve="TypeError",Ft="segments "+Rt.size+", whole "+jt+"p next, failed "+ie+" ("+ve+")";return}L.forEach((ot,vt)=>{let we=typeof B[vt]=="string";we?(Ht.set(ot.key,{times:(Ht.has(ot.key)?Ht.get(ot.key).times:0)+1,at:Date.now()/1e3}),ie++,ve=B[vt]):Ht.delete(ot.key),Rt.set(ot.key,{time:ot.time,ends:we?[]:B[vt]})})}let U=T(Pt,D(),v,E);if(U.every((B,X)=>B[0]===Pt[X][0]&&B[1]===Pt[X][1]))break;Pt=U}for(let L of Array.from(Rt.keys()))Rt.get(L).time>=a-2*ht||(Rt.delete(L),Ht.delete(L));let Y=D();be=F.separatedBreaks(Y),Ye=Y,Ft="segments "+Rt.size+(ct?" whole "+jt+"p":"")+", blacks "+Y.length+", breaks "+be.length+(ie>0?", failed "+ie+" ("+ve+")":"")+(xe>0?", played "+xe:"")}async function et(a,c,p){let m=[];for(let x=a;x<=c;x+=4)(!bt.has(x)||Tt.has(x)&&Tt.get(x)<ut)&&m.push(x);if(m.length===0)return;let h=nt,v=mt,y=await $t(m,4,async x=>{if(p!==G)return null;let E=await Ue(v+"/"+x,pt,It);if(E===null)return null;let I=Ze(E,pt,0);return[F.score(h,I),h.lower?F.score(h.lower,I):null]});p!==G||h!==nt||m.forEach((x,E)=>{y[E]===null?Tt.set(x,(Tt.get(x)||0)+1):Tt.delete(x),bt.set(x,y[E]===null?h.usual:y[E][0]),h.lower&&Ct.set(x,y[E]===null?h.lower.usual:y[E][1])})}async function J(a,c){let p=mt;return(await $t(a,4,async m=>{if(c!==G)return null;let h=await Ue(p+"/"+m,pt,It);return h===null?null:Ze(h,pt,0)})).filter(m=>m!==null)}function it(a){if(a.length===0)return null;let c=F.track(a.length,pt,It);return a.forEach((p,m)=>c.add(m,p)),c.logo()}async function Wt(a,c,p){let m=[];for(let x=a-1200;x<=Math.min(c,a+1200);x+=28)m.push(x);let h=await J(m,p);if(p!==G)return;if(h.length===0){Kt(a);return}let v=it(h);v!==null&&v.channel&&We.set(mt,F.alone(v));let y=null;if(v===null){let x=We.get(mt);if(x&&F.seenIn(x,h,.4))y=x;else if(Ke!==mt){let E=await qn(a,p);if(p!==G)return;E!==null&&(We.set(mt,E),F.seenIn(E,h,.4)&&(y=E))}}te=a,nt=y||v,bt=new Map,Ct=new Map,Tt=new Map,$e=nt===null?"none in "+h.length+" pictures":"strength "+Math.round(nt.strength)+(nt.lower?", lower one "+Math.round(nt.lower.strength):"")+(y!==null?", kept":""),nt===null?Kt(a):Ut=0}function Kt(a){te=a-900+Math.min(900,120*2**Ut),120*2**Ut<900&&Ut++}async function qn(a,c){let p=null;for(let m=0;m<3;m++){let h=a-1200-m*2*1200,v=[];for(let E=h-2*1200;E<h;E+=28)v.push(E);let y=await J(v,c);if(c!==G)return null;if(y.length===0){if(m===0)return null;break}let x=it(y);if(x!==null&&x.channel){p=F.alone(x);break}}return Ke=mt,p}function ci(a){let c=a;for(;bt.has(c-4);)c-=4;let p=[],m=[];for(let v=c;bt.has(v);v+=4)p.push(bt.get(v)),nt.lower&&m.push(Ct.has(v)?Ct.get(v):nt.lower.usual);let h=p.map(()=>!0);return{first:c,gone:F.gone(p,nt.usual,h),lowerGone:nt.lower?F.gone(m,nt.lower.usual,h):null}}async function Ai(a,c,p,m=!0){let h=Math.floor(a/4)*4,v=Math.floor((c-12)/4)*4;if(h>v)return;let y=Math.abs(h-te),x=ge.some(I=>I[0]<=h&&h<=I[1])&&y<=900+F.LOGO_MAX_S;if(y>900&&!x&&await Wt(h,v,p),nt===null||p!==G)return;await et(h-64,Math.min(v,h+88),p);for(let I=0;I<4;I++){if(p!==G||!bt.has(h))return;let $=ci(h),z=$.gone.length,V=$.first+z*4,M=F.runs(F.solid($.gone),F.BRIDGE).concat($.lowerGone?F.runs(F.solid($.lowerGone),F.BRIDGE):[]),D=M.some(L=>L[1]+F.AROUND>=z&&(z-L[0])*4<=kt),H=(h-$.first)/4,Y=M.some(L=>L[0]<F.AROUND&&L[1]>=H&&(L[1]+1)*4<=kt);if(D&&V<=v)await et(V,Math.min(v,V+120),p);else if(m&&Y&&$.first>h-kt)await et($.first-120,$.first-4,p);else break}if(p!==G||nt===null||!bt.has(h))return;let E=ci(h);if(ge=ft?[]:F.logoBreaks(E.gone,E.first,4,E.lowerGone),Lt||ft){let I=E.gone.map(($,z)=>{let V=E.first+z*4;if(Tt.has(V))return[V,null,null,!1];let M=nt.lower&&Ct.has(V)?Ct.get(V)/nt.lower.usual:null;return[V,bt.get(V)/nt.usual,M,$]});if(ft){let $=nt.channel&&I.length>0?await Se(I[0][0],I[I.length-1][0],p):[];if(p!==G)return;pe=$}Et={channel:nt.channel,each:I}}for(let I of Array.from(bt.keys()))I<h-xt&&bt.delete(I);for(let I of Array.from(Ct.keys()))I<h-xt&&Ct.delete(I);for(let I of Array.from(Tt.keys()))I<h-xt&&Tt.delete(I)}function Ii(a){let c=Zt.filter(p=>p[0]<=a+Dn).pop();return c&&a<c[1]+Fn?c[1]:null}function Gn(){let a=b.liveRange(),c=b.currentTime();if(!a||typeof c!="number"||!isFinite(c)||!isFinite(a.end))return null;let p=b.absoluteTime(c),m=b.absoluteTime(a.end),h=Date.now()/1e3;return typeof p!="number"||typeof m!="number"||!(p>h-86400&&p<h+600)||!(m>=p)?null:{at:p,end:m,wall:h}}async function Ci(a){if(me!==a){me=a;try{let c=Gn(),p=Xe;if(Xe=se,c===null)return;let m=c.end-c.at>60;if((m||Dt)&&Date.now()-fe>=gn&&St&&(fe=Date.now(),await W(a)),!m)return;if(Dt&&a===G&&await rt(c.at,c.end,c.wall,p,a),mt!==null&&a===G){let h=ft?Ii(c.at):c.at;h!==null&&await Ai(h,c.end,a,!ft)}}catch(c){$e="error: "+String(c&&c.message).slice(0,40)}finally{me===a&&(me=0)}}}function Mi(){let a=null;try{let c=b.state();if(de!==null&&(c==="playing"||c==="paused")){let p=b.currentTime();if(Ot!==null&&c==="playing"){let h=Ot;Ot=null,h.mine===G&&w(h.url,h.name,h.mine)}let m=h=>[h[0],h[1]-32];if(ue){if(!b.joining()){let h=Gn();if(h!==null){let v=M=>h.at>=M[0]&&h.at<M[1]-1&&M[1]<=h.end-2,y=Lt&&Et!==null?F.liveSeparated(be,Ye,Et.each,4,Et.channel):be;He=y.filter(M=>M.placed).map(M=>[Math.round(M[0]),Math.round(M[1])]);let x=y.filter(M=>M.placed),E=ge.map(M=>[F.offeredFrom(M,y),F.reachSeparated(m(M),x)[1]]),I=y.filter(v)[0],$=E.filter(M=>M[1]<=h.end-2),z=M=>{let D=ft&&Et!==null?F.tail(M[1],Et.each,Et.channel,pe):null;return D===null?M:F.reachSeparated([M[0],D],Zt)},V=Zt.map(z).filter(v)[0]||I&&[I[0],I.placed?I[1]:F.askedEnd(I,$)]||E.filter(v)[0];if(V){let M=b.mediaTime(V[1]);typeof M=="number"&&isFinite(M)&&M>p&&(a=M)}}Date.now()-vn>=Un&&(vn=Date.now(),Ci(G))}}else{let h=$=>p>=$[0]&&p<$[1]-1,v=Nt.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),y=$=>[$[0],v.filter(z=>z.placed&&z[0]<$[1]&&z[1]>$[0]).reduce((z,V)=>Math.min(z,V[1]),$[1])],x=v.filter(h)[0],E=he.map($=>y([F.offeredFrom($,v),F.reachSeparated(m($),v.filter(z=>z.placed))[1]])),I=x?[x[0],x.placed?x[1]:F.askedEnd(x,E)]:E.filter(h)[0];I&&(a=I[1])}}}catch{a=null}Mt=a,ee=b.show(Mt!==null)}function Ri(){if(Mt===null||!ee)return!1;let a=Mt;return Mt=null,ee=b.show(!1),b.seek(a),!0}function $i(){let a={live:ue,offered:Mt!==null,skip_to:Mt};if(ue){a.marked=_e,a.logo=mt===null?"no pictures":$e,a.found=ge.length,Dt&&(a.separators=Ft),Lt&&(a.placed=He),ft&&(a.captions="segments "+Me.length+", read "+pe.filter(c=>c.cues!==null).length+" of "+pe.length);try{let c=Gn();a.clock=c===null?"none":Math.round(Date.now()/1e3-c.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=yt,a.breaks=he.map(c=>[Math.round(c[0]),Math.round(c[1])]),a.separators=Ft,a.separated=Nt.map(c=>[Math.round(c[0]),Math.round(c[1])]),a.placed=Nt.filter(c=>c.to!==void 0).map(c=>[Math.round(c.from),Math.round(c.to)]);return a}return{load:xn,tick:Mi,skip:Ri,report:$i,played:st}}var Pi="0.1.22";function Hi(){let b=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(b),e=/wv|WebView/i.test(b)||window.navigator.standalone===!0;return t||e}var Wi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Ti(b){if(!b)return"Inconnu";let t=b.toLowerCase();return Wi[t]||b.toUpperCase()}function Cn(b){let t=b.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let u=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(u)}catch{return null}}var oi=class extends Ie{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return wi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Hi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Pi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(u=>u.media_content_id.startsWith("cast:")).map(u=>({mediaContentId:u.media_content_id,title:u.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let u=Cn(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:u?.desc||null,isFolder:!!u?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let u of e.children){if(!u.media_content_id.startsWith("tonight_program:"))continue;let _=u.media_content_id.split(":");if(_.length<6)continue;let S=_[1],C=decodeURIComponent(_[2]),j=decodeURIComponent(_[3]),Z=parseInt(_[4])*1e3,q=parseInt(_[5])*1e3,lt=_.length>6?decodeURIComponent(_.slice(6).join(":")):"",at=u.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let dt=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);dt&&(at=dt[1]);let gt={mediaContentId:u.media_content_id,title:at,thumbnail:u.thumbnail,start:Z,end:q,description:lt};n.has(S)||n.set(S,{id:S,name:C,thumbnail:j,programs:[]}),n.get(S).programs.push(gt)}let i=Array.from(n.values());for(let u of i)u.programs.sort((_,S)=>_.start-S.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let u=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:u},console.log(`[Molotov Panel] Found ${u.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=Cn(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),u=null;if(i)try{let at=i,dt=i.length%4;dt&&(at+="=".repeat(4-dt)),u=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let _=n.split(":"),S,C,j;_[0]==="program"?(S=_[1],C=_[2]?parseInt(_[2])*1e3:null,j=_[3]?parseInt(_[3])*1e3:null):_[0]==="live"&&(S=_[1]);let Z=t.title.split(" - "),q=Z[0],lt=Z.slice(1).join(" - ")||"Direct";return{id:S,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:lt,description:u,start:C,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let u=i.children.filter(_=>_.media_content_id.startsWith("replay:")).map(_=>this._parseReplayItem(_,t));this._channelPrograms={...this._channelPrograms,[n]:u}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=Cn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let u=i.children.filter(S=>S.media_content_id.startsWith("search_result:")).map(S=>this._parseSearchResult(S)),_=await this._filterResultsWithEpisodes(u,e,n);if(n!==this._searchToken)return;this._searchResults=_,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async _=>{try{let S=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:_.mediaContentId,media_content_type:"search_result"});if(S&&S.children){let C=this._parseEpisodeChildren(S.children);if(C.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[_.mediaContentId]:C}),_}return null}catch(S){return console.error(`[Molotov Panel] Failed to check episodes for "${_.title}":`,S),null}});return(await Promise.all(i)).filter(_=>_!==null)}_parseSearchResult(t){let e=Cn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let u=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:u},console.log(`[Molotov Panel] Found ${u.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let u of Object.values(n)){let _=u.findIndex(S=>S.mediaContentId===t.mediaContentId);if(_!==-1){this._episodePlaylist=u,this._episodeIndex=_,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let u=i.url,_=i.drm,S=i.selected_track;if(!this._playing||this._currentStreamUrl!==u){this._currentStreamUrl=u,this._streamData={url:u,drm:_,selectedTrack:S,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let C=this._selectedChannel;C?.currentProgram?.start&&C?.currentProgram?.end?(this._isLive=!0,this._programStart=C.currentProgram.start,this._programEnd=C.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let u=e.attributes.active_casts,_=e.attributes.cast_target;this._activeCasts=u,this._focusedCastHost=_||null;let S=_?u[_]?.skip_to:null;this._castSkipTo=typeof S=="number"?S:null,(!this._castPlaying||this._castTarget!==_)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=_,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",_,"total casts:",Object.keys(u).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Ei(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,u="fr";i?.track_audio&&(u=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:u}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,_=>{let S=_.error?.message||_.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",S),this._playerError=S,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,_=>{this._player===e&&this._adSkip&&_.request&&_.request.mediaType==="video"&&_.response&&this._adSkip.played(_.request.url,_.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let u=n();return u===null?null:u+(i-t.currentTime)},mediaTime:i=>{let u=n();return u===null?null:t.currentTime+(i-u)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((u,_)=>({index:_,lang:u.lang,label:Ti(u.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(u=>u.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((u,_)=>({index:_,lang:u.lang,label:Ti(u.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let u=this._player.getCurrentTrackFor("text");u&&(this._selectedTextIndex=n.findIndex(_=>_.index===u.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let u=t.getCurrentTrackFor("audio")?.lang||"",_="fr";if(e?.track_audio&&(_=e.track_audio),u!==_&&u!=="fra"&&u!=="fre"){let S=n.find(C=>C.lang===_||C.lang==="fra"||C.lang==="fre");!S&&(u==="en"||u==="eng"||u==="qaa")&&(S=n.find(C=>C.lang!=="en"&&C.lang!=="eng"&&C.lang!=="qaa")),S&&(console.log("[Molotov Panel] Switching audio to:",S.lang),t.setCurrentTrack(S))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let _=this._player.duration(),S=i*_;this._player.seek(S)}}else if(this._duration){let u=this.shadowRoot.querySelector("video");u&&(u.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return A`
      ${t?A`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
    `}_renderChannelList(){return A`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?A`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>A`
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
              ${this._isMobile?"":A`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>A`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?A`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return A`
      <div class="content">
        ${this._loading?A`<div class="loading">Chargement des chaines...</div>`:this._error?A`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:A`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return A`
      <div class="content">
        ${this._loadingRecordings?A`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?A`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:A`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return A`
      <div class="content">
        ${this._loadingTonight?A`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?A`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:A`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return A`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),u=Date.now(),_=t.start<=u&&t.end>u,S=t.end<=u;return A`
      <div
        class="tonight-program ${_?"live":""} ${S?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${C=>this._activateOnKey(C,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?A`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${_?A`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?A`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let u=Date.now();this._isLive=t.start<=u&&t.end>u,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let _=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:_,media_content_type:"video"})}catch(_){console.error("[Molotov Panel] Play tonight program failed:",_),this._playerError=_.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],u=this._loadingRecordingEpisodes[e],_=this._recordingEpisodes[e]!==void 0,S=!t.isFolder||_&&i.length<=1;return A`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${C=>this._toggleRecordingExpand(C,t)}
          @keydown=${C=>this._activateOnKey(C,()=>this._toggleRecordingExpand(C,t))}
        >
          ${S?A`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:A`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?A`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"}
              />`:A`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?A`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?A`
              <div class="episodes-list">
                ${u?A`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(C=>A`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(C,t.title)}
                          @keydown=${j=>this._activateOnKey(j,()=>this._playRecordingEpisode(C,t.title))}
                        >
                          ${C.thumbnail?A`<img class="episode-thumb" src=${C.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${C.title}</div>
                            ${C.description?A`<div class="episode-desc">${C.description}</div>`:""}
                          </div>
                        </div>
                      `):A`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return A`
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
        ${this._searching?A`<div class="loading">Recherche...</div>`:this._searchResults.length>0?A`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:A`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],u=this._loadingEpisodes[e];return A`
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
          ${t.thumbnail?A`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${_=>_.target.style.display=""} @error=${_=>_.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?A`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?A`
              <div class="episodes-list">
                ${u?A`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(_=>A`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(_,t.title)}
                          @keydown=${S=>this._activateOnKey(S,()=>this._playEpisode(_,t.title))}
                        >
                          ${_.thumbnail?A`<img class="episode-thumb" src=${_.thumbnail} loading="lazy" @load=${S=>S.target.style.display=""} @error=${S=>S.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${_.title}</div>
                            ${_.description?A`<div class="episode-desc">${_.description}</div>`:""}
                          </div>
                        </div>
                      `):A`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",u=n&&i?`${n} - ${i}`:"",_=this._expandedChannels[t.id],S=this._channelPrograms[t.id]||[],C=this._loadingPrograms[t.id];return A`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${j=>this._activateOnKey(j,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${u?A`<span class="program-time">(${u})</span>`:""}
              </div>
              ${e?.description?A`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${_?"expanded":""}"
              @click=${j=>this._toggleChannelExpand(j,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${_?A`
              <div class="replay-list">
                ${C?A`<div class="replay-loading">Chargement...</div>`:S.length>0?S.map(j=>A`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(j)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(j))}
                        >
                          ${j.thumbnail?A`<img class="replay-thumb" src=${j.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${j.title}</span>
                            ${j.description?A`<span class="replay-item-desc">${j.description}</span>`:""}
                          </div>
                        </div>
                      `):A`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return A`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?A`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return A`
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

            ${this._playerLoading?A`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?A`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?A`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?A`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:A`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?A`<span>${this._formatClockTime(this._programEnd)}</span>`:A`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?A`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?A`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?A`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?A`
                                <div class="track-menu">
                                  ${this._audioTracks.map(i=>A`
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

                  ${this._textTracks.length>0?A`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?A`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(i=>A`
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return A`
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
                ${this._isLive&&this._programStart?A`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:A`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?A`<span>${this._formatClockTime(this._programEnd)}</span>`:A`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?A`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":A`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,u=n.title||e,_=n.state==="playing";return A`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${S=>this._activateOnKey(S,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${_?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${u}</span>
              <span class="chip-stop" @click=${S=>this._stopSpecificCast(S,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(u){console.error("[Molotov Panel] Focus cast failed:",u)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let u=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:u}),await new Promise(_=>setTimeout(_,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(_){console.error("[Molotov Panel] Stop specific cast failed:",_)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),_=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:_}),this._setCastPosition(_)}catch(S){console.error("[Molotov Panel] Seek failed:",S)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",oi);console.log(`[Molotov Panel] Registered - v${Pi}`);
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
