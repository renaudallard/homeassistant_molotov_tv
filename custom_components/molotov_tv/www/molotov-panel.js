var ri=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var he=(g,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;g.removeChild(t),t=n}};var ft=`{{lit-${String(Math.random()).slice(2)}}}`,oi=`<!--${ft}-->`,Ii=new RegExp(`${ft}|${oi}`),Ie="$lit$",ue=class{constructor(t,e){this.parts=[],this.element=e;let n=[],s=[],d=document.createTreeWalker(e.content,133,null,!1),m=0,x=-1,T=0,{strings:D,values:{length:q}}=t;for(;T<q;){let j=d.nextNode();if(j===null){d.currentNode=s.pop();continue}if(x++,j.nodeType===1){if(j.hasAttributes()){let Y=j.attributes,{length:W}=Y,K=0;for(let J=0;J<W;J++)Mi(Y[J].name,Ie)&&K++;for(;K-- >0;){let J=D[T],nt=En.exec(J)[2],et=nt.toLowerCase()+Ie,lt=j.getAttribute(et);j.removeAttribute(et);let it=lt.split(Ii);this.parts.push({type:"attribute",index:x,name:nt,strings:it}),T+=it.length-1}}j.tagName==="TEMPLATE"&&(s.push(j),d.currentNode=j.content)}else if(j.nodeType===3){let Y=j.data;if(Y.indexOf(ft)>=0){let W=j.parentNode,K=Y.split(Ii),J=K.length-1;for(let nt=0;nt<J;nt++){let et,lt=K[nt];if(lt==="")et=Mt();else{let it=En.exec(lt);it!==null&&Mi(it[2],Ie)&&(lt=lt.slice(0,it.index)+it[1]+it[2].slice(0,-Ie.length)+it[3]),et=document.createTextNode(lt)}W.insertBefore(et,j),this.parts.push({type:"node",index:++x})}K[J]===""?(W.insertBefore(Mt(),j),n.push(j)):j.data=K[J],T+=J}}else if(j.nodeType===8)if(j.data===ft){let Y=j.parentNode;(j.previousSibling===null||x===m)&&(x++,Y.insertBefore(Mt(),j)),m=x,this.parts.push({type:"node",index:x}),j.nextSibling===null?j.data="":(n.push(j),x--),T++}else{let Y=-1;for(;(Y=j.data.indexOf(ft,Y+1))!==-1;)this.parts.push({type:"node",index:-1}),T++}}for(let j of n)j.parentNode.removeChild(j)}},Mi=(g,t)=>{let e=g.length-t.length;return e>=0&&g.slice(e)===t},tn=g=>g.index!==-1,Mt=()=>document.createComment(""),En=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ai=133;function li(g,t){let{element:{content:e},parts:n}=g,s=document.createTreeWalker(e,ai,null,!1),d=en(n),m=n[d],x=-1,T=0,D=[],q=null;for(;s.nextNode();){x++;let j=s.currentNode;for(j.previousSibling===q&&(q=null),t.has(j)&&(D.push(j),q===null&&(q=j)),q!==null&&T++;m!==void 0&&m.index===x;)m.index=q!==null?-1:m.index-T,d=en(n,d),m=n[d]}D.forEach(j=>j.parentNode.removeChild(j))}var ns=g=>{let t=g.nodeType===11?0:1,e=document.createTreeWalker(g,ai,null,!1);for(;e.nextNode();)t++;return t},en=(g,t=-1)=>{for(let e=t+1;e<g.length;e++){let n=g[e];if(tn(n))return e}return-1};function Ri(g,t,e=null){let{element:{content:n},parts:s}=g;if(e==null){n.appendChild(t);return}let d=document.createTreeWalker(n,ai,null,!1),m=en(s),x=0,T=-1;for(;d.nextNode();)for(T++,d.currentNode===e&&(x=ns(t),e.parentNode.insertBefore(t,e));m!==-1&&s[m].index===T;){if(x>0){for(;m!==-1;)s[m].index+=x,m=en(s,m);return}m=en(s,m)}}var is=new WeakMap;var pe=g=>typeof g=="function"&&is.has(g);var ht={},Tn={};var Qt=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=ri?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,s=document.createTreeWalker(t,133,null,!1),d=0,m=0,x,T=s.nextNode();for(;d<n.length;){if(x=n[d],!tn(x)){this.__parts.push(void 0),d++;continue}for(;m<x.index;)m++,T.nodeName==="TEMPLATE"&&(e.push(T),s.currentNode=T.content),(T=s.nextNode())===null&&(s.currentNode=e.pop(),T=s.nextNode());if(x.type==="node"){let D=this.processor.handleTextExpression(this.options);D.insertAfterNode(T.previousSibling),this.__parts.push(D)}else this.__parts.push(...this.processor.handleAttributeExpressions(T,x.name,x.strings,this.options));d++}return ri&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Ni=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:g=>g}),rs=` ${ft} `,Gt=class{constructor(t,e,n,s){this.strings=t,this.values=e,this.type=n,this.processor=s}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let s=0;s<t;s++){let d=this.strings[s],m=d.lastIndexOf("<!--");n=(m>-1||n)&&d.indexOf("-->",m+1)===-1;let x=En.exec(d);x===null?e+=d+(n?rs:oi):e+=d.substr(0,x.index)+x[1]+x[2]+Ie+x[3]+ft}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Ni!==void 0&&(e=Ni.createHTML(e)),t.innerHTML=e,t}};var Cn=g=>g===null||!(typeof g=="object"||typeof g=="function"),Pn=g=>Array.isArray(g)||!!(g&&g[Symbol.iterator]),Me=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let s=0;s<n.length-1;s++)this.parts[s]=this._createPart()}_createPart(){return new nn(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let d=n[0].value;if(typeof d=="symbol")return String(d);if(typeof d=="string"||!Pn(d))return d}let s="";for(let d=0;d<e;d++){s+=t[d];let m=n[d];if(m!==void 0){let x=m.value;if(Cn(x)||!Pn(x))s+=typeof x=="string"?x:String(x);else for(let T of x)s+=typeof T=="string"?T:String(T)}}return s+=t[e],s}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},nn=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==ht&&(!Cn(t)||t!==this.value)&&(this.value=t,pe(t)||(this.committer.dirty=!0))}commit(){for(;pe(this.value);){let t=this.value;this.value=ht,t(this)}this.value!==ht&&this.committer.commit()}},fe=class g{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Mt()),this.endNode=t.appendChild(Mt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Mt()),t.__insert(this.endNode=Mt())}insertAfterPart(t){t.__insert(this.startNode=Mt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;pe(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=ht,e(this)}let t=this.__pendingValue;t!==ht&&(Cn(t)?t!==this.value&&this.__commitText(t):t instanceof Gt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Pn(t)?this.__commitIterable(t):t===Tn?(this.value=Tn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Qt&&this.value.template===e)this.value.update(t.values);else{let n=new Qt(e,t.processor,this.options),s=n._clone();n.update(t.values),this.__commitNode(s),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,s;for(let d of t)s=e[n],s===void 0&&(s=new g(this.options),e.push(s),n===0?s.appendIntoPart(this):s.insertAfterPart(e[n-1])),s.setValue(d),s.commit(),n++;n<e.length&&(e.length=n,this.clear(s&&s.endNode))}clear(t=this.startNode){he(this.startNode.parentNode,t.nextSibling,this.endNode)}},sn=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;pe(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=ht,e(this)}if(this.__pendingValue===ht)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=ht}},rn=class extends Me{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new An(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},An=class extends nn{},$i=!1;(()=>{try{let g={get capture(){return $i=!0,!1}};window.addEventListener("test",g,g),window.removeEventListener("test",g,g)}catch{}})();var on=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=s=>this.handleEvent(s)}setValue(t){this.__pendingValue=t}commit(){for(;pe(this.__pendingValue);){let d=this.__pendingValue;this.__pendingValue=ht,d(this)}if(this.__pendingValue===ht)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),s=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),s&&(this.__options=os(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=ht}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},os=g=>g&&($i?{capture:g.capture,passive:g.passive,once:g.once}:g.capture);function ci(g){let t=_e.get(g.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},_e.set(g.type,t));let e=t.stringsArray.get(g.strings);if(e!==void 0)return e;let n=g.strings.join(ft);return e=t.keyString.get(n),e===void 0&&(e=new ue(g,g.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(g.strings,e),e}var _e=new Map;var Zt=new WeakMap,di=(g,t,e)=>{let n=Zt.get(t);n===void 0&&(he(t,t.firstChild),Zt.set(t,n=new fe(Object.assign({templateFactory:ci},e))),n.appendInto(t)),n.setValue(g),n.commit()};var In=class{handleAttributeExpressions(t,e,n,s){let d=e[0];return d==="."?new rn(t,e.slice(1),n).parts:d==="@"?[new on(t,e.slice(1),s.eventContext)]:d==="?"?[new sn(t,e.slice(1),n)]:new Me(t,e,n).parts}handleTextExpression(t){return new fe(t)}},hi=new In;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var C=(g,...t)=>new Gt(g,t,"html",hi);var Li=(g,t)=>`${g}--${t}`,Mn=!0;typeof window.ShadyCSS>"u"?Mn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Mn=!1);var ls=g=>t=>{let e=Li(t.type,g),n=_e.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},_e.set(e,n));let s=n.stringsArray.get(t.strings);if(s!==void 0)return s;let d=t.strings.join(ft);if(s=n.keyString.get(d),s===void 0){let m=t.getTemplateElement();Mn&&window.ShadyCSS.prepareTemplateDom(m,g),s=new ue(t,m),n.keyString.set(d,s)}return n.stringsArray.set(t.strings,s),s},cs=["html","svg"],ds=g=>{cs.forEach(t=>{let e=_e.get(Li(t,g));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:s}}=n,d=new Set;Array.from(s.querySelectorAll("style")).forEach(m=>{d.add(m)}),li(n,d)})})},Di=new Set,hs=(g,t,e)=>{Di.add(g);let n=e?e.element:document.createElement("template"),s=t.querySelectorAll("style"),{length:d}=s;if(d===0){window.ShadyCSS.prepareTemplateStyles(n,g);return}let m=document.createElement("style");for(let D=0;D<d;D++){let q=s[D];q.parentNode.removeChild(q),m.textContent+=q.textContent}ds(g);let x=n.content;e?Ri(e,m,x.firstChild):x.insertBefore(m,x.firstChild),window.ShadyCSS.prepareTemplateStyles(n,g);let T=x.querySelector("style");if(window.ShadyCSS.nativeShadow&&T!==null)t.insertBefore(T.cloneNode(!0),t.firstChild);else if(e){x.insertBefore(m,x.firstChild);let D=new Set;D.add(m),li(e,D)}},Ui=(g,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,s=Zt.has(t),d=Mn&&t.nodeType===11&&!!t.host,m=d&&!Di.has(n),x=m?document.createDocumentFragment():t;if(di(g,x,Object.assign({templateFactory:ls(n)},e)),m){let T=Zt.get(x);Zt.delete(x);let D=T.value instanceof Qt?T.value.template:void 0;hs(n,x,D),he(t,t.firstChild),t.appendChild(x),Zt.set(t,T)}!s&&d&&window.ShadyCSS.styleElement(t.host)};var Fi;window.JSCompiler_renameProperty=(g,t)=>g;var mi={toAttribute(g,t){switch(t){case Boolean:return g?"":null;case Object:case Array:return g==null?g:JSON.stringify(g)}return g},fromAttribute(g,t){switch(t){case Boolean:return g!==null;case Number:return g===null?null:Number(g);case Object:case Array:return JSON.parse(g)}return g}},Bi=(g,t)=>t!==g&&(t===t||g===g),ui={attribute:!0,type:String,converter:mi,reflect:!1,hasChanged:Bi},pi=1,fi=4,_i=8,gi=16,yi="finalized",Re=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let s=this._attributeNameForProperty(n,e);s!==void 0&&(this._attributeToPropertyMap.set(s,n),t.push(s))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=ui){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Object.defineProperty(this.prototype,t,s)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(s){let d=this[t];this[e]=s,this.requestUpdateInternal(t,d,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ui}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(yi)||t.finalize(),this[yi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let s of n)this.createProperty(s,e[s])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Bi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,s=e.converter||mi,d=typeof s=="function"?s:s.fromAttribute;return d?d(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,s=e.converter;return(s&&s.toAttribute||mi.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=ui){let s=this.constructor,d=s._attributeNameForProperty(t,n);if(d!==void 0){let m=s._propertyValueToAttribute(e,n);if(m===void 0)return;this._updateState=this._updateState|_i,m==null?this.removeAttribute(d):this.setAttribute(d,m),this._updateState=this._updateState&~_i}}_attributeToProperty(t,e){if(this._updateState&_i)return;let n=this.constructor,s=n._attributeToPropertyMap.get(t);if(s!==void 0){let d=n.getPropertyOptions(s);this._updateState=this._updateState|gi,this[s]=n._propertyValueFromAttribute(e,d),this._updateState=this._updateState&~gi}}requestUpdateInternal(t,e,n){let s=!0;if(t!==void 0){let d=this.constructor;n=n||d.getPropertyOptions(t),d._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&gi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):s=!1}!this._hasRequestedUpdate&&s&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|fi;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&fi}get hasUpdated(){return this._updateState&pi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&pi||(this._updateState=this._updateState|pi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~fi}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Fi=yi;Re[Fi]=!0;var ji=Element.prototype,yr=ji.msMatchesSelector||ji.webkitMatchesSelector;var Rn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bi=Symbol(),an=class{constructor(t,e){if(e!==bi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Rn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},zi=g=>new an(String(g),bi),us=g=>{if(g instanceof an)return g.cssText;if(typeof g=="number")return g;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${g}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Gi=(g,...t)=>{let e=t.reduce((n,s,d)=>n+us(s)+g[d+1],g[0]);return new an(e,bi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Vi={},ge=class extends Re{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(d,m)=>d.reduceRight((x,T)=>Array.isArray(T)?e(T,x):(x.add(T),x),m),n=e(t,new Set),s=[];n.forEach(d=>s.unshift(d)),this._styles=s}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Rn){let n=Array.prototype.slice.call(e.cssRules).reduce((s,d)=>s+d.cssText,"");return zi(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Rn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Vi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let s=document.createElement("style");s.textContent=n.cssText,this.renderRoot.appendChild(s)}))}render(){return Vi}};ge.finalized=!0;ge.render=Ui;ge.shadowRootOptions={mode:"open"};var F=(()=>{function Vt(o,_){let f=[],c=0;for(;c<o.length;){if(!o[c]){c++;continue}let l=c,u=c+1;for(;u<o.length&&u-l<=_+1;)o[u]&&(l=u),u++;f.push([c,l]),c=l+1}return f}function Gn(o,_,f){let c=0;for(let y of o)y&&c++;if(!(f>0)||c*2<o.length)return null;let l=Vt(o,3).filter(y=>(y[1]-y[0]+1)*f>=60),u=[];for(let y=0;y+1<l.length;y++){let w=l[y],k=l[y+1],r=_+(w[1]+1)*f,i=_+k[0]*f,a=0;for(let h=w[1]+1;h<k[0];h++)o[h]&&a++;i-r>=150&&i-r<=800&&a*2<k[0]-w[1]-1&&u.push([r,i])}return u}function Wt(o,_,f){let c=new Array(o.length).fill(!1);for(let l=0;l<o.length;l++){if(!f[l])continue;let u=[];for(let y=Math.max(0,l-2);y<=Math.min(o.length-1,l+2);y++)f[y]&&u.push(o[y]);u.sort((y,w)=>y-w),c[l]=u[u.length>>1]<.5*_}return c}function me(o){let _=new Array(o.length).fill(!1);for(let f of Vt(o,0))if(f[1]-f[0]+1>=5)for(let c=f[0];c<=f[1];c++)_[c]=!0;return _}function Oe(o,_,f,c,l){let u=me(o),y=(a,h)=>{if(a<0||h>u.length)return!1;let p=0;for(let b=a;b<h;b++)u[b]||p++;return p>=8},w=a=>{let h=(a[1]+1-a[0])*_;return y(a[0]-15,a[0])&&y(a[1]+1,a[1]+1+15)&&h>=150&&h<=1200},k=Vt(u,7);if(!f||!c)return k.filter(w);let r=l?k.filter(a=>a[1]-a[0]+1>=10):k,i=[];for(let a of Vn(r,f,c,_)){let h=r.filter(p=>p[0]>=a[0]&&p[1]<=a[1]);if(w(a)&&(!l||h.length===1||h.some(w)))i.push(a);else for(let p of h)w(p)&&i.push([p[0],p[1]])}return i}function Vn(o,_,f,c){let l=[];for(let u of o){let y=l[l.length-1];y&&(u[1]+1-y[0])*c<=1200&&Wn(y[1]+1,u[0],_,f)?y[1]=u[1]:l.push([u[0],u[1]])}return l}function Wn(o,_,f,c){let l=0;for(let u=o;u<_;u++)(f[u]||c[u])&&l++;return _-o<=29&&l>=_-o-7&&ln(f,o,_)<=10&&ln(c,o,_)<=12}function ln(o,_,f){let c=0,l=0;for(let u=_;u<f;u++)c=o[u]?c+1:0,l=Math.max(l,c);return l}function cn(o,_,f,c){let l=o,u=c?o.map((i,a)=>!i&&c[a]):null,y=c?o.map((i,a)=>i&&!c[a]):null,w=Oe(l,f,y,u,!0);if(c){l=new Array(o.length).fill(!1);let i=new Array(o.length).fill(!1);for(let a of w)for(let h=a[0];h<=a[1];h++)l[h]=o[h]&&c[h],i[h]=o[h]&&!c[h];w=Oe(l,f,i,u)}let k=me(l),r=c?pn(o,c,w,_,f):[];return w.map(i=>{let a=Vt(k.slice(i[0],i[1]+1),0),h=dn(c?hn(a,i[0],o,c):a);return[_+(i[0]+h[0])*f,_+(i[0]+h[1]+1)*f]}).concat(r)}function dn(o){let _=0,f=o.length-1;for(;f>_&&o[f][1]-o[f][0]+1<10;)f--;for(;_<f&&o[_][1]-o[_][0]+1<10;)_++;return[o[_][0],o[f][1]]}function hn(o,_,f,c){let l=[];for(let u of o){let y=l[l.length-1];y&&!un(_+y[1]+1,_+u[0],f,c)?y[1]=u[1]:l.push([u[0],u[1]])}return l}function un(o,_,f,c){let l=0;for(let u=o;u<_;u++)if(!f[u]&&!c[u]||(l=c[u]?0:l+1,l>=5))return!0;return!1}function pn(o,_,f,c,l){let u=me(o),y=(k,r)=>{if(k<0||r>u.length)return!1;let i=0;for(let a=k;a<r;a++)u[a]||i++;return i>=12},w=[];for(let k of Oe(_,l)){if(f.some(p=>p[0]<=k[1]&&k[0]<=p[1]))continue;let r=0;for(let p=k[0];p<=k[1];p++)o[p]&&r++;if(r<.5*(k[1]-k[0]+1))continue;let i=-1,a=-1;for(let p=k[0];p<=k[1];p++)u[p]&&(i<0&&(i=p),a=p+1);if(i<0||(a-i)*l<150||!y(i-15,i)||!y(a,a+15))continue;let h=dn(hn(Vt(u.slice(k[0],k[1]+1),0),k[0],o,_));w.push([c+(k[0]+h[0])*l,c+(k[0]+h[1]+1)*l])}return w}function Hn(o,_){if(o.length===0||!(_>0))return!1;let f=Math.ceil(80/_),c=Math.min(f,o.length);for(let l=0;l+c<=o.length;l++)if(o.slice(l,l+c).filter(u=>u[1]===null||u[1]>=.25||u[2]!==null&&u[2]>=.5).length*2>=f)return!1;return!0}function qn(o,_,f){if(o===null)return _||[];if(_===null)return o;let c=[];for(let l of o)for(let u of _){let y=Math.max(l[0],u[0]),w=Math.min(l[1],u[1]);if(w-y<60)continue;let k=w<u[1]&&!!f&&Math.abs(l[1]-u[1])>90&&f(w,u[1]);c.push([Math.abs(l[0]-u[0])<=90?u[0]:y,Math.abs(l[1]-u[1])<=90||k?u[1]:w])}return c}function Kn(o,_){let f=[];for(let c of o){let l=c[0]+8,u=(_||[]).find(y=>y[1]>l);u&&(l=Math.max(l,u[0])),l<c[1]&&f.push([l,c[1]])}return f}function Le(o,_,f){let c=Math.floor(_*.22),l=Math.floor(f*.22),u=c-1,y=l-1,w=u*y,k=[[0,0],[_-c,0],[0,f-l],[_-c,f-l]],r=k.map(()=>new Uint8Array(w>0?o*w:0)),i=new Array(o).fill(!1),a=-1;function h(A,P){if(!(w<=0||A<0||A>=o||P.length<_*f)){for(let O=0;O<k.length;O++){let U=k[O][0],L=k[O][1],R=r[O],M=A*w;for(let $=0;$<y;$++){let B=(L+$)*_+U;for(let H=0;H<u;H++){let Q=P[B];R[M++]=Math.min(255,Math.abs(P[B+1]-Q)+Math.abs(P[B+_]-Q)),B++}}}i[A]=!0}}function p(A,P,O){let U=r[A],L=new Uint8Array(w);for(let B=0;B<w;B++){O.fill(0);for(let zt of P)O[U[zt*w+B]]++;let H=0,Q=0;for(;H+O[Q]<=P.length>>1;)H+=O[Q++];L[B]=Q}let R=Math.max(1,Array.from(L).sort((B,H)=>B-H)[Math.floor(w*.92)]),M=[],$=0;for(let B=0;B<w;B++)L[B]>=R&&(M.push(B),$+=L[B]);return M.length===0?null:{corner:A,median:L,mask:M,strength:$/M.length,whole:$}}function b(A,P,O,U){let L=null;for(let R=A;R<P;R++){let M=p(R,O,U);M!==null&&(L===null||M.strength>L.strength)&&(L=M)}return L}function v(A,P){let O=r[A.corner],U=new Float64Array(o),L=[];for(let R of P){let M=R*w,$=0;for(let B of A.mask)$+=Math.min(O[M+B],A.median[B]);U[R]=$/A.whole,L.push(U[R])}return L.sort((R,M)=>R-M),A.score=U,A.usual=L[L.length>>1],A}function S(){let A=[];for(let $=0;$<o;$++)i[$]&&A.push($);if(w<=0||A.length<30)return null;let P=new Int32Array(256),O=$=>$!==null&&$.strength>=25?$:null,U=$=>$!==null&&$.strength>=30?$:null,L=b(2,r.length,A,P),R=a<0?O(b(0,2,A,P)):a<2?p(a,A,P):null,M=R!==null?R:a<0?O(L):p(a,A,P);return M===null?null:(a=M.corner,v(M,A),M.lower=R!==null&&U(L)!==null?v(L,A):null,M)}function E(A){let P=k[A.corner][0],O=k[A.corner][1];return{width:_,points:A.mask.map(U=>(O+Math.floor(U/u))*_+P+U%u),pattern:A.mask.map(U=>A.median[U]),whole:A.whole,usual:A.usual,strength:A.strength,lower:A.lower?E(A.lower):null,channel:A.corner<2}}function I(){let A=S();return A===null?null:E(A)}function N(){let A=S();return A===null?null:Wt(A.score,A.usual,i)}function z(){let A=S();if(A===null)return null;let P=Wt(A.score,A.usual,i),O=A.lower,U=E(A);return{channel:U.channel,strong:si(U),each:i.map((L,R)=>L?[A.score[R]/A.usual,O?O.score[R]/O.usual:null,P[R]]:null)}}return{add:h,logo:I,gone:N,pictures:z,breaks:(A,P)=>{let O=S();if(O===null)return null;let U=O.lower?Wt(O.lower.score,O.lower.usual,i):null;return cn(Wt(O.score,O.usual,i),A,P,U)}}}function rt(o){return o.lower?Object.assign({},o,{lower:null}):o}function St(o,_,f){let c=0;for(let l of _)G(o,l)>=.5*o.usual&&c++;return c>=f*_.length}function G(o,_){let f=0;for(let c=0;c<o.points.length;c++){let l=o.points[c],u=_[l];f+=Math.min(Math.abs(_[l+1]-u)+Math.abs(_[l+o.width]-u),o.pattern[c])}return f/o.whole}function te(o){let _=String(o).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let f of _){let c;try{c=atob(f)}catch{continue}if(c.length<20||c.charCodeAt(0)!==252)continue;let l=u=>{if(u<0||u>=c.length)throw new RangeError("short");return c.charCodeAt(u)};try{if(l(13)===5&&!(l(18)&128))return(l(19)&128)!==0;for(let u=16;u+4<=c.length;u++){if(c.substr(u,4)!=="CUEI"||l(u-2)!==2)continue;let y=u+8;if(l(y)&128)continue;y++;let w=l(y);y++,w&128||(y+=1+6*l(y)),w&64&&(y+=5),y+=2+l(y+1);let k=l(y);if([34,48,50,52,54].indexOf(k)>=0)return!0;if([35,49,51,53,55].indexOf(k)>=0)return!1}}catch{return null}return null}return null}function ee(o){let _=[];if(o.some(f=>f.signalled))for(let f of o)for(let c of f.marks){if(!c.opens)continue;let l=null;if(c.duration!==null)l=c.at+c.duration;else{let u=f.marks.filter(y=>y.at>c.at).map(y=>y.at);l=u.length>0?Math.min.apply(null,u):f.end}l!==null&&l>c.at&&_.push([c.at,l])}else{let f=c=>c.end-c.start;for(let c=1;c+1<o.length;c++){let l=o[c-1],u=o[c],y=o[c+1];if(l.end===null||u.end===null||y.end===null)continue;f(u)<10&&f(l)>=60&&f(l)<=420&&f(y)>=60&&f(y)<=420&&_.push([l.start,y.end])}if(_.length>0)for(let c=1;c+1<o.length;c++){let l=o[c-1],u=o[c],y=o[c+1];if(l.end===null||u.end===null)continue;f(u)>=60&&f(u)<=420&&f(l)>420&&(y.end===null||f(y)>420)&&_.push([u.start,u.end])}}return _t(_,10)}function _t(o,_){let f=[];for(let c of o.slice().sort((l,u)=>l[0]-u[0])){let l=f[f.length-1];l&&c[0]-l[1]<=_?l[1]=Math.max(l[1],c[1]):f.push([c[0],c[1]])}return f}let Z={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},ne=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},Z),ut=10,ct=20,Ht=10,fn=.05,_n=.01,$t=.1,st=.2,ye=6,Ot=90,wt=60,Lt=100,be=3,Dt=.25,kt=.7,qt=5,ie=40,se=2,Et=24,De=3,X=2,gt=.4,ve=16,re=4,Ue=15,Fe=5,ot=3,mt=.02,pt=.1,yt=32,gn=90,bt=6,xe=4,Ut=2,Tt=12,Be=360,Ft=90,oe=60,je=2,dt=5,Bt=.5,ae=.09,ze=.05,Pt=1,At=10,at=90,le=2,ce=4,Ge=180,Kt=20,Yt=24,Se=4,vt=3,Ct=.5,Ve=60,We=20,He=27,mn=65536,Yn=1e4;function yn(o,_){return String.fromCharCode(o[_+4],o[_+5],o[_+6],o[_+7])}function It(o){let _=new DataView(o.buffer,o.byteOffset,o.byteLength),f=0;for(;o.length-f>=8;){let c=_.getUint32(f);if(c<8||f+c>mn)return null;if(yn(o,f)==="moof")return f+c;f+=c}return null}function jt(o,_,f,c){let l=[],u=f;for(;c-u>=8;){let y=_.getUint32(u);if(y<8||y>c-u)break;l.push({type:yn(o,u),from:u+8,to:u+y}),u+=y}return l}function we(o){let _=It(o);if(_===null||_>o.length)return null;let f=new DataView(o.buffer,o.byteOffset,o.byteLength),c=jt(o,f,0,_).pop();if(!c||c.type!=="moof")return null;let l=jt(o,f,c.from,c.to).filter(w=>w.type==="traf")[0];if(!l)return null;let u=[],y=-1;for(let w of jt(o,f,l.from,l.to)){if(w.type!=="tfhd"&&w.type!=="trun")continue;let k=w.from;if(w.to-k<8)return null;let r=f.getUint32(k)&16777215;if(w.type==="tfhd"){let i=k+8;if(r&1&&(i+=8),r&2&&(i+=4),r&8&&(i+=4),r&16){if(i+4>w.to)return null;y=f.getUint32(i)}}else{let i=f.getUint32(k+4),a=((r&256?1:0)+(r&512?1:0)+(r&1024?1:0)+(r&2048?1:0))*4,h=k+8+(r&1?4:0)+(r&4?4:0);if(i>Yn-u.length||h+i*a>w.to||!(r&512)&&y<0)return null;for(let p=0;p<i;p++)u.push(r&512?f.getUint32(h+(r&256?4:0)):y),h+=a}}return u}function ke(o,_,f,c){let l=[],u=0,y=0;for(let w=0;w<o.length;w++){let k=o[w];if(k>=0&&k<c.tiny){u++,y+=k;continue}u>=ut&&u<=ct&&y<=c.mean*u&&k>c.key&&l.push(_+w*f),u=0,y=0}return l}function Xt(o,_,f){let c=0,l=0;for(let k=o.length-1;k>=0&&o[k]<f.tiny;k--)c++,l+=o[k];let u=0,y=0;for(let k=1;k<o.length&&o[k]<f.tiny;k++)u++,y+=o[k];let w=o[0]<f.key/Ht&&u<ut&&o[1+u]>f.key;return{tail:c,tailBytes:l,head:w?u:-1,headBytes:y,frame:_}}function V(o,_,f,c){if(o.tail<1||_.head<0)return null;let l=o.tail+1+_.head;return l<ut||l>ct||o.tailBytes+_.headBytes>c.mean*(l-1)?null:f+(1+_.head)*_.frame}function tt(o,_){let f={time:o.time,end:o.time+o.duration,height:o.height,ends:[],edges:null};if(_===null)return f;let c=o.duration/_.length;return c>=_n&&c<=$t&&(f.ends=ke(_,o.time,c,Z[o.height]),f.edges=Xt(_,c,Z[o.height])),f}function Jt(o,_){let f=[];for(let l of o)f.push(...l.ends);if(!_)return f;let c=o.slice().sort((l,u)=>l.height-u.height||l.time-u.time);for(let l=1;l<c.length;l++){let u=c[l-1],y=c[l];if(u.height!==y.height||Math.abs(y.time-u.end)>fn||u.edges===null||y.edges===null)continue;let w=V(u.edges,y.edges,y.time,Z[y.height]);w!==null&&f.push(w)}return f}function Xn(o){let _=[];for(let c of o.slice().sort((l,u)=>l-u)){let l=_[_.length-1];l&&c-l[l.length-1]<=st||(l&&c-l[l.length-1]<=wt?l.push(c):_.push([c]))}let f=[];for(let c=0;c<_.length;c++){let l=_[c],u=_[c+1],y=f[f.length-1];y&&!(y.length>=be&&l[0]-y[y.length-1]<=Lt)&&(y=null),y&&l.length>=be?y.push(...l):y&&u&&u.length>=be&&u[0]-l[l.length-1]<=Lt?(y.push(...l,...u),c++):f.push(l)}return f.filter(c=>c.length>=ye&&c[c.length-1]-c[0]>=Ot).map(c=>Object.assign([c[1],c[c.length-2]],{first:c[0]}))}function Jn(o,_){let f=_.filter(c=>c[0]<o[1]&&c[1]>o[1])[0];return f?[o[0],f[1]]:o}function bn(o,_){let f=_.filter(c=>c.first!==void 0&&c[0]<o[1]&&c[1]>o[0]).map(c=>c.first);return f.length>0?Math.max(o[0],Math.min.apply(null,f)):o[0]}function Qn(o,_){return _.filter(f=>f[0]<o[1]&&f[1]>o[1]).reduce((f,c)=>Math.max(f,c[1]),o[1])}function Ee(o,_,f){let c=f>0?_:_-qt+1;if(c<0||c+qt>o.length)return null;let l=o.slice(c,c+qt);if(l.some(y=>y[1]===null))return null;let u=y=>y[2]===null||f>0&&y[2]<.5?y[1]:(y[1]+y[2])/2;return u(o[_])>=.5&&l.map(u).sort((y,w)=>y-w)[qt>>1]>=kt}let xt=o=>o[2]===null?o[1]:Math.max(o[1],o[2]);function Te(o,_){let f=_.filter(r=>r[1]!==null&&r[0]>=o[0]&&r[0]<=o[1]),c=f.filter(r=>r[3]).map(r=>r[0]-o[0]).concat([1/0])[0],l=null;for(let r=_.findIndex(i=>i[0]>=o[0])-1;r>=0;r--){let i=Ee(_,r,-1);if(i===null)break;if(i){l=_[r+1][0];break}}let u=null,y=_.findIndex(r=>r[0]>o[0]),w=_.findIndex(r=>r[0]>o[1]),k=w>0?Ee(_,w,1):null;for(;k===!1;)k=Ee(_,++w,1);if(k){let r=h=>h>y&&_[h][1]!==null&&xt(_[h])>=gt,i=1,a=-1;for(;;){if(r(w-1)){w--;continue}let h=0;for(let b=2;b<=X+2&&h===0;b++)w-b<=y||_.slice(w-b,w).some(v=>v[1]===null)||(xt(_[w-b])>=(b>X+1?kt:.5)||b<=X+1&&r(w-b)&&r(w-b-1)&&_[w][0]-_[w-b-1][0]<=ve)&&(h=b);if(h!==0){w-=h;continue}let p=i-- >0?vn(_,w,y):w;if(p===w)break;a=w,w=p}a>=0&&_[w-1][1]===null&&(w=a),_[w-1][1]!==null&&(u=_[w-1][0])}return{from:l,to:u,gone:f.filter(r=>r[3]).length/Math.max(1,f.length),seen:f.length,away:c}}function vn(o,_,f){let c=l=>o[l][1]!==null&&o[l+1][1]!==null&&o[l][3]&&o[l+1][3]&&Math.abs(o[l][1]-o[l+1][1])<=mt&&o[l+1][0]-o[l][0]<=Fe;for(let l=_-1;l>=Math.max(_-1-ot,f+1);l--){if(o[l][1]===null)return _;let u=l;for(;u-1>f&&c(u-1);)u--;let y=l-u+1;if(y>Ue||u-1===f&&c(f))return _;if(y>=re&&o[u][1]>=pt)return o[u-1][1]!==null?u:_}return _}function xn(o){let _=[];for(let f of o.slice().sort((c,l)=>c-l))(_.length===0||f-_[_.length-1]>st)&&_.push(f);return _}function qe(o){for(let _ of[1,2]){let f=o-_*Bt,c=Math.round(f/dt),l=f-c*dt;if(c>=_&&c*dt<=_*yt&&l>=-ae&&l<=ze)return!0}return!1}function Zn(o,_,f,c){let l=o[_][0],u=o[f][0],y=-1;for(;y+1<c.length&&c[y+1]<=l+Pt;)y++;let w=c.findIndex(i=>i>u+At);if(y<0||w<0||!c.some(i=>i>l+At&&i<u+Pt))return!1;for(let i=y+1;i<=w;i++)if(!qe(c[i]-c[i-1]))return!1;let k=null,r=u;for(let i=f+1;i<o.length&&o[i][1]!==null&&o[i][3];i++)k===null&&(k=o[i][0]),r=o[i][0];return k!==null&&r-u>=oe&&c.filter(i=>i>k+At&&i<=r+Pt).length>=je}function Pe(o,_,f,c){let l=o.filter(i=>i[0]>=_&&i[0]<=f),u=xn(c),y=0,w=null,k=null,r=()=>{w!==null&&l[k][0]-l[w][0]>y&&!Zn(l,w,k,u)&&(y=l[k][0]-l[w][0]),w=null};return l.forEach((i,a)=>{i[1]!==null&&(i[3]?r():(w===null&&(w=a),k=a))}),r(),y}function ti(o,_,f,c){let l=i=>{let a=f.filter(p=>p[0]>=i&&p[1]!==null),h=0;for(;h<a.length&&xt(a[h])>=gt;)h++;return h>0?a[h-1][0]+c:i};if(_.from===null)return l(o[0]);let u=f.filter(i=>i[0]<=o.first),y=u.some((i,a)=>a>=bt-1&&o.first-i[0]<=gn&&u.slice(a+1-bt,a+1).filter(h=>xt(h)>=.5).length>=xe),w=f[u.length],k=w!==void 0&&xt(w)>=gt,r=u.length;for(;y&&!k&&r>0&&u[r-1][1]!==null&&xt(u[r-1])<gt;)r--;return r<u.length&&Pe(u,_.from,u[r][0],[])<=yt?l(Math.max(_.from,u[r][0])):l(Math.max(_.from,qe(o[0]-o.first)?o.first:o[0]))}function ei(o,_,f,c,l,u){if(_.from===null)return f;let y=_.from,w=1;for(let k of c.filter(r=>r[0]>=_.from&&r[0]<=o.first))w=xt(k)>=gt?w+1:0,w>=Ut&&(k[0]-y<=Tt||(w-1)*l>yt)&&(y=k[0]+l);return o.first-y>u?f:Math.min(f,y)}function Ke(o,_,f,c,l,u,y){let w=[];for(let k of o){let r=u&&f!==null?Te(k,f):null,i=r===null?null:l?ti(k,r,f,c):k[0],a=r===null?null:Qe(r,c,l);if(r!==null&&Ce(r)&&a!==null&&a>i){let h=a-i>1200?Math.min(a,k[1]):a;if(h>i&&Pe(f,i,a,[])<=yt){let p=ei(k,r,i,f,c,y?Be:Ft),b=o.some(v=>v[1]>=p-wt&&v[1]<=i)||_.some(v=>v[1]>=p&&v[1]<=i)||Pe(f.map(v=>[v[0],v[1],v[2],xt(v)<kt]),p,i,[])>yt;w.push(Object.assign([k[0],k[1]],{first:k.first,from:i,to:h,offered:b?i:p}))}}else{if(r!==null&&Ce(r)&&a!==null)continue;_.some(h=>h[0]<=k[0]&&k[1]<=h[1])&&w.push(k)}}return w}function de(o,_,f,c,l=[]){if(!c)return o;let u=Te(o,_),y=Qe(u,f,!1);if(y===null)return o;let w=()=>y>o[0]&&Pe(_,o[0],y,l)<=yt,k=Object.assign([o[0],y],{first:o.first,placed:!0});return Ce(u)?w()?k:null:Ae(o,u,_,y,l)&&w()?k:o}function Ae(o,_,f,c,l){if(_.gone<Dt)return!1;let u=f.filter(i=>i[0]>=o[0]&&i[0]<=c),y=u.findIndex(i=>i[1]!==null&&i[3]);if(y<1)return!1;let w=xn(l),k=w.findIndex(i=>Math.abs(i-o.first)<=st),r=w.findIndex(i=>i>u[y-1][0]+At);if(k<0||r-k<De)return!1;for(let i=k+1;i<=r;i++)if(!qe(w[i]-w[i-1]))return!1;return!0}function Ye(o,_,f,c){let l=[],u=null,y=0,w=!1;for(let a=0;a<_.length;a++){let h=_[a];h[1]!==null&&h[3]?(u===null?(u=[h[0],h[0]],w=a>0&&_[a-1][1]!==null&&!_[a-1][3]):u[1]=h[0],y=0):u!==null&&++y>le&&(w&&l.push(u),u=null,y=0)}u!==null&&w&&l.push(u);let k=o.slice().sort((a,h)=>a-h),r=(a,h)=>h.some(p=>a.first<p[1]&&a[1]>p.first),i=[];for(let a of l){if(a[1]-a[0]<at||a[1]-a[0]>1200)continue;let h=[];for(let b of k)b<=a[0]-f||b>a[1]+Kt||(h.length===0||b-h[h.length-1]>st)&&h.push(b);if(h.length<ce||h.some((b,v)=>v>0&&b-h[v-1]>Ge))continue;let p=Object.assign([h[1],h[h.length-2]],{first:h[0]});!r(p,c)&&!r(p,i)&&i.push(p)}return i}function Sn(o,_,f,c,l){let u=l?Ye(_,f,c,o).map(y=>de(y,f,c,!0,_)).filter(y=>y!==null&&y.placed):[];return o.map(y=>de(y,f,c,l,_)).filter(y=>y!==null).concat(u)}function ni(o,_){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(o)||o.indexOf("<![CDATA[")!==-1)return null;let f=[],c=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,l=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=c.exec(o))!==null;){if(u[1].slice(-1)==="/")continue;l.lastIndex=c.lastIndex;let y=l.exec(o);if(y===null)return null;let w=o.slice(c.lastIndex,y.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(w!==""){let k=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(k===null)return null;f.push([_+Number(k[1])*3600+Number(k[2])*60+Number(k[3]),w])}c.lastIndex=l.lastIndex}return f}function wn(o,_){let f=_,c=[];for(let l of o)if(!(l.time+l.duration<=f)){if(!Array.isArray(l.cues)||!(l.duration>0)||!(l.time<=f+Ct)||l.cues.some(u=>!(u[0]>=l.time-Ct&&u[0]<=l.time+l.duration+Ct)))break;for(let u of l.cues)c.push(u);f=l.time+l.duration}return c.sort((l,u)=>l[0]-u[0]||l[1].length-u[1].length),{until:f,each:c}}function Xe(o){for(let _=1;_<o.length;_++){let f=o[_-1],c=o[_];if(f[1].length>=Se&&c[1].length>f[1].length&&c[1].indexOf(f[1])===0&&c[0]-f[0]<=vt)return f[0]}return null}function ii(o,_,f,c){if(!f)return null;let l=Te(Object.assign([o,o],{first:o}),_).to;if(l===null)return null;let u=l;if(c!==null){let y=wn(c===void 0?[]:c,o);if(!(y.until>=l+vt))return null;let w=Xe(y.each.filter(k=>k[0]>=o));if(w!==null&&w<l&&(u=w),Je(o,u-Yt,_,y.each))return null}return u-Yt>o?u-Yt:null}function Je(o,_,f,c){let l=Math.min(_,o+Ve);if(l-o<We)return!1;let u=new Set(c.filter(k=>k[0]>=o&&k[0]<l).map(k=>k[0]+" "+k[1])).size,y=f.filter(k=>k[1]!==null&&k[0]>o&&k[0]<=l),w=y.filter(k=>k[1]>=gt).length;return u*60>=He*(l-o)&&y.length>0&&w*5>=y.length*2}function Ce(o){return o.seen>0&&o.gone>=Dt&&o.away<=Et}function Qe(o,_,f){return o.to===null?null:o.to-(f?0:se*_)}function si(o){return o.channel&&o.strength>=ie}function kn(o,_){let f=[],c=[];for(let l of o.concat([[1/0,null,null,!1]])){if(l[1]!==null&&l[3]){c.push(l[0]);continue}c.length>=_&&f.push([c[0],c[c.length-1]]),c=[]}return f}return{runs:Vt,captionBreaks:Gn,gone:Wt,solid:me,logoBreaks:cn,combine:qn,bare:Hn,begun:Kn,track:Le,score:G,alone:rt,seenIn:St,opens:te,markedBreaks:ee,merge:_t,moofEnd:It,frameSizes:we,separatorEnds:ke,segmentBlacks:tt,blackEnds:Jt,separatedBreaks:Xn,reachSeparated:Jn,offeredFrom:bn,askedEnd:Qn,placed:Te,recordingSeparated:Ke,livePlaced:de,awaySeparated:Ye,liveSeparated:Sn,tail:ii,cues:ni,captions:wn,typed:Xe,away:kn,BLACKS:Z,PLAYED:ne,SEP_WIDE_GAP_S:Lt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Wi(g){let et=F.LOGO_MAX_S+160,lt=et+120,it=3,Pi=2e4,Un=1e6,Ai=400,Fn=4096,Rt=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),Bn=6,jn=2,Nt=480,Ci=20,zn=8,Vt=20,Gn=64,Wt=5,me=1,Oe=8,Vn=60,Wn=4,ln=3e4,cn=4e3,dn=60,hn=F.LOGO_MAX_S,un=150,pn=1e4,Hn=5*60*1e3,qn=10,Kn=2,Le=2e4,rt=240,St=135,G=0,te=null,ee=!1,_t=null,Z=null,ne=[],ut=[],ct="none",Ht=null,fn=null,_n=!1,$t=!1,st=!1,ye=[],Ot=new Map,wt=new Map,Lt=[],be=0,Dt=new Map,kt=[],qt=0,ie="none",se=[],Et=null,De=[],X=null,gt="none",ve=-1/0,re=0,Ue=new Map,Fe=null,ot=new Map,mt=new Map,pt=new Map,yt=0,gn=0,bt=null,xe=!1,Ut=null,Tt=!1,Be=!1,Ft="none",oe=[],je=0,dt=new Map,Bt=new Map,ae=[],ze=[],Pt=0,At="",at=!1,le=[],ce=[],Ge=-1/0,Kt=[],Yt=0,Se=new Map,vt=[],Ct=null,Ve=0,We=[],He=0;function mn(r){let i=String(r).indexOf("?");return i<0?String(r):String(r).slice(0,i)}function Yn(r,i){try{let a=r&&r.contentId,h=!!g.isLive(),p=a?mn(a):null;_t=a||null;let b=i&&i.live_thumbnails_url;Z=h&&typeof b=="string"&&b.indexOf("https://")===0?b.replace(/\/+$/,""):null;let v=i&&i.tail_thumbnails_url;st=Z===null&&h&&typeof v=="string"&&v.indexOf("https://")===0,st&&(Z=v.replace(/\/+$/,"")),Tt=h&&!!(i&&i.separated_breaks===!0),Be=!!(i&&i.edge_joined===!0);let S=!h&&!!(i&&i.recording)&&p!==null;if(fn=S?yn(i.sheets):null,_n=S&&i.captioned_adverts===!0,$t=(S||Tt)&&i.placed_breaks===!0,p!==null&&p===te&&h===ee){S&&/^error/.test(ct)&&(Ht={url:_t,name:te,mine:G});return}G++,te=p,ee=h,bt=null,xe=g.show(!1),ne=[],ut=[],ct=S?"waiting":"none",kt=[],qt=0,ie="none",se=[],Et=null,De=[],ye=[],Ot=new Map,wt=new Map,Lt=[],X=null,gt="none",ve=-1/0,re=0,Fe=null,ot=new Map,mt=new Map,pt=new Map,Ft=Tt?"waiting":"none",oe=[],je=0,dt=new Map,Bt=new Map,ae=[],ze=[],Pt=0,At="",at=!1,le=[],ce=[],Ge=-1/0,Kt=[],Yt=0,Se=new Map,vt=[],Ct=null,Ve=0,We=[],He=0,Ht=S?{url:_t,name:te,mine:G}:null,be=0}catch{ct="error"}}function yn(r){if(!r||typeof r!="object")return null;let{interval:i,first:a,last:h,across:p,urls:b}=r,v=S=>Number.isInteger(S)&&S>=0;return!(typeof i=="number"&&i>0&&i<=600)||!v(a)||!v(h)||a>h||!Number.isInteger(p)||p<1||p>100||!Array.isArray(b)||b.length===0||b.length>un||!b.every(S=>typeof S=="string"&&S.indexOf("https://")===0)?null:{interval:i,first:a,last:h,across:p,urls:b.slice()}}function It(r,i,a){let h=new Array(r.length),p=0,b=async()=>{for(;p<r.length;){let S=p++;h[S]=await a(r[S],S)}},v=[];for(let S=0;S<Math.min(i,r.length);S++)v.push(b());return Promise.all(v).then(()=>h)}async function jt(r,i){let a=new AbortController,h=setTimeout(()=>a.abort(),Le);try{let p=await fetch(r,{credentials:"omit",signal:a.signal});if(!p.ok)throw new Error("http "+p.status);if(i===void 0)return await p.text();let b=p.body.getReader(),v=new TextDecoder,S="",E=0;for(;;){let{done:I,value:N}=await b.read();if(I)return S+v.decode();if(E+=N.length,E>i)return a.abort(),null;S+=v.decode(N,{stream:!0})}}finally{clearTimeout(h)}}function we(r,i,a){return new Promise(h=>{let p=new Image,b=setTimeout(()=>{p.onload=null,p.onerror=null,h(null)},Le);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(b);try{Ut===null&&(Ut=document.createElement("canvas")),(Ut.width!==i||Ut.height!==a)&&(Ut.width=i,Ut.height=a);let v=Ut.getContext("2d",{willReadFrequently:!0});v.drawImage(p,0,0,i,a),h(v.getImageData(0,0,i,a).data)}catch{h(null)}},p.onerror=()=>{clearTimeout(b),h(null)},p.src=r})}function ke(r,i,a){let h=new Uint8Array(rt*St),p=0;for(let b=0;b<St;b++){let v=(b*i+a)*4;for(let S=0;S<rt;S++)h[p++]=r[v]*77+r[v+1]*150+r[v+2]*29>>8,v+=4}return h}function Xt(r){let i=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return i?Number(i[1]||0)*3600+Number(i[2]||0)*60+Number(i[3]||0):NaN}function V(r,i){let a=[];for(let h=r.firstElementChild;h;h=h.nextElementSibling)h.localName===i&&a.push(h);return a}function tt(r,i){let a=V(r,"BaseURL")[0];return a&&a.textContent?new URL(a.textContent.trim(),i).href:i}function Jt(r,i,a,h){let p=h||V(r,"Representation")[0];if(!p)return[];let b=V(r,"SegmentTemplate")[0]||V(p,"SegmentTemplate")[0],v=b&&b.getAttribute("media");if(!v)return[];let S=Number(b.getAttribute("timescale")||1),E=Number(b.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(v))return[];let I=(R,M,$)=>R.replace(new RegExp("\\$"+M+"(?:%0(\\d{1,2})d)?\\$","g"),(B,H)=>H?String($).padStart(Number(H),"0"):String($)),N=(R,M)=>new URL(I(I(v.split("$RepresentationID$").join(p.getAttribute("id")),"Time",R),"Number",M),i).href,z=[],A=V(b,"SegmentTimeline")[0];if(A){let R=0,M=Number(b.getAttribute("startNumber")||1),$=V(A,"S");for(let B=0;B<$.length;B++){let H=$[B];H.getAttribute("t")!==null&&(R=Number(H.getAttribute("t")));let Q=Number(H.getAttribute("d")),zt=Number(H.getAttribute("r")||0);if(!(Q>0))return[];if(zt<0){let Ze=B+1<$.length?$[B+1].getAttribute("t"):null,es=Ze!==null?Number(Ze):a*S+E;zt=Math.ceil((es-R)/Q)-1}if(!(zt>=0))return[];for(let Ze=0;Ze<=zt;Ze++)if(z.push({time:(R-E)/S,duration:Q/S,url:N(R,M)}),R+=Q,M++,z.length>pn)return[]}return z}let P=Number(b.getAttribute("duration"))/S,O=Number(b.getAttribute("startNumber")||1);if(!(P>0))return[];let U=0;b.getAttribute("eptDelta")!==null?U=Number(b.getAttribute("eptDelta"))/S:U=(O-1)*P-E/S,U<0&&-U<P||(U=0);let L=b.getAttribute("endNumber")!==null?Number(b.getAttribute("endNumber")):O+Math.ceil((a-U)/P)-1;if(!(L>=O)||L-O+1>pn)return[];for(let R=O;R<=L;R++)z.push({time:(R-O)*P+U,duration:P,url:N("",R)});return z}function Xn(r){for(let i of V(r,"AdaptationSet")){if(i.getAttribute("contentType")!=="video"&&!/^video\//.test(i.getAttribute("mimeType")||""))continue;let a=V(i,"Representation")[0],h=V(i,"SegmentTemplate")[0]||a&&V(a,"SegmentTemplate")[0];if(!h)continue;let p=Number(h.getAttribute("presentationTimeOffset")||0)/Number(h.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function Jn(r,i){if(r.length===0)return null;let a=/<p\b[^<>]*>/g,h=0,p=await It(r,4,async b=>{if(i!==G||h*20>r.length)return!0;try{let v=await jt(b.url,Un).catch(()=>jt(b.url,Un));if(v===null)throw new Error("too long");for(a.lastIndex=0;a.exec(v)!==null;){let S=v.indexOf("</p>",a.lastIndex);if(S<0)break;if(v.slice(a.lastIndex,S).replace(/<[^<>]*>/g,"").trim()!=="")return!0;a.lastIndex=S+4}return!1}catch{return h++,!0}});if(i!==G)throw new Error("superseded");if(h*20>p.length)throw new Error("captions unread");return F.captionBreaks(p,r[0].time,r[0].duration)}async function bn(r,i,a,h,p,b,v){if(r.length===0||r.length>un||a!==1||!(i>0))return null;let S=i,E=r[0].duration/S,I=F.track(r.length*S,rt,St),N=async M=>(await It(M,1,async B=>{if(p!==G)return!1;let H=await we(r[B].url,i*rt,St);if(H===null&&p===G&&(H=await we(r[B].url,i*rt,St)),H===null)return!1;for(let Q=0;Q<S;Q++)b(B*S+Q)&&I.add(B*S+Q,ke(H,i*rt,Q*rt));return!0})).every(B=>B),z=r.map((M,$)=>$).filter(M=>Array.from({length:S},($,B)=>M*S+B).some(b));if(!await N(v?z:z.filter(M=>M%2===0)))throw new Error("thumbnails unread");let A=I.gone();if(A===null)return null;let P=M=>{if(M<0||M>=r.length)return!1;for(let $=M*S;$<(M+1)*S;$++)if(A[$])return!0;return!1};if(!v&&!await N(z.filter(M=>M%2===1&&(P(M-1)||P(M+1)))))throw new Error("thumbnails unread");let O=I.pictures();if(O===null)return null;let U=[];O.each.forEach((M,$)=>{let B=r[0].time+$*E;B>=0&&B<=h&&U.push(M===null?[B,null,null,!1]:[B,M[0],M[1],M[2]])});let L=Math.max(0,E-4);return{breaks:(I.breaks(r[0].time,E)||[]).map(M=>[M[0],M[1]-L]).filter(M=>M[1]>M[0]),pictures:U,step:E,strong:O.strong,channel:O.channel}}async function Qn(r,i,a){if(Dt.has(i)){let h=Dt.get(i);ne=h.begun,ut=h.blacks===null?[]:xt(h),ct="known",h.blacks===null&&await Ee(h,a);return}ct="searching";try{let h=new DOMParser().parseFromString(await jt(r),"application/xml").documentElement,p=h?V(h,"Period"):[],b=h?Xt(h.getAttribute("mediaPresentationDuration")):NaN;if(h&&(h.getAttribute("type")==="dynamic"||!(b>0)))throw new Error("not whole yet");if(!h||p.length!==1){a===G&&(ct="not a recording");return}let v=tt(p[0],tt(h,r)),S=null,E=null,I=!1;for(let L of V(p[0],"AdaptationSet")){let R=V(L,"Representation")[0],M=L.getAttribute("mimeType")||R&&R.getAttribute("mimeType")||"",$=L.getAttribute("contentType")||M.split("/")[0];if($==="text"&&S===null)S=await Jn(Jt(L,v,b),a);else if($==="image"&&!I){I=!0;let B=V(L,"EssentialProperty").concat(R?V(R,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],H=/^(\d+)x(\d+)$/.exec(B&&B.getAttribute("value")||"");H&&(E=await bn(Jt(L,v,b),Number(H[1]),Number(H[2]),b,a,()=>!0,$t))}if(a!==G)return}let N=I?null:fn;if(N!==null){let L=Xn(p[0]),R=N.urls.map((M,$)=>({time:$*N.across*N.interval-L,duration:N.across*N.interval,url:M}));if(E=await bn(R,N.across,1,b,a,M=>M>=N.first&&M<=N.last,!0),a!==G)return}let z=E===null?null:E.breaks,A=(L,R)=>_n&&E!==null&&E.channel&&F.bare(E.pictures.filter(M=>M[0]>=L&&M[0]<=R),E.step),P=F.combine(S,z,A).filter(L=>L[0]>0&&L[1]<b),O=E!==null&&E.step>4?F.begun(P,S):P,U={breaks:P,begun:O,blacks:null,pictures:E&&E.pictures,step:E&&E.step,strong:!!E&&E.strong,channel:!!E&&E.channel,period:p[0],base:v,total:b};if(Dt.set(i,U),Dt.size>20&&Dt.delete(Dt.keys().next().value),a!==G)return;ne=O,ct="found "+P.length+" (captions "+(S===null?"none":S.length)+", logo "+(z===null?"none":z.length)+(N!==null?" from sheets":"")+")",await Ee(U,a)}catch(h){a===G&&(ct="error: "+String(h&&h.message).slice(0,40),setTimeout(()=>{a===G&&/^error/.test(ct)&&(Ht={url:r,name:i,mine:a})},Hn*2**Math.min(be++,12)))}}async function Ee(r,i){let a=r.breaks.concat($t&&r.pictures!==null?F.away(r.pictures,Kn):[]);if(a.length===0){r.blacks=[];return}let h=await Te(r.period,r.base,r.total,a,i);h!==null&&(r.blacks=h,i===G&&(ut=xt(r),Ft+=", breaks "+ut.length+" (placed "+ut.filter(p=>p.to!==void 0).length+")"))}function xt(r){return F.recordingSeparated(r.blacks,r.breaks,r.pictures,r.step,r.strong,$t,r.channel)}async function Te(r,i,a,h,p){let b=[];de(r).forEach((P,O)=>{for(let U of Jt(P.set,tt(P.rep,tt(P.set,i)),a,P.rep))b.push({time:U.time,duration:U.duration,url:U.url,height:O})});let v=new Map,S=F.SEP_WIDE_GAP_S,E=h.map(P=>[Math.max(0,P[0]-S),Math.min(a,P[1]+S)]),I=()=>F.blackEnds(Array.from(v.values()).filter(P=>typeof P!="string"),Be);for(;;){let P=[];b.forEach((U,L)=>{!v.has(L)&&(!at||U.height===Rt)&&E.some(R=>U.time+U.duration>R[0]&&U.time<R[1])&&P.push(L)});for(let U=0;U<it&&P.length>0;U++){let L=await It(P,at?jn:Bn,M=>p===G?Ye(b[M]):"stopped");if(p!==G)return null;let R=await Sn(P.map(M=>b[M]),L);if(p!==G)return null;if(R){at=!0,P=P.filter(M=>b[M].height===Rt),U=-1;continue}P.forEach((M,$)=>v.set(M,L[$])),P=P.filter((M,$)=>typeof L[$]=="string")}let O=vn(E,I(),0,a);if(O.every((U,L)=>U[0]===E[L][0]&&U[1]===E[L][1]))break;E=O}let N=Array.from(v.entries()).filter(([P])=>!at||b[P].height===Rt);if(N.length===0)return null;let z=N.filter(([,P])=>typeof P=="string").length,A=I();return Ft="segments "+N.length+(at?" whole "+Rt+"p":"")+", blacks "+A.length+(z>0?", failed "+z:""),z*qn>N.length?null:F.separatedBreaks(A)}function vn(r,i,a,h){let p=F.SEP_WIDE_GAP_S,b=v=>i.some(S=>S>v-p&&S<v+p);return r.map(v=>[v[0]>a&&b(v[0])?Math.max(a,v[0]-p):v[0],v[1]<h&&b(v[1])?Math.min(h,v[1]+p):v[1]])}function xn(r,i,a,h,p){let b=F.SEP_WIDE_GAP_S,v=r.slice();h?v.push([a-Nt,a+b]):i===null&&!p&&v.push([a-Nt,a+Nt]);for(let E of i||[])v.some(I=>E>=I[0]&&E<=I[1])||v.push([E-b,E+b]);v.sort((E,I)=>E[0]-I[0]);let S=[];for(let E of v){let I=S[S.length-1];I&&E[0]<=I[1]?I[1]=Math.max(I[1],E[1]):S.push([E[0],E[1]])}return S.filter(E=>E[1]>=a-2*Nt)}async function qe(r){try{let i=new DOMParser().parseFromString(await jt(_t),"application/xml").documentElement;if(!i||r!==G)return;let a=Date.parse(i.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(a)){ie="no start time";return}let h=V(i,"Period"),p=h.map(S=>Xt(S.getAttribute("start"))),b=null,v=h.map((S,E)=>{let I=isFinite(p[E])?a+p[E]:b!==null?b:a,N=Xt(S.getAttribute("duration")),z=isFinite(N)?I+N:E+1<p.length&&isFinite(p[E+1])?a+p[E+1]:null,A=V(S,"EventStream").filter(O=>(O.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),P=[];for(let O of A){let U=Number(O.getAttribute("timescale")||1),L=Number(O.getAttribute("presentationTimeOffset")||0);for(let R of V(O,"Event")){let M=F.opens(new XMLSerializer().serializeToString(R));if(M===null)continue;let $=Number(R.getAttribute("duration")||0)/U;P.push({at:I+(Number(R.getAttribute("presentationTime")||0)-L)/U,duration:$>0?$:null,opens:M})}}return b=z,{start:I,end:z,marks:P,signalled:A.length>0}});kt=F.markedBreaks(v),ie="periods "+h.length+", breaks "+kt.length,st&&(ye=Zn(i,a)),Tt&&(oe=ti(i,a),Se=ei(i,a,oe),je=Date.now()/1e3,Kt=Kt.filter(S=>{let E=Se.get(S.name);return E&&Xe(E,S.sizes),!E}))}catch(i){r===G&&(ie="error: "+String(i&&i.message).slice(0,40))}}function Zn(r,i){let a=[],h=Date.now()/1e3,p=tt(r,_t);for(let b of V(r,"Period")){let v=i+(Xt(b.getAttribute("start"))||0),S=V(b,"AdaptationSet").filter(P=>P.getAttribute("contentType")==="text"),E=S.filter(P=>V(P,"Role").some(O=>O.getAttribute("value")==="caption"))[0]||S[S.length-1],I=E&&V(E,"Representation")[0],N=I&&(V(E,"SegmentTemplate")[0]||V(I,"SegmentTemplate")[0]);if(!N||!V(N,"SegmentTimeline")[0])continue;let z=v-Number(N.getAttribute("presentationTimeOffset")||0)/Number(N.getAttribute("timescale")||1),A=tt(I,tt(E,tt(b,p)));for(let P of Jt(E,A,h-v,I)){let O=v+P.time;a.push({time:O,duration:P.duration,url:P.url,origin:z,key:Math.round(O*100)})}}return a}async function Pe(r,i,a){let h=ye.filter(v=>v.time<i&&v.time+v.duration>r).slice(0,Ai),p=h.filter(v=>!Ot.has(v.key)&&(wt.get(v.key)||0)<it);if(await It(p,4,async v=>{if(a===G)try{let S=await jt(v.url,Pi);if(a!==G)return;let E=S===null?null:F.cues(S,v.origin);if(E===null)throw new Error("not a caption segment");Ot.set(v.key,E),wt.delete(v.key)}catch{a===G&&wt.set(v.key,(wt.get(v.key)||0)+1)}}),a!==G)return[];let b=(r-lt)*100;for(let v of Array.from(Ot.keys()))v<b&&Ot.delete(v);for(let v of Array.from(wt.keys()))v<b&&wt.delete(v);return h.map(v=>({time:v.time,duration:v.duration,cues:Ot.has(v.key)?Ot.get(v.key):null}))}function ti(r,i){let a=[],h=Date.now()/1e3,p=tt(r,_t);for(let b of V(r,"Period")){let v=i+(Xt(b.getAttribute("start"))||0);de(b).forEach((S,E)=>{let I=V(S.set,"SegmentTemplate")[0]||V(S.rep,"SegmentTemplate")[0];if(!I||!V(I,"SegmentTimeline")[0])return;let N=tt(S.rep,tt(S.set,tt(b,p)));for(let z of Jt(S.set,N,h-v,S.rep)){let A=v+z.time;a.push({time:A,duration:z.duration,url:z.url,height:E,key:E+" "+A})}})}return a}function ei(r,i,a){let h=new Map(a.map(v=>[Ke(v.url),v])),p=Date.now()/1e3,b=tt(r,_t);for(let v of V(r,"Period")){let S=i+(Xt(v.getAttribute("start"))||0),E=new Set(Array.from(de(v).values()).map(I=>I.rep));for(let I of V(v,"AdaptationSet"))if(!(I.getAttribute("contentType")!=="video"&&!/^video\//.test(I.getAttribute("mimeType")||"")))for(let N of V(I,"Representation")){let z=Number(N.getAttribute("height")||I.getAttribute("height"));if(!F.PLAYED[z]||E.has(N))continue;let A=V(I,"SegmentTemplate")[0]||V(N,"SegmentTemplate")[0];if(!A||!V(A,"SegmentTimeline")[0])continue;let P=tt(N,tt(I,tt(v,b)));for(let O of Jt(I,P,p-S,N))h.set(Ke(O.url),{time:S+O.time,duration:O.duration,height:z})}}return h}function Ke(r){let i=mn(r);return i.slice(i.lastIndexOf("/")+1)}function de(r){let i=new Map;for(let a of V(r,"AdaptationSet"))if(!(a.getAttribute("contentType")!=="video"&&!/^video\//.test(a.getAttribute("mimeType")||"")))for(let h of V(a,"Representation")){let p=Number(h.getAttribute("bandwidth")),b=Number(h.getAttribute("height")||a.getAttribute("height"));if(!(p>0)||!F.BLACKS[b])continue;let v=i.get(b);(!v||p<Number(v.rep.getAttribute("bandwidth")))&&i.set(b,{set:a,rep:h})}return i}async function Ae(r,i){let a=new AbortController,h=setTimeout(()=>a.abort(),Le);try{let p={credentials:"omit",signal:a.signal};i!==null&&(p.headers={Range:"bytes=0-"+(i-1)});let b=await fetch(r,p);if(!b.ok)return"http "+b.status;let v=new Uint8Array(await b.arrayBuffer());return i!==null&&v.length>i?v.subarray(0,i):v}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(h)}}async function Ye(r){let i=await Ae(r.url,at?null:Fn);if(typeof i=="string")return i;let a=F.moofEnd(i);if(a===null)return"no header";if(a>i.length&&(i=await Ae(r.url,a)),typeof i=="string")return i;let h=F.frameSizes(i);return h===null||h.length===0?"no frames":F.segmentBlacks(r,h)}async function Sn(r,i){if(at||r.length===0||!i.every(b=>b==="TypeError"))return!1;let a=r.filter(b=>b.height===Rt).pop(),h=a?await Ae(a.url,null):"none",p=typeof h=="string"?h:await Ae(a.url,Fn);return typeof h!="string"&&p==="TypeError"}function ni(r){if(r===void 0)return!1;let i=r.times-it;return i<0||i<Wn&&Date.now()/1e3-r.at>=Vn*2**i}function wn(r,i){try{if(!Tt||!i)return;let a=F.frameSizes(i instanceof Uint8Array?i:new Uint8Array(i));if(a===null||a.length===0)return;let h=Ke(r),p=Se.get(h);p?Xe(p,a):(Kt.push({name:h,sizes:a}),Kt.length>Gn&&Kt.shift())}catch{}}function Xe(r,i){for(let p of F.separatorEnds(i,r.time,r.duration/i.length,F.PLAYED[r.height]))le.push(p);let a=[];for(let p of ce.concat([[r.time,r.time+r.duration]]).sort((b,v)=>b[0]-v[0])){let b=a[a.length-1];b&&p[0]<=b[1]+.1?b[1]=Math.max(b[1],p[1]):a.push([p[0],p[1]])}Ge=r.time,Yt++;let h=Ge-2*Nt;le=le.filter(p=>p>=h),ce=a.filter(p=>p[1]>=h).map(p=>[Math.max(p[0],h),p[1]])}async function ii(r,i,a,h,p){let b=r-Nt,S=oe.reduce((R,M)=>Math.max(R,M.time+M.duration),-1/0)+(Date.now()/1e3-je)-Oe,E=Math.min(i-me,S,r+Nt),I=a,N=Ct===null||r<Ct-Wt||r>Ct+(I-Ve)+Wt,z=ce.some(R=>R[0]<=r&&R[1]>=r+Ci),A=h.some(R=>R[0]<=r-zn&&R[1]>=r-zn),P=N&&(Ct===null||!(z&&A));Ct=r,Ve=I,P&&(He=I),vt=xn(vt,z?le:null,r,P,I-He<Vt);let O=()=>F.blackEnds(Array.from(dt.values()),Be),U=new Set;for(;;){let R=oe.filter($=>(!at||$.height===Rt)&&$.time+$.duration>b&&$.time<E&&!U.has($.key)&&vt.some(B=>$.time+$.duration>B[0]&&$.time<B[1])&&(!dt.has($.key)||ni(Bt.get($.key))));if(R.forEach($=>U.add($.key)),R.length>0){let $=await It(R,at?jn:Bn,Ye);if(p!==G)return;let B=await Sn(R,$);if(p!==G)return;if(B){at=!0,Pt+=R.length,At="TypeError",Ft="segments "+dt.size+", whole "+Rt+"p next, failed "+Pt+" ("+At+")";return}R.forEach((H,Q)=>{let zt=typeof $[Q]=="string";zt?(Bt.set(H.key,{times:(Bt.has(H.key)?Bt.get(H.key).times:0)+1,at:Date.now()/1e3}),Pt++,At=$[Q]):Bt.delete(H.key),dt.set(H.key,zt?F.segmentBlacks(H,null):$[Q])})}let M=vn(vt,O(),b,E);if(M.every(($,B)=>$[0]===vt[B][0]&&$[1]===vt[B][1]))break;vt=M}for(let R of Array.from(dt.keys()))dt.get(R).time>=r-2*Nt||(dt.delete(R),Bt.delete(R));let L=O();ae=F.separatedBreaks(L),ze=L,Ft="segments "+dt.size+(at?" whole "+Rt+"p":"")+", blacks "+L.length+", breaks "+ae.length+(Pt>0?", failed "+Pt+" ("+At+")":"")+(Yt>0?", played "+Yt:"")}async function Je(r,i,a){let h=[];for(let S=r;S<=i;S+=4)(!ot.has(S)||pt.has(S)&&pt.get(S)<it)&&h.push(S);if(h.length===0)return;let p=X,b=Z,v=await It(h,4,async S=>{if(a!==G)return null;let E=await we(b+"/"+S,rt,St);if(E===null)return null;let I=ke(E,rt,0);return[F.score(p,I),p.lower?F.score(p.lower,I):null]});a!==G||p!==X||h.forEach((S,E)=>{v[E]===null?pt.set(S,(pt.get(S)||0)+1):pt.delete(S),ot.set(S,v[E]===null?p.usual:v[E][0]),p.lower&&mt.set(S,v[E]===null?p.lower.usual:v[E][1])})}async function Ce(r,i){let a=Z;return(await It(r,4,async h=>{if(i!==G)return null;let p=await we(a+"/"+h,rt,St);return p===null?null:ke(p,rt,0)})).filter(h=>h!==null)}function Qe(r){if(r.length===0)return null;let i=F.track(r.length,rt,St);return r.forEach((a,h)=>i.add(h,a)),i.logo()}async function si(r,i,a){let h=[];for(let S=r-1200;S<=Math.min(i,r+1200);S+=28)h.push(S);let p=await Ce(h,a);if(a!==G)return;if(p.length===0){kn(r);return}let b=Qe(p);b!==null&&b.channel&&Ue.set(Z,F.alone(b));let v=null;if(b===null){let S=Ue.get(Z);if(S&&F.seenIn(S,p,.4))v=S;else if(Fe!==Z){let E=await o(r,a);if(a!==G)return;E!==null&&(Ue.set(Z,E),F.seenIn(E,p,.4)&&(v=E))}}ve=r,X=v||b,ot=new Map,mt=new Map,pt=new Map,gt=X===null?"none in "+p.length+" pictures":"strength "+Math.round(X.strength)+(X.lower?", lower one "+Math.round(X.lower.strength):"")+(v!==null?", kept":""),X===null?kn(r):re=0}function kn(r){ve=r-900+Math.min(900,120*2**re),120*2**re<900&&re++}async function o(r,i){let a=null;for(let h=0;h<3;h++){let p=r-1200-h*2*1200,b=[];for(let E=p-2*1200;E<p;E+=28)b.push(E);let v=await Ce(b,i);if(i!==G)return null;if(v.length===0){if(h===0)return null;break}let S=Qe(v);if(S!==null&&S.channel){a=F.alone(S);break}}return Fe=Z,a}function _(r){let i=r;for(;ot.has(i-4);)i-=4;let a=[],h=[];for(let b=i;ot.has(b);b+=4)a.push(ot.get(b)),X.lower&&h.push(mt.has(b)?mt.get(b):X.lower.usual);let p=a.map(()=>!0);return{first:i,gone:F.gone(a,X.usual,p),lowerGone:X.lower?F.gone(h,X.lower.usual,p):null}}async function f(r,i,a,h=!0){let p=Math.floor(r/4)*4,b=Math.floor((i-12)/4)*4;if(p>b)return;let v=Math.abs(p-ve),S=se.some(I=>I[0]<=p&&p<=I[1])&&v<=900+F.LOGO_MAX_S;if(v>900&&!S&&await si(p,b,a),X===null||a!==G)return;await Je(p-64,Math.min(b,p+88),a);for(let I=0;I<4;I++){if(a!==G||!ot.has(p))return;let N=_(p),z=N.gone.length,A=N.first+z*4,P=F.runs(F.solid(N.gone),F.BRIDGE).concat(N.lowerGone?F.runs(F.solid(N.lowerGone),F.BRIDGE):[]),O=P.some(R=>R[1]+F.AROUND>=z&&(z-R[0])*4<=et),U=(p-N.first)/4,L=P.some(R=>R[0]<F.AROUND&&R[1]>=U&&(R[1]+1)*4<=et);if(O&&A<=b)await Je(A,Math.min(b,A+120),a);else if(h&&L&&N.first>p-et)await Je(N.first-120,N.first-4,a);else break}if(a!==G||X===null||!ot.has(p))return;let E=_(p);if(se=st?[]:F.logoBreaks(E.gone,E.first,4,E.lowerGone),$t||st){let I=E.gone.map((N,z)=>{let A=E.first+z*4;if(pt.has(A))return[A,null,null,!1];let P=X.lower&&mt.has(A)?mt.get(A)/X.lower.usual:null;return[A,ot.get(A)/X.usual,P,N]});if(st){let N=X.channel&&I.length>0?await Pe(I[0][0],I[I.length-1][0],a):[];if(a!==G)return;Lt=N}Et={channel:X.channel,each:I}}for(let I of Array.from(ot.keys()))I<p-lt&&ot.delete(I);for(let I of Array.from(mt.keys()))I<p-lt&&mt.delete(I);for(let I of Array.from(pt.keys()))I<p-lt&&pt.delete(I)}function c(r){let i=kt.filter(a=>a[0]<=r+dn).pop();return i&&r<i[1]+hn?i[1]:null}function l(){let r=g.liveRange(),i=g.currentTime();if(!r||typeof i!="number"||!isFinite(i)||!isFinite(r.end))return null;let a=g.absoluteTime(i),h=g.absoluteTime(r.end),p=Date.now()/1e3;return typeof a!="number"||typeof h!="number"||!(a>p-86400&&a<p+600)||!(h>=a)?null:{at:a,end:h,wall:p}}async function u(r){if(yt!==r){yt=r;try{let i=l(),a=We;if(We=ce,i===null)return;let h=i.end-i.at>60;if((h||Tt)&&Date.now()-qt>=ln&&_t&&(qt=Date.now(),await qe(r)),!h)return;if(Tt&&r===G&&await ii(i.at,i.end,i.wall,a,r),Z!==null&&r===G){let p=st?c(i.at):i.at;p!==null&&await f(p,i.end,r,!st)}}catch(i){gt="error: "+String(i&&i.message).slice(0,40)}finally{yt===r&&(yt=0)}}}function y(){let r=null;try{let i=g.state();if(te!==null&&(i==="playing"||i==="paused")){let a=g.currentTime();if(Ht!==null&&i==="playing"){let p=Ht;Ht=null,p.mine===G&&Qn(p.url,p.name,p.mine)}let h=p=>[p[0],p[1]-32];if(ee){if(!g.joining()){let p=l();if(p!==null){let b=P=>p.at>=P[0]&&p.at<P[1]-1&&P[1]<=p.end-2,v=$t&&Et!==null?F.liveSeparated(ae,ze,Et.each,4,Et.channel):ae;De=v.filter(P=>P.placed).map(P=>[Math.round(P[0]),Math.round(P[1])]);let S=v.filter(P=>P.placed),E=se.map(P=>[F.offeredFrom(P,v),F.reachSeparated(h(P),S)[1]]),I=v.filter(b)[0],N=E.filter(P=>P[1]<=p.end-2),z=P=>{let O=st&&Et!==null?F.tail(P[1],Et.each,Et.channel,Lt):null;return O===null?P:F.reachSeparated([P[0],O],kt)},A=kt.map(z).filter(b)[0]||I&&[I[0],I.placed?I[1]:F.askedEnd(I,N)]||E.filter(b)[0];if(A){let P=g.mediaTime(A[1]);typeof P=="number"&&isFinite(P)&&P>a&&(r=P)}}Date.now()-gn>=cn&&(gn=Date.now(),u(G))}}else{let p=N=>a>=N[0]&&a<N[1]-1,b=ut.map(N=>N.to===void 0?N:Object.assign([N.offered,N.to],{first:N.first,placed:!0})),v=N=>[N[0],b.filter(z=>z.placed&&z[0]<N[1]&&z[1]>N[0]).reduce((z,A)=>Math.min(z,A[1]),N[1])],S=b.filter(p)[0],E=ne.map(N=>v([F.offeredFrom(N,b),F.reachSeparated(h(N),b.filter(z=>z.placed))[1]])),I=S?[S[0],S.placed?S[1]:F.askedEnd(S,E)]:E.filter(p)[0];I&&(r=I[1])}}}catch{r=null}bt=r,xe=g.show(bt!==null)}function w(){if(bt===null||!xe)return!1;let r=bt;return bt=null,xe=g.show(!1),g.seek(r),!0}function k(){let r={live:ee,offered:bt!==null,skip_to:bt};if(ee){r.marked=ie,r.logo=Z===null?"no pictures":gt,r.found=se.length,Tt&&(r.separators=Ft),$t&&(r.placed=De),st&&(r.captions="segments "+ye.length+", read "+Lt.filter(i=>i.cues!==null).length+" of "+Lt.length);try{let i=l();r.clock=i===null?"none":Math.round(Date.now()/1e3-i.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=ct,r.breaks=ne.map(i=>[Math.round(i[0]),Math.round(i[1])]),r.separators=Ft,r.separated=ut.map(i=>[Math.round(i[0]),Math.round(i[1])]),r.placed=ut.filter(i=>i.to!==void 0).map(i=>[Math.round(i.from),Math.round(i.to)]);return r}return{load:Yn,tick:y,skip:w,report:k,played:wn}}var ps=new Set([16,33]),fs=new Set([23,24,35,112]),$n=15;function vi(g){return Math.max(0,g.getCurrentLiveLatency()-g.getTargetLiveDelay())||0}var Nn=class{constructor({mediaId:t,shown:e,list:n,reload:s,waiting:d,giveUp:m}){Object.assign(this,{mediaId:t,shown:e,list:n,_reload:s,_waiting:d,_giveUp:m}),this.start=void 0,this.paused=!1,this._tries=0,this._held=0,this._onPlay=()=>this.paused=!1,this._onPause=()=>{this._begun&&this._video.readyState>0&&(this.paused=!0)},this._onSeeking=()=>{!this._ready||!this._video.readyState||(this._notePlace(),this._still=0)}}watch(t,e){this.drop(),Object.assign(this,{_player:t,_video:e}),this._failure=null,this._gaveUp=!1,this._ready=!1,this._begun=!1,this._bringing=!1,this._last=null,this._still=0,e.addEventListener("play",this._onPlay),e.addEventListener("pause",this._onPause),e.addEventListener("seeking",this._onSeeking),this.resume()}drop(){this.hold(),this._video?.removeEventListener("play",this._onPlay),this._video?.removeEventListener("pause",this._onPause),this._video?.removeEventListener("seeking",this._onSeeking)}hold(){clearInterval(this._interval),clearTimeout(this._timer),this._interval=this._timer=null}resume(){this.hold(),!(!this._video||this._gaveUp)&&(this._interval=setInterval(()=>this._look(),1e3))}failed(t){let{code:e,message:n}=t||{};ps.has(e)||(this._failure=n||"Erreur de lecture",this._outlived=0,fs.has(e)&&this._stop())}_look(){let{currentTime:t,paused:e,readyState:n,seeking:s,ended:d}=this._video;if(d)return;this._ready||=n>1;let m=n>1&&t!==this._last;(m||n>1&&e)&&this._notePlace(),m&&!e&&!s&&t>this._last&&this._last!==null&&(this._begun=!0,this._held++,this._failure&&++this._outlived>90&&(this._failure=null),this._bringing&&!this._asking&&this._goesOn()),this._still=m?0:this._still+1,this._last=t;let x=e?this._bringing||n<(this._begun?1:2):this._still>=3;this._failure&&x&&!this._timer&&!this._asking&&this._bringBack()}_notePlace(){let t=this._player;if(!t.isDynamic())this.start=t.time();else if(vi(t)<=$n)this.start=NaN;else{let e=t.timeAsUTC();Number.isFinite(e)&&(this.start=`posix:${e}`)}}_goesOn(){clearTimeout(this._timer),this._timer=null,this._bringing=!1,this._waiting(!1)}_bringBack(){if(this._held>60&&(this._tries=0),this._held=0,this._tries>=5){this._stop();return}let t=this._tries?2e3<<this._tries-1:0;this._tries++,this._bringing=!0,console.warn(`[Molotov Panel] Playback failed, try ${this._tries} in ${t} ms:`,this._failure),this._waiting(!0),this._timer=setTimeout(async()=>{this._timer=null,this._asking=!0;try{await this._reload()&&(this._failure=null)}catch(e){this._failure=e.message||this._failure}this._asking=!1},t)}get failing(){return!!this._failure}_stop(){this.hold(),this._gaveUp=!0,this._giveUp(this._failure)}};var Hi="molotov_tracks",qi={description:"audiodescription",caption:"malentendants"},On={};function Ki(g){return(g.roles||[]).find(t=>t in qi)}function xi(g,t){On={...Yi(),[g]:t?{lang:t.lang,role:Ki(t)??t.roles?.[0]}:{off:!0}};try{localStorage.setItem(Hi,JSON.stringify(On))}catch{}}function Ln(g){return Yi()[g]}function Yi(){try{return JSON.parse(localStorage.getItem(Hi))||On}catch{return On}}function Si(g){let t=Ki(g);return t?` (${qi[t]})`:""}var _s=1e4;function Xi(g,t){let[e,n]=g.Period_asArray||[];if(g.type==="dynamic"||!e||n||e.SegmentTemplate)return;let s=e.AdaptationSet_asArray||[];if(!s.every(m=>m.SegmentTemplate&&!m.SegmentTemplate.SegmentTimeline))return;let d=Math.max(g.mediaPresentationDuration||0,e.duration||0);for(let m of s.filter(({contentType:x})=>x==="text")){let x=m.SegmentTemplate;if(!m.Representation_asArray?.every(J=>J.SegmentTemplate===x))continue;let{presentationTimeOffset:T=0,timescale:D=1,duration:q}=x,{startNumber:j=1,endNumber:Y}=x,W=Y-j+1;if(!(q>0)||!Number.isInteger(W)||W<1||W>_s||W*q>=d*D)continue;let K={t:T,d:q,r:W-1};x.SegmentTimeline={S:K,S_asArray:[K]},t.updateSettings({streaming:{gaps:{enableSeekFix:!1}}})}}var Ne=class{constructor(){this.next=null,this._forget()}_forget(){this.left=null,this.refused=!1,this._isTaken=!1,this._from=null,this._at=null}tick(t,e,n,s){if(!t)return this.left=null,!1;let d=e>=t.at;if((!d||t.media_id!==this.next?.media_id)&&this._forget(),this.next=t,!d)return!1;(this._from===null||Math.abs(e-this._at)>5)&&(this._from=e),this._at=e;let m=Math.min(this._from+t.wait,(n||1/0)-2.5),x=!this.refused&&!this._isTaken;return this.left=x?Math.max(s?1:0,Math.ceil(m-e)):null,this._isTaken||=this.left===0,this.left===0}refuse(){this.refused=!0,this.left=null}};var ts="0.1.22";function gs(){let g=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(g),e=/wv|WebView/i.test(g)||window.navigator.standalone===!0;return t||e}var ms={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Ji(g){if(!g)return"Inconnu";let t=g.toLowerCase();return ms[t]||g.toUpperCase()}function ki(g){let t=g.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,s=e.length%4;s&&(n+="=".repeat(4-s));let d=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(d)}catch{return null}}var Ei=({isToCome:g,isResume:t})=>!g&&!t;function Qi(g,t){return g?.some(Ei)&&!t.some(Ei)?g:t}function Dn(g){return ki(g)?.url}function ys(g,t){let e=g.map(({title:T})=>{let[,D,q]=/^(?:S(\d+) ?)?(?:E(\d+))?/.exec(T),j=T.replace(/^S\d+ E\d+ (S\d+ E\d+ - )?/,"");return{season:D,number:Number(q),name:j}}),n=0;for(let T=1;T<e.length;T++)e[T].season===e[T-1].season&&(n+=Math.sign(e[T].number-e[T-1].number)||0);let s=e[t],d=T=>T&&T.season===s.season&&T.number===s.number&&T.name===s.name,m=n>0?1:-1,x=t+m;for(;d(e[x]);)x+=m;return m<0||x<e.length&&e[x].season===s.season?x:e.findIndex(T=>Number(T.season)===Number(s.season)+1)}var $e={live:!1,start:0,end:0,at:0,past:!1},bs=10,vs=1e4,xs=5*6e4;function wi(g){let[t,e,,n]=g.split(":");return t==="program"&&n*1e3<=Date.now()?`live:${e}`:g}function Zi(g,t,e){let n=x=>t.find(([T,D])=>T<=x&&x<D),[s,d,m]=n(g)||n(g+60)||[0,0];return{live:!0,start:s,end:d,title:m,at:g,past:e}}var Ti=class extends ge{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_continue:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_nextRecovery:{type:Object},_playerLoading:{type:Boolean},_localBar:{type:Object},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_openMenu:{type:String},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_record:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_castPaused:{type:Boolean},_castVolume:{type:Number},_castMuted:{type:Boolean},_castTime:{type:Number},_castDuration:{type:Number},_castIsLive:{type:Boolean},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_selectedEntityId:{type:String}}}static get styles(){return Gi`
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
      .up-next {
        position: absolute;
        right: 16px;
        bottom: 104px;
        z-index: 1;
        max-width: min(360px, calc(100% - 32px));
        box-sizing: border-box;
        padding: 12px 16px;
        border-radius: 8px;
        background: rgba(0, 0, 0, 0.85);
        color: white;
      }

      .up-next-label {
        font-size: 12px;
        opacity: 0.8;
      }

      .up-next-title {
        margin: 4px 0;
        font-weight: 500;
      }

      .up-next-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }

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
        z-index: 2;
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

      button.live-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        color: #f44336;
        font-size: 11px;
        white-space: nowrap;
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

      .record-choices {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 8px 12px;
        font-size: 13px;
        color: var(--secondary-text-color);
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
        min-width: 0;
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

      /* Over the foot of the picture, which stays in line with the others */
      .continue-card img + .progress-line {
        margin: -15px 6px 6px;
        z-index: 1;
        background: rgba(255, 255, 255, 0.5);
      }

      .continue-card span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .progress-line {
        height: 3px;
        margin-top: 4px;
        border-radius: 2px;
        background: var(--divider-color);
        overflow: hidden;
      }

      .progress-line div {
        height: 100%;
        background: var(--primary-color);
      }

      /* These rows take the bar's own colour under the pointer */
      .replay-item:hover .progress-line div,
      .episode-item:hover .progress-line div {
        background: var(--accent-color);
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

      .episode-item.to-come,
      .episode-item.to-come:hover {
        background: var(--card-background-color);
        color: var(--primary-text-color);
        cursor: default;
      }

      .episodes-heading {
        margin-top: 6px;
        font-size: 13px;
        font-weight: 500;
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
        min-height: min(320px, 80vh); /* room for the next episode's card */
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._boundRenewChannels=this._renewChannels.bind(this),this._channels=[],this._channelsAt=0,this._continue=[],this._loading=!0,this._error=null,this._playing=!1,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._pageWatch=null,this._recovery=null,this._nextRecovery=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._localBar=$e,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._localPrograms=[],this._localTitle=null,this._localNext=null,this._upNext=new Ne,this._openMenu=null,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._record=null,this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=gs(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castPaused=!1,this._castVolume=.5,this._castMuted=!1,this._castTime=0,this._castAsked=null,this._castDuration=0,this._castIsLive=!1,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._asked=null,this._castLists=new Map,this._castRefused=new Map,this._castEnded=null,this._stopped=[],this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${ts}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick),document.addEventListener("visibilitychange",this._boundRenewChannels),this._renewInterval=setInterval(this._boundRenewChannels,3e4),this._castPlaying&&this._startCastProgressUpdate()}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}))}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),document.removeEventListener("visibilitychange",this._boundRenewChannels),clearInterval(this._renewInterval),this._endPageWatch()}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._openMenu=null)}updated(t){if(t.has("hass")&&this.hass){this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels());let e=this.hass.connected&&t.get("hass")?.connected===!1;e&&this._pageWatch&&this._watchPage(),e&&(this._channelsAt=0),this._syncWithEntity()}this._renewChannels()}async _fetchChannels(t){return((await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"}))?.children||[]).map(n=>this._parseChannel(n))}_setChannels(t){let e=new Map(this._channels.map(d=>[d.id,d.mediaContentId]));this._channels=t;let n=t.filter(({id:d,mediaContentId:m})=>e.has(d)&&e.get(d)!==m),s={...this._channelPrograms};for(let{id:d}of n)delete s[d];this._channelPrograms=s,n.filter(({id:d})=>this._expandedChannels[d]).forEach(d=>this._fetchChannelPrograms(d))}async _renewChannels(){if(Date.now()-this._channelsAt<xs)return;let t=this._getEntityId(),e=this.isConnected&&document.visibilityState==="visible"&&this._activeTab==="live"&&!this._showingSearch&&!this._isPlayerShown();if(!(!t||!e)){this._channelsAt=Date.now(),this._loadContinue();try{let n=await this._fetchChannels(t);if(n.length===0||t!==this._getEntityId())return;this._setChannels(n),this._loading=!1,this._error&&(this._error=null,await this._fetchCastTargets(t,n[0].mediaContentId))}catch(n){console.warn("[Molotov Panel] Failed to renew the channels:",n)}}}async _loadChannels(){this._channelsAt=Date.now(),this._loadContinue(),this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this._fetchChannels(t);if(t!==this._getEntityId())return;this._setChannels(e),console.log(`[Molotov Panel] Loaded ${e.length} channels`),e.length>0&&await this._fetchCastTargets(t,e[0].mediaContentId),this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _loadContinue(){let t=this._getEntityId();if(t)try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"continue_watching",media_content_type:"directory"});if(t!==this._getEntityId())return;this._continue=(e?.children||[]).map(n=>this._parseItem(n)).filter(n=>!n.isDead)}catch(e){console.warn("[Molotov Panel] Failed to load what to continue:",e)}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let s=n.children.filter(d=>d.media_content_id.startsWith("cast:")).map(d=>({mediaContentId:d.media_content_id,title:d.title}));this._castTargets=s,this._isMobile&&s.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=s[0].mediaContentId),console.log(`[Molotov Panel] Found ${s.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="live"&&this._loadContinue(),t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(s=>{let d=ki(s.media_content_id);return{mediaContentId:s.media_content_id,title:s.title,thumbnail:s.thumbnail,description:d?.desc||null,progress:d?.progress,isFolder:!!d?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let d of e.children){if(!d.media_content_id.startsWith("tonight_program:"))continue;let m=d.media_content_id.split(":");if(m.length<6)continue;let x=m[1],T=decodeURIComponent(m[2]),D=decodeURIComponent(m[3]),q=parseInt(m[4])*1e3,j=parseInt(m[5])*1e3,Y=m.length>6?decodeURIComponent(m.slice(6).join(":")):"",W=d.title;W.startsWith("\u{1F534} ")&&(W=W.substring(3));let K=W.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);K&&(W=K[1]);let J={mediaContentId:d.media_content_id,title:W,thumbnail:d.thumbnail,start:q,end:j,description:Y};n.has(x)||n.set(x,{id:x,name:T,thumbnail:D,programs:[]}),n.get(x).programs.push(J)}let s=Array.from(n.values());for(let d of s)d.programs.sort((m,x)=>m.start-x.start);this._tonightChannels=s,console.log(`[Molotov Panel] Loaded tonight EPG for ${s.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}let s=this._fetchRecordingEpisodes(e);if(!this._recordingEpisodes[n]?.length&&(await s,!this.isConnected&&this._isLocalPlayback()))return;let d=this._recordingEpisodes[n]||[];if(d.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(d.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(d[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}_playRecordingDirectly(t){let e=t.mediaContentId.replace(/^recording:/,"");return this._choose(`replay:${e}`,{name:"",currentProgram:{title:t.title}})}async _fetchRecordingEpisodes(t){let e=t.mediaContentId,n=!this._recordingEpisodes[e]?.length;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[e]:n};let s=await this._readEpisodes(t,"recording"),d=Qi(this._recordingEpisodes[e],s);this._recordingEpisodes={...this._recordingEpisodes,[e]:d},this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[e]:!1}}async _readEpisodes(t,e){let n=this._getEntityId();if(!n)return[];try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:n,media_content_id:t.mediaContentId,media_content_type:e});return this._parseEpisodeChildren(s?.children||[])}catch(s){return console.error("[Molotov Panel] Failed to fetch episodes:",s),[]}}_playRecordingEpisode(t,e){return this._chooseEpisode(t,e,this._recordingEpisodes)}_buildPlayMediaId(t,e){if(e==="local")return`play_local:${this._sessionId}:${t}`;let n=e.split(":");return n.length>=2?`${n[0]}:${n[1]}:${t}`:t}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>/^(episode|recording|airing):/.test(e.media_content_id)).map(e=>this._parseItem(e))}_parseItem(t){let e=ki(t.media_content_id),n=t.media_content_id.startsWith("airing:"),s=!!e?.resume;return{mediaContentId:t.media_content_id,title:n?e?.title:t.title,thumbnail:t.thumbnail,isToCome:n,isResume:s,isSeries:t.media_content_id.startsWith("program_episodes:"),isDead:!t.can_play&&!t.can_expand,description:(s?e.title:e?.desc)||null,progress:e?.progress}}async _choose(t,e,n=null,s=this._selectedTarget){let d=this._getEntityId();if(!d){console.error("[Molotov Panel] No entity found");return}this._tellPlace();let m=s==="local",x=m?this._makeRecovery(d,t,{shown:e,list:n}):{};m?(this._recovery?.hold(),this._asked=this._nextRecovery=x,this._localPlaybackInitiated=!0,this._showLocalPlayer(),this._watchPage()):(this._lastCast=x,this._castLists.set(t,n),this._castLoading=!0);try{await this.hass.callService("media_player","play_media",{entity_id:d,media_content_id:this._buildPlayMediaId(t,s),media_content_type:"video"});let T=[this._recovery,...this._stopped].some(D=>this._isFor(D,t));this._nextRecovery===x&&T&&this._startAgain()}catch(T){console.error("[Molotov Panel] Play failed:",T),this._nextRecovery===x&&(this._nextRecovery=null,this._recovery?.resume(),this.shadowRoot.querySelector("video")?.ended&&(this._playerError=T.message||"Erreur de lecture"),this._playing||this._endPageWatch()),this._lastCast===x&&!this._castPlaying&&this._resetCast()}finally{this._lastCast===x&&(this._castLoading=!1)}}_makeRecovery(t,e,{shown:n,list:s}={}){return new Nn({mediaId:e,shown:n,list:s,reload:()=>this._playAgain(t,e),waiting:d=>{this._playerLoading=d,d&&(this._showPlayOverlay=!1)},giveUp:d=>{this._playerError=d,this._playerLoading=!1,this._showPlayOverlay=!1}})}async _playAgain(t,e){let n=this._streamData;return await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`play_local:${this._sessionId}:${wi(e)}`,media_content_type:"video"},void 0,!1),this._nextRecovery?!1:(this._streamData===n&&this._startAgain(),!0)}_isFor(t,e){return!!t&&[t.mediaId,wi(t.mediaId)].includes(e)}_startAgain(){this._stopped=[],this._currentStreamUrl=null,this._syncWithEntity()}_watchPage(){this._endPageWatch();let{connection:t}=this.hass;this._pageWatch=t.subscribeMessage(()=>{},{type:"molotov_tv/page",session_id:this._sessionId},{resubscribe:!1}).then(e=>{let{socket:n}=t;return()=>t.socket===n&&e()}),this._pageWatch.catch(e=>{console.warn("[Molotov Panel] This page is not watched:",e)})}_endPageWatch(){this._pageWatch?.then(t=>t()).catch(()=>{}),this._pageWatch=null}_parseChannel(t){let e=t.media_content_id,[n,s]=e.split("|"),d=null;if(s)try{let W=s,K=s.length%4;K&&(W+="=".repeat(4-K)),d=decodeURIComponent(escape(atob(W.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let m=n.split(":"),x,T,D;m[0]==="program"?(x=m[1],T=m[2]?parseInt(m[2])*1e3:null,D=m[3]?parseInt(m[3])*1e3:null):m[0]==="live"&&(x=m[1]);let q=t.title.split(" - "),j=q[0],Y=q.slice(1).join(" - ")||"Direct";return{id:x,name:j,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:Y,description:d,start:T,end:D},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._localPlaybackInitiated&&e&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState(),this._castLists.clear(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._continue=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._record=null,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(s&&s.children){let d=s.children.filter(m=>/^(episode|replay|program_episodes|root)(:|$)/.test(m.media_content_id)).map(m=>({...this._parseItem(m),channelName:t.name}));this._channelPrograms={...this._channelPrograms,[n]:d}}}catch(s){console.error("[Molotov Panel] Failed to fetch channel replays:",s),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}async _toggleRecord(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||this._record?.id===e){this._record=null;return}let s={id:e,choices:null};this._record=s;let d=[],m="Aucun enregistrement n'est propos\xE9 pour ce programme";try{d=((await this.hass.callWS({type:"media_player/browse_media",entity_id:n,media_content_id:e,media_content_type:"program"}))?.children||[]).filter(T=>/^record(_action)?:/.test(T.media_content_id))}catch(x){console.error("[Molotov Panel] Failed to fetch what can be recorded:",x),m="Les choix d'enregistrement n'ont pas pu \xEAtre charg\xE9s"}this._record===s&&(this._record={...s,choices:d,nothing:m})}async _recordChoice(t,e){t.stopPropagation();let n=this._getEntityId();if(n){this._record=null;try{await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:e.media_content_id,media_content_type:e.media_content_type})}catch(s){console.error("[Molotov Panel] Recording failed:",s);return}n===this._getEntityId()&&(this._recordings=[],this._activeTab==="recordings"&&this._loadRecordings()),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`C'est demand\xE9 : ${e.title}`},bubbles:!0,composed:!0}))}}_renderRecordButton(t){return C`
      <button
        class="replay-btn ${this._record?.id===t?"expanded":""}"
        title="Enregistrer"
        aria-label="Enregistrer"
        @click=${e=>this._toggleRecord(e,t)}
        @keydown=${e=>e.stopPropagation()}
      >
        <ha-icon icon="mdi:record-rec"></ha-icon>
      </button>
    `}_renderRecordChoices(t){if(this._record?.id!==t)return"";let{choices:e,nothing:n}=this._record;return e===null?C`<div class="record-choices">Chargement...</div>`:C`
      <div class="record-choices">
        ${e.length>0?e.map(s=>C`
                <button class="replay-btn" @click=${d=>this._recordChoice(d,s)}>${s.title}</button>
              `):n}
      </div>
    `}_playReplay(t){return this._choose(t.mediaContentId,{name:t.channelName,currentProgram:{title:t.title}})}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let s=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${t}`,media_content_type:"search"});if(n!==this._searchToken)return;this._searchResults=(s?.children||[]).filter(d=>/^(search_result|program_episodes|live|root)(:|$)/.test(d.media_content_id)).map(d=>this._parseItem(d)),console.log(`[Molotov Panel] Found ${this._searchResults.length} results for "${t}"`)}catch(s){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",s),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}_playResult(t){if(!t.mediaContentId.startsWith("live:"))return this._playEpisode(t,t.title);let e=t.mediaContentId.split(":")[1],n=this._channels.find(s=>s.id===e);return this._playChannel({name:n?.name??t.title,mediaContentId:t.mediaContentId})}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},await this._fetchResultEpisodes(e)}async _fetchResultEpisodes(t){let e=t.mediaContentId,n=!this._resultEpisodes[e]?.length;this._loadingEpisodes={...this._loadingEpisodes,[e]:n};let s=await this._readEpisodes(t,"search_result"),d=Qi(this._resultEpisodes[e],s);this._resultEpisodes={...this._resultEpisodes,[e]:d},this._loadingEpisodes={...this._loadingEpisodes,[e]:!1}}_chooseEpisode(t,e,n){let s=T=>T.mediaContentId===t.mediaContentId,m=(Object.values(n).find(T=>T.some(s))??[t]).filter(Ei),x=m.findIndex(s);if(t.isResume){let T=Dn(t.mediaContentId);x=m.findIndex(D=>Dn(D.mediaContentId)===T),x<0&&([m,x]=[[{...t,title:t.description}],0])}return this._playFrom({episodes:m,index:x,parentTitle:e},this._selectedTarget)}_playFrom(t,e){let{title:n,mediaContentId:s}=t.episodes[t.index],d={name:"",currentProgram:{title:n||t.parentTitle}};return this._choose(s,d,t,e)}_playNext(t,e,n){let s=t?.episodes??[],d=-1;if(e){let m=Dn(e.media_id);d=s.findIndex(({mediaContentId:x})=>Dn(x)===m)}else t&&(d=ys(s,t.index));if(s[d])this._playFrom({...t,index:d},n);else if(e)this._choose(e.media_id,{name:"",currentProgram:{title:e.title}},null,n);else return!1;return!0}_playEpisode(t,e){return this._chooseEpisode(t,e,this._resultEpisodes)}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],s=(e.attributes.local_streams||{})[this._sessionId];s||(this._stopped=[]);let d=this._stopped.some(W=>this._isFor(W,s.media_id));if(s?.url&&this._localPlaybackInitiated&&!d){this._localPrograms=s.programs||[],this._localNext=s.next||null;let W=s.url,K=s.drm,J=this._isFor(this._nextRecovery,s.media_id),nt=this._isFor(this._recovery,s.media_id);if(!this._playing||this._currentStreamUrl!==W||J&&!nt){if(this._currentStreamUrl=W,this._streamData={url:W,drm:K,start:s.start,breakSearch:{live_thumbnails_url:s.live_thumbnails_url,tail_thumbnails_url:s.tail_thumbnails_url,recording:s.recording,separated_breaks:s.separated_breaks,edge_joined:s.edge_joined,captioned_adverts:s.captioned_adverts,placed_breaks:s.placed_breaks,sheets:s.sheets}},this._playing=!0,this._stopped=[],J||!nt){this._recovery?.drop(),this._localTitle=s.title,this._upNext=new Ne;let et=this._isFor(this._asked,s.media_id);this._recovery=et?this._asked:this._makeRecovery(t,s.media_id),J&&(this._nextRecovery=null),this._pageWatch||this._watchPage(),this._localMinimized=!1}this._showPlayOverlay=!1,this._playerError=null,this._playerLoading=!0,this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);let{cast_finished:m,cast_finished_on:x,cast_finished_next:T}=e.attributes,D=m?`${x} ${m}`:null,q=D&&D!==this._castEnded;this._castEnded=D;let j=this._castRefused.get(x)===m;q&&this._castRefused.delete(x);let Y=q&&!j&&this._castLists.has(m)&&this._playNext(this._castLists.get(m),T,`cast_next:${encodeURIComponent(x)}`);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let W=e.attributes.active_casts,K=e.attributes.cast_target;this._activeCasts=W,this._focusedCastHost=K||null;let J=K?W[K]?.skip_to:null;this._castSkipTo=typeof J=="number"?J:null,(!this._castPlaying||this._castTarget!==K)&&(this._castMinimized=this._isMobile||!this._castPlaying&&this._castMinimized,this._castPlaying=!0,this._castTarget=K,this._castAsked=null,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",K,"total casts:",Object.keys(W).length));let nt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,et=nt!==this._castPositionUpdatedAt;et&&nt===null&&(this._castAsked=null),this._castPositionUpdatedAt=nt,this._castBasePosition=e.attributes.media_position||0,this._castDuration=e.attributes.media_duration||0,this._castVolume=e.attributes.volume_level??.5,this._castMuted=e.attributes.is_volume_muted||!1,this._castPaused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._castIsLive=e.attributes.is_live||!1,et&&this._updateCastProgress()}else this._castPlaying&&(this._castPlaying=!1,Y||this._resetCast())}_resetCast(){this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()}_playChannel(t){return this._choose(wi(t.mediaContentId),t)}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}if(!(!window.dashjs&&(await this._loadDashJs(),!this.isConnected||!this._streamData))){this._stopTellingPlace(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._localBar=$e,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e;let n=this._recovery,s=n.start??this._streamData.start??NaN,d=n.paused;this._toldPlace=s||0,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3},lastMediaSettingsCachingInfo:{enabled:!1},saveLastMediaSettingsForCurrentStreamingSession:!1}}),e.on(window.dashjs.MediaPlayer.events.MANIFEST_LOADED,({data:x})=>Xi(x,e));let m=this._streamData.drm;m&&m.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:m.license_url,httpRequestHeaders:m.headers||{}}})),e.initialize(t,this._streamData.url,!d,s),n.watch(e,t),this._nextRecovery&&n.hold(),this._adSkip=Wi(this._adSkipEnv(t,e)),this._askForTracks(e),e.on(window.dashjs.MediaPlayer.events.ERROR,({error:x})=>{console.error("[Molotov Panel] Player error:",x),this._player===e&&n.failed(x)}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e),this._updateTracks(),this._localMinimized||this._startProgressUpdate(),d&&(this._playerLoading=!1),!(this._player!==e||this._placeInterval)&&(this._placeInterval=setInterval(()=>{t.paused||this._tellPlace()},vs))}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,x=>{this._player===e&&this._adSkip&&x.request&&x.request.mediaType==="video"&&x.response&&this._adSkip.played(x.request.url,x.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this._tellPlace(),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_SEEKED,()=>this._tellPlace()),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,n.failing||(this._playerError=null),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,x=>{x?.isLast===!1||this._recovery!==n||(console.log("[Molotov Panel] Playback ended"),n.watch(e,t),!this._nextRecovery&&!this._upNext.refused&&this._playNext(n.list,this._localNext,"local"))}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&this._playerLoading&&!d&&!n.failing&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}}_adSkipEnv(t,e){let n=()=>{try{let s=e.timeAsUTC();return typeof s=="number"&&isFinite(s)?s:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:s=>{let d=n();return d===null?null:d+(s-t.currentTime)},mediaTime:s=>{let d=n();return d===null?null:t.currentTime+(s-d)},show:s=>(this._adOffer!==s&&(this._adOffer=s,this.requestUpdate()),s),seek:s=>{t.currentTime=s}}}_tellPlace(){let t=this._player;if(!this._placeInterval||t.isDynamic())return;let[e,n]=[t.time(),t.duration()];!Number.isFinite(e)||!Number.isFinite(n)||e!==this._toldPlace&&this.hass.connection.sendMessagePromise({type:"molotov_tv/place",session_id:this._sessionId,stream:t.getSource(),position:Math.max(0,e),duration:n}).then(()=>{this._player===t&&(this._toldPlace=e)}).catch(s=>console.warn("[Molotov Panel] Place not saved:",s))}_stopTellingPlace(){clearInterval(this._placeInterval),this._placeInterval=null}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_readLocalBar(){let t=this._player;return t.isDynamic()?Zi(t.timeAsUTC(),this._localPrograms,vi(t)>$n):{...$e,end:t.duration(),at:t.time()}}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!t||!this._player)return;this._localBar=this._readLocalBar(),this._localTitle=this._localBar.title||this._localTitle,this._paused=t.paused,this._adSkip&&this._adSkip.tick();let{at:e,end:n}=this._localBar;!(this._nextRecovery||this._playerLoading)&&this._upNext.tick(this._localNext,e,n,this._paused)&&this._playLocalNext(),this.requestUpdate()}_playLocalNext(){this._playNext(this._recovery?.list,this._localNext,"local")}_renderUpNext(t,e,n,s,d){return C`
      <div class="up-next">
        <div class="up-next-label">Épisode suivant</div>
        <div class="up-next-title">${t.title}</div>
        ${e?C`<div class="up-next-label">${e}</div>`:""}
        <div class="up-next-buttons">
          <button @click=${n}>Lire maintenant</button>
          ${s?C`<button class="secondary" @click=${s}>${d}</button>`:""}
        </div>
      </div>
    `}_renderLocalNext(){let{next:t,left:e}=this._upNext;if(e===null||this._nextRecovery||this._playerError)return"";let n=()=>{this._upNext.refuse(),this.requestUpdate()};return this._renderUpNext(t,`Commence dans ${e} s`,()=>this._playLocalNext(),n,"Regarder le g\xE9n\xE9rique")}_renderCastNext(){let t=this._castTarget,e=this._activeCasts[t]?.next;if(!e||this._castTime<e.at||this._castLoading||this._castRefused.get(t)===e.after)return"";let n=this._castLists.get(e.after),s=()=>this._playNext(n,e,`cast:${encodeURIComponent(t)}`);if(!this._castLists.has(e.after))return this._renderUpNext(e,"",s);let d=()=>{this._castRefused.set(t,e.after),this.requestUpdate()};return this._renderUpNext(e,"Commence \xE0 la fin du g\xE9n\xE9rique",s,d,"Ne pas encha\xEEner")}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._castPaused){let e=Date.now()/1e3,n=Math.max(0,e-this._castPositionUpdatedAt);this._castTime=this._castBasePosition+n}else this._castTime=this._castBasePosition||0;let t=this._activeCasts[this._castTarget]?.next;t&&this._castPositionUpdatedAt&&this._castTime<t.at-bs&&this._castRefused.delete(this._castTarget),this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((d,m)=>({index:m,lang:d.lang,label:Ji(d.lang)+Si(d)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(d=>d.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((d,m)=>({index:m,lang:d.lang,label:Ji(d.lang)+Si(d)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let d=this._player.getCurrentTrackFor("text");d&&(this._selectedTextIndex=n.findIndex(m=>m.index===d.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_askForTracks(t){let e=Ln("text");t.setInitialMediaSettingsFor("audio",Ln("audio")||{lang:"fr"}),e&&!e.off&&t.setInitialMediaSettingsFor("text",e),t.updateSettings({streaming:{text:{defaultEnabled:!e?.off}}})}_enforceAudioLanguage(t){let e=t.getTracksFor("audio");if(!e||e.length===0)return;let s=t.getCurrentTrackFor("audio")?.lang||"";if(s!==Ln("audio")?.lang&&s!=="fr"&&s!=="fra"&&s!=="fre"){let d=e.find(m=>m.lang==="fr"||m.lang==="fra"||m.lang==="fre");!d&&(s==="en"||s==="eng"||s==="qaa")&&(d=e.find(m=>m.lang!=="en"&&m.lang!=="eng"&&m.lang!=="qaa")),d&&(console.log("[Molotov Panel] Switching audio to:",d.lang),t.setCurrentTrack(d))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._stopTellingPlace(),this._recovery?.drop(),this._recovery=this._nextRecovery=null,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._localBar=$e,this._localNext=null,this._upNext=new Ne,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._stopped.push(this._recovery,this._asked),this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._endPageWatch()}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_showLocalPlayer(){this._localMinimized=!1,this._player&&!this._updateInterval&&this._startProgressUpdate()}_expandCurrentPlayback(){this._playing&&this._streamData?this._showLocalPlayer():this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this._player;if(!e)return;let n=(e.duration()||1/0)-1;e.seek(Math.max(0,Math.min(n,e.time()+t)))}_localSeekTo(t){this._player&&this._localSeek(t-this._readLocalBar().at)}_localSeekBeginning(){(this._localBar.start||!this._localBar.live)&&this._localSeekTo(this._localBar.start)}_localSeekLive(){this._player?.seekToOriginalLive(),this._player?.play()}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t,xi("audio",e[t]),this._askForTracks(this._player)),this._openMenu=null}_selectTextTrack(t){this._player&&(this._player.setTextTrack(t),this._selectedTextIndex=t,xi("text",this._player.getTracksFor("text")[t]),this._askForTracks(this._player),this._openMenu=null)}_renderTrackMenu(t,e,n,s){let d=s.find(x=>x.selected);return C`
      <div class="track-menu-container">
        <button class="icon-btn" @click=${x=>{x.stopPropagation(),this._openMenu=this._openMenu===t?null:t}}>
          <ha-icon icon=${e}></ha-icon>
          <span style="font-size: 11px; margin-left: 2px;">${d?d.label:n}</span>
        </button>
        ${this._openMenu===t?C`
              <div class="track-menu">
                ${s.map(x=>C`
                    <div class="track-menu-item ${x.selected?"selected":""}" @click=${x.choose}>
                      ${x.label}
                    </div>
                  `)}
              </div>
            `:""}
      </div>
    `}_renderCastTracks(){let{tracks:t=[]}=this._activeCasts[this._castTarget]||{},e=d=>t.filter(m=>m.type===d).map(({name:m,active:x})=>({label:m.replace(/^[^:]* : /,""),selected:x,choose:()=>this._selectCastTrack(m)})),[n,s]=[e("AUDIO"),e("TEXT")];return C`
      ${n.length>1?this._renderTrackMenu("cast-audio","mdi:volume-source","Audio",n):""}
      ${s.length>0?this._renderTrackMenu("cast-text","mdi:subtitles","Sous-titres",s):""}
    `}async _selectCastTrack(t){this._openMenu=null;let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","select_sound_mode",{entity_id:e,sound_mode:t})}catch(n){console.error("[Molotov Panel] Track selection failed:",n)}}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${n}:${s.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_castBar(){if(!this._castIsLive)return{...$e,end:this._castDuration,at:this._castTime};let{clock:t,programs:e}=this._activeCasts[this._castTarget]||{};if(!t)return{...$e,live:!0};let n=t+this._castTime;return Zi(n,e,Date.now()/1e3-n>$n)}_renderProgress({live:t,start:e,end:n,at:s,past:d},m,x){let T=Y=>t?this._formatClockTime(Y*1e3):this._formatTime(Y),D=n-e,q=D>0?Math.min(100,Math.max(0,(s-e)/D*100)):0,j=Y=>{let W=Y.currentTarget.getBoundingClientRect();D>0&&m(e+(Y.clientX-W.left)/W.width*D)};return C`
      <span>${T(s)}</span>
      <div class="progress-bar" @click=${j}>
        <div class="progress-filled" style="width: ${q}%"></div>
      </div>
      <span>${T(n)}</span>
      ${d?C`<button class="icon-btn live-btn" @click=${x}>
            <ha-icon icon="mdi:broadcast"></ha-icon>
            <span>Revenir au direct</span>
          </button>`:t?C`<span class="live-badge">LIVE</span>`:""}
    `}_isPlayerShown(){return!!(this._playing&&this._streamData&&!this._localMinimized)||this._castPlaying&&!this._castMinimized}render(){let t=this._playing&&this._streamData,e=this._castPlaying&&!this._castMinimized;return C`
      ${t?C`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${e?this._renderCastPlayer():""}
      ${this._isPlayerShown()?"":this._renderChannelList()}
    `}_renderChannelList(){return C`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?C`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>C`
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
              ${this._isMobile?"":C`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>C`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?C`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return C`
      <div class="content">
        ${this._loading?C`<div class="loading">Chargement des chaines...</div>`:this._error?C`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:C`
              ${this._renderContinue()}
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderWatched(t){return t>0?C`<div class="progress-line"><div style="width: ${Math.min(t,100)}%"></div></div>`:""}_renderContinue(){return this._continue.length===0?"":C`
      <h2 class="continue-title">Continuer à regarder</h2>
      <div class="continue-row">
        ${this._continue.map(t=>C`
            <div
              class="continue-card"
              role="button"
              tabindex="0"
              title=${t.title}
              @click=${()=>this._playReplay(t)}
              @keydown=${e=>this._activateOnKey(e,()=>this._playReplay(t))}
            >
              ${t.thumbnail?C`<img src=${t.thumbnail} alt="" loading="lazy" @load=${e=>e.target.style.visibility=""} @error=${e=>e.target.style.visibility="hidden"} />`:""}
              ${this._renderWatched(t.progress)}
              <span>${t.title}</span>
            </div>
          `)}
      </div>
    `}_renderRecordings(){return C`
      <div class="content">
        ${this._loadingRecordings?C`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?C`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:C`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return C`
      <div class="content">
        ${this._loadingTonight?C`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?C`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:C`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return C`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),s=this._formatClockTime(t.end),d=Date.now(),m=t.start<=d&&t.end>d,x=t.end<=d,T=this._tonightToProgramId(t.mediaContentId);return C`
      <div
        class="tonight-program ${m?"live":""} ${x?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${D=>this._activateOnKey(D,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?C`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${D=>D.target.style.display=""} @error=${D=>D.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${s}
            ${m?C`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?C`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
        ${x?"":this._renderRecordButton(T)}
      </div>
      ${this._renderRecordChoices(T)}
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}_playTonightProgram(t,e){let n=this._tonightToProgramId(t.mediaContentId);return this._choose(n,{id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title}})}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],s=this._recordingEpisodes[e]||[],d=this._loadingRecordingEpisodes[e],m=this._recordingEpisodes[e]!==void 0,x=!t.isFolder||m&&s.length<=1;return C`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${T=>this._toggleRecordingExpand(T,t)}
          @keydown=${T=>this._activateOnKey(T,()=>this._toggleRecordingExpand(T,t))}
        >
          ${x?C`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:C`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?C`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"}
              />`:C`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?C`<div class="recording-subtitle">${t.description}</div>`:""}
            ${this._renderWatched(t.progress)}
          </div>
        </div>
        ${n?this._renderEpisodes(s,d,T=>this._playRecordingEpisode(T,t.title)):""}
      </div>
    `}_renderEpisodes(t,e,n){return C`
      <div class="episodes-list">
        ${e?C`<div class="episodes-loading">Chargement des episodes...</div>`:t.length>0?t.map((s,d)=>[s.isToCome&&!t[d-1]?.isToCome?C`<div class="episodes-heading">À venir</div>`:"",this._renderEpisode(s,n)]):C`<div class="episodes-empty">Aucun episode disponible</div>`}
      </div>
    `}_renderEpisode(t,e){let n=C`
      ${t.thumbnail?C`<img class="episode-thumb" src=${t.thumbnail} loading="lazy" @load=${s=>s.target.style.display=""} @error=${s=>s.target.style.display="none"} />`:""}
      <div class="episode-info">
        <div class="episode-title">${t.title}</div>
        ${t.description?C`<div class="episode-desc">${t.description}</div>`:""}
        ${this._renderWatched(t.progress)}
      </div>
    `;return t.isToCome?C`
        <div class="episode-item to-come">${n} ${this._renderRecordButton(t.mediaContentId)}</div>
        ${this._renderRecordChoices(t.mediaContentId)}
      `:C`
      <div
        class="episode-item"
        role="button"
        tabindex="0"
        @click=${()=>e(t)}
        @keydown=${s=>this._activateOnKey(s,()=>e(t))}
      >
        ${t.isResume?C`<ha-icon icon="mdi:play"></ha-icon>`:""} ${n}
      </div>
    `}_renderSearchResults(){return C`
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
        ${this._searching?C`<div class="loading">Recherche...</div>`:this._searchResults.length>0?C`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:C`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=this._resultEpisodes[e]||[],d=this._loadingEpisodes[e],m=T=>t.isSeries?this._toggleResultExpand(T,t):this._playResult(t),x=C`
      ${t.thumbnail?C`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"} />`:""}
      <div class="search-result-info">
        <div class="search-result-title">${t.title}</div>
        ${t.description?C`<div class="search-result-subtitle">${t.description}</div>`:""}
        ${this._renderWatched(t.progress)}
      </div>
    `;return t.isDead?C`<div class="search-result-row"><div class="search-result-main dead">${x}</div></div>`:C`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${m}
          @keydown=${T=>this._activateOnKey(T,()=>m(T))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon=${t.isSeries?"mdi:chevron-right":"mdi:play-circle-outline"}
          ></ha-icon>
          ${x}
        </div>
        ${n?this._renderEpisodes(s,d,T=>this._playEpisode(T,t.title)):""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",s=e?.end?this._formatClockTime(e.end):"",d=n&&s?`${n} - ${s}`:"",m=this._expandedChannels[t.id],x=this._channelPrograms[t.id]||[],T=this._loadingPrograms[t.id];return C`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${D=>D.target.style.display=""} @error=${D=>D.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${D=>this._activateOnKey(D,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${d?C`<span class="program-time">(${d})</span>`:""}
              </div>
              ${e?.description?C`<div class="program-next">${e.description}</div>`:""}
              ${d?this._renderWatched((Date.now()-e.start)*100/(e.end-e.start)):""}
            </div>
          </div>
          <div class="channel-actions">
            ${e?.end>Date.now()?this._renderRecordButton(t.mediaContentId):""}
            <button
              class="replay-btn ${m?"expanded":""}"
              @click=${D=>this._toggleChannelExpand(D,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${this._renderRecordChoices(t.mediaContentId)}
        ${m?C`
              <div class="replay-list">
                ${T?C`<div class="replay-loading">Chargement...</div>`:x.length>0?x.map(D=>this._renderReplayItem(D)):C`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderReplayItem(t){let e=t.mediaContentId,n=this._expandedResults[e],s=m=>t.isSeries?this._toggleResultExpand(m,t):this._playReplay(t),d=C`
      ${t.thumbnail?C`<img class="replay-thumb" src=${t.thumbnail} loading="lazy" @load=${m=>m.target.style.display=""} @error=${m=>m.target.style.display="none"} />`:""}
      <div class="replay-item-info">
        <span class="replay-item-title">${t.title}</span>
        ${t.description?C`<span class="replay-item-desc">${t.description}</span>`:""}
        ${this._renderWatched(t.progress)}
      </div>
    `;return t.isDead?C`<div class="replay-item dead">${d}</div>`:C`
      <div
        class="replay-item"
        role="button"
        tabindex="0"
        @click=${s}
        @keydown=${m=>this._activateOnKey(m,()=>s(m))}
      >
        ${t.isSeries?C`<ha-icon
              class="expand-icon ${n?"expanded":""}"
              icon="mdi:chevron-right"
            ></ha-icon>`:""}
        ${d}
      </div>
      ${n?this._renderEpisodes(this._resultEpisodes[e]||[],this._loadingEpisodes[e],m=>this._playEpisode(m,t.title)):""}
    `}_renderMiniCastBar(){return C`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._castIsLive?C`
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
    `}_renderPlayer(){let t=this._recovery?.shown,e=this._audioTracks.map(({index:s,label:d})=>({label:d,selected:s===this._selectedAudioIndex,choose:()=>this._selectAudioTrack(s)})),n=[{index:-1,label:"Off"},...this._textTracks].map(({index:s,label:d})=>({label:d,selected:s===this._selectedTextIndex,choose:()=>this._selectTextTrack(s)}));return C`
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

            ${this._playerLoading?C`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError&&!this._nextRecovery?C`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?C`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            ${this._renderLocalNext()}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._renderProgress(this._localBar,s=>this._localSeekTo(s),()=>this._localSeekLive())}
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
                  ${this._adOffer?C`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${e.length>1?this._renderTrackMenu("audio","mdi:volume-source","Audio",e):""}
                  ${n.length>1?this._renderTrackMenu("text","mdi:subtitles","Off",n):""}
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
            ${t?.name||(this._localBar.live?"En direct":"")}
          </div>
          <div class="now-playing-program">
            ${this._localTitle||t?.currentProgram?.title||""}
          </div>
        </div>
      </div>
    `}_renderCastPlayer(){return C`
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

            ${this._renderCastNext()}

            <!-- Cast controls -->
            <div class="custom-controls">
              <div class="progress-container">
                ${this._renderProgress(this._castBar(),t=>this._castSeekTo(t),()=>this._castSeekLive())}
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
                  ${this._castSkipTo!==null?C`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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

                <div class="controls-right">${this._renderCastTracks()}</div>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":C`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let s=e===this._focusedCastHost,d=n.title||e,m=n.state==="playing";return C`
            <div
              class="cast-chip ${s?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${x=>this._activateOnKey(x,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${m?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${d}</span>
              <span class="chip-stop" @click=${x=>this._stopSpecificCast(x,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let s=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:s}),this._focusedCastHost=t,this._castTarget=t,this._castAsked=null,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(d){console.error("[Molotov Panel] Focus cast failed:",d)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let d=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:d}),await new Promise(m=>setTimeout(m,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(m){console.error("[Molotov Panel] Stop specific cast failed:",m)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._resetCast()}}async _toggleCastPlayPause(){await this._castControl(this._castPaused?"media_play":"media_pause")}async _castControl(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player",t,{entity_id:e})}catch(n){console.error("[Molotov Panel] Play/pause cast failed:",n)}}async _castSeek(t){await this._castMove(t,"media_seek",{seek_position:t})}async _castMove(t,e,n){let s=this._getEntityId();if(s){this._castAsked=t;try{await this.hass.callService("media_player",e,{entity_id:s,...n})}catch(d){console.error("[Molotov Panel] Cast seek failed:",d)}this._castAsked===t&&(this._castAsked=null)}}async _castSeekTo(t){await this._castSeek(Math.max(0,this._castTime+t-this._castBar().at))}async _castSeekBeginning(){let{live:t,start:e}=this._castBar();(e||!t)&&await this._castSeekTo(e)}async _castSeekLive(){let t=this._castTime+Date.now()/1e3-this._castBar().at,e=this._castMove(t,"media_seek",{seek_position:t+3600});this._castControl("media_play"),await e}async _castSkip(t){let e=Math.max(0,(this._castAsked??this._castTime)+t);t===30&&this._castAsked===null?await this._castMove(e,"media_next_track"):await this._castSeek(e)}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._castVolume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(s){console.error("[Molotov Panel] Volume change failed:",s)}}async _toggleCastMute(){let t=this._getEntityId();if(!t)return;let e=!this._castMuted;try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:e}),this._castMuted=e}catch(n){console.error("[Molotov Panel] Mute toggle failed:",n)}}};customElements.define("molotov-panel",Ti);console.log(`[Molotov Panel] Registered - v${ts}`);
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
