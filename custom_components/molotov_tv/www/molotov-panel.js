var Zn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ve=(v,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;v.removeChild(t),t=n}};var At=`{{lit-${String(Math.random()).slice(2)}}}`,ti=`<!--${At}-->`,mi=new RegExp(`${At}|${ti}`),Ue="$lit$",xe=class{constructor(t,e){this.parts=[],this.element=e;let n=[],s=[],f=document.createTreeWalker(e.content,133,null,!1),m=0,w=-1,I=0,{strings:G,values:{length:Q}}=t;for(;I<Q;){let q=f.nextNode();if(q===null){f.currentNode=s.pop();continue}if(w++,q.nodeType===1){if(q.hasAttributes()){let at=q.attributes,{length:ot}=at,ct=0;for(let pt=0;pt<ot;pt++)yi(at[pt].name,Ue)&&ct++;for(;ct-- >0;){let pt=G[I],Yt=En.exec(pt)[2],St=Yt.toLowerCase()+Ue,yt=q.getAttribute(St);q.removeAttribute(St);let dt=yt.split(mi);this.parts.push({type:"attribute",index:w,name:Yt,strings:dt}),I+=dt.length-1}}q.tagName==="TEMPLATE"&&(s.push(q),f.currentNode=q.content)}else if(q.nodeType===3){let at=q.data;if(at.indexOf(At)>=0){let ot=q.parentNode,ct=at.split(mi),pt=ct.length-1;for(let Yt=0;Yt<pt;Yt++){let St,yt=ct[Yt];if(yt==="")St=Bt();else{let dt=En.exec(yt);dt!==null&&yi(dt[2],Ue)&&(yt=yt.slice(0,dt.index)+dt[1]+dt[2].slice(0,-Ue.length)+dt[3]),St=document.createTextNode(yt)}ot.insertBefore(St,q),this.parts.push({type:"node",index:++w})}ct[pt]===""?(ot.insertBefore(Bt(),q),n.push(q)):q.data=ct[pt],I+=pt}}else if(q.nodeType===8)if(q.data===At){let at=q.parentNode;(q.previousSibling===null||w===m)&&(w++,at.insertBefore(Bt(),q)),m=w,this.parts.push({type:"node",index:w}),q.nextSibling===null?q.data="":(n.push(q),w--),I++}else{let at=-1;for(;(at=q.data.indexOf(At,at+1))!==-1;)this.parts.push({type:"node",index:-1}),I++}}for(let q of n)q.parentNode.removeChild(q)}},yi=(v,t)=>{let e=v.length-t.length;return e>=0&&v.slice(e)===t},sn=v=>v.index!==-1,Bt=()=>document.createComment(""),En=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ei=133;function ni(v,t){let{element:{content:e},parts:n}=v,s=document.createTreeWalker(e,ei,null,!1),f=rn(n),m=n[f],w=-1,I=0,G=[],Q=null;for(;s.nextNode();){w++;let q=s.currentNode;for(q.previousSibling===Q&&(Q=null),t.has(q)&&(G.push(q),Q===null&&(Q=q)),Q!==null&&I++;m!==void 0&&m.index===w;)m.index=Q!==null?-1:m.index-I,f=rn(n,f),m=n[f]}G.forEach(q=>q.parentNode.removeChild(q))}var Li=v=>{let t=v.nodeType===11?0:1,e=document.createTreeWalker(v,ei,null,!1);for(;e.nextNode();)t++;return t},rn=(v,t=-1)=>{for(let e=t+1;e<v.length;e++){let n=v[e];if(sn(n))return e}return-1};function bi(v,t,e=null){let{element:{content:n},parts:s}=v;if(e==null){n.appendChild(t);return}let f=document.createTreeWalker(n,ei,null,!1),m=rn(s),w=0,I=-1;for(;f.nextNode();)for(I++,f.currentNode===e&&(w=Li(t),e.parentNode.insertBefore(t,e));m!==-1&&s[m].index===I;){if(w>0){for(;m!==-1;)s[m].index+=w,m=rn(s,m);return}m=rn(s,m)}}var Ui=new WeakMap;var Se=v=>typeof v=="function"&&Ui.has(v);var xt={},Tn={};var ae=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Zn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,s=document.createTreeWalker(t,133,null,!1),f=0,m=0,w,I=s.nextNode();for(;f<n.length;){if(w=n[f],!sn(w)){this.__parts.push(void 0),f++;continue}for(;m<w.index;)m++,I.nodeName==="TEMPLATE"&&(e.push(I),s.currentNode=I.content),(I=s.nextNode())===null&&(s.currentNode=e.pop(),I=s.nextNode());if(w.type==="node"){let G=this.processor.handleTextExpression(this.options);G.insertAfterNode(I.previousSibling),this.__parts.push(G)}else this.__parts.push(...this.processor.handleAttributeExpressions(I,w.name,w.strings,this.options));f++}return Zn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var vi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:v=>v}),Fi=` ${At} `,Kt=class{constructor(t,e,n,s){this.strings=t,this.values=e,this.type=n,this.processor=s}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let s=0;s<t;s++){let f=this.strings[s],m=f.lastIndexOf("<!--");n=(m>-1||n)&&f.indexOf("-->",m+1)===-1;let w=En.exec(f);w===null?e+=f+(n?Fi:ti):e+=f.substr(0,w.index)+w[1]+w[2]+Ue+w[3]+At}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return vi!==void 0&&(e=vi.createHTML(e)),t.innerHTML=e,t}};var In=v=>v===null||!(typeof v=="object"||typeof v=="function"),Pn=v=>Array.isArray(v)||!!(v&&v[Symbol.iterator]),De=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let s=0;s<n.length-1;s++)this.parts[s]=this._createPart()}_createPart(){return new on(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let f=n[0].value;if(typeof f=="symbol")return String(f);if(typeof f=="string"||!Pn(f))return f}let s="";for(let f=0;f<e;f++){s+=t[f];let m=n[f];if(m!==void 0){let w=m.value;if(In(w)||!Pn(w))s+=typeof w=="string"?w:String(w);else for(let I of w)s+=typeof I=="string"?I:String(I)}}return s+=t[e],s}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},on=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==xt&&(!In(t)||t!==this.value)&&(this.value=t,Se(t)||(this.committer.dirty=!0))}commit(){for(;Se(this.value);){let t=this.value;this.value=xt,t(this)}this.value!==xt&&this.committer.commit()}},we=class v{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Bt()),this.endNode=t.appendChild(Bt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Bt()),t.__insert(this.endNode=Bt())}insertAfterPart(t){t.__insert(this.startNode=Bt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Se(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}let t=this.__pendingValue;t!==xt&&(In(t)?t!==this.value&&this.__commitText(t):t instanceof Kt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Pn(t)?this.__commitIterable(t):t===Tn?(this.value=Tn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ae&&this.value.template===e)this.value.update(t.values);else{let n=new ae(e,t.processor,this.options),s=n._clone();n.update(t.values),this.__commitNode(s),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,s;for(let f of t)s=e[n],s===void 0&&(s=new v(this.options),e.push(s),n===0?s.appendIntoPart(this):s.insertAfterPart(e[n-1])),s.setValue(f),s.commit(),n++;n<e.length&&(e.length=n,this.clear(s&&s.endNode))}clear(t=this.startNode){ve(this.startNode.parentNode,t.nextSibling,this.endNode)}},an=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Se(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}if(this.__pendingValue===xt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=xt}},ln=class extends De{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new An(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},An=class extends on{},xi=!1;(()=>{try{let v={get capture(){return xi=!0,!1}};window.addEventListener("test",v,v),window.removeEventListener("test",v,v)}catch{}})();var cn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=s=>this.handleEvent(s)}setValue(t){this.__pendingValue=t}commit(){for(;Se(this.__pendingValue);){let f=this.__pendingValue;this.__pendingValue=xt,f(this)}if(this.__pendingValue===xt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),s=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=Bi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=xt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Bi=v=>v&&(xi?{capture:v.capture,passive:v.passive,once:v.once}:v.capture);function ii(v){let t=ke.get(v.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},ke.set(v.type,t));let e=t.stringsArray.get(v.strings);if(e!==void 0)return e;let n=v.strings.join(At);return e=t.keyString.get(n),e===void 0&&(e=new xe(v,v.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(v.strings,e),e}var ke=new Map;var le=new WeakMap,si=(v,t,e)=>{let n=le.get(t);n===void 0&&(ve(t,t.firstChild),le.set(t,n=new we(Object.assign({templateFactory:ii},e))),n.appendInto(t)),n.setValue(v),n.commit()};var Cn=class{handleAttributeExpressions(t,e,n,s){let f=e[0];return f==="."?new ln(t,e.slice(1),n).parts:f==="@"?[new cn(t,e.slice(1),s.eventContext)]:f==="?"?[new an(t,e.slice(1),n)]:new De(t,e,n).parts}handleTextExpression(t){return new we(t)}},ri=new Cn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var P=(v,...t)=>new Kt(v,t,"html",ri);var wi=(v,t)=>`${v}--${t}`,Mn=!0;typeof window.ShadyCSS>"u"?Mn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Mn=!1);var zi=v=>t=>{let e=wi(t.type,v),n=ke.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},ke.set(e,n));let s=n.stringsArray.get(t.strings);if(s!==void 0)return s;let f=t.strings.join(At);if(s=n.keyString.get(f),s===void 0){let m=t.getTemplateElement();Mn&&window.ShadyCSS.prepareTemplateDom(m,v),s=new xe(t,m),n.keyString.set(f,s)}return n.stringsArray.set(t.strings,s),s},Gi=["html","svg"],qi=v=>{Gi.forEach(t=>{let e=ke.get(wi(t,v));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:s}}=n,f=new Set;Array.from(s.querySelectorAll("style")).forEach(m=>{f.add(m)}),ni(n,f)})})},ki=new Set,Vi=(v,t,e)=>{ki.add(v);let n=e?e.element:document.createElement("template"),s=t.querySelectorAll("style"),{length:f}=s;if(f===0){window.ShadyCSS.prepareTemplateStyles(n,v);return}let m=document.createElement("style");for(let G=0;G<f;G++){let Q=s[G];Q.parentNode.removeChild(Q),m.textContent+=Q.textContent}qi(v);let w=n.content;e?bi(e,m,w.firstChild):w.insertBefore(m,w.firstChild),window.ShadyCSS.prepareTemplateStyles(n,v);let I=w.querySelector("style");if(window.ShadyCSS.nativeShadow&&I!==null)t.insertBefore(I.cloneNode(!0),t.firstChild);else if(e){w.insertBefore(m,w.firstChild);let G=new Set;G.add(m),ni(e,G)}},Ei=(v,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,s=le.has(t),f=Mn&&t.nodeType===11&&!!t.host,m=f&&!ki.has(n),w=m?document.createDocumentFragment():t;if(si(v,w,Object.assign({templateFactory:zi(n)},e)),m){let I=le.get(w);le.delete(w);let G=I.value instanceof ae?I.value.template:void 0;Vi(n,w,G),ve(t,t.firstChild),t.appendChild(w),le.set(t,I)}!s&&f&&window.ShadyCSS.styleElement(t.host)};var Ti;window.JSCompiler_renameProperty=(v,t)=>v;var ui={toAttribute(v,t){switch(t){case Boolean:return v?"":null;case Object:case Array:return v==null?v:JSON.stringify(v)}return v},fromAttribute(v,t){switch(t){case Boolean:return v!==null;case Number:return v===null?null:Number(v);case Object:case Array:return JSON.parse(v)}return v}},Pi=(v,t)=>t!==v&&(t===t||v===v),oi={attribute:!0,type:String,converter:ui,reflect:!1,hasChanged:Pi},ai=1,li=4,ci=8,di=16,hi="finalized",Fe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let s=this._attributeNameForProperty(n,e);s!==void 0&&(this._attributeToPropertyMap.set(s,n),t.push(s))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=oi){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Object.defineProperty(this.prototype,t,s)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(s){let f=this[t];this[e]=s,this.requestUpdateInternal(t,f,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||oi}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(hi)||t.finalize(),this[hi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let s of n)this.createProperty(s,e[s])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Pi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,s=e.converter||ui,f=typeof s=="function"?s:s.fromAttribute;return f?f(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,s=e.converter;return(s&&s.toAttribute||ui.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=oi){let s=this.constructor,f=s._attributeNameForProperty(t,n);if(f!==void 0){let m=s._propertyValueToAttribute(e,n);if(m===void 0)return;this._updateState=this._updateState|ci,m==null?this.removeAttribute(f):this.setAttribute(f,m),this._updateState=this._updateState&~ci}}_attributeToProperty(t,e){if(this._updateState&ci)return;let n=this.constructor,s=n._attributeToPropertyMap.get(t);if(s!==void 0){let f=n.getPropertyOptions(s);this._updateState=this._updateState|di,this[s]=n._propertyValueFromAttribute(e,f),this._updateState=this._updateState&~di}}requestUpdateInternal(t,e,n){let s=!0;if(t!==void 0){let f=this.constructor;n=n||f.getPropertyOptions(t),f._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&di)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):s=!1}!this._hasRequestedUpdate&&s&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|li;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&li}get hasUpdated(){return this._updateState&ai}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&ai||(this._updateState=this._updateState|ai,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~li}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ti=hi;Fe[Ti]=!0;var Ai=Element.prototype,Vs=Ai.msMatchesSelector||Ai.webkitMatchesSelector;var Rn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pi=Symbol(),dn=class{constructor(t,e){if(e!==pi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Rn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ii=v=>new dn(String(v),pi),Hi=v=>{if(v instanceof dn)return v.cssText;if(typeof v=="number")return v;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${v}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ci=(v,...t)=>{let e=t.reduce((n,s,f)=>n+Hi(s)+v[f+1],v[0]);return new dn(e,pi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Mi={},Ee=class extends Fe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(f,m)=>f.reduceRight((w,I)=>Array.isArray(I)?e(I,w):(w.add(I),w),m),n=e(t,new Set),s=[];n.forEach(f=>s.unshift(f)),this._styles=s}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Rn){let n=Array.prototype.slice.call(e.cssRules).reduce((s,f)=>s+f.cssText,"");return Ii(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Rn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Mi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let s=document.createElement("style");s.textContent=n.cssText,this.renderRoot.appendChild(s)}))}render(){return Mi}};Ee.finalized=!0;Ee.render=Ei;Ee.shadowRootOptions={mode:"open"};var U=(()=>{function ut(i,d){let c=[],o=0;for(;o<i.length;){if(!i[o]){o++;continue}let r=o,u=o+1;for(;u<i.length&&u-r<=d+1;)i[u]&&(r=u),u++;c.push([o,r]),o=r+1}return c}function Dn(i,d,c){let o=0;for(let g of i)g&&o++;if(!(c>0)||o*2<i.length)return null;let r=ut(i,3).filter(g=>(g[1]-g[0]+1)*c>=60),u=[];for(let g=0;g+1<r.length;g++){let S=r[g],k=r[g+1],R=d+(S[1]+1)*c,E=d+k[0]*c,M=0;for(let N=S[1]+1;N<k[0];N++)i[N]&&M++;E-R>=150&&E-R<=800&&M*2<k[0]-S[1]-1&&u.push([R,E])}return u}function Xt(i,d,c){let o=new Array(i.length).fill(!1);for(let r=0;r<i.length;r++){if(!c[r])continue;let u=[];for(let g=Math.max(0,r-2);g<=Math.min(i.length-1,r+2);g++)c[g]&&u.push(i[g]);u.sort((g,S)=>g-S),o[r]=u[u.length>>1]<.5*d}return o}function Te(i){let d=new Array(i.length).fill(!1);for(let c of ut(i,0))if(c[1]-c[0]+1>=5)for(let o=c[0];o<=c[1];o++)d[o]=!0;return d}function Be(i,d,c,o,r){let u=Te(i),g=(M,N)=>{if(M<0||N>u.length)return!1;let F=0;for(let rt=M;rt<N;rt++)u[rt]||F++;return F>=8},S=M=>{let N=(M[1]+1-M[0])*d;return g(M[0]-15,M[0])&&g(M[1]+1,M[1]+1+15)&&N>=150&&N<=1200},k=ut(u,7);if(!c||!o)return k.filter(S);let R=r?k.filter(M=>M[1]-M[0]+1>=10):k,E=[];for(let M of un(R,c,o,d)){let N=R.filter(F=>F[0]>=M[0]&&F[1]<=M[1]);if(S(M)&&(!r||N.length===1||N.some(S)))E.push(M);else for(let F of N)S(F)&&E.push([F[0],F[1]])}return E}function un(i,d,c,o){let r=[];for(let u of i){let g=r[r.length-1];g&&(u[1]+1-g[0])*o<=1200&&Fn(g[1]+1,u[0],d,c)?g[1]=u[1]:r.push([u[0],u[1]])}return r}function Fn(i,d,c,o){let r=0;for(let u=i;u<d;u++)(c[u]||o[u])&&r++;return d-i<=29&&r>=d-i-7&&hn(c,i,d)<=10&&hn(o,i,d)<=12}function hn(i,d,c){let o=0,r=0;for(let u=d;u<c;u++)o=i[u]?o+1:0,r=Math.max(r,o);return r}function pn(i,d,c,o){let r=i,u=o?i.map((E,M)=>!E&&o[M]):null,g=o?i.map((E,M)=>E&&!o[M]):null,S=Be(r,c,g,u,!0);if(o){r=new Array(i.length).fill(!1);let E=new Array(i.length).fill(!1);for(let M of S)for(let N=M[0];N<=M[1];N++)r[N]=i[N]&&o[N],E[N]=i[N]&&!o[N];S=Be(r,c,E,u)}let k=Te(r),R=o?jn(i,o,S,d,c):[];return S.map(E=>{let M=ut(k.slice(E[0],E[1]+1),0),N=fn(o?_n(M,E[0],i,o):M);return[d+(E[0]+N[0])*c,d+(E[0]+N[1]+1)*c]}).concat(R)}function fn(i){let d=0,c=i.length-1;for(;c>d&&i[c][1]-i[c][0]+1<10;)c--;for(;d<c&&i[d][1]-i[d][0]+1<10;)d++;return[i[d][0],i[c][1]]}function _n(i,d,c,o){let r=[];for(let u of i){let g=r[r.length-1];g&&!Bn(d+g[1]+1,d+u[0],c,o)?g[1]=u[1]:r.push([u[0],u[1]])}return r}function Bn(i,d,c,o){let r=0;for(let u=i;u<d;u++)if(!c[u]&&!o[u]||(r=o[u]?0:r+1,r>=5))return!0;return!1}function jn(i,d,c,o,r){let u=Te(i),g=(k,R)=>{if(k<0||R>u.length)return!1;let E=0;for(let M=k;M<R;M++)u[M]||E++;return E>=12},S=[];for(let k of Be(d,r)){if(c.some(F=>F[0]<=k[1]&&k[0]<=F[1]))continue;let R=0;for(let F=k[0];F<=k[1];F++)i[F]&&R++;if(R<.5*(k[1]-k[0]+1))continue;let E=-1,M=-1;for(let F=k[0];F<=k[1];F++)u[F]&&(E<0&&(E=F),M=F+1);if(E<0||(M-E)*r<150||!g(E-15,E)||!g(M,M+15))continue;let N=fn(_n(ut(u.slice(k[0],k[1]+1),0),k[0],i,d));S.push([o+(k[0]+N[0])*r,o+(k[0]+N[1]+1)*r])}return S}function zn(i,d){if(i===null)return d||[];if(d===null)return i;let c=[];for(let o of i)for(let r of d){let u=Math.max(o[0],r[0]),g=Math.min(o[1],r[1]);g-u<60||c.push([Math.abs(o[0]-r[0])<=90?r[0]:u,Math.abs(o[1]-r[1])<=90?r[1]:g])}return c}function gn(i,d,c){let o=Math.floor(d*.22),r=Math.floor(c*.22),u=o-1,g=r-1,S=u*g,k=[[0,0],[d-o,0],[0,c-r],[d-o,c-r]],R=k.map(()=>new Uint8Array(S>0?i*S:0)),E=new Array(i).fill(!1),M=-1;function N(O,Z){if(!(S<=0||O<0||O>=i||Z.length<d*c)){for(let Y=0;Y<k.length;Y++){let et=k[Y][0],a=k[Y][1],l=R[Y],p=O*S;for(let _=0;_<g;_++){let h=(a+_)*d+et;for(let b=0;b<u;b++){let y=Z[h];l[p++]=Math.min(255,Math.abs(Z[h+1]-y)+Math.abs(Z[h+d]-y)),h++}}}E[O]=!0}}function F(O,Z,Y){let et=R[O],a=new Uint8Array(S);for(let h=0;h<S;h++){Y.fill(0);for(let x of Z)Y[et[x*S+h]]++;let b=0,y=0;for(;b+Y[y]<=Z.length>>1;)b+=Y[y++];a[h]=y}let l=Math.max(1,Array.from(a).sort((h,b)=>h-b)[Math.floor(S*.92)]),p=[],_=0;for(let h=0;h<S;h++)a[h]>=l&&(p.push(h),_+=a[h]);return p.length===0?null:{corner:O,median:a,mask:p,strength:_/p.length,whole:_}}function rt(O,Z,Y,et){let a=null;for(let l=O;l<Z;l++){let p=F(l,Y,et);p!==null&&(a===null||p.strength>a.strength)&&(a=p)}return a}function nt(O,Z){let Y=R[O.corner],et=new Float64Array(i),a=[];for(let l of Z){let p=l*S,_=0;for(let h of O.mask)_+=Math.min(Y[p+h],O.median[h]);et[l]=_/O.whole,a.push(et[l])}return a.sort((l,p)=>l-p),O.score=et,O.usual=a[a.length>>1],O}function oe(){let O=[];for(let _=0;_<i;_++)E[_]&&O.push(_);if(S<=0||O.length<30)return null;let Z=new Int32Array(256),Y=_=>_!==null&&_.strength>=25?_:null,et=_=>_!==null&&_.strength>=30?_:null,a=rt(2,R.length,O,Z),l=M<0?Y(rt(0,2,O,Z)):M<2?F(M,O,Z):null,p=l!==null?l:M<0?Y(a):F(M,O,Z);return p===null?null:(M=p.corner,nt(p,O),p.lower=l!==null&&et(a)!==null?nt(a,O):null,p)}function Le(O){let Z=k[O.corner][0],Y=k[O.corner][1];return{width:d,points:O.mask.map(et=>(Y+Math.floor(et/u))*d+Z+et%u),pattern:O.mask.map(et=>O.median[et]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?Le(O.lower):null,channel:O.corner<2}}function Jn(){let O=oe();return O===null?null:Le(O)}function Qn(){let O=oe();return O===null?null:Xt(O.score,O.usual,E)}function en(){let O=oe();if(O===null)return null;let Z=Xt(O.score,O.usual,E),Y=O.lower;return{strong:Yn(Le(O)),each:E.map((et,a)=>et?[O.score[a]/O.usual,Y?Y.score[a]/Y.usual:null,Z[a]]:null)}}return{add:N,logo:Jn,gone:Qn,pictures:en,breaks:(O,Z)=>{let Y=oe();if(Y===null)return null;let et=Y.lower?Xt(Y.lower.score,Y.lower.usual,E):null;return pn(Xt(Y.score,Y.usual,E),O,Z,et)}}}function mn(i){return i.lower?Object.assign({},i,{lower:null}):i}function Gn(i,d,c){let o=0;for(let r of d)yn(i,r)>=.5*i.usual&&o++;return o>=c*d.length}function yn(i,d){let c=0;for(let o=0;o<i.points.length;o++){let r=i.points[o],u=d[r];c+=Math.min(Math.abs(d[r+1]-u)+Math.abs(d[r+i.width]-u),i.pattern[o])}return c/i.whole}function qn(i){let d=String(i).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let c of d){let o;try{o=atob(c)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let r=u=>{if(u<0||u>=o.length)throw new RangeError("short");return o.charCodeAt(u)};try{if(r(13)===5&&!(r(18)&128))return(r(19)&128)!==0;for(let u=16;u+4<=o.length;u++){if(o.substr(u,4)!=="CUEI"||r(u-2)!==2)continue;let g=u+8;if(r(g)&128)continue;g++;let S=r(g);g++,S&128||(g+=1+6*r(g)),S&64&&(g+=5),g+=2+r(g+1);let k=r(g);if([34,48,50,52,54].indexOf(k)>=0)return!0;if([35,49,51,53,55].indexOf(k)>=0)return!1}}catch{return null}return null}return null}function je(i){let d=[];if(i.some(c=>c.signalled))for(let c of i)for(let o of c.marks){if(!o.opens)continue;let r=null;if(o.duration!==null)r=o.at+o.duration;else{let u=c.marks.filter(g=>g.at>o.at).map(g=>g.at);r=u.length>0?Math.min.apply(null,u):c.end}r!==null&&r>o.at&&d.push([o.at,r])}else{let c=o=>o.end-o.start;for(let o=1;o+1<i.length;o++){let r=i[o-1],u=i[o],g=i[o+1];if(r.end===null||u.end===null||g.end===null)continue;c(u)<10&&c(r)>=60&&c(r)<=420&&c(g)>=60&&c(g)<=420&&d.push([r.start,g.end])}if(d.length>0)for(let o=1;o+1<i.length;o++){let r=i[o-1],u=i[o],g=i[o+1];if(r.end===null||u.end===null)continue;c(u)>=60&&c(u)<=420&&c(r)>420&&(g.end===null||c(g)>420)&&d.push([u.start,u.end])}}return ht(d,10)}function ht(i,d){let c=[];for(let o of i.slice().sort((r,u)=>r[0]-u[0])){let r=c[c.length-1];r&&o[0]-r[1]<=d?r[1]=Math.max(r[1],o[1]):c.push([o[0],o[1]])}return c}let ft={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},V=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},ft),zt=10,Jt=20,Rt=10,_t=.05,$t=.2,Nt=6,wt=90,Qt=60,Pe=100,It=3,bt=.25,ce=.7,kt=5,Gt=40,de=2,bn=24,Zt=3,Ot=2,Ae=.4,ue=16,he=4,Lt=15,ze=5,tt=3,Ie=.02,Ce=.1,qt=32,Ge=60,qe=2,lt=5,Ct=.5,Et=.09,Me=.05,Re=1,vt=10,$e=90,Vt=2,Ut=4,Ve=180,Ht=20,Wt=24,He=4,Tt=3,Mt=.5,pe=60,We=20,te=27,fe=65536,gt=1e4;function ee(i,d){return String.fromCharCode(i[d+4],i[d+5],i[d+6],i[d+7])}function ne(i){let d=new DataView(i.buffer,i.byteOffset,i.byteLength),c=0;for(;i.length-c>=8;){let o=d.getUint32(c);if(o<8||c+o>fe)return null;if(ee(i,c)==="moof")return c+o;c+=o}return null}function _e(i,d,c,o){let r=[],u=c;for(;o-u>=8;){let g=d.getUint32(u);if(g<8||g>o-u)break;r.push({type:ee(i,u),from:u+8,to:u+g}),u+=g}return r}function ie(i){let d=ne(i);if(d===null||d>i.length)return null;let c=new DataView(i.buffer,i.byteOffset,i.byteLength),o=_e(i,c,0,d).pop();if(!o||o.type!=="moof")return null;let r=_e(i,c,o.from,o.to).filter(S=>S.type==="traf")[0];if(!r)return null;let u=[],g=-1;for(let S of _e(i,c,r.from,r.to)){if(S.type!=="tfhd"&&S.type!=="trun")continue;let k=S.from;if(S.to-k<8)return null;let R=c.getUint32(k)&16777215;if(S.type==="tfhd"){let E=k+8;if(R&1&&(E+=8),R&2&&(E+=4),R&8&&(E+=4),R&16){if(E+4>S.to)return null;g=c.getUint32(E)}}else{let E=c.getUint32(k+4),M=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,N=k+8+(R&1?4:0)+(R&4?4:0);if(E>gt-u.length||N+E*M>S.to||!(R&512)&&g<0)return null;for(let F=0;F<E;F++)u.push(R&512?c.getUint32(N+(R&256?4:0)):g),N+=M}}return u}function ge(i,d,c,o){let r=[],u=0,g=0;for(let S=0;S<i.length;S++){let k=i[S];if(k>=0&&k<o.tiny){u++,g+=k;continue}u>=zt&&u<=Jt&&g<=o.mean*u&&k>o.key&&r.push(d+S*c),u=0,g=0}return r}function Ne(i,d,c){let o=0,r=0;for(let k=i.length-1;k>=0&&i[k]<c.tiny;k--)o++,r+=i[k];let u=0,g=0;for(let k=1;k<i.length&&i[k]<c.tiny;k++)u++,g+=i[k];let S=i[0]<c.key/Rt&&u<zt&&i[1+u]>c.key;return{tail:o,tailBytes:r,head:S?u:-1,headBytes:g,frame:d}}function Dt(i,d,c,o){if(i.tail<1||d.head<0)return null;let r=i.tail+1+d.head;return r<zt||r>Jt||i.tailBytes+d.headBytes>o.mean*(r-1)?null:c+(1+d.head)*d.frame}function se(i,d){let c={time:i.time,end:i.time+i.duration,height:i.height,ends:[],edges:null};if(d===null)return c;let o=i.duration/d.length;return c.ends=ge(d,i.time,o,ft[i.height]),c.edges=Ne(d,o,ft[i.height]),c}function Ke(i,d){let c=[];for(let r of i)c.push(...r.ends);if(!d)return c;let o=i.slice().sort((r,u)=>r.height-u.height||r.time-u.time);for(let r=1;r<o.length;r++){let u=o[r-1],g=o[r];if(u.height!==g.height||Math.abs(g.time-u.end)>_t||u.edges===null||g.edges===null)continue;let S=Dt(u.edges,g.edges,g.time,ft[g.height]);S!==null&&c.push(S)}return c}function Ye(i){let d=[];for(let o of i.slice().sort((r,u)=>r-u)){let r=d[d.length-1];r&&o-r[r.length-1]<=$t||(r&&o-r[r.length-1]<=Qt?r.push(o):d.push([o]))}let c=[];for(let o=0;o<d.length;o++){let r=d[o],u=d[o+1],g=c[c.length-1];g&&!(g.length>=It&&r[0]-g[g.length-1]<=Pe)&&(g=null),g&&r.length>=It?g.push(...r):g&&u&&u.length>=It&&u[0]-r[r.length-1]<=Pe?(g.push(...r,...u),o++):c.push(r)}return c.filter(o=>o.length>=Nt&&o[o.length-1]-o[0]>=wt).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function Xe(i,d){let c=d.filter(o=>o[0]<i[1]&&o[1]>i[1])[0];return c?[i[0],c[1]]:i}function vn(i,d){let c=d.filter(o=>o.first!==void 0&&o[0]<i[1]&&o[1]>i[0]).map(o=>o.first);return c.length>0?Math.max(i[0],Math.min.apply(null,c)):i[0]}function Vn(i,d){return d.filter(c=>c[0]<i[1]&&c[1]>i[1]).reduce((c,o)=>Math.max(c,o[1]),i[1])}function Je(i,d,c){let o=c>0?d:d-kt+1;if(o<0||o+kt>i.length)return null;let r=i.slice(o,o+kt);if(r.some(g=>g[1]===null))return null;let u=g=>g[2]===null||c>0&&g[2]<.5?g[1]:(g[1]+g[2])/2;return u(i[d])>=.5&&r.map(u).sort((g,S)=>g-S)[kt>>1]>=ce}function Pt(i,d){let c=d.filter(R=>R[1]!==null&&R[0]>=i[0]&&R[0]<=i[1]),o=c.filter(R=>R[3]).map(R=>R[0]-i[0]).concat([1/0])[0],r=null;for(let R=d.findIndex(E=>E[0]>=i[0])-1;R>=0;R--){let E=Je(d,R,-1);if(E===null)break;if(E){r=d[R+1][0];break}}let u=null,g=d.findIndex(R=>R[0]>i[0]),S=d.findIndex(R=>R[0]>i[1]),k=S>0?Je(d,S,1):null;for(;k===!1;)k=Je(d,++S,1);if(k){let R=F=>F[2]===null?F[1]:Math.max(F[1],F[2]),E=F=>F>g&&d[F][1]!==null&&R(d[F])>=Ae,M=1,N=-1;for(;;){if(E(S-1)){S--;continue}let F=0;for(let nt=2;nt<=Ot+2&&F===0;nt++)S-nt<=g||d.slice(S-nt,S).some(oe=>oe[1]===null)||(R(d[S-nt])>=(nt>Ot+1?ce:.5)||nt<=Ot+1&&E(S-nt)&&E(S-nt-1)&&d[S][0]-d[S-nt-1][0]<=ue)&&(F=nt);if(F!==0){S-=F;continue}let rt=M-- >0?me(d,S,g):S;if(rt===S)break;N=S,S=rt}N>=0&&d[S-1][1]===null&&(S=N),d[S-1][1]!==null&&(u=d[S-1][0])}return{from:r,to:u,gone:c.filter(R=>R[3]).length/Math.max(1,c.length),seen:c.length,away:o}}function me(i,d,c){let o=r=>i[r][1]!==null&&i[r+1][1]!==null&&i[r][3]&&i[r+1][3]&&Math.abs(i[r][1]-i[r+1][1])<=Ie&&i[r+1][0]-i[r][0]<=ze;for(let r=d-1;r>=Math.max(d-1-tt,c+1);r--){if(i[r][1]===null)return d;let u=r;for(;u-1>c&&o(u-1);)u--;let g=r-u+1;if(g>Lt||u-1===c&&o(c))return d;if(g>=he&&i[u][1]>=Ce)return i[u-1][1]!==null?u:d}return d}function ye(i){let d=[];for(let c of i.slice().sort((o,r)=>o-r))(d.length===0||c-d[d.length-1]>$t)&&d.push(c);return d}function Oe(i){for(let d of[1,2]){let c=i-d*Ct,o=Math.round(c/lt),r=c-o*lt;if(o>=d&&o*lt<=d*qt&&r>=-Et&&r<=Me)return!0}return!1}function re(i,d,c,o){let r=i[d][0],u=i[c][0],g=-1;for(;g+1<o.length&&o[g+1]<=r+Re;)g++;let S=o.findIndex(E=>E>u+vt);if(g<0||S<0||!o.some(E=>E>r+vt&&E<u+Re))return!1;for(let E=g+1;E<=S;E++)if(!Oe(o[E]-o[E-1]))return!1;let k=null,R=u;for(let E=c+1;E<i.length&&i[E][1]!==null&&i[E][3];E++)k===null&&(k=i[E][0]),R=i[E][0];return k!==null&&R-u>=Ge&&o.filter(E=>E>k+vt&&E<=R+Re).length>=qe}function K(i,d,c,o){let r=i.filter(E=>E[0]>=d&&E[0]<=c),u=ye(o),g=0,S=null,k=null,R=()=>{S!==null&&r[k][0]-r[S][0]>g&&!re(r,S,k,u)&&(g=r[k][0]-r[S][0]),S=null};return r.forEach((E,M)=>{E[1]!==null&&(E[3]?R():(S===null&&(S=M),k=M))}),R(),g}function st(i,d,c,o,r,u){let g=[];for(let S of i){let k=u&&c!==null?Pt(S,c):null,R=k===null?null:r&&k.from!==null?k.from:S[0],E=k===null?null:kn(k,o,r);if(k!==null&&tn(k)&&E!==null&&E>R)K(c,R,E,[])<=qt&&g.push(Object.assign([S[0],S[1]],{first:S.first,from:R,to:E}));else{if(k!==null&&tn(k)&&E!==null)continue;d.some(M=>M[0]<=S[0]&&S[1]<=M[1])&&g.push(S)}}return g}function Ft(i,d,c,o,r=[]){if(!o)return i;let u=Pt(i,d),g=kn(u,c,!1);if(g===null)return i;let S=()=>g>i[0]&&K(d,i[0],g,r)<=qt,k=Object.assign([i[0],g],{first:i.first,placed:!0});return tn(u)?S()?k:null:Hn(i,u,d,g,r)&&S()?k:i}function Hn(i,d,c,o,r){if(d.gone<bt)return!1;let u=c.filter(E=>E[0]>=i[0]&&E[0]<=o),g=u.findIndex(E=>E[1]!==null&&E[3]);if(g<1)return!1;let S=ye(r),k=S.findIndex(E=>Math.abs(E-i.first)<=$t),R=S.findIndex(E=>E>u[g-1][0]+vt);if(k<0||R-k<Zt)return!1;for(let E=k+1;E<=R;E++)if(!Oe(S[E]-S[E-1]))return!1;return!0}function xn(i,d,c,o){let r=[],u=null,g=0,S=!1;for(let M=0;M<d.length;M++){let N=d[M];N[1]!==null&&N[3]?(u===null?(u=[N[0],N[0]],S=M>0&&d[M-1][1]!==null&&!d[M-1][3]):u[1]=N[0],g=0):u!==null&&++g>Vt&&(S&&r.push(u),u=null,g=0)}u!==null&&S&&r.push(u);let k=i.slice().sort((M,N)=>M-N),R=(M,N)=>N.some(F=>M.first<F[1]&&M[1]>F.first),E=[];for(let M of r){if(M[1]-M[0]<$e||M[1]-M[0]>1200)continue;let N=[];for(let rt of k)rt<=M[0]-c||rt>M[1]+Ht||(N.length===0||rt-N[N.length-1]>$t)&&N.push(rt);if(N.length<Ut||N.some((rt,nt)=>nt>0&&rt-N[nt-1]>Ve))continue;let F=Object.assign([N[1],N[N.length-2]],{first:N[0]});!R(F,o)&&!R(F,E)&&E.push(F)}return E}function Sn(i,d,c,o,r){let u=r?xn(d,c,o,i).map(g=>Ft(g,c,o,!0,d)).filter(g=>g!==null&&g.placed):[];return i.map(g=>Ft(g,c,o,r,d)).filter(g=>g!==null).concat(u)}function Wn(i,d){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(i)||i.indexOf("<![CDATA[")!==-1)return null;let c=[],o=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,r=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=o.exec(i))!==null;){if(u[1].slice(-1)==="/")continue;r.lastIndex=o.lastIndex;let g=r.exec(i);if(g===null)return null;let S=i.slice(o.lastIndex,g.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(S!==""){let k=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(k===null)return null;c.push([d+Number(k[1])*3600+Number(k[2])*60+Number(k[3]),S])}o.lastIndex=r.lastIndex}return c}function Qe(i,d){let c=d,o=[];for(let r of i)if(!(r.time+r.duration<=c)){if(!Array.isArray(r.cues)||!(r.duration>0)||!(r.time<=c+Mt)||r.cues.some(u=>!(u[0]>=r.time-Mt&&u[0]<=r.time+r.duration+Mt)))break;for(let u of r.cues)o.push(u);c=r.time+r.duration}return o.sort((r,u)=>r[0]-u[0]||r[1].length-u[1].length),{until:c,each:o}}function Ze(i){for(let d=1;d<i.length;d++){let c=i[d-1],o=i[d];if(c[1].length>=He&&o[1].length>c[1].length&&o[1].indexOf(c[1])===0&&o[0]-c[0]<=Tt)return c[0]}return null}function Kn(i,d,c,o){if(!c)return null;let r=Pt(Object.assign([i,i],{first:i}),d).to;if(r===null)return null;let u=r;if(o!==null){let g=Qe(o===void 0?[]:o,i);if(!(g.until>=r+Tt))return null;let S=Ze(g.each.filter(k=>k[0]>=i));if(S!==null&&S<r&&(u=S),wn(i,u-Wt,d,g.each))return null}return u-Wt>i?u-Wt:null}function wn(i,d,c,o){let r=Math.min(d,i+pe);if(r-i<We)return!1;let u=new Set(o.filter(k=>k[0]>=i&&k[0]<r).map(k=>k[0]+" "+k[1])).size,g=c.filter(k=>k[1]!==null&&k[0]>i&&k[0]<=r),S=g.filter(k=>k[1]>=Ae).length;return u*60>=te*(r-i)&&g.length>0&&S*5>=g.length*2}function tn(i){return i.seen>0&&i.gone>=bt&&i.away<=bn}function kn(i,d,c){return i.to===null?null:i.to-(c?0:de*d)}function Yn(i){return i.channel&&i.strength>=Gt}function Xn(i,d){let c=[],o=[];for(let r of i.concat([[1/0,null,null,!1]])){if(r[1]!==null&&r[3]){o.push(r[0]);continue}o.length>=d&&c.push([o[0],o[o.length-1]]),o=[]}return c}return{runs:ut,captionBreaks:Dn,gone:Xt,solid:Te,logoBreaks:pn,combine:zn,track:gn,score:yn,alone:mn,seenIn:Gn,opens:qn,markedBreaks:je,merge:ht,moofEnd:ne,frameSizes:ie,separatorEnds:ge,segmentBlacks:se,blackEnds:Ke,separatedBreaks:Ye,reachSeparated:Xe,offeredFrom:vn,askedEnd:Vn,placed:Pt,recordingSeparated:st,livePlaced:Ft,awaySeparated:xn,liveSeparated:Sn,tail:Kn,cues:Wn,captions:Qe,typed:Ze,away:Xn,BLACKS:ft,PLAYED:V,SEP_WIDE_GAP_S:Pe,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Ri(v){let St=U.LOGO_MAX_S+160,yt=St+120,dt=3,_i=2e4,Nn=1e6,gi=400,On=4096,jt=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),Ln=6,Un=2,ut=480,Dn=20,Xt=8,Te=20,Be=64,un=5,Fn=1,hn=8,pn=60,fn=4,_n=3e4,Bn=4e3,jn=60,zn=U.LOGO_MAX_S,gn=150,mn=1e4,Gn=5*60*1e3,yn=10,qn=2,je=2e4,ht=240,ft=135,V=0,zt=null,Jt=!1,Rt=null,_t=null,$t=[],Nt=[],wt="none",Qt=null,Pe=null,It=!1,bt=!1,ce=[],kt=new Map,Gt=new Map,de=[],bn=0,Zt=new Map,Ot=[],Ae=0,ue="none",he=[],Lt=null,ze=[],tt=null,Ie="none",Ce=-1/0,qt=0,Ge=new Map,qe=null,lt=new Map,Ct=new Map,Et=new Map,Me=0,Re=0,vt=null,$e=!1,Vt=null,Ut=!1,Ve=!1,Ht="none",Wt=[],He=0,Tt=new Map,Mt=new Map,pe=[],We=[],te=0,fe="",gt=!1,ee=[],ne=[],_e=-1/0,ie=[],ge=0,Ne=new Map,Dt=[],se=null,Ke=0,Ye=[],Xe=0;function vn(a){let l=String(a).indexOf("?");return l<0?String(a):String(a).slice(0,l)}function Vn(a,l){try{let p=a&&a.contentId,_=!!v.isLive(),h=p?vn(p):null;Rt=p||null;let b=l&&l.live_thumbnails_url;_t=_&&typeof b=="string"&&b.indexOf("https://")===0?b.replace(/\/+$/,""):null;let y=l&&l.tail_thumbnails_url;bt=_t===null&&_&&typeof y=="string"&&y.indexOf("https://")===0,bt&&(_t=y.replace(/\/+$/,"")),Ut=_&&!!(l&&l.separated_breaks===!0),Ve=!!(l&&l.edge_joined===!0);let x=!_&&!!(l&&l.recording)&&h!==null;if(Pe=x?Je(l.sheets):null,It=(x||Ut)&&l.placed_breaks===!0,h!==null&&h===zt&&_===Jt){x&&/^error/.test(wt)&&(Qt={url:Rt,name:zt,mine:V});return}V++,zt=h,Jt=_,vt=null,$e=v.show(!1),$t=[],Nt=[],wt=x?"waiting":"none",Ot=[],Ae=0,ue="none",he=[],Lt=null,ze=[],ce=[],kt=new Map,Gt=new Map,de=[],tt=null,Ie="none",Ce=-1/0,qt=0,qe=null,lt=new Map,Ct=new Map,Et=new Map,Ht=Ut?"waiting":"none",Wt=[],He=0,Tt=new Map,Mt=new Map,pe=[],We=[],te=0,fe="",gt=!1,ee=[],ne=[],_e=-1/0,ie=[],ge=0,Ne=new Map,Dt=[],se=null,Ke=0,Ye=[],Xe=0,Qt=x?{url:Rt,name:zt,mine:V}:null,bn=0}catch{wt="error"}}function Je(a){if(!a||typeof a!="object")return null;let{interval:l,first:p,last:_,across:h,urls:b}=a,y=x=>Number.isInteger(x)&&x>=0;return!(typeof l=="number"&&l>0&&l<=600)||!y(p)||!y(_)||p>_||!Number.isInteger(h)||h<1||h>100||!Array.isArray(b)||b.length===0||b.length>gn||!b.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:l,first:p,last:_,across:h,urls:b.slice()}}function Pt(a,l,p){let _=new Array(a.length),h=0,b=async()=>{for(;h<a.length;){let x=h++;_[x]=await p(a[x],x)}},y=[];for(let x=0;x<Math.min(l,a.length);x++)y.push(b());return Promise.all(y).then(()=>_)}async function me(a,l){let p=new AbortController,_=setTimeout(()=>p.abort(),je);try{let h=await fetch(a,{credentials:"omit",signal:p.signal});if(!h.ok)throw new Error("http "+h.status);if(l===void 0)return await h.text();let b=h.body.getReader(),y=new TextDecoder,x="",T=0;for(;;){let{done:A,value:$}=await b.read();if(A)return x+y.decode();if(T+=$.length,T>l)return p.abort(),null;x+=y.decode($,{stream:!0})}}finally{clearTimeout(_)}}function ye(a,l,p){return new Promise(_=>{let h=new Image,b=setTimeout(()=>{h.onload=null,h.onerror=null,_(null)},je);h.crossOrigin="anonymous",h.onload=()=>{clearTimeout(b);try{Vt===null&&(Vt=document.createElement("canvas")),(Vt.width!==l||Vt.height!==p)&&(Vt.width=l,Vt.height=p);let y=Vt.getContext("2d",{willReadFrequently:!0});y.drawImage(h,0,0,l,p),_(y.getImageData(0,0,l,p).data)}catch{_(null)}},h.onerror=()=>{clearTimeout(b),_(null)},h.src=a})}function Oe(a,l,p){let _=new Uint8Array(ht*ft),h=0;for(let b=0;b<ft;b++){let y=(b*l+p)*4;for(let x=0;x<ht;x++)_[h++]=a[y]*77+a[y+1]*150+a[y+2]*29>>8,y+=4}return _}function re(a){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function K(a,l){let p=[];for(let _=a.firstElementChild;_;_=_.nextElementSibling)_.localName===l&&p.push(_);return p}function st(a,l){let p=K(a,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),l).href:l}function Ft(a,l,p,_){let h=_||K(a,"Representation")[0];if(!h)return[];let b=K(a,"SegmentTemplate")[0]||K(h,"SegmentTemplate")[0],y=b&&b.getAttribute("media");if(!y)return[];let x=Number(b.getAttribute("timescale")||1),T=Number(b.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(y))return[];let A=(L,D,j)=>L.replace(new RegExp("\\$"+D+"(?:%0(\\d{1,2})d)?\\$","g"),(J,it)=>it?String(j).padStart(Number(it),"0"):String(j)),$=(L,D)=>new URL(A(A(y.split("$RepresentationID$").join(h.getAttribute("id")),"Time",L),"Number",D),l).href,z=[],H=K(b,"SegmentTimeline")[0];if(H){let L=0,D=Number(b.getAttribute("startNumber")||1),j=K(H,"S");for(let J=0;J<j.length;J++){let it=j[J];it.getAttribute("t")!==null&&(L=Number(it.getAttribute("t")));let mt=Number(it.getAttribute("d")),be=Number(it.getAttribute("r")||0);if(!(mt>0))return[];if(be<0){let nn=J+1<j.length?j[J+1].getAttribute("t"):null,Oi=nn!==null?Number(nn):p*x+T;be=Math.ceil((Oi-L)/mt)-1}if(!(be>=0))return[];for(let nn=0;nn<=be;nn++)if(z.push({time:(L-T)/x,duration:mt/x,url:$(L,D)}),L+=mt,D++,z.length>mn)return[]}return z}let C=Number(b.getAttribute("duration"))/x,B=Number(b.getAttribute("startNumber")||1);if(!(C>0))return[];let W=0;b.getAttribute("eptDelta")!==null?W=Number(b.getAttribute("eptDelta"))/x:W=(B-1)*C-T/x,W<0&&-W<C||(W=0);let X=b.getAttribute("endNumber")!==null?Number(b.getAttribute("endNumber")):B+Math.ceil((p-W)/C)-1;if(!(X>=B)||X-B+1>mn)return[];for(let L=B;L<=X;L++)z.push({time:(L-B)*C+W,duration:C,url:$("",L)});return z}function Hn(a){for(let l of K(a,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let p=K(l,"Representation")[0],_=K(l,"SegmentTemplate")[0]||p&&K(p,"SegmentTemplate")[0];if(!_)continue;let h=Number(_.getAttribute("presentationTimeOffset")||0)/Number(_.getAttribute("timescale")||1);return h>0&&isFinite(h)?h:0}return 0}async function xn(a,l){if(a.length===0)return null;let p=/<p\b[^<>]*>/g,_=0,h=await Pt(a,4,async b=>{if(l!==V||_*20>a.length)return!0;try{let y=await me(b.url,Nn).catch(()=>me(b.url,Nn));if(y===null)throw new Error("too long");for(p.lastIndex=0;p.exec(y)!==null;){let x=y.indexOf("</p>",p.lastIndex);if(x<0)break;if(y.slice(p.lastIndex,x).replace(/<[^<>]*>/g,"").trim()!=="")return!0;p.lastIndex=x+4}return!1}catch{return _++,!0}});if(l!==V)throw new Error("superseded");if(_*20>h.length)throw new Error("captions unread");return U.captionBreaks(h,a[0].time,a[0].duration)}async function Sn(a,l,p,_,h,b,y){if(a.length===0||a.length>gn||p!==1||!(l>0))return null;let x=l,T=a[0].duration/x,A=U.track(a.length*x,ht,ft),$=async D=>(await Pt(D,1,async J=>{if(h!==V)return!1;let it=await ye(a[J].url,l*ht,ft);if(it===null&&h===V&&(it=await ye(a[J].url,l*ht,ft)),it===null)return!1;for(let mt=0;mt<x;mt++)b(J*x+mt)&&A.add(J*x+mt,Oe(it,l*ht,mt*ht));return!0})).every(J=>J),z=a.map((D,j)=>j).filter(D=>Array.from({length:x},(j,J)=>D*x+J).some(b));if(!await $(y?z:z.filter(D=>D%2===0)))throw new Error("thumbnails unread");let H=A.gone();if(H===null)return null;let C=D=>{if(D<0||D>=a.length)return!1;for(let j=D*x;j<(D+1)*x;j++)if(H[j])return!0;return!1};if(!y&&!await $(z.filter(D=>D%2===1&&(C(D-1)||C(D+1)))))throw new Error("thumbnails unread");let B=A.pictures();if(B===null)return null;let W=[];B.each.forEach((D,j)=>{let J=a[0].time+j*T;J>=0&&J<=_&&W.push(D===null?[J,null,null,!1]:[J,D[0],D[1],D[2]])});let X=Math.max(0,T-4);return{breaks:(A.breaks(a[0].time,T)||[]).map(D=>[D[0],D[1]-X]).filter(D=>D[1]>D[0]),pictures:W,step:T,strong:B.strong}}async function Wn(a,l,p){if(Zt.has(l)){let _=Zt.get(l);$t=_.breaks,Nt=_.blacks===null?[]:Ze(_),wt="known",_.blacks===null&&await Qe(_,p);return}wt="searching";try{let _=new DOMParser().parseFromString(await me(a),"application/xml").documentElement,h=_?K(_,"Period"):[],b=_?re(_.getAttribute("mediaPresentationDuration")):NaN;if(_&&(_.getAttribute("type")==="dynamic"||!(b>0)))throw new Error("not whole yet");if(!_||h.length!==1){p===V&&(wt="not a recording");return}let y=st(h[0],st(_,a)),x=null,T=null,A=!1;for(let B of K(h[0],"AdaptationSet")){let W=K(B,"Representation")[0],X=B.getAttribute("mimeType")||W&&W.getAttribute("mimeType")||"",L=B.getAttribute("contentType")||X.split("/")[0];if(L==="text"&&x===null)x=await xn(Ft(B,y,b),p);else if(L==="image"&&!A){A=!0;let D=K(B,"EssentialProperty").concat(W?K(W,"EssentialProperty"):[]).filter(J=>/thumbnail_tile$/.test(J.getAttribute("schemeIdUri")||""))[0],j=/^(\d+)x(\d+)$/.exec(D&&D.getAttribute("value")||"");j&&(T=await Sn(Ft(B,y,b),Number(j[1]),Number(j[2]),b,p,()=>!0,It))}if(p!==V)return}let $=A?null:Pe;if($!==null){let B=Hn(h[0]),W=$.urls.map((X,L)=>({time:L*$.across*$.interval-B,duration:$.across*$.interval,url:X}));if(T=await Sn(W,$.across,1,b,p,X=>X>=$.first&&X<=$.last,!0),p!==V)return}let z=T===null?null:T.breaks,H=U.combine(x,z).filter(B=>B[0]>0&&B[1]<b),C={breaks:H,blacks:null,pictures:T&&T.pictures,step:T&&T.step,strong:!!T&&T.strong,period:h[0],base:y,total:b};if(Zt.set(l,C),Zt.size>20&&Zt.delete(Zt.keys().next().value),p!==V)return;$t=H,wt="found "+H.length+" (captions "+(x===null?"none":x.length)+", logo "+(z===null?"none":z.length)+($!==null?" from sheets":"")+")",await Qe(C,p)}catch(_){p===V&&(wt="error: "+String(_&&_.message).slice(0,40),setTimeout(()=>{p===V&&/^error/.test(wt)&&(Qt={url:a,name:l,mine:p})},Gn*2**Math.min(bn++,12)))}}async function Qe(a,l){let p=a.breaks.concat(It&&a.pictures!==null?U.away(a.pictures,qn):[]);if(p.length===0){a.blacks=[];return}let _=await Kn(a.period,a.base,a.total,p,l);_!==null&&(a.blacks=_,l===V&&(Nt=Ze(a),Ht+=", breaks "+Nt.length+" (placed "+Nt.filter(h=>h.to!==void 0).length+")"))}function Ze(a){return U.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,It)}async function Kn(a,l,p,_,h){let b=[];o(a).forEach((C,B)=>{for(let W of Ft(C.set,st(C.rep,st(C.set,l)),p,C.rep))b.push({time:W.time,duration:W.duration,url:W.url,height:B})});let y=new Map,x=U.SEP_WIDE_GAP_S,T=_.map(C=>[Math.max(0,C[0]-x),Math.min(p,C[1]+x)]),A=()=>U.blackEnds(Array.from(y.values()).filter(C=>typeof C!="string"),Ve);for(;;){let C=[];b.forEach((W,X)=>{!y.has(X)&&(!gt||W.height===jt)&&T.some(L=>W.time+W.duration>L[0]&&W.time<L[1])&&C.push(X)});for(let W=0;W<dt&&C.length>0;W++){let X=await Pt(C,gt?Un:Ln,D=>h===V?u(b[D]):"stopped");if(h!==V)return null;let L=await g(C.map(D=>b[D]),X);if(h!==V)return null;if(L){gt=!0,C=C.filter(D=>b[D].height===jt),W=-1;continue}C.forEach((D,j)=>y.set(D,X[j])),C=C.filter((D,j)=>typeof X[j]=="string")}let B=wn(T,A(),0,p);if(B.every((W,X)=>W[0]===T[X][0]&&W[1]===T[X][1]))break;T=B}let $=Array.from(y.entries()).filter(([C])=>!gt||b[C].height===jt);if($.length===0)return null;let z=$.filter(([,C])=>typeof C=="string").length,H=A();return Ht="segments "+$.length+(gt?" whole "+jt+"p":"")+", blacks "+H.length+(z>0?", failed "+z:""),z*yn>$.length?null:U.separatedBreaks(H)}function wn(a,l,p,_){let h=U.SEP_WIDE_GAP_S,b=y=>l.some(x=>x>y-h&&x<y+h);return a.map(y=>[y[0]>p&&b(y[0])?Math.max(p,y[0]-h):y[0],y[1]<_&&b(y[1])?Math.min(_,y[1]+h):y[1]])}function tn(a,l,p,_,h){let b=U.SEP_WIDE_GAP_S,y=a.slice();_?y.push([p-ut,p+b]):l===null&&!h&&y.push([p-ut,p+ut]);for(let T of l||[])y.some(A=>T>=A[0]&&T<=A[1])||y.push([T-b,T+b]);y.sort((T,A)=>T[0]-A[0]);let x=[];for(let T of y){let A=x[x.length-1];A&&T[0]<=A[1]?A[1]=Math.max(A[1],T[1]):x.push([T[0],T[1]])}return x.filter(T=>T[1]>=p-2*ut)}async function kn(a){try{let l=new DOMParser().parseFromString(await me(Rt),"application/xml").documentElement;if(!l||a!==V)return;let p=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){ue="no start time";return}let _=K(l,"Period"),h=_.map(x=>re(x.getAttribute("start"))),b=null,y=_.map((x,T)=>{let A=isFinite(h[T])?p+h[T]:b!==null?b:p,$=re(x.getAttribute("duration")),z=isFinite($)?A+$:T+1<h.length&&isFinite(h[T+1])?p+h[T+1]:null,H=K(x,"EventStream").filter(B=>(B.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),C=[];for(let B of H){let W=Number(B.getAttribute("timescale")||1),X=Number(B.getAttribute("presentationTimeOffset")||0);for(let L of K(B,"Event")){let D=U.opens(new XMLSerializer().serializeToString(L));if(D===null)continue;let j=Number(L.getAttribute("duration")||0)/W;C.push({at:A+(Number(L.getAttribute("presentationTime")||0)-X)/W,duration:j>0?j:null,opens:D})}}return b=z,{start:A,end:z,marks:C,signalled:H.length>0}});Ot=U.markedBreaks(y),ue="periods "+_.length+", breaks "+Ot.length,bt&&(ce=Yn(l,p)),Ut&&(Wt=i(l,p),Ne=d(l,p,Wt),He=Date.now()/1e3,ie=ie.filter(x=>{let T=Ne.get(x.name);return T&&R(T,x.sizes),!T}))}catch(l){a===V&&(ue="error: "+String(l&&l.message).slice(0,40))}}function Yn(a,l){let p=[],_=Date.now()/1e3,h=st(a,Rt);for(let b of K(a,"Period")){let y=l+(re(b.getAttribute("start"))||0),x=K(b,"AdaptationSet").filter(C=>C.getAttribute("contentType")==="text"),T=x.filter(C=>K(C,"Role").some(B=>B.getAttribute("value")==="caption"))[0]||x[x.length-1],A=T&&K(T,"Representation")[0],$=A&&(K(T,"SegmentTemplate")[0]||K(A,"SegmentTemplate")[0]);if(!$||!K($,"SegmentTimeline")[0])continue;let z=y-Number($.getAttribute("presentationTimeOffset")||0)/Number($.getAttribute("timescale")||1),H=st(A,st(T,st(b,h)));for(let C of Ft(T,H,_-y,A)){let B=y+C.time;p.push({time:B,duration:C.duration,url:C.url,origin:z,key:Math.round(B*100)})}}return p}async function Xn(a,l,p){let _=ce.filter(y=>y.time<l&&y.time+y.duration>a).slice(0,gi),h=_.filter(y=>!kt.has(y.key)&&(Gt.get(y.key)||0)<dt);if(await Pt(h,4,async y=>{if(p===V)try{let x=await me(y.url,_i);if(p!==V)return;let T=x===null?null:U.cues(x,y.origin);if(T===null)throw new Error("not a caption segment");kt.set(y.key,T),Gt.delete(y.key)}catch{p===V&&Gt.set(y.key,(Gt.get(y.key)||0)+1)}}),p!==V)return[];let b=(a-yt)*100;for(let y of Array.from(kt.keys()))y<b&&kt.delete(y);for(let y of Array.from(Gt.keys()))y<b&&Gt.delete(y);return _.map(y=>({time:y.time,duration:y.duration,cues:kt.has(y.key)?kt.get(y.key):null}))}function i(a,l){let p=[],_=Date.now()/1e3,h=st(a,Rt);for(let b of K(a,"Period")){let y=l+(re(b.getAttribute("start"))||0);o(b).forEach((x,T)=>{let A=K(x.set,"SegmentTemplate")[0]||K(x.rep,"SegmentTemplate")[0];if(!A||!K(A,"SegmentTimeline")[0])return;let $=st(x.rep,st(x.set,st(b,h)));for(let z of Ft(x.set,$,_-y,x.rep)){let H=y+z.time;p.push({time:H,duration:z.duration,url:z.url,height:T,key:T+" "+H})}})}return p}function d(a,l,p){let _=new Map(p.map(y=>[c(y.url),y])),h=Date.now()/1e3,b=st(a,Rt);for(let y of K(a,"Period")){let x=l+(re(y.getAttribute("start"))||0),T=new Set(Array.from(o(y).values()).map(A=>A.rep));for(let A of K(y,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let $ of K(A,"Representation")){let z=Number($.getAttribute("height")||A.getAttribute("height"));if(!U.PLAYED[z]||T.has($))continue;let H=K(A,"SegmentTemplate")[0]||K($,"SegmentTemplate")[0];if(!H||!K(H,"SegmentTimeline")[0])continue;let C=st($,st(A,st(y,b)));for(let B of Ft(A,C,h-x,$))_.set(c(B.url),{time:x+B.time,duration:B.duration,height:z})}}return _}function c(a){let l=vn(a);return l.slice(l.lastIndexOf("/")+1)}function o(a){let l=new Map;for(let p of K(a,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let _ of K(p,"Representation")){let h=Number(_.getAttribute("bandwidth")),b=Number(_.getAttribute("height")||p.getAttribute("height"));if(!(h>0)||!U.BLACKS[b])continue;let y=l.get(b);(!y||h<Number(y.rep.getAttribute("bandwidth")))&&l.set(b,{set:p,rep:_})}return l}async function r(a,l){let p=new AbortController,_=setTimeout(()=>p.abort(),je);try{let h={credentials:"omit",signal:p.signal};l!==null&&(h.headers={Range:"bytes=0-"+(l-1)});let b=await fetch(a,h);if(!b.ok)return"http "+b.status;let y=new Uint8Array(await b.arrayBuffer());return l!==null&&y.length>l?y.subarray(0,l):y}catch(h){return String(h&&h.name||"error")}finally{clearTimeout(_)}}async function u(a){let l=await r(a.url,gt?null:On);if(typeof l=="string")return l;let p=U.moofEnd(l);if(p===null)return"no header";if(p>l.length&&(l=await r(a.url,p)),typeof l=="string")return l;let _=U.frameSizes(l);return _===null||_.length===0?"no frames":U.segmentBlacks(a,_)}async function g(a,l){if(gt||a.length===0||!l.every(b=>b==="TypeError"))return!1;let p=a.filter(b=>b.height===jt).pop(),_=p?await r(p.url,null):"none",h=typeof _=="string"?_:await r(p.url,On);return typeof _!="string"&&h==="TypeError"}function S(a){if(a===void 0)return!1;let l=a.times-dt;return l<0||l<fn&&Date.now()/1e3-a.at>=pn*2**l}function k(a,l){try{if(!Ut||!l)return;let p=U.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(p===null||p.length===0)return;let _=c(a),h=Ne.get(_);h?R(h,p):(ie.push({name:_,sizes:p}),ie.length>Be&&ie.shift())}catch{}}function R(a,l){for(let h of U.separatorEnds(l,a.time,a.duration/l.length,U.PLAYED[a.height]))ee.push(h);let p=[];for(let h of ne.concat([[a.time,a.time+a.duration]]).sort((b,y)=>b[0]-y[0])){let b=p[p.length-1];b&&h[0]<=b[1]+.1?b[1]=Math.max(b[1],h[1]):p.push([h[0],h[1]])}_e=a.time,ge++;let _=_e-2*ut;ee=ee.filter(h=>h>=_),ne=p.filter(h=>h[1]>=_).map(h=>[Math.max(h[0],_),h[1]])}async function E(a,l,p,_,h){let b=a-ut,x=Wt.reduce((L,D)=>Math.max(L,D.time+D.duration),-1/0)+(Date.now()/1e3-He)-hn,T=Math.min(l-Fn,x,a+ut),A=p,$=se===null||a<se-un||a>se+(A-Ke)+un,z=ne.some(L=>L[0]<=a&&L[1]>=a+Dn),H=_.some(L=>L[0]<=a-Xt&&L[1]>=a-Xt),C=$&&(se===null||!(z&&H));se=a,Ke=A,C&&(Xe=A),Dt=tn(Dt,z?ee:null,a,C,A-Xe<Te);let B=()=>U.blackEnds(Array.from(Tt.values()),Ve),W=new Set;for(;;){let L=Wt.filter(j=>(!gt||j.height===jt)&&j.time+j.duration>b&&j.time<T&&!W.has(j.key)&&Dt.some(J=>j.time+j.duration>J[0]&&j.time<J[1])&&(!Tt.has(j.key)||S(Mt.get(j.key))));if(L.forEach(j=>W.add(j.key)),L.length>0){let j=await Pt(L,gt?Un:Ln,u);if(h!==V)return;let J=await g(L,j);if(h!==V)return;if(J){gt=!0,te+=L.length,fe="TypeError",Ht="segments "+Tt.size+", whole "+jt+"p next, failed "+te+" ("+fe+")";return}L.forEach((it,mt)=>{let be=typeof j[mt]=="string";be?(Mt.set(it.key,{times:(Mt.has(it.key)?Mt.get(it.key).times:0)+1,at:Date.now()/1e3}),te++,fe=j[mt]):Mt.delete(it.key),Tt.set(it.key,be?U.segmentBlacks(it,null):j[mt])})}let D=wn(Dt,B(),b,T);if(D.every((j,J)=>j[0]===Dt[J][0]&&j[1]===Dt[J][1]))break;Dt=D}for(let L of Array.from(Tt.keys()))Tt.get(L).time>=a-2*ut||(Tt.delete(L),Mt.delete(L));let X=B();pe=U.separatedBreaks(X),We=X,Ht="segments "+Tt.size+(gt?" whole "+jt+"p":"")+", blacks "+X.length+", breaks "+pe.length+(te>0?", failed "+te+" ("+fe+")":"")+(ge>0?", played "+ge:"")}async function M(a,l,p){let _=[];for(let x=a;x<=l;x+=4)(!lt.has(x)||Et.has(x)&&Et.get(x)<dt)&&_.push(x);if(_.length===0)return;let h=tt,b=_t,y=await Pt(_,4,async x=>{if(p!==V)return null;let T=await ye(b+"/"+x,ht,ft);if(T===null)return null;let A=Oe(T,ht,0);return[U.score(h,A),h.lower?U.score(h.lower,A):null]});p!==V||h!==tt||_.forEach((x,T)=>{y[T]===null?Et.set(x,(Et.get(x)||0)+1):Et.delete(x),lt.set(x,y[T]===null?h.usual:y[T][0]),h.lower&&Ct.set(x,y[T]===null?h.lower.usual:y[T][1])})}async function N(a,l){let p=_t;return(await Pt(a,4,async _=>{if(l!==V)return null;let h=await ye(p+"/"+_,ht,ft);return h===null?null:Oe(h,ht,0)})).filter(_=>_!==null)}function F(a){if(a.length===0)return null;let l=U.track(a.length,ht,ft);return a.forEach((p,_)=>l.add(_,p)),l.logo()}async function rt(a,l,p){let _=[];for(let x=a-1200;x<=Math.min(l,a+1200);x+=28)_.push(x);let h=await N(_,p);if(p!==V)return;if(h.length===0){nt(a);return}let b=F(h);b!==null&&b.channel&&Ge.set(_t,U.alone(b));let y=null;if(b===null){let x=Ge.get(_t);if(x&&U.seenIn(x,h,.4))y=x;else if(qe!==_t){let T=await oe(a,p);if(p!==V)return;T!==null&&(Ge.set(_t,T),U.seenIn(T,h,.4)&&(y=T))}}Ce=a,tt=y||b,lt=new Map,Ct=new Map,Et=new Map,Ie=tt===null?"none in "+h.length+" pictures":"strength "+Math.round(tt.strength)+(tt.lower?", lower one "+Math.round(tt.lower.strength):"")+(y!==null?", kept":""),tt===null?nt(a):qt=0}function nt(a){Ce=a-900+Math.min(900,120*2**qt),120*2**qt<900&&qt++}async function oe(a,l){let p=null;for(let _=0;_<3;_++){let h=a-1200-_*2*1200,b=[];for(let T=h-2*1200;T<h;T+=28)b.push(T);let y=await N(b,l);if(l!==V)return null;if(y.length===0){if(_===0)return null;break}let x=F(y);if(x!==null&&x.channel){p=U.alone(x);break}}return qe=_t,p}function Le(a){let l=a;for(;lt.has(l-4);)l-=4;let p=[],_=[];for(let b=l;lt.has(b);b+=4)p.push(lt.get(b)),tt.lower&&_.push(Ct.has(b)?Ct.get(b):tt.lower.usual);let h=p.map(()=>!0);return{first:l,gone:U.gone(p,tt.usual,h),lowerGone:tt.lower?U.gone(_,tt.lower.usual,h):null}}async function Jn(a,l,p,_=!0){let h=Math.floor(a/4)*4,b=Math.floor((l-12)/4)*4;if(h>b)return;let y=Math.abs(h-Ce),x=he.some(A=>A[0]<=h&&h<=A[1])&&y<=900+U.LOGO_MAX_S;if(y>900&&!x&&await rt(h,b,p),tt===null||p!==V)return;await M(h-64,Math.min(b,h+88),p);for(let A=0;A<4;A++){if(p!==V||!lt.has(h))return;let $=Le(h),z=$.gone.length,H=$.first+z*4,C=U.runs(U.solid($.gone),U.BRIDGE).concat($.lowerGone?U.runs(U.solid($.lowerGone),U.BRIDGE):[]),B=C.some(L=>L[1]+U.AROUND>=z&&(z-L[0])*4<=St),W=(h-$.first)/4,X=C.some(L=>L[0]<U.AROUND&&L[1]>=W&&(L[1]+1)*4<=St);if(B&&H<=b)await M(H,Math.min(b,H+120),p);else if(_&&X&&$.first>h-St)await M($.first-120,$.first-4,p);else break}if(p!==V||tt===null||!lt.has(h))return;let T=Le(h);if(he=bt?[]:U.logoBreaks(T.gone,T.first,4,T.lowerGone),It||bt){let A=T.gone.map(($,z)=>{let H=T.first+z*4;if(Et.has(H))return[H,null,null,!1];let C=tt.lower&&Ct.has(H)?Ct.get(H)/tt.lower.usual:null;return[H,lt.get(H)/tt.usual,C,$]});if(bt){let $=tt.channel&&A.length>0?await Xn(A[0][0],A[A.length-1][0],p):[];if(p!==V)return;de=$}Lt={channel:tt.channel,each:A}}for(let A of Array.from(lt.keys()))A<h-yt&&lt.delete(A);for(let A of Array.from(Ct.keys()))A<h-yt&&Ct.delete(A);for(let A of Array.from(Et.keys()))A<h-yt&&Et.delete(A)}function Qn(a){let l=Ot.filter(p=>p[0]<=a+jn).pop();return l&&a<l[1]+zn?l[1]:null}function en(){let a=v.liveRange(),l=v.currentTime();if(!a||typeof l!="number"||!isFinite(l)||!isFinite(a.end))return null;let p=v.absoluteTime(l),_=v.absoluteTime(a.end),h=Date.now()/1e3;return typeof p!="number"||typeof _!="number"||!(p>h-86400&&p<h+600)||!(_>=p)?null:{at:p,end:_,wall:h}}async function O(a){if(Me!==a){Me=a;try{let l=en(),p=Ye;if(Ye=ne,l===null)return;let _=l.end-l.at>60;if((_||Ut)&&Date.now()-Ae>=_n&&Rt&&(Ae=Date.now(),await kn(a)),!_)return;if(Ut&&a===V&&await E(l.at,l.end,l.wall,p,a),_t!==null&&a===V){let h=bt?Qn(l.at):l.at;h!==null&&await Jn(h,l.end,a,!bt)}}catch(l){Ie="error: "+String(l&&l.message).slice(0,40)}finally{Me===a&&(Me=0)}}}function Z(){let a=null;try{let l=v.state();if(zt!==null&&(l==="playing"||l==="paused")){let p=v.currentTime();if(Qt!==null&&l==="playing"){let h=Qt;Qt=null,h.mine===V&&Wn(h.url,h.name,h.mine)}let _=h=>[h[0],h[1]-32];if(Jt){if(!v.joining()){let h=en();if(h!==null){let b=C=>h.at>=C[0]&&h.at<C[1]-1&&C[1]<=h.end-2,y=It&&Lt!==null?U.liveSeparated(pe,We,Lt.each,4,Lt.channel):pe;ze=y.filter(C=>C.placed).map(C=>[Math.round(C[0]),Math.round(C[1])]);let x=y.filter(C=>C.placed),T=he.map(C=>[U.offeredFrom(C,y),U.reachSeparated(_(C),x)[1]]),A=y.filter(b)[0],$=T.filter(C=>C[1]<=h.end-2),z=C=>{let B=bt&&Lt!==null?U.tail(C[1],Lt.each,Lt.channel,de):null;return B===null?C:U.reachSeparated([C[0],B],Ot)},H=Ot.map(z).filter(b)[0]||A&&[A[0],A.placed?A[1]:U.askedEnd(A,$)]||T.filter(b)[0];if(H){let C=v.mediaTime(H[1]);typeof C=="number"&&isFinite(C)&&C>p&&(a=C)}}Date.now()-Re>=Bn&&(Re=Date.now(),O(V))}}else{let h=$=>p>=$[0]&&p<$[1]-1,b=Nt.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),y=$=>[$[0],b.filter(z=>z.placed&&z[0]<$[1]&&z[1]>$[0]).reduce((z,H)=>Math.min(z,H[1]),$[1])],x=b.filter(h)[0],T=$t.map($=>y([U.offeredFrom($,b),U.reachSeparated(_($),b.filter(z=>z.placed))[1]])),A=x?[x[0],x.placed?x[1]:U.askedEnd(x,T)]:T.filter(h)[0];A&&(a=A[1])}}}catch{a=null}vt=a,$e=v.show(vt!==null)}function Y(){if(vt===null||!$e)return!1;let a=vt;return vt=null,$e=v.show(!1),v.seek(a),!0}function et(){let a={live:Jt,offered:vt!==null,skip_to:vt};if(Jt){a.marked=ue,a.logo=_t===null?"no pictures":Ie,a.found=he.length,Ut&&(a.separators=Ht),It&&(a.placed=ze),bt&&(a.captions="segments "+ce.length+", read "+de.filter(l=>l.cues!==null).length+" of "+de.length);try{let l=en();a.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=wt,a.breaks=$t.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.separators=Ht,a.separated=Nt.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.placed=Nt.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return a}return{load:Vn,tick:Z,skip:Y,report:et,played:k}}var Ni="0.1.22";function Wi(){let v=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(v),e=/wv|WebView/i.test(v)||window.navigator.standalone===!0;return t||e}var Ki={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function $i(v){if(!v)return"Inconnu";let t=v.toLowerCase();return Ki[t]||v.toUpperCase()}function $n(v){let t=v.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,s=e.length%4;s&&(n+="=".repeat(4-s));let f=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(f)}catch{return null}}var fi=class extends Ee{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ci`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Wi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ni}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let s=n.children.filter(f=>f.media_content_id.startsWith("cast:")).map(f=>({mediaContentId:f.media_content_id,title:f.title}));this._castTargets=s,this._isMobile&&s.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=s[0].mediaContentId),console.log(`[Molotov Panel] Found ${s.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(s=>{let f=$n(s.media_content_id);return{mediaContentId:s.media_content_id,title:s.title,thumbnail:s.thumbnail,description:f?.desc||null,isFolder:!!f?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let f of e.children){if(!f.media_content_id.startsWith("tonight_program:"))continue;let m=f.media_content_id.split(":");if(m.length<6)continue;let w=m[1],I=decodeURIComponent(m[2]),G=decodeURIComponent(m[3]),Q=parseInt(m[4])*1e3,q=parseInt(m[5])*1e3,at=m.length>6?decodeURIComponent(m.slice(6).join(":")):"",ot=f.title;ot.startsWith("\u{1F534} ")&&(ot=ot.substring(3));let ct=ot.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ct&&(ot=ct[1]);let pt={mediaContentId:f.media_content_id,title:ot,thumbnail:f.thumbnail,start:Q,end:q,description:at};n.has(w)||n.set(w,{id:w,name:I,thumbnail:G,programs:[]}),n.get(w).programs.push(pt)}let s=Array.from(n.values());for(let f of s)f.programs.sort((m,w)=>m.start-w.start);this._tonightChannels=s,console.log(`[Molotov Panel] Loaded tonight EPG for ${s.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let s=this._recordingEpisodes[n]||[];if(s.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(s.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(s[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let s=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:s,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(s&&s.children){let f=this._parseEpisodeChildren(s.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:f},console.log(`[Molotov Panel] Found ${f.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch recording episodes:",s),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play recording episode failed:",s),this._playerError=s.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],s=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return s?`cast:${n}:${s}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=$n(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,s]=e.split("|"),f=null;if(s)try{let ot=s,ct=s.length%4;ct&&(ot+="=".repeat(4-ct)),f=decodeURIComponent(escape(atob(ot.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let m=n.split(":"),w,I,G;m[0]==="program"?(w=m[1],I=m[2]?parseInt(m[2])*1e3:null,G=m[3]?parseInt(m[3])*1e3:null):m[0]==="live"&&(w=m[1]);let Q=t.title.split(" - "),q=Q[0],at=Q.slice(1).join(" - ")||"Direct";return{id:w,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:at,description:f,start:I,end:G},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(s&&s.children){let f=s.children.filter(m=>m.media_content_id.startsWith("replay:")).map(m=>this._parseReplayItem(m,t));this._channelPrograms={...this._channelPrograms,[n]:f}}}catch(s){console.error("[Molotov Panel] Failed to fetch channel replays:",s),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=$n(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(s&&s.children){let f=s.children.filter(w=>w.media_content_id.startsWith("search_result:")).map(w=>this._parseSearchResult(w)),m=await this._filterResultsWithEpisodes(f,e,n);if(n!==this._searchToken)return;this._searchResults=m,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(s){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",s),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let s=t.map(async m=>{try{let w=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:m.mediaContentId,media_content_type:"search_result"});if(w&&w.children){let I=this._parseEpisodeChildren(w.children);if(I.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[m.mediaContentId]:I}),m}return null}catch(w){return console.error(`[Molotov Panel] Failed to check episodes for "${m.title}":`,w),null}});return(await Promise.all(s)).filter(m=>m!==null)}_parseSearchResult(t){let e=$n(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(s&&s.children){let f=this._parseEpisodeChildren(s.children);this._resultEpisodes={...this._resultEpisodes,[n]:f},console.log(`[Molotov Panel] Found ${f.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch episodes:",s),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,s){for(let f of Object.values(n)){let m=f.findIndex(w=>w.mediaContentId===t.mediaContentId);if(m!==-1){this._episodePlaylist=f,this._episodeIndex=m,this._episodeParentTitle=e,this._episodeIsRecording=s;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play episode failed:",s),this._playerError=s.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],s=(e.attributes.local_streams||{})[this._sessionId];if(s&&s.url&&this._localPlaybackInitiated){let f=s.url,m=s.drm,w=s.selected_track;if(!this._playing||this._currentStreamUrl!==f){this._currentStreamUrl=f,this._streamData={url:f,drm:m,selectedTrack:w,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:s.live_thumbnails_url,tail_thumbnails_url:s.tail_thumbnails_url,recording:s.recording,separated_breaks:s.separated_breaks,edge_joined:s.edge_joined,placed_breaks:s.placed_breaks,sheets:s.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let I=this._selectedChannel;I?.currentProgram?.start&&I?.currentProgram?.end?(this._isLive=!0,this._programStart=I.currentProgram.start,this._programEnd=I.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let f=e.attributes.active_casts,m=e.attributes.cast_target;this._activeCasts=f,this._focusedCastHost=m||null;let w=m?f[m]?.skip_to:null;this._castSkipTo=typeof w=="number"?w:null,(!this._castPlaying||this._castTarget!==m)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=m,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",m,"total casts:",Object.keys(f).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Ri(this._adSkipEnv(t,e));let s=this._streamData.selectedTrack,f="fr";s?.track_audio&&(f=s.track_audio),e.setInitialMediaSettingsFor("audio",{lang:f}),s?.track_text&&e.setInitialMediaSettingsFor("text",{lang:s.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,m=>{let w=m.error?.message||m.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",w),this._playerError=w,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,s),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,m=>{this._player===e&&this._adSkip&&m.request&&m.request.mediaType==="video"&&m.response&&this._adSkip.played(m.request.url,m.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let s=e.timeAsUTC();return typeof s=="number"&&isFinite(s)?s:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:s=>{let f=n();return f===null?null:f+(s-t.currentTime)},mediaTime:s=>{let f=n();return f===null?null:t.currentTime+(s-f)},show:s=>(this._adOffer!==s&&(this._adOffer=s,this.requestUpdate()),s),seek:s=>{t.currentTime=s}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((f,m)=>({index:m,lang:f.lang,label:$i(f.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(f=>f.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((f,m)=>({index:m,lang:f.lang,label:$i(f.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let f=this._player.getCurrentTrackFor("text");f&&(this._selectedTextIndex=n.findIndex(m=>m.index===f.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let f=t.getCurrentTrackFor("audio")?.lang||"",m="fr";if(e?.track_audio&&(m=e.track_audio),f!==m&&f!=="fra"&&f!=="fre"){let w=n.find(I=>I.lang===m||I.lang==="fra"||I.lang==="fre");!w&&(f==="en"||f==="eng"||f==="qaa")&&(w=n.find(I=>I.lang!=="en"&&I.lang!=="eng"&&I.lang!=="qaa")),w&&(console.log("[Molotov Panel] Switching audio to:",w.lang),t.setCurrentTrack(w))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),s=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let m=this._player.duration(),w=s*m;this._player.seek(w)}}else if(this._duration){let f=this.shadowRoot.querySelector("video");f&&(f.currentTime=s*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${n}:${s.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,s=!e&&!n;return P`
      ${t?P`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${s?this._renderChannelList():""}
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),s=this._formatClockTime(t.end),f=Date.now(),m=t.start<=f&&t.end>f,w=t.end<=f;return P`
      <div
        class="tonight-program ${m?"live":""} ${w?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${I=>this._activateOnKey(I,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?P`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${I=>I.target.style.display=""} @error=${I=>I.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${s}
            ${m?P`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?P`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let s=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:s,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let f=Date.now();this._isLive=t.start<=f&&t.end>f,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let m=this._buildPlayMediaId(s);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:m,media_content_type:"video"})}catch(m){console.error("[Molotov Panel] Play tonight program failed:",m),this._playerError=m.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],s=this._recordingEpisodes[e]||[],f=this._loadingRecordingEpisodes[e],m=this._recordingEpisodes[e]!==void 0,w=!t.isFolder||m&&s.length<=1;return P`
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
                ${f?P`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map(I=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(I,t.title)}
                          @keydown=${G=>this._activateOnKey(G,()=>this._playRecordingEpisode(I,t.title))}
                        >
                          ${I.thumbnail?P`<img class="episode-thumb" src=${I.thumbnail} loading="lazy" @load=${G=>G.target.style.display=""} @error=${G=>G.target.style.display="none"} />`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=this._resultEpisodes[e]||[],f=this._loadingEpisodes[e];return P`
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
          ${t.thumbnail?P`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${m=>m.target.style.display=""} @error=${m=>m.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?P`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?P`
              <div class="episodes-list">
                ${f?P`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map(m=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(m,t.title)}
                          @keydown=${w=>this._activateOnKey(w,()=>this._playEpisode(m,t.title))}
                        >
                          ${m.thumbnail?P`<img class="episode-thumb" src=${m.thumbnail} loading="lazy" @load=${w=>w.target.style.display=""} @error=${w=>w.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${m.title}</div>
                            ${m.description?P`<div class="episode-desc">${m.description}</div>`:""}
                          </div>
                        </div>
                      `):P`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",s=e?.end?this._formatClockTime(e.end):"",f=n&&s?`${n} - ${s}`:"",m=this._expandedChannels[t.id],w=this._channelPrograms[t.id]||[],I=this._loadingPrograms[t.id];return P`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${G=>G.target.style.display=""} @error=${G=>G.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${G=>this._activateOnKey(G,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${f?P`<span class="program-time">(${f})</span>`:""}
              </div>
              ${e?.description?P`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${m?"expanded":""}"
              @click=${G=>this._toggleChannelExpand(G,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${m?P`
              <div class="replay-list">
                ${I?P`<div class="replay-loading">Chargement...</div>`:w.length>0?w.map(G=>P`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(G)}
                          @keydown=${Q=>this._activateOnKey(Q,()=>this._playReplay(G))}
                        >
                          ${G.thumbnail?P`<img class="replay-thumb" src=${G.thumbnail} loading="lazy" @load=${Q=>Q.target.style.display=""} @error=${Q=>Q.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${G.title}</span>
                            ${G.description?P`<span class="replay-item-desc">${G.description}</span>`:""}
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
                                  ${this._audioTracks.map(s=>P`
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
                                  ${this._textTracks.map(s=>P`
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
        ${t.map(([e,n])=>{let s=e===this._focusedCastHost,f=n.title||e,m=n.state==="playing";return P`
            <div
              class="cast-chip ${s?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${w=>this._activateOnKey(w,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${m?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${f}</span>
              <span class="chip-stop" @click=${w=>this._stopSpecificCast(w,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let s=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:s}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(f){console.error("[Molotov Panel] Focus cast failed:",f)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let f=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:f}),await new Promise(m=>setTimeout(m,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(m){console.error("[Molotov Panel] Stop specific cast failed:",m)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let s=t.currentTarget.getBoundingClientRect(),m=(t.clientX-s.left)/s.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:m}),this._setCastPosition(m)}catch(w){console.error("[Molotov Panel] Seek failed:",w)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(s){console.error("[Molotov Panel] Volume change failed:",s)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",fi);console.log(`[Molotov Panel] Registered - v${Ni}`);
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
