var Zn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var _e=(v,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;v.removeChild(t),t=n}};var xt=`{{lit-${String(Math.random()).slice(2)}}}`,ti=`<!--${xt}-->`,mi=new RegExp(`${xt}|${ti}`),Ne="$lit$",ge=class{constructor(t,e){this.parts=[],this.element=e;let n=[],s=[],p=document.createTreeWalker(e.content,133,null,!1),m=0,T=-1,$=0,{strings:q,values:{length:Y}}=t;for(;$<Y;){let V=p.nextNode();if(V===null){p.currentNode=s.pop();continue}if(T++,V.nodeType===1){if(V.hasAttributes()){let tt=V.attributes,{length:Z}=tt,et=0;for(let ot=0;ot<Z;ot++)yi(tt[ot].name,Ne)&&et++;for(;et-- >0;){let ot=q[$],qt=kn.exec(ot)[2],gt=qt.toLowerCase()+Ne,pt=V.getAttribute(gt);V.removeAttribute(gt);let nt=pt.split(mi);this.parts.push({type:"attribute",index:T,name:qt,strings:nt}),$+=nt.length-1}}V.tagName==="TEMPLATE"&&(s.push(V),p.currentNode=V.content)}else if(V.nodeType===3){let tt=V.data;if(tt.indexOf(xt)>=0){let Z=V.parentNode,et=tt.split(mi),ot=et.length-1;for(let qt=0;qt<ot;qt++){let gt,pt=et[qt];if(pt==="")gt=Ot();else{let nt=kn.exec(pt);nt!==null&&yi(nt[2],Ne)&&(pt=pt.slice(0,nt.index)+nt[1]+nt[2].slice(0,-Ne.length)+nt[3]),gt=document.createTextNode(pt)}Z.insertBefore(gt,V),this.parts.push({type:"node",index:++T})}et[ot]===""?(Z.insertBefore(Ot(),V),n.push(V)):V.data=et[ot],$+=ot}}else if(V.nodeType===8)if(V.data===xt){let tt=V.parentNode;(V.previousSibling===null||T===m)&&(T++,tt.insertBefore(Ot(),V)),m=T,this.parts.push({type:"node",index:T}),V.nextSibling===null?V.data="":(n.push(V),T--),$++}else{let tt=-1;for(;(tt=V.data.indexOf(xt,tt+1))!==-1;)this.parts.push({type:"node",index:-1}),$++}}for(let V of n)V.parentNode.removeChild(V)}},yi=(v,t)=>{let e=v.length-t.length;return e>=0&&v.slice(e)===t},nn=v=>v.index!==-1,Ot=()=>document.createComment(""),kn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ei=133;function ni(v,t){let{element:{content:e},parts:n}=v,s=document.createTreeWalker(e,ei,null,!1),p=sn(n),m=n[p],T=-1,$=0,q=[],Y=null;for(;s.nextNode();){T++;let V=s.currentNode;for(V.previousSibling===Y&&(Y=null),t.has(V)&&(q.push(V),Y===null&&(Y=V)),Y!==null&&$++;m!==void 0&&m.index===T;)m.index=Y!==null?-1:m.index-$,p=sn(n,p),m=n[p]}q.forEach(V=>V.parentNode.removeChild(V))}var Li=v=>{let t=v.nodeType===11?0:1,e=document.createTreeWalker(v,ei,null,!1);for(;e.nextNode();)t++;return t},sn=(v,t=-1)=>{for(let e=t+1;e<v.length;e++){let n=v[e];if(nn(n))return e}return-1};function bi(v,t,e=null){let{element:{content:n},parts:s}=v;if(e==null){n.appendChild(t);return}let p=document.createTreeWalker(n,ei,null,!1),m=sn(s),T=0,$=-1;for(;p.nextNode();)for($++,p.currentNode===e&&(T=Li(t),e.parentNode.insertBefore(t,e));m!==-1&&s[m].index===$;){if(T>0){for(;m!==-1;)s[m].index+=T,m=sn(s,m);return}m=sn(s,m)}}var Di=new WeakMap;var me=v=>typeof v=="function"&&Di.has(v);var _t={},En={};var ee=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Zn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,s=document.createTreeWalker(t,133,null,!1),p=0,m=0,T,$=s.nextNode();for(;p<n.length;){if(T=n[p],!nn(T)){this.__parts.push(void 0),p++;continue}for(;m<T.index;)m++,$.nodeName==="TEMPLATE"&&(e.push($),s.currentNode=$.content),($=s.nextNode())===null&&(s.currentNode=e.pop(),$=s.nextNode());if(T.type==="node"){let q=this.processor.handleTextExpression(this.options);q.insertAfterNode($.previousSibling),this.__parts.push(q)}else this.__parts.push(...this.processor.handleAttributeExpressions($,T.name,T.strings,this.options));p++}return Zn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var vi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:v=>v}),Fi=` ${xt} `,Gt=class{constructor(t,e,n,s){this.strings=t,this.values=e,this.type=n,this.processor=s}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let s=0;s<t;s++){let p=this.strings[s],m=p.lastIndexOf("<!--");n=(m>-1||n)&&p.indexOf("-->",m+1)===-1;let T=kn.exec(p);T===null?e+=p+(n?Fi:ti):e+=p.substr(0,T.index)+T[1]+T[2]+Ne+T[3]+xt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return vi!==void 0&&(e=vi.createHTML(e)),t.innerHTML=e,t}};var An=v=>v===null||!(typeof v=="object"||typeof v=="function"),Tn=v=>Array.isArray(v)||!!(v&&v[Symbol.iterator]),Oe=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let s=0;s<n.length-1;s++)this.parts[s]=this._createPart()}_createPart(){return new rn(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let p=n[0].value;if(typeof p=="symbol")return String(p);if(typeof p=="string"||!Tn(p))return p}let s="";for(let p=0;p<e;p++){s+=t[p];let m=n[p];if(m!==void 0){let T=m.value;if(An(T)||!Tn(T))s+=typeof T=="string"?T:String(T);else for(let $ of T)s+=typeof $=="string"?$:String($)}}return s+=t[e],s}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},rn=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==_t&&(!An(t)||t!==this.value)&&(this.value=t,me(t)||(this.committer.dirty=!0))}commit(){for(;me(this.value);){let t=this.value;this.value=_t,t(this)}this.value!==_t&&this.committer.commit()}},ye=class v{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ot()),this.endNode=t.appendChild(Ot())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ot()),t.__insert(this.endNode=Ot())}insertAfterPart(t){t.__insert(this.startNode=Ot()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}let t=this.__pendingValue;t!==_t&&(An(t)?t!==this.value&&this.__commitText(t):t instanceof Gt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Tn(t)?this.__commitIterable(t):t===En?(this.value=En,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ee&&this.value.template===e)this.value.update(t.values);else{let n=new ee(e,t.processor,this.options),s=n._clone();n.update(t.values),this.__commitNode(s),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,s;for(let p of t)s=e[n],s===void 0&&(s=new v(this.options),e.push(s),n===0?s.appendIntoPart(this):s.insertAfterPart(e[n-1])),s.setValue(p),s.commit(),n++;n<e.length&&(e.length=n,this.clear(s&&s.endNode))}clear(t=this.startNode){_e(this.startNode.parentNode,t.nextSibling,this.endNode)}},on=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}if(this.__pendingValue===_t)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=_t}},an=class extends Oe{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Pn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Pn=class extends rn{},xi=!1;(()=>{try{let v={get capture(){return xi=!0,!1}};window.addEventListener("test",v,v),window.removeEventListener("test",v,v)}catch{}})();var ln=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=s=>this.handleEvent(s)}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let p=this.__pendingValue;this.__pendingValue=_t,p(this)}if(this.__pendingValue===_t)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),s=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=Bi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=_t}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Bi=v=>v&&(xi?{capture:v.capture,passive:v.passive,once:v.once}:v.capture);function ii(v){let t=be.get(v.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},be.set(v.type,t));let e=t.stringsArray.get(v.strings);if(e!==void 0)return e;let n=v.strings.join(xt);return e=t.keyString.get(n),e===void 0&&(e=new ge(v,v.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(v.strings,e),e}var be=new Map;var ne=new WeakMap,si=(v,t,e)=>{let n=ne.get(t);n===void 0&&(_e(t,t.firstChild),ne.set(t,n=new ye(Object.assign({templateFactory:ii},e))),n.appendInto(t)),n.setValue(v),n.commit()};var In=class{handleAttributeExpressions(t,e,n,s){let p=e[0];return p==="."?new an(t,e.slice(1),n).parts:p==="@"?[new ln(t,e.slice(1),s.eventContext)]:p==="?"?[new on(t,e.slice(1),n)]:new Oe(t,e,n).parts}handleTextExpression(t){return new ye(t)}},ri=new In;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var R=(v,...t)=>new Gt(v,t,"html",ri);var wi=(v,t)=>`${v}--${t}`,Cn=!0;typeof window.ShadyCSS>"u"?Cn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Cn=!1);var zi=v=>t=>{let e=wi(t.type,v),n=be.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},be.set(e,n));let s=n.stringsArray.get(t.strings);if(s!==void 0)return s;let p=t.strings.join(xt);if(s=n.keyString.get(p),s===void 0){let m=t.getTemplateElement();Cn&&window.ShadyCSS.prepareTemplateDom(m,v),s=new ge(t,m),n.keyString.set(p,s)}return n.stringsArray.set(t.strings,s),s},Gi=["html","svg"],qi=v=>{Gi.forEach(t=>{let e=be.get(wi(t,v));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:s}}=n,p=new Set;Array.from(s.querySelectorAll("style")).forEach(m=>{p.add(m)}),ni(n,p)})})},ki=new Set,Vi=(v,t,e)=>{ki.add(v);let n=e?e.element:document.createElement("template"),s=t.querySelectorAll("style"),{length:p}=s;if(p===0){window.ShadyCSS.prepareTemplateStyles(n,v);return}let m=document.createElement("style");for(let q=0;q<p;q++){let Y=s[q];Y.parentNode.removeChild(Y),m.textContent+=Y.textContent}qi(v);let T=n.content;e?bi(e,m,T.firstChild):T.insertBefore(m,T.firstChild),window.ShadyCSS.prepareTemplateStyles(n,v);let $=T.querySelector("style");if(window.ShadyCSS.nativeShadow&&$!==null)t.insertBefore($.cloneNode(!0),t.firstChild);else if(e){T.insertBefore(m,T.firstChild);let q=new Set;q.add(m),ni(e,q)}},Ei=(v,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,s=ne.has(t),p=Cn&&t.nodeType===11&&!!t.host,m=p&&!ki.has(n),T=m?document.createDocumentFragment():t;if(si(v,T,Object.assign({templateFactory:zi(n)},e)),m){let $=ne.get(T);ne.delete(T);let q=$.value instanceof ee?$.value.template:void 0;Vi(n,T,q),_e(t,t.firstChild),t.appendChild(T),ne.set(t,$)}!s&&p&&window.ShadyCSS.styleElement(t.host)};var Ti;window.JSCompiler_renameProperty=(v,t)=>v;var hi={toAttribute(v,t){switch(t){case Boolean:return v?"":null;case Object:case Array:return v==null?v:JSON.stringify(v)}return v},fromAttribute(v,t){switch(t){case Boolean:return v!==null;case Number:return v===null?null:Number(v);case Object:case Array:return JSON.parse(v)}return v}},Pi=(v,t)=>t!==v&&(t===t||v===v),oi={attribute:!0,type:String,converter:hi,reflect:!1,hasChanged:Pi},ai=1,li=4,ci=8,di=16,ui="finalized",Le=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let s=this._attributeNameForProperty(n,e);s!==void 0&&(this._attributeToPropertyMap.set(s,n),t.push(s))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=oi){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Object.defineProperty(this.prototype,t,s)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(s){let p=this[t];this[e]=s,this.requestUpdateInternal(t,p,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||oi}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(ui)||t.finalize(),this[ui]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let s of n)this.createProperty(s,e[s])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Pi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,s=e.converter||hi,p=typeof s=="function"?s:s.fromAttribute;return p?p(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,s=e.converter;return(s&&s.toAttribute||hi.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=oi){let s=this.constructor,p=s._attributeNameForProperty(t,n);if(p!==void 0){let m=s._propertyValueToAttribute(e,n);if(m===void 0)return;this._updateState=this._updateState|ci,m==null?this.removeAttribute(p):this.setAttribute(p,m),this._updateState=this._updateState&~ci}}_attributeToProperty(t,e){if(this._updateState&ci)return;let n=this.constructor,s=n._attributeToPropertyMap.get(t);if(s!==void 0){let p=n.getPropertyOptions(s);this._updateState=this._updateState|di,this[s]=n._propertyValueFromAttribute(e,p),this._updateState=this._updateState&~di}}requestUpdateInternal(t,e,n){let s=!0;if(t!==void 0){let p=this.constructor;n=n||p.getPropertyOptions(t),p._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&di)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):s=!1}!this._hasRequestedUpdate&&s&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|li;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&li}get hasUpdated(){return this._updateState&ai}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&ai||(this._updateState=this._updateState|ai,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~li}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ti=ui;Le[Ti]=!0;var Ai=Element.prototype,Vs=Ai.msMatchesSelector||Ai.webkitMatchesSelector;var Mn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pi=Symbol(),cn=class{constructor(t,e){if(e!==pi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Mn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ii=v=>new cn(String(v),pi),Hi=v=>{if(v instanceof cn)return v.cssText;if(typeof v=="number")return v;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${v}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ci=(v,...t)=>{let e=t.reduce((n,s,p)=>n+Hi(s)+v[p+1],v[0]);return new cn(e,pi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Mi={},ve=class extends Le{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(p,m)=>p.reduceRight((T,$)=>Array.isArray($)?e($,T):(T.add($),T),m),n=e(t,new Set),s=[];n.forEach(p=>s.unshift(p)),this._styles=s}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Mn){let n=Array.prototype.slice.call(e.cssRules).reduce((s,p)=>s+p.cssText,"");return Ii(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Mn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Mi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let s=document.createElement("style");s.textContent=n.cssText,this.renderRoot.appendChild(s)}))}render(){return Mi}};ve.finalized=!0;ve.render=Ei;ve.shadowRootOptions={mode:"open"};var j=(()=>{function it(i,d){let c=[],o=0;for(;o<i.length;){if(!i[o]){o++;continue}let a=o,h=o+1;for(;h<i.length&&h-a<=d+1;)i[h]&&(a=h),h++;c.push([o,a]),o=a+1}return c}function Dn(i,d,c){let o=0;for(let _ of i)_&&o++;if(!(c>0)||o*2<i.length)return null;let a=it(i,3).filter(_=>(_[1]-_[0]+1)*c>=60),h=[];for(let _=0;_+1<a.length;_++){let w=a[_],k=a[_+1],M=d+(w[1]+1)*c,E=d+k[0]*c,C=0;for(let N=w[1]+1;N<k[0];N++)i[N]&&C++;E-M>=150&&E-M<=800&&C*2<k[0]-w[1]-1&&h.push([M,E])}return h}function Vt(i,d,c){let o=new Array(i.length).fill(!1);for(let a=0;a<i.length;a++){if(!c[a])continue;let h=[];for(let _=Math.max(0,a-2);_<=Math.min(i.length-1,a+2);_++)c[_]&&h.push(i[_]);h.sort((_,w)=>_-w),o[a]=h[h.length>>1]<.5*d}return o}function xe(i){let d=new Array(i.length).fill(!1);for(let c of it(i,0))if(c[1]-c[0]+1>=5)for(let o=c[0];o<=c[1];o++)d[o]=!0;return d}function De(i,d,c,o,a){let h=xe(i),_=(C,N)=>{if(C<0||N>h.length)return!1;let r=0;for(let l=C;l<N;l++)h[l]||r++;return r>=8},w=C=>{let N=(C[1]+1-C[0])*d;return _(C[0]-15,C[0])&&_(C[1]+1,C[1]+1+15)&&N>=150&&N<=1200},k=it(h,7);if(!c||!o)return k.filter(w);let M=a?k.filter(C=>C[1]-C[0]+1>=10):k,E=[];for(let C of dn(M,c,o,d)){let N=M.filter(r=>r[0]>=C[0]&&r[1]<=C[1]);if(w(C)&&(!a||N.length===1||N.some(w)))E.push(C);else for(let r of N)w(r)&&E.push([r[0],r[1]])}return E}function dn(i,d,c,o){let a=[];for(let h of i){let _=a[a.length-1];_&&(h[1]+1-_[0])*o<=1200&&Un(_[1]+1,h[0],d,c)?_[1]=h[1]:a.push([h[0],h[1]])}return a}function Un(i,d,c,o){let a=0;for(let h=i;h<d;h++)(c[h]||o[h])&&a++;return d-i<=29&&a>=d-i-7&&hn(c,i,d)<=10&&hn(o,i,d)<=12}function hn(i,d,c){let o=0,a=0;for(let h=d;h<c;h++)o=i[h]?o+1:0,a=Math.max(a,o);return a}function un(i,d,c,o){let a=i,h=o?i.map((E,C)=>!E&&o[C]):null,_=o?i.map((E,C)=>E&&!o[C]):null,w=De(a,c,_,h,!0);if(o){a=new Array(i.length).fill(!1);let E=new Array(i.length).fill(!1);for(let C of w)for(let N=C[0];N<=C[1];N++)a[N]=i[N]&&o[N],E[N]=i[N]&&!o[N];w=De(a,c,E,h)}let k=xe(a),M=o?Bn(i,o,w,d,c):[];return w.map(E=>{let C=it(k.slice(E[0],E[1]+1),0),N=pn(o?fn(C,E[0],i,o):C);return[d+(E[0]+N[0])*c,d+(E[0]+N[1]+1)*c]}).concat(M)}function pn(i){let d=0,c=i.length-1;for(;c>d&&i[c][1]-i[c][0]+1<10;)c--;for(;d<c&&i[d][1]-i[d][0]+1<10;)d++;return[i[d][0],i[c][1]]}function fn(i,d,c,o){let a=[];for(let h of i){let _=a[a.length-1];_&&!Fn(d+_[1]+1,d+h[0],c,o)?_[1]=h[1]:a.push([h[0],h[1]])}return a}function Fn(i,d,c,o){let a=0;for(let h=i;h<d;h++)if(!c[h]&&!o[h]||(a=o[h]?0:a+1,a>=5))return!0;return!1}function Bn(i,d,c,o,a){let h=xe(i),_=(k,M)=>{if(k<0||M>h.length)return!1;let E=0;for(let C=k;C<M;C++)h[C]||E++;return E>=12},w=[];for(let k of De(d,a)){if(c.some(r=>r[0]<=k[1]&&k[0]<=r[1]))continue;let M=0;for(let r=k[0];r<=k[1];r++)i[r]&&M++;if(M<.5*(k[1]-k[0]+1))continue;let E=-1,C=-1;for(let r=k[0];r<=k[1];r++)h[r]&&(E<0&&(E=r),C=r+1);if(E<0||(C-E)*a<150||!_(E-15,E)||!_(C,C+15))continue;let N=pn(fn(it(h.slice(k[0],k[1]+1),0),k[0],i,d));w.push([o+(k[0]+N[0])*a,o+(k[0]+N[1]+1)*a])}return w}function jn(i,d){if(i===null)return d||[];if(d===null)return i;let c=[];for(let o of i)for(let a of d){let h=Math.max(o[0],a[0]),_=Math.min(o[1],a[1]);_-h<60||c.push([Math.abs(o[0]-a[0])<=90?a[0]:h,Math.abs(o[1]-a[1])<=90?a[1]:_])}return c}function _n(i,d,c){let o=Math.floor(d*.22),a=Math.floor(c*.22),h=o-1,_=a-1,w=h*_,k=[[0,0],[d-o,0],[0,c-a],[d-o,c-a]],M=k.map(()=>new Uint8Array(w>0?i*w:0)),E=new Array(i).fill(!1),C=-1;function N(g,P){if(!(w<=0||g<0||g>=i||P.length<d*c)){for(let A=0;A<k.length;A++){let L=k[A][0],D=k[A][1],I=M[A],O=g*w;for(let U=0;U<_;U++){let z=(D+U)*d+L;for(let F=0;F<h;F++){let B=P[z];I[O++]=Math.min(255,Math.abs(P[z+1]-B)+Math.abs(P[z+d]-B)),z++}}}E[g]=!0}}function r(g,P,A){let L=M[g],D=new Uint8Array(w);for(let z=0;z<w;z++){A.fill(0);for(let G of P)A[L[G*w+z]]++;let F=0,B=0;for(;F+A[B]<=P.length>>1;)F+=A[B++];D[z]=B}let I=Math.max(1,Array.from(D).sort((z,F)=>z-F)[Math.floor(w*.92)]),O=[],U=0;for(let z=0;z<w;z++)D[z]>=I&&(O.push(z),U+=D[z]);return O.length===0?null:{corner:g,median:D,mask:O,strength:U/O.length,whole:U}}function l(g,P,A,L){let D=null;for(let I=g;I<P;I++){let O=r(I,A,L);O!==null&&(D===null||O.strength>D.strength)&&(D=O)}return D}function u(g,P){let A=M[g.corner],L=new Float64Array(i),D=[];for(let I of P){let O=I*w,U=0;for(let z of g.mask)U+=Math.min(A[O+z],g.median[z]);L[I]=U/g.whole,D.push(L[I])}return D.sort((I,O)=>I-O),g.score=L,g.usual=D[D.length>>1],g}function y(){let g=[];for(let U=0;U<i;U++)E[U]&&g.push(U);if(w<=0||g.length<30)return null;let P=new Int32Array(256),A=U=>U!==null&&U.strength>=25?U:null,L=U=>U!==null&&U.strength>=30?U:null,D=l(2,M.length,g,P),I=C<0?A(l(0,2,g,P)):C<2?r(C,g,P):null,O=I!==null?I:C<0?A(D):r(C,g,P);return O===null?null:(C=O.corner,u(O,g),O.lower=I!==null&&L(D)!==null?u(D,g):null,O)}function f(g){let P=k[g.corner][0],A=k[g.corner][1];return{width:d,points:g.mask.map(L=>(A+Math.floor(L/h))*d+P+L%h),pattern:g.mask.map(L=>g.median[L]),whole:g.whole,usual:g.usual,strength:g.strength,lower:g.lower?f(g.lower):null,channel:g.corner<2}}function x(){let g=y();return g===null?null:f(g)}function b(){let g=y();return g===null?null:Vt(g.score,g.usual,E)}function S(){let g=y();if(g===null)return null;let P=Vt(g.score,g.usual,E),A=g.lower,L=f(g);return{channel:L.channel,strong:Qn(L),each:E.map((D,I)=>D?[g.score[I]/g.usual,A?A.score[I]/A.usual:null,P[I]]:null)}}return{add:N,logo:x,gone:b,pictures:S,breaks:(g,P)=>{let A=y();if(A===null)return null;let L=A.lower?Vt(A.lower.score,A.lower.usual,E):null;return un(Vt(A.score,A.usual,E),g,P,L)}}}function gn(i){return i.lower?Object.assign({},i,{lower:null}):i}function zn(i,d,c){let o=0;for(let a of d)mn(i,a)>=.5*i.usual&&o++;return o>=c*d.length}function mn(i,d){let c=0;for(let o=0;o<i.points.length;o++){let a=i.points[o],h=d[a];c+=Math.min(Math.abs(d[a+1]-h)+Math.abs(d[a+i.width]-h),i.pattern[o])}return c/i.whole}function Gn(i){let d=String(i).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let c of d){let o;try{o=atob(c)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let a=h=>{if(h<0||h>=o.length)throw new RangeError("short");return o.charCodeAt(h)};try{if(a(13)===5&&!(a(18)&128))return(a(19)&128)!==0;for(let h=16;h+4<=o.length;h++){if(o.substr(h,4)!=="CUEI"||a(h-2)!==2)continue;let _=h+8;if(a(_)&128)continue;_++;let w=a(_);_++,w&128||(_+=1+6*a(_)),w&64&&(_+=5),_+=2+a(_+1);let k=a(_);if([34,48,50,52,54].indexOf(k)>=0)return!0;if([35,49,51,53,55].indexOf(k)>=0)return!1}}catch{return null}return null}return null}function Ue(i){let d=[];if(i.some(c=>c.signalled))for(let c of i)for(let o of c.marks){if(!o.opens)continue;let a=null;if(o.duration!==null)a=o.at+o.duration;else{let h=c.marks.filter(_=>_.at>o.at).map(_=>_.at);a=h.length>0?Math.min.apply(null,h):c.end}a!==null&&a>o.at&&d.push([o.at,a])}else{let c=o=>o.end-o.start;for(let o=1;o+1<i.length;o++){let a=i[o-1],h=i[o],_=i[o+1];if(a.end===null||h.end===null||_.end===null)continue;c(h)<10&&c(a)>=60&&c(a)<=420&&c(_)>=60&&c(_)<=420&&d.push([a.start,_.end])}if(d.length>0)for(let o=1;o+1<i.length;o++){let a=i[o-1],h=i[o],_=i[o+1];if(a.end===null||h.end===null)continue;c(h)>=60&&c(h)<=420&&c(a)>420&&(_.end===null||c(_)>420)&&d.push([h.start,h.end])}}return st(d,10)}function st(i,d){let c=[];for(let o of i.slice().sort((a,h)=>a[0]-h[0])){let a=c[c.length-1];a&&o[0]-a[1]<=d?a[1]=Math.max(a[1],o[1]):c.push([o[0],o[1]])}return c}let at={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},H=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},at),Dt=10,Ht=20,wt=10,lt=.05,ie=.01,kt=.1,rt=.2,Wt=6,yn=90,Et=60,ct=100,Kt=3,Tt=.25,St=.7,Pt=5,bn=40,Yt=2,Xt=24,Fe=3,Ut=2,mt=.4,At=16,Be=4,X=15,Se=5,we=3,se=.02,je=.1,It=32,dt=90,yt=6,bt=4,ke=2,vn=12,Ct=360,Ee=90,Ft=60,Mt=2,re=5,Bt=.5,oe=.09,ze=.05,ft=1,vt=10,ae=90,Ge=2,Jt=4,le=180,ht=20,jt=24,ce=4,Te=3,Rt=.5,Pe=60,Ae=20,$t=27,Qt=65536,qe=1e4;function Ie(i,d){return String.fromCharCode(i[d+4],i[d+5],i[d+6],i[d+7])}function Ce(i){let d=new DataView(i.buffer,i.byteOffset,i.byteLength),c=0;for(;i.length-c>=8;){let o=d.getUint32(c);if(o<8||c+o>Qt)return null;if(Ie(i,c)==="moof")return c+o;c+=o}return null}function Me(i,d,c,o){let a=[],h=c;for(;o-h>=8;){let _=d.getUint32(h);if(_<8||_>o-h)break;a.push({type:Ie(i,h),from:h+8,to:h+_}),h+=_}return a}function qn(i){let d=Ce(i);if(d===null||d>i.length)return null;let c=new DataView(i.buffer,i.byteOffset,i.byteLength),o=Me(i,c,0,d).pop();if(!o||o.type!=="moof")return null;let a=Me(i,c,o.from,o.to).filter(w=>w.type==="traf")[0];if(!a)return null;let h=[],_=-1;for(let w of Me(i,c,a.from,a.to)){if(w.type!=="tfhd"&&w.type!=="trun")continue;let k=w.from;if(w.to-k<8)return null;let M=c.getUint32(k)&16777215;if(w.type==="tfhd"){let E=k+8;if(M&1&&(E+=8),M&2&&(E+=4),M&8&&(E+=4),M&16){if(E+4>w.to)return null;_=c.getUint32(E)}}else{let E=c.getUint32(k+4),C=((M&256?1:0)+(M&512?1:0)+(M&1024?1:0)+(M&2048?1:0))*4,N=k+8+(M&1?4:0)+(M&4?4:0);if(E>qe-h.length||N+E*C>w.to||!(M&512)&&_<0)return null;for(let r=0;r<E;r++)h.push(M&512?c.getUint32(N+(M&256?4:0)):_),N+=C}}return h}function xn(i,d,c,o){let a=[],h=0,_=0;for(let w=0;w<i.length;w++){let k=i[w];if(k>=0&&k<o.tiny){h++,_+=k;continue}h>=Dt&&h<=Ht&&_<=o.mean*h&&k>o.key&&a.push(d+w*c),h=0,_=0}return a}function zt(i,d,c){let o=0,a=0;for(let k=i.length-1;k>=0&&i[k]<c.tiny;k--)o++,a+=i[k];let h=0,_=0;for(let k=1;k<i.length&&i[k]<c.tiny;k++)h++,_+=i[k];let w=i[0]<c.key/wt&&h<Dt&&i[1+h]>c.key;return{tail:o,tailBytes:a,head:w?h:-1,headBytes:_,frame:d}}function de(i,d,c,o){if(i.tail<1||d.head<0)return null;let a=i.tail+1+d.head;return a<Dt||a>Ht||i.tailBytes+d.headBytes>o.mean*(a-1)?null:c+(1+d.head)*d.frame}function Re(i,d){let c={time:i.time,end:i.time+i.duration,height:i.height,ends:[],edges:null};if(d===null)return c;let o=i.duration/d.length;return o>=ie&&o<=kt&&(c.ends=xn(d,i.time,o,at[i.height]),c.edges=zt(d,o,at[i.height])),c}function Ve(i,d){let c=[];for(let a of i)c.push(...a.ends);if(!d)return c;let o=i.slice().sort((a,h)=>a.height-h.height||a.time-h.time);for(let a=1;a<o.length;a++){let h=o[a-1],_=o[a];if(h.height!==_.height||Math.abs(_.time-h.end)>lt||h.edges===null||_.edges===null)continue;let w=de(h.edges,_.edges,_.time,at[_.height]);w!==null&&c.push(w)}return c}function Zt(i){let d=[];for(let o of i.slice().sort((a,h)=>a-h)){let a=d[d.length-1];a&&o-a[a.length-1]<=rt||(a&&o-a[a.length-1]<=Et?a.push(o):d.push([o]))}let c=[];for(let o=0;o<d.length;o++){let a=d[o],h=d[o+1],_=c[c.length-1];_&&!(_.length>=Kt&&a[0]-_[_.length-1]<=ct)&&(_=null),_&&a.length>=Kt?_.push(...a):_&&h&&h.length>=Kt&&h[0]-a[a.length-1]<=ct?(_.push(...a,...h),o++):c.push(a)}return c.filter(o=>o.length>=Wt&&o[o.length-1]-o[0]>=yn).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function W(i,d){let c=d.filter(o=>o[0]<i[1]&&o[1]>i[1])[0];return c?[i[0],c[1]]:i}function Q(i,d){let c=d.filter(o=>o.first!==void 0&&o[0]<i[1]&&o[1]>i[0]).map(o=>o.first);return c.length>0?Math.max(i[0],Math.min.apply(null,c)):i[0]}function te(i,d){return d.filter(c=>c[0]<i[1]&&c[1]>i[1]).reduce((c,o)=>Math.max(c,o[1]),i[1])}function He(i,d,c){let o=c>0?d:d-Pt+1;if(o<0||o+Pt>i.length)return null;let a=i.slice(o,o+Pt);if(a.some(_=>_[1]===null))return null;let h=_=>_[2]===null||c>0&&_[2]<.5?_[1]:(_[1]+_[2])/2;return h(i[d])>=.5&&a.map(h).sort((_,w)=>_-w)[Pt>>1]>=St}let Nt=i=>i[2]===null?i[1]:Math.max(i[1],i[2]);function he(i,d){let c=d.filter(M=>M[1]!==null&&M[0]>=i[0]&&M[0]<=i[1]),o=c.filter(M=>M[3]).map(M=>M[0]-i[0]).concat([1/0])[0],a=null;for(let M=d.findIndex(E=>E[0]>=i[0])-1;M>=0;M--){let E=He(d,M,-1);if(E===null)break;if(E){a=d[M+1][0];break}}let h=null,_=d.findIndex(M=>M[0]>i[0]),w=d.findIndex(M=>M[0]>i[1]),k=w>0?He(d,w,1):null;for(;k===!1;)k=He(d,++w,1);if(k){let M=N=>N>_&&d[N][1]!==null&&Nt(d[N])>=mt,E=1,C=-1;for(;;){if(M(w-1)){w--;continue}let N=0;for(let l=2;l<=Ut+2&&N===0;l++)w-l<=_||d.slice(w-l,w).some(u=>u[1]===null)||(Nt(d[w-l])>=(l>Ut+1?St:.5)||l<=Ut+1&&M(w-l)&&M(w-l-1)&&d[w][0]-d[w-l-1][0]<=At)&&(N=l);if(N!==0){w-=N;continue}let r=E-- >0?Vn(d,w,_):w;if(r===w)break;C=w,w=r}C>=0&&d[w-1][1]===null&&(w=C),d[w-1][1]!==null&&(h=d[w-1][0])}return{from:a,to:h,gone:c.filter(M=>M[3]).length/Math.max(1,c.length),seen:c.length,away:o}}function Vn(i,d,c){let o=a=>i[a][1]!==null&&i[a+1][1]!==null&&i[a][3]&&i[a+1][3]&&Math.abs(i[a][1]-i[a+1][1])<=se&&i[a+1][0]-i[a][0]<=Se;for(let a=d-1;a>=Math.max(d-1-we,c+1);a--){if(i[a][1]===null)return d;let h=a;for(;h-1>c&&o(h-1);)h--;let _=a-h+1;if(_>X||h-1===c&&o(c))return d;if(_>=Be&&i[h][1]>=je)return i[h-1][1]!==null?h:d}return d}function We(i){let d=[];for(let c of i.slice().sort((o,a)=>o-a))(d.length===0||c-d[d.length-1]>rt)&&d.push(c);return d}function $e(i){for(let d of[1,2]){let c=i-d*Bt,o=Math.round(c/re),a=c-o*re;if(o>=d&&o*re<=d*It&&a>=-oe&&a<=ze)return!0}return!1}function Hn(i,d,c,o){let a=i[d][0],h=i[c][0],_=-1;for(;_+1<o.length&&o[_+1]<=a+ft;)_++;let w=o.findIndex(E=>E>h+vt);if(_<0||w<0||!o.some(E=>E>a+vt&&E<h+ft))return!1;for(let E=_+1;E<=w;E++)if(!$e(o[E]-o[E-1]))return!1;let k=null,M=h;for(let E=c+1;E<i.length&&i[E][1]!==null&&i[E][3];E++)k===null&&(k=i[E][0]),M=i[E][0];return k!==null&&M-h>=Ft&&o.filter(E=>E>k+vt&&E<=M+ft).length>=Mt}function ue(i,d,c,o){let a=i.filter(E=>E[0]>=d&&E[0]<=c),h=We(o),_=0,w=null,k=null,M=()=>{w!==null&&a[k][0]-a[w][0]>_&&!Hn(a,w,k,h)&&(_=a[k][0]-a[w][0]),w=null};return a.forEach((E,C)=>{E[1]!==null&&(E[3]?M():(w===null&&(w=C),k=C))}),M(),_}function Wn(i,d,c,o){let a=E=>{let C=c.filter(r=>r[0]>=E&&r[1]!==null),N=0;for(;N<C.length&&Nt(C[N])>=mt;)N++;return N>0?C[N-1][0]+o:E};if(d.from===null)return a(i[0]);let h=c.filter(E=>E[0]<=i.first),_=h.some((E,C)=>C>=yt-1&&i.first-E[0]<=dt&&h.slice(C+1-yt,C+1).filter(N=>Nt(N)>=.5).length>=bt),w=c[h.length],k=w!==void 0&&Nt(w)>=mt,M=h.length;for(;_&&!k&&M>0&&h[M-1][1]!==null&&Nt(h[M-1])<mt;)M--;return M<h.length&&ue(h,d.from,h[M][0],[])<=It?a(Math.max(d.from,h[M][0])):a(Math.max(d.from,$e(i[0]-i.first)?i.first:i[0]))}function Kn(i,d,c,o,a,h){if(d.from===null)return c;let _=d.from,w=1;for(let k of o.filter(M=>M[0]>=d.from&&M[0]<=i.first))w=Nt(k)>=mt?w+1:0,w>=ke&&(k[0]-_<=vn||(w-1)*a>It)&&(_=k[0]+a);return i.first-_>h?c:Math.min(c,_)}function Yn(i,d,c,o,a,h,_){let w=[];for(let k of i){let M=h&&c!==null?he(k,c):null,E=M===null?null:a?Wn(k,M,c,o):k[0],C=M===null?null:Ze(M,o,a);if(M!==null&&Qe(M)&&C!==null&&C>E){let N=C-E>1200?Math.min(C,k[1]):C;if(N>E&&ue(c,E,C,[])<=It){let r=Kn(k,M,E,c,o,_?Ct:Ee),l=i.some(u=>u[1]>=r-Et&&u[1]<=E)||d.some(u=>u[1]>=r&&u[1]<=E)||ue(c.map(u=>[u[0],u[1],u[2],Nt(u)<St]),r,E,[])>It;w.push(Object.assign([k[0],k[1]],{first:k.first,from:E,to:N,offered:l?E:r}))}}else{if(M!==null&&Qe(M)&&C!==null)continue;d.some(N=>N[0]<=k[0]&&k[1]<=N[1])&&w.push(k)}}return w}function Ke(i,d,c,o,a=[]){if(!o)return i;let h=he(i,d),_=Ze(h,c,!1);if(_===null)return i;let w=()=>_>i[0]&&ue(d,i[0],_,a)<=It,k=Object.assign([i[0],_],{first:i.first,placed:!0});return Qe(h)?w()?k:null:Xn(i,h,d,_,a)&&w()?k:i}function Xn(i,d,c,o,a){if(d.gone<Tt)return!1;let h=c.filter(E=>E[0]>=i[0]&&E[0]<=o),_=h.findIndex(E=>E[1]!==null&&E[3]);if(_<1)return!1;let w=We(a),k=w.findIndex(E=>Math.abs(E-i.first)<=rt),M=w.findIndex(E=>E>h[_-1][0]+vt);if(k<0||M-k<Fe)return!1;for(let E=k+1;E<=M;E++)if(!$e(w[E]-w[E-1]))return!1;return!0}function Sn(i,d,c,o){let a=[],h=null,_=0,w=!1;for(let C=0;C<d.length;C++){let N=d[C];N[1]!==null&&N[3]?(h===null?(h=[N[0],N[0]],w=C>0&&d[C-1][1]!==null&&!d[C-1][3]):h[1]=N[0],_=0):h!==null&&++_>Ge&&(w&&a.push(h),h=null,_=0)}h!==null&&w&&a.push(h);let k=i.slice().sort((C,N)=>C-N),M=(C,N)=>N.some(r=>C.first<r[1]&&C[1]>r.first),E=[];for(let C of a){if(C[1]-C[0]<ae||C[1]-C[0]>1200)continue;let N=[];for(let l of k)l<=C[0]-c||l>C[1]+ht||(N.length===0||l-N[N.length-1]>rt)&&N.push(l);if(N.length<Jt||N.some((l,u)=>u>0&&l-N[u-1]>le))continue;let r=Object.assign([N[1],N[N.length-2]],{first:N[0]});!M(r,o)&&!M(r,E)&&E.push(r)}return E}function Ye(i,d,c,o,a){let h=a?Sn(d,c,o,i).map(_=>Ke(_,c,o,!0,d)).filter(_=>_!==null&&_.placed):[];return i.map(_=>Ke(_,c,o,a,d)).filter(_=>_!==null).concat(h)}function Xe(i,d){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(i)||i.indexOf("<![CDATA[")!==-1)return null;let c=[],o=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,a=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,h;for(;(h=o.exec(i))!==null;){if(h[1].slice(-1)==="/")continue;a.lastIndex=o.lastIndex;let _=a.exec(i);if(_===null)return null;let w=i.slice(o.lastIndex,_.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(w!==""){let k=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(h[1]);if(k===null)return null;c.push([d+Number(k[1])*3600+Number(k[2])*60+Number(k[3]),w])}o.lastIndex=a.lastIndex}return c}function pe(i,d){let c=d,o=[];for(let a of i)if(!(a.time+a.duration<=c)){if(!Array.isArray(a.cues)||!(a.duration>0)||!(a.time<=c+Rt)||a.cues.some(h=>!(h[0]>=a.time-Rt&&h[0]<=a.time+a.duration+Rt)))break;for(let h of a.cues)o.push(h);c=a.time+a.duration}return o.sort((a,h)=>a[0]-h[0]||a[1].length-h[1].length),{until:c,each:o}}function Je(i){for(let d=1;d<i.length;d++){let c=i[d-1],o=i[d];if(c[1].length>=ce&&o[1].length>c[1].length&&o[1].indexOf(c[1])===0&&o[0]-c[0]<=Te)return c[0]}return null}function wn(i,d,c,o){if(!c)return null;let a=he(Object.assign([i,i],{first:i}),d).to;if(a===null)return null;let h=a;if(o!==null){let _=pe(o===void 0?[]:o,i);if(!(_.until>=a+Te))return null;let w=Je(_.each.filter(k=>k[0]>=i));if(w!==null&&w<a&&(h=w),Jn(i,h-jt,d,_.each))return null}return h-jt>i?h-jt:null}function Jn(i,d,c,o){let a=Math.min(d,i+Pe);if(a-i<Ae)return!1;let h=new Set(o.filter(k=>k[0]>=i&&k[0]<a).map(k=>k[0]+" "+k[1])).size,_=c.filter(k=>k[1]!==null&&k[0]>i&&k[0]<=a),w=_.filter(k=>k[1]>=mt).length;return h*60>=$t*(a-i)&&_.length>0&&w*5>=_.length*2}function Qe(i){return i.seen>0&&i.gone>=Tt&&i.away<=Xt}function Ze(i,d,c){return i.to===null?null:i.to-(c?0:Yt*d)}function Qn(i){return i.channel&&i.strength>=bn}function tn(i,d){let c=[],o=[];for(let a of i.concat([[1/0,null,null,!1]])){if(a[1]!==null&&a[3]){o.push(a[0]);continue}o.length>=d&&c.push([o[0],o[o.length-1]]),o=[]}return c}return{runs:it,captionBreaks:Dn,gone:Vt,solid:xe,logoBreaks:un,combine:jn,track:_n,score:mn,alone:gn,seenIn:zn,opens:Gn,markedBreaks:Ue,merge:st,moofEnd:Ce,frameSizes:qn,separatorEnds:xn,segmentBlacks:Re,blackEnds:Ve,separatedBreaks:Zt,reachSeparated:W,offeredFrom:Q,askedEnd:te,placed:he,recordingSeparated:Yn,livePlaced:Ke,awaySeparated:Sn,liveSeparated:Ye,tail:wn,cues:Xe,captions:pe,typed:Je,away:tn,BLACKS:at,PLAYED:H,SEP_WIDE_GAP_S:ct,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Ri(v){let gt=j.LOGO_MAX_S+160,pt=gt+120,nt=3,_i=2e4,$n=1e6,gi=400,Nn=4096,Lt=Math.min.apply(null,Object.keys(j.BLACKS).map(Number)),On=6,Ln=2,it=480,Dn=20,Vt=8,xe=20,De=64,dn=5,Un=1,hn=8,un=60,pn=4,fn=3e4,Fn=4e3,Bn=60,jn=j.LOGO_MAX_S,_n=150,gn=1e4,zn=5*60*1e3,mn=10,Gn=2,Ue=2e4,st=240,at=135,H=0,Dt=null,Ht=!1,wt=null,lt=null,ie=[],kt=[],rt="none",Wt=null,yn=null,Et=!1,ct=!1,Kt=[],Tt=new Map,St=new Map,Pt=[],bn=0,Yt=new Map,Xt=[],Fe=0,Ut="none",mt=[],At=null,Be=[],X=null,Se="none",we=-1/0,se=0,je=new Map,It=null,dt=new Map,yt=new Map,bt=new Map,ke=0,vn=0,Ct=null,Ee=!1,Ft=null,Mt=!1,re=!1,Bt="none",oe=[],ze=0,ft=new Map,vt=new Map,ae=[],Ge=[],Jt=0,le="",ht=!1,jt=[],ce=[],Te=-1/0,Rt=[],Pe=0,Ae=new Map,$t=[],Qt=null,qe=0,Ie=[],Ce=0;function Me(r){let l=String(r).indexOf("?");return l<0?String(r):String(r).slice(0,l)}function qn(r,l){try{let u=r&&r.contentId,y=!!v.isLive(),f=u?Me(u):null;wt=u||null;let x=l&&l.live_thumbnails_url;lt=y&&typeof x=="string"&&x.indexOf("https://")===0?x.replace(/\/+$/,""):null;let b=l&&l.tail_thumbnails_url;ct=lt===null&&y&&typeof b=="string"&&b.indexOf("https://")===0,ct&&(lt=b.replace(/\/+$/,"")),Mt=y&&!!(l&&l.separated_breaks===!0),re=!!(l&&l.edge_joined===!0);let S=!y&&!!(l&&l.recording)&&f!==null;if(yn=S?xn(l.sheets):null,Et=(S||Mt)&&l.placed_breaks===!0,f!==null&&f===Dt&&y===Ht){S&&/^error/.test(rt)&&(Wt={url:wt,name:Dt,mine:H});return}H++,Dt=f,Ht=y,Ct=null,Ee=v.show(!1),ie=[],kt=[],rt=S?"waiting":"none",Xt=[],Fe=0,Ut="none",mt=[],At=null,Be=[],Kt=[],Tt=new Map,St=new Map,Pt=[],X=null,Se="none",we=-1/0,se=0,It=null,dt=new Map,yt=new Map,bt=new Map,Bt=Mt?"waiting":"none",oe=[],ze=0,ft=new Map,vt=new Map,ae=[],Ge=[],Jt=0,le="",ht=!1,jt=[],ce=[],Te=-1/0,Rt=[],Pe=0,Ae=new Map,$t=[],Qt=null,qe=0,Ie=[],Ce=0,Wt=S?{url:wt,name:Dt,mine:H}:null,bn=0}catch{rt="error"}}function xn(r){if(!r||typeof r!="object")return null;let{interval:l,first:u,last:y,across:f,urls:x}=r,b=S=>Number.isInteger(S)&&S>=0;return!(typeof l=="number"&&l>0&&l<=600)||!b(u)||!b(y)||u>y||!Number.isInteger(f)||f<1||f>100||!Array.isArray(x)||x.length===0||x.length>_n||!x.every(S=>typeof S=="string"&&S.indexOf("https://")===0)?null:{interval:l,first:u,last:y,across:f,urls:x.slice()}}function zt(r,l,u){let y=new Array(r.length),f=0,x=async()=>{for(;f<r.length;){let S=f++;y[S]=await u(r[S],S)}},b=[];for(let S=0;S<Math.min(l,r.length);S++)b.push(x());return Promise.all(b).then(()=>y)}async function de(r,l){let u=new AbortController,y=setTimeout(()=>u.abort(),Ue);try{let f=await fetch(r,{credentials:"omit",signal:u.signal});if(!f.ok)throw new Error("http "+f.status);if(l===void 0)return await f.text();let x=f.body.getReader(),b=new TextDecoder,S="",g=0;for(;;){let{done:P,value:A}=await x.read();if(P)return S+b.decode();if(g+=A.length,g>l)return u.abort(),null;S+=b.decode(A,{stream:!0})}}finally{clearTimeout(y)}}function Re(r,l,u){return new Promise(y=>{let f=new Image,x=setTimeout(()=>{f.onload=null,f.onerror=null,y(null)},Ue);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(x);try{Ft===null&&(Ft=document.createElement("canvas")),(Ft.width!==l||Ft.height!==u)&&(Ft.width=l,Ft.height=u);let b=Ft.getContext("2d",{willReadFrequently:!0});b.drawImage(f,0,0,l,u),y(b.getImageData(0,0,l,u).data)}catch{y(null)}},f.onerror=()=>{clearTimeout(x),y(null)},f.src=r})}function Ve(r,l,u){let y=new Uint8Array(st*at),f=0;for(let x=0;x<at;x++){let b=(x*l+u)*4;for(let S=0;S<st;S++)y[f++]=r[b]*77+r[b+1]*150+r[b+2]*29>>8,b+=4}return y}function Zt(r){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function W(r,l){let u=[];for(let y=r.firstElementChild;y;y=y.nextElementSibling)y.localName===l&&u.push(y);return u}function Q(r,l){let u=W(r,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),l).href:l}function te(r,l,u,y){let f=y||W(r,"Representation")[0];if(!f)return[];let x=W(r,"SegmentTemplate")[0]||W(f,"SegmentTemplate")[0],b=x&&x.getAttribute("media");if(!b)return[];let S=Number(x.getAttribute("timescale")||1),g=Number(x.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(b))return[];let P=(F,B,G)=>F.replace(new RegExp("\\$"+B+"(?:%0(\\d{1,2})d)?\\$","g"),(K,J)=>J?String(G).padStart(Number(J),"0"):String(G)),A=(F,B)=>new URL(P(P(b.split("$RepresentationID$").join(f.getAttribute("id")),"Time",F),"Number",B),l).href,L=[],D=W(x,"SegmentTimeline")[0];if(D){let F=0,B=Number(x.getAttribute("startNumber")||1),G=W(D,"S");for(let K=0;K<G.length;K++){let J=G[K];J.getAttribute("t")!==null&&(F=Number(J.getAttribute("t")));let ut=Number(J.getAttribute("d")),fe=Number(J.getAttribute("r")||0);if(!(ut>0))return[];if(fe<0){let en=K+1<G.length?G[K+1].getAttribute("t"):null,Oi=en!==null?Number(en):u*S+g;fe=Math.ceil((Oi-F)/ut)-1}if(!(fe>=0))return[];for(let en=0;en<=fe;en++)if(L.push({time:(F-g)/S,duration:ut/S,url:A(F,B)}),F+=ut,B++,L.length>gn)return[]}return L}let I=Number(x.getAttribute("duration"))/S,O=Number(x.getAttribute("startNumber")||1);if(!(I>0))return[];let U=0;x.getAttribute("eptDelta")!==null?U=Number(x.getAttribute("eptDelta"))/S:U=(O-1)*I-g/S,U<0&&-U<I||(U=0);let z=x.getAttribute("endNumber")!==null?Number(x.getAttribute("endNumber")):O+Math.ceil((u-U)/I)-1;if(!(z>=O)||z-O+1>gn)return[];for(let F=O;F<=z;F++)L.push({time:(F-O)*I+U,duration:I,url:A("",F)});return L}function He(r){for(let l of W(r,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let u=W(l,"Representation")[0],y=W(l,"SegmentTemplate")[0]||u&&W(u,"SegmentTemplate")[0];if(!y)continue;let f=Number(y.getAttribute("presentationTimeOffset")||0)/Number(y.getAttribute("timescale")||1);return f>0&&isFinite(f)?f:0}return 0}async function Nt(r,l){if(r.length===0)return null;let u=/<p\b[^<>]*>/g,y=0,f=await zt(r,4,async x=>{if(l!==H||y*20>r.length)return!0;try{let b=await de(x.url,$n).catch(()=>de(x.url,$n));if(b===null)throw new Error("too long");for(u.lastIndex=0;u.exec(b)!==null;){let S=b.indexOf("</p>",u.lastIndex);if(S<0)break;if(b.slice(u.lastIndex,S).replace(/<[^<>]*>/g,"").trim()!=="")return!0;u.lastIndex=S+4}return!1}catch{return y++,!0}});if(l!==H)throw new Error("superseded");if(y*20>f.length)throw new Error("captions unread");return j.captionBreaks(f,r[0].time,r[0].duration)}async function he(r,l,u,y,f,x,b){if(r.length===0||r.length>_n||u!==1||!(l>0))return null;let S=l,g=r[0].duration/S,P=j.track(r.length*S,st,at),A=async B=>(await zt(B,1,async K=>{if(f!==H)return!1;let J=await Re(r[K].url,l*st,at);if(J===null&&f===H&&(J=await Re(r[K].url,l*st,at)),J===null)return!1;for(let ut=0;ut<S;ut++)x(K*S+ut)&&P.add(K*S+ut,Ve(J,l*st,ut*st));return!0})).every(K=>K),L=r.map((B,G)=>G).filter(B=>Array.from({length:S},(G,K)=>B*S+K).some(x));if(!await A(b?L:L.filter(B=>B%2===0)))throw new Error("thumbnails unread");let D=P.gone();if(D===null)return null;let I=B=>{if(B<0||B>=r.length)return!1;for(let G=B*S;G<(B+1)*S;G++)if(D[G])return!0;return!1};if(!b&&!await A(L.filter(B=>B%2===1&&(I(B-1)||I(B+1)))))throw new Error("thumbnails unread");let O=P.pictures();if(O===null)return null;let U=[];O.each.forEach((B,G)=>{let K=r[0].time+G*g;K>=0&&K<=y&&U.push(B===null?[K,null,null,!1]:[K,B[0],B[1],B[2]])});let z=Math.max(0,g-4);return{breaks:(P.breaks(r[0].time,g)||[]).map(B=>[B[0],B[1]-z]).filter(B=>B[1]>B[0]),pictures:U,step:g,strong:O.strong,channel:O.channel}}async function Vn(r,l,u){if(Yt.has(l)){let y=Yt.get(l);ie=y.breaks,kt=y.blacks===null?[]:$e(y),rt="known",y.blacks===null&&await We(y,u);return}rt="searching";try{let y=new DOMParser().parseFromString(await de(r),"application/xml").documentElement,f=y?W(y,"Period"):[],x=y?Zt(y.getAttribute("mediaPresentationDuration")):NaN;if(y&&(y.getAttribute("type")==="dynamic"||!(x>0)))throw new Error("not whole yet");if(!y||f.length!==1){u===H&&(rt="not a recording");return}let b=Q(f[0],Q(y,r)),S=null,g=null,P=!1;for(let O of W(f[0],"AdaptationSet")){let U=W(O,"Representation")[0],z=O.getAttribute("mimeType")||U&&U.getAttribute("mimeType")||"",F=O.getAttribute("contentType")||z.split("/")[0];if(F==="text"&&S===null)S=await Nt(te(O,b,x),u);else if(F==="image"&&!P){P=!0;let B=W(O,"EssentialProperty").concat(U?W(U,"EssentialProperty"):[]).filter(K=>/thumbnail_tile$/.test(K.getAttribute("schemeIdUri")||""))[0],G=/^(\d+)x(\d+)$/.exec(B&&B.getAttribute("value")||"");G&&(g=await he(te(O,b,x),Number(G[1]),Number(G[2]),x,u,()=>!0,Et))}if(u!==H)return}let A=P?null:yn;if(A!==null){let O=He(f[0]),U=A.urls.map((z,F)=>({time:F*A.across*A.interval-O,duration:A.across*A.interval,url:z}));if(g=await he(U,A.across,1,x,u,z=>z>=A.first&&z<=A.last,!0),u!==H)return}let L=g===null?null:g.breaks,D=j.combine(S,L).filter(O=>O[0]>0&&O[1]<x),I={breaks:D,blacks:null,pictures:g&&g.pictures,step:g&&g.step,strong:!!g&&g.strong,channel:!!g&&g.channel,period:f[0],base:b,total:x};if(Yt.set(l,I),Yt.size>20&&Yt.delete(Yt.keys().next().value),u!==H)return;ie=D,rt="found "+D.length+" (captions "+(S===null?"none":S.length)+", logo "+(L===null?"none":L.length)+(A!==null?" from sheets":"")+")",await We(I,u)}catch(y){u===H&&(rt="error: "+String(y&&y.message).slice(0,40),setTimeout(()=>{u===H&&/^error/.test(rt)&&(Wt={url:r,name:l,mine:u})},zn*2**Math.min(bn++,12)))}}async function We(r,l){let u=r.breaks.concat(Et&&r.pictures!==null?j.away(r.pictures,Gn):[]);if(u.length===0){r.blacks=[];return}let y=await Hn(r.period,r.base,r.total,u,l);y!==null&&(r.blacks=y,l===H&&(kt=$e(r),Bt+=", breaks "+kt.length+" (placed "+kt.filter(f=>f.to!==void 0).length+")"))}function $e(r){return j.recordingSeparated(r.blacks,r.breaks,r.pictures,r.step,r.strong,Et,r.channel)}async function Hn(r,l,u,y,f){let x=[];Xe(r).forEach((I,O)=>{for(let U of te(I.set,Q(I.rep,Q(I.set,l)),u,I.rep))x.push({time:U.time,duration:U.duration,url:U.url,height:O})});let b=new Map,S=j.SEP_WIDE_GAP_S,g=y.map(I=>[Math.max(0,I[0]-S),Math.min(u,I[1]+S)]),P=()=>j.blackEnds(Array.from(b.values()).filter(I=>typeof I!="string"),re);for(;;){let I=[];x.forEach((U,z)=>{!b.has(z)&&(!ht||U.height===Lt)&&g.some(F=>U.time+U.duration>F[0]&&U.time<F[1])&&I.push(z)});for(let U=0;U<nt&&I.length>0;U++){let z=await zt(I,ht?Ln:On,B=>f===H?Je(x[B]):"stopped");if(f!==H)return null;let F=await wn(I.map(B=>x[B]),z);if(f!==H)return null;if(F){ht=!0,I=I.filter(B=>x[B].height===Lt),U=-1;continue}I.forEach((B,G)=>b.set(B,z[G])),I=I.filter((B,G)=>typeof z[G]=="string")}let O=ue(g,P(),0,u);if(O.every((U,z)=>U[0]===g[z][0]&&U[1]===g[z][1]))break;g=O}let A=Array.from(b.entries()).filter(([I])=>!ht||x[I].height===Lt);if(A.length===0)return null;let L=A.filter(([,I])=>typeof I=="string").length,D=P();return Bt="segments "+A.length+(ht?" whole "+Lt+"p":"")+", blacks "+D.length+(L>0?", failed "+L:""),L*mn>A.length?null:j.separatedBreaks(D)}function ue(r,l,u,y){let f=j.SEP_WIDE_GAP_S,x=b=>l.some(S=>S>b-f&&S<b+f);return r.map(b=>[b[0]>u&&x(b[0])?Math.max(u,b[0]-f):b[0],b[1]<y&&x(b[1])?Math.min(y,b[1]+f):b[1]])}function Wn(r,l,u,y,f){let x=j.SEP_WIDE_GAP_S,b=r.slice();y?b.push([u-it,u+x]):l===null&&!f&&b.push([u-it,u+it]);for(let g of l||[])b.some(P=>g>=P[0]&&g<=P[1])||b.push([g-x,g+x]);b.sort((g,P)=>g[0]-P[0]);let S=[];for(let g of b){let P=S[S.length-1];P&&g[0]<=P[1]?P[1]=Math.max(P[1],g[1]):S.push([g[0],g[1]])}return S.filter(g=>g[1]>=u-2*it)}async function Kn(r){try{let l=new DOMParser().parseFromString(await de(wt),"application/xml").documentElement;if(!l||r!==H)return;let u=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){Ut="no start time";return}let y=W(l,"Period"),f=y.map(S=>Zt(S.getAttribute("start"))),x=null,b=y.map((S,g)=>{let P=isFinite(f[g])?u+f[g]:x!==null?x:u,A=Zt(S.getAttribute("duration")),L=isFinite(A)?P+A:g+1<f.length&&isFinite(f[g+1])?u+f[g+1]:null,D=W(S,"EventStream").filter(O=>(O.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),I=[];for(let O of D){let U=Number(O.getAttribute("timescale")||1),z=Number(O.getAttribute("presentationTimeOffset")||0);for(let F of W(O,"Event")){let B=j.opens(new XMLSerializer().serializeToString(F));if(B===null)continue;let G=Number(F.getAttribute("duration")||0)/U;I.push({at:P+(Number(F.getAttribute("presentationTime")||0)-z)/U,duration:G>0?G:null,opens:B})}}return x=L,{start:P,end:L,marks:I,signalled:D.length>0}});Xt=j.markedBreaks(b),Ut="periods "+y.length+", breaks "+Xt.length,ct&&(Kt=Yn(l,u)),Mt&&(oe=Xn(l,u),Ae=Sn(l,u,oe),ze=Date.now()/1e3,Rt=Rt.filter(S=>{let g=Ae.get(S.name);return g&&Ze(g,S.sizes),!g}))}catch(l){r===H&&(Ut="error: "+String(l&&l.message).slice(0,40))}}function Yn(r,l){let u=[],y=Date.now()/1e3,f=Q(r,wt);for(let x of W(r,"Period")){let b=l+(Zt(x.getAttribute("start"))||0),S=W(x,"AdaptationSet").filter(I=>I.getAttribute("contentType")==="text"),g=S.filter(I=>W(I,"Role").some(O=>O.getAttribute("value")==="caption"))[0]||S[S.length-1],P=g&&W(g,"Representation")[0],A=P&&(W(g,"SegmentTemplate")[0]||W(P,"SegmentTemplate")[0]);if(!A||!W(A,"SegmentTimeline")[0])continue;let L=b-Number(A.getAttribute("presentationTimeOffset")||0)/Number(A.getAttribute("timescale")||1),D=Q(P,Q(g,Q(x,f)));for(let I of te(g,D,y-b,P)){let O=b+I.time;u.push({time:O,duration:I.duration,url:I.url,origin:L,key:Math.round(O*100)})}}return u}async function Ke(r,l,u){let y=Kt.filter(b=>b.time<l&&b.time+b.duration>r).slice(0,gi),f=y.filter(b=>!Tt.has(b.key)&&(St.get(b.key)||0)<nt);if(await zt(f,4,async b=>{if(u===H)try{let S=await de(b.url,_i);if(u!==H)return;let g=S===null?null:j.cues(S,b.origin);if(g===null)throw new Error("not a caption segment");Tt.set(b.key,g),St.delete(b.key)}catch{u===H&&St.set(b.key,(St.get(b.key)||0)+1)}}),u!==H)return[];let x=(r-pt)*100;for(let b of Array.from(Tt.keys()))b<x&&Tt.delete(b);for(let b of Array.from(St.keys()))b<x&&St.delete(b);return y.map(b=>({time:b.time,duration:b.duration,cues:Tt.has(b.key)?Tt.get(b.key):null}))}function Xn(r,l){let u=[],y=Date.now()/1e3,f=Q(r,wt);for(let x of W(r,"Period")){let b=l+(Zt(x.getAttribute("start"))||0);Xe(x).forEach((S,g)=>{let P=W(S.set,"SegmentTemplate")[0]||W(S.rep,"SegmentTemplate")[0];if(!P||!W(P,"SegmentTimeline")[0])return;let A=Q(S.rep,Q(S.set,Q(x,f)));for(let L of te(S.set,A,y-b,S.rep)){let D=b+L.time;u.push({time:D,duration:L.duration,url:L.url,height:g,key:g+" "+D})}})}return u}function Sn(r,l,u){let y=new Map(u.map(b=>[Ye(b.url),b])),f=Date.now()/1e3,x=Q(r,wt);for(let b of W(r,"Period")){let S=l+(Zt(b.getAttribute("start"))||0),g=new Set(Array.from(Xe(b).values()).map(P=>P.rep));for(let P of W(b,"AdaptationSet"))if(!(P.getAttribute("contentType")!=="video"&&!/^video\//.test(P.getAttribute("mimeType")||"")))for(let A of W(P,"Representation")){let L=Number(A.getAttribute("height")||P.getAttribute("height"));if(!j.PLAYED[L]||g.has(A))continue;let D=W(P,"SegmentTemplate")[0]||W(A,"SegmentTemplate")[0];if(!D||!W(D,"SegmentTimeline")[0])continue;let I=Q(A,Q(P,Q(b,x)));for(let O of te(P,I,f-S,A))y.set(Ye(O.url),{time:S+O.time,duration:O.duration,height:L})}}return y}function Ye(r){let l=Me(r);return l.slice(l.lastIndexOf("/")+1)}function Xe(r){let l=new Map;for(let u of W(r,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let y of W(u,"Representation")){let f=Number(y.getAttribute("bandwidth")),x=Number(y.getAttribute("height")||u.getAttribute("height"));if(!(f>0)||!j.BLACKS[x])continue;let b=l.get(x);(!b||f<Number(b.rep.getAttribute("bandwidth")))&&l.set(x,{set:u,rep:y})}return l}async function pe(r,l){let u=new AbortController,y=setTimeout(()=>u.abort(),Ue);try{let f={credentials:"omit",signal:u.signal};l!==null&&(f.headers={Range:"bytes=0-"+(l-1)});let x=await fetch(r,f);if(!x.ok)return"http "+x.status;let b=new Uint8Array(await x.arrayBuffer());return l!==null&&b.length>l?b.subarray(0,l):b}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(y)}}async function Je(r){let l=await pe(r.url,ht?null:Nn);if(typeof l=="string")return l;let u=j.moofEnd(l);if(u===null)return"no header";if(u>l.length&&(l=await pe(r.url,u)),typeof l=="string")return l;let y=j.frameSizes(l);return y===null||y.length===0?"no frames":j.segmentBlacks(r,y)}async function wn(r,l){if(ht||r.length===0||!l.every(x=>x==="TypeError"))return!1;let u=r.filter(x=>x.height===Lt).pop(),y=u?await pe(u.url,null):"none",f=typeof y=="string"?y:await pe(u.url,Nn);return typeof y!="string"&&f==="TypeError"}function Jn(r){if(r===void 0)return!1;let l=r.times-nt;return l<0||l<pn&&Date.now()/1e3-r.at>=un*2**l}function Qe(r,l){try{if(!Mt||!l)return;let u=j.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(u===null||u.length===0)return;let y=Ye(r),f=Ae.get(y);f?Ze(f,u):(Rt.push({name:y,sizes:u}),Rt.length>De&&Rt.shift())}catch{}}function Ze(r,l){for(let f of j.separatorEnds(l,r.time,r.duration/l.length,j.PLAYED[r.height]))jt.push(f);let u=[];for(let f of ce.concat([[r.time,r.time+r.duration]]).sort((x,b)=>x[0]-b[0])){let x=u[u.length-1];x&&f[0]<=x[1]+.1?x[1]=Math.max(x[1],f[1]):u.push([f[0],f[1]])}Te=r.time,Pe++;let y=Te-2*it;jt=jt.filter(f=>f>=y),ce=u.filter(f=>f[1]>=y).map(f=>[Math.max(f[0],y),f[1]])}async function Qn(r,l,u,y,f){let x=r-it,S=oe.reduce((F,B)=>Math.max(F,B.time+B.duration),-1/0)+(Date.now()/1e3-ze)-hn,g=Math.min(l-Un,S,r+it),P=u,A=Qt===null||r<Qt-dn||r>Qt+(P-qe)+dn,L=ce.some(F=>F[0]<=r&&F[1]>=r+Dn),D=y.some(F=>F[0]<=r-Vt&&F[1]>=r-Vt),I=A&&(Qt===null||!(L&&D));Qt=r,qe=P,I&&(Ce=P),$t=Wn($t,L?jt:null,r,I,P-Ce<xe);let O=()=>j.blackEnds(Array.from(ft.values()),re),U=new Set;for(;;){let F=oe.filter(G=>(!ht||G.height===Lt)&&G.time+G.duration>x&&G.time<g&&!U.has(G.key)&&$t.some(K=>G.time+G.duration>K[0]&&G.time<K[1])&&(!ft.has(G.key)||Jn(vt.get(G.key))));if(F.forEach(G=>U.add(G.key)),F.length>0){let G=await zt(F,ht?Ln:On,Je);if(f!==H)return;let K=await wn(F,G);if(f!==H)return;if(K){ht=!0,Jt+=F.length,le="TypeError",Bt="segments "+ft.size+", whole "+Lt+"p next, failed "+Jt+" ("+le+")";return}F.forEach((J,ut)=>{let fe=typeof G[ut]=="string";fe?(vt.set(J.key,{times:(vt.has(J.key)?vt.get(J.key).times:0)+1,at:Date.now()/1e3}),Jt++,le=G[ut]):vt.delete(J.key),ft.set(J.key,fe?j.segmentBlacks(J,null):G[ut])})}let B=ue($t,O(),x,g);if(B.every((G,K)=>G[0]===$t[K][0]&&G[1]===$t[K][1]))break;$t=B}for(let F of Array.from(ft.keys()))ft.get(F).time>=r-2*it||(ft.delete(F),vt.delete(F));let z=O();ae=j.separatedBreaks(z),Ge=z,Bt="segments "+ft.size+(ht?" whole "+Lt+"p":"")+", blacks "+z.length+", breaks "+ae.length+(Jt>0?", failed "+Jt+" ("+le+")":"")+(Pe>0?", played "+Pe:"")}async function tn(r,l,u){let y=[];for(let S=r;S<=l;S+=4)(!dt.has(S)||bt.has(S)&&bt.get(S)<nt)&&y.push(S);if(y.length===0)return;let f=X,x=lt,b=await zt(y,4,async S=>{if(u!==H)return null;let g=await Re(x+"/"+S,st,at);if(g===null)return null;let P=Ve(g,st,0);return[j.score(f,P),f.lower?j.score(f.lower,P):null]});u!==H||f!==X||y.forEach((S,g)=>{b[g]===null?bt.set(S,(bt.get(S)||0)+1):bt.delete(S),dt.set(S,b[g]===null?f.usual:b[g][0]),f.lower&&yt.set(S,b[g]===null?f.lower.usual:b[g][1])})}async function i(r,l){let u=lt;return(await zt(r,4,async y=>{if(l!==H)return null;let f=await Re(u+"/"+y,st,at);return f===null?null:Ve(f,st,0)})).filter(y=>y!==null)}function d(r){if(r.length===0)return null;let l=j.track(r.length,st,at);return r.forEach((u,y)=>l.add(y,u)),l.logo()}async function c(r,l,u){let y=[];for(let S=r-1200;S<=Math.min(l,r+1200);S+=28)y.push(S);let f=await i(y,u);if(u!==H)return;if(f.length===0){o(r);return}let x=d(f);x!==null&&x.channel&&je.set(lt,j.alone(x));let b=null;if(x===null){let S=je.get(lt);if(S&&j.seenIn(S,f,.4))b=S;else if(It!==lt){let g=await a(r,u);if(u!==H)return;g!==null&&(je.set(lt,g),j.seenIn(g,f,.4)&&(b=g))}}we=r,X=b||x,dt=new Map,yt=new Map,bt=new Map,Se=X===null?"none in "+f.length+" pictures":"strength "+Math.round(X.strength)+(X.lower?", lower one "+Math.round(X.lower.strength):"")+(b!==null?", kept":""),X===null?o(r):se=0}function o(r){we=r-900+Math.min(900,120*2**se),120*2**se<900&&se++}async function a(r,l){let u=null;for(let y=0;y<3;y++){let f=r-1200-y*2*1200,x=[];for(let g=f-2*1200;g<f;g+=28)x.push(g);let b=await i(x,l);if(l!==H)return null;if(b.length===0){if(y===0)return null;break}let S=d(b);if(S!==null&&S.channel){u=j.alone(S);break}}return It=lt,u}function h(r){let l=r;for(;dt.has(l-4);)l-=4;let u=[],y=[];for(let x=l;dt.has(x);x+=4)u.push(dt.get(x)),X.lower&&y.push(yt.has(x)?yt.get(x):X.lower.usual);let f=u.map(()=>!0);return{first:l,gone:j.gone(u,X.usual,f),lowerGone:X.lower?j.gone(y,X.lower.usual,f):null}}async function _(r,l,u,y=!0){let f=Math.floor(r/4)*4,x=Math.floor((l-12)/4)*4;if(f>x)return;let b=Math.abs(f-we),S=mt.some(P=>P[0]<=f&&f<=P[1])&&b<=900+j.LOGO_MAX_S;if(b>900&&!S&&await c(f,x,u),X===null||u!==H)return;await tn(f-64,Math.min(x,f+88),u);for(let P=0;P<4;P++){if(u!==H||!dt.has(f))return;let A=h(f),L=A.gone.length,D=A.first+L*4,I=j.runs(j.solid(A.gone),j.BRIDGE).concat(A.lowerGone?j.runs(j.solid(A.lowerGone),j.BRIDGE):[]),O=I.some(F=>F[1]+j.AROUND>=L&&(L-F[0])*4<=gt),U=(f-A.first)/4,z=I.some(F=>F[0]<j.AROUND&&F[1]>=U&&(F[1]+1)*4<=gt);if(O&&D<=x)await tn(D,Math.min(x,D+120),u);else if(y&&z&&A.first>f-gt)await tn(A.first-120,A.first-4,u);else break}if(u!==H||X===null||!dt.has(f))return;let g=h(f);if(mt=ct?[]:j.logoBreaks(g.gone,g.first,4,g.lowerGone),Et||ct){let P=g.gone.map((A,L)=>{let D=g.first+L*4;if(bt.has(D))return[D,null,null,!1];let I=X.lower&&yt.has(D)?yt.get(D)/X.lower.usual:null;return[D,dt.get(D)/X.usual,I,A]});if(ct){let A=X.channel&&P.length>0?await Ke(P[0][0],P[P.length-1][0],u):[];if(u!==H)return;Pt=A}At={channel:X.channel,each:P}}for(let P of Array.from(dt.keys()))P<f-pt&&dt.delete(P);for(let P of Array.from(yt.keys()))P<f-pt&&yt.delete(P);for(let P of Array.from(bt.keys()))P<f-pt&&bt.delete(P)}function w(r){let l=Xt.filter(u=>u[0]<=r+Bn).pop();return l&&r<l[1]+jn?l[1]:null}function k(){let r=v.liveRange(),l=v.currentTime();if(!r||typeof l!="number"||!isFinite(l)||!isFinite(r.end))return null;let u=v.absoluteTime(l),y=v.absoluteTime(r.end),f=Date.now()/1e3;return typeof u!="number"||typeof y!="number"||!(u>f-86400&&u<f+600)||!(y>=u)?null:{at:u,end:y,wall:f}}async function M(r){if(ke!==r){ke=r;try{let l=k(),u=Ie;if(Ie=ce,l===null)return;let y=l.end-l.at>60;if((y||Mt)&&Date.now()-Fe>=fn&&wt&&(Fe=Date.now(),await Kn(r)),!y)return;if(Mt&&r===H&&await Qn(l.at,l.end,l.wall,u,r),lt!==null&&r===H){let f=ct?w(l.at):l.at;f!==null&&await _(f,l.end,r,!ct)}}catch(l){Se="error: "+String(l&&l.message).slice(0,40)}finally{ke===r&&(ke=0)}}}function E(){let r=null;try{let l=v.state();if(Dt!==null&&(l==="playing"||l==="paused")){let u=v.currentTime();if(Wt!==null&&l==="playing"){let f=Wt;Wt=null,f.mine===H&&Vn(f.url,f.name,f.mine)}let y=f=>[f[0],f[1]-32];if(Ht){if(!v.joining()){let f=k();if(f!==null){let x=I=>f.at>=I[0]&&f.at<I[1]-1&&I[1]<=f.end-2,b=Et&&At!==null?j.liveSeparated(ae,Ge,At.each,4,At.channel):ae;Be=b.filter(I=>I.placed).map(I=>[Math.round(I[0]),Math.round(I[1])]);let S=b.filter(I=>I.placed),g=mt.map(I=>[j.offeredFrom(I,b),j.reachSeparated(y(I),S)[1]]),P=b.filter(x)[0],A=g.filter(I=>I[1]<=f.end-2),L=I=>{let O=ct&&At!==null?j.tail(I[1],At.each,At.channel,Pt):null;return O===null?I:j.reachSeparated([I[0],O],Xt)},D=Xt.map(L).filter(x)[0]||P&&[P[0],P.placed?P[1]:j.askedEnd(P,A)]||g.filter(x)[0];if(D){let I=v.mediaTime(D[1]);typeof I=="number"&&isFinite(I)&&I>u&&(r=I)}}Date.now()-vn>=Fn&&(vn=Date.now(),M(H))}}else{let f=A=>u>=A[0]&&u<A[1]-1,x=kt.map(A=>A.to===void 0?A:Object.assign([A.offered,A.to],{first:A.first,placed:!0})),b=A=>[A[0],x.filter(L=>L.placed&&L[0]<A[1]&&L[1]>A[0]).reduce((L,D)=>Math.min(L,D[1]),A[1])],S=x.filter(f)[0],g=ie.map(A=>b([j.offeredFrom(A,x),j.reachSeparated(y(A),x.filter(L=>L.placed))[1]])),P=S?[S[0],S.placed?S[1]:j.askedEnd(S,g)]:g.filter(f)[0];P&&(r=P[1])}}}catch{r=null}Ct=r,Ee=v.show(Ct!==null)}function C(){if(Ct===null||!Ee)return!1;let r=Ct;return Ct=null,Ee=v.show(!1),v.seek(r),!0}function N(){let r={live:Ht,offered:Ct!==null,skip_to:Ct};if(Ht){r.marked=Ut,r.logo=lt===null?"no pictures":Se,r.found=mt.length,Mt&&(r.separators=Bt),Et&&(r.placed=Be),ct&&(r.captions="segments "+Kt.length+", read "+Pt.filter(l=>l.cues!==null).length+" of "+Pt.length);try{let l=k();r.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=rt,r.breaks=ie.map(l=>[Math.round(l[0]),Math.round(l[1])]),r.separators=Bt,r.separated=kt.map(l=>[Math.round(l[0]),Math.round(l[1])]),r.placed=kt.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return r}return{load:qn,tick:E,skip:C,report:N,played:Qe}}var Ni="0.1.22";function Wi(){let v=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(v),e=/wv|WebView/i.test(v)||window.navigator.standalone===!0;return t||e}var Ki={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function $i(v){if(!v)return"Inconnu";let t=v.toLowerCase();return Ki[t]||v.toUpperCase()}function Rn(v){let t=v.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,s=e.length%4;s&&(n+="=".repeat(4-s));let p=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(p)}catch{return null}}var fi=class extends ve{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ci`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Wi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ni}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let s=n.children.filter(p=>p.media_content_id.startsWith("cast:")).map(p=>({mediaContentId:p.media_content_id,title:p.title}));this._castTargets=s,this._isMobile&&s.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=s[0].mediaContentId),console.log(`[Molotov Panel] Found ${s.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(s=>{let p=Rn(s.media_content_id);return{mediaContentId:s.media_content_id,title:s.title,thumbnail:s.thumbnail,description:p?.desc||null,isFolder:!!p?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let p of e.children){if(!p.media_content_id.startsWith("tonight_program:"))continue;let m=p.media_content_id.split(":");if(m.length<6)continue;let T=m[1],$=decodeURIComponent(m[2]),q=decodeURIComponent(m[3]),Y=parseInt(m[4])*1e3,V=parseInt(m[5])*1e3,tt=m.length>6?decodeURIComponent(m.slice(6).join(":")):"",Z=p.title;Z.startsWith("\u{1F534} ")&&(Z=Z.substring(3));let et=Z.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);et&&(Z=et[1]);let ot={mediaContentId:p.media_content_id,title:Z,thumbnail:p.thumbnail,start:Y,end:V,description:tt};n.has(T)||n.set(T,{id:T,name:$,thumbnail:q,programs:[]}),n.get(T).programs.push(ot)}let s=Array.from(n.values());for(let p of s)p.programs.sort((m,T)=>m.start-T.start);this._tonightChannels=s,console.log(`[Molotov Panel] Loaded tonight EPG for ${s.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let s=this._recordingEpisodes[n]||[];if(s.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(s.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(s[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let s=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:s,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(s&&s.children){let p=this._parseEpisodeChildren(s.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:p},console.log(`[Molotov Panel] Found ${p.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch recording episodes:",s),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play recording episode failed:",s),this._onEpisodeFailed(s)}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],s=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return s?`cast:${n}:${s}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=Rn(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,s]=e.split("|"),p=null;if(s)try{let Z=s,et=s.length%4;et&&(Z+="=".repeat(4-et)),p=decodeURIComponent(escape(atob(Z.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let m=n.split(":"),T,$,q;m[0]==="program"?(T=m[1],$=m[2]?parseInt(m[2])*1e3:null,q=m[3]?parseInt(m[3])*1e3:null):m[0]==="live"&&(T=m[1]);let Y=t.title.split(" - "),V=Y[0],tt=Y.slice(1).join(" - ")||"Direct";return{id:T,name:V,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:tt,description:p,start:$,end:q},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(s&&s.children){let p=s.children.filter(m=>m.media_content_id.startsWith("replay:")).map(m=>this._parseReplayItem(m,t));this._channelPrograms={...this._channelPrograms,[n]:p}}}catch(s){console.error("[Molotov Panel] Failed to fetch channel replays:",s),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=Rn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(s&&s.children){let p=s.children.filter(T=>T.media_content_id.startsWith("search_result:")).map(T=>this._parseSearchResult(T)),m=await this._filterResultsWithEpisodes(p,e,n);if(n!==this._searchToken)return;this._searchResults=m,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(s){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",s),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let s=t.map(async m=>{try{let T=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:m.mediaContentId,media_content_type:"search_result"});if(T&&T.children){let $=this._parseEpisodeChildren(T.children);if($.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[m.mediaContentId]:$}),m}return null}catch(T){return console.error(`[Molotov Panel] Failed to check episodes for "${m.title}":`,T),null}});return(await Promise.all(s)).filter(m=>m!==null)}_parseSearchResult(t){let e=Rn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(s&&s.children){let p=this._parseEpisodeChildren(s.children);this._resultEpisodes={...this._resultEpisodes,[n]:p},console.log(`[Molotov Panel] Found ${p.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch episodes:",s),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,s){for(let p of Object.values(n)){let m=p.findIndex(T=>T.mediaContentId===t.mediaContentId);if(m!==-1){this._episodePlaylist=p,this._episodeIndex=m,this._episodeParentTitle=e,this._episodeIsRecording=s;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play episode failed:",s),this._onEpisodeFailed(s)}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],s=(e.attributes.local_streams||{})[this._sessionId];if(s&&s.url&&this._localPlaybackInitiated){let p=s.url,m=s.drm,T=s.selected_track;if(!this._playing||this._currentStreamUrl!==p){this._currentStreamUrl=p,this._streamData={url:p,drm:m,selectedTrack:T,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:s.live_thumbnails_url,tail_thumbnails_url:s.tail_thumbnails_url,recording:s.recording,separated_breaks:s.separated_breaks,edge_joined:s.edge_joined,placed_breaks:s.placed_breaks,sheets:s.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let $=this._selectedChannel;$?.currentProgram?.start&&$?.currentProgram?.end?(this._isLive=!0,this._programStart=$.currentProgram.start,this._programEnd=$.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let p=e.attributes.active_casts,m=e.attributes.cast_target;this._activeCasts=p,this._focusedCastHost=m||null;let T=m?p[m]?.skip_to:null;this._castSkipTo=typeof T=="number"?T:null,(!this._castPlaying||this._castTarget!==m)&&(this._castMinimized=this._isMobile||!this._castPlaying&&this._castMinimized,this._castPlaying=!0,this._castLoading=!1,this._castTarget=m,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",m,"total casts:",Object.keys(p).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else if(this._castPlaying){this._castPlaying=!1;let p=this._episodePlaylist[this._episodeIndex];(!(p&&e.attributes.cast_finished===p.mediaContentId)||!this._onPlaybackEnded())&&this._resetCast()}}_resetCast(){this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()}_onEpisodeFailed(t){this._playerError=t.message||"Erreur de lecture",this._castLoading=!1,this._castPlaying||this._resetCast()}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Ri(this._adSkipEnv(t,e));let s=this._streamData.selectedTrack,p="fr";s?.track_audio&&(p=s.track_audio),e.setInitialMediaSettingsFor("audio",{lang:p}),s?.track_text&&e.setInitialMediaSettingsFor("text",{lang:s.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,m=>{let T=m.error?.message||m.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",T),this._playerError=T,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,s),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,m=>{this._player===e&&this._adSkip&&m.request&&m.request.mediaType==="video"&&m.response&&this._adSkip.played(m.request.url,m.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let s=e.timeAsUTC();return typeof s=="number"&&isFinite(s)?s:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:s=>{let p=n();return p===null?null:p+(s-t.currentTime)},mediaTime:s=>{let p=n();return p===null?null:t.currentTime+(s-p)},show:s=>(this._adOffer!==s&&(this._adOffer=s,this.requestUpdate()),s),seek:s=>{t.currentTime=s}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((p,m)=>({index:m,lang:p.lang,label:$i(p.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(p=>p.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((p,m)=>({index:m,lang:p.lang,label:$i(p.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let p=this._player.getCurrentTrackFor("text");p&&(this._selectedTextIndex=n.findIndex(m=>m.index===p.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let p=t.getCurrentTrackFor("audio")?.lang||"",m="fr";if(e?.track_audio&&(m=e.track_audio),p!==m&&p!=="fra"&&p!=="fre"){let T=n.find($=>$.lang===m||$.lang==="fra"||$.lang==="fre");!T&&(p==="en"||p==="eng"||p==="qaa")&&(T=n.find($=>$.lang!=="en"&&$.lang!=="eng"&&$.lang!=="qaa")),T&&(console.log("[Molotov Panel] Switching audio to:",T.lang),t.setCurrentTrack(T))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),s=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let m=this._player.duration(),T=s*m;this._player.seek(T)}}else if(this._duration){let p=this.shadowRoot.querySelector("video");p&&(p.currentTime=s*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${n}:${s.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,s=!e&&!n;return R`
      ${t?R`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${s?this._renderChannelList():""}
    `}_renderChannelList(){return R`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?R`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>R`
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
              ${this._isMobile?"":R`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>R`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?R`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return R`
      <div class="content">
        ${this._loading?R`<div class="loading">Chargement des chaines...</div>`:this._error?R`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:R`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return R`
      <div class="content">
        ${this._loadingRecordings?R`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?R`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:R`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return R`
      <div class="content">
        ${this._loadingTonight?R`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?R`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:R`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return R`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),s=this._formatClockTime(t.end),p=Date.now(),m=t.start<=p&&t.end>p,T=t.end<=p;return R`
      <div
        class="tonight-program ${m?"live":""} ${T?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${$=>this._activateOnKey($,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?R`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${$=>$.target.style.display=""} @error=${$=>$.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${s}
            ${m?R`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?R`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let s=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:s,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let p=Date.now();this._isLive=t.start<=p&&t.end>p,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let m=this._buildPlayMediaId(s);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:m,media_content_type:"video"})}catch(m){console.error("[Molotov Panel] Play tonight program failed:",m),this._playerError=m.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],s=this._recordingEpisodes[e]||[],p=this._loadingRecordingEpisodes[e],m=this._recordingEpisodes[e]!==void 0,T=!t.isFolder||m&&s.length<=1;return R`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${$=>this._toggleRecordingExpand($,t)}
          @keydown=${$=>this._activateOnKey($,()=>this._toggleRecordingExpand($,t))}
        >
          ${T?R`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:R`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?R`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${$=>$.target.style.display=""} @error=${$=>$.target.style.display="none"}
              />`:R`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?R`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?R`
              <div class="episodes-list">
                ${p?R`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map($=>R`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode($,t.title)}
                          @keydown=${q=>this._activateOnKey(q,()=>this._playRecordingEpisode($,t.title))}
                        >
                          ${$.thumbnail?R`<img class="episode-thumb" src=${$.thumbnail} loading="lazy" @load=${q=>q.target.style.display=""} @error=${q=>q.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${$.title}</div>
                            ${$.description?R`<div class="episode-desc">${$.description}</div>`:""}
                          </div>
                        </div>
                      `):R`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return R`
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
        ${this._searching?R`<div class="loading">Recherche...</div>`:this._searchResults.length>0?R`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:R`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=this._resultEpisodes[e]||[],p=this._loadingEpisodes[e];return R`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${m=>this._toggleResultExpand(m,t)}
          @keydown=${m=>this._activateOnKey(m,()=>this._toggleResultExpand(m,t))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?R`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${m=>m.target.style.display=""} @error=${m=>m.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?R`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?R`
              <div class="episodes-list">
                ${p?R`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map(m=>R`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(m,t.title)}
                          @keydown=${T=>this._activateOnKey(T,()=>this._playEpisode(m,t.title))}
                        >
                          ${m.thumbnail?R`<img class="episode-thumb" src=${m.thumbnail} loading="lazy" @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${m.title}</div>
                            ${m.description?R`<div class="episode-desc">${m.description}</div>`:""}
                          </div>
                        </div>
                      `):R`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",s=e?.end?this._formatClockTime(e.end):"",p=n&&s?`${n} - ${s}`:"",m=this._expandedChannels[t.id],T=this._channelPrograms[t.id]||[],$=this._loadingPrograms[t.id];return R`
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
                ${p?R`<span class="program-time">(${p})</span>`:""}
              </div>
              ${e?.description?R`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${m?"expanded":""}"
              @click=${q=>this._toggleChannelExpand(q,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${m?R`
              <div class="replay-list">
                ${$?R`<div class="replay-loading">Chargement...</div>`:T.length>0?T.map(q=>R`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(q)}
                          @keydown=${Y=>this._activateOnKey(Y,()=>this._playReplay(q))}
                        >
                          ${q.thumbnail?R`<img class="replay-thumb" src=${q.thumbnail} loading="lazy" @load=${Y=>Y.target.style.display=""} @error=${Y=>Y.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${q.title}</span>
                            ${q.description?R`<span class="replay-item-desc">${q.description}</span>`:""}
                          </div>
                        </div>
                      `):R`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return R`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?R`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return R`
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

            ${this._playerLoading?R`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?R`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?R`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?R`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:R`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?R`<span>${this._formatClockTime(this._programEnd)}</span>`:R`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?R`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?R`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?R`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?R`
                                <div class="track-menu">
                                  ${this._audioTracks.map(s=>R`
                                      <div
                                        class="track-menu-item ${this._selectedAudioIndex===s.index?"selected":""}"
                                        @click=${()=>this._selectAudioTrack(s.index)}
                                      >
                                        ${s.label}
                                      </div>
                                    `)}
                                </div>
                              `:""}
                        </div>
                      `:""}

                  ${this._textTracks.length>0?R`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?R`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(s=>R`
                                      <div
                                        class="track-menu-item ${this._selectedTextIndex===s.index?"selected":""}"
                                        @click=${()=>this._selectTextTrack(s.index)}
                                      >
                                        ${s.label}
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return R`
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
                ${this._isLive&&this._programStart?R`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:R`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?R`<span>${this._formatClockTime(this._programEnd)}</span>`:R`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?R`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":R`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let s=e===this._focusedCastHost,p=n.title||e,m=n.state==="playing";return R`
            <div
              class="cast-chip ${s?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${T=>this._activateOnKey(T,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${m?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${p}</span>
              <span class="chip-stop" @click=${T=>this._stopSpecificCast(T,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let s=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:s}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(p){console.error("[Molotov Panel] Focus cast failed:",p)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let p=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:p}),await new Promise(m=>setTimeout(m,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(m){console.error("[Molotov Panel] Stop specific cast failed:",m)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._resetCast(),this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let s=t.currentTarget.getBoundingClientRect(),m=(t.clientX-s.left)/s.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:m}),this._setCastPosition(m)}catch(T){console.error("[Molotov Panel] Seek failed:",T)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(s){console.error("[Molotov Panel] Volume change failed:",s)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",fi);console.log(`[Molotov Panel] Registered - v${Ni}`);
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
