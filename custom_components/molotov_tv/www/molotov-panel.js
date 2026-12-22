var Zn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ve=(v,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;v.removeChild(t),t=n}};var kt=`{{lit-${String(Math.random()).slice(2)}}}`,ti=`<!--${kt}-->`,mi=new RegExp(`${kt}|${ti}`),Re="$lit$",xe=class{constructor(t,e){this.parts=[],this.element=e;let n=[],s=[],f=document.createTreeWalker(e.content,133,null,!1),b=0,w=-1,I=0,{strings:G,values:{length:J}}=t;for(;I<J;){let q=f.nextNode();if(q===null){f.currentNode=s.pop();continue}if(w++,q.nodeType===1){if(q.hasAttributes()){let rt=q.attributes,{length:st}=rt,ot=0;for(let ut=0;ut<st;ut++)yi(rt[ut].name,Re)&&ot++;for(;ot-- >0;){let ut=G[I],Yt=kn.exec(ut)[2],St=Yt.toLowerCase()+Re,bt=q.getAttribute(St);q.removeAttribute(St);let at=bt.split(mi);this.parts.push({type:"attribute",index:w,name:Yt,strings:at}),I+=at.length-1}}q.tagName==="TEMPLATE"&&(s.push(q),f.currentNode=q.content)}else if(q.nodeType===3){let rt=q.data;if(rt.indexOf(kt)>=0){let st=q.parentNode,ot=rt.split(mi),ut=ot.length-1;for(let Yt=0;Yt<ut;Yt++){let St,bt=ot[Yt];if(bt==="")St=Ot();else{let at=kn.exec(bt);at!==null&&yi(at[2],Re)&&(bt=bt.slice(0,at.index)+at[1]+at[2].slice(0,-Re.length)+at[3]),St=document.createTextNode(bt)}st.insertBefore(St,q),this.parts.push({type:"node",index:++w})}ot[ut]===""?(st.insertBefore(Ot(),q),n.push(q)):q.data=ot[ut],I+=ut}}else if(q.nodeType===8)if(q.data===kt){let rt=q.parentNode;(q.previousSibling===null||w===b)&&(w++,rt.insertBefore(Ot(),q)),b=w,this.parts.push({type:"node",index:w}),q.nextSibling===null?q.data="":(n.push(q),w--),I++}else{let rt=-1;for(;(rt=q.data.indexOf(kt,rt+1))!==-1;)this.parts.push({type:"node",index:-1}),I++}}for(let q of n)q.parentNode.removeChild(q)}},yi=(v,t)=>{let e=v.length-t.length;return e>=0&&v.slice(e)===t},Qe=v=>v.index!==-1,Ot=()=>document.createComment(""),kn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ei=133;function ni(v,t){let{element:{content:e},parts:n}=v,s=document.createTreeWalker(e,ei,null,!1),f=Ze(n),b=n[f],w=-1,I=0,G=[],J=null;for(;s.nextNode();){w++;let q=s.currentNode;for(q.previousSibling===J&&(J=null),t.has(q)&&(G.push(q),J===null&&(J=q)),J!==null&&I++;b!==void 0&&b.index===w;)b.index=J!==null?-1:b.index-I,f=Ze(n,f),b=n[f]}G.forEach(q=>q.parentNode.removeChild(q))}var Li=v=>{let t=v.nodeType===11?0:1,e=document.createTreeWalker(v,ei,null,!1);for(;e.nextNode();)t++;return t},Ze=(v,t=-1)=>{for(let e=t+1;e<v.length;e++){let n=v[e];if(Qe(n))return e}return-1};function bi(v,t,e=null){let{element:{content:n},parts:s}=v;if(e==null){n.appendChild(t);return}let f=document.createTreeWalker(n,ei,null,!1),b=Ze(s),w=0,I=-1;for(;f.nextNode();)for(I++,f.currentNode===e&&(w=Li(t),e.parentNode.insertBefore(t,e));b!==-1&&s[b].index===I;){if(w>0){for(;b!==-1;)s[b].index+=w,b=Ze(s,b);return}b=Ze(s,b)}}var Ui=new WeakMap;var Se=v=>typeof v=="function"&&Ui.has(v);var xt={},En={};var ce=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Zn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,s=document.createTreeWalker(t,133,null,!1),f=0,b=0,w,I=s.nextNode();for(;f<n.length;){if(w=n[f],!Qe(w)){this.__parts.push(void 0),f++;continue}for(;b<w.index;)b++,I.nodeName==="TEMPLATE"&&(e.push(I),s.currentNode=I.content),(I=s.nextNode())===null&&(s.currentNode=e.pop(),I=s.nextNode());if(w.type==="node"){let G=this.processor.handleTextExpression(this.options);G.insertAfterNode(I.previousSibling),this.__parts.push(G)}else this.__parts.push(...this.processor.handleAttributeExpressions(I,w.name,w.strings,this.options));f++}return Zn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var vi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:v=>v}),Fi=` ${kt} `,Kt=class{constructor(t,e,n,s){this.strings=t,this.values=e,this.type=n,this.processor=s}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let s=0;s<t;s++){let f=this.strings[s],b=f.lastIndexOf("<!--");n=(b>-1||n)&&f.indexOf("-->",b+1)===-1;let w=kn.exec(f);w===null?e+=f+(n?Fi:ti):e+=f.substr(0,w.index)+w[1]+w[2]+Re+w[3]+kt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return vi!==void 0&&(e=vi.createHTML(e)),t.innerHTML=e,t}};var An=v=>v===null||!(typeof v=="object"||typeof v=="function"),Tn=v=>Array.isArray(v)||!!(v&&v[Symbol.iterator]),$e=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let s=0;s<n.length-1;s++)this.parts[s]=this._createPart()}_createPart(){return new tn(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let f=n[0].value;if(typeof f=="symbol")return String(f);if(typeof f=="string"||!Tn(f))return f}let s="";for(let f=0;f<e;f++){s+=t[f];let b=n[f];if(b!==void 0){let w=b.value;if(An(w)||!Tn(w))s+=typeof w=="string"?w:String(w);else for(let I of w)s+=typeof I=="string"?I:String(I)}}return s+=t[e],s}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},tn=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==xt&&(!An(t)||t!==this.value)&&(this.value=t,Se(t)||(this.committer.dirty=!0))}commit(){for(;Se(this.value);){let t=this.value;this.value=xt,t(this)}this.value!==xt&&this.committer.commit()}},we=class v{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ot()),this.endNode=t.appendChild(Ot())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ot()),t.__insert(this.endNode=Ot())}insertAfterPart(t){t.__insert(this.startNode=Ot()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Se(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}let t=this.__pendingValue;t!==xt&&(An(t)?t!==this.value&&this.__commitText(t):t instanceof Kt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Tn(t)?this.__commitIterable(t):t===En?(this.value=En,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ce&&this.value.template===e)this.value.update(t.values);else{let n=new ce(e,t.processor,this.options),s=n._clone();n.update(t.values),this.__commitNode(s),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,s;for(let f of t)s=e[n],s===void 0&&(s=new v(this.options),e.push(s),n===0?s.appendIntoPart(this):s.insertAfterPart(e[n-1])),s.setValue(f),s.commit(),n++;n<e.length&&(e.length=n,this.clear(s&&s.endNode))}clear(t=this.startNode){ve(this.startNode.parentNode,t.nextSibling,this.endNode)}},en=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Se(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}if(this.__pendingValue===xt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=xt}},nn=class extends $e{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Pn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Pn=class extends tn{},xi=!1;(()=>{try{let v={get capture(){return xi=!0,!1}};window.addEventListener("test",v,v),window.removeEventListener("test",v,v)}catch{}})();var sn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=s=>this.handleEvent(s)}setValue(t){this.__pendingValue=t}commit(){for(;Se(this.__pendingValue);){let f=this.__pendingValue;this.__pendingValue=xt,f(this)}if(this.__pendingValue===xt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),s=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=Bi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=xt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Bi=v=>v&&(xi?{capture:v.capture,passive:v.passive,once:v.once}:v.capture);function ii(v){let t=ke.get(v.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},ke.set(v.type,t));let e=t.stringsArray.get(v.strings);if(e!==void 0)return e;let n=v.strings.join(kt);return e=t.keyString.get(n),e===void 0&&(e=new xe(v,v.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(v.strings,e),e}var ke=new Map;var de=new WeakMap,si=(v,t,e)=>{let n=de.get(t);n===void 0&&(ve(t,t.firstChild),de.set(t,n=new we(Object.assign({templateFactory:ii},e))),n.appendInto(t)),n.setValue(v),n.commit()};var In=class{handleAttributeExpressions(t,e,n,s){let f=e[0];return f==="."?new nn(t,e.slice(1),n).parts:f==="@"?[new sn(t,e.slice(1),s.eventContext)]:f==="?"?[new en(t,e.slice(1),n)]:new $e(t,e,n).parts}handleTextExpression(t){return new we(t)}},ri=new In;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var A=(v,...t)=>new Kt(v,t,"html",ri);var wi=(v,t)=>`${v}--${t}`,Cn=!0;typeof window.ShadyCSS>"u"?Cn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Cn=!1);var zi=v=>t=>{let e=wi(t.type,v),n=ke.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},ke.set(e,n));let s=n.stringsArray.get(t.strings);if(s!==void 0)return s;let f=t.strings.join(kt);if(s=n.keyString.get(f),s===void 0){let b=t.getTemplateElement();Cn&&window.ShadyCSS.prepareTemplateDom(b,v),s=new xe(t,b),n.keyString.set(f,s)}return n.stringsArray.set(t.strings,s),s},Gi=["html","svg"],qi=v=>{Gi.forEach(t=>{let e=ke.get(wi(t,v));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:s}}=n,f=new Set;Array.from(s.querySelectorAll("style")).forEach(b=>{f.add(b)}),ni(n,f)})})},ki=new Set,Vi=(v,t,e)=>{ki.add(v);let n=e?e.element:document.createElement("template"),s=t.querySelectorAll("style"),{length:f}=s;if(f===0){window.ShadyCSS.prepareTemplateStyles(n,v);return}let b=document.createElement("style");for(let G=0;G<f;G++){let J=s[G];J.parentNode.removeChild(J),b.textContent+=J.textContent}qi(v);let w=n.content;e?bi(e,b,w.firstChild):w.insertBefore(b,w.firstChild),window.ShadyCSS.prepareTemplateStyles(n,v);let I=w.querySelector("style");if(window.ShadyCSS.nativeShadow&&I!==null)t.insertBefore(I.cloneNode(!0),t.firstChild);else if(e){w.insertBefore(b,w.firstChild);let G=new Set;G.add(b),ni(e,G)}},Ei=(v,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,s=de.has(t),f=Cn&&t.nodeType===11&&!!t.host,b=f&&!ki.has(n),w=b?document.createDocumentFragment():t;if(si(v,w,Object.assign({templateFactory:zi(n)},e)),b){let I=de.get(w);de.delete(w);let G=I.value instanceof ce?I.value.template:void 0;Vi(n,w,G),ve(t,t.firstChild),t.appendChild(w),de.set(t,I)}!s&&f&&window.ShadyCSS.styleElement(t.host)};var Ti;window.JSCompiler_renameProperty=(v,t)=>v;var ui={toAttribute(v,t){switch(t){case Boolean:return v?"":null;case Object:case Array:return v==null?v:JSON.stringify(v)}return v},fromAttribute(v,t){switch(t){case Boolean:return v!==null;case Number:return v===null?null:Number(v);case Object:case Array:return JSON.parse(v)}return v}},Pi=(v,t)=>t!==v&&(t===t||v===v),oi={attribute:!0,type:String,converter:ui,reflect:!1,hasChanged:Pi},ai=1,li=4,ci=8,di=16,hi="finalized",Ne=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let s=this._attributeNameForProperty(n,e);s!==void 0&&(this._attributeToPropertyMap.set(s,n),t.push(s))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=oi){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Object.defineProperty(this.prototype,t,s)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(s){let f=this[t];this[e]=s,this.requestUpdateInternal(t,f,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||oi}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(hi)||t.finalize(),this[hi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let s of n)this.createProperty(s,e[s])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Pi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,s=e.converter||ui,f=typeof s=="function"?s:s.fromAttribute;return f?f(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,s=e.converter;return(s&&s.toAttribute||ui.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=oi){let s=this.constructor,f=s._attributeNameForProperty(t,n);if(f!==void 0){let b=s._propertyValueToAttribute(e,n);if(b===void 0)return;this._updateState=this._updateState|ci,b==null?this.removeAttribute(f):this.setAttribute(f,b),this._updateState=this._updateState&~ci}}_attributeToProperty(t,e){if(this._updateState&ci)return;let n=this.constructor,s=n._attributeToPropertyMap.get(t);if(s!==void 0){let f=n.getPropertyOptions(s);this._updateState=this._updateState|di,this[s]=n._propertyValueFromAttribute(e,f),this._updateState=this._updateState&~di}}requestUpdateInternal(t,e,n){let s=!0;if(t!==void 0){let f=this.constructor;n=n||f.getPropertyOptions(t),f._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&di)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):s=!1}!this._hasRequestedUpdate&&s&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|li;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&li}get hasUpdated(){return this._updateState&ai}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&ai||(this._updateState=this._updateState|ai,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~li}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ti=hi;Ne[Ti]=!0;var Ai=Element.prototype,Vs=Ai.msMatchesSelector||Ai.webkitMatchesSelector;var Mn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pi=Symbol(),rn=class{constructor(t,e){if(e!==pi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Mn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ii=v=>new rn(String(v),pi),Hi=v=>{if(v instanceof rn)return v.cssText;if(typeof v=="number")return v;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${v}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ci=(v,...t)=>{let e=t.reduce((n,s,f)=>n+Hi(s)+v[f+1],v[0]);return new rn(e,pi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Mi={},Ee=class extends Ne{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(f,b)=>f.reduceRight((w,I)=>Array.isArray(I)?e(I,w):(w.add(I),w),b),n=e(t,new Set),s=[];n.forEach(f=>s.unshift(f)),this._styles=s}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Mn){let n=Array.prototype.slice.call(e.cssRules).reduce((s,f)=>s+f.cssText,"");return Ii(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Mn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Mi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let s=document.createElement("style");s.textContent=n.cssText,this.renderRoot.appendChild(s)}))}render(){return Mi}};Ee.finalized=!0;Ee.render=Ei;Ee.shadowRootOptions={mode:"open"};var U=(()=>{function lt(i,d){let c=[],r=0;for(;r<i.length;){if(!i[r]){r++;continue}let o=r,p=r+1;for(;p<i.length&&p-o<=d+1;)i[p]&&(o=p),p++;c.push([r,o]),r=o+1}return c}function Un(i,d,c){let r=0;for(let _ of i)_&&r++;if(!(c>0)||r*2<i.length)return null;let o=lt(i,3).filter(_=>(_[1]-_[0]+1)*c>=60),p=[];for(let _=0;_+1<o.length;_++){let S=o[_],k=o[_+1],R=d+(S[1]+1)*c,E=d+k[0]*c,M=0;for(let N=S[1]+1;N<k[0];N++)i[N]&&M++;E-R>=150&&E-R<=800&&M*2<k[0]-S[1]-1&&p.push([R,E])}return p}function Xt(i,d,c){let r=new Array(i.length).fill(!1);for(let o=0;o<i.length;o++){if(!c[o])continue;let p=[];for(let _=Math.max(0,o-2);_<=Math.min(i.length-1,o+2);_++)c[_]&&p.push(i[_]);p.sort((_,S)=>_-S),r[o]=p[p.length>>1]<.5*d}return r}function Te(i){let d=new Array(i.length).fill(!1);for(let c of lt(i,0))if(c[1]-c[0]+1>=5)for(let r=c[0];r<=c[1];r++)d[r]=!0;return d}function Oe(i,d,c,r,o){let p=Te(i),_=(M,N)=>{if(M<0||N>p.length)return!1;let F=0;for(let it=M;it<N;it++)p[it]||F++;return F>=8},S=M=>{let N=(M[1]+1-M[0])*d;return _(M[0]-15,M[0])&&_(M[1]+1,M[1]+1+15)&&N>=150&&N<=1200},k=lt(p,7);if(!c||!r)return k.filter(S);let R=o?k.filter(M=>M[1]-M[0]+1>=10):k,E=[];for(let M of on(R,c,r,d)){let N=R.filter(F=>F[0]>=M[0]&&F[1]<=M[1]);if(S(M)&&(!o||N.length===1||N.some(S)))E.push(M);else for(let F of N)S(F)&&E.push([F[0],F[1]])}return E}function on(i,d,c,r){let o=[];for(let p of i){let _=o[o.length-1];_&&(p[1]+1-_[0])*r<=1200&&Dn(_[1]+1,p[0],d,c)?_[1]=p[1]:o.push([p[0],p[1]])}return o}function Dn(i,d,c,r){let o=0;for(let p=i;p<d;p++)(c[p]||r[p])&&o++;return d-i<=29&&o>=d-i-7&&an(c,i,d)<=10&&an(r,i,d)<=12}function an(i,d,c){let r=0,o=0;for(let p=d;p<c;p++)r=i[p]?r+1:0,o=Math.max(o,r);return o}function ln(i,d,c,r){let o=i,p=r?i.map((E,M)=>!E&&r[M]):null,_=r?i.map((E,M)=>E&&!r[M]):null,S=Oe(o,c,_,p,!0);if(r){o=new Array(i.length).fill(!1);let E=new Array(i.length).fill(!1);for(let M of S)for(let N=M[0];N<=M[1];N++)o[N]=i[N]&&r[N],E[N]=i[N]&&!r[N];S=Oe(o,c,E,p)}let k=Te(o),R=r?Bn(i,r,S,d,c):[];return S.map(E=>{let M=lt(k.slice(E[0],E[1]+1),0),N=cn(r?dn(M,E[0],i,r):M);return[d+(E[0]+N[0])*c,d+(E[0]+N[1]+1)*c]}).concat(R)}function cn(i){let d=0,c=i.length-1;for(;c>d&&i[c][1]-i[c][0]+1<10;)c--;for(;d<c&&i[d][1]-i[d][0]+1<10;)d++;return[i[d][0],i[c][1]]}function dn(i,d,c,r){let o=[];for(let p of i){let _=o[o.length-1];_&&!Fn(d+_[1]+1,d+p[0],c,r)?_[1]=p[1]:o.push([p[0],p[1]])}return o}function Fn(i,d,c,r){let o=0;for(let p=i;p<d;p++)if(!c[p]&&!r[p]||(o=r[p]?0:o+1,o>=5))return!0;return!1}function Bn(i,d,c,r,o){let p=Te(i),_=(k,R)=>{if(k<0||R>p.length)return!1;let E=0;for(let M=k;M<R;M++)p[M]||E++;return E>=12},S=[];for(let k of Oe(d,o)){if(c.some(F=>F[0]<=k[1]&&k[0]<=F[1]))continue;let R=0;for(let F=k[0];F<=k[1];F++)i[F]&&R++;if(R<.5*(k[1]-k[0]+1))continue;let E=-1,M=-1;for(let F=k[0];F<=k[1];F++)p[F]&&(E<0&&(E=F),M=F+1);if(E<0||(M-E)*o<150||!_(E-15,E)||!_(M,M+15))continue;let N=cn(dn(lt(p.slice(k[0],k[1]+1),0),k[0],i,d));S.push([r+(k[0]+N[0])*o,r+(k[0]+N[1]+1)*o])}return S}function jn(i,d){if(i===null)return d||[];if(d===null)return i;let c=[];for(let r of i)for(let o of d){let p=Math.max(r[0],o[0]),_=Math.min(r[1],o[1]);_-p<60||c.push([Math.abs(r[0]-o[0])<=90?o[0]:p,Math.abs(r[1]-o[1])<=90?o[1]:_])}return c}function un(i,d,c){let r=Math.floor(d*.22),o=Math.floor(c*.22),p=r-1,_=o-1,S=p*_,k=[[0,0],[d-r,0],[0,c-o],[d-r,c-o]],R=k.map(()=>new Uint8Array(S>0?i*S:0)),E=new Array(i).fill(!1),M=-1;function N(O,Q){if(!(S<=0||O<0||O>=i||Q.length<d*c)){for(let a=0;a<k.length;a++){let l=k[a][0],u=k[a][1],m=R[a],h=O*S;for(let y=0;y<_;y++){let g=(u+y)*d+l;for(let x=0;x<p;x++){let T=Q[g];m[h++]=Math.min(255,Math.abs(Q[g+1]-T)+Math.abs(Q[g+d]-T)),g++}}}E[O]=!0}}function F(O,Q,a){let l=R[O],u=new Uint8Array(S);for(let g=0;g<S;g++){a.fill(0);for(let P of Q)a[l[P*S+g]]++;let x=0,T=0;for(;x+a[T]<=Q.length>>1;)x+=a[T++];u[g]=T}let m=Math.max(1,Array.from(u).sort((g,x)=>g-x)[Math.floor(S*.92)]),h=[],y=0;for(let g=0;g<S;g++)u[g]>=m&&(h.push(g),y+=u[g]);return h.length===0?null:{corner:O,median:u,mask:h,strength:y/h.length,whole:y}}function it(O,Q,a,l){let u=null;for(let m=O;m<Q;m++){let h=F(m,a,l);h!==null&&(u===null||h.strength>u.strength)&&(u=h)}return u}function tt(O,Q){let a=R[O.corner],l=new Float64Array(i),u=[];for(let m of Q){let h=m*S,y=0;for(let g of O.mask)y+=Math.min(a[h+g],O.median[g]);l[m]=y/O.whole,u.push(l[m])}return u.sort((m,h)=>m-h),O.score=l,O.usual=u[u.length>>1],O}function le(){let O=[];for(let y=0;y<i;y++)E[y]&&O.push(y);if(S<=0||O.length<30)return null;let Q=new Int32Array(256),a=y=>y!==null&&y.strength>=25?y:null,l=y=>y!==null&&y.strength>=30?y:null,u=it(2,R.length,O,Q),m=M<0?a(it(0,2,O,Q)):M<2?F(M,O,Q):null,h=m!==null?m:M<0?a(u):F(M,O,Q);return h===null?null:(M=h.corner,tt(h,O),h.lower=m!==null&&l(u)!==null?tt(u,O):null,h)}function Ye(O){let Q=k[O.corner][0],a=k[O.corner][1];return{width:d,points:O.mask.map(l=>(a+Math.floor(l/p))*d+Q+l%p),pattern:O.mask.map(l=>O.median[l]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?Ye(O.lower):null,channel:O.corner<2}}function Xe(){let O=le();return O===null?null:Ye(O)}function Jn(){let O=le();return O===null?null:Xt(O.score,O.usual,E)}function Qn(){let O=le();if(O===null)return null;let Q=Xt(O.score,O.usual,E),a=O.lower;return{strong:Yn(Ye(O)),each:E.map((l,u)=>l?[O.score[u]/O.usual,a?a.score[u]/a.usual:null,Q[u]]:null)}}return{add:N,logo:Xe,gone:Jn,pictures:Qn,breaks:(O,Q)=>{let a=le();if(a===null)return null;let l=a.lower?Xt(a.lower.score,a.lower.usual,E):null;return ln(Xt(a.score,a.usual,E),O,Q,l)}}}function hn(i){return i.lower?Object.assign({},i,{lower:null}):i}function zn(i,d,c){let r=0;for(let o of d)pn(i,o)>=.5*i.usual&&r++;return r>=c*d.length}function pn(i,d){let c=0;for(let r=0;r<i.points.length;r++){let o=i.points[r],p=d[o];c+=Math.min(Math.abs(d[o+1]-p)+Math.abs(d[o+i.width]-p),i.pattern[r])}return c/i.whole}function Gn(i){let d=String(i).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let c of d){let r;try{r=atob(c)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let o=p=>{if(p<0||p>=r.length)throw new RangeError("short");return r.charCodeAt(p)};try{if(o(13)===5&&!(o(18)&128))return(o(19)&128)!==0;for(let p=16;p+4<=r.length;p++){if(r.substr(p,4)!=="CUEI"||o(p-2)!==2)continue;let _=p+8;if(o(_)&128)continue;_++;let S=o(_);_++,S&128||(_+=1+6*o(_)),S&64&&(_+=5),_+=2+o(_+1);let k=o(_);if([34,48,50,52,54].indexOf(k)>=0)return!0;if([35,49,51,53,55].indexOf(k)>=0)return!1}}catch{return null}return null}return null}function Le(i){let d=[];if(i.some(c=>c.signalled))for(let c of i)for(let r of c.marks){if(!r.opens)continue;let o=null;if(r.duration!==null)o=r.at+r.duration;else{let p=c.marks.filter(_=>_.at>r.at).map(_=>_.at);o=p.length>0?Math.min.apply(null,p):c.end}o!==null&&o>r.at&&d.push([r.at,o])}else{let c=r=>r.end-r.start;for(let r=1;r+1<i.length;r++){let o=i[r-1],p=i[r],_=i[r+1];if(o.end===null||p.end===null||_.end===null)continue;c(p)<10&&c(o)>=60&&c(o)<=420&&c(_)>=60&&c(_)<=420&&d.push([o.start,_.end])}if(d.length>0)for(let r=1;r+1<i.length;r++){let o=i[r-1],p=i[r],_=i[r+1];if(o.end===null||p.end===null)continue;c(p)>=60&&c(p)<=420&&c(o)>420&&(_.end===null||c(_)>420)&&d.push([p.start,p.end])}}return ct(d,10)}function ct(i,d){let c=[];for(let r of i.slice().sort((o,p)=>o[0]-p[0])){let o=c[c.length-1];o&&r[0]-o[1]<=d?o[1]=Math.max(o[1],r[1]):c.push([r[0],r[1]])}return c}let ht={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},V=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},ht),Ut=10,Jt=20,Pt=10,pt=.05,ue=.01,At=.1,dt=.2,Qt=6,fn=90,Dt=60,ft=100,Zt=3,It=.25,Ct=.7,Mt=5,_n=40,te=2,ee=24,Ue=3,Ft=2,ne=.4,Rt=16,De=4,Z=15,Pe=5,Ae=3,he=.02,Fe=.1,pe=32,_t=60,Et=2,gt=5,Ie=.5,gn=.09,$t=.05,ie=1,wt=10,Nt=90,Be=2,Bt=4,fe=180,je=20,vt=24,jt=4,se=3,_e=.5,re=60,ge=20,mt=27,me=65536,ye=1e4;function Ce(i,d){return String.fromCharCode(i[d+4],i[d+5],i[d+6],i[d+7])}function zt(i){let d=new DataView(i.buffer,i.byteOffset,i.byteLength),c=0;for(;i.length-c>=8;){let r=d.getUint32(c);if(r<8||c+r>me)return null;if(Ce(i,c)==="moof")return c+r;c+=r}return null}function oe(i,d,c,r){let o=[],p=c;for(;r-p>=8;){let _=d.getUint32(p);if(_<8||_>r-p)break;o.push({type:Ce(i,p),from:p+8,to:p+_}),p+=_}return o}function Me(i){let d=zt(i);if(d===null||d>i.length)return null;let c=new DataView(i.buffer,i.byteOffset,i.byteLength),r=oe(i,c,0,d).pop();if(!r||r.type!=="moof")return null;let o=oe(i,c,r.from,r.to).filter(S=>S.type==="traf")[0];if(!o)return null;let p=[],_=-1;for(let S of oe(i,c,o.from,o.to)){if(S.type!=="tfhd"&&S.type!=="trun")continue;let k=S.from;if(S.to-k<8)return null;let R=c.getUint32(k)&16777215;if(S.type==="tfhd"){let E=k+8;if(R&1&&(E+=8),R&2&&(E+=4),R&8&&(E+=4),R&16){if(E+4>S.to)return null;_=c.getUint32(E)}}else{let E=c.getUint32(k+4),M=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,N=k+8+(R&1?4:0)+(R&4?4:0);if(E>ye-p.length||N+E*M>S.to||!(R&512)&&_<0)return null;for(let F=0;F<E;F++)p.push(R&512?c.getUint32(N+(R&256?4:0)):_),N+=M}}return p}function Tt(i,d,c,r){let o=[],p=0,_=0;for(let S=0;S<i.length;S++){let k=i[S];if(k>=0&&k<r.tiny){p++,_+=k;continue}p>=Ut&&p<=Jt&&_<=r.mean*p&&k>r.key&&o.push(d+S*c),p=0,_=0}return o}function ae(i,d,c){let r=0,o=0;for(let k=i.length-1;k>=0&&i[k]<c.tiny;k--)r++,o+=i[k];let p=0,_=0;for(let k=1;k<i.length&&i[k]<c.tiny;k++)p++,_+=i[k];let S=i[0]<c.key/Pt&&p<Ut&&i[1+p]>c.key;return{tail:r,tailBytes:o,head:S?p:-1,headBytes:_,frame:d}}function ze(i,d,c,r){if(i.tail<1||d.head<0)return null;let o=i.tail+1+d.head;return o<Ut||o>Jt||i.tailBytes+d.headBytes>r.mean*(o-1)?null:c+(1+d.head)*d.frame}function Ge(i,d){let c={time:i.time,end:i.time+i.duration,height:i.height,ends:[],edges:null};if(d===null)return c;let r=i.duration/d.length;return r>=ue&&r<=At&&(c.ends=Tt(d,i.time,r,ht[i.height]),c.edges=ae(d,r,ht[i.height])),c}function qe(i,d){let c=[];for(let o of i)c.push(...o.ends);if(!d)return c;let r=i.slice().sort((o,p)=>o.height-p.height||o.time-p.time);for(let o=1;o<r.length;o++){let p=r[o-1],_=r[o];if(p.height!==_.height||Math.abs(_.time-p.end)>pt||p.edges===null||_.edges===null)continue;let S=ze(p.edges,_.edges,_.time,ht[_.height]);S!==null&&c.push(S)}return c}function mn(i){let d=[];for(let r of i.slice().sort((o,p)=>o-p)){let o=d[d.length-1];o&&r-o[o.length-1]<=dt||(o&&r-o[o.length-1]<=Dt?o.push(r):d.push([r]))}let c=[];for(let r=0;r<d.length;r++){let o=d[r],p=d[r+1],_=c[c.length-1];_&&!(_.length>=Zt&&o[0]-_[_.length-1]<=ft)&&(_=null),_&&o.length>=Zt?_.push(...o):_&&p&&p.length>=Zt&&p[0]-o[o.length-1]<=ft?(_.push(...o,...p),r++):c.push(o)}return c.filter(r=>r.length>=Qt&&r[r.length-1]-r[0]>=fn).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function qn(i,d){let c=d.filter(r=>r[0]<i[1]&&r[1]>i[1])[0];return c?[i[0],c[1]]:i}function Vn(i,d){let c=d.filter(r=>r.first!==void 0&&r[0]<i[1]&&r[1]>i[0]).map(r=>r.first);return c.length>0?Math.max(i[0],Math.min.apply(null,c)):i[0]}function Gt(i,d){return d.filter(c=>c[0]<i[1]&&c[1]>i[1]).reduce((c,r)=>Math.max(c,r[1]),i[1])}function qt(i,d,c){let r=c>0?d:d-Mt+1;if(r<0||r+Mt>i.length)return null;let o=i.slice(r,r+Mt);if(o.some(_=>_[1]===null))return null;let p=_=>_[2]===null||c>0&&_[2]<.5?_[1]:(_[1]+_[2])/2;return p(i[d])>=.5&&o.map(p).sort((_,S)=>_-S)[Mt>>1]>=Ct}function Vt(i,d){let c=d.filter(R=>R[1]!==null&&R[0]>=i[0]&&R[0]<=i[1]),r=c.filter(R=>R[3]).map(R=>R[0]-i[0]).concat([1/0])[0],o=null;for(let R=d.findIndex(E=>E[0]>=i[0])-1;R>=0;R--){let E=qt(d,R,-1);if(E===null)break;if(E){o=d[R+1][0];break}}let p=null,_=d.findIndex(R=>R[0]>i[0]),S=d.findIndex(R=>R[0]>i[1]),k=S>0?qt(d,S,1):null;for(;k===!1;)k=qt(d,++S,1);if(k){let R=F=>F[2]===null?F[1]:Math.max(F[1],F[2]),E=F=>F>_&&d[F][1]!==null&&R(d[F])>=ne,M=1,N=-1;for(;;){if(E(S-1)){S--;continue}let F=0;for(let tt=2;tt<=Ft+2&&F===0;tt++)S-tt<=_||d.slice(S-tt,S).some(le=>le[1]===null)||(R(d[S-tt])>=(tt>Ft+1?Ct:.5)||tt<=Ft+1&&E(S-tt)&&E(S-tt-1)&&d[S][0]-d[S-tt-1][0]<=Rt)&&(F=tt);if(F!==0){S-=F;continue}let it=M-- >0?Ve(d,S,_):S;if(it===S)break;N=S,S=it}N>=0&&d[S-1][1]===null&&(S=N),d[S-1][1]!==null&&(p=d[S-1][0])}return{from:o,to:p,gone:c.filter(R=>R[3]).length/Math.max(1,c.length),seen:c.length,away:r}}function Ve(i,d,c){let r=o=>i[o][1]!==null&&i[o+1][1]!==null&&i[o][3]&&i[o+1][3]&&Math.abs(i[o][1]-i[o+1][1])<=he&&i[o+1][0]-i[o][0]<=Pe;for(let o=d-1;o>=Math.max(d-1-Ae,c+1);o--){if(i[o][1]===null)return d;let p=o;for(;p-1>c&&r(p-1);)p--;let _=o-p+1;if(_>Z||p-1===c&&r(c))return d;if(_>=De&&i[p][1]>=Fe)return i[p-1][1]!==null?p:d}return d}function Ht(i){let d=[];for(let c of i.slice().sort((r,o)=>r-o))(d.length===0||c-d[d.length-1]>dt)&&d.push(c);return d}function K(i){for(let d of[1,2]){let c=i-d*Ie,r=Math.round(c/gt),o=c-r*gt;if(r>=d&&r*gt<=d*pe&&o>=-gn&&o<=$t)return!0}return!1}function nt(i,d,c,r){let o=i[d][0],p=i[c][0],_=-1;for(;_+1<r.length&&r[_+1]<=o+ie;)_++;let S=r.findIndex(E=>E>p+wt);if(_<0||S<0||!r.some(E=>E>o+wt&&E<p+ie))return!1;for(let E=_+1;E<=S;E++)if(!K(r[E]-r[E-1]))return!1;let k=null,R=p;for(let E=c+1;E<i.length&&i[E][1]!==null&&i[E][3];E++)k===null&&(k=i[E][0]),R=i[E][0];return k!==null&&R-p>=_t&&r.filter(E=>E>k+wt&&E<=R+ie).length>=Et}function Wt(i,d,c,r){let o=i.filter(E=>E[0]>=d&&E[0]<=c),p=Ht(r),_=0,S=null,k=null,R=()=>{S!==null&&o[k][0]-o[S][0]>_&&!nt(o,S,k,p)&&(_=o[k][0]-o[S][0]),S=null};return o.forEach((E,M)=>{E[1]!==null&&(E[3]?R():(S===null&&(S=M),k=M))}),R(),_}function Hn(i,d,c,r,o,p){let _=[];for(let S of i){let k=p&&c!==null?Vt(S,c):null,R=k===null?null:o&&k.from!==null?k.from:S[0],E=k===null?null:wn(k,r,o);if(k!==null&&Ke(k)&&E!==null&&E>R)Wt(c,R,E,[])<=pe&&_.push(Object.assign([S[0],S[1]],{first:S.first,from:R,to:E}));else{if(k!==null&&Ke(k)&&E!==null)continue;d.some(M=>M[0]<=S[0]&&S[1]<=M[1])&&_.push(S)}}return _}function He(i,d,c,r,o=[]){if(!r)return i;let p=Vt(i,d),_=wn(p,c,!1);if(_===null)return i;let S=()=>_>i[0]&&Wt(d,i[0],_,o)<=pe,k=Object.assign([i[0],_],{first:i.first,placed:!0});return Ke(p)?S()?k:null:yn(i,p,d,_,o)&&S()?k:i}function yn(i,d,c,r,o){if(d.gone<It)return!1;let p=c.filter(E=>E[0]>=i[0]&&E[0]<=r),_=p.findIndex(E=>E[1]!==null&&E[3]);if(_<1)return!1;let S=Ht(o),k=S.findIndex(E=>Math.abs(E-i.first)<=dt),R=S.findIndex(E=>E>p[_-1][0]+wt);if(k<0||R-k<Ue)return!1;for(let E=k+1;E<=R;E++)if(!K(S[E]-S[E-1]))return!1;return!0}function bn(i,d,c,r){let o=[],p=null,_=0,S=!1;for(let M=0;M<d.length;M++){let N=d[M];N[1]!==null&&N[3]?(p===null?(p=[N[0],N[0]],S=M>0&&d[M-1][1]!==null&&!d[M-1][3]):p[1]=N[0],_=0):p!==null&&++_>Be&&(S&&o.push(p),p=null,_=0)}p!==null&&S&&o.push(p);let k=i.slice().sort((M,N)=>M-N),R=(M,N)=>N.some(F=>M.first<F[1]&&M[1]>F.first),E=[];for(let M of o){if(M[1]-M[0]<Nt||M[1]-M[0]>1200)continue;let N=[];for(let it of k)it<=M[0]-c||it>M[1]+je||(N.length===0||it-N[N.length-1]>dt)&&N.push(it);if(N.length<Bt||N.some((it,tt)=>tt>0&&it-N[tt-1]>fe))continue;let F=Object.assign([N[1],N[N.length-2]],{first:N[0]});!R(F,r)&&!R(F,E)&&E.push(F)}return E}function vn(i,d,c,r,o){let p=o?bn(d,c,r,i).map(_=>He(_,c,r,!0,d)).filter(_=>_!==null&&_.placed):[];return i.map(_=>He(_,c,r,o,d)).filter(_=>_!==null).concat(p)}function xn(i,d){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(i)||i.indexOf("<![CDATA[")!==-1)return null;let c=[],r=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,o=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,p;for(;(p=r.exec(i))!==null;){if(p[1].slice(-1)==="/")continue;o.lastIndex=r.lastIndex;let _=o.exec(i);if(_===null)return null;let S=i.slice(r.lastIndex,_.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(S!==""){let k=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(p[1]);if(k===null)return null;c.push([d+Number(k[1])*3600+Number(k[2])*60+Number(k[3]),S])}r.lastIndex=o.lastIndex}return c}function Sn(i,d){let c=d,r=[];for(let o of i)if(!(o.time+o.duration<=c)){if(!Array.isArray(o.cues)||!(o.duration>0)||!(o.time<=c+_e)||o.cues.some(p=>!(p[0]>=o.time-_e&&p[0]<=o.time+o.duration+_e)))break;for(let p of o.cues)r.push(p);c=o.time+o.duration}return r.sort((o,p)=>o[0]-p[0]||o[1].length-p[1].length),{until:c,each:r}}function We(i){for(let d=1;d<i.length;d++){let c=i[d-1],r=i[d];if(c[1].length>=jt&&r[1].length>c[1].length&&r[1].indexOf(c[1])===0&&r[0]-c[0]<=se)return c[0]}return null}function Wn(i,d,c,r){if(!c)return null;let o=Vt(Object.assign([i,i],{first:i}),d).to;if(o===null)return null;let p=o;if(r!==null){let _=Sn(r===void 0?[]:r,i);if(!(_.until>=o+se))return null;let S=We(_.each.filter(k=>k[0]>=i));if(S!==null&&S<o&&(p=S),Kn(i,p-vt,d,_.each))return null}return p-vt>i?p-vt:null}function Kn(i,d,c,r){let o=Math.min(d,i+re);if(o-i<ge)return!1;let p=new Set(r.filter(k=>k[0]>=i&&k[0]<o).map(k=>k[0]+" "+k[1])).size,_=c.filter(k=>k[1]!==null&&k[0]>i&&k[0]<=o),S=_.filter(k=>k[1]>=ne).length;return p*60>=mt*(o-i)&&_.length>0&&S*5>=_.length*2}function Ke(i){return i.seen>0&&i.gone>=It&&i.away<=ee}function wn(i,d,c){return i.to===null?null:i.to-(c?0:te*d)}function Yn(i){return i.channel&&i.strength>=_n}function Xn(i,d){let c=[],r=[];for(let o of i.concat([[1/0,null,null,!1]])){if(o[1]!==null&&o[3]){r.push(o[0]);continue}r.length>=d&&c.push([r[0],r[r.length-1]]),r=[]}return c}return{runs:lt,captionBreaks:Un,gone:Xt,solid:Te,logoBreaks:ln,combine:jn,track:un,score:pn,alone:hn,seenIn:zn,opens:Gn,markedBreaks:Le,merge:ct,moofEnd:zt,frameSizes:Me,separatorEnds:Tt,segmentBlacks:Ge,blackEnds:qe,separatedBreaks:mn,reachSeparated:qn,offeredFrom:Vn,askedEnd:Gt,placed:Vt,recordingSeparated:Hn,livePlaced:He,awaySeparated:bn,liveSeparated:vn,tail:Wn,cues:xn,captions:Sn,typed:We,away:Xn,BLACKS:ht,PLAYED:V,SEP_WIDE_GAP_S:ft,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Ri(v){let St=U.LOGO_MAX_S+160,bt=St+120,at=3,_i=2e4,$n=1e6,gi=400,Nn=4096,Lt=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),On=6,Ln=2,lt=480,Un=20,Xt=8,Te=20,Oe=64,on=5,Dn=1,an=8,ln=60,cn=4,dn=3e4,Fn=4e3,Bn=60,jn=U.LOGO_MAX_S,un=150,hn=1e4,zn=5*60*1e3,pn=10,Gn=2,Le=2e4,ct=240,ht=135,V=0,Ut=null,Jt=!1,Pt=null,pt=null,ue=[],At=[],dt="none",Qt=null,fn=null,Dt=!1,ft=!1,Zt=[],It=new Map,Ct=new Map,Mt=[],_n=0,te=new Map,ee=[],Ue=0,Ft="none",ne=[],Rt=null,De=[],Z=null,Pe="none",Ae=-1/0,he=0,Fe=new Map,pe=null,_t=new Map,Et=new Map,gt=new Map,Ie=0,gn=0,$t=null,ie=!1,wt=null,Nt=!1,Be=!1,Bt="none",fe=[],je=0,vt=new Map,jt=new Map,se=[],_e=[],re=0,ge="",mt=!1,me=[],ye=[],Ce=-1/0,zt=[],oe=0,Me=new Map,Tt=[],ae=null,ze=0,Ge=[],qe=0;function mn(a){let l=String(a).indexOf("?");return l<0?String(a):String(a).slice(0,l)}function qn(a,l){try{let u=a&&a.contentId,m=!!v.isLive(),h=u?mn(u):null;Pt=u||null;let y=l&&l.live_thumbnails_url;pt=m&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null;let g=l&&l.tail_thumbnails_url;ft=pt===null&&m&&typeof g=="string"&&g.indexOf("https://")===0,ft&&(pt=g.replace(/\/+$/,"")),Nt=m&&!!(l&&l.separated_breaks===!0),Be=!!(l&&l.edge_joined===!0);let x=!m&&!!(l&&l.recording)&&h!==null;if(fn=x?Vn(l.sheets):null,Dt=(x||Nt)&&l.placed_breaks===!0,h!==null&&h===Ut&&m===Jt){x&&/^error/.test(dt)&&(Qt={url:Pt,name:Ut,mine:V});return}V++,Ut=h,Jt=m,$t=null,ie=v.show(!1),ue=[],At=[],dt=x?"waiting":"none",ee=[],Ue=0,Ft="none",ne=[],Rt=null,De=[],Zt=[],It=new Map,Ct=new Map,Mt=[],Z=null,Pe="none",Ae=-1/0,he=0,pe=null,_t=new Map,Et=new Map,gt=new Map,Bt=Nt?"waiting":"none",fe=[],je=0,vt=new Map,jt=new Map,se=[],_e=[],re=0,ge="",mt=!1,me=[],ye=[],Ce=-1/0,zt=[],oe=0,Me=new Map,Tt=[],ae=null,ze=0,Ge=[],qe=0,Qt=x?{url:Pt,name:Ut,mine:V}:null,_n=0}catch{dt="error"}}function Vn(a){if(!a||typeof a!="object")return null;let{interval:l,first:u,last:m,across:h,urls:y}=a,g=x=>Number.isInteger(x)&&x>=0;return!(typeof l=="number"&&l>0&&l<=600)||!g(u)||!g(m)||u>m||!Number.isInteger(h)||h<1||h>100||!Array.isArray(y)||y.length===0||y.length>un||!y.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:l,first:u,last:m,across:h,urls:y.slice()}}function Gt(a,l,u){let m=new Array(a.length),h=0,y=async()=>{for(;h<a.length;){let x=h++;m[x]=await u(a[x],x)}},g=[];for(let x=0;x<Math.min(l,a.length);x++)g.push(y());return Promise.all(g).then(()=>m)}async function qt(a,l){let u=new AbortController,m=setTimeout(()=>u.abort(),Le);try{let h=await fetch(a,{credentials:"omit",signal:u.signal});if(!h.ok)throw new Error("http "+h.status);if(l===void 0)return await h.text();let y=h.body.getReader(),g=new TextDecoder,x="",T=0;for(;;){let{done:P,value:$}=await y.read();if(P)return x+g.decode();if(T+=$.length,T>l)return u.abort(),null;x+=g.decode($,{stream:!0})}}finally{clearTimeout(m)}}function Vt(a,l,u){return new Promise(m=>{let h=new Image,y=setTimeout(()=>{h.onload=null,h.onerror=null,m(null)},Le);h.crossOrigin="anonymous",h.onload=()=>{clearTimeout(y);try{wt===null&&(wt=document.createElement("canvas")),(wt.width!==l||wt.height!==u)&&(wt.width=l,wt.height=u);let g=wt.getContext("2d",{willReadFrequently:!0});g.drawImage(h,0,0,l,u),m(g.getImageData(0,0,l,u).data)}catch{m(null)}},h.onerror=()=>{clearTimeout(y),m(null)},h.src=a})}function Ve(a,l,u){let m=new Uint8Array(ct*ht),h=0;for(let y=0;y<ht;y++){let g=(y*l+u)*4;for(let x=0;x<ct;x++)m[h++]=a[g]*77+a[g+1]*150+a[g+2]*29>>8,g+=4}return m}function Ht(a){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function K(a,l){let u=[];for(let m=a.firstElementChild;m;m=m.nextElementSibling)m.localName===l&&u.push(m);return u}function nt(a,l){let u=K(a,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),l).href:l}function Wt(a,l,u,m){let h=m||K(a,"Representation")[0];if(!h)return[];let y=K(a,"SegmentTemplate")[0]||K(h,"SegmentTemplate")[0],g=y&&y.getAttribute("media");if(!g)return[];let x=Number(y.getAttribute("timescale")||1),T=Number(y.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(g))return[];let P=(L,D,j)=>L.replace(new RegExp("\\$"+D+"(?:%0(\\d{1,2})d)?\\$","g"),(X,et)=>et?String(j).padStart(Number(et),"0"):String(j)),$=(L,D)=>new URL(P(P(g.split("$RepresentationID$").join(h.getAttribute("id")),"Time",L),"Number",D),l).href,z=[],H=K(y,"SegmentTimeline")[0];if(H){let L=0,D=Number(y.getAttribute("startNumber")||1),j=K(H,"S");for(let X=0;X<j.length;X++){let et=j[X];et.getAttribute("t")!==null&&(L=Number(et.getAttribute("t")));let yt=Number(et.getAttribute("d")),be=Number(et.getAttribute("r")||0);if(!(yt>0))return[];if(be<0){let Je=X+1<j.length?j[X+1].getAttribute("t"):null,Oi=Je!==null?Number(Je):u*x+T;be=Math.ceil((Oi-L)/yt)-1}if(!(be>=0))return[];for(let Je=0;Je<=be;Je++)if(z.push({time:(L-T)/x,duration:yt/x,url:$(L,D)}),L+=yt,D++,z.length>hn)return[]}return z}let C=Number(y.getAttribute("duration"))/x,B=Number(y.getAttribute("startNumber")||1);if(!(C>0))return[];let W=0;y.getAttribute("eptDelta")!==null?W=Number(y.getAttribute("eptDelta"))/x:W=(B-1)*C-T/x,W<0&&-W<C||(W=0);let Y=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):B+Math.ceil((u-W)/C)-1;if(!(Y>=B)||Y-B+1>hn)return[];for(let L=B;L<=Y;L++)z.push({time:(L-B)*C+W,duration:C,url:$("",L)});return z}function Hn(a){for(let l of K(a,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let u=K(l,"Representation")[0],m=K(l,"SegmentTemplate")[0]||u&&K(u,"SegmentTemplate")[0];if(!m)continue;let h=Number(m.getAttribute("presentationTimeOffset")||0)/Number(m.getAttribute("timescale")||1);return h>0&&isFinite(h)?h:0}return 0}async function He(a,l){if(a.length===0)return null;let u=/<p\b[^<>]*>/g,m=0,h=await Gt(a,4,async y=>{if(l!==V||m*20>a.length)return!0;try{let g=await qt(y.url,$n).catch(()=>qt(y.url,$n));if(g===null)throw new Error("too long");for(u.lastIndex=0;u.exec(g)!==null;){let x=g.indexOf("</p>",u.lastIndex);if(x<0)break;if(g.slice(u.lastIndex,x).replace(/<[^<>]*>/g,"").trim()!=="")return!0;u.lastIndex=x+4}return!1}catch{return m++,!0}});if(l!==V)throw new Error("superseded");if(m*20>h.length)throw new Error("captions unread");return U.captionBreaks(h,a[0].time,a[0].duration)}async function yn(a,l,u,m,h,y,g){if(a.length===0||a.length>un||u!==1||!(l>0))return null;let x=l,T=a[0].duration/x,P=U.track(a.length*x,ct,ht),$=async D=>(await Gt(D,1,async X=>{if(h!==V)return!1;let et=await Vt(a[X].url,l*ct,ht);if(et===null&&h===V&&(et=await Vt(a[X].url,l*ct,ht)),et===null)return!1;for(let yt=0;yt<x;yt++)y(X*x+yt)&&P.add(X*x+yt,Ve(et,l*ct,yt*ct));return!0})).every(X=>X),z=a.map((D,j)=>j).filter(D=>Array.from({length:x},(j,X)=>D*x+X).some(y));if(!await $(g?z:z.filter(D=>D%2===0)))throw new Error("thumbnails unread");let H=P.gone();if(H===null)return null;let C=D=>{if(D<0||D>=a.length)return!1;for(let j=D*x;j<(D+1)*x;j++)if(H[j])return!0;return!1};if(!g&&!await $(z.filter(D=>D%2===1&&(C(D-1)||C(D+1)))))throw new Error("thumbnails unread");let B=P.pictures();if(B===null)return null;let W=[];B.each.forEach((D,j)=>{let X=a[0].time+j*T;X>=0&&X<=m&&W.push(D===null?[X,null,null,!1]:[X,D[0],D[1],D[2]])});let Y=Math.max(0,T-4);return{breaks:(P.breaks(a[0].time,T)||[]).map(D=>[D[0],D[1]-Y]).filter(D=>D[1]>D[0]),pictures:W,step:T,strong:B.strong}}async function bn(a,l,u){if(te.has(l)){let m=te.get(l);ue=m.breaks,At=m.blacks===null?[]:xn(m),dt="known",m.blacks===null&&await vn(m,u);return}dt="searching";try{let m=new DOMParser().parseFromString(await qt(a),"application/xml").documentElement,h=m?K(m,"Period"):[],y=m?Ht(m.getAttribute("mediaPresentationDuration")):NaN;if(m&&(m.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!m||h.length!==1){u===V&&(dt="not a recording");return}let g=nt(h[0],nt(m,a)),x=null,T=null,P=!1;for(let B of K(h[0],"AdaptationSet")){let W=K(B,"Representation")[0],Y=B.getAttribute("mimeType")||W&&W.getAttribute("mimeType")||"",L=B.getAttribute("contentType")||Y.split("/")[0];if(L==="text"&&x===null)x=await He(Wt(B,g,y),u);else if(L==="image"&&!P){P=!0;let D=K(B,"EssentialProperty").concat(W?K(W,"EssentialProperty"):[]).filter(X=>/thumbnail_tile$/.test(X.getAttribute("schemeIdUri")||""))[0],j=/^(\d+)x(\d+)$/.exec(D&&D.getAttribute("value")||"");j&&(T=await yn(Wt(B,g,y),Number(j[1]),Number(j[2]),y,u,()=>!0,Dt))}if(u!==V)return}let $=P?null:fn;if($!==null){let B=Hn(h[0]),W=$.urls.map((Y,L)=>({time:L*$.across*$.interval-B,duration:$.across*$.interval,url:Y}));if(T=await yn(W,$.across,1,y,u,Y=>Y>=$.first&&Y<=$.last,!0),u!==V)return}let z=T===null?null:T.breaks,H=U.combine(x,z).filter(B=>B[0]>0&&B[1]<y),C={breaks:H,blacks:null,pictures:T&&T.pictures,step:T&&T.step,strong:!!T&&T.strong,period:h[0],base:g,total:y};if(te.set(l,C),te.size>20&&te.delete(te.keys().next().value),u!==V)return;ue=H,dt="found "+H.length+" (captions "+(x===null?"none":x.length)+", logo "+(z===null?"none":z.length)+($!==null?" from sheets":"")+")",await vn(C,u)}catch(m){u===V&&(dt="error: "+String(m&&m.message).slice(0,40),setTimeout(()=>{u===V&&/^error/.test(dt)&&(Qt={url:a,name:l,mine:u})},zn*2**Math.min(_n++,12)))}}async function vn(a,l){let u=a.breaks.concat(Dt&&a.pictures!==null?U.away(a.pictures,Gn):[]);if(u.length===0){a.blacks=[];return}let m=await Sn(a.period,a.base,a.total,u,l);m!==null&&(a.blacks=m,l===V&&(At=xn(a),Bt+=", breaks "+At.length+" (placed "+At.filter(h=>h.to!==void 0).length+")"))}function xn(a){return U.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,Dt)}async function Sn(a,l,u,m,h){let y=[];d(a).forEach((C,B)=>{for(let W of Wt(C.set,nt(C.rep,nt(C.set,l)),u,C.rep))y.push({time:W.time,duration:W.duration,url:W.url,height:B})});let g=new Map,x=U.SEP_WIDE_GAP_S,T=m.map(C=>[Math.max(0,C[0]-x),Math.min(u,C[1]+x)]),P=()=>U.blackEnds(Array.from(g.values()).filter(C=>typeof C!="string"),Be);for(;;){let C=[];y.forEach((W,Y)=>{!g.has(Y)&&(!mt||W.height===Lt)&&T.some(L=>W.time+W.duration>L[0]&&W.time<L[1])&&C.push(Y)});for(let W=0;W<at&&C.length>0;W++){let Y=await Gt(C,mt?Ln:On,D=>h===V?r(y[D]):"stopped");if(h!==V)return null;let L=await o(C.map(D=>y[D]),Y);if(h!==V)return null;if(L){mt=!0,C=C.filter(D=>y[D].height===Lt),W=-1;continue}C.forEach((D,j)=>g.set(D,Y[j])),C=C.filter((D,j)=>typeof Y[j]=="string")}let B=We(T,P(),0,u);if(B.every((W,Y)=>W[0]===T[Y][0]&&W[1]===T[Y][1]))break;T=B}let $=Array.from(g.entries()).filter(([C])=>!mt||y[C].height===Lt);if($.length===0)return null;let z=$.filter(([,C])=>typeof C=="string").length,H=P();return Bt="segments "+$.length+(mt?" whole "+Lt+"p":"")+", blacks "+H.length+(z>0?", failed "+z:""),z*pn>$.length?null:U.separatedBreaks(H)}function We(a,l,u,m){let h=U.SEP_WIDE_GAP_S,y=g=>l.some(x=>x>g-h&&x<g+h);return a.map(g=>[g[0]>u&&y(g[0])?Math.max(u,g[0]-h):g[0],g[1]<m&&y(g[1])?Math.min(m,g[1]+h):g[1]])}function Wn(a,l,u,m,h){let y=U.SEP_WIDE_GAP_S,g=a.slice();m?g.push([u-lt,u+y]):l===null&&!h&&g.push([u-lt,u+lt]);for(let T of l||[])g.some(P=>T>=P[0]&&T<=P[1])||g.push([T-y,T+y]);g.sort((T,P)=>T[0]-P[0]);let x=[];for(let T of g){let P=x[x.length-1];P&&T[0]<=P[1]?P[1]=Math.max(P[1],T[1]):x.push([T[0],T[1]])}return x.filter(T=>T[1]>=u-2*lt)}async function Kn(a){try{let l=new DOMParser().parseFromString(await qt(Pt),"application/xml").documentElement;if(!l||a!==V)return;let u=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){Ft="no start time";return}let m=K(l,"Period"),h=m.map(x=>Ht(x.getAttribute("start"))),y=null,g=m.map((x,T)=>{let P=isFinite(h[T])?u+h[T]:y!==null?y:u,$=Ht(x.getAttribute("duration")),z=isFinite($)?P+$:T+1<h.length&&isFinite(h[T+1])?u+h[T+1]:null,H=K(x,"EventStream").filter(B=>(B.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),C=[];for(let B of H){let W=Number(B.getAttribute("timescale")||1),Y=Number(B.getAttribute("presentationTimeOffset")||0);for(let L of K(B,"Event")){let D=U.opens(new XMLSerializer().serializeToString(L));if(D===null)continue;let j=Number(L.getAttribute("duration")||0)/W;C.push({at:P+(Number(L.getAttribute("presentationTime")||0)-Y)/W,duration:j>0?j:null,opens:D})}}return y=z,{start:P,end:z,marks:C,signalled:H.length>0}});ee=U.markedBreaks(g),Ft="periods "+m.length+", breaks "+ee.length,ft&&(Zt=Ke(l,u)),Nt&&(fe=Yn(l,u),Me=Xn(l,u,fe),je=Date.now()/1e3,zt=zt.filter(x=>{let T=Me.get(x.name);return T&&S(T,x.sizes),!T}))}catch(l){a===V&&(Ft="error: "+String(l&&l.message).slice(0,40))}}function Ke(a,l){let u=[],m=Date.now()/1e3,h=nt(a,Pt);for(let y of K(a,"Period")){let g=l+(Ht(y.getAttribute("start"))||0),x=K(y,"AdaptationSet").filter(C=>C.getAttribute("contentType")==="text"),T=x.filter(C=>K(C,"Role").some(B=>B.getAttribute("value")==="caption"))[0]||x[x.length-1],P=T&&K(T,"Representation")[0],$=P&&(K(T,"SegmentTemplate")[0]||K(P,"SegmentTemplate")[0]);if(!$||!K($,"SegmentTimeline")[0])continue;let z=g-Number($.getAttribute("presentationTimeOffset")||0)/Number($.getAttribute("timescale")||1),H=nt(P,nt(T,nt(y,h)));for(let C of Wt(T,H,m-g,P)){let B=g+C.time;u.push({time:B,duration:C.duration,url:C.url,origin:z,key:Math.round(B*100)})}}return u}async function wn(a,l,u){let m=Zt.filter(g=>g.time<l&&g.time+g.duration>a).slice(0,gi),h=m.filter(g=>!It.has(g.key)&&(Ct.get(g.key)||0)<at);if(await Gt(h,4,async g=>{if(u===V)try{let x=await qt(g.url,_i);if(u!==V)return;let T=x===null?null:U.cues(x,g.origin);if(T===null)throw new Error("not a caption segment");It.set(g.key,T),Ct.delete(g.key)}catch{u===V&&Ct.set(g.key,(Ct.get(g.key)||0)+1)}}),u!==V)return[];let y=(a-bt)*100;for(let g of Array.from(It.keys()))g<y&&It.delete(g);for(let g of Array.from(Ct.keys()))g<y&&Ct.delete(g);return m.map(g=>({time:g.time,duration:g.duration,cues:It.has(g.key)?It.get(g.key):null}))}function Yn(a,l){let u=[],m=Date.now()/1e3,h=nt(a,Pt);for(let y of K(a,"Period")){let g=l+(Ht(y.getAttribute("start"))||0);d(y).forEach((x,T)=>{let P=K(x.set,"SegmentTemplate")[0]||K(x.rep,"SegmentTemplate")[0];if(!P||!K(P,"SegmentTimeline")[0])return;let $=nt(x.rep,nt(x.set,nt(y,h)));for(let z of Wt(x.set,$,m-g,x.rep)){let H=g+z.time;u.push({time:H,duration:z.duration,url:z.url,height:T,key:T+" "+H})}})}return u}function Xn(a,l,u){let m=new Map(u.map(g=>[i(g.url),g])),h=Date.now()/1e3,y=nt(a,Pt);for(let g of K(a,"Period")){let x=l+(Ht(g.getAttribute("start"))||0),T=new Set(Array.from(d(g).values()).map(P=>P.rep));for(let P of K(g,"AdaptationSet"))if(!(P.getAttribute("contentType")!=="video"&&!/^video\//.test(P.getAttribute("mimeType")||"")))for(let $ of K(P,"Representation")){let z=Number($.getAttribute("height")||P.getAttribute("height"));if(!U.PLAYED[z]||T.has($))continue;let H=K(P,"SegmentTemplate")[0]||K($,"SegmentTemplate")[0];if(!H||!K(H,"SegmentTimeline")[0])continue;let C=nt($,nt(P,nt(g,y)));for(let B of Wt(P,C,h-x,$))m.set(i(B.url),{time:x+B.time,duration:B.duration,height:z})}}return m}function i(a){let l=mn(a);return l.slice(l.lastIndexOf("/")+1)}function d(a){let l=new Map;for(let u of K(a,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let m of K(u,"Representation")){let h=Number(m.getAttribute("bandwidth")),y=Number(m.getAttribute("height")||u.getAttribute("height"));if(!(h>0)||!U.BLACKS[y])continue;let g=l.get(y);(!g||h<Number(g.rep.getAttribute("bandwidth")))&&l.set(y,{set:u,rep:m})}return l}async function c(a,l){let u=new AbortController,m=setTimeout(()=>u.abort(),Le);try{let h={credentials:"omit",signal:u.signal};l!==null&&(h.headers={Range:"bytes=0-"+(l-1)});let y=await fetch(a,h);if(!y.ok)return"http "+y.status;let g=new Uint8Array(await y.arrayBuffer());return l!==null&&g.length>l?g.subarray(0,l):g}catch(h){return String(h&&h.name||"error")}finally{clearTimeout(m)}}async function r(a){let l=await c(a.url,mt?null:Nn);if(typeof l=="string")return l;let u=U.moofEnd(l);if(u===null)return"no header";if(u>l.length&&(l=await c(a.url,u)),typeof l=="string")return l;let m=U.frameSizes(l);return m===null||m.length===0?"no frames":U.segmentBlacks(a,m)}async function o(a,l){if(mt||a.length===0||!l.every(y=>y==="TypeError"))return!1;let u=a.filter(y=>y.height===Lt).pop(),m=u?await c(u.url,null):"none",h=typeof m=="string"?m:await c(u.url,Nn);return typeof m!="string"&&h==="TypeError"}function p(a){if(a===void 0)return!1;let l=a.times-at;return l<0||l<cn&&Date.now()/1e3-a.at>=ln*2**l}function _(a,l){try{if(!Nt||!l)return;let u=U.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(u===null||u.length===0)return;let m=i(a),h=Me.get(m);h?S(h,u):(zt.push({name:m,sizes:u}),zt.length>Oe&&zt.shift())}catch{}}function S(a,l){for(let h of U.separatorEnds(l,a.time,a.duration/l.length,U.PLAYED[a.height]))me.push(h);let u=[];for(let h of ye.concat([[a.time,a.time+a.duration]]).sort((y,g)=>y[0]-g[0])){let y=u[u.length-1];y&&h[0]<=y[1]+.1?y[1]=Math.max(y[1],h[1]):u.push([h[0],h[1]])}Ce=a.time,oe++;let m=Ce-2*lt;me=me.filter(h=>h>=m),ye=u.filter(h=>h[1]>=m).map(h=>[Math.max(h[0],m),h[1]])}async function k(a,l,u,m,h){let y=a-lt,x=fe.reduce((L,D)=>Math.max(L,D.time+D.duration),-1/0)+(Date.now()/1e3-je)-an,T=Math.min(l-Dn,x,a+lt),P=u,$=ae===null||a<ae-on||a>ae+(P-ze)+on,z=ye.some(L=>L[0]<=a&&L[1]>=a+Un),H=m.some(L=>L[0]<=a-Xt&&L[1]>=a-Xt),C=$&&(ae===null||!(z&&H));ae=a,ze=P,C&&(qe=P),Tt=Wn(Tt,z?me:null,a,C,P-qe<Te);let B=()=>U.blackEnds(Array.from(vt.values()),Be),W=new Set;for(;;){let L=fe.filter(j=>(!mt||j.height===Lt)&&j.time+j.duration>y&&j.time<T&&!W.has(j.key)&&Tt.some(X=>j.time+j.duration>X[0]&&j.time<X[1])&&(!vt.has(j.key)||p(jt.get(j.key))));if(L.forEach(j=>W.add(j.key)),L.length>0){let j=await Gt(L,mt?Ln:On,r);if(h!==V)return;let X=await o(L,j);if(h!==V)return;if(X){mt=!0,re+=L.length,ge="TypeError",Bt="segments "+vt.size+", whole "+Lt+"p next, failed "+re+" ("+ge+")";return}L.forEach((et,yt)=>{let be=typeof j[yt]=="string";be?(jt.set(et.key,{times:(jt.has(et.key)?jt.get(et.key).times:0)+1,at:Date.now()/1e3}),re++,ge=j[yt]):jt.delete(et.key),vt.set(et.key,be?U.segmentBlacks(et,null):j[yt])})}let D=We(Tt,B(),y,T);if(D.every((j,X)=>j[0]===Tt[X][0]&&j[1]===Tt[X][1]))break;Tt=D}for(let L of Array.from(vt.keys()))vt.get(L).time>=a-2*lt||(vt.delete(L),jt.delete(L));let Y=B();se=U.separatedBreaks(Y),_e=Y,Bt="segments "+vt.size+(mt?" whole "+Lt+"p":"")+", blacks "+Y.length+", breaks "+se.length+(re>0?", failed "+re+" ("+ge+")":"")+(oe>0?", played "+oe:"")}async function R(a,l,u){let m=[];for(let x=a;x<=l;x+=4)(!_t.has(x)||gt.has(x)&&gt.get(x)<at)&&m.push(x);if(m.length===0)return;let h=Z,y=pt,g=await Gt(m,4,async x=>{if(u!==V)return null;let T=await Vt(y+"/"+x,ct,ht);if(T===null)return null;let P=Ve(T,ct,0);return[U.score(h,P),h.lower?U.score(h.lower,P):null]});u!==V||h!==Z||m.forEach((x,T)=>{g[T]===null?gt.set(x,(gt.get(x)||0)+1):gt.delete(x),_t.set(x,g[T]===null?h.usual:g[T][0]),h.lower&&Et.set(x,g[T]===null?h.lower.usual:g[T][1])})}async function E(a,l){let u=pt;return(await Gt(a,4,async m=>{if(l!==V)return null;let h=await Vt(u+"/"+m,ct,ht);return h===null?null:Ve(h,ct,0)})).filter(m=>m!==null)}function M(a){if(a.length===0)return null;let l=U.track(a.length,ct,ht);return a.forEach((u,m)=>l.add(m,u)),l.logo()}async function N(a,l,u){let m=[];for(let x=a-1200;x<=Math.min(l,a+1200);x+=28)m.push(x);let h=await E(m,u);if(u!==V)return;if(h.length===0){F(a);return}let y=M(h);y!==null&&y.channel&&Fe.set(pt,U.alone(y));let g=null;if(y===null){let x=Fe.get(pt);if(x&&U.seenIn(x,h,.4))g=x;else if(pe!==pt){let T=await it(a,u);if(u!==V)return;T!==null&&(Fe.set(pt,T),U.seenIn(T,h,.4)&&(g=T))}}Ae=a,Z=g||y,_t=new Map,Et=new Map,gt=new Map,Pe=Z===null?"none in "+h.length+" pictures":"strength "+Math.round(Z.strength)+(Z.lower?", lower one "+Math.round(Z.lower.strength):"")+(g!==null?", kept":""),Z===null?F(a):he=0}function F(a){Ae=a-900+Math.min(900,120*2**he),120*2**he<900&&he++}async function it(a,l){let u=null;for(let m=0;m<3;m++){let h=a-1200-m*2*1200,y=[];for(let T=h-2*1200;T<h;T+=28)y.push(T);let g=await E(y,l);if(l!==V)return null;if(g.length===0){if(m===0)return null;break}let x=M(g);if(x!==null&&x.channel){u=U.alone(x);break}}return pe=pt,u}function tt(a){let l=a;for(;_t.has(l-4);)l-=4;let u=[],m=[];for(let y=l;_t.has(y);y+=4)u.push(_t.get(y)),Z.lower&&m.push(Et.has(y)?Et.get(y):Z.lower.usual);let h=u.map(()=>!0);return{first:l,gone:U.gone(u,Z.usual,h),lowerGone:Z.lower?U.gone(m,Z.lower.usual,h):null}}async function le(a,l,u,m=!0){let h=Math.floor(a/4)*4,y=Math.floor((l-12)/4)*4;if(h>y)return;let g=Math.abs(h-Ae),x=ne.some(P=>P[0]<=h&&h<=P[1])&&g<=900+U.LOGO_MAX_S;if(g>900&&!x&&await N(h,y,u),Z===null||u!==V)return;await R(h-64,Math.min(y,h+88),u);for(let P=0;P<4;P++){if(u!==V||!_t.has(h))return;let $=tt(h),z=$.gone.length,H=$.first+z*4,C=U.runs(U.solid($.gone),U.BRIDGE).concat($.lowerGone?U.runs(U.solid($.lowerGone),U.BRIDGE):[]),B=C.some(L=>L[1]+U.AROUND>=z&&(z-L[0])*4<=St),W=(h-$.first)/4,Y=C.some(L=>L[0]<U.AROUND&&L[1]>=W&&(L[1]+1)*4<=St);if(B&&H<=y)await R(H,Math.min(y,H+120),u);else if(m&&Y&&$.first>h-St)await R($.first-120,$.first-4,u);else break}if(u!==V||Z===null||!_t.has(h))return;let T=tt(h);if(ne=ft?[]:U.logoBreaks(T.gone,T.first,4,T.lowerGone),Dt||ft){let P=T.gone.map(($,z)=>{let H=T.first+z*4;if(gt.has(H))return[H,null,null,!1];let C=Z.lower&&Et.has(H)?Et.get(H)/Z.lower.usual:null;return[H,_t.get(H)/Z.usual,C,$]});if(ft){let $=Z.channel&&P.length>0?await wn(P[0][0],P[P.length-1][0],u):[];if(u!==V)return;Mt=$}Rt={channel:Z.channel,each:P}}for(let P of Array.from(_t.keys()))P<h-bt&&_t.delete(P);for(let P of Array.from(Et.keys()))P<h-bt&&Et.delete(P);for(let P of Array.from(gt.keys()))P<h-bt&&gt.delete(P)}function Ye(a){let l=ee.filter(u=>u[0]<=a+Bn).pop();return l&&a<l[1]+jn?l[1]:null}function Xe(){let a=v.liveRange(),l=v.currentTime();if(!a||typeof l!="number"||!isFinite(l)||!isFinite(a.end))return null;let u=v.absoluteTime(l),m=v.absoluteTime(a.end),h=Date.now()/1e3;return typeof u!="number"||typeof m!="number"||!(u>h-86400&&u<h+600)||!(m>=u)?null:{at:u,end:m,wall:h}}async function Jn(a){if(Ie!==a){Ie=a;try{let l=Xe(),u=Ge;if(Ge=ye,l===null)return;let m=l.end-l.at>60;if((m||Nt)&&Date.now()-Ue>=dn&&Pt&&(Ue=Date.now(),await Kn(a)),!m)return;if(Nt&&a===V&&await k(l.at,l.end,l.wall,u,a),pt!==null&&a===V){let h=ft?Ye(l.at):l.at;h!==null&&await le(h,l.end,a,!ft)}}catch(l){Pe="error: "+String(l&&l.message).slice(0,40)}finally{Ie===a&&(Ie=0)}}}function Qn(){let a=null;try{let l=v.state();if(Ut!==null&&(l==="playing"||l==="paused")){let u=v.currentTime();if(Qt!==null&&l==="playing"){let h=Qt;Qt=null,h.mine===V&&bn(h.url,h.name,h.mine)}let m=h=>[h[0],h[1]-32];if(Jt){if(!v.joining()){let h=Xe();if(h!==null){let y=C=>h.at>=C[0]&&h.at<C[1]-1&&C[1]<=h.end-2,g=Dt&&Rt!==null?U.liveSeparated(se,_e,Rt.each,4,Rt.channel):se;De=g.filter(C=>C.placed).map(C=>[Math.round(C[0]),Math.round(C[1])]);let x=g.filter(C=>C.placed),T=ne.map(C=>[U.offeredFrom(C,g),U.reachSeparated(m(C),x)[1]]),P=g.filter(y)[0],$=T.filter(C=>C[1]<=h.end-2),z=C=>{let B=ft&&Rt!==null?U.tail(C[1],Rt.each,Rt.channel,Mt):null;return B===null?C:U.reachSeparated([C[0],B],ee)},H=ee.map(z).filter(y)[0]||P&&[P[0],P.placed?P[1]:U.askedEnd(P,$)]||T.filter(y)[0];if(H){let C=v.mediaTime(H[1]);typeof C=="number"&&isFinite(C)&&C>u&&(a=C)}}Date.now()-gn>=Fn&&(gn=Date.now(),Jn(V))}}else{let h=$=>u>=$[0]&&u<$[1]-1,y=At.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),g=$=>[$[0],y.filter(z=>z.placed&&z[0]<$[1]&&z[1]>$[0]).reduce((z,H)=>Math.min(z,H[1]),$[1])],x=y.filter(h)[0],T=ue.map($=>g([U.offeredFrom($,y),U.reachSeparated(m($),y.filter(z=>z.placed))[1]])),P=x?[x[0],x.placed?x[1]:U.askedEnd(x,T)]:T.filter(h)[0];P&&(a=P[1])}}}catch{a=null}$t=a,ie=v.show($t!==null)}function O(){if($t===null||!ie)return!1;let a=$t;return $t=null,ie=v.show(!1),v.seek(a),!0}function Q(){let a={live:Jt,offered:$t!==null,skip_to:$t};if(Jt){a.marked=Ft,a.logo=pt===null?"no pictures":Pe,a.found=ne.length,Nt&&(a.separators=Bt),Dt&&(a.placed=De),ft&&(a.captions="segments "+Zt.length+", read "+Mt.filter(l=>l.cues!==null).length+" of "+Mt.length);try{let l=Xe();a.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=dt,a.breaks=ue.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.separators=Bt,a.separated=At.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.placed=At.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return a}return{load:qn,tick:Qn,skip:O,report:Q,played:_}}var Ni="0.1.22";function Wi(){let v=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(v),e=/wv|WebView/i.test(v)||window.navigator.standalone===!0;return t||e}var Ki={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function $i(v){if(!v)return"Inconnu";let t=v.toLowerCase();return Ki[t]||v.toUpperCase()}function Rn(v){let t=v.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,s=e.length%4;s&&(n+="=".repeat(4-s));let f=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(f)}catch{return null}}var fi=class extends Ee{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ci`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Wi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ni}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let s=n.children.filter(f=>f.media_content_id.startsWith("cast:")).map(f=>({mediaContentId:f.media_content_id,title:f.title}));this._castTargets=s,this._isMobile&&s.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=s[0].mediaContentId),console.log(`[Molotov Panel] Found ${s.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(s=>{let f=Rn(s.media_content_id);return{mediaContentId:s.media_content_id,title:s.title,thumbnail:s.thumbnail,description:f?.desc||null,isFolder:!!f?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let f of e.children){if(!f.media_content_id.startsWith("tonight_program:"))continue;let b=f.media_content_id.split(":");if(b.length<6)continue;let w=b[1],I=decodeURIComponent(b[2]),G=decodeURIComponent(b[3]),J=parseInt(b[4])*1e3,q=parseInt(b[5])*1e3,rt=b.length>6?decodeURIComponent(b.slice(6).join(":")):"",st=f.title;st.startsWith("\u{1F534} ")&&(st=st.substring(3));let ot=st.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ot&&(st=ot[1]);let ut={mediaContentId:f.media_content_id,title:st,thumbnail:f.thumbnail,start:J,end:q,description:rt};n.has(w)||n.set(w,{id:w,name:I,thumbnail:G,programs:[]}),n.get(w).programs.push(ut)}let s=Array.from(n.values());for(let f of s)f.programs.sort((b,w)=>b.start-w.start);this._tonightChannels=s,console.log(`[Molotov Panel] Loaded tonight EPG for ${s.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let s=this._recordingEpisodes[n]||[];if(s.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(s.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(s[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let s=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:s,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(s&&s.children){let f=this._parseEpisodeChildren(s.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:f},console.log(`[Molotov Panel] Found ${f.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch recording episodes:",s),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play recording episode failed:",s),this._playerError=s.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],s=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return s?`cast:${n}:${s}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=Rn(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,s]=e.split("|"),f=null;if(s)try{let st=s,ot=s.length%4;ot&&(st+="=".repeat(4-ot)),f=decodeURIComponent(escape(atob(st.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let b=n.split(":"),w,I,G;b[0]==="program"?(w=b[1],I=b[2]?parseInt(b[2])*1e3:null,G=b[3]?parseInt(b[3])*1e3:null):b[0]==="live"&&(w=b[1]);let J=t.title.split(" - "),q=J[0],rt=J.slice(1).join(" - ")||"Direct";return{id:w,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:rt,description:f,start:I,end:G},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(s&&s.children){let f=s.children.filter(b=>b.media_content_id.startsWith("replay:")).map(b=>this._parseReplayItem(b,t));this._channelPrograms={...this._channelPrograms,[n]:f}}}catch(s){console.error("[Molotov Panel] Failed to fetch channel replays:",s),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=Rn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(s&&s.children){let f=s.children.filter(w=>w.media_content_id.startsWith("search_result:")).map(w=>this._parseSearchResult(w)),b=await this._filterResultsWithEpisodes(f,e,n);if(n!==this._searchToken)return;this._searchResults=b,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(s){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",s),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let s=t.map(async b=>{try{let w=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:b.mediaContentId,media_content_type:"search_result"});if(w&&w.children){let I=this._parseEpisodeChildren(w.children);if(I.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[b.mediaContentId]:I}),b}return null}catch(w){return console.error(`[Molotov Panel] Failed to check episodes for "${b.title}":`,w),null}});return(await Promise.all(s)).filter(b=>b!==null)}_parseSearchResult(t){let e=Rn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(s&&s.children){let f=this._parseEpisodeChildren(s.children);this._resultEpisodes={...this._resultEpisodes,[n]:f},console.log(`[Molotov Panel] Found ${f.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch episodes:",s),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,s){for(let f of Object.values(n)){let b=f.findIndex(w=>w.mediaContentId===t.mediaContentId);if(b!==-1){this._episodePlaylist=f,this._episodeIndex=b,this._episodeParentTitle=e,this._episodeIsRecording=s;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play episode failed:",s),this._playerError=s.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],s=(e.attributes.local_streams||{})[this._sessionId];if(s&&s.url&&this._localPlaybackInitiated){let f=s.url,b=s.drm,w=s.selected_track;if(!this._playing||this._currentStreamUrl!==f){this._currentStreamUrl=f,this._streamData={url:f,drm:b,selectedTrack:w,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:s.live_thumbnails_url,tail_thumbnails_url:s.tail_thumbnails_url,recording:s.recording,separated_breaks:s.separated_breaks,edge_joined:s.edge_joined,placed_breaks:s.placed_breaks,sheets:s.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let I=this._selectedChannel;I?.currentProgram?.start&&I?.currentProgram?.end?(this._isLive=!0,this._programStart=I.currentProgram.start,this._programEnd=I.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let f=e.attributes.active_casts,b=e.attributes.cast_target;this._activeCasts=f,this._focusedCastHost=b||null;let w=b?f[b]?.skip_to:null;this._castSkipTo=typeof w=="number"?w:null,(!this._castPlaying||this._castTarget!==b)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=b,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",b,"total casts:",Object.keys(f).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Ri(this._adSkipEnv(t,e));let s=this._streamData.selectedTrack,f="fr";s?.track_audio&&(f=s.track_audio),e.setInitialMediaSettingsFor("audio",{lang:f}),s?.track_text&&e.setInitialMediaSettingsFor("text",{lang:s.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,b=>{let w=b.error?.message||b.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",w),this._playerError=w,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,s),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,b=>{this._player===e&&this._adSkip&&b.request&&b.request.mediaType==="video"&&b.response&&this._adSkip.played(b.request.url,b.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let s=e.timeAsUTC();return typeof s=="number"&&isFinite(s)?s:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:s=>{let f=n();return f===null?null:f+(s-t.currentTime)},mediaTime:s=>{let f=n();return f===null?null:t.currentTime+(s-f)},show:s=>(this._adOffer!==s&&(this._adOffer=s,this.requestUpdate()),s),seek:s=>{t.currentTime=s}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((f,b)=>({index:b,lang:f.lang,label:$i(f.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(f=>f.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((f,b)=>({index:b,lang:f.lang,label:$i(f.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let f=this._player.getCurrentTrackFor("text");f&&(this._selectedTextIndex=n.findIndex(b=>b.index===f.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let f=t.getCurrentTrackFor("audio")?.lang||"",b="fr";if(e?.track_audio&&(b=e.track_audio),f!==b&&f!=="fra"&&f!=="fre"){let w=n.find(I=>I.lang===b||I.lang==="fra"||I.lang==="fre");!w&&(f==="en"||f==="eng"||f==="qaa")&&(w=n.find(I=>I.lang!=="en"&&I.lang!=="eng"&&I.lang!=="qaa")),w&&(console.log("[Molotov Panel] Switching audio to:",w.lang),t.setCurrentTrack(w))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),s=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let b=this._player.duration(),w=s*b;this._player.seek(w)}}else if(this._duration){let f=this.shadowRoot.querySelector("video");f&&(f.currentTime=s*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${n}:${s.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,s=!e&&!n;return A`
      ${t?A`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${s?this._renderChannelList():""}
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),s=this._formatClockTime(t.end),f=Date.now(),b=t.start<=f&&t.end>f,w=t.end<=f;return A`
      <div
        class="tonight-program ${b?"live":""} ${w?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${I=>this._activateOnKey(I,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?A`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${I=>I.target.style.display=""} @error=${I=>I.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${s}
            ${b?A`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?A`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let s=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:s,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let f=Date.now();this._isLive=t.start<=f&&t.end>f,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let b=this._buildPlayMediaId(s);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:b,media_content_type:"video"})}catch(b){console.error("[Molotov Panel] Play tonight program failed:",b),this._playerError=b.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],s=this._recordingEpisodes[e]||[],f=this._loadingRecordingEpisodes[e],b=this._recordingEpisodes[e]!==void 0,w=!t.isFolder||b&&s.length<=1;return A`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${I=>this._toggleRecordingExpand(I,t)}
          @keydown=${I=>this._activateOnKey(I,()=>this._toggleRecordingExpand(I,t))}
        >
          ${w?A`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:A`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?A`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${I=>I.target.style.display=""} @error=${I=>I.target.style.display="none"}
              />`:A`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?A`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?A`
              <div class="episodes-list">
                ${f?A`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map(I=>A`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(I,t.title)}
                          @keydown=${G=>this._activateOnKey(G,()=>this._playRecordingEpisode(I,t.title))}
                        >
                          ${I.thumbnail?A`<img class="episode-thumb" src=${I.thumbnail} loading="lazy" @load=${G=>G.target.style.display=""} @error=${G=>G.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${I.title}</div>
                            ${I.description?A`<div class="episode-desc">${I.description}</div>`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=this._resultEpisodes[e]||[],f=this._loadingEpisodes[e];return A`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${b=>this._toggleResultExpand(b,t)}
          @keydown=${b=>this._activateOnKey(b,()=>this._toggleResultExpand(b,t))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?A`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${b=>b.target.style.display=""} @error=${b=>b.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?A`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?A`
              <div class="episodes-list">
                ${f?A`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map(b=>A`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(b,t.title)}
                          @keydown=${w=>this._activateOnKey(w,()=>this._playEpisode(b,t.title))}
                        >
                          ${b.thumbnail?A`<img class="episode-thumb" src=${b.thumbnail} loading="lazy" @load=${w=>w.target.style.display=""} @error=${w=>w.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${b.title}</div>
                            ${b.description?A`<div class="episode-desc">${b.description}</div>`:""}
                          </div>
                        </div>
                      `):A`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",s=e?.end?this._formatClockTime(e.end):"",f=n&&s?`${n} - ${s}`:"",b=this._expandedChannels[t.id],w=this._channelPrograms[t.id]||[],I=this._loadingPrograms[t.id];return A`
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
                ${f?A`<span class="program-time">(${f})</span>`:""}
              </div>
              ${e?.description?A`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${b?"expanded":""}"
              @click=${G=>this._toggleChannelExpand(G,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${b?A`
              <div class="replay-list">
                ${I?A`<div class="replay-loading">Chargement...</div>`:w.length>0?w.map(G=>A`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(G)}
                          @keydown=${J=>this._activateOnKey(J,()=>this._playReplay(G))}
                        >
                          ${G.thumbnail?A`<img class="replay-thumb" src=${G.thumbnail} loading="lazy" @load=${J=>J.target.style.display=""} @error=${J=>J.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${G.title}</span>
                            ${G.description?A`<span class="replay-item-desc">${G.description}</span>`:""}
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
                                  ${this._audioTracks.map(s=>A`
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
                                  ${this._textTracks.map(s=>A`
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
        ${t.map(([e,n])=>{let s=e===this._focusedCastHost,f=n.title||e,b=n.state==="playing";return A`
            <div
              class="cast-chip ${s?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${w=>this._activateOnKey(w,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${b?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${f}</span>
              <span class="chip-stop" @click=${w=>this._stopSpecificCast(w,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let s=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:s}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(f){console.error("[Molotov Panel] Focus cast failed:",f)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let f=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:f}),await new Promise(b=>setTimeout(b,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(b){console.error("[Molotov Panel] Stop specific cast failed:",b)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let s=t.currentTarget.getBoundingClientRect(),b=(t.clientX-s.left)/s.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:b}),this._setCastPosition(b)}catch(w){console.error("[Molotov Panel] Seek failed:",w)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(s){console.error("[Molotov Panel] Volume change failed:",s)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",fi);console.log(`[Molotov Panel] Registered - v${Ni}`);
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
