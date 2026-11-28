var ei=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var te=(u,t,e=null)=>{for(;t!==e;){let i=t.nextSibling;u.removeChild(t),t=i}};var wt=`{{lit-${String(Math.random()).slice(2)}}}`,ii=`<!--${wt}-->`,Ai=new RegExp(`${wt}|${ii}`),pe="$lit$",ee=class{constructor(t,e){this.parts=[],this.element=e;let i=[],n=[],s=document.createTreeWalker(e.content,133,null,!1),l=0,m=-1,E=0,{strings:L,values:{length:Q}}=t;for(;E<Q;){let D=s.nextNode();if(D===null){s.currentNode=n.pop();continue}if(m++,D.nodeType===1){if(D.hasAttributes()){let lt=D.attributes,{length:at}=lt,ct=0;for(let dt=0;dt<at;dt++)Ci(lt[dt].name,pe)&&ct++;for(;ct-- >0;){let dt=L[E],Ot=Oe.exec(dt)[2],yt=Ot.toLowerCase()+pe,bt=D.getAttribute(yt);D.removeAttribute(yt);let ht=bt.split(Ai);this.parts.push({type:"attribute",index:m,name:Ot,strings:ht}),E+=ht.length-1}}D.tagName==="TEMPLATE"&&(n.push(D),s.currentNode=D.content)}else if(D.nodeType===3){let lt=D.data;if(lt.indexOf(wt)>=0){let at=D.parentNode,ct=lt.split(Ai),dt=ct.length-1;for(let Ot=0;Ot<dt;Ot++){let yt,bt=ct[Ot];if(bt==="")yt=It();else{let ht=Oe.exec(bt);ht!==null&&Ci(ht[2],pe)&&(bt=bt.slice(0,ht.index)+ht[1]+ht[2].slice(0,-pe.length)+ht[3]),yt=document.createTextNode(bt)}at.insertBefore(yt,D),this.parts.push({type:"node",index:++m})}ct[dt]===""?(at.insertBefore(It(),D),i.push(D)):D.data=ct[dt],E+=dt}}else if(D.nodeType===8)if(D.data===wt){let lt=D.parentNode;(D.previousSibling===null||m===l)&&(m++,lt.insertBefore(It(),D)),l=m,this.parts.push({type:"node",index:m}),D.nextSibling===null?D.data="":(i.push(D),m--),E++}else{let lt=-1;for(;(lt=D.data.indexOf(wt,lt+1))!==-1;)this.parts.push({type:"node",index:-1}),E++}}for(let D of i)D.parentNode.removeChild(D)}},Ci=(u,t)=>{let e=u.length-t.length;return e>=0&&u.slice(e)===t},we=u=>u.index!==-1,It=()=>document.createComment(""),Oe=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ni=133;function si(u,t){let{element:{content:e},parts:i}=u,n=document.createTreeWalker(e,ni,null,!1),s=Se(i),l=i[s],m=-1,E=0,L=[],Q=null;for(;n.nextNode();){m++;let D=n.currentNode;for(D.previousSibling===Q&&(Q=null),t.has(D)&&(L.push(D),Q===null&&(Q=D)),Q!==null&&E++;l!==void 0&&l.index===m;)l.index=Q!==null?-1:l.index-E,s=Se(i,s),l=i[s]}L.forEach(D=>D.parentNode.removeChild(D))}var un=u=>{let t=u.nodeType===11?0:1,e=document.createTreeWalker(u,ni,null,!1);for(;e.nextNode();)t++;return t},Se=(u,t=-1)=>{for(let e=t+1;e<u.length;e++){let i=u[e];if(we(i))return e}return-1};function Ii(u,t,e=null){let{element:{content:i},parts:n}=u;if(e==null){i.appendChild(t);return}let s=document.createTreeWalker(i,ni,null,!1),l=Se(n),m=0,E=-1;for(;s.nextNode();)for(E++,s.currentNode===e&&(m=un(t),e.parentNode.insertBefore(t,e));l!==-1&&n[l].index===E;){if(m>0){for(;l!==-1;)n[l].index+=m,l=Se(n,l);return}l=Se(n,l)}}var pn=new WeakMap;var ie=u=>typeof u=="function"&&pn.has(u);var mt={},Ue={};var Kt=class{constructor(t,e,i){this.__parts=[],this.template=t,this.processor=e,this.options=i}update(t){let e=0;for(let i of this.__parts)i!==void 0&&i.setValue(t[e]),e++;for(let i of this.__parts)i!==void 0&&i.commit()}_clone(){let t=ei?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],i=this.template.parts,n=document.createTreeWalker(t,133,null,!1),s=0,l=0,m,E=n.nextNode();for(;s<i.length;){if(m=i[s],!we(m)){this.__parts.push(void 0),s++;continue}for(;l<m.index;)l++,E.nodeName==="TEMPLATE"&&(e.push(E),n.currentNode=E.content),(E=n.nextNode())===null&&(n.currentNode=e.pop(),E=n.nextNode());if(m.type==="node"){let L=this.processor.handleTextExpression(this.options);L.insertAfterNode(E.previousSibling),this.__parts.push(L)}else this.__parts.push(...this.processor.handleAttributeExpressions(E,m.name,m.strings,this.options));s++}return ei&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Mi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:u=>u}),_n=` ${wt} `,Lt=class{constructor(t,e,i,n){this.strings=t,this.values=e,this.type=i,this.processor=n}getHTML(){let t=this.strings.length-1,e="",i=!1;for(let n=0;n<t;n++){let s=this.strings[n],l=s.lastIndexOf("<!--");i=(l>-1||i)&&s.indexOf("-->",l+1)===-1;let m=Oe.exec(s);m===null?e+=s+(i?_n:ii):e+=s.substr(0,m.index)+m[1]+m[2]+pe+m[3]+wt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Mi!==void 0&&(e=Mi.createHTML(e)),t.innerHTML=e,t}};var Be=u=>u===null||!(typeof u=="object"||typeof u=="function"),De=u=>Array.isArray(u)||!!(u&&u[Symbol.iterator]),fe=class{constructor(t,e,i){this.dirty=!0,this.element=t,this.name=e,this.strings=i,this.parts=[];for(let n=0;n<i.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new ke(this)}_getValue(){let t=this.strings,e=t.length-1,i=this.parts;if(e===1&&t[0]===""&&t[1]===""){let s=i[0].value;if(typeof s=="symbol")return String(s);if(typeof s=="string"||!De(s))return s}let n="";for(let s=0;s<e;s++){n+=t[s];let l=i[s];if(l!==void 0){let m=l.value;if(Be(m)||!De(m))n+=typeof m=="string"?m:String(m);else for(let E of m)n+=typeof E=="string"?E:String(E)}}return n+=t[e],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},ke=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==mt&&(!Be(t)||t!==this.value)&&(this.value=t,ie(t)||(this.committer.dirty=!0))}commit(){for(;ie(this.value);){let t=this.value;this.value=mt,t(this)}this.value!==mt&&this.committer.commit()}},ne=class u{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(It()),this.endNode=t.appendChild(It())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=It()),t.__insert(this.endNode=It())}insertAfterPart(t){t.__insert(this.startNode=It()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=mt,e(this)}let t=this.__pendingValue;t!==mt&&(Be(t)?t!==this.value&&this.__commitText(t):t instanceof Lt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):De(t)?this.__commitIterable(t):t===Ue?(this.value=Ue,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let i=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=i:this.__commitNode(document.createTextNode(i)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Kt&&this.value.template===e)this.value.update(t.values);else{let i=new Kt(e,t.processor,this.options),n=i._clone();i.update(t.values),this.__commitNode(n),this.value=i}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,i=0,n;for(let s of t)n=e[i],n===void 0&&(n=new u(this.options),e.push(n),i===0?n.appendIntoPart(this):n.insertAfterPart(e[i-1])),n.setValue(s),n.commit(),i++;i<e.length&&(e.length=i,this.clear(n&&n.endNode))}clear(t=this.startNode){te(this.startNode.parentNode,t.nextSibling,this.endNode)}},Ee=class{constructor(t,e,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=i}setValue(t){this.__pendingValue=t}commit(){for(;ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=mt,e(this)}if(this.__pendingValue===mt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=mt}},Pe=class extends fe{constructor(t,e,i){super(t,e,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new Fe(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Fe=class extends ke{},Ri=!1;(()=>{try{let u={get capture(){return Ri=!0,!1}};window.addEventListener("test",u,u),window.removeEventListener("test",u,u)}catch{}})();var Te=class{constructor(t,e,i){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=i,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(t){this.__pendingValue=t}commit(){for(;ie(this.__pendingValue);){let s=this.__pendingValue;this.__pendingValue=mt,s(this)}if(this.__pendingValue===mt)return;let t=this.__pendingValue,e=this.value,i=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),n=t!=null&&(e==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=gn(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=mt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},gn=u=>u&&(Ri?{capture:u.capture,passive:u.passive,once:u.once}:u.capture);function ri(u){let t=se.get(u.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},se.set(u.type,t));let e=t.stringsArray.get(u.strings);if(e!==void 0)return e;let i=u.strings.join(wt);return e=t.keyString.get(i),e===void 0&&(e=new ee(u,u.getTemplateElement()),t.keyString.set(i,e)),t.stringsArray.set(u.strings,e),e}var se=new Map;var Yt=new WeakMap,oi=(u,t,e)=>{let i=Yt.get(t);i===void 0&&(te(t,t.firstChild),Yt.set(t,i=new ne(Object.assign({templateFactory:ri},e))),i.appendInto(t)),i.setValue(u),i.commit()};var ze=class{handleAttributeExpressions(t,e,i,n){let s=e[0];return s==="."?new Pe(t,e.slice(1),i).parts:s==="@"?[new Te(t,e.slice(1),n.eventContext)]:s==="?"?[new Ee(t,e.slice(1),i)]:new fe(t,e,i).parts}handleTextExpression(t){return new ne(t)}},ai=new ze;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(u,...t)=>new Lt(u,t,"html",ai);var Ni=(u,t)=>`${u}--${t}`,je=!0;typeof window.ShadyCSS>"u"?je=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),je=!1);var yn=u=>t=>{let e=Ni(t.type,u),i=se.get(e);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},se.set(e,i));let n=i.stringsArray.get(t.strings);if(n!==void 0)return n;let s=t.strings.join(wt);if(n=i.keyString.get(s),n===void 0){let l=t.getTemplateElement();je&&window.ShadyCSS.prepareTemplateDom(l,u),n=new ee(t,l),i.keyString.set(s,n)}return i.stringsArray.set(t.strings,n),n},bn=["html","svg"],vn=u=>{bn.forEach(t=>{let e=se.get(Ni(t,u));e!==void 0&&e.keyString.forEach(i=>{let{element:{content:n}}=i,s=new Set;Array.from(n.querySelectorAll("style")).forEach(l=>{s.add(l)}),si(i,s)})})},Li=new Set,xn=(u,t,e)=>{Li.add(u);let i=e?e.element:document.createElement("template"),n=t.querySelectorAll("style"),{length:s}=n;if(s===0){window.ShadyCSS.prepareTemplateStyles(i,u);return}let l=document.createElement("style");for(let L=0;L<s;L++){let Q=n[L];Q.parentNode.removeChild(Q),l.textContent+=Q.textContent}vn(u);let m=i.content;e?Ii(e,l,m.firstChild):m.insertBefore(l,m.firstChild),window.ShadyCSS.prepareTemplateStyles(i,u);let E=m.querySelector("style");if(window.ShadyCSS.nativeShadow&&E!==null)t.insertBefore(E.cloneNode(!0),t.firstChild);else if(e){m.insertBefore(l,m.firstChild);let L=new Set;L.add(l),si(e,L)}},Oi=(u,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let i=e.scopeName,n=Yt.has(t),s=je&&t.nodeType===11&&!!t.host,l=s&&!Li.has(i),m=l?document.createDocumentFragment():t;if(oi(u,m,Object.assign({templateFactory:yn(i)},e)),l){let E=Yt.get(m);Yt.delete(m);let L=E.value instanceof Kt?E.value.template:void 0;xn(i,m,L),te(t,t.firstChild),t.appendChild(m),Yt.set(t,E)}!n&&s&&window.ShadyCSS.styleElement(t.host)};var Ui;window.JSCompiler_renameProperty=(u,t)=>u;var pi={toAttribute(u,t){switch(t){case Boolean:return u?"":null;case Object:case Array:return u==null?u:JSON.stringify(u)}return u},fromAttribute(u,t){switch(t){case Boolean:return u!==null;case Number:return u===null?null:Number(u);case Object:case Array:return JSON.parse(u)}return u}},Di=(u,t)=>t!==u&&(t===t||u===u),li={attribute:!0,type:String,converter:pi,reflect:!1,hasChanged:Di},ci=1,di=4,hi=8,ui=16,fi="finalized",_e=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,i)=>{let n=this._attributeNameForProperty(i,e);n!==void 0&&(this._attributeToPropertyMap.set(n,i),t.push(n))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,i)=>this._classProperties.set(i,e))}}static createProperty(t,e=li){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let i=typeof t=="symbol"?Symbol():`__${t}`,n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Object.defineProperty(this.prototype,t,n)}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){let s=this[t];this[e]=n,this.requestUpdateInternal(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||li}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(fi)||t.finalize(),this[fi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,i=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let n of i)this.createProperty(n,e[n])}}static _attributeNameForProperty(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,i=Di){return i(t,e)}static _propertyValueFromAttribute(t,e){let i=e.type,n=e.converter||pi,s=typeof n=="function"?n:n.fromAttribute;return s?s(t,i):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let i=e.type,n=e.converter;return(n&&n.toAttribute||pi.toAttribute)(t,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let i=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,i){e!==i&&this._attributeToProperty(t,i)}_propertyToAttribute(t,e,i=li){let n=this.constructor,s=n._attributeNameForProperty(t,i);if(s!==void 0){let l=n._propertyValueToAttribute(e,i);if(l===void 0)return;this._updateState=this._updateState|hi,l==null?this.removeAttribute(s):this.setAttribute(s,l),this._updateState=this._updateState&~hi}}_attributeToProperty(t,e){if(this._updateState&hi)return;let i=this.constructor,n=i._attributeToPropertyMap.get(t);if(n!==void 0){let s=i.getPropertyOptions(n);this._updateState=this._updateState|ui,this[n]=i._propertyValueFromAttribute(e,s),this._updateState=this._updateState&~ui}}requestUpdateInternal(t,e,i){let n=!0;if(t!==void 0){let s=this.constructor;i=i||s.getPropertyOptions(t),s._valueHasChanged(this[t],e,i.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),i.reflect===!0&&!(this._updateState&ui)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,i))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|di;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&di}get hasUpdated(){return this._updateState&ci}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(i){throw t=!1,this._markUpdated(),i}t&&(this._updateState&ci||(this._updateState=this._updateState|ci,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~di}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,i)=>this._propertyToAttribute(i,this[i],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ui=fi;_e[Ui]=!0;var Fi=Element.prototype,xs=Fi.msMatchesSelector||Fi.webkitMatchesSelector;var qe=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,_i=Symbol(),Ae=class{constructor(t,e){if(e!==_i)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(qe?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Bi=u=>new Ae(String(u),_i),wn=u=>{if(u instanceof Ae)return u.cssText;if(typeof u=="number")return u;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${u}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},zi=(u,...t)=>{let e=t.reduce((i,n,s)=>i+wn(n)+u[s+1],u[0]);return new Ae(e,_i)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var ji={},re=class extends _e{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(s,l)=>s.reduceRight((m,E)=>Array.isArray(E)?e(E,m):(m.add(E),m),l),i=e(t,new Set),n=[];i.forEach(s=>n.unshift(s)),this._styles=n}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!qe){let i=Array.prototype.slice.call(e.cssRules).reduce((n,s)=>n+s.cssText,"");return Bi(i)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):qe?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==ji&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{let n=document.createElement("style");n.textContent=i.cssText,this.renderRoot.appendChild(n)}))}render(){return ji}};re.finalized=!0;re.render=Oi;re.shadowRootOptions={mode:"open"};var O=(()=>{function Ut(d,y){let _=[],o=0;for(;o<d.length;){if(!d[o]){o++;continue}let p=o,g=o+1;for(;g<d.length&&g-p<=y+1;)d[g]&&(p=g),g++;_.push([o,p]),o=p+1}return _}function Ce(d,y,_){let o=0;for(let x of d)x&&o++;if(!(_>0)||o*2<d.length)return null;let p=Ut(d,3).filter(x=>(x[1]-x[0]+1)*_>=60),g=[];for(let x=0;x+1<p.length;x++){let A=p[x],M=p[x+1],B=y+(A[1]+1)*_,R=y+M[0]*_,P=0;for(let z=A[1]+1;z<M[0];z++)d[z]&&P++;R-B>=150&&R-B<=800&&P*2<M[0]-A[1]-1&&g.push([B,R])}return g}function oe(d,y,_){let o=new Array(d.length).fill(!1);for(let p=0;p<d.length;p++){if(!_[p])continue;let g=[];for(let x=Math.max(0,p-2);x<=Math.min(d.length-1,p+2);x++)_[x]&&g.push(d[x]);g.sort((x,A)=>x-A),o[p]=g[g.length>>1]<.5*y}return o}function ae(d){let y=new Array(d.length).fill(!1);for(let _ of Ut(d,0))if(_[1]-_[0]+1>=5)for(let o=_[0];o<=_[1];o++)y[o]=!0;return y}function ge(d,y,_,o,p){let g=ae(d),x=(P,z)=>{if(P<0||z>g.length)return!1;let q=0;for(let kt=P;kt<z;kt++)g[kt]||q++;return q>=8},A=P=>{let z=(P[1]+1-P[0])*y;return x(P[0]-15,P[0])&&x(P[1]+1,P[1]+1+15)&&z>=150&&z<=1200},M=Ut(g,7);if(!_||!o)return M.filter(A);let B=p?M.filter(P=>P[1]-P[0]+1>=10):M,R=[];for(let P of Ke(B,_,o,y)){let z=B.filter(q=>q[0]>=P[0]&&q[1]<=P[1]);if(A(P)&&(!p||z.length===1||z.some(A)))R.push(P);else for(let q of z)A(q)&&R.push([q[0],q[1]])}return R}function Ke(d,y,_,o){let p=[];for(let g of d){let x=p[p.length-1];x&&(g[1]+1-x[0])*o<=1200&&Ye(x[1]+1,g[0],y,_)?x[1]=g[1]:p.push([g[0],g[1]])}return p}function Ye(d,y,_,o){let p=0;for(let g=d;g<y;g++)(_[g]||o[g])&&p++;return y-d<=29&&p>=y-d-7&&Ie(_,d,y)<=10&&Ie(o,d,y)<=12}function Ie(d,y,_){let o=0,p=0;for(let g=y;g<_;g++)o=d[g]?o+1:0,p=Math.max(p,o);return p}function Me(d,y,_,o){let p=d,g=o?d.map((R,P)=>!R&&o[P]):null,x=o?d.map((R,P)=>R&&!o[P]):null,A=ge(p,_,x,g,!0);if(o){p=new Array(d.length).fill(!1);let R=new Array(d.length).fill(!1);for(let P of A)for(let z=P[0];z<=P[1];z++)p[z]=d[z]&&o[z],R[z]=d[z]&&!o[z];A=ge(p,_,R,g)}let M=ae(p),B=o?ye(d,o,A,y,_):[];return A.map(R=>{let P=Ut(M.slice(R[0],R[1]+1),0),z=me(o?Re(P,R[0],d,o):P);return[y+(R[0]+z[0])*_,y+(R[0]+z[1]+1)*_]}).concat(B)}function me(d){let y=0,_=d.length-1;for(;_>y&&d[_][1]-d[_][0]+1<10;)_--;for(;y<_&&d[y][1]-d[y][0]+1<10;)y++;return[d[y][0],d[_][1]]}function Re(d,y,_,o){let p=[];for(let g of d){let x=p[p.length-1];x&&!Xe(y+x[1]+1,y+g[0],_,o)?x[1]=g[1]:p.push([g[0],g[1]])}return p}function Xe(d,y,_,o){let p=0;for(let g=d;g<y;g++)if(!_[g]&&!o[g]||(p=o[g]?0:p+1,p>=5))return!0;return!1}function ye(d,y,_,o,p){let g=ae(d),x=(M,B)=>{if(M<0||B>g.length)return!1;let R=0;for(let P=M;P<B;P++)g[P]||R++;return R>=12},A=[];for(let M of ge(y,p)){if(_.some(q=>q[0]<=M[1]&&M[0]<=q[1]))continue;let B=0;for(let q=M[0];q<=M[1];q++)d[q]&&B++;if(B<.5*(M[1]-M[0]+1))continue;let R=-1,P=-1;for(let q=M[0];q<=M[1];q++)g[q]&&(R<0&&(R=q),P=q+1);if(R<0||(P-R)*p<150||!x(R-15,R)||!x(P,P+15))continue;let z=me(Re(Ut(g.slice(M[0],M[1]+1),0),M[0],d,y));A.push([o+(M[0]+z[0])*p,o+(M[0]+z[1]+1)*p])}return A}function ut(d,y){if(d===null)return y||[];if(y===null)return d;let _=[];for(let o of d)for(let p of y){let g=Math.max(o[0],p[0]),x=Math.min(o[1],p[1]);x-g<60||_.push([Math.abs(o[0]-p[0])<=90?p[0]:g,Math.abs(o[1]-p[1])<=90?p[1]:x])}return _}function Pt(d,y,_){let o=Math.floor(y*.22),p=Math.floor(_*.22),g=o-1,x=p-1,A=g*x,M=[[0,0],[y-o,0],[0,_-p],[y-o,_-p]],B=M.map(()=>new Uint8Array(A>0?d*A:0)),R=new Array(d).fill(!1),P=-1;function z($,tt){if(!(A<=0||$<0||$>=d||tt.length<y*_)){for(let W=0;W<M.length;W++){let st=M[W][0],nt=M[W][1],et=B[W],J=$*A;for(let Y=0;Y<x;Y++){let it=(nt+Y)*y+st;for(let gt=0;gt<g;gt++){let V=tt[it];et[J++]=Math.min(255,Math.abs(tt[it+1]-V)+Math.abs(tt[it+y]-V)),it++}}}R[$]=!0}}function q($,tt,W){let st=B[$],nt=new Uint8Array(A);for(let it=0;it<A;it++){W.fill(0);for(let pt of tt)W[st[pt*A+it]]++;let gt=0,V=0;for(;gt+W[V]<=tt.length>>1;)gt+=W[V++];nt[it]=V}let et=Math.max(1,Array.from(nt).sort((it,gt)=>it-gt)[Math.floor(A*.92)]),J=[],Y=0;for(let it=0;it<A;it++)nt[it]>=et&&(J.push(it),Y+=nt[it]);return J.length===0?null:{corner:$,median:nt,mask:J,strength:Y/J.length,whole:Y}}function kt($,tt,W,st){let nt=null;for(let et=$;et<tt;et++){let J=q(et,W,st);J!==null&&(nt===null||J.strength>nt.strength)&&(nt=J)}return nt}function qt($,tt){let W=B[$.corner],st=new Float64Array(d),nt=[];for(let et of tt){let J=et*A,Y=0;for(let it of $.mask)Y+=Math.min(W[J+it],$.median[it]);st[et]=Y/$.whole,nt.push(st[et])}return nt.sort((et,J)=>et-J),$.score=st,$.usual=nt[nt.length>>1],$}function Gt(){let $=[];for(let Y=0;Y<d;Y++)R[Y]&&$.push(Y);if(A<=0||$.length<30)return null;let tt=new Int32Array(256),W=Y=>Y!==null&&Y.strength>=25?Y:null,st=Y=>Y!==null&&Y.strength>=30?Y:null,nt=kt(2,B.length,$,tt),et=P<0?W(kt(0,2,$,tt)):P<2?q(P,$,tt):null,J=et!==null?et:P<0?W(nt):q(P,$,tt);return J===null?null:(P=J.corner,qt(J,$),J.lower=et!==null&&st(nt)!==null?qt(nt,$):null,J)}function Vt($){let tt=M[$.corner][0],W=M[$.corner][1];return{width:y,points:$.mask.map(st=>(W+Math.floor(st/g))*y+tt+st%g),pattern:$.mask.map(st=>$.median[st]),whole:$.whole,usual:$.usual,strength:$.strength,lower:$.lower?Vt($.lower):null,channel:$.corner<2}}function Ct(){let $=Gt();return $===null?null:Vt($)}function Ht(){let $=Gt();return $===null?null:oe($.score,$.usual,R)}return{add:z,logo:Ct,gone:Ht,breaks:($,tt)=>{let W=Gt();if(W===null)return null;let st=W.lower?oe(W.lower.score,W.lower.usual,R):null;return Me(oe(W.score,W.usual,R),$,tt,st)}}}function j(d){return d.lower?Object.assign({},d,{lower:null}):d}function Xt(d,y,_){let o=0;for(let p of y)Dt(d,p)>=.5*d.usual&&o++;return o>=_*y.length}function Dt(d,y){let _=0;for(let o=0;o<d.points.length;o++){let p=d.points[o],g=y[p];_+=Math.min(Math.abs(y[p+1]-g)+Math.abs(y[p+d.width]-g),d.pattern[o])}return _/d.whole}function Rt(d){let y=String(d).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let _ of y){let o;try{o=atob(_)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let p=g=>{if(g<0||g>=o.length)throw new RangeError("short");return o.charCodeAt(g)};try{if(p(13)===5&&!(p(18)&128))return(p(19)&128)!==0;for(let g=16;g+4<=o.length;g++){if(o.substr(g,4)!=="CUEI"||p(g-2)!==2)continue;let x=g+8;if(p(x)&128)continue;x++;let A=p(x);x++,A&128||(x+=1+6*p(x)),A&64&&(x+=5),x+=2+p(x+1);let M=p(x);if([34,48,50,52,54].indexOf(M)>=0)return!0;if([35,49,51,53,55].indexOf(M)>=0)return!1}}catch{return null}return null}return null}function vt(d){let y=[];if(d.some(_=>_.signalled))for(let _ of d)for(let o of _.marks){if(!o.opens)continue;let p=null;if(o.duration!==null)p=o.at+o.duration;else{let g=_.marks.filter(x=>x.at>o.at).map(x=>x.at);p=g.length>0?Math.min.apply(null,g):_.end}p!==null&&p>o.at&&y.push([o.at,p])}else{let _=o=>o.end-o.start;for(let o=1;o+1<d.length;o++){let p=d[o-1],g=d[o],x=d[o+1];if(p.end===null||g.end===null||x.end===null)continue;_(g)<10&&_(p)>=60&&_(p)<=420&&_(x)>=60&&_(x)<=420&&y.push([p.start,x.end])}if(y.length>0)for(let o=1;o+1<d.length;o++){let p=d[o-1],g=d[o],x=d[o+1];if(p.end===null||g.end===null)continue;_(g)>=60&&_(g)<=420&&_(p)>420&&(x.end===null||_(x)>420)&&y.push([g.start,g.end])}}return Ft(y,10)}function Ft(d,y){let _=[];for(let o of d.slice().sort((p,g)=>p[0]-g[0])){let p=_[_.length-1];p&&o[0]-p[1]<=y?p[1]=Math.max(p[1],o[1]):_.push([o[0],o[1]])}return _}let Tt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},xt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},Tt),Bt=10,$e=20,zt=.2,le=6,be=90,Qt=60,$t=100,rt=3,ce=65536,de=1e4;function jt(d,y){return String.fromCharCode(d[y+4],d[y+5],d[y+6],d[y+7])}function he(d){let y=new DataView(d.buffer,d.byteOffset,d.byteLength),_=0;for(;d.length-_>=8;){let o=y.getUint32(_);if(o<8||_+o>ce)return null;if(jt(d,_)==="moof")return _+o;_+=o}return null}function Jt(d,y,_,o){let p=[],g=_;for(;o-g>=8;){let x=y.getUint32(g);if(x<8||x>o-g)break;p.push({type:jt(d,g),from:g+8,to:g+x}),g+=x}return p}function _t(d){let y=he(d);if(y===null||y>d.length)return null;let _=new DataView(d.buffer,d.byteOffset,d.byteLength),o=Jt(d,_,0,y).pop();if(!o||o.type!=="moof")return null;let p=Jt(d,_,o.from,o.to).filter(A=>A.type==="traf")[0];if(!p)return null;let g=[],x=-1;for(let A of Jt(d,_,p.from,p.to)){if(A.type!=="tfhd"&&A.type!=="trun")continue;let M=A.from;if(A.to-M<8)return null;let B=_.getUint32(M)&16777215;if(A.type==="tfhd"){let R=M+8;if(B&1&&(R+=8),B&2&&(R+=4),B&8&&(R+=4),B&16){if(R+4>A.to)return null;x=_.getUint32(R)}}else{let R=_.getUint32(M+4),P=((B&256?1:0)+(B&512?1:0)+(B&1024?1:0)+(B&2048?1:0))*4,z=M+8+(B&1?4:0)+(B&4?4:0);if(R>de||z+R*P>A.to||!(B&512)&&x<0)return null;for(let q=0;q<R;q++)g.push(B&512?_.getUint32(z+(B&256?4:0)):x),z+=P}}return g}function Nt(d,y,_,o){let p=[],g=0,x=0;for(let A=0;A<d.length;A++){let M=d[A];if(M>=0&&M<o.tiny){g++,x+=M;continue}g>=Bt&&g<=$e&&x<=o.mean*g&&M>o.key&&p.push(y+A*_),g=0,x=0}return p}function St(d){let y=[];for(let o of d.slice().sort((p,g)=>p-g)){let p=y[y.length-1];p&&o-p[p.length-1]<=zt||(p&&o-p[p.length-1]<=Qt?p.push(o):y.push([o]))}let _=[];for(let o=0;o<y.length;o++){let p=y[o],g=y[o+1],x=_[_.length-1];x&&!(x.length>=rt&&p[0]-x[x.length-1]<=$t)&&(x=null),x&&p.length>=rt?x.push(...p):x&&g&&g.length>=rt&&g[0]-p[p.length-1]<=$t?(x.push(...p,...g),o++):_.push(p)}return _.filter(o=>o.length>=le&&o[o.length-1]-o[0]>=be).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function ue(d,y){let _=y.filter(o=>o[0]<d[1]&&o[1]>d[1])[0];return _?[d[0],_[1]]:d}function Ne(d,y){let _=y.filter(o=>o.first!==void 0&&o[0]<d[1]&&o[1]>d[0]).map(o=>o.first);return _.length>0?Math.max(d[0],Math.min.apply(null,_)):d[0]}function At(d,y){return y.filter(_=>_[0]<d[1]&&_[1]>d[1]).reduce((_,o)=>Math.max(_,o[1]),d[1])}return{runs:Ut,captionBreaks:Ce,gone:oe,solid:ae,logoBreaks:Me,combine:ut,track:Pt,score:Dt,alone:j,seenIn:Xt,opens:Rt,markedBreaks:vt,merge:Ft,moofEnd:he,frameSizes:_t,separatorEnds:Nt,separatedBreaks:St,reachSeparated:ue,offeredFrom:Ne,askedEnd:At,BLACKS:Tt,PLAYED:xt,SEP_WIDE_GAP_S:$t,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function qi(u){let yt=O.LOGO_MAX_S+160,bt=yt+120,ht=3,Ve=4096,Mt=Math.min.apply(null,Object.keys(O.BLACKS).map(Number)),He=6,We=2,Et=480,mi=20,yi=20,Ut=64,Ce=5,oe=1,ae=8,ge=60,Ke=4,Ye=3e4,Ie=4e3,Me=150,me=1e4,Re=5*60*1e3,Xe=10,ye=2e4,ut=240,Pt=135,j=0,Xt=null,Dt=!1,Rt=null,vt=null,Ft=[],Tt=[],xt="none",Bt=null,$e=0,zt=new Map,le=[],be=0,Qt="none",$t=[],rt=null,ce="none",de=-1/0,jt=0,he=new Map,Jt=null,_t=new Map,Nt=new Map,St=new Map,ue=0,Ne=0,At=null,d=!1,y=null,_=!1,o="none",p=[],g=0,x=new Map,A=new Map,M=[],B=0,R="",P=!1,z=[],q=[],kt=-1/0,qt=[],Gt=0,Vt=new Map,Ct=[],Ht=null,$=0,tt=[],W=0;function st(r){let a=String(r).indexOf("?");return a<0?String(r):String(r).slice(0,a)}function nt(r,a){try{let h=r&&r.contentId,c=!!u.isLive(),f=h?st(h):null;Rt=h||null;let b=a&&a.live_thumbnails_url;vt=c&&typeof b=="string"&&b.indexOf("https://")===0?b.replace(/\/+$/,""):null,_=c&&!!(a&&a.separated_breaks===!0);let w=!c&&!!(a&&a.recording)&&f!==null;if(f!==null&&f===Xt&&c===Dt){w&&/^error/.test(xt)&&(Bt={url:Rt,name:Xt,mine:j});return}j++,Xt=f,Dt=c,At=null,d=u.show(!1),Ft=[],Tt=[],xt=w?"waiting":"none",le=[],be=0,Qt="none",$t=[],rt=null,ce="none",de=-1/0,jt=0,Jt=null,_t=new Map,Nt=new Map,St=new Map,o=_?"waiting":"none",p=[],g=0,x=new Map,A=new Map,M=[],B=0,R="",P=!1,z=[],q=[],kt=-1/0,qt=[],Gt=0,Vt=new Map,Ct=[],Ht=null,$=0,tt=[],W=0,Bt=w?{url:Rt,name:Xt,mine:j}:null,$e=0}catch{xt="error"}}function et(r,a,h){let c=new Array(r.length),f=0,b=async()=>{for(;f<r.length;){let v=f++;c[v]=await h(r[v],v)}},w=[];for(let v=0;v<Math.min(a,r.length);v++)w.push(b());return Promise.all(w).then(()=>c)}async function J(r){let a=new AbortController,h=setTimeout(()=>a.abort(),ye);try{let c=await fetch(r,{credentials:"omit",signal:a.signal});if(!c.ok)throw new Error("http "+c.status);return await c.text()}finally{clearTimeout(h)}}function Y(r,a,h){return new Promise(c=>{let f=new Image,b=setTimeout(()=>{f.onload=null,f.onerror=null,c(null)},ye);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(b);try{y===null&&(y=document.createElement("canvas")),(y.width!==a||y.height!==h)&&(y.width=a,y.height=h);let w=y.getContext("2d",{willReadFrequently:!0});w.drawImage(f,0,0,a,h),c(w.getImageData(0,0,a,h).data)}catch{c(null)}},f.onerror=()=>{clearTimeout(b),c(null)},f.src=r})}function it(r,a,h){let c=new Uint8Array(ut*Pt),f=0;for(let b=0;b<Pt;b++){let w=(b*a+h)*4;for(let v=0;v<ut;v++)c[f++]=r[w]*77+r[w+1]*150+r[w+2]*29>>8,w+=4}return c}function gt(r){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function V(r,a){let h=[];for(let c=r.firstElementChild;c;c=c.nextElementSibling)c.localName===a&&h.push(c);return h}function pt(r,a){let h=V(r,"BaseURL")[0];return h&&h.textContent?new URL(h.textContent.trim(),a).href:a}function ve(r,a,h,c){let f=c||V(r,"Representation")[0];if(!f)return[];let b=V(r,"SegmentTemplate")[0]||V(f,"SegmentTemplate")[0],w=b&&b.getAttribute("media");if(!w)return[];let v=Number(b.getAttribute("timescale")||1),S=Number(b.getAttribute("presentationTimeOffset")||0),T=(N,Z,F)=>N.replace(new RegExp("\\$"+Z+"(?:%0(\\d+)d)?\\$","g"),(ot,ft)=>ft?String(F).padStart(Number(ft),"0"):String(F)),I=(N,Z)=>new URL(T(T(w.split("$RepresentationID$").join(f.getAttribute("id")),"Time",N),"Number",Z),a).href,U=[],H=V(b,"SegmentTimeline")[0];if(H){let N=0,Z=Number(b.getAttribute("startNumber")||1),F=V(H,"S");for(let ot=0;ot<F.length;ot++){let ft=F[ot];ft.getAttribute("t")!==null&&(N=Number(ft.getAttribute("t")));let Wt=Number(ft.getAttribute("d")),Zt=Number(ft.getAttribute("r")||0);if(!(Wt>0))return[];if(Zt<0){let xe=ot+1<F.length?F[ot+1].getAttribute("t"):null,hn=xe!==null?Number(xe):h*v+S;Zt=Math.ceil((hn-N)/Wt)-1}if(!(Zt>=0))return[];for(let xe=0;xe<=Zt;xe++)if(U.push({time:(N-S)/v,duration:Wt/v,url:I(N,Z)}),N+=Wt,Z++,U.length>me)return[]}return U}let X=Number(b.getAttribute("duration"))/v,C=Number(b.getAttribute("startNumber")||1);if(!(X>0))return[];let K=0;b.getAttribute("eptDelta")!==null?K=Number(b.getAttribute("eptDelta"))/v:K=(C-1)*X-S/v,K<0&&-K<X||(K=0);let G=b.getAttribute("endNumber")!==null?Number(b.getAttribute("endNumber")):C+Math.ceil((h-K)/X)-1;if(!(G>=C)||G-C+1>me)return[];for(let N=C;N<=G;N++)U.push({time:(N-C)*X+K,duration:X,url:I("",N)});return U}async function Hi(r,a){if(r.length===0)return null;let h=/<p\b[^>]*>([\s\S]*?)<\/p>/g,c=0,f=await et(r,4,async b=>{if(a!==j)return!0;try{let w=await J(b.url).catch(()=>J(b.url)),v;for(h.lastIndex=0;(v=h.exec(w))!==null;)if(v[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return c++,!0}});if(a!==j)throw new Error("superseded");if(c*20>f.length)throw new Error("captions unread");return O.captionBreaks(f,r[0].time,r[0].duration)}async function Wi(r,a,h,c){if(r.length===0||r.length>Me||h!==1||!(a>0))return null;let f=a,b=O.track(r.length*f,ut,Pt),w=async I=>(await et(I,1,async H=>{if(c!==j)return!1;let X=await Y(r[H].url,a*ut,Pt);if(X===null&&c===j&&(X=await Y(r[H].url,a*ut,Pt)),X===null)return!1;for(let C=0;C<f;C++)b.add(H*f+C,it(X,a*ut,C*ut));return!0})).every(H=>H),v=r.map((I,U)=>U);if(!await w(v.filter(I=>I%2===0)))throw new Error("thumbnails unread");let S=b.gone();if(S===null)return null;let T=I=>{if(I<0||I>=r.length)return!1;for(let U=I*f;U<(I+1)*f;U++)if(S[U])return!0;return!1};if(!await w(v.filter(I=>I%2===1&&(T(I-1)||T(I+1)))))throw new Error("thumbnails unread");return b.breaks(r[0].time,r[0].duration/f)}async function Ki(r,a,h){if(zt.has(a)){let c=zt.get(a);Ft=c.breaks,Tt=c.separated||[],xt="known",c.separated===null&&await bi(c,h);return}xt="searching";try{let c=new DOMParser().parseFromString(await J(r),"application/xml").documentElement,f=c?V(c,"Period"):[],b=c?gt(c.getAttribute("mediaPresentationDuration")):NaN;if(c&&(c.getAttribute("type")==="dynamic"||!(b>0)))throw new Error("not whole yet");if(!c||f.length!==1){h===j&&(xt="not a recording");return}let w=pt(f[0],pt(c,r)),v=null,S=null;for(let U of V(f[0],"AdaptationSet")){let H=V(U,"Representation")[0],X=U.getAttribute("mimeType")||H&&H.getAttribute("mimeType")||"",C=U.getAttribute("contentType")||X.split("/")[0];if(C==="text"&&v===null)v=await Hi(ve(U,w,b),h);else if(C==="image"&&S===null){let K=V(U,"EssentialProperty").concat(H?V(H,"EssentialProperty"):[]).filter(N=>/thumbnail_tile$/.test(N.getAttribute("schemeIdUri")||""))[0],G=/^(\d+)x(\d+)$/.exec(K&&K.getAttribute("value")||"");G&&(S=await Wi(ve(U,w,b),Number(G[1]),Number(G[2]),h))}if(h!==j)return}let T=O.combine(v,S).filter(U=>U[0]>0&&U[1]<b),I={breaks:T,separated:null,period:f[0],base:w,total:b};if(zt.set(a,I),zt.size>20&&zt.delete(zt.keys().next().value),h!==j)return;Ft=T,xt="found "+T.length+" (captions "+(v===null?"none":v.length)+", logo "+(S===null?"none":S.length)+")",await bi(I,h)}catch(c){h===j&&(xt="error: "+String(c&&c.message).slice(0,40),setTimeout(()=>{h===j&&/^error/.test(xt)&&(Bt={url:r,name:a,mine:h})},Re*2**Math.min($e++,12)))}}async function bi(r,a){if(r.breaks.length===0){r.separated=[];return}let h=await Yi(r.period,r.base,r.total,r.breaks,a);h!==null&&(r.separated=h,a===j&&(Tt=h))}async function Yi(r,a,h,c,f){let b=[];Je(r).forEach((C,K)=>{for(let G of ve(C.set,pt(C.rep,pt(C.set,a)),h,C.rep))b.push({time:G.time,duration:G.duration,url:G.url,height:K})});let w=new Map,v=O.SEP_WIDE_GAP_S,S=c.map(C=>[Math.max(0,C[0]-v),Math.min(h,C[1]+v)]),T=()=>{let C=[];return w.forEach(K=>{typeof K!="string"&&C.push(...K)}),C};for(;;){let C=[];b.forEach((G,N)=>{!w.has(N)&&(!P||G.height===Mt)&&S.some(Z=>G.time+G.duration>Z[0]&&G.time<Z[1])&&C.push(N)});for(let G=0;G<ht&&C.length>0;G++){let N=await et(C,P?We:He,F=>f===j?xi(b[F]):"stopped");if(f!==j)return null;let Z=await wi(C.map(F=>b[F]),N);if(f!==j)return null;if(Z){P=!0,C=C.filter(F=>b[F].height===Mt),G=-1;continue}C.forEach((F,ot)=>w.set(F,N[ot])),C=C.filter((F,ot)=>typeof N[ot]=="string")}let K=vi(S,T(),0,h);if(K.every((G,N)=>G[0]===S[N][0]&&G[1]===S[N][1]))break;S=K}let I=Array.from(w.entries()).filter(([C])=>!P||b[C].height===Mt);if(I.length===0)return null;let U=I.filter(([,C])=>typeof C=="string").length,H=T();if(o="segments "+I.length+(P?" whole "+Mt+"p":"")+", blacks "+H.length+(U>0?", failed "+U:""),U*Xe>I.length)return null;let X=O.separatedBreaks(H).filter(C=>c.some(K=>K[0]<=C[0]&&C[1]<=K[1]));return o+=", breaks "+X.length,X}function vi(r,a,h,c){let f=O.SEP_WIDE_GAP_S,b=w=>a.some(v=>v>w-f&&v<w+f);return r.map(w=>[w[0]>h&&b(w[0])?Math.max(h,w[0]-f):w[0],w[1]<c&&b(w[1])?Math.min(c,w[1]+f):w[1]])}function Xi(r,a,h,c,f){let b=O.SEP_WIDE_GAP_S,w=r.slice();c?w.push([h-Et,h+b]):a===null&&!f&&w.push([h-Et,h+Et]);for(let S of a||[])w.some(T=>S>=T[0]&&S<=T[1])||w.push([S-b,S+b]);w.sort((S,T)=>S[0]-T[0]);let v=[];for(let S of w){let T=v[v.length-1];T&&S[0]<=T[1]?T[1]=Math.max(T[1],S[1]):v.push([S[0],S[1]])}return v.filter(S=>S[1]>=h-2*Et)}async function Qi(r){try{let a=new DOMParser().parseFromString(await J(Rt),"application/xml").documentElement;if(!a||r!==j)return;let h=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(h)){Qt="no start time";return}let c=V(a,"Period"),f=c.map(v=>gt(v.getAttribute("start"))),b=null,w=c.map((v,S)=>{let T=isFinite(f[S])?h+f[S]:b!==null?b:h,I=gt(v.getAttribute("duration")),U=isFinite(I)?T+I:S+1<f.length&&isFinite(f[S+1])?h+f[S+1]:null,H=V(v,"EventStream").filter(C=>(C.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),X=[];for(let C of H){let K=Number(C.getAttribute("timescale")||1),G=Number(C.getAttribute("presentationTimeOffset")||0);for(let N of V(C,"Event")){let Z=O.opens(new XMLSerializer().serializeToString(N));if(Z===null)continue;let F=Number(N.getAttribute("duration")||0)/K;X.push({at:T+(Number(N.getAttribute("presentationTime")||0)-G)/K,duration:F>0?F:null,opens:Z})}}return b=U,{start:T,end:U,marks:X,signalled:H.length>0}});if(le=O.markedBreaks(w),Qt="periods "+c.length+", breaks "+le.length,_){p=Ji(a,h),Vt=Zi(a,h,p),g=Date.now()/1e3;for(let v of qt){let S=Vt.get(v.name);S&&Si(S,v.sizes)}qt=[]}}catch(a){r===j&&(Qt="error: "+String(a&&a.message).slice(0,40))}}function Ji(r,a){let h=[],c=Date.now()/1e3,f=pt(r,Rt);for(let b of V(r,"Period")){let w=a+(gt(b.getAttribute("start"))||0);Je(b).forEach((v,S)=>{let T=V(v.set,"SegmentTemplate")[0]||V(v.rep,"SegmentTemplate")[0];if(!T||!V(T,"SegmentTimeline")[0])return;let I=pt(v.rep,pt(v.set,pt(b,f)));for(let U of ve(v.set,I,c-w,v.rep)){let H=w+U.time;h.push({time:H,duration:U.duration,url:U.url,height:S,key:S+" "+H})}})}return h}function Zi(r,a,h){let c=new Map(h.map(w=>[Qe(w.url),w])),f=Date.now()/1e3,b=pt(r,Rt);for(let w of V(r,"Period")){let v=a+(gt(w.getAttribute("start"))||0),S=new Set(Array.from(Je(w).values()).map(T=>T.rep));for(let T of V(w,"AdaptationSet"))if(!(T.getAttribute("contentType")!=="video"&&!/^video\//.test(T.getAttribute("mimeType")||"")))for(let I of V(T,"Representation")){let U=Number(I.getAttribute("height")||T.getAttribute("height"));if(!O.PLAYED[U]||S.has(I))continue;let H=V(T,"SegmentTemplate")[0]||V(I,"SegmentTemplate")[0];if(!H||!V(H,"SegmentTimeline")[0])continue;let X=pt(I,pt(T,pt(w,b)));for(let C of ve(T,X,f-v,I))c.set(Qe(C.url),{time:v+C.time,duration:C.duration,height:U})}}return c}function Qe(r){let a=st(r);return a.slice(a.lastIndexOf("/")+1)}function Je(r){let a=new Map;for(let h of V(r,"AdaptationSet"))if(!(h.getAttribute("contentType")!=="video"&&!/^video\//.test(h.getAttribute("mimeType")||"")))for(let c of V(h,"Representation")){let f=Number(c.getAttribute("bandwidth")),b=Number(c.getAttribute("height")||h.getAttribute("height"));if(!(f>0)||!O.BLACKS[b])continue;let w=a.get(b);(!w||f<Number(w.rep.getAttribute("bandwidth")))&&a.set(b,{set:h,rep:c})}return a}async function Le(r,a){let h=new AbortController,c=setTimeout(()=>h.abort(),ye);try{let f={credentials:"omit",signal:h.signal};a!==null&&(f.headers={Range:"bytes=0-"+(a-1)});let b=await fetch(r,f);if(!b.ok)return"http "+b.status;let w=new Uint8Array(await b.arrayBuffer());return a!==null&&w.length>a?w.subarray(0,a):w}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(c)}}async function xi(r){let a=await Le(r.url,P?null:Ve);if(typeof a=="string")return a;let h=O.moofEnd(a);if(h===null)return"no header";if(h>a.length&&(a=await Le(r.url,h)),typeof a=="string")return a;let c=O.frameSizes(a);return c===null||c.length===0?"no frames":O.separatorEnds(c,r.time,r.duration/c.length,O.BLACKS[r.height])}async function wi(r,a){if(P||r.length===0||!a.every(b=>b==="TypeError"))return!1;let h=r.filter(b=>b.height===Mt).pop(),c=h?await Le(h.url,null):"none",f=typeof c=="string"?c:await Le(h.url,Ve);return typeof c!="string"&&f==="TypeError"}function tn(r){if(r===void 0)return!1;let a=r.times-ht;return a<0||a<Ke&&Date.now()/1e3-r.at>=ge*2**a}function en(r,a){try{if(!_||!a)return;let h=O.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(h===null||h.length===0)return;let c=Qe(r),f=Vt.get(c);f?Si(f,h):Vt.size===0&&qt.length<Ut&&qt.push({name:c,sizes:h})}catch{}}function Si(r,a){for(let c of O.separatorEnds(a,r.time,r.duration/a.length,O.PLAYED[r.height]))z.push(c);let h=[];for(let c of q.concat([[r.time,r.time+r.duration]]).sort((f,b)=>f[0]-b[0])){let f=h[h.length-1];f&&c[0]<=f[1]+.1?f[1]=Math.max(f[1],c[1]):h.push([c[0],c[1]])}kt=r.time,Gt++,z=z.filter(c=>c>=kt-2*Et),q=h.filter(c=>c[1]>=kt-2*Et)}async function nn(r,a,h,c,f){let b=r-Et,v=p.reduce((N,Z)=>Math.max(N,Z.time+Z.duration),-1/0)+(Date.now()/1e3-g)-ae,S=Math.min(a-oe,v,r+Et),T=h,I=Ht===null||r<Ht-Ce||r>Ht+(T-$)+Ce,U=N=>N.some(Z=>Z[0]<=r&&Z[1]>=r+mi),H=U(q),X=I&&(Ht===null||!(H&&U(tt)));Ht=r,$=T,tt=c,X&&(W=T),Ct=Xi(Ct,H?z:null,r,X,T-W<yi);let C=()=>{let N=[];for(let Z of x.values())for(let F of Z.ends)N.push(F);return N},K=new Set;for(;;){let N=p.filter(F=>(!P||F.height===Mt)&&F.time+F.duration>b&&F.time<S&&!K.has(F.key)&&Ct.some(ot=>F.time+F.duration>ot[0]&&F.time<ot[1])&&(!x.has(F.key)||tn(A.get(F.key))));if(N.forEach(F=>K.add(F.key)),N.length>0){let F=await et(N,P?We:He,xi);if(f!==j)return;let ot=await wi(N,F);if(f!==j)return;if(ot){P=!0,B+=N.length,R="TypeError",o="segments "+x.size+", whole "+Mt+"p next, failed "+B+" ("+R+")";return}N.forEach((ft,Wt)=>{let Zt=typeof F[Wt]=="string";Zt?(A.set(ft.key,{times:(A.has(ft.key)?A.get(ft.key).times:0)+1,at:Date.now()/1e3}),B++,R=F[Wt]):A.delete(ft.key),x.set(ft.key,{time:ft.time,ends:Zt?[]:F[Wt]})})}let Z=vi(Ct,C(),b,S);if(Z.every((F,ot)=>F[0]===Ct[ot][0]&&F[1]===Ct[ot][1]))break;Ct=Z}for(let N of Array.from(x.keys()))x.get(N).time>=r-2*Et||(x.delete(N),A.delete(N));let G=C();M=O.separatedBreaks(G),o="segments "+x.size+(P?" whole "+Mt+"p":"")+", blacks "+G.length+", breaks "+M.length+(B>0?", failed "+B+" ("+R+")":"")+(Gt>0?", played "+Gt:"")}async function Ze(r,a,h){let c=[];for(let v=r;v<=a;v+=4)(!_t.has(v)||St.has(v)&&St.get(v)<ht)&&c.push(v);if(c.length===0)return;let f=rt,b=vt,w=await et(c,4,async v=>{if(h!==j)return null;let S=await Y(b+"/"+v,ut,Pt);if(S===null)return null;let T=it(S,ut,0);return[O.score(f,T),f.lower?O.score(f.lower,T):null]});h!==j||f!==rt||c.forEach((v,S)=>{w[S]===null?St.set(v,(St.get(v)||0)+1):St.delete(v),_t.set(v,w[S]===null?f.usual:w[S][0]),f.lower&&Nt.set(v,w[S]===null?f.lower.usual:w[S][1])})}async function ki(r,a){let h=vt;return(await et(r,4,async c=>{if(a!==j)return null;let f=await Y(h+"/"+c,ut,Pt);return f===null?null:it(f,ut,0)})).filter(c=>c!==null)}function Ei(r){if(r.length===0)return null;let a=O.track(r.length,ut,Pt);return r.forEach((h,c)=>a.add(c,h)),a.logo()}async function sn(r,a,h){let c=[];for(let v=r-1200;v<=Math.min(a,r+1200);v+=28)c.push(v);let f=await ki(c,h);if(h!==j)return;if(f.length===0){Pi(r);return}let b=Ei(f);b!==null&&b.channel&&he.set(vt,O.alone(b));let w=null;if(b===null){let v=he.get(vt);if(v&&O.seenIn(v,f,.4))w=v;else if(Jt!==vt){let S=await rn(r,h);if(h!==j)return;S!==null&&(he.set(vt,S),O.seenIn(S,f,.4)&&(w=S))}}de=r,rt=w||b,_t=new Map,Nt=new Map,St=new Map,ce=rt===null?"none in "+f.length+" pictures":"strength "+Math.round(rt.strength)+(rt.lower?", lower one "+Math.round(rt.lower.strength):"")+(w!==null?", kept":""),rt===null?Pi(r):jt=0}function Pi(r){de=r-900+Math.min(900,120*2**jt),120*2**jt<900&&jt++}async function rn(r,a){let h=null;for(let c=0;c<3;c++){let f=r-1200-c*2*1200,b=[];for(let S=f-2*1200;S<f;S+=28)b.push(S);let w=await ki(b,a);if(a!==j)return null;if(w.length===0){if(c===0)return null;break}let v=Ei(w);if(v!==null&&v.channel){h=O.alone(v);break}}return Jt=vt,h}function Ti(r){let a=r;for(;_t.has(a-4);)a-=4;let h=[],c=[];for(let b=a;_t.has(b);b+=4)h.push(_t.get(b)),rt.lower&&c.push(Nt.has(b)?Nt.get(b):rt.lower.usual);let f=h.map(()=>!0);return{first:a,gone:O.gone(h,rt.usual,f),lowerGone:rt.lower?O.gone(c,rt.lower.usual,f):null}}async function on(r,a,h){let c=Math.floor(r/4)*4,f=Math.floor((a-12)/4)*4;if(c>f)return;let b=Math.abs(c-de),w=$t.some(S=>S[0]<=c&&c<=S[1])&&b<=900+O.LOGO_MAX_S;if(b>900&&!w&&await sn(c,f,h),rt===null||h!==j)return;await Ze(c-64,Math.min(f,c+88),h);for(let S=0;S<4;S++){if(h!==j||!_t.has(c))return;let T=Ti(c),I=T.gone.length,U=T.first+I*4,H=O.runs(O.solid(T.gone),O.BRIDGE).concat(T.lowerGone?O.runs(O.solid(T.lowerGone),O.BRIDGE):[]),X=H.some(G=>G[1]+O.AROUND>=I&&(I-G[0])*4<=yt),C=(c-T.first)/4,K=H.some(G=>G[0]<O.AROUND&&G[1]>=C&&(G[1]+1)*4<=yt);if(X&&U<=f)await Ze(U,Math.min(f,U+120),h);else if(K&&T.first>c-yt)await Ze(T.first-120,T.first-4,h);else break}if(h!==j||rt===null||!_t.has(c))return;let v=Ti(c);$t=O.logoBreaks(v.gone,v.first,4,v.lowerGone);for(let S of Array.from(_t.keys()))S<c-bt&&_t.delete(S);for(let S of Array.from(Nt.keys()))S<c-bt&&Nt.delete(S);for(let S of Array.from(St.keys()))S<c-bt&&St.delete(S)}function ti(){let r=u.liveRange(),a=u.currentTime();if(!r||typeof a!="number"||!isFinite(a)||!isFinite(r.end))return null;let h=u.absoluteTime(a),c=u.absoluteTime(r.end),f=Date.now()/1e3;return typeof h!="number"||typeof c!="number"||!(h>f-86400&&h<f+600)||!(c>=h)?null:{at:h,end:c,wall:f}}async function an(r){if(ue!==r){ue=r;try{let a=ti(),h=q;if(a===null||a.end-a.at<=60)return;Date.now()-be>=Ye&&Rt&&(be=Date.now(),await Qi(r)),_&&r===j&&await nn(a.at,a.end,a.wall,h,r),vt!==null&&r===j&&await on(a.at,a.end,r)}catch(a){ce="error: "+String(a&&a.message).slice(0,40)}finally{ue===r&&(ue=0)}}}function ln(){let r=null;try{let a=u.state();if(Xt!==null&&(a==="playing"||a==="paused")){let h=u.currentTime();if(Bt!==null&&a==="playing"){let f=Bt;Bt=null,f.mine===j&&Ki(f.url,f.name,f.mine)}let c=f=>[f[0],f[1]-32];if(Dt){if(!u.joining()){let f=ti();if(f!==null){let b=I=>f.at>=I[0]&&f.at<I[1]-1&&I[1]<=f.end-2,w=$t.map(I=>[O.offeredFrom(I,M),O.reachSeparated(c(I),M)[1]]),v=M.filter(b)[0],S=w.filter(I=>I[1]<=f.end-2),T=le.filter(b)[0]||v&&[v[0],O.askedEnd(v,S)]||w.filter(b)[0];if(T){let I=u.mediaTime(T[1]);typeof I=="number"&&isFinite(I)&&I>h&&(r=I)}}Date.now()-Ne>=Ie&&(Ne=Date.now(),an(j))}}else{let f=S=>h>=S[0]&&h<S[1]-1,b=Tt.filter(f)[0],w=Ft.map(S=>[O.offeredFrom(S,Tt),O.reachSeparated(c(S),Tt)[1]]),v=b?[b[0],O.askedEnd(b,w)]:w.filter(f)[0];v&&(r=v[1])}}}catch{r=null}At=r,d=u.show(At!==null)}function cn(){if(At===null||!d)return!1;let r=At;return At=null,d=u.show(!1),u.seek(r),!0}function dn(){let r={live:Dt,offered:At!==null,skip_to:At};if(Dt){r.marked=Qt,r.logo=vt===null?"no pictures":ce,r.found=$t.length,_&&(r.separators=o);try{let a=ti();r.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=xt,r.breaks=Ft.map(a=>[Math.round(a[0]),Math.round(a[1])]),r.separators=o,r.separated=Tt.map(a=>[Math.round(a[0]),Math.round(a[1])]);return r}return{load:nt,tick:ln,skip:cn,report:dn,played:en}}var Vi="0.1.22";function Sn(){let u=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(u),e=/wv|WebView/i.test(u)||window.navigator.standalone===!0;return t||e}var kn={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Gi(u){if(!u)return"Inconnu";let t=u.toLowerCase();return kn[t]||u.toUpperCase()}function Ge(u){let t=u.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let i=e,n=e.length%4;n&&(i+="=".repeat(4-n));let s=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(s)}catch{return null}}var gi=class extends re{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return zi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Sn(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Vi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(i=>this._parseChannel(i)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(i&&i.children){let n=i.children.filter(s=>s.media_content_id.startsWith("cast:")).map(s=>({mediaContentId:s.media_content_id,title:s.title}));this._castTargets=n,this._isMobile&&n.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=n[0].mediaContentId),console.log(`[Molotov Panel] Found ${n.length} cast targets`)}}catch(i){console.error("[Molotov Panel] Failed to fetch cast targets:",i),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});i&&i.children?(this._recordings=i.children.map(n=>{let s=Ge(n.media_content_id);return{mediaContentId:n.media_content_id,title:n.title,thumbnail:n.thumbnail,description:s?.desc||null,isFolder:!!s?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(i){console.error("[Molotov Panel] Failed to load recordings:",i),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(i=>i.isFolder);e.length>0&&(await Promise.all(e.map(i=>this._fetchRecordingEpisodes(i))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let i=new Map;for(let s of e.children){if(!s.media_content_id.startsWith("tonight_program:"))continue;let l=s.media_content_id.split(":");if(l.length<6)continue;let m=l[1],E=decodeURIComponent(l[2]),L=decodeURIComponent(l[3]),Q=parseInt(l[4])*1e3,D=parseInt(l[5])*1e3,lt=l.length>6?decodeURIComponent(l.slice(6).join(":")):"",at=s.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let ct=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ct&&(at=ct[1]);let dt={mediaContentId:s.media_content_id,title:at,thumbnail:s.thumbnail,start:Q,end:D,description:lt};i.has(m)||i.set(m,{id:m,name:E,thumbnail:L,programs:[]}),i.get(m).programs.push(dt)}let n=Array.from(i.values());for(let s of n)s.programs.sort((l,m)=>l.start-m.start);this._tonightChannels=n,console.log(`[Molotov Panel] Loaded tonight EPG for ${n.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedRecordings[i]){this._expandedRecordings={...this._expandedRecordings,[i]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[i]||await this._fetchRecordingEpisodes(e);let n=this._recordingEpisodes[i]||[];if(n.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(n.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(n[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[i]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=t.mediaContentId;i.startsWith("recording:")&&(i=i.substring(10));let n=this._buildPlayMediaId(`replay:${i}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"recording"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._recordingEpisodes={...this._recordingEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch recording episodes:",n),this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording episode failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let i=e[1],n=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return n?`cast:${i}:${n}:${t}`:`cast:${i}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let i=Ge(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:i?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[i,n]=e.split("|"),s=null;if(n)try{let at=n,ct=n.length%4;ct&&(at+="=".repeat(4-ct)),s=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let l=i.split(":"),m,E,L;l[0]==="program"?(m=l[1],E=l[2]?parseInt(l[2])*1e3:null,L=l[3]?parseInt(l[3])*1e3:null):l[0]==="live"&&(m=l[1]);let Q=t.title.split(" - "),D=Q[0],lt=Q.slice(1).join(" - ")||"Direct";return{id:m,name:D,thumbnail:t.thumbnail,mediaContentId:i,currentProgram:{title:lt,description:s,start:E,end:L},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let i=e.id;if(this._expandedChannels[i]){this._expandedChannels={...this._expandedChannels,[i]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[i]:!0},this._channelPrograms[i]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let i=t.id;this._loadingPrograms={...this._loadingPrograms,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${i}`,media_content_type:"channel"});if(n&&n.children){let s=n.children.filter(l=>l.media_content_id.startsWith("replay:")).map(l=>this._parseReplayItem(l,t));this._channelPrograms={...this._channelPrograms,[i]:s}}}catch(n){console.error("[Molotov Panel] Failed to fetch channel replays:",n),this._channelPrograms={...this._channelPrograms,[i]:[]}}this._loadingPrograms={...this._loadingPrograms,[i]:!1},this.requestUpdate()}_parseReplayItem(t,e){let i=Ge(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:i?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play replay failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let i=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(i!==this._searchToken)return;if(n&&n.children){let s=n.children.filter(m=>m.media_content_id.startsWith("search_result:")).map(m=>this._parseSearchResult(m)),l=await this._filterResultsWithEpisodes(s,e,i);if(i!==this._searchToken)return;this._searchResults=l,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(n){if(i!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",n),this._searchResults=[]}i===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,i){let n=t.map(async l=>{try{let m=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:l.mediaContentId,media_content_type:"search_result"});if(m&&m.children){let E=this._parseEpisodeChildren(m.children);if(E.length>0)return(i===void 0||i===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[l.mediaContentId]:E}),l}return null}catch(m){return console.error(`[Molotov Panel] Failed to check episodes for "${l.title}":`,m),null}});return(await Promise.all(n)).filter(l=>l!==null)}_parseSearchResult(t){let e=Ge(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedResults[i]){this._expandedResults={...this._expandedResults,[i]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[i]:!0},this._resultEpisodes[i]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"search_result"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._resultEpisodes={...this._resultEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch episodes:",n),this._resultEpisodes={...this._resultEpisodes,[i]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[i]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,i,n){for(let s of Object.values(i)){let l=s.findIndex(m=>m.mediaContentId===t.mediaContentId);if(l!==-1){this._episodePlaylist=s,this._episodeIndex=l,this._episodeParentTitle=e,this._episodeIsRecording=n;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play episode failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],n=(e.attributes.local_streams||{})[this._sessionId];if(n&&n.url&&this._localPlaybackInitiated){let s=n.url,l=n.drm,m=n.selected_track;if(!this._playing||this._currentStreamUrl!==s){this._currentStreamUrl=s,this._streamData={url:s,drm:l,selectedTrack:m,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:n.live_thumbnails_url,recording:n.recording,separated_breaks:n.separated_breaks}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let E=this._selectedChannel;E?.currentProgram?.start&&E?.currentProgram?.end?(this._isLive=!0,this._programStart=E.currentProgram.start,this._programEnd=E.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let s=e.attributes.active_casts,l=e.attributes.cast_target;this._activeCasts=s,this._focusedCastHost=l||null;let m=l?s[l]?.skip_to:null;this._castSkipTo=typeof m=="number"?m:null,(!this._castPlaying||this._castTarget!==l)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=l,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",l,"total casts:",Object.keys(s).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let i=this._streamData.drm;i&&i.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:i.license_url,httpRequestHeaders:i.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=qi(this._adSkipEnv(t,e));let n=this._streamData.selectedTrack,s="fr";n?.track_audio&&(s=n.track_audio),e.setInitialMediaSettingsFor("audio",{lang:s}),n?.track_text&&e.setInitialMediaSettingsFor("text",{lang:n.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,l=>{let m=l.error?.message||l.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",m),this._playerError=m,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,n),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,l=>{this._player===e&&this._adSkip&&l.request&&l.request.mediaType==="video"&&l.response&&this._adSkip.played(l.request.url,l.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let i=()=>{try{let n=e.timeAsUTC();return typeof n=="number"&&isFinite(n)?n:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:n=>{let s=i();return s===null?null:s+(n-t.currentTime)},mediaTime:n=>{let s=i();return s===null?null:t.currentTime+(n-s)},show:n=>(this._adOffer!==n&&(this._adOffer=n,this.requestUpdate()),n),seek:n=>{t.currentTime=n}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((s,l)=>({index:l,lang:s.lang,label:Gi(s.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(s=>s.index===e.index));let i=this._player.getTracksFor("text")||[];if(this._textTracks=i.map((s,l)=>({index:l,lang:s.lang,label:Gi(s.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let s=this._player.getCurrentTrackFor("text");s&&(this._selectedTextIndex=i.findIndex(l=>l.index===s.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let i=t.getTracksFor("audio");if(!i||i.length===0)return;let s=t.getCurrentTrackFor("audio")?.lang||"",l="fr";if(e?.track_audio&&(l=e.track_audio),s!==l&&s!=="fra"&&s!=="fre"){let m=i.find(E=>E.lang===l||E.lang==="fra"||E.lang==="fre");!m&&(s==="en"||s==="eng"||s==="qaa")&&(m=i.find(E=>E.lang!=="en"&&E.lang!=="eng"&&E.lang!=="qaa")),m&&(console.log("[Molotov Panel] Switching audio to:",m.lang),t.setCurrentTrack(m))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let i=document.createElement("script");i.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",i.crossOrigin="anonymous",i.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},i.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(i)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let i=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,i))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let i=t.currentTarget.getBoundingClientRect(),n=(t.clientX-i.left)/i.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let l=this._player.duration(),m=n*l;this._player.seek(m)}}else if(this._duration){let s=this.shadowRoot.querySelector("video");s&&(s.currentTime=n*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let i=this.shadowRoot.querySelector("video");i&&(i.volume=e,i.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Math.floor(t%60);return e>0?`${e}:${i.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`:`${i}:${n.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let i=t-this._programStart;return Math.min(100,Math.max(0,i/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,i=this._castPlaying&&!this._castMinimized,n=!e&&!i;return k`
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
                          @keydown=${L=>this._activateOnKey(L,()=>this._playRecordingEpisode(E,t.title))}
                        >
                          ${E.thumbnail?k`<img class="episode-thumb" src=${E.thumbnail} loading="lazy" @load=${L=>L.target.style.display=""} @error=${L=>L.target.style.display="none"} />`:""}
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
                ${s?k`<span class="program-time">(${s})</span>`:""}
              </div>
              ${e?.description?k`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${l?"expanded":""}"
              @click=${L=>this._toggleChannelExpand(L,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${l?k`
              <div class="replay-list">
                ${E?k`<div class="replay-loading">Chargement...</div>`:m.length>0?m.map(L=>k`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(L)}
                          @keydown=${Q=>this._activateOnKey(Q,()=>this._playReplay(L))}
                        >
                          ${L.thumbnail?k`<img class="replay-thumb" src=${L.thumbnail} loading="lazy" @load=${Q=>Q.target.style.display=""} @error=${Q=>Q.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${L.title}</span>
                            ${L.description?k`<span class="replay-item-desc">${L.description}</span>`:""}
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
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let i=this._activeCasts[t];if(!i)return;let n=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:n}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=i.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(s){console.error("[Molotov Panel] Focus cast failed:",s)}}async _stopSpecificCast(t,e){t.stopPropagation();let i=this._getEntityId();if(!i||!this._activeCasts[e])return;let s=e;try{await this.hass.callService("media_player","select_source",{entity_id:i,source:s}),await new Promise(l=>setTimeout(l,200)),await this.hass.callService("media_player","media_stop",{entity_id:i}),console.log("[Molotov Panel] Stopped cast:",e)}catch(l){console.error("[Molotov Panel] Stop specific cast failed:",l)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(i){console.error("[Molotov Panel] Cast seek failed:",i)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let n=t.currentTarget.getBoundingClientRect(),l=(t.clientX-n.left)/n.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:l}),this._setCastPosition(l)}catch(m){console.error("[Molotov Panel] Seek failed:",m)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let i=parseFloat(t.target.value);this._volume=i;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:i})}catch(n){console.error("[Molotov Panel] Volume change failed:",n)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",gi);console.log(`[Molotov Panel] Registered - v${Vi}`);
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
