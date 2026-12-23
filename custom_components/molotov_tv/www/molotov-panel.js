var Zn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ye=(x,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;x.removeChild(t),t=n}};var St=`{{lit-${String(Math.random()).slice(2)}}}`,ti=`<!--${St}-->`,mi=new RegExp(`${St}|${ti}`),$e="$lit$",be=class{constructor(t,e){this.parts=[],this.element=e;let n=[],s=[],f=document.createTreeWalker(e.content,133,null,!1),b=0,E=-1,$=0,{strings:z,values:{length:J}}=t;for(;$<J;){let V=f.nextNode();if(V===null){f.currentNode=s.pop();continue}if(E++,V.nodeType===1){if(V.hasAttributes()){let nt=V.attributes,{length:et}=nt,st=0;for(let ct=0;ct<et;ct++)yi(nt[ct].name,$e)&&st++;for(;st-- >0;){let ct=z[$],Vt=An.exec(ct)[2],mt=Vt.toLowerCase()+$e,_t=V.getAttribute(mt);V.removeAttribute(mt);let rt=_t.split(mi);this.parts.push({type:"attribute",index:E,name:Vt,strings:rt}),$+=rt.length-1}}V.tagName==="TEMPLATE"&&(s.push(V),f.currentNode=V.content)}else if(V.nodeType===3){let nt=V.data;if(nt.indexOf(St)>=0){let et=V.parentNode,st=nt.split(mi),ct=st.length-1;for(let Vt=0;Vt<ct;Vt++){let mt,_t=st[Vt];if(_t==="")mt=Ot();else{let rt=An.exec(_t);rt!==null&&yi(rt[2],$e)&&(_t=_t.slice(0,rt.index)+rt[1]+rt[2].slice(0,-$e.length)+rt[3]),mt=document.createTextNode(_t)}et.insertBefore(mt,V),this.parts.push({type:"node",index:++E})}st[ct]===""?(et.insertBefore(Ot(),V),n.push(V)):V.data=st[ct],$+=ct}}else if(V.nodeType===8)if(V.data===St){let nt=V.parentNode;(V.previousSibling===null||E===b)&&(E++,nt.insertBefore(Ot(),V)),b=E,this.parts.push({type:"node",index:E}),V.nextSibling===null?V.data="":(n.push(V),E--),$++}else{let nt=-1;for(;(nt=V.data.indexOf(St,nt+1))!==-1;)this.parts.push({type:"node",index:-1}),$++}}for(let V of n)V.parentNode.removeChild(V)}},yi=(x,t)=>{let e=x.length-t.length;return e>=0&&x.slice(e)===t},Qe=x=>x.index!==-1,Ot=()=>document.createComment(""),An=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ei=133;function ni(x,t){let{element:{content:e},parts:n}=x,s=document.createTreeWalker(e,ei,null,!1),f=Ze(n),b=n[f],E=-1,$=0,z=[],J=null;for(;s.nextNode();){E++;let V=s.currentNode;for(V.previousSibling===J&&(J=null),t.has(V)&&(z.push(V),J===null&&(J=V)),J!==null&&$++;b!==void 0&&b.index===E;)b.index=J!==null?-1:b.index-$,f=Ze(n,f),b=n[f]}z.forEach(V=>V.parentNode.removeChild(V))}var Li=x=>{let t=x.nodeType===11?0:1,e=document.createTreeWalker(x,ei,null,!1);for(;e.nextNode();)t++;return t},Ze=(x,t=-1)=>{for(let e=t+1;e<x.length;e++){let n=x[e];if(Qe(n))return e}return-1};function bi(x,t,e=null){let{element:{content:n},parts:s}=x;if(e==null){n.appendChild(t);return}let f=document.createTreeWalker(n,ei,null,!1),b=Ze(s),E=0,$=-1;for(;f.nextNode();)for($++,f.currentNode===e&&(E=Li(t),e.parentNode.insertBefore(t,e));b!==-1&&s[b].index===$;){if(E>0){for(;b!==-1;)s[b].index+=E,b=Ze(s,b);return}b=Ze(s,b)}}var Ui=new WeakMap;var ve=x=>typeof x=="function"&&Ui.has(x);var gt={},In={};var ie=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Zn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,s=document.createTreeWalker(t,133,null,!1),f=0,b=0,E,$=s.nextNode();for(;f<n.length;){if(E=n[f],!Qe(E)){this.__parts.push(void 0),f++;continue}for(;b<E.index;)b++,$.nodeName==="TEMPLATE"&&(e.push($),s.currentNode=$.content),($=s.nextNode())===null&&(s.currentNode=e.pop(),$=s.nextNode());if(E.type==="node"){let z=this.processor.handleTextExpression(this.options);z.insertAfterNode($.previousSibling),this.__parts.push(z)}else this.__parts.push(...this.processor.handleAttributeExpressions($,E.name,E.strings,this.options));f++}return Zn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var vi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:x=>x}),Fi=` ${St} `,qt=class{constructor(t,e,n,s){this.strings=t,this.values=e,this.type=n,this.processor=s}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let s=0;s<t;s++){let f=this.strings[s],b=f.lastIndexOf("<!--");n=(b>-1||n)&&f.indexOf("-->",b+1)===-1;let E=An.exec(f);E===null?e+=f+(n?Fi:ti):e+=f.substr(0,E.index)+E[1]+E[2]+$e+E[3]+St}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return vi!==void 0&&(e=vi.createHTML(e)),t.innerHTML=e,t}};var Rn=x=>x===null||!(typeof x=="object"||typeof x=="function"),Cn=x=>Array.isArray(x)||!!(x&&x[Symbol.iterator]),Ne=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let s=0;s<n.length-1;s++)this.parts[s]=this._createPart()}_createPart(){return new tn(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let f=n[0].value;if(typeof f=="symbol")return String(f);if(typeof f=="string"||!Cn(f))return f}let s="";for(let f=0;f<e;f++){s+=t[f];let b=n[f];if(b!==void 0){let E=b.value;if(Rn(E)||!Cn(E))s+=typeof E=="string"?E:String(E);else for(let $ of E)s+=typeof $=="string"?$:String($)}}return s+=t[e],s}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},tn=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==gt&&(!Rn(t)||t!==this.value)&&(this.value=t,ve(t)||(this.committer.dirty=!0))}commit(){for(;ve(this.value);){let t=this.value;this.value=gt,t(this)}this.value!==gt&&this.committer.commit()}},xe=class x{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ot()),this.endNode=t.appendChild(Ot())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ot()),t.__insert(this.endNode=Ot())}insertAfterPart(t){t.__insert(this.startNode=Ot()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ve(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}let t=this.__pendingValue;t!==gt&&(Rn(t)?t!==this.value&&this.__commitText(t):t instanceof qt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Cn(t)?this.__commitIterable(t):t===In?(this.value=In,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ie&&this.value.template===e)this.value.update(t.values);else{let n=new ie(e,t.processor,this.options),s=n._clone();n.update(t.values),this.__commitNode(s),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,s;for(let f of t)s=e[n],s===void 0&&(s=new x(this.options),e.push(s),n===0?s.appendIntoPart(this):s.insertAfterPart(e[n-1])),s.setValue(f),s.commit(),n++;n<e.length&&(e.length=n,this.clear(s&&s.endNode))}clear(t=this.startNode){ye(this.startNode.parentNode,t.nextSibling,this.endNode)}},en=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;ve(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}if(this.__pendingValue===gt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=gt}},nn=class extends Ne{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Mn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Mn=class extends tn{},xi=!1;(()=>{try{let x={get capture(){return xi=!0,!1}};window.addEventListener("test",x,x),window.removeEventListener("test",x,x)}catch{}})();var sn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=s=>this.handleEvent(s)}setValue(t){this.__pendingValue=t}commit(){for(;ve(this.__pendingValue);){let f=this.__pendingValue;this.__pendingValue=gt,f(this)}if(this.__pendingValue===gt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),s=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=Bi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=gt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Bi=x=>x&&(xi?{capture:x.capture,passive:x.passive,once:x.once}:x.capture);function ii(x){let t=Se.get(x.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Se.set(x.type,t));let e=t.stringsArray.get(x.strings);if(e!==void 0)return e;let n=x.strings.join(St);return e=t.keyString.get(n),e===void 0&&(e=new be(x,x.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(x.strings,e),e}var Se=new Map;var se=new WeakMap,si=(x,t,e)=>{let n=se.get(t);n===void 0&&(ye(t,t.firstChild),se.set(t,n=new xe(Object.assign({templateFactory:ii},e))),n.appendInto(t)),n.setValue(x),n.commit()};var $n=class{handleAttributeExpressions(t,e,n,s){let f=e[0];return f==="."?new nn(t,e.slice(1),n).parts:f==="@"?[new sn(t,e.slice(1),s.eventContext)]:f==="?"?[new en(t,e.slice(1),n)]:new Ne(t,e,n).parts}handleTextExpression(t){return new xe(t)}},ri=new $n;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var M=(x,...t)=>new qt(x,t,"html",ri);var wi=(x,t)=>`${x}--${t}`,Nn=!0;typeof window.ShadyCSS>"u"?Nn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Nn=!1);var zi=x=>t=>{let e=wi(t.type,x),n=Se.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},Se.set(e,n));let s=n.stringsArray.get(t.strings);if(s!==void 0)return s;let f=t.strings.join(St);if(s=n.keyString.get(f),s===void 0){let b=t.getTemplateElement();Nn&&window.ShadyCSS.prepareTemplateDom(b,x),s=new be(t,b),n.keyString.set(f,s)}return n.stringsArray.set(t.strings,s),s},Gi=["html","svg"],qi=x=>{Gi.forEach(t=>{let e=Se.get(wi(t,x));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:s}}=n,f=new Set;Array.from(s.querySelectorAll("style")).forEach(b=>{f.add(b)}),ni(n,f)})})},ki=new Set,Vi=(x,t,e)=>{ki.add(x);let n=e?e.element:document.createElement("template"),s=t.querySelectorAll("style"),{length:f}=s;if(f===0){window.ShadyCSS.prepareTemplateStyles(n,x);return}let b=document.createElement("style");for(let z=0;z<f;z++){let J=s[z];J.parentNode.removeChild(J),b.textContent+=J.textContent}qi(x);let E=n.content;e?bi(e,b,E.firstChild):E.insertBefore(b,E.firstChild),window.ShadyCSS.prepareTemplateStyles(n,x);let $=E.querySelector("style");if(window.ShadyCSS.nativeShadow&&$!==null)t.insertBefore($.cloneNode(!0),t.firstChild);else if(e){E.insertBefore(b,E.firstChild);let z=new Set;z.add(b),ni(e,z)}},Ei=(x,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,s=se.has(t),f=Nn&&t.nodeType===11&&!!t.host,b=f&&!ki.has(n),E=b?document.createDocumentFragment():t;if(si(x,E,Object.assign({templateFactory:zi(n)},e)),b){let $=se.get(E);se.delete(E);let z=$.value instanceof ie?$.value.template:void 0;Vi(n,E,z),ye(t,t.firstChild),t.appendChild(E),se.set(t,$)}!s&&f&&window.ShadyCSS.styleElement(t.host)};var Ti;window.JSCompiler_renameProperty=(x,t)=>x;var hi={toAttribute(x,t){switch(t){case Boolean:return x?"":null;case Object:case Array:return x==null?x:JSON.stringify(x)}return x},fromAttribute(x,t){switch(t){case Boolean:return x!==null;case Number:return x===null?null:Number(x);case Object:case Array:return JSON.parse(x)}return x}},Pi=(x,t)=>t!==x&&(t===t||x===x),oi={attribute:!0,type:String,converter:hi,reflect:!1,hasChanged:Pi},ai=1,li=4,ci=8,di=16,ui="finalized",Oe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let s=this._attributeNameForProperty(n,e);s!==void 0&&(this._attributeToPropertyMap.set(s,n),t.push(s))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=oi){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Object.defineProperty(this.prototype,t,s)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(s){let f=this[t];this[e]=s,this.requestUpdateInternal(t,f,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||oi}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(ui)||t.finalize(),this[ui]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let s of n)this.createProperty(s,e[s])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Pi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,s=e.converter||hi,f=typeof s=="function"?s:s.fromAttribute;return f?f(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,s=e.converter;return(s&&s.toAttribute||hi.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=oi){let s=this.constructor,f=s._attributeNameForProperty(t,n);if(f!==void 0){let b=s._propertyValueToAttribute(e,n);if(b===void 0)return;this._updateState=this._updateState|ci,b==null?this.removeAttribute(f):this.setAttribute(f,b),this._updateState=this._updateState&~ci}}_attributeToProperty(t,e){if(this._updateState&ci)return;let n=this.constructor,s=n._attributeToPropertyMap.get(t);if(s!==void 0){let f=n.getPropertyOptions(s);this._updateState=this._updateState|di,this[s]=n._propertyValueFromAttribute(e,f),this._updateState=this._updateState&~di}}requestUpdateInternal(t,e,n){let s=!0;if(t!==void 0){let f=this.constructor;n=n||f.getPropertyOptions(t),f._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&di)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):s=!1}!this._hasRequestedUpdate&&s&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|li;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&li}get hasUpdated(){return this._updateState&ai}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&ai||(this._updateState=this._updateState|ai,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~li}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ti=ui;Oe[Ti]=!0;var Ai=Element.prototype,Vs=Ai.msMatchesSelector||Ai.webkitMatchesSelector;var On=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pi=Symbol(),rn=class{constructor(t,e){if(e!==pi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(On?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Ii=x=>new rn(String(x),pi),Hi=x=>{if(x instanceof rn)return x.cssText;if(typeof x=="number")return x;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${x}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ci=(x,...t)=>{let e=t.reduce((n,s,f)=>n+Hi(s)+x[f+1],x[0]);return new rn(e,pi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Mi={},we=class extends Oe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(f,b)=>f.reduceRight((E,$)=>Array.isArray($)?e($,E):(E.add($),E),b),n=e(t,new Set),s=[];n.forEach(f=>s.unshift(f)),this._styles=s}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!On){let n=Array.prototype.slice.call(e.cssRules).reduce((s,f)=>s+f.cssText,"");return Ii(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):On?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Mi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let s=document.createElement("style");s.textContent=n.cssText,this.renderRoot.appendChild(s)}))}render(){return Mi}};we.finalized=!0;we.render=Ei;we.shadowRootOptions={mode:"open"};var U=(()=>{function ot(i,c){let a=[],o=0;for(;o<i.length;){if(!i[o]){o++;continue}let r=o,l=o+1;for(;l<i.length&&l-r<=c+1;)i[l]&&(r=l),l++;a.push([o,r]),o=r+1}return a}function jn(i,c,a){let o=0;for(let g of i)g&&o++;if(!(a>0)||o*2<i.length)return null;let r=ot(i,3).filter(g=>(g[1]-g[0]+1)*a>=60),l=[];for(let g=0;g+1<r.length;g++){let S=r[g],T=r[g+1],R=c+(S[1]+1)*a,w=c+T[0]*a,I=0;for(let N=S[1]+1;N<T[0];N++)i[N]&&I++;w-R>=150&&w-R<=800&&I*2<T[0]-S[1]-1&&l.push([R,w])}return l}function Ht(i,c,a){let o=new Array(i.length).fill(!1);for(let r=0;r<i.length;r++){if(!a[r])continue;let l=[];for(let g=Math.max(0,r-2);g<=Math.min(i.length-1,r+2);g++)a[g]&&l.push(i[g]);l.sort((g,S)=>g-S),o[r]=l[l.length>>1]<.5*c}return o}function ke(i){let c=new Array(i.length).fill(!1);for(let a of ot(i,0))if(a[1]-a[0]+1>=5)for(let o=a[0];o<=a[1];o++)c[o]=!0;return c}function Le(i,c,a,o,r){let l=ke(i),g=(I,N)=>{if(I<0||N>l.length)return!1;let G=0;for(let X=I;X<N;X++)l[X]||G++;return G>=8},S=I=>{let N=(I[1]+1-I[0])*c;return g(I[0]-15,I[0])&&g(I[1]+1,I[1]+1+15)&&N>=150&&N<=1200},T=ot(l,7);if(!a||!o)return T.filter(S);let R=r?T.filter(I=>I[1]-I[0]+1>=10):T,w=[];for(let I of on(R,a,o,c)){let N=R.filter(G=>G[0]>=I[0]&&G[1]<=I[1]);if(S(I)&&(!r||N.length===1||N.some(S)))w.push(I);else for(let G of N)S(G)&&w.push([G[0],G[1]])}return w}function on(i,c,a,o){let r=[];for(let l of i){let g=r[r.length-1];g&&(l[1]+1-g[0])*o<=1200&&zn(g[1]+1,l[0],c,a)?g[1]=l[1]:r.push([l[0],l[1]])}return r}function zn(i,c,a,o){let r=0;for(let l=i;l<c;l++)(a[l]||o[l])&&r++;return c-i<=29&&r>=c-i-7&&an(a,i,c)<=10&&an(o,i,c)<=12}function an(i,c,a){let o=0,r=0;for(let l=c;l<a;l++)o=i[l]?o+1:0,r=Math.max(r,o);return r}function ln(i,c,a,o){let r=i,l=o?i.map((w,I)=>!w&&o[I]):null,g=o?i.map((w,I)=>w&&!o[I]):null,S=Le(r,a,g,l,!0);if(o){r=new Array(i.length).fill(!1);let w=new Array(i.length).fill(!1);for(let I of S)for(let N=I[0];N<=I[1];N++)r[N]=i[N]&&o[N],w[N]=i[N]&&!o[N];S=Le(r,a,w,l)}let T=ke(r),R=o?qn(i,o,S,c,a):[];return S.map(w=>{let I=ot(T.slice(w[0],w[1]+1),0),N=cn(o?dn(I,w[0],i,o):I);return[c+(w[0]+N[0])*a,c+(w[0]+N[1]+1)*a]}).concat(R)}function cn(i){let c=0,a=i.length-1;for(;a>c&&i[a][1]-i[a][0]+1<10;)a--;for(;c<a&&i[c][1]-i[c][0]+1<10;)c++;return[i[c][0],i[a][1]]}function dn(i,c,a,o){let r=[];for(let l of i){let g=r[r.length-1];g&&!Gn(c+g[1]+1,c+l[0],a,o)?g[1]=l[1]:r.push([l[0],l[1]])}return r}function Gn(i,c,a,o){let r=0;for(let l=i;l<c;l++)if(!a[l]&&!o[l]||(r=o[l]?0:r+1,r>=5))return!0;return!1}function qn(i,c,a,o,r){let l=ke(i),g=(T,R)=>{if(T<0||R>l.length)return!1;let w=0;for(let I=T;I<R;I++)l[I]||w++;return w>=12},S=[];for(let T of Le(c,r)){if(a.some(G=>G[0]<=T[1]&&T[0]<=G[1]))continue;let R=0;for(let G=T[0];G<=T[1];G++)i[G]&&R++;if(R<.5*(T[1]-T[0]+1))continue;let w=-1,I=-1;for(let G=T[0];G<=T[1];G++)l[G]&&(w<0&&(w=G),I=G+1);if(w<0||(I-w)*r<150||!g(w-15,w)||!g(I,I+15))continue;let N=cn(dn(ot(l.slice(T[0],T[1]+1),0),T[0],i,c));S.push([o+(T[0]+N[0])*r,o+(T[0]+N[1]+1)*r])}return S}function Vn(i,c){if(i===null)return c||[];if(c===null)return i;let a=[];for(let o of i)for(let r of c){let l=Math.max(o[0],r[0]),g=Math.min(o[1],r[1]);g-l<60||a.push([Math.abs(o[0]-r[0])<=90?r[0]:l,Math.abs(o[1]-r[1])<=90?r[1]:g])}return a}function hn(i,c,a){let o=Math.floor(c*.22),r=Math.floor(a*.22),l=o-1,g=r-1,S=l*g,T=[[0,0],[c-o,0],[0,a-r],[c-o,a-r]],R=T.map(()=>new Uint8Array(S>0?i*S:0)),w=new Array(i).fill(!1),I=-1;function N(d,p){if(!(S<=0||d<0||d>=i||p.length<c*a)){for(let m=0;m<T.length;m++){let y=T[m][0],v=T[m][1],k=R[m],P=d*S;for(let A=0;A<g;A++){let O=(v+A)*c+y;for(let B=0;B<l;B++){let C=p[O];k[P++]=Math.min(255,Math.abs(p[O+1]-C)+Math.abs(p[O+c]-C)),O++}}}w[d]=!0}}function G(d,p,m){let y=R[d],v=new Uint8Array(S);for(let O=0;O<S;O++){m.fill(0);for(let F of p)m[y[F*S+O]]++;let B=0,C=0;for(;B+m[C]<=p.length>>1;)B+=m[C++];v[O]=C}let k=Math.max(1,Array.from(v).sort((O,B)=>O-B)[Math.floor(S*.92)]),P=[],A=0;for(let O=0;O<S;O++)v[O]>=k&&(P.push(O),A+=v[O]);return P.length===0?null:{corner:d,median:v,mask:P,strength:A/P.length,whole:A}}function X(d,p,m,y){let v=null;for(let k=d;k<p;k++){let P=G(k,m,y);P!==null&&(v===null||P.strength>v.strength)&&(v=P)}return v}function Gt(d,p){let m=R[d.corner],y=new Float64Array(i),v=[];for(let k of p){let P=k*S,A=0;for(let O of d.mask)A+=Math.min(m[P+O],d.median[O]);y[k]=A/d.whole,v.push(y[k])}return v.sort((k,P)=>k-P),d.score=y,d.usual=v[v.length>>1],d}function Re(){let d=[];for(let A=0;A<i;A++)w[A]&&d.push(A);if(S<=0||d.length<30)return null;let p=new Int32Array(256),m=A=>A!==null&&A.strength>=25?A:null,y=A=>A!==null&&A.strength>=30?A:null,v=X(2,R.length,d,p),k=I<0?m(X(0,2,d,p)):I<2?G(I,d,p):null,P=k!==null?k:I<0?m(v):G(I,d,p);return P===null?null:(I=P.corner,Gt(P,d),P.lower=k!==null&&y(v)!==null?Gt(v,d):null,P)}function Xe(d){let p=T[d.corner][0],m=T[d.corner][1];return{width:c,points:d.mask.map(y=>(m+Math.floor(y/l))*c+p+y%l),pattern:d.mask.map(y=>d.median[y]),whole:d.whole,usual:d.usual,strength:d.strength,lower:d.lower?Xe(d.lower):null,channel:d.corner<2}}function h(){let d=Re();return d===null?null:Xe(d)}function u(){let d=Re();return d===null?null:Ht(d.score,d.usual,w)}function _(){let d=Re();if(d===null)return null;let p=Ht(d.score,d.usual,w),m=d.lower;return{strong:Tn(Xe(d)),each:w.map((y,v)=>y?[d.score[v]/d.usual,m?m.score[v]/m.usual:null,p[v]]:null)}}return{add:N,logo:h,gone:u,pictures:_,breaks:(d,p)=>{let m=Re();if(m===null)return null;let y=m.lower?Ht(m.lower.score,m.lower.usual,w):null;return ln(Ht(m.score,m.usual,w),d,p,y)}}}function un(i){return i.lower?Object.assign({},i,{lower:null}):i}function Hn(i,c,a){let o=0;for(let r of c)pn(i,r)>=.5*i.usual&&o++;return o>=a*c.length}function pn(i,c){let a=0;for(let o=0;o<i.points.length;o++){let r=i.points[o],l=c[r];a+=Math.min(Math.abs(c[r+1]-l)+Math.abs(c[r+i.width]-l),i.pattern[o])}return a/i.whole}function Wn(i){let c=String(i).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let a of c){let o;try{o=atob(a)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let r=l=>{if(l<0||l>=o.length)throw new RangeError("short");return o.charCodeAt(l)};try{if(r(13)===5&&!(r(18)&128))return(r(19)&128)!==0;for(let l=16;l+4<=o.length;l++){if(o.substr(l,4)!=="CUEI"||r(l-2)!==2)continue;let g=l+8;if(r(g)&128)continue;g++;let S=r(g);g++,S&128||(g+=1+6*r(g)),S&64&&(g+=5),g+=2+r(g+1);let T=r(g);if([34,48,50,52,54].indexOf(T)>=0)return!0;if([35,49,51,53,55].indexOf(T)>=0)return!1}}catch{return null}return null}return null}function Ue(i){let c=[];if(i.some(a=>a.signalled))for(let a of i)for(let o of a.marks){if(!o.opens)continue;let r=null;if(o.duration!==null)r=o.at+o.duration;else{let l=a.marks.filter(g=>g.at>o.at).map(g=>g.at);r=l.length>0?Math.min.apply(null,l):a.end}r!==null&&r>o.at&&c.push([o.at,r])}else{let a=o=>o.end-o.start;for(let o=1;o+1<i.length;o++){let r=i[o-1],l=i[o],g=i[o+1];if(r.end===null||l.end===null||g.end===null)continue;a(l)<10&&a(r)>=60&&a(r)<=420&&a(g)>=60&&a(g)<=420&&c.push([r.start,g.end])}if(c.length>0)for(let o=1;o+1<i.length;o++){let r=i[o-1],l=i[o],g=i[o+1];if(r.end===null||l.end===null)continue;a(l)>=60&&a(l)<=420&&a(r)>420&&(g.end===null||a(g)>420)&&c.push([l.start,l.end])}}return at(c,10)}function at(i,c){let a=[];for(let o of i.slice().sort((r,l)=>r[0]-l[0])){let r=a[a.length-1];r&&o[0]-r[1]<=c?r[1]=Math.max(r[1],o[1]):a.push([o[0],o[1]])}return a}let dt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},H=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},dt),Ut=10,Wt=20,Tt=10,ht=.05,re=.01,Pt=.1,lt=.2,Kt=6,fn=90,Dt=60,ut=100,Yt=3,At=.25,It=.7,Ct=5,_n=40,Xt=2,Jt=24,De=3,Ft=2,wt=.4,Mt=16,Fe=4,Q=15,Ee=5,Te=3,oe=.02,Be=.1,Qt=32,pt=90,yt=6,bt=4,Pe=60,gn=2,vt=5,Ae=.5,Bt=.09,Rt=.05,ae=1,xt=10,le=90,je=2,kt=4,jt=180,ce=20,de=24,Zt=4,te=3,it=.5,he=60,ue=20,ze=27,ee=65536,Ie=1e4;function pe(i,c){return String.fromCharCode(i[c+4],i[c+5],i[c+6],i[c+7])}function Et(i){let c=new DataView(i.buffer,i.byteOffset,i.byteLength),a=0;for(;i.length-a>=8;){let o=c.getUint32(a);if(o<8||a+o>ee)return null;if(pe(i,a)==="moof")return a+o;a+=o}return null}function $t(i,c,a,o){let r=[],l=a;for(;o-l>=8;){let g=c.getUint32(l);if(g<8||g>o-l)break;r.push({type:pe(i,l),from:l+8,to:l+g}),l+=g}return r}function Ge(i){let c=Et(i);if(c===null||c>i.length)return null;let a=new DataView(i.buffer,i.byteOffset,i.byteLength),o=$t(i,a,0,c).pop();if(!o||o.type!=="moof")return null;let r=$t(i,a,o.from,o.to).filter(S=>S.type==="traf")[0];if(!r)return null;let l=[],g=-1;for(let S of $t(i,a,r.from,r.to)){if(S.type!=="tfhd"&&S.type!=="trun")continue;let T=S.from;if(S.to-T<8)return null;let R=a.getUint32(T)&16777215;if(S.type==="tfhd"){let w=T+8;if(R&1&&(w+=8),R&2&&(w+=4),R&8&&(w+=4),R&16){if(w+4>S.to)return null;g=a.getUint32(w)}}else{let w=a.getUint32(T+4),I=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,N=T+8+(R&1?4:0)+(R&4?4:0);if(w>Ie-l.length||N+w*I>S.to||!(R&512)&&g<0)return null;for(let G=0;G<w;G++)l.push(R&512?a.getUint32(N+(R&256?4:0)):g),N+=I}}return l}function Ce(i,c,a,o){let r=[],l=0,g=0;for(let S=0;S<i.length;S++){let T=i[S];if(T>=0&&T<o.tiny){l++,g+=T;continue}l>=Ut&&l<=Wt&&g<=o.mean*l&&T>o.key&&r.push(c+S*a),l=0,g=0}return r}function qe(i,c,a){let o=0,r=0;for(let T=i.length-1;T>=0&&i[T]<a.tiny;T--)o++,r+=i[T];let l=0,g=0;for(let T=1;T<i.length&&i[T]<a.tiny;T++)l++,g+=i[T];let S=i[0]<a.key/Tt&&l<Ut&&i[1+l]>a.key;return{tail:o,tailBytes:r,head:S?l:-1,headBytes:g,frame:c}}function mn(i,c,a,o){if(i.tail<1||c.head<0)return null;let r=i.tail+1+c.head;return r<Ut||r>Wt||i.tailBytes+c.headBytes>o.mean*(r-1)?null:a+(1+c.head)*c.frame}function Kn(i,c){let a={time:i.time,end:i.time+i.duration,height:i.height,ends:[],edges:null};if(c===null)return a;let o=i.duration/c.length;return o>=re&&o<=Pt&&(a.ends=Ce(c,i.time,o,dt[i.height]),a.edges=qe(c,o,dt[i.height])),a}function Yn(i,c){let a=[];for(let r of i)a.push(...r.ends);if(!c)return a;let o=i.slice().sort((r,l)=>r.height-l.height||r.time-l.time);for(let r=1;r<o.length;r++){let l=o[r-1],g=o[r];if(l.height!==g.height||Math.abs(g.time-l.end)>ht||l.edges===null||g.edges===null)continue;let S=mn(l.edges,g.edges,g.time,dt[g.height]);S!==null&&a.push(S)}return a}function zt(i){let c=[];for(let o of i.slice().sort((r,l)=>r-l)){let r=c[c.length-1];r&&o-r[r.length-1]<=lt||(r&&o-r[r.length-1]<=Dt?r.push(o):c.push([o]))}let a=[];for(let o=0;o<c.length;o++){let r=c[o],l=c[o+1],g=a[a.length-1];g&&!(g.length>=Yt&&r[0]-g[g.length-1]<=ut)&&(g=null),g&&r.length>=Yt?g.push(...r):g&&l&&l.length>=Yt&&l[0]-r[r.length-1]<=ut?(g.push(...r,...l),o++):a.push(r)}return a.filter(o=>o.length>=Kt&&o[o.length-1]-o[0]>=fn).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function fe(i,c){let a=c.filter(o=>o[0]<i[1]&&o[1]>i[1])[0];return a?[i[0],a[1]]:i}function Me(i,c){let a=c.filter(o=>o.first!==void 0&&o[0]<i[1]&&o[1]>i[0]).map(o=>o.first);return a.length>0?Math.max(i[0],Math.min.apply(null,a)):i[0]}function Ve(i,c){return c.filter(a=>a[0]<i[1]&&a[1]>i[1]).reduce((a,o)=>Math.max(a,o[1]),i[1])}function Nt(i,c,a){let o=a>0?c:c-Ct+1;if(o<0||o+Ct>i.length)return null;let r=i.slice(o,o+Ct);if(r.some(g=>g[1]===null))return null;let l=g=>g[2]===null||a>0&&g[2]<.5?g[1]:(g[1]+g[2])/2;return l(i[c])>=.5&&r.map(l).sort((g,S)=>g-S)[Ct>>1]>=It}let q=i=>i[2]===null?i[1]:Math.max(i[1],i[2]);function Z(i,c){let a=c.filter(R=>R[1]!==null&&R[0]>=i[0]&&R[0]<=i[1]),o=a.filter(R=>R[3]).map(R=>R[0]-i[0]).concat([1/0])[0],r=null;for(let R=c.findIndex(w=>w[0]>=i[0])-1;R>=0;R--){let w=Nt(c,R,-1);if(w===null)break;if(w){r=c[R+1][0];break}}let l=null,g=c.findIndex(R=>R[0]>i[0]),S=c.findIndex(R=>R[0]>i[1]),T=S>0?Nt(c,S,1):null;for(;T===!1;)T=Nt(c,++S,1);if(T){let R=N=>N>g&&c[N][1]!==null&&q(c[N])>=wt,w=1,I=-1;for(;;){if(R(S-1)){S--;continue}let N=0;for(let X=2;X<=Ft+2&&N===0;X++)S-X<=g||c.slice(S-X,S).some(Gt=>Gt[1]===null)||(q(c[S-X])>=(X>Ft+1?It:.5)||X<=Ft+1&&R(S-X)&&R(S-X-1)&&c[S][0]-c[S-X-1][0]<=Mt)&&(N=X);if(N!==0){S-=N;continue}let G=w-- >0?ne(c,S,g):S;if(G===S)break;I=S,S=G}I>=0&&c[S-1][1]===null&&(S=I),c[S-1][1]!==null&&(l=c[S-1][0])}return{from:r,to:l,gone:a.filter(R=>R[3]).length/Math.max(1,a.length),seen:a.length,away:o}}function ne(i,c,a){let o=r=>i[r][1]!==null&&i[r+1][1]!==null&&i[r][3]&&i[r+1][3]&&Math.abs(i[r][1]-i[r+1][1])<=oe&&i[r+1][0]-i[r][0]<=Ee;for(let r=c-1;r>=Math.max(c-1-Te,a+1);r--){if(i[r][1]===null)return c;let l=r;for(;l-1>a&&o(l-1);)l--;let g=r-l+1;if(g>Q||l-1===a&&o(a))return c;if(g>=Fe&&i[l][1]>=Be)return i[l-1][1]!==null?l:c}return c}function yn(i){let c=[];for(let a of i.slice().sort((o,r)=>o-r))(c.length===0||a-c[c.length-1]>lt)&&c.push(a);return c}function He(i){for(let c of[1,2]){let a=i-c*Ae,o=Math.round(a/vt),r=a-o*vt;if(o>=c&&o*vt<=c*Qt&&r>=-Bt&&r<=Rt)return!0}return!1}function bn(i,c,a,o){let r=i[c][0],l=i[a][0],g=-1;for(;g+1<o.length&&o[g+1]<=r+ae;)g++;let S=o.findIndex(w=>w>l+xt);if(g<0||S<0||!o.some(w=>w>r+xt&&w<l+ae))return!1;for(let w=g+1;w<=S;w++)if(!He(o[w]-o[w-1]))return!1;let T=null,R=l;for(let w=a+1;w<i.length&&i[w][1]!==null&&i[w][3];w++)T===null&&(T=i[w][0]),R=i[w][0];return T!==null&&R-l>=Pe&&o.filter(w=>w>T+xt&&w<=R+ae).length>=gn}function We(i,c,a,o){let r=i.filter(w=>w[0]>=c&&w[0]<=a),l=yn(o),g=0,S=null,T=null,R=()=>{S!==null&&r[T][0]-r[S][0]>g&&!bn(r,S,T,l)&&(g=r[T][0]-r[S][0]),S=null};return r.forEach((w,I)=>{w[1]!==null&&(w[3]?R():(S===null&&(S=I),T=I))}),R(),g}function vn(i,c,a,o){let r=w=>{let I=a.filter(G=>G[0]>=w&&G[1]!==null),N=0;for(;N<I.length&&q(I[N])>=wt;)N++;return N>0?I[N-1][0]+o:w};if(c.from===null)return r(i[0]);let l=a.filter(w=>w[0]<=i.first),g=l.some((w,I)=>I>=yt-1&&i.first-w[0]<=pt&&l.slice(I+1-yt,I+1).filter(N=>q(N)>=.5).length>=bt),S=a[l.length],T=S!==void 0&&q(S)>=wt,R=l.length;for(;g&&!T&&R>0&&l[R-1][1]!==null&&q(l[R-1])<wt;)R--;return R<l.length&&We(l,c.from,l[R][0],[])<=Qt?r(Math.max(c.from,l[R][0])):r(Math.max(c.from,He(i[0]-i.first)?i.first:i[0]))}function xn(i,c,a,o,r,l){let g=[];for(let S of i){let T=l&&a!==null?Z(S,a):null,R=T===null?null:r?vn(S,T,a,o):S[0],w=T===null?null:ge(T,o,r);if(T!==null&&_e(T)&&w!==null&&w>R){let I=w-R>1200?Math.min(w,S[1]):w;I>R&&We(a,R,w,[])<=Qt&&g.push(Object.assign([S[0],S[1]],{first:S.first,from:R,to:I}))}else{if(T!==null&&_e(T)&&w!==null)continue;c.some(I=>I[0]<=S[0]&&S[1]<=I[1])&&g.push(S)}}return g}function Ke(i,c,a,o,r=[]){if(!o)return i;let l=Z(i,c),g=ge(l,a,!1);if(g===null)return i;let S=()=>g>i[0]&&We(c,i[0],g,r)<=Qt,T=Object.assign([i[0],g],{first:i.first,placed:!0});return _e(l)?S()?T:null:Sn(i,l,c,g,r)&&S()?T:i}function Sn(i,c,a,o,r){if(c.gone<At)return!1;let l=a.filter(w=>w[0]>=i[0]&&w[0]<=o),g=l.findIndex(w=>w[1]!==null&&w[3]);if(g<1)return!1;let S=yn(r),T=S.findIndex(w=>Math.abs(w-i.first)<=lt),R=S.findIndex(w=>w>l[g-1][0]+xt);if(T<0||R-T<De)return!1;for(let w=T+1;w<=R;w++)if(!He(S[w]-S[w-1]))return!1;return!0}function wn(i,c,a,o){let r=[],l=null,g=0,S=!1;for(let I=0;I<c.length;I++){let N=c[I];N[1]!==null&&N[3]?(l===null?(l=[N[0],N[0]],S=I>0&&c[I-1][1]!==null&&!c[I-1][3]):l[1]=N[0],g=0):l!==null&&++g>je&&(S&&r.push(l),l=null,g=0)}l!==null&&S&&r.push(l);let T=i.slice().sort((I,N)=>I-N),R=(I,N)=>N.some(G=>I.first<G[1]&&I[1]>G.first),w=[];for(let I of r){if(I[1]-I[0]<le||I[1]-I[0]>1200)continue;let N=[];for(let X of T)X<=I[0]-a||X>I[1]+ce||(N.length===0||X-N[N.length-1]>lt)&&N.push(X);if(N.length<kt||N.some((X,Gt)=>Gt>0&&X-N[Gt-1]>jt))continue;let G=Object.assign([N[1],N[N.length-2]],{first:N[0]});!R(G,o)&&!R(G,w)&&w.push(G)}return w}function Xn(i,c,a,o,r){let l=r?wn(c,a,o,i).map(g=>Ke(g,a,o,!0,c)).filter(g=>g!==null&&g.placed):[];return i.map(g=>Ke(g,a,o,r,c)).filter(g=>g!==null).concat(l)}function Jn(i,c){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(i)||i.indexOf("<![CDATA[")!==-1)return null;let a=[],o=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,r=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,l;for(;(l=o.exec(i))!==null;){if(l[1].slice(-1)==="/")continue;r.lastIndex=o.lastIndex;let g=r.exec(i);if(g===null)return null;let S=i.slice(o.lastIndex,g.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(S!==""){let T=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(l[1]);if(T===null)return null;a.push([c+Number(T[1])*3600+Number(T[2])*60+Number(T[3]),S])}o.lastIndex=r.lastIndex}return a}function kn(i,c){let a=c,o=[];for(let r of i)if(!(r.time+r.duration<=a)){if(!Array.isArray(r.cues)||!(r.duration>0)||!(r.time<=a+it)||r.cues.some(l=>!(l[0]>=r.time-it&&l[0]<=r.time+r.duration+it)))break;for(let l of r.cues)o.push(l);a=r.time+r.duration}return o.sort((r,l)=>r[0]-l[0]||r[1].length-l[1].length),{until:a,each:o}}function En(i){for(let c=1;c<i.length;c++){let a=i[c-1],o=i[c];if(a[1].length>=Zt&&o[1].length>a[1].length&&o[1].indexOf(a[1])===0&&o[0]-a[0]<=te)return a[0]}return null}function Qn(i,c,a,o){if(!a)return null;let r=Z(Object.assign([i,i],{first:i}),c).to;if(r===null)return null;let l=r;if(o!==null){let g=kn(o===void 0?[]:o,i);if(!(g.until>=r+te))return null;let S=En(g.each.filter(T=>T[0]>=i));if(S!==null&&S<r&&(l=S),Ye(i,l-de,c,g.each))return null}return l-de>i?l-de:null}function Ye(i,c,a,o){let r=Math.min(c,i+he);if(r-i<ue)return!1;let l=new Set(o.filter(T=>T[0]>=i&&T[0]<r).map(T=>T[0]+" "+T[1])).size,g=a.filter(T=>T[1]!==null&&T[0]>i&&T[0]<=r),S=g.filter(T=>T[1]>=wt).length;return l*60>=ze*(r-i)&&g.length>0&&S*5>=g.length*2}function _e(i){return i.seen>0&&i.gone>=At&&i.away<=Jt}function ge(i,c,a){return i.to===null?null:i.to-(a?0:Xt*c)}function Tn(i){return i.channel&&i.strength>=_n}function Pn(i,c){let a=[],o=[];for(let r of i.concat([[1/0,null,null,!1]])){if(r[1]!==null&&r[3]){o.push(r[0]);continue}o.length>=c&&a.push([o[0],o[o.length-1]]),o=[]}return a}return{runs:ot,captionBreaks:jn,gone:Ht,solid:ke,logoBreaks:ln,combine:Vn,track:hn,score:pn,alone:un,seenIn:Hn,opens:Wn,markedBreaks:Ue,merge:at,moofEnd:Et,frameSizes:Ge,separatorEnds:Ce,segmentBlacks:Kn,blackEnds:Yn,separatedBreaks:zt,reachSeparated:fe,offeredFrom:Me,askedEnd:Ve,placed:Z,recordingSeparated:xn,livePlaced:Ke,awaySeparated:wn,liveSeparated:Xn,tail:Qn,cues:Jn,captions:kn,typed:En,away:Pn,BLACKS:dt,PLAYED:H,SEP_WIDE_GAP_S:ut,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Ri(x){let mt=U.LOGO_MAX_S+160,_t=mt+120,rt=3,_i=2e4,Un=1e6,gi=400,Dn=4096,Lt=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),Fn=6,Bn=2,ot=480,jn=20,Ht=8,ke=20,Le=64,on=5,zn=1,an=8,ln=60,cn=4,dn=3e4,Gn=4e3,qn=60,Vn=U.LOGO_MAX_S,hn=150,un=1e4,Hn=5*60*1e3,pn=10,Wn=2,Ue=2e4,at=240,dt=135,H=0,Ut=null,Wt=!1,Tt=null,ht=null,re=[],Pt=[],lt="none",Kt=null,fn=null,Dt=!1,ut=!1,Yt=[],At=new Map,It=new Map,Ct=[],_n=0,Xt=new Map,Jt=[],De=0,Ft="none",wt=[],Mt=null,Fe=[],Q=null,Ee="none",Te=-1/0,oe=0,Be=new Map,Qt=null,pt=new Map,yt=new Map,bt=new Map,Pe=0,gn=0,vt=null,Ae=!1,Bt=null,Rt=!1,ae=!1,xt="none",le=[],je=0,kt=new Map,jt=new Map,ce=[],de=[],Zt=0,te="",it=!1,he=[],ue=[],ze=-1/0,ee=[],Ie=0,pe=new Map,Et=[],$t=null,Ge=0,Ce=[],qe=0;function mn(h){let u=String(h).indexOf("?");return u<0?String(h):String(h).slice(0,u)}function Kn(h,u){try{let _=h&&h.contentId,d=!!x.isLive(),p=_?mn(_):null;Tt=_||null;let m=u&&u.live_thumbnails_url;ht=d&&typeof m=="string"&&m.indexOf("https://")===0?m.replace(/\/+$/,""):null;let y=u&&u.tail_thumbnails_url;ut=ht===null&&d&&typeof y=="string"&&y.indexOf("https://")===0,ut&&(ht=y.replace(/\/+$/,"")),Rt=d&&!!(u&&u.separated_breaks===!0),ae=!!(u&&u.edge_joined===!0);let v=!d&&!!(u&&u.recording)&&p!==null;if(fn=v?Yn(u.sheets):null,Dt=(v||Rt)&&u.placed_breaks===!0,p!==null&&p===Ut&&d===Wt){v&&/^error/.test(lt)&&(Kt={url:Tt,name:Ut,mine:H});return}H++,Ut=p,Wt=d,vt=null,Ae=x.show(!1),re=[],Pt=[],lt=v?"waiting":"none",Jt=[],De=0,Ft="none",wt=[],Mt=null,Fe=[],Yt=[],At=new Map,It=new Map,Ct=[],Q=null,Ee="none",Te=-1/0,oe=0,Qt=null,pt=new Map,yt=new Map,bt=new Map,xt=Rt?"waiting":"none",le=[],je=0,kt=new Map,jt=new Map,ce=[],de=[],Zt=0,te="",it=!1,he=[],ue=[],ze=-1/0,ee=[],Ie=0,pe=new Map,Et=[],$t=null,Ge=0,Ce=[],qe=0,Kt=v?{url:Tt,name:Ut,mine:H}:null,_n=0}catch{lt="error"}}function Yn(h){if(!h||typeof h!="object")return null;let{interval:u,first:_,last:d,across:p,urls:m}=h,y=v=>Number.isInteger(v)&&v>=0;return!(typeof u=="number"&&u>0&&u<=600)||!y(_)||!y(d)||_>d||!Number.isInteger(p)||p<1||p>100||!Array.isArray(m)||m.length===0||m.length>hn||!m.every(v=>typeof v=="string"&&v.indexOf("https://")===0)?null:{interval:u,first:_,last:d,across:p,urls:m.slice()}}function zt(h,u,_){let d=new Array(h.length),p=0,m=async()=>{for(;p<h.length;){let v=p++;d[v]=await _(h[v],v)}},y=[];for(let v=0;v<Math.min(u,h.length);v++)y.push(m());return Promise.all(y).then(()=>d)}async function fe(h,u){let _=new AbortController,d=setTimeout(()=>_.abort(),Ue);try{let p=await fetch(h,{credentials:"omit",signal:_.signal});if(!p.ok)throw new Error("http "+p.status);if(u===void 0)return await p.text();let m=p.body.getReader(),y=new TextDecoder,v="",k=0;for(;;){let{done:P,value:A}=await m.read();if(P)return v+y.decode();if(k+=A.length,k>u)return _.abort(),null;v+=y.decode(A,{stream:!0})}}finally{clearTimeout(d)}}function Me(h,u,_){return new Promise(d=>{let p=new Image,m=setTimeout(()=>{p.onload=null,p.onerror=null,d(null)},Ue);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(m);try{Bt===null&&(Bt=document.createElement("canvas")),(Bt.width!==u||Bt.height!==_)&&(Bt.width=u,Bt.height=_);let y=Bt.getContext("2d",{willReadFrequently:!0});y.drawImage(p,0,0,u,_),d(y.getImageData(0,0,u,_).data)}catch{d(null)}},p.onerror=()=>{clearTimeout(m),d(null)},p.src=h})}function Ve(h,u,_){let d=new Uint8Array(at*dt),p=0;for(let m=0;m<dt;m++){let y=(m*u+_)*4;for(let v=0;v<at;v++)d[p++]=h[y]*77+h[y+1]*150+h[y+2]*29>>8,y+=4}return d}function Nt(h){let u=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(h||"");return u?Number(u[1]||0)*3600+Number(u[2]||0)*60+Number(u[3]||0):NaN}function q(h,u){let _=[];for(let d=h.firstElementChild;d;d=d.nextElementSibling)d.localName===u&&_.push(d);return _}function Z(h,u){let _=q(h,"BaseURL")[0];return _&&_.textContent?new URL(_.textContent.trim(),u).href:u}function ne(h,u,_,d){let p=d||q(h,"Representation")[0];if(!p)return[];let m=q(h,"SegmentTemplate")[0]||q(p,"SegmentTemplate")[0],y=m&&m.getAttribute("media");if(!y)return[];let v=Number(m.getAttribute("timescale")||1),k=Number(m.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(y))return[];let P=(L,D,j)=>L.replace(new RegExp("\\$"+D+"(?:%0(\\d{1,2})d)?\\$","g"),(Y,tt)=>tt?String(j).padStart(Number(tt),"0"):String(j)),A=(L,D)=>new URL(P(P(y.split("$RepresentationID$").join(p.getAttribute("id")),"Time",L),"Number",D),u).href,O=[],B=q(m,"SegmentTimeline")[0];if(B){let L=0,D=Number(m.getAttribute("startNumber")||1),j=q(B,"S");for(let Y=0;Y<j.length;Y++){let tt=j[Y];tt.getAttribute("t")!==null&&(L=Number(tt.getAttribute("t")));let ft=Number(tt.getAttribute("d")),me=Number(tt.getAttribute("r")||0);if(!(ft>0))return[];if(me<0){let Je=Y+1<j.length?j[Y+1].getAttribute("t"):null,Oi=Je!==null?Number(Je):_*v+k;me=Math.ceil((Oi-L)/ft)-1}if(!(me>=0))return[];for(let Je=0;Je<=me;Je++)if(O.push({time:(L-k)/v,duration:ft/v,url:A(L,D)}),L+=ft,D++,O.length>un)return[]}return O}let C=Number(m.getAttribute("duration"))/v,F=Number(m.getAttribute("startNumber")||1);if(!(C>0))return[];let W=0;m.getAttribute("eptDelta")!==null?W=Number(m.getAttribute("eptDelta"))/v:W=(F-1)*C-k/v,W<0&&-W<C||(W=0);let K=m.getAttribute("endNumber")!==null?Number(m.getAttribute("endNumber")):F+Math.ceil((_-W)/C)-1;if(!(K>=F)||K-F+1>un)return[];for(let L=F;L<=K;L++)O.push({time:(L-F)*C+W,duration:C,url:A("",L)});return O}function yn(h){for(let u of q(h,"AdaptationSet")){if(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||""))continue;let _=q(u,"Representation")[0],d=q(u,"SegmentTemplate")[0]||_&&q(_,"SegmentTemplate")[0];if(!d)continue;let p=Number(d.getAttribute("presentationTimeOffset")||0)/Number(d.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function He(h,u){if(h.length===0)return null;let _=/<p\b[^<>]*>/g,d=0,p=await zt(h,4,async m=>{if(u!==H||d*20>h.length)return!0;try{let y=await fe(m.url,Un).catch(()=>fe(m.url,Un));if(y===null)throw new Error("too long");for(_.lastIndex=0;_.exec(y)!==null;){let v=y.indexOf("</p>",_.lastIndex);if(v<0)break;if(y.slice(_.lastIndex,v).replace(/<[^<>]*>/g,"").trim()!=="")return!0;_.lastIndex=v+4}return!1}catch{return d++,!0}});if(u!==H)throw new Error("superseded");if(d*20>p.length)throw new Error("captions unread");return U.captionBreaks(p,h[0].time,h[0].duration)}async function bn(h,u,_,d,p,m,y){if(h.length===0||h.length>hn||_!==1||!(u>0))return null;let v=u,k=h[0].duration/v,P=U.track(h.length*v,at,dt),A=async D=>(await zt(D,1,async Y=>{if(p!==H)return!1;let tt=await Me(h[Y].url,u*at,dt);if(tt===null&&p===H&&(tt=await Me(h[Y].url,u*at,dt)),tt===null)return!1;for(let ft=0;ft<v;ft++)m(Y*v+ft)&&P.add(Y*v+ft,Ve(tt,u*at,ft*at));return!0})).every(Y=>Y),O=h.map((D,j)=>j).filter(D=>Array.from({length:v},(j,Y)=>D*v+Y).some(m));if(!await A(y?O:O.filter(D=>D%2===0)))throw new Error("thumbnails unread");let B=P.gone();if(B===null)return null;let C=D=>{if(D<0||D>=h.length)return!1;for(let j=D*v;j<(D+1)*v;j++)if(B[j])return!0;return!1};if(!y&&!await A(O.filter(D=>D%2===1&&(C(D-1)||C(D+1)))))throw new Error("thumbnails unread");let F=P.pictures();if(F===null)return null;let W=[];F.each.forEach((D,j)=>{let Y=h[0].time+j*k;Y>=0&&Y<=d&&W.push(D===null?[Y,null,null,!1]:[Y,D[0],D[1],D[2]])});let K=Math.max(0,k-4);return{breaks:(P.breaks(h[0].time,k)||[]).map(D=>[D[0],D[1]-K]).filter(D=>D[1]>D[0]),pictures:W,step:k,strong:F.strong}}async function We(h,u,_){if(Xt.has(u)){let d=Xt.get(u);re=d.breaks,Pt=d.blacks===null?[]:xn(d),lt="known",d.blacks===null&&await vn(d,_);return}lt="searching";try{let d=new DOMParser().parseFromString(await fe(h),"application/xml").documentElement,p=d?q(d,"Period"):[],m=d?Nt(d.getAttribute("mediaPresentationDuration")):NaN;if(d&&(d.getAttribute("type")==="dynamic"||!(m>0)))throw new Error("not whole yet");if(!d||p.length!==1){_===H&&(lt="not a recording");return}let y=Z(p[0],Z(d,h)),v=null,k=null,P=!1;for(let F of q(p[0],"AdaptationSet")){let W=q(F,"Representation")[0],K=F.getAttribute("mimeType")||W&&W.getAttribute("mimeType")||"",L=F.getAttribute("contentType")||K.split("/")[0];if(L==="text"&&v===null)v=await He(ne(F,y,m),_);else if(L==="image"&&!P){P=!0;let D=q(F,"EssentialProperty").concat(W?q(W,"EssentialProperty"):[]).filter(Y=>/thumbnail_tile$/.test(Y.getAttribute("schemeIdUri")||""))[0],j=/^(\d+)x(\d+)$/.exec(D&&D.getAttribute("value")||"");j&&(k=await bn(ne(F,y,m),Number(j[1]),Number(j[2]),m,_,()=>!0,Dt))}if(_!==H)return}let A=P?null:fn;if(A!==null){let F=yn(p[0]),W=A.urls.map((K,L)=>({time:L*A.across*A.interval-F,duration:A.across*A.interval,url:K}));if(k=await bn(W,A.across,1,m,_,K=>K>=A.first&&K<=A.last,!0),_!==H)return}let O=k===null?null:k.breaks,B=U.combine(v,O).filter(F=>F[0]>0&&F[1]<m),C={breaks:B,blacks:null,pictures:k&&k.pictures,step:k&&k.step,strong:!!k&&k.strong,period:p[0],base:y,total:m};if(Xt.set(u,C),Xt.size>20&&Xt.delete(Xt.keys().next().value),_!==H)return;re=B,lt="found "+B.length+" (captions "+(v===null?"none":v.length)+", logo "+(O===null?"none":O.length)+(A!==null?" from sheets":"")+")",await vn(C,_)}catch(d){_===H&&(lt="error: "+String(d&&d.message).slice(0,40),setTimeout(()=>{_===H&&/^error/.test(lt)&&(Kt={url:h,name:u,mine:_})},Hn*2**Math.min(_n++,12)))}}async function vn(h,u){let _=h.breaks.concat(Dt&&h.pictures!==null?U.away(h.pictures,Wn):[]);if(_.length===0){h.blacks=[];return}let d=await Ke(h.period,h.base,h.total,_,u);d!==null&&(h.blacks=d,u===H&&(Pt=xn(h),xt+=", breaks "+Pt.length+" (placed "+Pt.filter(p=>p.to!==void 0).length+")"))}function xn(h){return U.recordingSeparated(h.blacks,h.breaks,h.pictures,h.step,h.strong,Dt)}async function Ke(h,u,_,d,p){let m=[];_e(h).forEach((C,F)=>{for(let W of ne(C.set,Z(C.rep,Z(C.set,u)),_,C.rep))m.push({time:W.time,duration:W.duration,url:W.url,height:F})});let y=new Map,v=U.SEP_WIDE_GAP_S,k=d.map(C=>[Math.max(0,C[0]-v),Math.min(_,C[1]+v)]),P=()=>U.blackEnds(Array.from(y.values()).filter(C=>typeof C!="string"),ae);for(;;){let C=[];m.forEach((W,K)=>{!y.has(K)&&(!it||W.height===Lt)&&k.some(L=>W.time+W.duration>L[0]&&W.time<L[1])&&C.push(K)});for(let W=0;W<rt&&C.length>0;W++){let K=await zt(C,it?Bn:Fn,D=>p===H?Tn(m[D]):"stopped");if(p!==H)return null;let L=await Pn(C.map(D=>m[D]),K);if(p!==H)return null;if(L){it=!0,C=C.filter(D=>m[D].height===Lt),W=-1;continue}C.forEach((D,j)=>y.set(D,K[j])),C=C.filter((D,j)=>typeof K[j]=="string")}let F=Sn(k,P(),0,_);if(F.every((W,K)=>W[0]===k[K][0]&&W[1]===k[K][1]))break;k=F}let A=Array.from(y.entries()).filter(([C])=>!it||m[C].height===Lt);if(A.length===0)return null;let O=A.filter(([,C])=>typeof C=="string").length,B=P();return xt="segments "+A.length+(it?" whole "+Lt+"p":"")+", blacks "+B.length+(O>0?", failed "+O:""),O*pn>A.length?null:U.separatedBreaks(B)}function Sn(h,u,_,d){let p=U.SEP_WIDE_GAP_S,m=y=>u.some(v=>v>y-p&&v<y+p);return h.map(y=>[y[0]>_&&m(y[0])?Math.max(_,y[0]-p):y[0],y[1]<d&&m(y[1])?Math.min(d,y[1]+p):y[1]])}function wn(h,u,_,d,p){let m=U.SEP_WIDE_GAP_S,y=h.slice();d?y.push([_-ot,_+m]):u===null&&!p&&y.push([_-ot,_+ot]);for(let k of u||[])y.some(P=>k>=P[0]&&k<=P[1])||y.push([k-m,k+m]);y.sort((k,P)=>k[0]-P[0]);let v=[];for(let k of y){let P=v[v.length-1];P&&k[0]<=P[1]?P[1]=Math.max(P[1],k[1]):v.push([k[0],k[1]])}return v.filter(k=>k[1]>=_-2*ot)}async function Xn(h){try{let u=new DOMParser().parseFromString(await fe(Tt),"application/xml").documentElement;if(!u||h!==H)return;let _=Date.parse(u.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(_)){Ft="no start time";return}let d=q(u,"Period"),p=d.map(v=>Nt(v.getAttribute("start"))),m=null,y=d.map((v,k)=>{let P=isFinite(p[k])?_+p[k]:m!==null?m:_,A=Nt(v.getAttribute("duration")),O=isFinite(A)?P+A:k+1<p.length&&isFinite(p[k+1])?_+p[k+1]:null,B=q(v,"EventStream").filter(F=>(F.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),C=[];for(let F of B){let W=Number(F.getAttribute("timescale")||1),K=Number(F.getAttribute("presentationTimeOffset")||0);for(let L of q(F,"Event")){let D=U.opens(new XMLSerializer().serializeToString(L));if(D===null)continue;let j=Number(L.getAttribute("duration")||0)/W;C.push({at:P+(Number(L.getAttribute("presentationTime")||0)-K)/W,duration:j>0?j:null,opens:D})}}return m=O,{start:P,end:O,marks:C,signalled:B.length>0}});Jt=U.markedBreaks(y),Ft="periods "+d.length+", breaks "+Jt.length,ut&&(Yt=Jn(u,_)),Rt&&(le=En(u,_),pe=Qn(u,_,le),je=Date.now()/1e3,ee=ee.filter(v=>{let k=pe.get(v.name);return k&&a(k,v.sizes),!k}))}catch(u){h===H&&(Ft="error: "+String(u&&u.message).slice(0,40))}}function Jn(h,u){let _=[],d=Date.now()/1e3,p=Z(h,Tt);for(let m of q(h,"Period")){let y=u+(Nt(m.getAttribute("start"))||0),v=q(m,"AdaptationSet").filter(C=>C.getAttribute("contentType")==="text"),k=v.filter(C=>q(C,"Role").some(F=>F.getAttribute("value")==="caption"))[0]||v[v.length-1],P=k&&q(k,"Representation")[0],A=P&&(q(k,"SegmentTemplate")[0]||q(P,"SegmentTemplate")[0]);if(!A||!q(A,"SegmentTimeline")[0])continue;let O=y-Number(A.getAttribute("presentationTimeOffset")||0)/Number(A.getAttribute("timescale")||1),B=Z(P,Z(k,Z(m,p)));for(let C of ne(k,B,d-y,P)){let F=y+C.time;_.push({time:F,duration:C.duration,url:C.url,origin:O,key:Math.round(F*100)})}}return _}async function kn(h,u,_){let d=Yt.filter(y=>y.time<u&&y.time+y.duration>h).slice(0,gi),p=d.filter(y=>!At.has(y.key)&&(It.get(y.key)||0)<rt);if(await zt(p,4,async y=>{if(_===H)try{let v=await fe(y.url,_i);if(_!==H)return;let k=v===null?null:U.cues(v,y.origin);if(k===null)throw new Error("not a caption segment");At.set(y.key,k),It.delete(y.key)}catch{_===H&&It.set(y.key,(It.get(y.key)||0)+1)}}),_!==H)return[];let m=(h-_t)*100;for(let y of Array.from(At.keys()))y<m&&At.delete(y);for(let y of Array.from(It.keys()))y<m&&It.delete(y);return d.map(y=>({time:y.time,duration:y.duration,cues:At.has(y.key)?At.get(y.key):null}))}function En(h,u){let _=[],d=Date.now()/1e3,p=Z(h,Tt);for(let m of q(h,"Period")){let y=u+(Nt(m.getAttribute("start"))||0);_e(m).forEach((v,k)=>{let P=q(v.set,"SegmentTemplate")[0]||q(v.rep,"SegmentTemplate")[0];if(!P||!q(P,"SegmentTimeline")[0])return;let A=Z(v.rep,Z(v.set,Z(m,p)));for(let O of ne(v.set,A,d-y,v.rep)){let B=y+O.time;_.push({time:B,duration:O.duration,url:O.url,height:k,key:k+" "+B})}})}return _}function Qn(h,u,_){let d=new Map(_.map(y=>[Ye(y.url),y])),p=Date.now()/1e3,m=Z(h,Tt);for(let y of q(h,"Period")){let v=u+(Nt(y.getAttribute("start"))||0),k=new Set(Array.from(_e(y).values()).map(P=>P.rep));for(let P of q(y,"AdaptationSet"))if(!(P.getAttribute("contentType")!=="video"&&!/^video\//.test(P.getAttribute("mimeType")||"")))for(let A of q(P,"Representation")){let O=Number(A.getAttribute("height")||P.getAttribute("height"));if(!U.PLAYED[O]||k.has(A))continue;let B=q(P,"SegmentTemplate")[0]||q(A,"SegmentTemplate")[0];if(!B||!q(B,"SegmentTimeline")[0])continue;let C=Z(A,Z(P,Z(y,m)));for(let F of ne(P,C,p-v,A))d.set(Ye(F.url),{time:v+F.time,duration:F.duration,height:O})}}return d}function Ye(h){let u=mn(h);return u.slice(u.lastIndexOf("/")+1)}function _e(h){let u=new Map;for(let _ of q(h,"AdaptationSet"))if(!(_.getAttribute("contentType")!=="video"&&!/^video\//.test(_.getAttribute("mimeType")||"")))for(let d of q(_,"Representation")){let p=Number(d.getAttribute("bandwidth")),m=Number(d.getAttribute("height")||_.getAttribute("height"));if(!(p>0)||!U.BLACKS[m])continue;let y=u.get(m);(!y||p<Number(y.rep.getAttribute("bandwidth")))&&u.set(m,{set:_,rep:d})}return u}async function ge(h,u){let _=new AbortController,d=setTimeout(()=>_.abort(),Ue);try{let p={credentials:"omit",signal:_.signal};u!==null&&(p.headers={Range:"bytes=0-"+(u-1)});let m=await fetch(h,p);if(!m.ok)return"http "+m.status;let y=new Uint8Array(await m.arrayBuffer());return u!==null&&y.length>u?y.subarray(0,u):y}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(d)}}async function Tn(h){let u=await ge(h.url,it?null:Dn);if(typeof u=="string")return u;let _=U.moofEnd(u);if(_===null)return"no header";if(_>u.length&&(u=await ge(h.url,_)),typeof u=="string")return u;let d=U.frameSizes(u);return d===null||d.length===0?"no frames":U.segmentBlacks(h,d)}async function Pn(h,u){if(it||h.length===0||!u.every(m=>m==="TypeError"))return!1;let _=h.filter(m=>m.height===Lt).pop(),d=_?await ge(_.url,null):"none",p=typeof d=="string"?d:await ge(_.url,Dn);return typeof d!="string"&&p==="TypeError"}function i(h){if(h===void 0)return!1;let u=h.times-rt;return u<0||u<cn&&Date.now()/1e3-h.at>=ln*2**u}function c(h,u){try{if(!Rt||!u)return;let _=U.frameSizes(u instanceof Uint8Array?u:new Uint8Array(u));if(_===null||_.length===0)return;let d=Ye(h),p=pe.get(d);p?a(p,_):(ee.push({name:d,sizes:_}),ee.length>Le&&ee.shift())}catch{}}function a(h,u){for(let p of U.separatorEnds(u,h.time,h.duration/u.length,U.PLAYED[h.height]))he.push(p);let _=[];for(let p of ue.concat([[h.time,h.time+h.duration]]).sort((m,y)=>m[0]-y[0])){let m=_[_.length-1];m&&p[0]<=m[1]+.1?m[1]=Math.max(m[1],p[1]):_.push([p[0],p[1]])}ze=h.time,Ie++;let d=ze-2*ot;he=he.filter(p=>p>=d),ue=_.filter(p=>p[1]>=d).map(p=>[Math.max(p[0],d),p[1]])}async function o(h,u,_,d,p){let m=h-ot,v=le.reduce((L,D)=>Math.max(L,D.time+D.duration),-1/0)+(Date.now()/1e3-je)-an,k=Math.min(u-zn,v,h+ot),P=_,A=$t===null||h<$t-on||h>$t+(P-Ge)+on,O=ue.some(L=>L[0]<=h&&L[1]>=h+jn),B=d.some(L=>L[0]<=h-Ht&&L[1]>=h-Ht),C=A&&($t===null||!(O&&B));$t=h,Ge=P,C&&(qe=P),Et=wn(Et,O?he:null,h,C,P-qe<ke);let F=()=>U.blackEnds(Array.from(kt.values()),ae),W=new Set;for(;;){let L=le.filter(j=>(!it||j.height===Lt)&&j.time+j.duration>m&&j.time<k&&!W.has(j.key)&&Et.some(Y=>j.time+j.duration>Y[0]&&j.time<Y[1])&&(!kt.has(j.key)||i(jt.get(j.key))));if(L.forEach(j=>W.add(j.key)),L.length>0){let j=await zt(L,it?Bn:Fn,Tn);if(p!==H)return;let Y=await Pn(L,j);if(p!==H)return;if(Y){it=!0,Zt+=L.length,te="TypeError",xt="segments "+kt.size+", whole "+Lt+"p next, failed "+Zt+" ("+te+")";return}L.forEach((tt,ft)=>{let me=typeof j[ft]=="string";me?(jt.set(tt.key,{times:(jt.has(tt.key)?jt.get(tt.key).times:0)+1,at:Date.now()/1e3}),Zt++,te=j[ft]):jt.delete(tt.key),kt.set(tt.key,me?U.segmentBlacks(tt,null):j[ft])})}let D=Sn(Et,F(),m,k);if(D.every((j,Y)=>j[0]===Et[Y][0]&&j[1]===Et[Y][1]))break;Et=D}for(let L of Array.from(kt.keys()))kt.get(L).time>=h-2*ot||(kt.delete(L),jt.delete(L));let K=F();ce=U.separatedBreaks(K),de=K,xt="segments "+kt.size+(it?" whole "+Lt+"p":"")+", blacks "+K.length+", breaks "+ce.length+(Zt>0?", failed "+Zt+" ("+te+")":"")+(Ie>0?", played "+Ie:"")}async function r(h,u,_){let d=[];for(let v=h;v<=u;v+=4)(!pt.has(v)||bt.has(v)&&bt.get(v)<rt)&&d.push(v);if(d.length===0)return;let p=Q,m=ht,y=await zt(d,4,async v=>{if(_!==H)return null;let k=await Me(m+"/"+v,at,dt);if(k===null)return null;let P=Ve(k,at,0);return[U.score(p,P),p.lower?U.score(p.lower,P):null]});_!==H||p!==Q||d.forEach((v,k)=>{y[k]===null?bt.set(v,(bt.get(v)||0)+1):bt.delete(v),pt.set(v,y[k]===null?p.usual:y[k][0]),p.lower&&yt.set(v,y[k]===null?p.lower.usual:y[k][1])})}async function l(h,u){let _=ht;return(await zt(h,4,async d=>{if(u!==H)return null;let p=await Me(_+"/"+d,at,dt);return p===null?null:Ve(p,at,0)})).filter(d=>d!==null)}function g(h){if(h.length===0)return null;let u=U.track(h.length,at,dt);return h.forEach((_,d)=>u.add(d,_)),u.logo()}async function S(h,u,_){let d=[];for(let v=h-1200;v<=Math.min(u,h+1200);v+=28)d.push(v);let p=await l(d,_);if(_!==H)return;if(p.length===0){T(h);return}let m=g(p);m!==null&&m.channel&&Be.set(ht,U.alone(m));let y=null;if(m===null){let v=Be.get(ht);if(v&&U.seenIn(v,p,.4))y=v;else if(Qt!==ht){let k=await R(h,_);if(_!==H)return;k!==null&&(Be.set(ht,k),U.seenIn(k,p,.4)&&(y=k))}}Te=h,Q=y||m,pt=new Map,yt=new Map,bt=new Map,Ee=Q===null?"none in "+p.length+" pictures":"strength "+Math.round(Q.strength)+(Q.lower?", lower one "+Math.round(Q.lower.strength):"")+(y!==null?", kept":""),Q===null?T(h):oe=0}function T(h){Te=h-900+Math.min(900,120*2**oe),120*2**oe<900&&oe++}async function R(h,u){let _=null;for(let d=0;d<3;d++){let p=h-1200-d*2*1200,m=[];for(let k=p-2*1200;k<p;k+=28)m.push(k);let y=await l(m,u);if(u!==H)return null;if(y.length===0){if(d===0)return null;break}let v=g(y);if(v!==null&&v.channel){_=U.alone(v);break}}return Qt=ht,_}function w(h){let u=h;for(;pt.has(u-4);)u-=4;let _=[],d=[];for(let m=u;pt.has(m);m+=4)_.push(pt.get(m)),Q.lower&&d.push(yt.has(m)?yt.get(m):Q.lower.usual);let p=_.map(()=>!0);return{first:u,gone:U.gone(_,Q.usual,p),lowerGone:Q.lower?U.gone(d,Q.lower.usual,p):null}}async function I(h,u,_,d=!0){let p=Math.floor(h/4)*4,m=Math.floor((u-12)/4)*4;if(p>m)return;let y=Math.abs(p-Te),v=wt.some(P=>P[0]<=p&&p<=P[1])&&y<=900+U.LOGO_MAX_S;if(y>900&&!v&&await S(p,m,_),Q===null||_!==H)return;await r(p-64,Math.min(m,p+88),_);for(let P=0;P<4;P++){if(_!==H||!pt.has(p))return;let A=w(p),O=A.gone.length,B=A.first+O*4,C=U.runs(U.solid(A.gone),U.BRIDGE).concat(A.lowerGone?U.runs(U.solid(A.lowerGone),U.BRIDGE):[]),F=C.some(L=>L[1]+U.AROUND>=O&&(O-L[0])*4<=mt),W=(p-A.first)/4,K=C.some(L=>L[0]<U.AROUND&&L[1]>=W&&(L[1]+1)*4<=mt);if(F&&B<=m)await r(B,Math.min(m,B+120),_);else if(d&&K&&A.first>p-mt)await r(A.first-120,A.first-4,_);else break}if(_!==H||Q===null||!pt.has(p))return;let k=w(p);if(wt=ut?[]:U.logoBreaks(k.gone,k.first,4,k.lowerGone),Dt||ut){let P=k.gone.map((A,O)=>{let B=k.first+O*4;if(bt.has(B))return[B,null,null,!1];let C=Q.lower&&yt.has(B)?yt.get(B)/Q.lower.usual:null;return[B,pt.get(B)/Q.usual,C,A]});if(ut){let A=Q.channel&&P.length>0?await kn(P[0][0],P[P.length-1][0],_):[];if(_!==H)return;Ct=A}Mt={channel:Q.channel,each:P}}for(let P of Array.from(pt.keys()))P<p-_t&&pt.delete(P);for(let P of Array.from(yt.keys()))P<p-_t&&yt.delete(P);for(let P of Array.from(bt.keys()))P<p-_t&&bt.delete(P)}function N(h){let u=Jt.filter(_=>_[0]<=h+qn).pop();return u&&h<u[1]+Vn?u[1]:null}function G(){let h=x.liveRange(),u=x.currentTime();if(!h||typeof u!="number"||!isFinite(u)||!isFinite(h.end))return null;let _=x.absoluteTime(u),d=x.absoluteTime(h.end),p=Date.now()/1e3;return typeof _!="number"||typeof d!="number"||!(_>p-86400&&_<p+600)||!(d>=_)?null:{at:_,end:d,wall:p}}async function X(h){if(Pe!==h){Pe=h;try{let u=G(),_=Ce;if(Ce=ue,u===null)return;let d=u.end-u.at>60;if((d||Rt)&&Date.now()-De>=dn&&Tt&&(De=Date.now(),await Xn(h)),!d)return;if(Rt&&h===H&&await o(u.at,u.end,u.wall,_,h),ht!==null&&h===H){let p=ut?N(u.at):u.at;p!==null&&await I(p,u.end,h,!ut)}}catch(u){Ee="error: "+String(u&&u.message).slice(0,40)}finally{Pe===h&&(Pe=0)}}}function Gt(){let h=null;try{let u=x.state();if(Ut!==null&&(u==="playing"||u==="paused")){let _=x.currentTime();if(Kt!==null&&u==="playing"){let p=Kt;Kt=null,p.mine===H&&We(p.url,p.name,p.mine)}let d=p=>[p[0],p[1]-32];if(Wt){if(!x.joining()){let p=G();if(p!==null){let m=C=>p.at>=C[0]&&p.at<C[1]-1&&C[1]<=p.end-2,y=Dt&&Mt!==null?U.liveSeparated(ce,de,Mt.each,4,Mt.channel):ce;Fe=y.filter(C=>C.placed).map(C=>[Math.round(C[0]),Math.round(C[1])]);let v=y.filter(C=>C.placed),k=wt.map(C=>[U.offeredFrom(C,y),U.reachSeparated(d(C),v)[1]]),P=y.filter(m)[0],A=k.filter(C=>C[1]<=p.end-2),O=C=>{let F=ut&&Mt!==null?U.tail(C[1],Mt.each,Mt.channel,Ct):null;return F===null?C:U.reachSeparated([C[0],F],Jt)},B=Jt.map(O).filter(m)[0]||P&&[P[0],P.placed?P[1]:U.askedEnd(P,A)]||k.filter(m)[0];if(B){let C=x.mediaTime(B[1]);typeof C=="number"&&isFinite(C)&&C>_&&(h=C)}}Date.now()-gn>=Gn&&(gn=Date.now(),X(H))}}else{let p=A=>_>=A[0]&&_<A[1]-1,m=Pt.map(A=>A.to===void 0?A:Object.assign([A.from,A.to],{first:A.first,placed:!0})),y=A=>[A[0],m.filter(O=>O.placed&&O[0]<A[1]&&O[1]>A[0]).reduce((O,B)=>Math.min(O,B[1]),A[1])],v=m.filter(p)[0],k=re.map(A=>y([U.offeredFrom(A,m),U.reachSeparated(d(A),m.filter(O=>O.placed))[1]])),P=v?[v[0],v.placed?v[1]:U.askedEnd(v,k)]:k.filter(p)[0];P&&(h=P[1])}}}catch{h=null}vt=h,Ae=x.show(vt!==null)}function Re(){if(vt===null||!Ae)return!1;let h=vt;return vt=null,Ae=x.show(!1),x.seek(h),!0}function Xe(){let h={live:Wt,offered:vt!==null,skip_to:vt};if(Wt){h.marked=Ft,h.logo=ht===null?"no pictures":Ee,h.found=wt.length,Rt&&(h.separators=xt),Dt&&(h.placed=Fe),ut&&(h.captions="segments "+Yt.length+", read "+Ct.filter(u=>u.cues!==null).length+" of "+Ct.length);try{let u=G();h.clock=u===null?"none":Math.round(Date.now()/1e3-u.end)+" s behind at the live point"}catch{h.clock="error"}}else h.recording=lt,h.breaks=re.map(u=>[Math.round(u[0]),Math.round(u[1])]),h.separators=xt,h.separated=Pt.map(u=>[Math.round(u[0]),Math.round(u[1])]),h.placed=Pt.filter(u=>u.to!==void 0).map(u=>[Math.round(u.from),Math.round(u.to)]);return h}return{load:Kn,tick:Gt,skip:Re,report:Xe,played:c}}var Ni="0.1.22";function Wi(){let x=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(x),e=/wv|WebView/i.test(x)||window.navigator.standalone===!0;return t||e}var Ki={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function $i(x){if(!x)return"Inconnu";let t=x.toLowerCase();return Ki[t]||x.toUpperCase()}function Ln(x){let t=x.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,s=e.length%4;s&&(n+="=".repeat(4-s));let f=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(f)}catch{return null}}var fi=class extends we{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ci`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Wi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ni}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let s=n.children.filter(f=>f.media_content_id.startsWith("cast:")).map(f=>({mediaContentId:f.media_content_id,title:f.title}));this._castTargets=s,this._isMobile&&s.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=s[0].mediaContentId),console.log(`[Molotov Panel] Found ${s.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(s=>{let f=Ln(s.media_content_id);return{mediaContentId:s.media_content_id,title:s.title,thumbnail:s.thumbnail,description:f?.desc||null,isFolder:!!f?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let f of e.children){if(!f.media_content_id.startsWith("tonight_program:"))continue;let b=f.media_content_id.split(":");if(b.length<6)continue;let E=b[1],$=decodeURIComponent(b[2]),z=decodeURIComponent(b[3]),J=parseInt(b[4])*1e3,V=parseInt(b[5])*1e3,nt=b.length>6?decodeURIComponent(b.slice(6).join(":")):"",et=f.title;et.startsWith("\u{1F534} ")&&(et=et.substring(3));let st=et.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);st&&(et=st[1]);let ct={mediaContentId:f.media_content_id,title:et,thumbnail:f.thumbnail,start:J,end:V,description:nt};n.has(E)||n.set(E,{id:E,name:$,thumbnail:z,programs:[]}),n.get(E).programs.push(ct)}let s=Array.from(n.values());for(let f of s)f.programs.sort((b,E)=>b.start-E.start);this._tonightChannels=s,console.log(`[Molotov Panel] Loaded tonight EPG for ${s.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let s=this._recordingEpisodes[n]||[];if(s.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(s.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(s[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let s=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:s,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(s&&s.children){let f=this._parseEpisodeChildren(s.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:f},console.log(`[Molotov Panel] Found ${f.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch recording episodes:",s),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play recording episode failed:",s),this._playerError=s.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],s=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return s?`cast:${n}:${s}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=Ln(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,s]=e.split("|"),f=null;if(s)try{let et=s,st=s.length%4;st&&(et+="=".repeat(4-st)),f=decodeURIComponent(escape(atob(et.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let b=n.split(":"),E,$,z;b[0]==="program"?(E=b[1],$=b[2]?parseInt(b[2])*1e3:null,z=b[3]?parseInt(b[3])*1e3:null):b[0]==="live"&&(E=b[1]);let J=t.title.split(" - "),V=J[0],nt=J.slice(1).join(" - ")||"Direct";return{id:E,name:V,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:nt,description:f,start:$,end:z},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(s&&s.children){let f=s.children.filter(b=>b.media_content_id.startsWith("replay:")).map(b=>this._parseReplayItem(b,t));this._channelPrograms={...this._channelPrograms,[n]:f}}}catch(s){console.error("[Molotov Panel] Failed to fetch channel replays:",s),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=Ln(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(s&&s.children){let f=s.children.filter(E=>E.media_content_id.startsWith("search_result:")).map(E=>this._parseSearchResult(E)),b=await this._filterResultsWithEpisodes(f,e,n);if(n!==this._searchToken)return;this._searchResults=b,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(s){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",s),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let s=t.map(async b=>{try{let E=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:b.mediaContentId,media_content_type:"search_result"});if(E&&E.children){let $=this._parseEpisodeChildren(E.children);if($.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[b.mediaContentId]:$}),b}return null}catch(E){return console.error(`[Molotov Panel] Failed to check episodes for "${b.title}":`,E),null}});return(await Promise.all(s)).filter(b=>b!==null)}_parseSearchResult(t){let e=Ln(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(s&&s.children){let f=this._parseEpisodeChildren(s.children);this._resultEpisodes={...this._resultEpisodes,[n]:f},console.log(`[Molotov Panel] Found ${f.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(s){console.error("[Molotov Panel] Failed to fetch episodes:",s),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,s){for(let f of Object.values(n)){let b=f.findIndex(E=>E.mediaContentId===t.mediaContentId);if(b!==-1){this._episodePlaylist=f,this._episodeIndex=b,this._episodeParentTitle=e,this._episodeIsRecording=s;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let s=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:s,media_content_type:"video"})}catch(s){console.error("[Molotov Panel] Play episode failed:",s),this._playerError=s.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],s=(e.attributes.local_streams||{})[this._sessionId];if(s&&s.url&&this._localPlaybackInitiated){let f=s.url,b=s.drm,E=s.selected_track;if(!this._playing||this._currentStreamUrl!==f){this._currentStreamUrl=f,this._streamData={url:f,drm:b,selectedTrack:E,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:s.live_thumbnails_url,tail_thumbnails_url:s.tail_thumbnails_url,recording:s.recording,separated_breaks:s.separated_breaks,edge_joined:s.edge_joined,placed_breaks:s.placed_breaks,sheets:s.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let $=this._selectedChannel;$?.currentProgram?.start&&$?.currentProgram?.end?(this._isLive=!0,this._programStart=$.currentProgram.start,this._programEnd=$.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let f=e.attributes.active_casts,b=e.attributes.cast_target;this._activeCasts=f,this._focusedCastHost=b||null;let E=b?f[b]?.skip_to:null;this._castSkipTo=typeof E=="number"?E:null,(!this._castPlaying||this._castTarget!==b)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=b,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",b,"total casts:",Object.keys(f).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Ri(this._adSkipEnv(t,e));let s=this._streamData.selectedTrack,f="fr";s?.track_audio&&(f=s.track_audio),e.setInitialMediaSettingsFor("audio",{lang:f}),s?.track_text&&e.setInitialMediaSettingsFor("text",{lang:s.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,b=>{let E=b.error?.message||b.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",E),this._playerError=E,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,s),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,b=>{this._player===e&&this._adSkip&&b.request&&b.request.mediaType==="video"&&b.response&&this._adSkip.played(b.request.url,b.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let s=e.timeAsUTC();return typeof s=="number"&&isFinite(s)?s:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:s=>{let f=n();return f===null?null:f+(s-t.currentTime)},mediaTime:s=>{let f=n();return f===null?null:t.currentTime+(s-f)},show:s=>(this._adOffer!==s&&(this._adOffer=s,this.requestUpdate()),s),seek:s=>{t.currentTime=s}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((f,b)=>({index:b,lang:f.lang,label:$i(f.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(f=>f.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((f,b)=>({index:b,lang:f.lang,label:$i(f.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let f=this._player.getCurrentTrackFor("text");f&&(this._selectedTextIndex=n.findIndex(b=>b.index===f.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let f=t.getCurrentTrackFor("audio")?.lang||"",b="fr";if(e?.track_audio&&(b=e.track_audio),f!==b&&f!=="fra"&&f!=="fre"){let E=n.find($=>$.lang===b||$.lang==="fra"||$.lang==="fre");!E&&(f==="en"||f==="eng"||f==="qaa")&&(E=n.find($=>$.lang!=="en"&&$.lang!=="eng"&&$.lang!=="qaa")),E&&(console.log("[Molotov Panel] Switching audio to:",E.lang),t.setCurrentTrack(E))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),s=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let b=this._player.duration(),E=s*b;this._player.seek(E)}}else if(this._duration){let f=this.shadowRoot.querySelector("video");f&&(f.currentTime=s*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${n}:${s.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,s=!e&&!n;return M`
      ${t?M`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${s?this._renderChannelList():""}
    `}_renderChannelList(){return M`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?M`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>M`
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
              ${this._isMobile?"":M`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>M`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?M`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return M`
      <div class="content">
        ${this._loading?M`<div class="loading">Chargement des chaines...</div>`:this._error?M`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:M`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return M`
      <div class="content">
        ${this._loadingRecordings?M`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?M`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:M`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return M`
      <div class="content">
        ${this._loadingTonight?M`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?M`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:M`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return M`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),s=this._formatClockTime(t.end),f=Date.now(),b=t.start<=f&&t.end>f,E=t.end<=f;return M`
      <div
        class="tonight-program ${b?"live":""} ${E?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${$=>this._activateOnKey($,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?M`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${$=>$.target.style.display=""} @error=${$=>$.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${s}
            ${b?M`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?M`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let s=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:s,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let f=Date.now();this._isLive=t.start<=f&&t.end>f,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let b=this._buildPlayMediaId(s);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:b,media_content_type:"video"})}catch(b){console.error("[Molotov Panel] Play tonight program failed:",b),this._playerError=b.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],s=this._recordingEpisodes[e]||[],f=this._loadingRecordingEpisodes[e],b=this._recordingEpisodes[e]!==void 0,E=!t.isFolder||b&&s.length<=1;return M`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${$=>this._toggleRecordingExpand($,t)}
          @keydown=${$=>this._activateOnKey($,()=>this._toggleRecordingExpand($,t))}
        >
          ${E?M`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:M`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?M`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${$=>$.target.style.display=""} @error=${$=>$.target.style.display="none"}
              />`:M`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?M`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?M`
              <div class="episodes-list">
                ${f?M`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map($=>M`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode($,t.title)}
                          @keydown=${z=>this._activateOnKey(z,()=>this._playRecordingEpisode($,t.title))}
                        >
                          ${$.thumbnail?M`<img class="episode-thumb" src=${$.thumbnail} loading="lazy" @load=${z=>z.target.style.display=""} @error=${z=>z.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${$.title}</div>
                            ${$.description?M`<div class="episode-desc">${$.description}</div>`:""}
                          </div>
                        </div>
                      `):M`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return M`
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
        ${this._searching?M`<div class="loading">Recherche...</div>`:this._searchResults.length>0?M`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:M`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=this._resultEpisodes[e]||[],f=this._loadingEpisodes[e];return M`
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
          ${t.thumbnail?M`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${b=>b.target.style.display=""} @error=${b=>b.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?M`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?M`
              <div class="episodes-list">
                ${f?M`<div class="episodes-loading">Chargement des episodes...</div>`:s.length>0?s.map(b=>M`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(b,t.title)}
                          @keydown=${E=>this._activateOnKey(E,()=>this._playEpisode(b,t.title))}
                        >
                          ${b.thumbnail?M`<img class="episode-thumb" src=${b.thumbnail} loading="lazy" @load=${E=>E.target.style.display=""} @error=${E=>E.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${b.title}</div>
                            ${b.description?M`<div class="episode-desc">${b.description}</div>`:""}
                          </div>
                        </div>
                      `):M`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",s=e?.end?this._formatClockTime(e.end):"",f=n&&s?`${n} - ${s}`:"",b=this._expandedChannels[t.id],E=this._channelPrograms[t.id]||[],$=this._loadingPrograms[t.id];return M`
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
                ${f?M`<span class="program-time">(${f})</span>`:""}
              </div>
              ${e?.description?M`<div class="program-next">${e.description}</div>`:""}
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
        ${b?M`
              <div class="replay-list">
                ${$?M`<div class="replay-loading">Chargement...</div>`:E.length>0?E.map(z=>M`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(z)}
                          @keydown=${J=>this._activateOnKey(J,()=>this._playReplay(z))}
                        >
                          ${z.thumbnail?M`<img class="replay-thumb" src=${z.thumbnail} loading="lazy" @load=${J=>J.target.style.display=""} @error=${J=>J.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${z.title}</span>
                            ${z.description?M`<span class="replay-item-desc">${z.description}</span>`:""}
                          </div>
                        </div>
                      `):M`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return M`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?M`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return M`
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

            ${this._playerLoading?M`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?M`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?M`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?M`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:M`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?M`<span>${this._formatClockTime(this._programEnd)}</span>`:M`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?M`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?M`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?M`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?M`
                                <div class="track-menu">
                                  ${this._audioTracks.map(s=>M`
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

                  ${this._textTracks.length>0?M`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?M`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(s=>M`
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return M`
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
                ${this._isLive&&this._programStart?M`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:M`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?M`<span>${this._formatClockTime(this._programEnd)}</span>`:M`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?M`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":M`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let s=e===this._focusedCastHost,f=n.title||e,b=n.state==="playing";return M`
            <div
              class="cast-chip ${s?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${E=>this._activateOnKey(E,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${b?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${f}</span>
              <span class="chip-stop" @click=${E=>this._stopSpecificCast(E,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let s=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:s}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(f){console.error("[Molotov Panel] Focus cast failed:",f)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let f=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:f}),await new Promise(b=>setTimeout(b,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(b){console.error("[Molotov Panel] Stop specific cast failed:",b)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let s=t.currentTarget.getBoundingClientRect(),b=(t.clientX-s.left)/s.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:b}),this._setCastPosition(b)}catch(E){console.error("[Molotov Panel] Seek failed:",E)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(s){console.error("[Molotov Panel] Volume change failed:",s)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",fi);console.log(`[Molotov Panel] Registered - v${Ni}`);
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
