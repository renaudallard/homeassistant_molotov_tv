var Zn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ge=(v,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;v.removeChild(t),t=n}};var St=`{{lit-${String(Math.random()).slice(2)}}}`,ti=`<!--${St}-->`,mi=new RegExp(`${St}|${ti}`),Oe="$lit$",me=class{constructor(t,e){this.parts=[],this.element=e;let n=[],s=[],p=document.createTreeWalker(e.content,133,null,!1),m=0,P=-1,$=0,{strings:G,values:{length:X}}=t;for(;$<X;){let V=p.nextNode();if(V===null){p.currentNode=s.pop();continue}if(P++,V.nodeType===1){if(V.hasAttributes()){let et=V.attributes,{length:tt}=et,it=0;for(let lt=0;lt<tt;lt++)yi(et[lt].name,Oe)&&it++;for(;it-- >0;){let lt=G[$],qt=Pn.exec(lt)[2],mt=qt.toLowerCase()+Oe,_t=V.getAttribute(mt);V.removeAttribute(mt);let st=_t.split(mi);this.parts.push({type:"attribute",index:P,name:qt,strings:st}),$+=st.length-1}}V.tagName==="TEMPLATE"&&(s.push(V),p.currentNode=V.content)}else if(V.nodeType===3){let et=V.data;if(et.indexOf(St)>=0){let tt=V.parentNode,it=et.split(mi),lt=it.length-1;for(let qt=0;qt<lt;qt++){let mt,_t=it[qt];if(_t==="")mt=Rt();else{let st=Pn.exec(_t);st!==null&&yi(st[2],Oe)&&(_t=_t.slice(0,st.index)+st[1]+st[2].slice(0,-Oe.length)+st[3]),mt=document.createTextNode(_t)}tt.insertBefore(mt,V),this.parts.push({type:"node",index:++P})}it[lt]===""?(tt.insertBefore(Rt(),V),n.push(V)):V.data=it[lt],$+=lt}}else if(V.nodeType===8)if(V.data===St){let et=V.parentNode;(V.previousSibling===null||P===m)&&(P++,et.insertBefore(Rt(),V)),m=P,this.parts.push({type:"node",index:P}),V.nextSibling===null?V.data="":(n.push(V),P--),$++}else{let et=-1;for(;(et=V.data.indexOf(St,et+1))!==-1;)this.parts.push({type:"node",index:-1}),$++}}for(let V of n)V.parentNode.removeChild(V)}},yi=(v,t)=>{let e=v.length-t.length;return e>=0&&v.slice(e)===t},Je=v=>v.index!==-1,Rt=()=>document.createComment(""),Pn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ei=133;function ni(v,t){let{element:{content:e},parts:n}=v,s=document.createTreeWalker(e,ei,null,!1),p=Qe(n),m=n[p],P=-1,$=0,G=[],X=null;for(;s.nextNode();){P++;let V=s.currentNode;for(V.previousSibling===X&&(X=null),t.has(V)&&(G.push(V),X===null&&(X=V)),X!==null&&$++;m!==void 0&&m.index===P;)m.index=X!==null?-1:m.index-$,p=Qe(n,p),m=n[p]}G.forEach(V=>V.parentNode.removeChild(V))}var Li=v=>{let t=v.nodeType===11?0:1,e=document.createTreeWalker(v,ei,null,!1);for(;e.nextNode();)t++;return t},Qe=(v,t=-1)=>{for(let e=t+1;e<v.length;e++){let n=v[e];if(Je(n))return e}return-1};function bi(v,t,e=null){let{element:{content:n},parts:s}=v;if(e==null){n.appendChild(t);return}let p=document.createTreeWalker(n,ei,null,!1),m=Qe(s),P=0,$=-1;for(;p.nextNode();)for($++,p.currentNode===e&&(P=Li(t),e.parentNode.insertBefore(t,e));m!==-1&&s[m].index===$;){if(P>0){for(;m!==-1;)s[m].index+=P,m=Qe(s,m);return}m=Qe(s,m)}}var Di=new WeakMap;var ye=v=>typeof v=="function"&&Di.has(v);var gt={},An={};var ne=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Zn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,s=document.createTreeWalker(t,133,null,!1),p=0,m=0,P,$=s.nextNode();for(;p<n.length;){if(P=n[p],!Je(P)){this.__parts.push(void 0),p++;continue}for(;m<P.index;)m++,$.nodeName==="TEMPLATE"&&(e.push($),s.currentNode=$.content),($=s.nextNode())===null&&(s.currentNode=e.pop(),$=s.nextNode());if(P.type==="node"){let G=this.processor.handleTextExpression(this.options);G.insertAfterNode($.previousSibling),this.__parts.push(G)}else this.__parts.push(...this.processor.handleAttributeExpressions($,P.name,P.strings,this.options));p++}return Zn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var vi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:v=>v}),Fi=` ${St} `,Gt=class{constructor(t,e,n,s){this.strings=t,this.values=e,this.type=n,this.processor=s}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let s=0;s<t;s++){let p=this.strings[s],m=p.lastIndexOf("<!--");n=(m>-1||n)&&p.indexOf("-->",m+1)===-1;let P=Pn.exec(p);P===null?e+=p+(n?Fi:ti):e+=p.substr(0,P.index)+P[1]+P[2]+Oe+P[3]+St}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return vi!==void 0&&(e=vi.createHTML(e)),t.innerHTML=e,t}};var Mn=v=>v===null||!(typeof v=="object"||typeof v=="function"),In=v=>Array.isArray(v)||!!(v&&v[Symbol.iterator]),Le=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let s=0;s<n.length-1;s++)this.parts[s]=this._createPart()}_createPart(){return new Ze(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let p=n[0].value;if(typeof p=="symbol")return String(p);if(typeof p=="string"||!In(p))return p}let s="";for(let p=0;p<e;p++){s+=t[p];let m=n[p];if(m!==void 0){let P=m.value;if(Mn(P)||!In(P))s+=typeof P=="string"?P:String(P);else for(let $ of P)s+=typeof $=="string"?$:String($)}}return s+=t[e],s}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},Ze=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==gt&&(!Mn(t)||t!==this.value)&&(this.value=t,ye(t)||(this.committer.dirty=!0))}commit(){for(;ye(this.value);){let t=this.value;this.value=gt,t(this)}this.value!==gt&&this.committer.commit()}},be=class v{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Rt()),this.endNode=t.appendChild(Rt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Rt()),t.__insert(this.endNode=Rt())}insertAfterPart(t){t.__insert(this.startNode=Rt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ye(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}let t=this.__pendingValue;t!==gt&&(Mn(t)?t!==this.value&&this.__commitText(t):t instanceof Gt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):In(t)?this.__commitIterable(t):t===An?(this.value=An,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ne&&this.value.template===e)this.value.update(t.values);else{let n=new ne(e,t.processor,this.options),s=n._clone();n.update(t.values),this.__commitNode(s),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,s;for(let p of t)s=e[n],s===void 0&&(s=new v(this.options),e.push(s),n===0?s.appendIntoPart(this):s.insertAfterPart(e[n-1])),s.setValue(p),s.commit(),n++;n<e.length&&(e.length=n,this.clear(s&&s.endNode))}clear(t=this.startNode){ge(this.startNode.parentNode,t.nextSibling,this.endNode)}},tn=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;ye(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}if(this.__pendingValue===gt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=gt}},en=class extends Le{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Cn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Cn=class extends Ze{},xi=!1;(()=>{try{let v={get capture(){return xi=!0,!1}};window.addEventListener("test",v,v),window.removeEventListener("test",v,v)}catch{}})();var nn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=s=>this.handleEvent(s)}setValue(t){this.__pendingValue=t}commit(){for(;ye(this.__pendingValue);){let p=this.__pendingValue;this.__pendingValue=gt,p(this)}if(this.__pendingValue===gt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),s=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=Bi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=gt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Bi=v=>v&&(xi?{capture:v.capture,passive:v.passive,once:v.once}:v.capture);function ii(v){let t=ve.get(v.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},ve.set(v.type,t));let e=t.stringsArray.get(v.strings);if(e!==void 0)return e;let n=v.strings.join(St);return e=t.keyString.get(n),e===void 0&&(e=new me(v,v.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(v.strings,e),e}var ve=new Map;var ie=new WeakMap,si=(v,t,e)=>{let n=ie.get(t);n===void 0&&(ge(t,t.firstChild),ie.set(t,n=new be(Object.assign({templateFactory:ii},e))),n.appendInto(t)),n.setValue(v),n.commit()};var Rn=class{handleAttributeExpressions(t,e,n,s){let p=e[0];return p==="."?new en(t,e.slice(1),n).parts:p==="@"?[new nn(t,e.slice(1),s.eventContext)]:p==="?"?[new tn(t,e.slice(1),n)]:new Le(t,e,n).parts}handleTextExpression(t){return new be(t)}},ri=new Rn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var R=(v,...t)=>new Gt(v,t,"html",ri);var wi=(v,t)=>`${v}--${t}`,$n=!0;typeof window.ShadyCSS>"u"?$n=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),$n=!1);var zi=v=>t=>{let e=wi(t.type,v),n=ve.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},ve.set(e,n));let s=n.stringsArray.get(t.strings);if(s!==void 0)return s;let p=t.strings.join(St);if(s=n.keyString.get(p),s===void 0){let m=t.getTemplateElement();$n&&window.ShadyCSS.prepareTemplateDom(m,v),s=new me(t,m),n.keyString.set(p,s)}return n.stringsArray.set(t.strings,s),s},Gi=["html","svg"],qi=v=>{Gi.forEach(t=>{let e=ve.get(wi(t,v));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:s}}=n,p=new Set;Array.from(s.querySelectorAll("style")).forEach(m=>{p.add(m)}),ni(n,p)})})},ki=new Set,Vi=(v,t,e)=>{ki.add(v);let n=e?e.element:document.createElement("template"),s=t.querySelectorAll("style"),{length:p}=s;if(p===0){window.ShadyCSS.prepareTemplateStyles(n,v);return}let m=document.createElement("style");for(let G=0;G<p;G++){let X=s[G];X.parentNode.removeChild(X),m.textContent+=X.textContent}qi(v);let P=n.content;e?bi(e,m,P.firstChild):P.insertBefore(m,P.firstChild),window.ShadyCSS.prepareTemplateStyles(n,v);let $=P.querySelector("style");if(window.ShadyCSS.nativeShadow&&$!==null)t.insertBefore($.cloneNode(!0),t.firstChild);else if(e){P.insertBefore(m,P.firstChild);let G=new Set;G.add(m),ni(e,G)}},Ei=(v,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,s=ie.has(t),p=$n&&t.nodeType===11&&!!t.host,m=p&&!ki.has(n),P=m?document.createDocumentFragment():t;if(si(v,P,Object.assign({templateFactory:zi(n)},e)),m){let $=ie.get(P);ie.delete(P);let G=$.value instanceof ne?$.value.template:void 0;Vi(n,P,G),ge(t,t.firstChild),t.appendChild(P),ie.set(t,$)}!s&&p&&window.ShadyCSS.styleElement(t.host)};var Ti;window.JSCompiler_renameProperty=(v,t)=>v;var ui={toAttribute(v,t){switch(t){case Boolean:return v?"":null;case Object:case Array:return v==null?v:JSON.stringify(v)}return v},fromAttribute(v,t){switch(t){case Boolean:return v!==null;case Number:return v===null?null:Number(v);case Object:case Array:return JSON.parse(v)}return v}},Pi=(v,t)=>t!==v&&(t===t||v===v),oi={attribute:!0,type:String,converter:ui,reflect:!1,hasChanged:Pi},ai=1,li=4,ci=8,di=16,hi="finalized",De=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let s=this._attributeNameForProperty(n,e);s!==void 0&&(this._attributeToPropertyMap.set(s,n),t.push(s))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=oi){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Object.defineProperty(this.prototype,t,s)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(s){let p=this[t];this[e]=s,this.requestUpdateInternal(t,p,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||oi}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(hi)||t.finalize(),this[hi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let s of n)this.createProperty(s,e[s])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Pi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,s=e.converter||ui,p=typeof s=="function"?s:s.fromAttribute;return p?p(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,s=e.converter;return(s&&s.toAttribute||ui.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=oi){let s=this.constructor,p=s._attributeNameForProperty(t,n);if(p!==void 0){let m=s._propertyValueToAttribute(e,n);if(m===void 0)return;this._updateState=this._updateState|ci,m==null?this.removeAttribute(p):this.setAttribute(p,m),this._updateState=this._updateState&~ci}}_attributeToProperty(t,e){if(this._updateState&ci)return;let n=this.constructor,s=n._attributeToPropertyMap.get(t);if(s!==void 0){let p=n.getPropertyOptions(s);this._updateState=this._updateState|di,this[s]=n._propertyValueFromAttribute(e,p),this._updateState=this._updateState&~di}}requestUpdateInternal(t,e,n){let s=!0;if(t!==void 0){let p=this.constructor;n=n||p.getPropertyOptions(t),p._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&di)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):s=!1}!this._hasRequestedUpdate&&s&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|li;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&li}get hasUpdated(){return this._updateState&ai}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&ai||(this._updateState=this._updateState|ai,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~li}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ti=hi;De[Ti]=!0;var Ai=Element.prototype,Vs=Ai.msMatchesSelector||Ai.webkitMatchesSelector;var Nn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pi=Symbol(),sn=class{constructor(t,e){if(e!==pi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Nn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ii=v=>new sn(String(v),pi),Hi=v=>{if(v instanceof sn)return v.cssText;if(typeof v=="number")return v;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${v}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ci=(v,...t)=>{let e=t.reduce((n,s,p)=>n+Hi(s)+v[p+1],v[0]);return new sn(e,pi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Mi={},xe=class extends De{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(p,m)=>p.reduceRight((P,$)=>Array.isArray($)?e($,P):(P.add($),P),m),n=e(t,new Set),s=[];n.forEach(p=>s.unshift(p)),this._styles=s}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Nn){let n=Array.prototype.slice.call(e.cssRules).reduce((s,p)=>s+p.cssText,"");return Ii(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Nn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Mi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let s=document.createElement("style");s.textContent=n.cssText,this.renderRoot.appendChild(s)}))}render(){return Mi}};xe.finalized=!0;xe.render=Ei;xe.shadowRootOptions={mode:"open"};var j=(()=>{function rt(i,c){let l=[],o=0;for(;o<i.length;){if(!i[o]){o++;continue}let r=o,d=o+1;for(;d<i.length&&d-r<=c+1;)i[d]&&(r=d),d++;l.push([o,r]),o=r+1}return l}function Bn(i,c,l){let o=0;for(let g of i)g&&o++;if(!(l>0)||o*2<i.length)return null;let r=rt(i,3).filter(g=>(g[1]-g[0]+1)*l>=60),d=[];for(let g=0;g+1<r.length;g++){let x=r[g],T=r[g+1],M=c+(x[1]+1)*l,k=c+T[0]*l,C=0;for(let N=x[1]+1;N<T[0];N++)i[N]&&C++;k-M>=150&&k-M<=800&&C*2<T[0]-x[1]-1&&d.push([M,k])}return d}function Vt(i,c,l){let o=new Array(i.length).fill(!1);for(let r=0;r<i.length;r++){if(!l[r])continue;let d=[];for(let g=Math.max(0,r-2);g<=Math.min(i.length-1,r+2);g++)l[g]&&d.push(i[g]);d.sort((g,x)=>g-x),o[r]=d[d.length>>1]<.5*c}return o}function Se(i){let c=new Array(i.length).fill(!1);for(let l of rt(i,0))if(l[1]-l[0]+1>=5)for(let o=l[0];o<=l[1];o++)c[o]=!0;return c}function Ue(i,c,l,o,r){let d=Se(i),g=(C,N)=>{if(C<0||N>d.length)return!1;let q=0;for(let a=C;a<N;a++)d[a]||q++;return q>=8},x=C=>{let N=(C[1]+1-C[0])*c;return g(C[0]-15,C[0])&&g(C[1]+1,C[1]+1+15)&&N>=150&&N<=1200},T=rt(d,7);if(!l||!o)return T.filter(x);let M=r?T.filter(C=>C[1]-C[0]+1>=10):T,k=[];for(let C of rn(M,l,o,c)){let N=M.filter(q=>q[0]>=C[0]&&q[1]<=C[1]);if(x(C)&&(!r||N.length===1||N.some(x)))k.push(C);else for(let q of N)x(q)&&k.push([q[0],q[1]])}return k}function rn(i,c,l,o){let r=[];for(let d of i){let g=r[r.length-1];g&&(d[1]+1-g[0])*o<=1200&&jn(g[1]+1,d[0],c,l)?g[1]=d[1]:r.push([d[0],d[1]])}return r}function jn(i,c,l,o){let r=0;for(let d=i;d<c;d++)(l[d]||o[d])&&r++;return c-i<=29&&r>=c-i-7&&on(l,i,c)<=10&&on(o,i,c)<=12}function on(i,c,l){let o=0,r=0;for(let d=c;d<l;d++)o=i[d]?o+1:0,r=Math.max(r,o);return r}function an(i,c,l,o){let r=i,d=o?i.map((k,C)=>!k&&o[C]):null,g=o?i.map((k,C)=>k&&!o[C]):null,x=Ue(r,l,g,d,!0);if(o){r=new Array(i.length).fill(!1);let k=new Array(i.length).fill(!1);for(let C of x)for(let N=C[0];N<=C[1];N++)r[N]=i[N]&&o[N],k[N]=i[N]&&!o[N];x=Ue(r,l,k,d)}let T=Se(r),M=o?Gn(i,o,x,c,l):[];return x.map(k=>{let C=rt(T.slice(k[0],k[1]+1),0),N=ln(o?cn(C,k[0],i,o):C);return[c+(k[0]+N[0])*l,c+(k[0]+N[1]+1)*l]}).concat(M)}function ln(i){let c=0,l=i.length-1;for(;l>c&&i[l][1]-i[l][0]+1<10;)l--;for(;c<l&&i[c][1]-i[c][0]+1<10;)c++;return[i[c][0],i[l][1]]}function cn(i,c,l,o){let r=[];for(let d of i){let g=r[r.length-1];g&&!zn(c+g[1]+1,c+d[0],l,o)?g[1]=d[1]:r.push([d[0],d[1]])}return r}function zn(i,c,l,o){let r=0;for(let d=i;d<c;d++)if(!l[d]&&!o[d]||(r=o[d]?0:r+1,r>=5))return!0;return!1}function Gn(i,c,l,o,r){let d=Se(i),g=(T,M)=>{if(T<0||M>d.length)return!1;let k=0;for(let C=T;C<M;C++)d[C]||k++;return k>=12},x=[];for(let T of Ue(c,r)){if(l.some(q=>q[0]<=T[1]&&T[0]<=q[1]))continue;let M=0;for(let q=T[0];q<=T[1];q++)i[q]&&M++;if(M<.5*(T[1]-T[0]+1))continue;let k=-1,C=-1;for(let q=T[0];q<=T[1];q++)d[q]&&(k<0&&(k=q),C=q+1);if(k<0||(C-k)*r<150||!g(k-15,k)||!g(C,C+15))continue;let N=ln(cn(rt(d.slice(T[0],T[1]+1),0),T[0],i,c));x.push([o+(T[0]+N[0])*r,o+(T[0]+N[1]+1)*r])}return x}function qn(i,c){if(i===null)return c||[];if(c===null)return i;let l=[];for(let o of i)for(let r of c){let d=Math.max(o[0],r[0]),g=Math.min(o[1],r[1]);g-d<60||l.push([Math.abs(o[0]-r[0])<=90?r[0]:d,Math.abs(o[1]-r[1])<=90?r[1]:g])}return l}function dn(i,c,l){let o=Math.floor(c*.22),r=Math.floor(l*.22),d=o-1,g=r-1,x=d*g,T=[[0,0],[c-o,0],[0,l-r],[c-o,l-r]],M=T.map(()=>new Uint8Array(x>0?i*x:0)),k=new Array(i).fill(!1),C=-1;function N(h,w){if(!(x<=0||h<0||h>=i||w.length<c*l)){for(let E=0;E<T.length;E++){let I=T[E][0],O=T[E][1],F=M[E],A=h*x;for(let L=0;L<g;L++){let D=(O+L)*c+I;for(let K=0;K<d;K++){let U=w[D];F[A++]=Math.min(255,Math.abs(w[D+1]-U)+Math.abs(w[D+c]-U)),D++}}}k[h]=!0}}function q(h,w,E){let I=M[h],O=new Uint8Array(x);for(let D=0;D<x;D++){E.fill(0);for(let B of w)E[I[B*x+D]]++;let K=0,U=0;for(;K+E[U]<=w.length>>1;)K+=E[U++];O[D]=U}let F=Math.max(1,Array.from(O).sort((D,K)=>D-K)[Math.floor(x*.92)]),A=[],L=0;for(let D=0;D<x;D++)O[D]>=F&&(A.push(D),L+=O[D]);return A.length===0?null:{corner:h,median:O,mask:A,strength:L/A.length,whole:L}}function a(h,w,E,I){let O=null;for(let F=h;F<w;F++){let A=q(F,E,I);A!==null&&(O===null||A.strength>O.strength)&&(O=A)}return O}function u(h,w){let E=M[h.corner],I=new Float64Array(i),O=[];for(let F of w){let A=F*x,L=0;for(let D of h.mask)L+=Math.min(E[A+D],h.median[D]);I[F]=L/h.whole,O.push(I[F])}return O.sort((F,A)=>F-A),h.score=I,h.usual=O[O.length>>1],h}function _(){let h=[];for(let L=0;L<i;L++)k[L]&&h.push(L);if(x<=0||h.length<30)return null;let w=new Int32Array(256),E=L=>L!==null&&L.strength>=25?L:null,I=L=>L!==null&&L.strength>=30?L:null,O=a(2,M.length,h,w),F=C<0?E(a(0,2,h,w)):C<2?q(C,h,w):null,A=F!==null?F:C<0?E(O):q(C,h,w);return A===null?null:(C=A.corner,u(A,h),A.lower=F!==null&&I(O)!==null?u(O,h):null,A)}function y(h){let w=T[h.corner][0],E=T[h.corner][1];return{width:c,points:h.mask.map(I=>(E+Math.floor(I/d))*c+w+I%d),pattern:h.mask.map(I=>h.median[I]),whole:h.whole,usual:h.usual,strength:h.strength,lower:h.lower?y(h.lower):null,channel:h.corner<2}}function f(){let h=_();return h===null?null:y(h)}function S(){let h=_();return h===null?null:Vt(h.score,h.usual,k)}function b(){let h=_();if(h===null)return null;let w=Vt(h.score,h.usual,k),E=h.lower;return{strong:Tn(y(h)),each:k.map((I,O)=>I?[h.score[O]/h.usual,E?E.score[O]/E.usual:null,w[O]]:null)}}return{add:N,logo:f,gone:S,pictures:b,breaks:(h,w)=>{let E=_();if(E===null)return null;let I=E.lower?Vt(E.lower.score,E.lower.usual,k):null;return an(Vt(E.score,E.usual,k),h,w,I)}}}function un(i){return i.lower?Object.assign({},i,{lower:null}):i}function Vn(i,c,l){let o=0;for(let r of c)hn(i,r)>=.5*i.usual&&o++;return o>=l*c.length}function hn(i,c){let l=0;for(let o=0;o<i.points.length;o++){let r=i.points[o],d=c[r];l+=Math.min(Math.abs(c[r+1]-d)+Math.abs(c[r+i.width]-d),i.pattern[o])}return l/i.whole}function Hn(i){let c=String(i).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let l of c){let o;try{o=atob(l)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let r=d=>{if(d<0||d>=o.length)throw new RangeError("short");return o.charCodeAt(d)};try{if(r(13)===5&&!(r(18)&128))return(r(19)&128)!==0;for(let d=16;d+4<=o.length;d++){if(o.substr(d,4)!=="CUEI"||r(d-2)!==2)continue;let g=d+8;if(r(g)&128)continue;g++;let x=r(g);g++,x&128||(g+=1+6*r(g)),x&64&&(g+=5),g+=2+r(g+1);let T=r(g);if([34,48,50,52,54].indexOf(T)>=0)return!0;if([35,49,51,53,55].indexOf(T)>=0)return!1}}catch{return null}return null}return null}function Fe(i){let c=[];if(i.some(l=>l.signalled))for(let l of i)for(let o of l.marks){if(!o.opens)continue;let r=null;if(o.duration!==null)r=o.at+o.duration;else{let d=l.marks.filter(g=>g.at>o.at).map(g=>g.at);r=d.length>0?Math.min.apply(null,d):l.end}r!==null&&r>o.at&&c.push([o.at,r])}else{let l=o=>o.end-o.start;for(let o=1;o+1<i.length;o++){let r=i[o-1],d=i[o],g=i[o+1];if(r.end===null||d.end===null||g.end===null)continue;l(d)<10&&l(r)>=60&&l(r)<=420&&l(g)>=60&&l(g)<=420&&c.push([r.start,g.end])}if(c.length>0)for(let o=1;o+1<i.length;o++){let r=i[o-1],d=i[o],g=i[o+1];if(r.end===null||d.end===null)continue;l(d)>=60&&l(d)<=420&&l(r)>420&&(g.end===null||l(g)>420)&&c.push([d.start,d.end])}}return ot(c,10)}function ot(i,c){let l=[];for(let o of i.slice().sort((r,d)=>r[0]-d[0])){let r=l[l.length-1];r&&o[0]-r[1]<=c?r[1]=Math.max(r[1],o[1]):l.push([o[0],o[1]])}return l}let ct={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},H=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},ct),Nt=10,Ht=20,wt=10,dt=.05,se=.01,kt=.1,at=.2,Wt=6,pn=90,Ot=60,ut=100,Kt=3,Et=.25,Tt=.7,Pt=5,fn=40,Yt=2,Xt=24,Be=3,Lt=2,yt=.4,At=16,je=4,J=15,we=5,ke=3,re=.02,ze=.1,Dt=32,ht=90,bt=6,vt=4,Ee=2,_n=12,It=360,Te=60,Ut=2,xt=5,Ge=.5,Ft=.09,oe=.05,ae=1,pt=10,Bt=90,le=2,qe=4,Jt=180,ce=20,nt=24,de=4,Qt=3,ue=.5,Zt=60,Pe=20,Ae=27,Ct=65536,te=1e4;function Ie(i,c){return String.fromCharCode(i[c+4],i[c+5],i[c+6],i[c+7])}function Ce(i){let c=new DataView(i.buffer,i.byteOffset,i.byteLength),l=0;for(;i.length-l>=8;){let o=c.getUint32(l);if(o<8||l+o>Ct)return null;if(Ie(i,l)==="moof")return l+o;l+=o}return null}function he(i,c,l,o){let r=[],d=l;for(;o-d>=8;){let g=c.getUint32(d);if(g<8||g>o-d)break;r.push({type:Ie(i,d),from:d+8,to:d+g}),d+=g}return r}function gn(i){let c=Ce(i);if(c===null||c>i.length)return null;let l=new DataView(i.buffer,i.byteOffset,i.byteLength),o=he(i,l,0,c).pop();if(!o||o.type!=="moof")return null;let r=he(i,l,o.from,o.to).filter(x=>x.type==="traf")[0];if(!r)return null;let d=[],g=-1;for(let x of he(i,l,r.from,r.to)){if(x.type!=="tfhd"&&x.type!=="trun")continue;let T=x.from;if(x.to-T<8)return null;let M=l.getUint32(T)&16777215;if(x.type==="tfhd"){let k=T+8;if(M&1&&(k+=8),M&2&&(k+=4),M&8&&(k+=4),M&16){if(k+4>x.to)return null;g=l.getUint32(k)}}else{let k=l.getUint32(T+4),C=((M&256?1:0)+(M&512?1:0)+(M&1024?1:0)+(M&2048?1:0))*4,N=T+8+(M&1?4:0)+(M&4?4:0);if(k>te-d.length||N+k*C>x.to||!(M&512)&&g<0)return null;for(let q=0;q<k;q++)d.push(M&512?l.getUint32(N+(M&256?4:0)):g),N+=C}}return d}function mn(i,c,l,o){let r=[],d=0,g=0;for(let x=0;x<i.length;x++){let T=i[x];if(T>=0&&T<o.tiny){d++,g+=T;continue}d>=Nt&&d<=Ht&&g<=o.mean*d&&T>o.key&&r.push(c+x*l),d=0,g=0}return r}function Wn(i,c,l){let o=0,r=0;for(let T=i.length-1;T>=0&&i[T]<l.tiny;T--)o++,r+=i[T];let d=0,g=0;for(let T=1;T<i.length&&i[T]<l.tiny;T++)d++,g+=i[T];let x=i[0]<l.key/wt&&d<Nt&&i[1+d]>l.key;return{tail:o,tailBytes:r,head:x?d:-1,headBytes:g,frame:c}}function jt(i,c,l,o){if(i.tail<1||c.head<0)return null;let r=i.tail+1+c.head;return r<Nt||r>Ht||i.tailBytes+c.headBytes>o.mean*(r-1)?null:l+(1+c.head)*c.frame}function pe(i,c){let l={time:i.time,end:i.time+i.duration,height:i.height,ends:[],edges:null};if(c===null)return l;let o=i.duration/c.length;return o>=se&&o<=kt&&(l.ends=mn(c,i.time,o,ct[i.height]),l.edges=Wn(c,o,ct[i.height])),l}function Me(i,c){let l=[];for(let r of i)l.push(...r.ends);if(!c)return l;let o=i.slice().sort((r,d)=>r.height-d.height||r.time-d.time);for(let r=1;r<o.length;r++){let d=o[r-1],g=o[r];if(d.height!==g.height||Math.abs(g.time-d.end)>dt||d.edges===null||g.edges===null)continue;let x=jt(d.edges,g.edges,g.time,ct[g.height]);x!==null&&l.push(x)}return l}function Ve(i){let c=[];for(let o of i.slice().sort((r,d)=>r-d)){let r=c[c.length-1];r&&o-r[r.length-1]<=at||(r&&o-r[r.length-1]<=Ot?r.push(o):c.push([o]))}let l=[];for(let o=0;o<c.length;o++){let r=c[o],d=c[o+1],g=l[l.length-1];g&&!(g.length>=Kt&&r[0]-g[g.length-1]<=ut)&&(g=null),g&&r.length>=Kt?g.push(...r):g&&d&&d.length>=Kt&&d[0]-r[r.length-1]<=ut?(g.push(...r,...d),o++):l.push(r)}return l.filter(o=>o.length>=Wt&&o[o.length-1]-o[0]>=pn).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function ee(i,c){let l=c.filter(o=>o[0]<i[1]&&o[1]>i[1])[0];return l?[i[0],l[1]]:i}function W(i,c){let l=c.filter(o=>o.first!==void 0&&o[0]<i[1]&&o[1]>i[0]).map(o=>o.first);return l.length>0?Math.max(i[0],Math.min.apply(null,l)):i[0]}function Z(i,c){return c.filter(l=>l[0]<i[1]&&l[1]>i[1]).reduce((l,o)=>Math.max(l,o[1]),i[1])}function Mt(i,c,l){let o=l>0?c:c-Pt+1;if(o<0||o+Pt>i.length)return null;let r=i.slice(o,o+Pt);if(r.some(g=>g[1]===null))return null;let d=g=>g[2]===null||l>0&&g[2]<.5?g[1]:(g[1]+g[2])/2;return d(i[c])>=.5&&r.map(d).sort((g,x)=>g-x)[Pt>>1]>=Tt}let zt=i=>i[2]===null?i[1]:Math.max(i[1],i[2]);function Re(i,c){let l=c.filter(M=>M[1]!==null&&M[0]>=i[0]&&M[0]<=i[1]),o=l.filter(M=>M[3]).map(M=>M[0]-i[0]).concat([1/0])[0],r=null;for(let M=c.findIndex(k=>k[0]>=i[0])-1;M>=0;M--){let k=Mt(c,M,-1);if(k===null)break;if(k){r=c[M+1][0];break}}let d=null,g=c.findIndex(M=>M[0]>i[0]),x=c.findIndex(M=>M[0]>i[1]),T=x>0?Mt(c,x,1):null;for(;T===!1;)T=Mt(c,++x,1);if(T){let M=N=>N>g&&c[N][1]!==null&&zt(c[N])>=yt,k=1,C=-1;for(;;){if(M(x-1)){x--;continue}let N=0;for(let a=2;a<=Lt+2&&N===0;a++)x-a<=g||c.slice(x-a,x).some(u=>u[1]===null)||(zt(c[x-a])>=(a>Lt+1?Tt:.5)||a<=Lt+1&&M(x-a)&&M(x-a-1)&&c[x][0]-c[x-a-1][0]<=At)&&(N=a);if(N!==0){x-=N;continue}let q=k-- >0?yn(c,x,g):x;if(q===x)break;C=x,x=q}C>=0&&c[x-1][1]===null&&(x=C),c[x-1][1]!==null&&(d=c[x-1][0])}return{from:r,to:d,gone:l.filter(M=>M[3]).length/Math.max(1,l.length),seen:l.length,away:o}}function yn(i,c,l){let o=r=>i[r][1]!==null&&i[r+1][1]!==null&&i[r][3]&&i[r+1][3]&&Math.abs(i[r][1]-i[r+1][1])<=re&&i[r+1][0]-i[r][0]<=we;for(let r=c-1;r>=Math.max(c-1-ke,l+1);r--){if(i[r][1]===null)return c;let d=r;for(;d-1>l&&o(d-1);)d--;let g=r-d+1;if(g>J||d-1===l&&o(l))return c;if(g>=je&&i[d][1]>=ze)return i[d-1][1]!==null?d:c}return c}function bn(i){let c=[];for(let l of i.slice().sort((o,r)=>o-r))(c.length===0||l-c[c.length-1]>at)&&c.push(l);return c}function $e(i){for(let c of[1,2]){let l=i-c*Ge,o=Math.round(l/xt),r=l-o*xt;if(o>=c&&o*xt<=c*Dt&&r>=-Ft&&r<=oe)return!0}return!1}function vn(i,c,l,o){let r=i[c][0],d=i[l][0],g=-1;for(;g+1<o.length&&o[g+1]<=r+ae;)g++;let x=o.findIndex(k=>k>d+pt);if(g<0||x<0||!o.some(k=>k>r+pt&&k<d+ae))return!1;for(let k=g+1;k<=x;k++)if(!$e(o[k]-o[k-1]))return!1;let T=null,M=d;for(let k=l+1;k<i.length&&i[k][1]!==null&&i[k][3];k++)T===null&&(T=i[k][0]),M=i[k][0];return T!==null&&M-d>=Te&&o.filter(k=>k>T+pt&&k<=M+ae).length>=Ut}function He(i,c,l,o){let r=i.filter(k=>k[0]>=c&&k[0]<=l),d=bn(o),g=0,x=null,T=null,M=()=>{x!==null&&r[T][0]-r[x][0]>g&&!vn(r,x,T,d)&&(g=r[T][0]-r[x][0]),x=null};return r.forEach((k,C)=>{k[1]!==null&&(k[3]?M():(x===null&&(x=C),T=C))}),M(),g}function xn(i,c,l,o){let r=k=>{let C=l.filter(q=>q[0]>=k&&q[1]!==null),N=0;for(;N<C.length&&zt(C[N])>=yt;)N++;return N>0?C[N-1][0]+o:k};if(c.from===null)return r(i[0]);let d=l.filter(k=>k[0]<=i.first),g=d.some((k,C)=>C>=bt-1&&i.first-k[0]<=ht&&d.slice(C+1-bt,C+1).filter(N=>zt(N)>=.5).length>=vt),x=l[d.length],T=x!==void 0&&zt(x)>=yt,M=d.length;for(;g&&!T&&M>0&&d[M-1][1]!==null&&zt(d[M-1])<yt;)M--;return M<d.length&&He(d,c.from,d[M][0],[])<=Dt?r(Math.max(c.from,d[M][0])):r(Math.max(c.from,$e(i[0]-i.first)?i.first:i[0]))}function Kn(i,c,l,o,r){if(c.from===null)return l;let d=c.from,g=1;for(let x of o.filter(T=>T[0]>=c.from&&T[0]<=i.first))g=zt(x)>=yt?g+1:0,g>=Ee&&(x[0]-d<=_n||(g-1)*r>Dt)&&(d=x[0]+r);return i.first-d>It?l:Math.min(l,d)}function Yn(i,c,l,o,r,d){let g=[];for(let x of i){let T=d&&l!==null?Re(x,l):null,M=T===null?null:r?xn(x,T,l,o):x[0],k=T===null?null:En(T,o,r);if(T!==null&&Ye(T)&&k!==null&&k>M){let C=k-M>1200?Math.min(k,x[1]):k;if(C>M&&He(l,M,k,[])<=Dt){let N=r?Kn(x,T,M,l,o):M;g.push(Object.assign([x[0],x[1]],{first:x.first,from:M,to:C,offered:N}))}}else{if(T!==null&&Ye(T)&&k!==null)continue;c.some(C=>C[0]<=x[0]&&x[1]<=C[1])&&g.push(x)}}return g}function We(i,c,l,o,r=[]){if(!o)return i;let d=Re(i,c),g=En(d,l,!1);if(g===null)return i;let x=()=>g>i[0]&&He(c,i[0],g,r)<=Dt,T=Object.assign([i[0],g],{first:i.first,placed:!0});return Ye(d)?x()?T:null:Xn(i,d,c,g,r)&&x()?T:i}function Xn(i,c,l,o,r){if(c.gone<Et)return!1;let d=l.filter(k=>k[0]>=i[0]&&k[0]<=o),g=d.findIndex(k=>k[1]!==null&&k[3]);if(g<1)return!1;let x=bn(r),T=x.findIndex(k=>Math.abs(k-i.first)<=at),M=x.findIndex(k=>k>d[g-1][0]+pt);if(T<0||M-T<Be)return!1;for(let k=T+1;k<=M;k++)if(!$e(x[k]-x[k-1]))return!1;return!0}function Sn(i,c,l,o){let r=[],d=null,g=0,x=!1;for(let C=0;C<c.length;C++){let N=c[C];N[1]!==null&&N[3]?(d===null?(d=[N[0],N[0]],x=C>0&&c[C-1][1]!==null&&!c[C-1][3]):d[1]=N[0],g=0):d!==null&&++g>le&&(x&&r.push(d),d=null,g=0)}d!==null&&x&&r.push(d);let T=i.slice().sort((C,N)=>C-N),M=(C,N)=>N.some(q=>C.first<q[1]&&C[1]>q.first),k=[];for(let C of r){if(C[1]-C[0]<Bt||C[1]-C[0]>1200)continue;let N=[];for(let a of T)a<=C[0]-l||a>C[1]+ce||(N.length===0||a-N[N.length-1]>at)&&N.push(a);if(N.length<qe||N.some((a,u)=>u>0&&a-N[u-1]>Jt))continue;let q=Object.assign([N[1],N[N.length-2]],{first:N[0]});!M(q,o)&&!M(q,k)&&k.push(q)}return k}function Jn(i,c,l,o,r){let d=r?Sn(c,l,o,i).map(g=>We(g,l,o,!0,c)).filter(g=>g!==null&&g.placed):[];return i.map(g=>We(g,l,o,r,c)).filter(g=>g!==null).concat(d)}function Ke(i,c){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(i)||i.indexOf("<![CDATA[")!==-1)return null;let l=[],o=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,r=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,d;for(;(d=o.exec(i))!==null;){if(d[1].slice(-1)==="/")continue;r.lastIndex=o.lastIndex;let g=r.exec(i);if(g===null)return null;let x=i.slice(o.lastIndex,g.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(x!==""){let T=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(d[1]);if(T===null)return null;l.push([c+Number(T[1])*3600+Number(T[2])*60+Number(T[3]),x])}o.lastIndex=r.lastIndex}return l}function Ne(i,c){let l=c,o=[];for(let r of i)if(!(r.time+r.duration<=l)){if(!Array.isArray(r.cues)||!(r.duration>0)||!(r.time<=l+ue)||r.cues.some(d=>!(d[0]>=r.time-ue&&d[0]<=r.time+r.duration+ue)))break;for(let d of r.cues)o.push(d);l=r.time+r.duration}return o.sort((r,d)=>r[0]-d[0]||r[1].length-d[1].length),{until:l,each:o}}function fe(i){for(let c=1;c<i.length;c++){let l=i[c-1],o=i[c];if(l[1].length>=de&&o[1].length>l[1].length&&o[1].indexOf(l[1])===0&&o[0]-l[0]<=Qt)return l[0]}return null}function wn(i,c,l,o){if(!l)return null;let r=Re(Object.assign([i,i],{first:i}),c).to;if(r===null)return null;let d=r;if(o!==null){let g=Ne(o===void 0?[]:o,i);if(!(g.until>=r+Qt))return null;let x=fe(g.each.filter(T=>T[0]>=i));if(x!==null&&x<r&&(d=x),kn(i,d-nt,c,g.each))return null}return d-nt>i?d-nt:null}function kn(i,c,l,o){let r=Math.min(c,i+Zt);if(r-i<Pe)return!1;let d=new Set(o.filter(T=>T[0]>=i&&T[0]<r).map(T=>T[0]+" "+T[1])).size,g=l.filter(T=>T[1]!==null&&T[0]>i&&T[0]<=r),x=g.filter(T=>T[1]>=yt).length;return d*60>=Ae*(r-i)&&g.length>0&&x*5>=g.length*2}function Ye(i){return i.seen>0&&i.gone>=Et&&i.away<=Xt}function En(i,c,l){return i.to===null?null:i.to-(l?0:Yt*c)}function Tn(i){return i.channel&&i.strength>=fn}function Qn(i,c){let l=[],o=[];for(let r of i.concat([[1/0,null,null,!1]])){if(r[1]!==null&&r[3]){o.push(r[0]);continue}o.length>=c&&l.push([o[0],o[o.length-1]]),o=[]}return l}return{runs:rt,captionBreaks:Bn,gone:Vt,solid:Se,logoBreaks:an,combine:qn,track:dn,score:hn,alone:un,seenIn:Vn,opens:Hn,markedBreaks:Fe,merge:ot,moofEnd:Ce,frameSizes:gn,separatorEnds:mn,segmentBlacks:pe,blackEnds:Me,separatedBreaks:Ve,reachSeparated:ee,offeredFrom:W,askedEnd:Z,placed:Re,recordingSeparated:Yn,livePlaced:We,awaySeparated:Sn,liveSeparated:Jn,tail:wn,cues:Ke,captions:Ne,typed:fe,away:Qn,BLACKS:ct,PLAYED:H,SEP_WIDE_GAP_S:ut,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Ri(v){let mt=j.LOGO_MAX_S+160,_t=mt+120,st=3,_i=2e4,Ln=1e6,gi=400,Dn=4096,$t=Math.min.apply(null,Object.keys(j.BLACKS).map(Number)),Un=6,Fn=2,rt=480,Bn=20,Vt=8,Se=20,Ue=64,rn=5,jn=1,on=8,an=60,ln=4,cn=3e4,zn=4e3,Gn=60,qn=j.LOGO_MAX_S,dn=150,un=1e4,Vn=5*60*1e3,hn=10,Hn=2,Fe=2e4,ot=240,ct=135,H=0,Nt=null,Ht=!1,wt=null,dt=null,se=[],kt=[],at="none",Wt=null,pn=null,Ot=!1,ut=!1,Kt=[],Et=new Map,Tt=new Map,Pt=[],fn=0,Yt=new Map,Xt=[],Be=0,Lt="none",yt=[],At=null,je=[],J=null,we="none",ke=-1/0,re=0,ze=new Map,Dt=null,ht=new Map,bt=new Map,vt=new Map,Ee=0,_n=0,It=null,Te=!1,Ut=null,xt=!1,Ge=!1,Ft="none",oe=[],ae=0,pt=new Map,Bt=new Map,le=[],qe=[],Jt=0,ce="",nt=!1,de=[],Qt=[],ue=-1/0,Zt=[],Pe=0,Ae=new Map,Ct=[],te=null,Ie=0,Ce=[],he=0;function gn(a){let u=String(a).indexOf("?");return u<0?String(a):String(a).slice(0,u)}function mn(a,u){try{let _=a&&a.contentId,y=!!v.isLive(),f=_?gn(_):null;wt=_||null;let S=u&&u.live_thumbnails_url;dt=y&&typeof S=="string"&&S.indexOf("https://")===0?S.replace(/\/+$/,""):null;let b=u&&u.tail_thumbnails_url;ut=dt===null&&y&&typeof b=="string"&&b.indexOf("https://")===0,ut&&(dt=b.replace(/\/+$/,"")),xt=y&&!!(u&&u.separated_breaks===!0),Ge=!!(u&&u.edge_joined===!0);let h=!y&&!!(u&&u.recording)&&f!==null;if(pn=h?Wn(u.sheets):null,Ot=(h||xt)&&u.placed_breaks===!0,f!==null&&f===Nt&&y===Ht){h&&/^error/.test(at)&&(Wt={url:wt,name:Nt,mine:H});return}H++,Nt=f,Ht=y,It=null,Te=v.show(!1),se=[],kt=[],at=h?"waiting":"none",Xt=[],Be=0,Lt="none",yt=[],At=null,je=[],Kt=[],Et=new Map,Tt=new Map,Pt=[],J=null,we="none",ke=-1/0,re=0,Dt=null,ht=new Map,bt=new Map,vt=new Map,Ft=xt?"waiting":"none",oe=[],ae=0,pt=new Map,Bt=new Map,le=[],qe=[],Jt=0,ce="",nt=!1,de=[],Qt=[],ue=-1/0,Zt=[],Pe=0,Ae=new Map,Ct=[],te=null,Ie=0,Ce=[],he=0,Wt=h?{url:wt,name:Nt,mine:H}:null,fn=0}catch{at="error"}}function Wn(a){if(!a||typeof a!="object")return null;let{interval:u,first:_,last:y,across:f,urls:S}=a,b=h=>Number.isInteger(h)&&h>=0;return!(typeof u=="number"&&u>0&&u<=600)||!b(_)||!b(y)||_>y||!Number.isInteger(f)||f<1||f>100||!Array.isArray(S)||S.length===0||S.length>dn||!S.every(h=>typeof h=="string"&&h.indexOf("https://")===0)?null:{interval:u,first:_,last:y,across:f,urls:S.slice()}}function jt(a,u,_){let y=new Array(a.length),f=0,S=async()=>{for(;f<a.length;){let h=f++;y[h]=await _(a[h],h)}},b=[];for(let h=0;h<Math.min(u,a.length);h++)b.push(S());return Promise.all(b).then(()=>y)}async function pe(a,u){let _=new AbortController,y=setTimeout(()=>_.abort(),Fe);try{let f=await fetch(a,{credentials:"omit",signal:_.signal});if(!f.ok)throw new Error("http "+f.status);if(u===void 0)return await f.text();let S=f.body.getReader(),b=new TextDecoder,h="",w=0;for(;;){let{done:E,value:I}=await S.read();if(E)return h+b.decode();if(w+=I.length,w>u)return _.abort(),null;h+=b.decode(I,{stream:!0})}}finally{clearTimeout(y)}}function Me(a,u,_){return new Promise(y=>{let f=new Image,S=setTimeout(()=>{f.onload=null,f.onerror=null,y(null)},Fe);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(S);try{Ut===null&&(Ut=document.createElement("canvas")),(Ut.width!==u||Ut.height!==_)&&(Ut.width=u,Ut.height=_);let b=Ut.getContext("2d",{willReadFrequently:!0});b.drawImage(f,0,0,u,_),y(b.getImageData(0,0,u,_).data)}catch{y(null)}},f.onerror=()=>{clearTimeout(S),y(null)},f.src=a})}function Ve(a,u,_){let y=new Uint8Array(ot*ct),f=0;for(let S=0;S<ct;S++){let b=(S*u+_)*4;for(let h=0;h<ot;h++)y[f++]=a[b]*77+a[b+1]*150+a[b+2]*29>>8,b+=4}return y}function ee(a){let u=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return u?Number(u[1]||0)*3600+Number(u[2]||0)*60+Number(u[3]||0):NaN}function W(a,u){let _=[];for(let y=a.firstElementChild;y;y=y.nextElementSibling)y.localName===u&&_.push(y);return _}function Z(a,u){let _=W(a,"BaseURL")[0];return _&&_.textContent?new URL(_.textContent.trim(),u).href:u}function Mt(a,u,_,y){let f=y||W(a,"Representation")[0];if(!f)return[];let S=W(a,"SegmentTemplate")[0]||W(f,"SegmentTemplate")[0],b=S&&S.getAttribute("media");if(!b)return[];let h=Number(S.getAttribute("timescale")||1),w=Number(S.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(b))return[];let E=(U,B,z)=>U.replace(new RegExp("\\$"+B+"(?:%0(\\d{1,2})d)?\\$","g"),(Y,Q)=>Q?String(z).padStart(Number(Q),"0"):String(z)),I=(U,B)=>new URL(E(E(b.split("$RepresentationID$").join(f.getAttribute("id")),"Time",U),"Number",B),u).href,O=[],F=W(S,"SegmentTimeline")[0];if(F){let U=0,B=Number(S.getAttribute("startNumber")||1),z=W(F,"S");for(let Y=0;Y<z.length;Y++){let Q=z[Y];Q.getAttribute("t")!==null&&(U=Number(Q.getAttribute("t")));let ft=Number(Q.getAttribute("d")),_e=Number(Q.getAttribute("r")||0);if(!(ft>0))return[];if(_e<0){let Xe=Y+1<z.length?z[Y+1].getAttribute("t"):null,Oi=Xe!==null?Number(Xe):_*h+w;_e=Math.ceil((Oi-U)/ft)-1}if(!(_e>=0))return[];for(let Xe=0;Xe<=_e;Xe++)if(O.push({time:(U-w)/h,duration:ft/h,url:I(U,B)}),U+=ft,B++,O.length>un)return[]}return O}let A=Number(S.getAttribute("duration"))/h,L=Number(S.getAttribute("startNumber")||1);if(!(A>0))return[];let D=0;S.getAttribute("eptDelta")!==null?D=Number(S.getAttribute("eptDelta"))/h:D=(L-1)*A-w/h,D<0&&-D<A||(D=0);let K=S.getAttribute("endNumber")!==null?Number(S.getAttribute("endNumber")):L+Math.ceil((_-D)/A)-1;if(!(K>=L)||K-L+1>un)return[];for(let U=L;U<=K;U++)O.push({time:(U-L)*A+D,duration:A,url:I("",U)});return O}function zt(a){for(let u of W(a,"AdaptationSet")){if(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||""))continue;let _=W(u,"Representation")[0],y=W(u,"SegmentTemplate")[0]||_&&W(_,"SegmentTemplate")[0];if(!y)continue;let f=Number(y.getAttribute("presentationTimeOffset")||0)/Number(y.getAttribute("timescale")||1);return f>0&&isFinite(f)?f:0}return 0}async function Re(a,u){if(a.length===0)return null;let _=/<p\b[^<>]*>/g,y=0,f=await jt(a,4,async S=>{if(u!==H||y*20>a.length)return!0;try{let b=await pe(S.url,Ln).catch(()=>pe(S.url,Ln));if(b===null)throw new Error("too long");for(_.lastIndex=0;_.exec(b)!==null;){let h=b.indexOf("</p>",_.lastIndex);if(h<0)break;if(b.slice(_.lastIndex,h).replace(/<[^<>]*>/g,"").trim()!=="")return!0;_.lastIndex=h+4}return!1}catch{return y++,!0}});if(u!==H)throw new Error("superseded");if(y*20>f.length)throw new Error("captions unread");return j.captionBreaks(f,a[0].time,a[0].duration)}async function yn(a,u,_,y,f,S,b){if(a.length===0||a.length>dn||_!==1||!(u>0))return null;let h=u,w=a[0].duration/h,E=j.track(a.length*h,ot,ct),I=async B=>(await jt(B,1,async Y=>{if(f!==H)return!1;let Q=await Me(a[Y].url,u*ot,ct);if(Q===null&&f===H&&(Q=await Me(a[Y].url,u*ot,ct)),Q===null)return!1;for(let ft=0;ft<h;ft++)S(Y*h+ft)&&E.add(Y*h+ft,Ve(Q,u*ot,ft*ot));return!0})).every(Y=>Y),O=a.map((B,z)=>z).filter(B=>Array.from({length:h},(z,Y)=>B*h+Y).some(S));if(!await I(b?O:O.filter(B=>B%2===0)))throw new Error("thumbnails unread");let F=E.gone();if(F===null)return null;let A=B=>{if(B<0||B>=a.length)return!1;for(let z=B*h;z<(B+1)*h;z++)if(F[z])return!0;return!1};if(!b&&!await I(O.filter(B=>B%2===1&&(A(B-1)||A(B+1)))))throw new Error("thumbnails unread");let L=E.pictures();if(L===null)return null;let D=[];L.each.forEach((B,z)=>{let Y=a[0].time+z*w;Y>=0&&Y<=y&&D.push(B===null?[Y,null,null,!1]:[Y,B[0],B[1],B[2]])});let K=Math.max(0,w-4);return{breaks:(E.breaks(a[0].time,w)||[]).map(B=>[B[0],B[1]-K]).filter(B=>B[1]>B[0]),pictures:D,step:w,strong:L.strong}}async function bn(a,u,_){if(Yt.has(u)){let y=Yt.get(u);se=y.breaks,kt=y.blacks===null?[]:vn(y),at="known",y.blacks===null&&await $e(y,_);return}at="searching";try{let y=new DOMParser().parseFromString(await pe(a),"application/xml").documentElement,f=y?W(y,"Period"):[],S=y?ee(y.getAttribute("mediaPresentationDuration")):NaN;if(y&&(y.getAttribute("type")==="dynamic"||!(S>0)))throw new Error("not whole yet");if(!y||f.length!==1){_===H&&(at="not a recording");return}let b=Z(f[0],Z(y,a)),h=null,w=null,E=!1;for(let L of W(f[0],"AdaptationSet")){let D=W(L,"Representation")[0],K=L.getAttribute("mimeType")||D&&D.getAttribute("mimeType")||"",U=L.getAttribute("contentType")||K.split("/")[0];if(U==="text"&&h===null)h=await Re(Mt(L,b,S),_);else if(U==="image"&&!E){E=!0;let B=W(L,"EssentialProperty").concat(D?W(D,"EssentialProperty"):[]).filter(Y=>/thumbnail_tile$/.test(Y.getAttribute("schemeIdUri")||""))[0],z=/^(\d+)x(\d+)$/.exec(B&&B.getAttribute("value")||"");z&&(w=await yn(Mt(L,b,S),Number(z[1]),Number(z[2]),S,_,()=>!0,Ot))}if(_!==H)return}let I=E?null:pn;if(I!==null){let L=zt(f[0]),D=I.urls.map((K,U)=>({time:U*I.across*I.interval-L,duration:I.across*I.interval,url:K}));if(w=await yn(D,I.across,1,S,_,K=>K>=I.first&&K<=I.last,!0),_!==H)return}let O=w===null?null:w.breaks,F=j.combine(h,O).filter(L=>L[0]>0&&L[1]<S),A={breaks:F,blacks:null,pictures:w&&w.pictures,step:w&&w.step,strong:!!w&&w.strong,period:f[0],base:b,total:S};if(Yt.set(u,A),Yt.size>20&&Yt.delete(Yt.keys().next().value),_!==H)return;se=F,at="found "+F.length+" (captions "+(h===null?"none":h.length)+", logo "+(O===null?"none":O.length)+(I!==null?" from sheets":"")+")",await $e(A,_)}catch(y){_===H&&(at="error: "+String(y&&y.message).slice(0,40),setTimeout(()=>{_===H&&/^error/.test(at)&&(Wt={url:a,name:u,mine:_})},Vn*2**Math.min(fn++,12)))}}async function $e(a,u){let _=a.breaks.concat(Ot&&a.pictures!==null?j.away(a.pictures,Hn):[]);if(_.length===0){a.blacks=[];return}let y=await He(a.period,a.base,a.total,_,u);y!==null&&(a.blacks=y,u===H&&(kt=vn(a),Ft+=", breaks "+kt.length+" (placed "+kt.filter(f=>f.to!==void 0).length+")"))}function vn(a){return j.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,Ot)}async function He(a,u,_,y,f){let S=[];Ne(a).forEach((A,L)=>{for(let D of Mt(A.set,Z(A.rep,Z(A.set,u)),_,A.rep))S.push({time:D.time,duration:D.duration,url:D.url,height:L})});let b=new Map,h=j.SEP_WIDE_GAP_S,w=y.map(A=>[Math.max(0,A[0]-h),Math.min(_,A[1]+h)]),E=()=>j.blackEnds(Array.from(b.values()).filter(A=>typeof A!="string"),Ge);for(;;){let A=[];S.forEach((D,K)=>{!b.has(K)&&(!nt||D.height===$t)&&w.some(U=>D.time+D.duration>U[0]&&D.time<U[1])&&A.push(K)});for(let D=0;D<st&&A.length>0;D++){let K=await jt(A,nt?Fn:Un,B=>f===H?wn(S[B]):"stopped");if(f!==H)return null;let U=await kn(A.map(B=>S[B]),K);if(f!==H)return null;if(U){nt=!0,A=A.filter(B=>S[B].height===$t),D=-1;continue}A.forEach((B,z)=>b.set(B,K[z])),A=A.filter((B,z)=>typeof K[z]=="string")}let L=xn(w,E(),0,_);if(L.every((D,K)=>D[0]===w[K][0]&&D[1]===w[K][1]))break;w=L}let I=Array.from(b.entries()).filter(([A])=>!nt||S[A].height===$t);if(I.length===0)return null;let O=I.filter(([,A])=>typeof A=="string").length,F=E();return Ft="segments "+I.length+(nt?" whole "+$t+"p":"")+", blacks "+F.length+(O>0?", failed "+O:""),O*hn>I.length?null:j.separatedBreaks(F)}function xn(a,u,_,y){let f=j.SEP_WIDE_GAP_S,S=b=>u.some(h=>h>b-f&&h<b+f);return a.map(b=>[b[0]>_&&S(b[0])?Math.max(_,b[0]-f):b[0],b[1]<y&&S(b[1])?Math.min(y,b[1]+f):b[1]])}function Kn(a,u,_,y,f){let S=j.SEP_WIDE_GAP_S,b=a.slice();y?b.push([_-rt,_+S]):u===null&&!f&&b.push([_-rt,_+rt]);for(let w of u||[])b.some(E=>w>=E[0]&&w<=E[1])||b.push([w-S,w+S]);b.sort((w,E)=>w[0]-E[0]);let h=[];for(let w of b){let E=h[h.length-1];E&&w[0]<=E[1]?E[1]=Math.max(E[1],w[1]):h.push([w[0],w[1]])}return h.filter(w=>w[1]>=_-2*rt)}async function Yn(a){try{let u=new DOMParser().parseFromString(await pe(wt),"application/xml").documentElement;if(!u||a!==H)return;let _=Date.parse(u.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(_)){Lt="no start time";return}let y=W(u,"Period"),f=y.map(h=>ee(h.getAttribute("start"))),S=null,b=y.map((h,w)=>{let E=isFinite(f[w])?_+f[w]:S!==null?S:_,I=ee(h.getAttribute("duration")),O=isFinite(I)?E+I:w+1<f.length&&isFinite(f[w+1])?_+f[w+1]:null,F=W(h,"EventStream").filter(L=>(L.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),A=[];for(let L of F){let D=Number(L.getAttribute("timescale")||1),K=Number(L.getAttribute("presentationTimeOffset")||0);for(let U of W(L,"Event")){let B=j.opens(new XMLSerializer().serializeToString(U));if(B===null)continue;let z=Number(U.getAttribute("duration")||0)/D;A.push({at:E+(Number(U.getAttribute("presentationTime")||0)-K)/D,duration:z>0?z:null,opens:B})}}return S=O,{start:E,end:O,marks:A,signalled:F.length>0}});Xt=j.markedBreaks(b),Lt="periods "+y.length+", breaks "+Xt.length,ut&&(Kt=We(u,_)),xt&&(oe=Sn(u,_),Ae=Jn(u,_,oe),ae=Date.now()/1e3,Zt=Zt.filter(h=>{let w=Ae.get(h.name);return w&&Tn(w,h.sizes),!w}))}catch(u){a===H&&(Lt="error: "+String(u&&u.message).slice(0,40))}}function We(a,u){let _=[],y=Date.now()/1e3,f=Z(a,wt);for(let S of W(a,"Period")){let b=u+(ee(S.getAttribute("start"))||0),h=W(S,"AdaptationSet").filter(A=>A.getAttribute("contentType")==="text"),w=h.filter(A=>W(A,"Role").some(L=>L.getAttribute("value")==="caption"))[0]||h[h.length-1],E=w&&W(w,"Representation")[0],I=E&&(W(w,"SegmentTemplate")[0]||W(E,"SegmentTemplate")[0]);if(!I||!W(I,"SegmentTimeline")[0])continue;let O=b-Number(I.getAttribute("presentationTimeOffset")||0)/Number(I.getAttribute("timescale")||1),F=Z(E,Z(w,Z(S,f)));for(let A of Mt(w,F,y-b,E)){let L=b+A.time;_.push({time:L,duration:A.duration,url:A.url,origin:O,key:Math.round(L*100)})}}return _}async function Xn(a,u,_){let y=Kt.filter(b=>b.time<u&&b.time+b.duration>a).slice(0,gi),f=y.filter(b=>!Et.has(b.key)&&(Tt.get(b.key)||0)<st);if(await jt(f,4,async b=>{if(_===H)try{let h=await pe(b.url,_i);if(_!==H)return;let w=h===null?null:j.cues(h,b.origin);if(w===null)throw new Error("not a caption segment");Et.set(b.key,w),Tt.delete(b.key)}catch{_===H&&Tt.set(b.key,(Tt.get(b.key)||0)+1)}}),_!==H)return[];let S=(a-_t)*100;for(let b of Array.from(Et.keys()))b<S&&Et.delete(b);for(let b of Array.from(Tt.keys()))b<S&&Tt.delete(b);return y.map(b=>({time:b.time,duration:b.duration,cues:Et.has(b.key)?Et.get(b.key):null}))}function Sn(a,u){let _=[],y=Date.now()/1e3,f=Z(a,wt);for(let S of W(a,"Period")){let b=u+(ee(S.getAttribute("start"))||0);Ne(S).forEach((h,w)=>{let E=W(h.set,"SegmentTemplate")[0]||W(h.rep,"SegmentTemplate")[0];if(!E||!W(E,"SegmentTimeline")[0])return;let I=Z(h.rep,Z(h.set,Z(S,f)));for(let O of Mt(h.set,I,y-b,h.rep)){let F=b+O.time;_.push({time:F,duration:O.duration,url:O.url,height:w,key:w+" "+F})}})}return _}function Jn(a,u,_){let y=new Map(_.map(b=>[Ke(b.url),b])),f=Date.now()/1e3,S=Z(a,wt);for(let b of W(a,"Period")){let h=u+(ee(b.getAttribute("start"))||0),w=new Set(Array.from(Ne(b).values()).map(E=>E.rep));for(let E of W(b,"AdaptationSet"))if(!(E.getAttribute("contentType")!=="video"&&!/^video\//.test(E.getAttribute("mimeType")||"")))for(let I of W(E,"Representation")){let O=Number(I.getAttribute("height")||E.getAttribute("height"));if(!j.PLAYED[O]||w.has(I))continue;let F=W(E,"SegmentTemplate")[0]||W(I,"SegmentTemplate")[0];if(!F||!W(F,"SegmentTimeline")[0])continue;let A=Z(I,Z(E,Z(b,S)));for(let L of Mt(E,A,f-h,I))y.set(Ke(L.url),{time:h+L.time,duration:L.duration,height:O})}}return y}function Ke(a){let u=gn(a);return u.slice(u.lastIndexOf("/")+1)}function Ne(a){let u=new Map;for(let _ of W(a,"AdaptationSet"))if(!(_.getAttribute("contentType")!=="video"&&!/^video\//.test(_.getAttribute("mimeType")||"")))for(let y of W(_,"Representation")){let f=Number(y.getAttribute("bandwidth")),S=Number(y.getAttribute("height")||_.getAttribute("height"));if(!(f>0)||!j.BLACKS[S])continue;let b=u.get(S);(!b||f<Number(b.rep.getAttribute("bandwidth")))&&u.set(S,{set:_,rep:y})}return u}async function fe(a,u){let _=new AbortController,y=setTimeout(()=>_.abort(),Fe);try{let f={credentials:"omit",signal:_.signal};u!==null&&(f.headers={Range:"bytes=0-"+(u-1)});let S=await fetch(a,f);if(!S.ok)return"http "+S.status;let b=new Uint8Array(await S.arrayBuffer());return u!==null&&b.length>u?b.subarray(0,u):b}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(y)}}async function wn(a){let u=await fe(a.url,nt?null:Dn);if(typeof u=="string")return u;let _=j.moofEnd(u);if(_===null)return"no header";if(_>u.length&&(u=await fe(a.url,_)),typeof u=="string")return u;let y=j.frameSizes(u);return y===null||y.length===0?"no frames":j.segmentBlacks(a,y)}async function kn(a,u){if(nt||a.length===0||!u.every(S=>S==="TypeError"))return!1;let _=a.filter(S=>S.height===$t).pop(),y=_?await fe(_.url,null):"none",f=typeof y=="string"?y:await fe(_.url,Dn);return typeof y!="string"&&f==="TypeError"}function Ye(a){if(a===void 0)return!1;let u=a.times-st;return u<0||u<ln&&Date.now()/1e3-a.at>=an*2**u}function En(a,u){try{if(!xt||!u)return;let _=j.frameSizes(u instanceof Uint8Array?u:new Uint8Array(u));if(_===null||_.length===0)return;let y=Ke(a),f=Ae.get(y);f?Tn(f,_):(Zt.push({name:y,sizes:_}),Zt.length>Ue&&Zt.shift())}catch{}}function Tn(a,u){for(let f of j.separatorEnds(u,a.time,a.duration/u.length,j.PLAYED[a.height]))de.push(f);let _=[];for(let f of Qt.concat([[a.time,a.time+a.duration]]).sort((S,b)=>S[0]-b[0])){let S=_[_.length-1];S&&f[0]<=S[1]+.1?S[1]=Math.max(S[1],f[1]):_.push([f[0],f[1]])}ue=a.time,Pe++;let y=ue-2*rt;de=de.filter(f=>f>=y),Qt=_.filter(f=>f[1]>=y).map(f=>[Math.max(f[0],y),f[1]])}async function Qn(a,u,_,y,f){let S=a-rt,h=oe.reduce((U,B)=>Math.max(U,B.time+B.duration),-1/0)+(Date.now()/1e3-ae)-on,w=Math.min(u-jn,h,a+rt),E=_,I=te===null||a<te-rn||a>te+(E-Ie)+rn,O=Qt.some(U=>U[0]<=a&&U[1]>=a+Bn),F=y.some(U=>U[0]<=a-Vt&&U[1]>=a-Vt),A=I&&(te===null||!(O&&F));te=a,Ie=E,A&&(he=E),Ct=Kn(Ct,O?de:null,a,A,E-he<Se);let L=()=>j.blackEnds(Array.from(pt.values()),Ge),D=new Set;for(;;){let U=oe.filter(z=>(!nt||z.height===$t)&&z.time+z.duration>S&&z.time<w&&!D.has(z.key)&&Ct.some(Y=>z.time+z.duration>Y[0]&&z.time<Y[1])&&(!pt.has(z.key)||Ye(Bt.get(z.key))));if(U.forEach(z=>D.add(z.key)),U.length>0){let z=await jt(U,nt?Fn:Un,wn);if(f!==H)return;let Y=await kn(U,z);if(f!==H)return;if(Y){nt=!0,Jt+=U.length,ce="TypeError",Ft="segments "+pt.size+", whole "+$t+"p next, failed "+Jt+" ("+ce+")";return}U.forEach((Q,ft)=>{let _e=typeof z[ft]=="string";_e?(Bt.set(Q.key,{times:(Bt.has(Q.key)?Bt.get(Q.key).times:0)+1,at:Date.now()/1e3}),Jt++,ce=z[ft]):Bt.delete(Q.key),pt.set(Q.key,_e?j.segmentBlacks(Q,null):z[ft])})}let B=xn(Ct,L(),S,w);if(B.every((z,Y)=>z[0]===Ct[Y][0]&&z[1]===Ct[Y][1]))break;Ct=B}for(let U of Array.from(pt.keys()))pt.get(U).time>=a-2*rt||(pt.delete(U),Bt.delete(U));let K=L();le=j.separatedBreaks(K),qe=K,Ft="segments "+pt.size+(nt?" whole "+$t+"p":"")+", blacks "+K.length+", breaks "+le.length+(Jt>0?", failed "+Jt+" ("+ce+")":"")+(Pe>0?", played "+Pe:"")}async function i(a,u,_){let y=[];for(let h=a;h<=u;h+=4)(!ht.has(h)||vt.has(h)&&vt.get(h)<st)&&y.push(h);if(y.length===0)return;let f=J,S=dt,b=await jt(y,4,async h=>{if(_!==H)return null;let w=await Me(S+"/"+h,ot,ct);if(w===null)return null;let E=Ve(w,ot,0);return[j.score(f,E),f.lower?j.score(f.lower,E):null]});_!==H||f!==J||y.forEach((h,w)=>{b[w]===null?vt.set(h,(vt.get(h)||0)+1):vt.delete(h),ht.set(h,b[w]===null?f.usual:b[w][0]),f.lower&&bt.set(h,b[w]===null?f.lower.usual:b[w][1])})}async function c(a,u){let _=dt;return(await jt(a,4,async y=>{if(u!==H)return null;let f=await Me(_+"/"+y,ot,ct);return f===null?null:Ve(f,ot,0)})).filter(y=>y!==null)}function l(a){if(a.length===0)return null;let u=j.track(a.length,ot,ct);return a.forEach((_,y)=>u.add(y,_)),u.logo()}async function o(a,u,_){let y=[];for(let h=a-1200;h<=Math.min(u,a+1200);h+=28)y.push(h);let f=await c(y,_);if(_!==H)return;if(f.length===0){r(a);return}let S=l(f);S!==null&&S.channel&&ze.set(dt,j.alone(S));let b=null;if(S===null){let h=ze.get(dt);if(h&&j.seenIn(h,f,.4))b=h;else if(Dt!==dt){let w=await d(a,_);if(_!==H)return;w!==null&&(ze.set(dt,w),j.seenIn(w,f,.4)&&(b=w))}}ke=a,J=b||S,ht=new Map,bt=new Map,vt=new Map,we=J===null?"none in "+f.length+" pictures":"strength "+Math.round(J.strength)+(J.lower?", lower one "+Math.round(J.lower.strength):"")+(b!==null?", kept":""),J===null?r(a):re=0}function r(a){ke=a-900+Math.min(900,120*2**re),120*2**re<900&&re++}async function d(a,u){let _=null;for(let y=0;y<3;y++){let f=a-1200-y*2*1200,S=[];for(let w=f-2*1200;w<f;w+=28)S.push(w);let b=await c(S,u);if(u!==H)return null;if(b.length===0){if(y===0)return null;break}let h=l(b);if(h!==null&&h.channel){_=j.alone(h);break}}return Dt=dt,_}function g(a){let u=a;for(;ht.has(u-4);)u-=4;let _=[],y=[];for(let S=u;ht.has(S);S+=4)_.push(ht.get(S)),J.lower&&y.push(bt.has(S)?bt.get(S):J.lower.usual);let f=_.map(()=>!0);return{first:u,gone:j.gone(_,J.usual,f),lowerGone:J.lower?j.gone(y,J.lower.usual,f):null}}async function x(a,u,_,y=!0){let f=Math.floor(a/4)*4,S=Math.floor((u-12)/4)*4;if(f>S)return;let b=Math.abs(f-ke),h=yt.some(E=>E[0]<=f&&f<=E[1])&&b<=900+j.LOGO_MAX_S;if(b>900&&!h&&await o(f,S,_),J===null||_!==H)return;await i(f-64,Math.min(S,f+88),_);for(let E=0;E<4;E++){if(_!==H||!ht.has(f))return;let I=g(f),O=I.gone.length,F=I.first+O*4,A=j.runs(j.solid(I.gone),j.BRIDGE).concat(I.lowerGone?j.runs(j.solid(I.lowerGone),j.BRIDGE):[]),L=A.some(U=>U[1]+j.AROUND>=O&&(O-U[0])*4<=mt),D=(f-I.first)/4,K=A.some(U=>U[0]<j.AROUND&&U[1]>=D&&(U[1]+1)*4<=mt);if(L&&F<=S)await i(F,Math.min(S,F+120),_);else if(y&&K&&I.first>f-mt)await i(I.first-120,I.first-4,_);else break}if(_!==H||J===null||!ht.has(f))return;let w=g(f);if(yt=ut?[]:j.logoBreaks(w.gone,w.first,4,w.lowerGone),Ot||ut){let E=w.gone.map((I,O)=>{let F=w.first+O*4;if(vt.has(F))return[F,null,null,!1];let A=J.lower&&bt.has(F)?bt.get(F)/J.lower.usual:null;return[F,ht.get(F)/J.usual,A,I]});if(ut){let I=J.channel&&E.length>0?await Xn(E[0][0],E[E.length-1][0],_):[];if(_!==H)return;Pt=I}At={channel:J.channel,each:E}}for(let E of Array.from(ht.keys()))E<f-_t&&ht.delete(E);for(let E of Array.from(bt.keys()))E<f-_t&&bt.delete(E);for(let E of Array.from(vt.keys()))E<f-_t&&vt.delete(E)}function T(a){let u=Xt.filter(_=>_[0]<=a+Gn).pop();return u&&a<u[1]+qn?u[1]:null}function M(){let a=v.liveRange(),u=v.currentTime();if(!a||typeof u!="number"||!isFinite(u)||!isFinite(a.end))return null;let _=v.absoluteTime(u),y=v.absoluteTime(a.end),f=Date.now()/1e3;return typeof _!="number"||typeof y!="number"||!(_>f-86400&&_<f+600)||!(y>=_)?null:{at:_,end:y,wall:f}}async function k(a){if(Ee!==a){Ee=a;try{let u=M(),_=Ce;if(Ce=Qt,u===null)return;let y=u.end-u.at>60;if((y||xt)&&Date.now()-Be>=cn&&wt&&(Be=Date.now(),await Yn(a)),!y)return;if(xt&&a===H&&await Qn(u.at,u.end,u.wall,_,a),dt!==null&&a===H){let f=ut?T(u.at):u.at;f!==null&&await x(f,u.end,a,!ut)}}catch(u){we="error: "+String(u&&u.message).slice(0,40)}finally{Ee===a&&(Ee=0)}}}function C(){let a=null;try{let u=v.state();if(Nt!==null&&(u==="playing"||u==="paused")){let _=v.currentTime();if(Wt!==null&&u==="playing"){let f=Wt;Wt=null,f.mine===H&&bn(f.url,f.name,f.mine)}let y=f=>[f[0],f[1]-32];if(Ht){if(!v.joining()){let f=M();if(f!==null){let S=A=>f.at>=A[0]&&f.at<A[1]-1&&A[1]<=f.end-2,b=Ot&&At!==null?j.liveSeparated(le,qe,At.each,4,At.channel):le;je=b.filter(A=>A.placed).map(A=>[Math.round(A[0]),Math.round(A[1])]);let h=b.filter(A=>A.placed),w=yt.map(A=>[j.offeredFrom(A,b),j.reachSeparated(y(A),h)[1]]),E=b.filter(S)[0],I=w.filter(A=>A[1]<=f.end-2),O=A=>{let L=ut&&At!==null?j.tail(A[1],At.each,At.channel,Pt):null;return L===null?A:j.reachSeparated([A[0],L],Xt)},F=Xt.map(O).filter(S)[0]||E&&[E[0],E.placed?E[1]:j.askedEnd(E,I)]||w.filter(S)[0];if(F){let A=v.mediaTime(F[1]);typeof A=="number"&&isFinite(A)&&A>_&&(a=A)}}Date.now()-_n>=zn&&(_n=Date.now(),k(H))}}else{let f=I=>_>=I[0]&&_<I[1]-1,S=kt.map(I=>I.to===void 0?I:Object.assign([I.offered,I.to],{first:I.first,placed:!0})),b=I=>[I[0],S.filter(O=>O.placed&&O[0]<I[1]&&O[1]>I[0]).reduce((O,F)=>Math.min(O,F[1]),I[1])],h=S.filter(f)[0],w=se.map(I=>b([j.offeredFrom(I,S),j.reachSeparated(y(I),S.filter(O=>O.placed))[1]])),E=h?[h[0],h.placed?h[1]:j.askedEnd(h,w)]:w.filter(f)[0];E&&(a=E[1])}}}catch{a=null}It=a,Te=v.show(It!==null)}function N(){if(It===null||!Te)return!1;let a=It;return It=null,Te=v.show(!1),v.seek(a),!0}function q(){let a={live:Ht,offered:It!==null,skip_to:It};if(Ht){a.marked=Lt,a.logo=dt===null?"no pictures":we,a.found=yt.length,xt&&(a.separators=Ft),Ot&&(a.placed=je),ut&&(a.captions="segments "+Kt.length+", read "+Pt.filter(u=>u.cues!==null).length+" of "+Pt.length);try{let u=M();a.clock=u===null?"none":Math.round(Date.now()/1e3-u.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=at,a.breaks=se.map(u=>[Math.round(u[0]),Math.round(u[1])]),a.separators=Ft,a.separated=kt.map(u=>[Math.round(u[0]),Math.round(u[1])]),a.placed=kt.filter(u=>u.to!==void 0).map(u=>[Math.round(u.from),Math.round(u.to)]);return a}return{load:mn,tick:C,skip:N,report:q,played:En}}var Ni="0.1.22";function Wi(){let v=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(v),e=/wv|WebView/i.test(v)||window.navigator.standalone===!0;return t||e}var Ki={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function $i(v){if(!v)return"Inconnu";let t=v.toLowerCase();return Ki[t]||v.toUpperCase()}function On(v){let t=v.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,s=e.length%4;s&&(n+="=".repeat(4-s));let p=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(p)}catch{return null}}var fi=class extends xe{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ci`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Wi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ni}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let s=n.children.filter(p=>p.media_content_id.startsWith("cast:")).map(p=>({mediaContentId:p.media_content_id,title:p.title}));this._castTargets=s,this._isMobile&&s.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=s[0].mediaContentId),console.log(`[Molotov Panel] Found ${s.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(s=>{let p=On(s.media_content_id);return{mediaContentId:s.media_content_id,title:s.title,thumbnail:s.thumbnail,description:p?.desc||null,isFolder:!!p?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let p of e.children){if(!p.media_content_id.startsWith("tonight_program:"))continue;let m=p.media_content_id.split(":");if(m.length<6)continue;let P=m[1],$=decodeURIComponent(m[2]),G=decodeURIComponent(m[3]),X=parseInt(m[4])*1e3,V=parseInt(m[5])*1e3,et=m.length>6?decodeURIComponent(m.slice(6).join(":")):"",tt=p.title;tt.startsWith("\u{1F534} ")&&(tt=tt.substring(3));let it=tt.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);it&&(tt=it[1]);let lt={mediaContentId:p.media_content_id,title:tt,thumbnail:p.thumbnail,start:X,end:V,description:et};n.has(P)||n.set(P,{id:P,name:$,thumbnail:G,programs:[]}),n.get(P).programs.push(lt)}let s=Array.from(n.values());for(let p of s)p.programs.sort((m,P)=>m.start-P.start);this._tonightChannels=s,console.log(`[Molotov Panel] Loaded tonight EPG for ${s.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let s=this._recordingEpisodes[n]||[];if(s.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(s.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(s[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let s=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:s,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(s&&s.children){let p=this._parseEpisodeChildren(s.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:p},console.log(`[Molotov Panel] Found ${p.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch recording episodes:",s),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play recording episode failed:",s),this._playerError=s.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],s=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return s?`cast:${n}:${s}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=On(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,s]=e.split("|"),p=null;if(s)try{let tt=s,it=s.length%4;it&&(tt+="=".repeat(4-it)),p=decodeURIComponent(escape(atob(tt.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let m=n.split(":"),P,$,G;m[0]==="program"?(P=m[1],$=m[2]?parseInt(m[2])*1e3:null,G=m[3]?parseInt(m[3])*1e3:null):m[0]==="live"&&(P=m[1]);let X=t.title.split(" - "),V=X[0],et=X.slice(1).join(" - ")||"Direct";return{id:P,name:V,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:et,description:p,start:$,end:G},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(s&&s.children){let p=s.children.filter(m=>m.media_content_id.startsWith("replay:")).map(m=>this._parseReplayItem(m,t));this._channelPrograms={...this._channelPrograms,[n]:p}}}catch(s){console.error("[Molotov Panel] Failed to fetch channel replays:",s),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=On(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(s&&s.children){let p=s.children.filter(P=>P.media_content_id.startsWith("search_result:")).map(P=>this._parseSearchResult(P)),m=await this._filterResultsWithEpisodes(p,e,n);if(n!==this._searchToken)return;this._searchResults=m,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(s){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",s),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let s=t.map(async m=>{try{let P=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:m.mediaContentId,media_content_type:"search_result"});if(P&&P.children){let $=this._parseEpisodeChildren(P.children);if($.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[m.mediaContentId]:$}),m}return null}catch(P){return console.error(`[Molotov Panel] Failed to check episodes for "${m.title}":`,P),null}});return(await Promise.all(s)).filter(m=>m!==null)}_parseSearchResult(t){let e=On(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(s&&s.children){let p=this._parseEpisodeChildren(s.children);this._resultEpisodes={...this._resultEpisodes,[n]:p},console.log(`[Molotov Panel] Found ${p.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch episodes:",s),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,s){for(let p of Object.values(n)){let m=p.findIndex(P=>P.mediaContentId===t.mediaContentId);if(m!==-1){this._episodePlaylist=p,this._episodeIndex=m,this._episodeParentTitle=e,this._episodeIsRecording=s;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play episode failed:",s),this._playerError=s.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],s=(e.attributes.local_streams||{})[this._sessionId];if(s&&s.url&&this._localPlaybackInitiated){let p=s.url,m=s.drm,P=s.selected_track;if(!this._playing||this._currentStreamUrl!==p){this._currentStreamUrl=p,this._streamData={url:p,drm:m,selectedTrack:P,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:s.live_thumbnails_url,tail_thumbnails_url:s.tail_thumbnails_url,recording:s.recording,separated_breaks:s.separated_breaks,edge_joined:s.edge_joined,placed_breaks:s.placed_breaks,sheets:s.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let $=this._selectedChannel;$?.currentProgram?.start&&$?.currentProgram?.end?(this._isLive=!0,this._programStart=$.currentProgram.start,this._programEnd=$.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let p=e.attributes.active_casts,m=e.attributes.cast_target;this._activeCasts=p,this._focusedCastHost=m||null;let P=m?p[m]?.skip_to:null;this._castSkipTo=typeof P=="number"?P:null,(!this._castPlaying||this._castTarget!==m)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=m,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",m,"total casts:",Object.keys(p).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Ri(this._adSkipEnv(t,e));let s=this._streamData.selectedTrack,p="fr";s?.track_audio&&(p=s.track_audio),e.setInitialMediaSettingsFor("audio",{lang:p}),s?.track_text&&e.setInitialMediaSettingsFor("text",{lang:s.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,m=>{let P=m.error?.message||m.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",P),this._playerError=P,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,s),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,m=>{this._player===e&&this._adSkip&&m.request&&m.request.mediaType==="video"&&m.response&&this._adSkip.played(m.request.url,m.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let s=e.timeAsUTC();return typeof s=="number"&&isFinite(s)?s:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:s=>{let p=n();return p===null?null:p+(s-t.currentTime)},mediaTime:s=>{let p=n();return p===null?null:t.currentTime+(s-p)},show:s=>(this._adOffer!==s&&(this._adOffer=s,this.requestUpdate()),s),seek:s=>{t.currentTime=s}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((p,m)=>({index:m,lang:p.lang,label:$i(p.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(p=>p.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((p,m)=>({index:m,lang:p.lang,label:$i(p.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let p=this._player.getCurrentTrackFor("text");p&&(this._selectedTextIndex=n.findIndex(m=>m.index===p.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let p=t.getCurrentTrackFor("audio")?.lang||"",m="fr";if(e?.track_audio&&(m=e.track_audio),p!==m&&p!=="fra"&&p!=="fre"){let P=n.find($=>$.lang===m||$.lang==="fra"||$.lang==="fre");!P&&(p==="en"||p==="eng"||p==="qaa")&&(P=n.find($=>$.lang!=="en"&&$.lang!=="eng"&&$.lang!=="qaa")),P&&(console.log("[Molotov Panel] Switching audio to:",P.lang),t.setCurrentTrack(P))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),s=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let m=this._player.duration(),P=s*m;this._player.seek(P)}}else if(this._duration){let p=this.shadowRoot.querySelector("video");p&&(p.currentTime=s*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${n}:${s.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,s=!e&&!n;return R`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),s=this._formatClockTime(t.end),p=Date.now(),m=t.start<=p&&t.end>p,P=t.end<=p;return R`
      <div
        class="tonight-program ${m?"live":""} ${P?"past":""}"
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
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let s=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:s,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let p=Date.now();this._isLive=t.start<=p&&t.end>p,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let m=this._buildPlayMediaId(s);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:m,media_content_type:"video"})}catch(m){console.error("[Molotov Panel] Play tonight program failed:",m),this._playerError=m.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],s=this._recordingEpisodes[e]||[],p=this._loadingRecordingEpisodes[e],m=this._recordingEpisodes[e]!==void 0,P=!t.isFolder||m&&s.length<=1;return R`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${$=>this._toggleRecordingExpand($,t)}
          @keydown=${$=>this._activateOnKey($,()=>this._toggleRecordingExpand($,t))}
        >
          ${P?R`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:R`<ha-icon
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
                          @keydown=${G=>this._activateOnKey(G,()=>this._playRecordingEpisode($,t.title))}
                        >
                          ${$.thumbnail?R`<img class="episode-thumb" src=${$.thumbnail} loading="lazy" @load=${G=>G.target.style.display=""} @error=${G=>G.target.style.display="none"} />`:""}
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
                          @keydown=${P=>this._activateOnKey(P,()=>this._playEpisode(m,t.title))}
                        >
                          ${m.thumbnail?R`<img class="episode-thumb" src=${m.thumbnail} loading="lazy" @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${m.title}</div>
                            ${m.description?R`<div class="episode-desc">${m.description}</div>`:""}
                          </div>
                        </div>
                      `):R`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",s=e?.end?this._formatClockTime(e.end):"",p=n&&s?`${n} - ${s}`:"",m=this._expandedChannels[t.id],P=this._channelPrograms[t.id]||[],$=this._loadingPrograms[t.id];return R`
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
                ${p?R`<span class="program-time">(${p})</span>`:""}
              </div>
              ${e?.description?R`<div class="program-next">${e.description}</div>`:""}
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
        ${m?R`
              <div class="replay-list">
                ${$?R`<div class="replay-loading">Chargement...</div>`:P.length>0?P.map(G=>R`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(G)}
                          @keydown=${X=>this._activateOnKey(X,()=>this._playReplay(G))}
                        >
                          ${G.thumbnail?R`<img class="replay-thumb" src=${G.thumbnail} loading="lazy" @load=${X=>X.target.style.display=""} @error=${X=>X.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${G.title}</span>
                            ${G.description?R`<span class="replay-item-desc">${G.description}</span>`:""}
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
              @keydown=${P=>this._activateOnKey(P,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${m?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${p}</span>
              <span class="chip-stop" @click=${P=>this._stopSpecificCast(P,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let s=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:s}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(p){console.error("[Molotov Panel] Focus cast failed:",p)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let p=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:p}),await new Promise(m=>setTimeout(m,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(m){console.error("[Molotov Panel] Stop specific cast failed:",m)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let s=t.currentTarget.getBoundingClientRect(),m=(t.clientX-s.left)/s.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:m}),this._setCastPosition(m)}catch(P){console.error("[Molotov Panel] Seek failed:",P)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(s){console.error("[Molotov Panel] Volume change failed:",s)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",fi);console.log(`[Molotov Panel] Registered - v${Ni}`);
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
