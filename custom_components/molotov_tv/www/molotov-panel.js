var ri=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var _e=(m,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;m.removeChild(t),t=n}};var St=`{{lit-${String(Math.random()).slice(2)}}}`,oi=`<!--${St}-->`,Ai=new RegExp(`${St}|${oi}`),$e="$lit$",ge=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],l=document.createTreeWalker(e.content,133,null,!1),g=0,x=-1,P=0,{strings:j,values:{length:X}}=t;for(;P<X;){let q=l.nextNode();if(q===null){l.currentNode=i.pop();continue}if(x++,q.nodeType===1){if(q.hasAttributes()){let J=q.attributes,{length:K}=J,Q=0;for(let tt=0;tt<K;tt++)Ci(J[tt].name,$e)&&Q++;for(;Q-- >0;){let tt=j[P],st=Tn.exec(tt)[2],it=st.toLowerCase()+$e,_t=q.getAttribute(it);q.removeAttribute(it);let rt=_t.split(Ai);this.parts.push({type:"attribute",index:x,name:st,strings:rt}),P+=rt.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),l.currentNode=q.content)}else if(q.nodeType===3){let J=q.data;if(J.indexOf(St)>=0){let K=q.parentNode,Q=J.split(Ai),tt=Q.length-1;for(let st=0;st<tt;st++){let it,_t=Q[st];if(_t==="")it=Lt();else{let rt=Tn.exec(_t);rt!==null&&Ci(rt[2],$e)&&(_t=_t.slice(0,rt.index)+rt[1]+rt[2].slice(0,-$e.length)+rt[3]),it=document.createTextNode(_t)}K.insertBefore(it,q),this.parts.push({type:"node",index:++x})}Q[tt]===""?(K.insertBefore(Lt(),q),n.push(q)):q.data=Q[tt],P+=tt}}else if(q.nodeType===8)if(q.data===St){let J=q.parentNode;(q.previousSibling===null||x===g)&&(x++,J.insertBefore(Lt(),q)),g=x,this.parts.push({type:"node",index:x}),q.nextSibling===null?q.data="":(n.push(q),x--),P++}else{let J=-1;for(;(J=q.data.indexOf(St,J+1))!==-1;)this.parts.push({type:"node",index:-1}),P++}}for(let q of n)q.parentNode.removeChild(q)}},Ci=(m,t)=>{let e=m.length-t.length;return e>=0&&m.slice(e)===t},rn=m=>m.index!==-1,Lt=()=>document.createComment(""),Tn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ai=133;function li(m,t){let{element:{content:e},parts:n}=m,i=document.createTreeWalker(e,ai,null,!1),l=on(n),g=n[l],x=-1,P=0,j=[],X=null;for(;i.nextNode();){x++;let q=i.currentNode;for(q.previousSibling===X&&(X=null),t.has(q)&&(j.push(q),X===null&&(X=q)),X!==null&&P++;g!==void 0&&g.index===x;)g.index=X!==null?-1:g.index-P,l=on(n,l),g=n[l]}j.forEach(q=>q.parentNode.removeChild(q))}var Qi=m=>{let t=m.nodeType===11?0:1,e=document.createTreeWalker(m,ai,null,!1);for(;e.nextNode();)t++;return t},on=(m,t=-1)=>{for(let e=t+1;e<m.length;e++){let n=m[e];if(rn(n))return e}return-1};function Ii(m,t,e=null){let{element:{content:n},parts:i}=m;if(e==null){n.appendChild(t);return}let l=document.createTreeWalker(n,ai,null,!1),g=on(i),x=0,P=-1;for(;l.nextNode();)for(P++,l.currentNode===e&&(x=Qi(t),e.parentNode.insertBefore(t,e));g!==-1&&i[g].index===P;){if(x>0){for(;g!==-1;)i[g].index+=x,g=on(i,g);return}g=on(i,g)}}var Zi=new WeakMap;var me=m=>typeof m=="function"&&Zi.has(m);var mt={},Pn={};var ee=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=ri?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),l=0,g=0,x,P=i.nextNode();for(;l<n.length;){if(x=n[l],!rn(x)){this.__parts.push(void 0),l++;continue}for(;g<x.index;)g++,P.nodeName==="TEMPLATE"&&(e.push(P),i.currentNode=P.content),(P=i.nextNode())===null&&(i.currentNode=e.pop(),P=i.nextNode());if(x.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(P.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(P,x.name,x.strings,this.options));l++}return ri&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Mi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:m=>m}),es=` ${St} `,Vt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let l=this.strings[i],g=l.lastIndexOf("<!--");n=(g>-1||n)&&l.indexOf("-->",g+1)===-1;let x=Tn.exec(l);x===null?e+=l+(n?es:oi):e+=l.substr(0,x.index)+x[1]+x[2]+$e+x[3]+St}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Mi!==void 0&&(e=Mi.createHTML(e)),t.innerHTML=e,t}};var In=m=>m===null||!(typeof m=="object"||typeof m=="function"),An=m=>Array.isArray(m)||!!(m&&m[Symbol.iterator]),Oe=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new an(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let l=n[0].value;if(typeof l=="symbol")return String(l);if(typeof l=="string"||!An(l))return l}let i="";for(let l=0;l<e;l++){i+=t[l];let g=n[l];if(g!==void 0){let x=g.value;if(In(x)||!An(x))i+=typeof x=="string"?x:String(x);else for(let P of x)i+=typeof P=="string"?P:String(P)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},an=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==mt&&(!In(t)||t!==this.value)&&(this.value=t,me(t)||(this.committer.dirty=!0))}commit(){for(;me(this.value);){let t=this.value;this.value=mt,t(this)}this.value!==mt&&this.committer.commit()}},ye=class m{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Lt()),this.endNode=t.appendChild(Lt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Lt()),t.__insert(this.endNode=Lt())}insertAfterPart(t){t.__insert(this.startNode=Lt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=mt,e(this)}let t=this.__pendingValue;t!==mt&&(In(t)?t!==this.value&&this.__commitText(t):t instanceof Vt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):An(t)?this.__commitIterable(t):t===Pn?(this.value=Pn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ee&&this.value.template===e)this.value.update(t.values);else{let n=new ee(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let l of t)i=e[n],i===void 0&&(i=new m(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(l),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){_e(this.startNode.parentNode,t.nextSibling,this.endNode)}},ln=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=mt,e(this)}if(this.__pendingValue===mt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=mt}},cn=class extends Oe{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Cn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Cn=class extends an{},Ri=!1;(()=>{try{let m={get capture(){return Ri=!0,!1}};window.addEventListener("test",m,m),window.removeEventListener("test",m,m)}catch{}})();var dn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let l=this.__pendingValue;this.__pendingValue=mt,l(this)}if(this.__pendingValue===mt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=ns(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=mt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},ns=m=>m&&(Ri?{capture:m.capture,passive:m.passive,once:m.once}:m.capture);function ci(m){let t=be.get(m.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},be.set(m.type,t));let e=t.stringsArray.get(m.strings);if(e!==void 0)return e;let n=m.strings.join(St);return e=t.keyString.get(n),e===void 0&&(e=new ge(m,m.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(m.strings,e),e}var be=new Map;var ne=new WeakMap,di=(m,t,e)=>{let n=ne.get(t);n===void 0&&(_e(t,t.firstChild),ne.set(t,n=new ye(Object.assign({templateFactory:ci},e))),n.appendInto(t)),n.setValue(m),n.commit()};var Mn=class{handleAttributeExpressions(t,e,n,i){let l=e[0];return l==="."?new cn(t,e.slice(1),n).parts:l==="@"?[new dn(t,e.slice(1),i.eventContext)]:l==="?"?[new ln(t,e.slice(1),n)]:new Oe(t,e,n).parts}handleTextExpression(t){return new ye(t)}},hi=new Mn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var R=(m,...t)=>new Vt(m,t,"html",hi);var $i=(m,t)=>`${m}--${t}`,Rn=!0;typeof window.ShadyCSS>"u"?Rn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Rn=!1);var ss=m=>t=>{let e=$i(t.type,m),n=be.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},be.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let l=t.strings.join(St);if(i=n.keyString.get(l),i===void 0){let g=t.getTemplateElement();Rn&&window.ShadyCSS.prepareTemplateDom(g,m),i=new ge(t,g),n.keyString.set(l,i)}return n.stringsArray.set(t.strings,i),i},rs=["html","svg"],os=m=>{rs.forEach(t=>{let e=be.get($i(t,m));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,l=new Set;Array.from(i.querySelectorAll("style")).forEach(g=>{l.add(g)}),li(n,l)})})},Oi=new Set,as=(m,t,e)=>{Oi.add(m);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:l}=i;if(l===0){window.ShadyCSS.prepareTemplateStyles(n,m);return}let g=document.createElement("style");for(let j=0;j<l;j++){let X=i[j];X.parentNode.removeChild(X),g.textContent+=X.textContent}os(m);let x=n.content;e?Ii(e,g,x.firstChild):x.insertBefore(g,x.firstChild),window.ShadyCSS.prepareTemplateStyles(n,m);let P=x.querySelector("style");if(window.ShadyCSS.nativeShadow&&P!==null)t.insertBefore(P.cloneNode(!0),t.firstChild);else if(e){x.insertBefore(g,x.firstChild);let j=new Set;j.add(g),li(e,j)}},Li=(m,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=ne.has(t),l=Rn&&t.nodeType===11&&!!t.host,g=l&&!Oi.has(n),x=g?document.createDocumentFragment():t;if(di(m,x,Object.assign({templateFactory:ss(n)},e)),g){let P=ne.get(x);ne.delete(x);let j=P.value instanceof ee?P.value.template:void 0;as(n,x,j),_e(t,t.firstChild),t.appendChild(x),ne.set(t,P)}!i&&l&&window.ShadyCSS.styleElement(t.host)};var Di;window.JSCompiler_renameProperty=(m,t)=>m;var mi={toAttribute(m,t){switch(t){case Boolean:return m?"":null;case Object:case Array:return m==null?m:JSON.stringify(m)}return m},fromAttribute(m,t){switch(t){case Boolean:return m!==null;case Number:return m===null?null:Number(m);case Object:case Array:return JSON.parse(m)}return m}},Ui=(m,t)=>t!==m&&(t===t||m===m),ui={attribute:!0,type:String,converter:mi,reflect:!1,hasChanged:Ui},pi=1,fi=4,_i=8,gi=16,yi="finalized",Le=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=ui){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let l=this[t];this[e]=i,this.requestUpdateInternal(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ui}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(yi)||t.finalize(),this[yi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Ui){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||mi,l=typeof i=="function"?i:i.fromAttribute;return l?l(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||mi.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=ui){let i=this.constructor,l=i._attributeNameForProperty(t,n);if(l!==void 0){let g=i._propertyValueToAttribute(e,n);if(g===void 0)return;this._updateState=this._updateState|_i,g==null?this.removeAttribute(l):this.setAttribute(l,g),this._updateState=this._updateState&~_i}}_attributeToProperty(t,e){if(this._updateState&_i)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let l=n.getPropertyOptions(i);this._updateState=this._updateState|gi,this[i]=n._propertyValueFromAttribute(e,l),this._updateState=this._updateState&~gi}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let l=this.constructor;n=n||l.getPropertyOptions(t),l._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&gi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|fi;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&fi}get hasUpdated(){return this._updateState&pi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&pi||(this._updateState=this._updateState|pi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~fi}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Di=yi;Le[Di]=!0;var Fi=Element.prototype,pr=Fi.msMatchesSelector||Fi.webkitMatchesSelector;var Nn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bi=Symbol(),hn=class{constructor(t,e){if(e!==bi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Nn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Bi=m=>new hn(String(m),bi),ls=m=>{if(m instanceof hn)return m.cssText;if(typeof m=="number")return m;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${m}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},ji=(m,...t)=>{let e=t.reduce((n,i,l)=>n+ls(i)+m[l+1],m[0]);return new hn(e,bi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var zi={},ve=class extends Le{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(l,g)=>l.reduceRight((x,P)=>Array.isArray(P)?e(P,x):(x.add(P),x),g),n=e(t,new Set),i=[];n.forEach(l=>i.unshift(l)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Nn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,l)=>i+l.cssText,"");return Bi(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Nn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==zi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return zi}};ve.finalized=!0;ve.render=Li;ve.shadowRootOptions={mode:"open"};var z=(()=>{function ot(s,h){let d=[],o=0;for(;o<s.length;){if(!s[o]){o++;continue}let a=o,u=o+1;for(;u<s.length&&u-a<=h+1;)s[u]&&(a=u),u++;d.push([o,a]),o=a+1}return d}function Gn(s,h,d){let o=0;for(let _ of s)_&&o++;if(!(d>0)||o*2<s.length)return null;let a=ot(s,3).filter(_=>(_[1]-_[0]+1)*d>=60),u=[];for(let _=0;_+1<a.length;_++){let k=a[_],E=a[_+1],N=h+(k[1]+1)*d,T=h+E[0]*d,M=0;for(let $=k[1]+1;$<E[0];$++)s[$]&&M++;T-N>=150&&T-N<=800&&M*2<E[0]-k[1]-1&&u.push([N,T])}return u}function qt(s,h,d){let o=new Array(s.length).fill(!1);for(let a=0;a<s.length;a++){if(!d[a])continue;let u=[];for(let _=Math.max(0,a-2);_<=Math.min(s.length-1,a+2);_++)d[_]&&u.push(s[_]);u.sort((_,k)=>_-k),o[a]=u[u.length>>1]<.5*h}return o}function xe(s){let h=new Array(s.length).fill(!1);for(let d of ot(s,0))if(d[1]-d[0]+1>=5)for(let o=d[0];o<=d[1];o++)h[o]=!0;return h}function Fe(s,h,d,o,a){let u=xe(s),_=(M,$)=>{if(M<0||$>u.length)return!1;let r=0;for(let c=M;c<$;c++)u[c]||r++;return r>=8},k=M=>{let $=(M[1]+1-M[0])*h;return _(M[0]-15,M[0])&&_(M[1]+1,M[1]+1+15)&&$>=150&&$<=1200},E=ot(u,7);if(!d||!o)return E.filter(k);let N=a?E.filter(M=>M[1]-M[0]+1>=10):E,T=[];for(let M of un(N,d,o,h)){let $=N.filter(r=>r[0]>=M[0]&&r[1]<=M[1]);if(k(M)&&(!a||$.length===1||$.some(k)))T.push(M);else for(let r of $)k(r)&&T.push([r[0],r[1]])}return T}function un(s,h,d,o){let a=[];for(let u of s){let _=a[a.length-1];_&&(u[1]+1-_[0])*o<=1200&&Vn(_[1]+1,u[0],h,d)?_[1]=u[1]:a.push([u[0],u[1]])}return a}function Vn(s,h,d,o){let a=0;for(let u=s;u<h;u++)(d[u]||o[u])&&a++;return h-s<=29&&a>=h-s-7&&pn(d,s,h)<=10&&pn(o,s,h)<=12}function pn(s,h,d){let o=0,a=0;for(let u=h;u<d;u++)o=s[u]?o+1:0,a=Math.max(a,o);return a}function fn(s,h,d,o){let a=s,u=o?s.map((T,M)=>!T&&o[M]):null,_=o?s.map((T,M)=>T&&!o[M]):null,k=Fe(a,d,_,u,!0);if(o){a=new Array(s.length).fill(!1);let T=new Array(s.length).fill(!1);for(let M of k)for(let $=M[0];$<=M[1];$++)a[$]=s[$]&&o[$],T[$]=s[$]&&!o[$];k=Fe(a,d,T,u)}let E=xe(a),N=o?Wn(s,o,k,h,d):[];return k.map(T=>{let M=ot(E.slice(T[0],T[1]+1),0),$=_n(o?gn(M,T[0],s,o):M);return[h+(T[0]+$[0])*d,h+(T[0]+$[1]+1)*d]}).concat(N)}function _n(s){let h=0,d=s.length-1;for(;d>h&&s[d][1]-s[d][0]+1<10;)d--;for(;h<d&&s[h][1]-s[h][0]+1<10;)h++;return[s[h][0],s[d][1]]}function gn(s,h,d,o){let a=[];for(let u of s){let _=a[a.length-1];_&&!qn(h+_[1]+1,h+u[0],d,o)?_[1]=u[1]:a.push([u[0],u[1]])}return a}function qn(s,h,d,o){let a=0;for(let u=s;u<h;u++)if(!d[u]&&!o[u]||(a=o[u]?0:a+1,a>=5))return!0;return!1}function Wn(s,h,d,o,a){let u=xe(s),_=(E,N)=>{if(E<0||N>u.length)return!1;let T=0;for(let M=E;M<N;M++)u[M]||T++;return T>=12},k=[];for(let E of Fe(h,a)){if(d.some(r=>r[0]<=E[1]&&E[0]<=r[1]))continue;let N=0;for(let r=E[0];r<=E[1];r++)s[r]&&N++;if(N<.5*(E[1]-E[0]+1))continue;let T=-1,M=-1;for(let r=E[0];r<=E[1];r++)u[r]&&(T<0&&(T=r),M=r+1);if(T<0||(M-T)*a<150||!_(T-15,T)||!_(M,M+15))continue;let $=_n(gn(ot(u.slice(E[0],E[1]+1),0),E[0],s,h));k.push([o+(E[0]+$[0])*a,o+(E[0]+$[1]+1)*a])}return k}function Hn(s,h){if(s===null)return h||[];if(h===null)return s;let d=[];for(let o of s)for(let a of h){let u=Math.max(o[0],a[0]),_=Math.min(o[1],a[1]);_-u<60||d.push([Math.abs(o[0]-a[0])<=90?a[0]:u,Math.abs(o[1]-a[1])<=90?a[1]:_])}return d}function mn(s,h,d){let o=Math.floor(h*.22),a=Math.floor(d*.22),u=o-1,_=a-1,k=u*_,E=[[0,0],[h-o,0],[0,d-a],[h-o,d-a]],N=E.map(()=>new Uint8Array(k>0?s*k:0)),T=new Array(s).fill(!1),M=-1;function $(y,A){if(!(k<=0||y<0||y>=s||A.length<h*d)){for(let C=0;C<E.length;C++){let L=E[C][0],D=E[C][1],I=N[C],O=y*k;for(let U=0;U<_;U++){let G=(D+U)*h+L;for(let F=0;F<u;F++){let B=A[G];I[O++]=Math.min(255,Math.abs(A[G+1]-B)+Math.abs(A[G+h]-B)),G++}}}T[y]=!0}}function r(y,A,C){let L=N[y],D=new Uint8Array(k);for(let G=0;G<k;G++){C.fill(0);for(let V of A)C[L[V*k+G]]++;let F=0,B=0;for(;F+C[B]<=A.length>>1;)F+=C[B++];D[G]=B}let I=Math.max(1,Array.from(D).sort((G,F)=>G-F)[Math.floor(k*.92)]),O=[],U=0;for(let G=0;G<k;G++)D[G]>=I&&(O.push(G),U+=D[G]);return O.length===0?null:{corner:y,median:D,mask:O,strength:U/O.length,whole:U}}function c(y,A,C,L){let D=null;for(let I=y;I<A;I++){let O=r(I,C,L);O!==null&&(D===null||O.strength>D.strength)&&(D=O)}return D}function p(y,A){let C=N[y.corner],L=new Float64Array(s),D=[];for(let I of A){let O=I*k,U=0;for(let G of y.mask)U+=Math.min(C[O+G],y.median[G]);L[I]=U/y.whole,D.push(L[I])}return D.sort((I,O)=>I-O),y.score=L,y.usual=D[D.length>>1],y}function b(){let y=[];for(let U=0;U<s;U++)T[U]&&y.push(U);if(k<=0||y.length<30)return null;let A=new Int32Array(256),C=U=>U!==null&&U.strength>=25?U:null,L=U=>U!==null&&U.strength>=30?U:null,D=c(2,N.length,y,A),I=M<0?C(c(0,2,y,A)):M<2?r(M,y,A):null,O=I!==null?I:M<0?C(D):r(M,y,A);return O===null?null:(M=O.corner,p(O,y),O.lower=I!==null&&L(D)!==null?p(D,y):null,O)}function f(y){let A=E[y.corner][0],C=E[y.corner][1];return{width:h,points:y.mask.map(L=>(C+Math.floor(L/u))*h+A+L%u),pattern:y.mask.map(L=>y.median[L]),whole:y.whole,usual:y.usual,strength:y.strength,lower:y.lower?f(y.lower):null,channel:y.corner<2}}function S(){let y=b();return y===null?null:f(y)}function v(){let y=b();return y===null?null:qt(y.score,y.usual,T)}function w(){let y=b();if(y===null)return null;let A=qt(y.score,y.usual,T),C=y.lower,L=f(y);return{channel:L.channel,strong:si(L),each:T.map((D,I)=>D?[y.score[I]/y.usual,C?C.score[I]/C.usual:null,A[I]]:null)}}return{add:$,logo:S,gone:v,pictures:w,breaks:(y,A)=>{let C=b();if(C===null)return null;let L=C.lower?qt(C.lower.score,C.lower.usual,T):null;return fn(qt(C.score,C.usual,T),y,A,L)}}}function yn(s){return s.lower?Object.assign({},s,{lower:null}):s}function Kn(s,h,d){let o=0;for(let a of h)bn(s,a)>=.5*s.usual&&o++;return o>=d*h.length}function bn(s,h){let d=0;for(let o=0;o<s.points.length;o++){let a=s.points[o],u=h[a];d+=Math.min(Math.abs(h[a+1]-u)+Math.abs(h[a+s.width]-u),s.pattern[o])}return d/s.whole}function Yn(s){let h=String(s).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of h){let o;try{o=atob(d)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let a=u=>{if(u<0||u>=o.length)throw new RangeError("short");return o.charCodeAt(u)};try{if(a(13)===5&&!(a(18)&128))return(a(19)&128)!==0;for(let u=16;u+4<=o.length;u++){if(o.substr(u,4)!=="CUEI"||a(u-2)!==2)continue;let _=u+8;if(a(_)&128)continue;_++;let k=a(_);_++,k&128||(_+=1+6*a(_)),k&64&&(_+=5),_+=2+a(_+1);let E=a(_);if([34,48,50,52,54].indexOf(E)>=0)return!0;if([35,49,51,53,55].indexOf(E)>=0)return!1}}catch{return null}return null}return null}function Be(s){let h=[];if(s.some(d=>d.signalled))for(let d of s)for(let o of d.marks){if(!o.opens)continue;let a=null;if(o.duration!==null)a=o.at+o.duration;else{let u=d.marks.filter(_=>_.at>o.at).map(_=>_.at);a=u.length>0?Math.min.apply(null,u):d.end}a!==null&&a>o.at&&h.push([o.at,a])}else{let d=o=>o.end-o.start;for(let o=1;o+1<s.length;o++){let a=s[o-1],u=s[o],_=s[o+1];if(a.end===null||u.end===null||_.end===null)continue;d(u)<10&&d(a)>=60&&d(a)<=420&&d(_)>=60&&d(_)<=420&&h.push([a.start,_.end])}if(h.length>0)for(let o=1;o+1<s.length;o++){let a=s[o-1],u=s[o],_=s[o+1];if(a.end===null||u.end===null)continue;d(u)>=60&&d(u)<=420&&d(a)>420&&(_.end===null||d(_)>420)&&h.push([u.start,u.end])}}return at(h,10)}function at(s,h){let d=[];for(let o of s.slice().sort((a,u)=>a[0]-u[0])){let a=d[d.length-1];a&&o[0]-a[1]<=h?a[1]=Math.max(a[1],o[1]):d.push([o[0],o[1]])}return d}let ct={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},W=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},ct),Ut=10,Wt=20,kt=10,dt=.05,ie=.01,Et=.1,lt=.2,Ht=6,vn=90,Tt=60,ht=100,Kt=3,Pt=.25,wt=.7,At=5,xn=40,Yt=2,Xt=24,je=3,Ft=2,yt=.4,Ct=16,ze=4,Z=15,Se=5,we=3,se=.02,Ge=.1,It=32,ut=90,bt=6,vt=4,ke=2,Sn=12,Mt=360,Ee=90,Bt=60,Rt=2,re=5,jt=.5,oe=.09,Ve=.05,gt=1,xt=10,ae=90,qe=2,Jt=4,le=180,pt=20,zt=24,ce=4,Te=3,Nt=.5,Pe=60,Ae=20,$t=27,Qt=65536,We=1e4;function Ce(s,h){return String.fromCharCode(s[h+4],s[h+5],s[h+6],s[h+7])}function Ie(s){let h=new DataView(s.buffer,s.byteOffset,s.byteLength),d=0;for(;s.length-d>=8;){let o=h.getUint32(d);if(o<8||d+o>Qt)return null;if(Ce(s,d)==="moof")return d+o;d+=o}return null}function Me(s,h,d,o){let a=[],u=d;for(;o-u>=8;){let _=h.getUint32(u);if(_<8||_>o-u)break;a.push({type:Ce(s,u),from:u+8,to:u+_}),u+=_}return a}function Xn(s){let h=Ie(s);if(h===null||h>s.length)return null;let d=new DataView(s.buffer,s.byteOffset,s.byteLength),o=Me(s,d,0,h).pop();if(!o||o.type!=="moof")return null;let a=Me(s,d,o.from,o.to).filter(k=>k.type==="traf")[0];if(!a)return null;let u=[],_=-1;for(let k of Me(s,d,a.from,a.to)){if(k.type!=="tfhd"&&k.type!=="trun")continue;let E=k.from;if(k.to-E<8)return null;let N=d.getUint32(E)&16777215;if(k.type==="tfhd"){let T=E+8;if(N&1&&(T+=8),N&2&&(T+=4),N&8&&(T+=4),N&16){if(T+4>k.to)return null;_=d.getUint32(T)}}else{let T=d.getUint32(E+4),M=((N&256?1:0)+(N&512?1:0)+(N&1024?1:0)+(N&2048?1:0))*4,$=E+8+(N&1?4:0)+(N&4?4:0);if(T>We-u.length||$+T*M>k.to||!(N&512)&&_<0)return null;for(let r=0;r<T;r++)u.push(N&512?d.getUint32($+(N&256?4:0)):_),$+=M}}return u}function wn(s,h,d,o){let a=[],u=0,_=0;for(let k=0;k<s.length;k++){let E=s[k];if(E>=0&&E<o.tiny){u++,_+=E;continue}u>=Ut&&u<=Wt&&_<=o.mean*u&&E>o.key&&a.push(h+k*d),u=0,_=0}return a}function Gt(s,h,d){let o=0,a=0;for(let E=s.length-1;E>=0&&s[E]<d.tiny;E--)o++,a+=s[E];let u=0,_=0;for(let E=1;E<s.length&&s[E]<d.tiny;E++)u++,_+=s[E];let k=s[0]<d.key/kt&&u<Ut&&s[1+u]>d.key;return{tail:o,tailBytes:a,head:k?u:-1,headBytes:_,frame:h}}function de(s,h,d,o){if(s.tail<1||h.head<0)return null;let a=s.tail+1+h.head;return a<Ut||a>Wt||s.tailBytes+h.headBytes>o.mean*(a-1)?null:d+(1+h.head)*h.frame}function Re(s,h){let d={time:s.time,end:s.time+s.duration,height:s.height,ends:[],edges:null};if(h===null)return d;let o=s.duration/h.length;return o>=ie&&o<=Et&&(d.ends=wn(h,s.time,o,ct[s.height]),d.edges=Gt(h,o,ct[s.height])),d}function He(s,h){let d=[];for(let a of s)d.push(...a.ends);if(!h)return d;let o=s.slice().sort((a,u)=>a.height-u.height||a.time-u.time);for(let a=1;a<o.length;a++){let u=o[a-1],_=o[a];if(u.height!==_.height||Math.abs(_.time-u.end)>dt||u.edges===null||_.edges===null)continue;let k=de(u.edges,_.edges,_.time,ct[_.height]);k!==null&&d.push(k)}return d}function Zt(s){let h=[];for(let o of s.slice().sort((a,u)=>a-u)){let a=h[h.length-1];a&&o-a[a.length-1]<=lt||(a&&o-a[a.length-1]<=Tt?a.push(o):h.push([o]))}let d=[];for(let o=0;o<h.length;o++){let a=h[o],u=h[o+1],_=d[d.length-1];_&&!(_.length>=Kt&&a[0]-_[_.length-1]<=ht)&&(_=null),_&&a.length>=Kt?_.push(...a):_&&u&&u.length>=Kt&&u[0]-a[a.length-1]<=ht?(_.push(...a,...u),o++):d.push(a)}return d.filter(o=>o.length>=Ht&&o[o.length-1]-o[0]>=vn).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function H(s,h){let d=h.filter(o=>o[0]<s[1]&&o[1]>s[1])[0];return d?[s[0],d[1]]:s}function nt(s,h){let d=h.filter(o=>o.first!==void 0&&o[0]<s[1]&&o[1]>s[0]).map(o=>o.first);return d.length>0?Math.max(s[0],Math.min.apply(null,d)):s[0]}function te(s,h){return h.filter(d=>d[0]<s[1]&&d[1]>s[1]).reduce((d,o)=>Math.max(d,o[1]),s[1])}function Ke(s,h,d){let o=d>0?h:h-At+1;if(o<0||o+At>s.length)return null;let a=s.slice(o,o+At);if(a.some(_=>_[1]===null))return null;let u=_=>_[2]===null||d>0&&_[2]<.5?_[1]:(_[1]+_[2])/2;return u(s[h])>=.5&&a.map(u).sort((_,k)=>_-k)[At>>1]>=wt}let Ot=s=>s[2]===null?s[1]:Math.max(s[1],s[2]);function he(s,h){let d=h.filter(N=>N[1]!==null&&N[0]>=s[0]&&N[0]<=s[1]),o=d.filter(N=>N[3]).map(N=>N[0]-s[0]).concat([1/0])[0],a=null;for(let N=h.findIndex(T=>T[0]>=s[0])-1;N>=0;N--){let T=Ke(h,N,-1);if(T===null)break;if(T){a=h[N+1][0];break}}let u=null,_=h.findIndex(N=>N[0]>s[0]),k=h.findIndex(N=>N[0]>s[1]),E=k>0?Ke(h,k,1):null;for(;E===!1;)E=Ke(h,++k,1);if(E){let N=$=>$>_&&h[$][1]!==null&&Ot(h[$])>=yt,T=1,M=-1;for(;;){if(N(k-1)){k--;continue}let $=0;for(let c=2;c<=Ft+2&&$===0;c++)k-c<=_||h.slice(k-c,k).some(p=>p[1]===null)||(Ot(h[k-c])>=(c>Ft+1?wt:.5)||c<=Ft+1&&N(k-c)&&N(k-c-1)&&h[k][0]-h[k-c-1][0]<=Ct)&&($=c);if($!==0){k-=$;continue}let r=T-- >0?Jn(h,k,_):k;if(r===k)break;M=k,k=r}M>=0&&h[k-1][1]===null&&(k=M),h[k-1][1]!==null&&(u=h[k-1][0])}return{from:a,to:u,gone:d.filter(N=>N[3]).length/Math.max(1,d.length),seen:d.length,away:o}}function Jn(s,h,d){let o=a=>s[a][1]!==null&&s[a+1][1]!==null&&s[a][3]&&s[a+1][3]&&Math.abs(s[a][1]-s[a+1][1])<=se&&s[a+1][0]-s[a][0]<=Se;for(let a=h-1;a>=Math.max(h-1-we,d+1);a--){if(s[a][1]===null)return h;let u=a;for(;u-1>d&&o(u-1);)u--;let _=a-u+1;if(_>Z||u-1===d&&o(d))return h;if(_>=ze&&s[u][1]>=Ge)return s[u-1][1]!==null?u:h}return h}function Ye(s){let h=[];for(let d of s.slice().sort((o,a)=>o-a))(h.length===0||d-h[h.length-1]>lt)&&h.push(d);return h}function Ne(s){for(let h of[1,2]){let d=s-h*jt,o=Math.round(d/re),a=d-o*re;if(o>=h&&o*re<=h*It&&a>=-oe&&a<=Ve)return!0}return!1}function Qn(s,h,d,o){let a=s[h][0],u=s[d][0],_=-1;for(;_+1<o.length&&o[_+1]<=a+gt;)_++;let k=o.findIndex(T=>T>u+xt);if(_<0||k<0||!o.some(T=>T>a+xt&&T<u+gt))return!1;for(let T=_+1;T<=k;T++)if(!Ne(o[T]-o[T-1]))return!1;let E=null,N=u;for(let T=d+1;T<s.length&&s[T][1]!==null&&s[T][3];T++)E===null&&(E=s[T][0]),N=s[T][0];return E!==null&&N-u>=Bt&&o.filter(T=>T>E+xt&&T<=N+gt).length>=Rt}function ue(s,h,d,o){let a=s.filter(T=>T[0]>=h&&T[0]<=d),u=Ye(o),_=0,k=null,E=null,N=()=>{k!==null&&a[E][0]-a[k][0]>_&&!Qn(a,k,E,u)&&(_=a[E][0]-a[k][0]),k=null};return a.forEach((T,M)=>{T[1]!==null&&(T[3]?N():(k===null&&(k=M),E=M))}),N(),_}function Zn(s,h,d,o){let a=T=>{let M=d.filter(r=>r[0]>=T&&r[1]!==null),$=0;for(;$<M.length&&Ot(M[$])>=yt;)$++;return $>0?M[$-1][0]+o:T};if(h.from===null)return a(s[0]);let u=d.filter(T=>T[0]<=s.first),_=u.some((T,M)=>M>=bt-1&&s.first-T[0]<=ut&&u.slice(M+1-bt,M+1).filter($=>Ot($)>=.5).length>=vt),k=d[u.length],E=k!==void 0&&Ot(k)>=yt,N=u.length;for(;_&&!E&&N>0&&u[N-1][1]!==null&&Ot(u[N-1])<yt;)N--;return N<u.length&&ue(u,h.from,u[N][0],[])<=It?a(Math.max(h.from,u[N][0])):a(Math.max(h.from,Ne(s[0]-s.first)?s.first:s[0]))}function ti(s,h,d,o,a,u){if(h.from===null)return d;let _=h.from,k=1;for(let E of o.filter(N=>N[0]>=h.from&&N[0]<=s.first))k=Ot(E)>=yt?k+1:0,k>=ke&&(E[0]-_<=Sn||(k-1)*a>It)&&(_=E[0]+a);return s.first-_>u?d:Math.min(d,_)}function ei(s,h,d,o,a,u,_){let k=[];for(let E of s){let N=u&&d!==null?he(E,d):null,T=N===null?null:a?Zn(E,N,d,o):E[0],M=N===null?null:en(N,o,a);if(N!==null&&tn(N)&&M!==null&&M>T){let $=M-T>1200?Math.min(M,E[1]):M;if($>T&&ue(d,T,M,[])<=It){let r=ti(E,N,T,d,o,_?Mt:Ee),c=s.some(p=>p[1]>=r-Tt&&p[1]<=T)||h.some(p=>p[1]>=r&&p[1]<=T)||ue(d.map(p=>[p[0],p[1],p[2],Ot(p)<wt]),r,T,[])>It;k.push(Object.assign([E[0],E[1]],{first:E.first,from:T,to:$,offered:c?T:r}))}}else{if(N!==null&&tn(N)&&M!==null)continue;h.some($=>$[0]<=E[0]&&E[1]<=$[1])&&k.push(E)}}return k}function Xe(s,h,d,o,a=[]){if(!o)return s;let u=he(s,h),_=en(u,d,!1);if(_===null)return s;let k=()=>_>s[0]&&ue(h,s[0],_,a)<=It,E=Object.assign([s[0],_],{first:s.first,placed:!0});return tn(u)?k()?E:null:ni(s,u,h,_,a)&&k()?E:s}function ni(s,h,d,o,a){if(h.gone<Pt)return!1;let u=d.filter(T=>T[0]>=s[0]&&T[0]<=o),_=u.findIndex(T=>T[1]!==null&&T[3]);if(_<1)return!1;let k=Ye(a),E=k.findIndex(T=>Math.abs(T-s.first)<=lt),N=k.findIndex(T=>T>u[_-1][0]+xt);if(E<0||N-E<je)return!1;for(let T=E+1;T<=N;T++)if(!Ne(k[T]-k[T-1]))return!1;return!0}function kn(s,h,d,o){let a=[],u=null,_=0,k=!1;for(let M=0;M<h.length;M++){let $=h[M];$[1]!==null&&$[3]?(u===null?(u=[$[0],$[0]],k=M>0&&h[M-1][1]!==null&&!h[M-1][3]):u[1]=$[0],_=0):u!==null&&++_>qe&&(k&&a.push(u),u=null,_=0)}u!==null&&k&&a.push(u);let E=s.slice().sort((M,$)=>M-$),N=(M,$)=>$.some(r=>M.first<r[1]&&M[1]>r.first),T=[];for(let M of a){if(M[1]-M[0]<ae||M[1]-M[0]>1200)continue;let $=[];for(let c of E)c<=M[0]-d||c>M[1]+pt||($.length===0||c-$[$.length-1]>lt)&&$.push(c);if($.length<Jt||$.some((c,p)=>p>0&&c-$[p-1]>le))continue;let r=Object.assign([$[1],$[$.length-2]],{first:$[0]});!N(r,o)&&!N(r,T)&&T.push(r)}return T}function Je(s,h,d,o,a){let u=a?kn(h,d,o,s).map(_=>Xe(_,d,o,!0,h)).filter(_=>_!==null&&_.placed):[];return s.map(_=>Xe(_,d,o,a,h)).filter(_=>_!==null).concat(u)}function Qe(s,h){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(s)||s.indexOf("<![CDATA[")!==-1)return null;let d=[],o=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,a=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=o.exec(s))!==null;){if(u[1].slice(-1)==="/")continue;a.lastIndex=o.lastIndex;let _=a.exec(s);if(_===null)return null;let k=s.slice(o.lastIndex,_.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(k!==""){let E=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(E===null)return null;d.push([h+Number(E[1])*3600+Number(E[2])*60+Number(E[3]),k])}o.lastIndex=a.lastIndex}return d}function pe(s,h){let d=h,o=[];for(let a of s)if(!(a.time+a.duration<=d)){if(!Array.isArray(a.cues)||!(a.duration>0)||!(a.time<=d+Nt)||a.cues.some(u=>!(u[0]>=a.time-Nt&&u[0]<=a.time+a.duration+Nt)))break;for(let u of a.cues)o.push(u);d=a.time+a.duration}return o.sort((a,u)=>a[0]-u[0]||a[1].length-u[1].length),{until:d,each:o}}function Ze(s){for(let h=1;h<s.length;h++){let d=s[h-1],o=s[h];if(d[1].length>=ce&&o[1].length>d[1].length&&o[1].indexOf(d[1])===0&&o[0]-d[0]<=Te)return d[0]}return null}function En(s,h,d,o){if(!d)return null;let a=he(Object.assign([s,s],{first:s}),h).to;if(a===null)return null;let u=a;if(o!==null){let _=pe(o===void 0?[]:o,s);if(!(_.until>=a+Te))return null;let k=Ze(_.each.filter(E=>E[0]>=s));if(k!==null&&k<a&&(u=k),ii(s,u-zt,h,_.each))return null}return u-zt>s?u-zt:null}function ii(s,h,d,o){let a=Math.min(h,s+Pe);if(a-s<Ae)return!1;let u=new Set(o.filter(E=>E[0]>=s&&E[0]<a).map(E=>E[0]+" "+E[1])).size,_=d.filter(E=>E[1]!==null&&E[0]>s&&E[0]<=a),k=_.filter(E=>E[1]>=yt).length;return u*60>=$t*(a-s)&&_.length>0&&k*5>=_.length*2}function tn(s){return s.seen>0&&s.gone>=Pt&&s.away<=Xt}function en(s,h,d){return s.to===null?null:s.to-(d?0:Yt*h)}function si(s){return s.channel&&s.strength>=xn}function nn(s,h){let d=[],o=[];for(let a of s.concat([[1/0,null,null,!1]])){if(a[1]!==null&&a[3]){o.push(a[0]);continue}o.length>=h&&d.push([o[0],o[o.length-1]]),o=[]}return d}return{runs:ot,captionBreaks:Gn,gone:qt,solid:xe,logoBreaks:fn,combine:Hn,track:mn,score:bn,alone:yn,seenIn:Kn,opens:Yn,markedBreaks:Be,merge:at,moofEnd:Ie,frameSizes:Xn,separatorEnds:wn,segmentBlacks:Re,blackEnds:He,separatedBreaks:Zt,reachSeparated:H,offeredFrom:nt,askedEnd:te,placed:he,recordingSeparated:ei,livePlaced:Xe,awaySeparated:kn,liveSeparated:Je,tail:En,cues:Qe,captions:pe,typed:Ze,away:nn,BLACKS:ct,PLAYED:W,SEP_WIDE_GAP_S:ht,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Gi(m){let it=z.LOGO_MAX_S+160,_t=it+120,rt=3,Ti=2e4,Fn=1e6,Pi=400,Bn=4096,Dt=Math.min.apply(null,Object.keys(z.BLACKS).map(Number)),jn=6,zn=2,ot=480,Gn=20,qt=8,xe=20,Fe=64,un=5,Vn=1,pn=8,fn=60,_n=4,gn=3e4,qn=4e3,Wn=60,Hn=z.LOGO_MAX_S,mn=150,yn=1e4,Kn=5*60*1e3,bn=10,Yn=2,Be=2e4,at=240,ct=135,W=0,Ut=null,Wt=!1,kt=null,dt=null,ie=[],Et=[],lt="none",Ht=null,vn=null,Tt=!1,ht=!1,Kt=[],Pt=new Map,wt=new Map,At=[],xn=0,Yt=new Map,Xt=[],je=0,Ft="none",yt=[],Ct=null,ze=[],Z=null,Se="none",we=-1/0,se=0,Ge=new Map,It=null,ut=new Map,bt=new Map,vt=new Map,ke=0,Sn=0,Mt=null,Ee=!1,Bt=null,Rt=!1,re=!1,jt="none",oe=[],Ve=0,gt=new Map,xt=new Map,ae=[],qe=[],Jt=0,le="",pt=!1,zt=[],ce=[],Te=-1/0,Nt=[],Pe=0,Ae=new Map,$t=[],Qt=null,We=0,Ce=[],Ie=0;function Me(r){let c=String(r).indexOf("?");return c<0?String(r):String(r).slice(0,c)}function Xn(r,c){try{let p=r&&r.contentId,b=!!m.isLive(),f=p?Me(p):null;kt=p||null;let S=c&&c.live_thumbnails_url;dt=b&&typeof S=="string"&&S.indexOf("https://")===0?S.replace(/\/+$/,""):null;let v=c&&c.tail_thumbnails_url;ht=dt===null&&b&&typeof v=="string"&&v.indexOf("https://")===0,ht&&(dt=v.replace(/\/+$/,"")),Rt=b&&!!(c&&c.separated_breaks===!0),re=!!(c&&c.edge_joined===!0);let w=!b&&!!(c&&c.recording)&&f!==null;if(vn=w?wn(c.sheets):null,Tt=(w||Rt)&&c.placed_breaks===!0,f!==null&&f===Ut&&b===Wt){w&&/^error/.test(lt)&&(Ht={url:kt,name:Ut,mine:W});return}W++,Ut=f,Wt=b,Mt=null,Ee=m.show(!1),ie=[],Et=[],lt=w?"waiting":"none",Xt=[],je=0,Ft="none",yt=[],Ct=null,ze=[],Kt=[],Pt=new Map,wt=new Map,At=[],Z=null,Se="none",we=-1/0,se=0,It=null,ut=new Map,bt=new Map,vt=new Map,jt=Rt?"waiting":"none",oe=[],Ve=0,gt=new Map,xt=new Map,ae=[],qe=[],Jt=0,le="",pt=!1,zt=[],ce=[],Te=-1/0,Nt=[],Pe=0,Ae=new Map,$t=[],Qt=null,We=0,Ce=[],Ie=0,Ht=w?{url:kt,name:Ut,mine:W}:null,xn=0}catch{lt="error"}}function wn(r){if(!r||typeof r!="object")return null;let{interval:c,first:p,last:b,across:f,urls:S}=r,v=w=>Number.isInteger(w)&&w>=0;return!(typeof c=="number"&&c>0&&c<=600)||!v(p)||!v(b)||p>b||!Number.isInteger(f)||f<1||f>100||!Array.isArray(S)||S.length===0||S.length>mn||!S.every(w=>typeof w=="string"&&w.indexOf("https://")===0)?null:{interval:c,first:p,last:b,across:f,urls:S.slice()}}function Gt(r,c,p){let b=new Array(r.length),f=0,S=async()=>{for(;f<r.length;){let w=f++;b[w]=await p(r[w],w)}},v=[];for(let w=0;w<Math.min(c,r.length);w++)v.push(S());return Promise.all(v).then(()=>b)}async function de(r,c){let p=new AbortController,b=setTimeout(()=>p.abort(),Be);try{let f=await fetch(r,{credentials:"omit",signal:p.signal});if(!f.ok)throw new Error("http "+f.status);if(c===void 0)return await f.text();let S=f.body.getReader(),v=new TextDecoder,w="",y=0;for(;;){let{done:A,value:C}=await S.read();if(A)return w+v.decode();if(y+=C.length,y>c)return p.abort(),null;w+=v.decode(C,{stream:!0})}}finally{clearTimeout(b)}}function Re(r,c,p){return new Promise(b=>{let f=new Image,S=setTimeout(()=>{f.onload=null,f.onerror=null,b(null)},Be);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(S);try{Bt===null&&(Bt=document.createElement("canvas")),(Bt.width!==c||Bt.height!==p)&&(Bt.width=c,Bt.height=p);let v=Bt.getContext("2d",{willReadFrequently:!0});v.drawImage(f,0,0,c,p),b(v.getImageData(0,0,c,p).data)}catch{b(null)}},f.onerror=()=>{clearTimeout(S),b(null)},f.src=r})}function He(r,c,p){let b=new Uint8Array(at*ct),f=0;for(let S=0;S<ct;S++){let v=(S*c+p)*4;for(let w=0;w<at;w++)b[f++]=r[v]*77+r[v+1]*150+r[v+2]*29>>8,v+=4}return b}function Zt(r){let c=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return c?Number(c[1]||0)*3600+Number(c[2]||0)*60+Number(c[3]||0):NaN}function H(r,c){let p=[];for(let b=r.firstElementChild;b;b=b.nextElementSibling)b.localName===c&&p.push(b);return p}function nt(r,c){let p=H(r,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),c).href:c}function te(r,c,p,b){let f=b||H(r,"Representation")[0];if(!f)return[];let S=H(r,"SegmentTemplate")[0]||H(f,"SegmentTemplate")[0],v=S&&S.getAttribute("media");if(!v)return[];let w=Number(S.getAttribute("timescale")||1),y=Number(S.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(v))return[];let A=(F,B,V)=>F.replace(new RegExp("\\$"+B+"(?:%0(\\d{1,2})d)?\\$","g"),(Y,et)=>et?String(V).padStart(Number(et),"0"):String(V)),C=(F,B)=>new URL(A(A(v.split("$RepresentationID$").join(f.getAttribute("id")),"Time",F),"Number",B),c).href,L=[],D=H(S,"SegmentTimeline")[0];if(D){let F=0,B=Number(S.getAttribute("startNumber")||1),V=H(D,"S");for(let Y=0;Y<V.length;Y++){let et=V[Y];et.getAttribute("t")!==null&&(F=Number(et.getAttribute("t")));let ft=Number(et.getAttribute("d")),fe=Number(et.getAttribute("r")||0);if(!(ft>0))return[];if(fe<0){let sn=Y+1<V.length?V[Y+1].getAttribute("t"):null,Ji=sn!==null?Number(sn):p*w+y;fe=Math.ceil((Ji-F)/ft)-1}if(!(fe>=0))return[];for(let sn=0;sn<=fe;sn++)if(L.push({time:(F-y)/w,duration:ft/w,url:C(F,B)}),F+=ft,B++,L.length>yn)return[]}return L}let I=Number(S.getAttribute("duration"))/w,O=Number(S.getAttribute("startNumber")||1);if(!(I>0))return[];let U=0;S.getAttribute("eptDelta")!==null?U=Number(S.getAttribute("eptDelta"))/w:U=(O-1)*I-y/w,U<0&&-U<I||(U=0);let G=S.getAttribute("endNumber")!==null?Number(S.getAttribute("endNumber")):O+Math.ceil((p-U)/I)-1;if(!(G>=O)||G-O+1>yn)return[];for(let F=O;F<=G;F++)L.push({time:(F-O)*I+U,duration:I,url:C("",F)});return L}function Ke(r){for(let c of H(r,"AdaptationSet")){if(c.getAttribute("contentType")!=="video"&&!/^video\//.test(c.getAttribute("mimeType")||""))continue;let p=H(c,"Representation")[0],b=H(c,"SegmentTemplate")[0]||p&&H(p,"SegmentTemplate")[0];if(!b)continue;let f=Number(b.getAttribute("presentationTimeOffset")||0)/Number(b.getAttribute("timescale")||1);return f>0&&isFinite(f)?f:0}return 0}async function Ot(r,c){if(r.length===0)return null;let p=/<p\b[^<>]*>/g,b=0,f=await Gt(r,4,async S=>{if(c!==W||b*20>r.length)return!0;try{let v=await de(S.url,Fn).catch(()=>de(S.url,Fn));if(v===null)throw new Error("too long");for(p.lastIndex=0;p.exec(v)!==null;){let w=v.indexOf("</p>",p.lastIndex);if(w<0)break;if(v.slice(p.lastIndex,w).replace(/<[^<>]*>/g,"").trim()!=="")return!0;p.lastIndex=w+4}return!1}catch{return b++,!0}});if(c!==W)throw new Error("superseded");if(b*20>f.length)throw new Error("captions unread");return z.captionBreaks(f,r[0].time,r[0].duration)}async function he(r,c,p,b,f,S,v){if(r.length===0||r.length>mn||p!==1||!(c>0))return null;let w=c,y=r[0].duration/w,A=z.track(r.length*w,at,ct),C=async B=>(await Gt(B,1,async Y=>{if(f!==W)return!1;let et=await Re(r[Y].url,c*at,ct);if(et===null&&f===W&&(et=await Re(r[Y].url,c*at,ct)),et===null)return!1;for(let ft=0;ft<w;ft++)S(Y*w+ft)&&A.add(Y*w+ft,He(et,c*at,ft*at));return!0})).every(Y=>Y),L=r.map((B,V)=>V).filter(B=>Array.from({length:w},(V,Y)=>B*w+Y).some(S));if(!await C(v?L:L.filter(B=>B%2===0)))throw new Error("thumbnails unread");let D=A.gone();if(D===null)return null;let I=B=>{if(B<0||B>=r.length)return!1;for(let V=B*w;V<(B+1)*w;V++)if(D[V])return!0;return!1};if(!v&&!await C(L.filter(B=>B%2===1&&(I(B-1)||I(B+1)))))throw new Error("thumbnails unread");let O=A.pictures();if(O===null)return null;let U=[];O.each.forEach((B,V)=>{let Y=r[0].time+V*y;Y>=0&&Y<=b&&U.push(B===null?[Y,null,null,!1]:[Y,B[0],B[1],B[2]])});let G=Math.max(0,y-4);return{breaks:(A.breaks(r[0].time,y)||[]).map(B=>[B[0],B[1]-G]).filter(B=>B[1]>B[0]),pictures:U,step:y,strong:O.strong,channel:O.channel}}async function Jn(r,c,p){if(Yt.has(c)){let b=Yt.get(c);ie=b.breaks,Et=b.blacks===null?[]:Ne(b),lt="known",b.blacks===null&&await Ye(b,p);return}lt="searching";try{let b=new DOMParser().parseFromString(await de(r),"application/xml").documentElement,f=b?H(b,"Period"):[],S=b?Zt(b.getAttribute("mediaPresentationDuration")):NaN;if(b&&(b.getAttribute("type")==="dynamic"||!(S>0)))throw new Error("not whole yet");if(!b||f.length!==1){p===W&&(lt="not a recording");return}let v=nt(f[0],nt(b,r)),w=null,y=null,A=!1;for(let O of H(f[0],"AdaptationSet")){let U=H(O,"Representation")[0],G=O.getAttribute("mimeType")||U&&U.getAttribute("mimeType")||"",F=O.getAttribute("contentType")||G.split("/")[0];if(F==="text"&&w===null)w=await Ot(te(O,v,S),p);else if(F==="image"&&!A){A=!0;let B=H(O,"EssentialProperty").concat(U?H(U,"EssentialProperty"):[]).filter(Y=>/thumbnail_tile$/.test(Y.getAttribute("schemeIdUri")||""))[0],V=/^(\d+)x(\d+)$/.exec(B&&B.getAttribute("value")||"");V&&(y=await he(te(O,v,S),Number(V[1]),Number(V[2]),S,p,()=>!0,Tt))}if(p!==W)return}let C=A?null:vn;if(C!==null){let O=Ke(f[0]),U=C.urls.map((G,F)=>({time:F*C.across*C.interval-O,duration:C.across*C.interval,url:G}));if(y=await he(U,C.across,1,S,p,G=>G>=C.first&&G<=C.last,!0),p!==W)return}let L=y===null?null:y.breaks,D=z.combine(w,L).filter(O=>O[0]>0&&O[1]<S),I={breaks:D,blacks:null,pictures:y&&y.pictures,step:y&&y.step,strong:!!y&&y.strong,channel:!!y&&y.channel,period:f[0],base:v,total:S};if(Yt.set(c,I),Yt.size>20&&Yt.delete(Yt.keys().next().value),p!==W)return;ie=D,lt="found "+D.length+" (captions "+(w===null?"none":w.length)+", logo "+(L===null?"none":L.length)+(C!==null?" from sheets":"")+")",await Ye(I,p)}catch(b){p===W&&(lt="error: "+String(b&&b.message).slice(0,40),setTimeout(()=>{p===W&&/^error/.test(lt)&&(Ht={url:r,name:c,mine:p})},Kn*2**Math.min(xn++,12)))}}async function Ye(r,c){let p=r.breaks.concat(Tt&&r.pictures!==null?z.away(r.pictures,Yn):[]);if(p.length===0){r.blacks=[];return}let b=await Qn(r.period,r.base,r.total,p,c);b!==null&&(r.blacks=b,c===W&&(Et=Ne(r),jt+=", breaks "+Et.length+" (placed "+Et.filter(f=>f.to!==void 0).length+")"))}function Ne(r){return z.recordingSeparated(r.blacks,r.breaks,r.pictures,r.step,r.strong,Tt,r.channel)}async function Qn(r,c,p,b,f){let S=[];Qe(r).forEach((I,O)=>{for(let U of te(I.set,nt(I.rep,nt(I.set,c)),p,I.rep))S.push({time:U.time,duration:U.duration,url:U.url,height:O})});let v=new Map,w=z.SEP_WIDE_GAP_S,y=b.map(I=>[Math.max(0,I[0]-w),Math.min(p,I[1]+w)]),A=()=>z.blackEnds(Array.from(v.values()).filter(I=>typeof I!="string"),re);for(;;){let I=[];S.forEach((U,G)=>{!v.has(G)&&(!pt||U.height===Dt)&&y.some(F=>U.time+U.duration>F[0]&&U.time<F[1])&&I.push(G)});for(let U=0;U<rt&&I.length>0;U++){let G=await Gt(I,pt?zn:jn,B=>f===W?Ze(S[B]):"stopped");if(f!==W)return null;let F=await En(I.map(B=>S[B]),G);if(f!==W)return null;if(F){pt=!0,I=I.filter(B=>S[B].height===Dt),U=-1;continue}I.forEach((B,V)=>v.set(B,G[V])),I=I.filter((B,V)=>typeof G[V]=="string")}let O=ue(y,A(),0,p);if(O.every((U,G)=>U[0]===y[G][0]&&U[1]===y[G][1]))break;y=O}let C=Array.from(v.entries()).filter(([I])=>!pt||S[I].height===Dt);if(C.length===0)return null;let L=C.filter(([,I])=>typeof I=="string").length,D=A();return jt="segments "+C.length+(pt?" whole "+Dt+"p":"")+", blacks "+D.length+(L>0?", failed "+L:""),L*bn>C.length?null:z.separatedBreaks(D)}function ue(r,c,p,b){let f=z.SEP_WIDE_GAP_S,S=v=>c.some(w=>w>v-f&&w<v+f);return r.map(v=>[v[0]>p&&S(v[0])?Math.max(p,v[0]-f):v[0],v[1]<b&&S(v[1])?Math.min(b,v[1]+f):v[1]])}function Zn(r,c,p,b,f){let S=z.SEP_WIDE_GAP_S,v=r.slice();b?v.push([p-ot,p+S]):c===null&&!f&&v.push([p-ot,p+ot]);for(let y of c||[])v.some(A=>y>=A[0]&&y<=A[1])||v.push([y-S,y+S]);v.sort((y,A)=>y[0]-A[0]);let w=[];for(let y of v){let A=w[w.length-1];A&&y[0]<=A[1]?A[1]=Math.max(A[1],y[1]):w.push([y[0],y[1]])}return w.filter(y=>y[1]>=p-2*ot)}async function ti(r){try{let c=new DOMParser().parseFromString(await de(kt),"application/xml").documentElement;if(!c||r!==W)return;let p=Date.parse(c.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){Ft="no start time";return}let b=H(c,"Period"),f=b.map(w=>Zt(w.getAttribute("start"))),S=null,v=b.map((w,y)=>{let A=isFinite(f[y])?p+f[y]:S!==null?S:p,C=Zt(w.getAttribute("duration")),L=isFinite(C)?A+C:y+1<f.length&&isFinite(f[y+1])?p+f[y+1]:null,D=H(w,"EventStream").filter(O=>(O.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),I=[];for(let O of D){let U=Number(O.getAttribute("timescale")||1),G=Number(O.getAttribute("presentationTimeOffset")||0);for(let F of H(O,"Event")){let B=z.opens(new XMLSerializer().serializeToString(F));if(B===null)continue;let V=Number(F.getAttribute("duration")||0)/U;I.push({at:A+(Number(F.getAttribute("presentationTime")||0)-G)/U,duration:V>0?V:null,opens:B})}}return S=L,{start:A,end:L,marks:I,signalled:D.length>0}});Xt=z.markedBreaks(v),Ft="periods "+b.length+", breaks "+Xt.length,ht&&(Kt=ei(c,p)),Rt&&(oe=ni(c,p),Ae=kn(c,p,oe),Ve=Date.now()/1e3,Nt=Nt.filter(w=>{let y=Ae.get(w.name);return y&&en(y,w.sizes),!y}))}catch(c){r===W&&(Ft="error: "+String(c&&c.message).slice(0,40))}}function ei(r,c){let p=[],b=Date.now()/1e3,f=nt(r,kt);for(let S of H(r,"Period")){let v=c+(Zt(S.getAttribute("start"))||0),w=H(S,"AdaptationSet").filter(I=>I.getAttribute("contentType")==="text"),y=w.filter(I=>H(I,"Role").some(O=>O.getAttribute("value")==="caption"))[0]||w[w.length-1],A=y&&H(y,"Representation")[0],C=A&&(H(y,"SegmentTemplate")[0]||H(A,"SegmentTemplate")[0]);if(!C||!H(C,"SegmentTimeline")[0])continue;let L=v-Number(C.getAttribute("presentationTimeOffset")||0)/Number(C.getAttribute("timescale")||1),D=nt(A,nt(y,nt(S,f)));for(let I of te(y,D,b-v,A)){let O=v+I.time;p.push({time:O,duration:I.duration,url:I.url,origin:L,key:Math.round(O*100)})}}return p}async function Xe(r,c,p){let b=Kt.filter(v=>v.time<c&&v.time+v.duration>r).slice(0,Pi),f=b.filter(v=>!Pt.has(v.key)&&(wt.get(v.key)||0)<rt);if(await Gt(f,4,async v=>{if(p===W)try{let w=await de(v.url,Ti);if(p!==W)return;let y=w===null?null:z.cues(w,v.origin);if(y===null)throw new Error("not a caption segment");Pt.set(v.key,y),wt.delete(v.key)}catch{p===W&&wt.set(v.key,(wt.get(v.key)||0)+1)}}),p!==W)return[];let S=(r-_t)*100;for(let v of Array.from(Pt.keys()))v<S&&Pt.delete(v);for(let v of Array.from(wt.keys()))v<S&&wt.delete(v);return b.map(v=>({time:v.time,duration:v.duration,cues:Pt.has(v.key)?Pt.get(v.key):null}))}function ni(r,c){let p=[],b=Date.now()/1e3,f=nt(r,kt);for(let S of H(r,"Period")){let v=c+(Zt(S.getAttribute("start"))||0);Qe(S).forEach((w,y)=>{let A=H(w.set,"SegmentTemplate")[0]||H(w.rep,"SegmentTemplate")[0];if(!A||!H(A,"SegmentTimeline")[0])return;let C=nt(w.rep,nt(w.set,nt(S,f)));for(let L of te(w.set,C,b-v,w.rep)){let D=v+L.time;p.push({time:D,duration:L.duration,url:L.url,height:y,key:y+" "+D})}})}return p}function kn(r,c,p){let b=new Map(p.map(v=>[Je(v.url),v])),f=Date.now()/1e3,S=nt(r,kt);for(let v of H(r,"Period")){let w=c+(Zt(v.getAttribute("start"))||0),y=new Set(Array.from(Qe(v).values()).map(A=>A.rep));for(let A of H(v,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let C of H(A,"Representation")){let L=Number(C.getAttribute("height")||A.getAttribute("height"));if(!z.PLAYED[L]||y.has(C))continue;let D=H(A,"SegmentTemplate")[0]||H(C,"SegmentTemplate")[0];if(!D||!H(D,"SegmentTimeline")[0])continue;let I=nt(C,nt(A,nt(v,S)));for(let O of te(A,I,f-w,C))b.set(Je(O.url),{time:w+O.time,duration:O.duration,height:L})}}return b}function Je(r){let c=Me(r);return c.slice(c.lastIndexOf("/")+1)}function Qe(r){let c=new Map;for(let p of H(r,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let b of H(p,"Representation")){let f=Number(b.getAttribute("bandwidth")),S=Number(b.getAttribute("height")||p.getAttribute("height"));if(!(f>0)||!z.BLACKS[S])continue;let v=c.get(S);(!v||f<Number(v.rep.getAttribute("bandwidth")))&&c.set(S,{set:p,rep:b})}return c}async function pe(r,c){let p=new AbortController,b=setTimeout(()=>p.abort(),Be);try{let f={credentials:"omit",signal:p.signal};c!==null&&(f.headers={Range:"bytes=0-"+(c-1)});let S=await fetch(r,f);if(!S.ok)return"http "+S.status;let v=new Uint8Array(await S.arrayBuffer());return c!==null&&v.length>c?v.subarray(0,c):v}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(b)}}async function Ze(r){let c=await pe(r.url,pt?null:Bn);if(typeof c=="string")return c;let p=z.moofEnd(c);if(p===null)return"no header";if(p>c.length&&(c=await pe(r.url,p)),typeof c=="string")return c;let b=z.frameSizes(c);return b===null||b.length===0?"no frames":z.segmentBlacks(r,b)}async function En(r,c){if(pt||r.length===0||!c.every(S=>S==="TypeError"))return!1;let p=r.filter(S=>S.height===Dt).pop(),b=p?await pe(p.url,null):"none",f=typeof b=="string"?b:await pe(p.url,Bn);return typeof b!="string"&&f==="TypeError"}function ii(r){if(r===void 0)return!1;let c=r.times-rt;return c<0||c<_n&&Date.now()/1e3-r.at>=fn*2**c}function tn(r,c){try{if(!Rt||!c)return;let p=z.frameSizes(c instanceof Uint8Array?c:new Uint8Array(c));if(p===null||p.length===0)return;let b=Je(r),f=Ae.get(b);f?en(f,p):(Nt.push({name:b,sizes:p}),Nt.length>Fe&&Nt.shift())}catch{}}function en(r,c){for(let f of z.separatorEnds(c,r.time,r.duration/c.length,z.PLAYED[r.height]))zt.push(f);let p=[];for(let f of ce.concat([[r.time,r.time+r.duration]]).sort((S,v)=>S[0]-v[0])){let S=p[p.length-1];S&&f[0]<=S[1]+.1?S[1]=Math.max(S[1],f[1]):p.push([f[0],f[1]])}Te=r.time,Pe++;let b=Te-2*ot;zt=zt.filter(f=>f>=b),ce=p.filter(f=>f[1]>=b).map(f=>[Math.max(f[0],b),f[1]])}async function si(r,c,p,b,f){let S=r-ot,w=oe.reduce((F,B)=>Math.max(F,B.time+B.duration),-1/0)+(Date.now()/1e3-Ve)-pn,y=Math.min(c-Vn,w,r+ot),A=p,C=Qt===null||r<Qt-un||r>Qt+(A-We)+un,L=ce.some(F=>F[0]<=r&&F[1]>=r+Gn),D=b.some(F=>F[0]<=r-qt&&F[1]>=r-qt),I=C&&(Qt===null||!(L&&D));Qt=r,We=A,I&&(Ie=A),$t=Zn($t,L?zt:null,r,I,A-Ie<xe);let O=()=>z.blackEnds(Array.from(gt.values()),re),U=new Set;for(;;){let F=oe.filter(V=>(!pt||V.height===Dt)&&V.time+V.duration>S&&V.time<y&&!U.has(V.key)&&$t.some(Y=>V.time+V.duration>Y[0]&&V.time<Y[1])&&(!gt.has(V.key)||ii(xt.get(V.key))));if(F.forEach(V=>U.add(V.key)),F.length>0){let V=await Gt(F,pt?zn:jn,Ze);if(f!==W)return;let Y=await En(F,V);if(f!==W)return;if(Y){pt=!0,Jt+=F.length,le="TypeError",jt="segments "+gt.size+", whole "+Dt+"p next, failed "+Jt+" ("+le+")";return}F.forEach((et,ft)=>{let fe=typeof V[ft]=="string";fe?(xt.set(et.key,{times:(xt.has(et.key)?xt.get(et.key).times:0)+1,at:Date.now()/1e3}),Jt++,le=V[ft]):xt.delete(et.key),gt.set(et.key,fe?z.segmentBlacks(et,null):V[ft])})}let B=ue($t,O(),S,y);if(B.every((V,Y)=>V[0]===$t[Y][0]&&V[1]===$t[Y][1]))break;$t=B}for(let F of Array.from(gt.keys()))gt.get(F).time>=r-2*ot||(gt.delete(F),xt.delete(F));let G=O();ae=z.separatedBreaks(G),qe=G,jt="segments "+gt.size+(pt?" whole "+Dt+"p":"")+", blacks "+G.length+", breaks "+ae.length+(Jt>0?", failed "+Jt+" ("+le+")":"")+(Pe>0?", played "+Pe:"")}async function nn(r,c,p){let b=[];for(let w=r;w<=c;w+=4)(!ut.has(w)||vt.has(w)&&vt.get(w)<rt)&&b.push(w);if(b.length===0)return;let f=Z,S=dt,v=await Gt(b,4,async w=>{if(p!==W)return null;let y=await Re(S+"/"+w,at,ct);if(y===null)return null;let A=He(y,at,0);return[z.score(f,A),f.lower?z.score(f.lower,A):null]});p!==W||f!==Z||b.forEach((w,y)=>{v[y]===null?vt.set(w,(vt.get(w)||0)+1):vt.delete(w),ut.set(w,v[y]===null?f.usual:v[y][0]),f.lower&&bt.set(w,v[y]===null?f.lower.usual:v[y][1])})}async function s(r,c){let p=dt;return(await Gt(r,4,async b=>{if(c!==W)return null;let f=await Re(p+"/"+b,at,ct);return f===null?null:He(f,at,0)})).filter(b=>b!==null)}function h(r){if(r.length===0)return null;let c=z.track(r.length,at,ct);return r.forEach((p,b)=>c.add(b,p)),c.logo()}async function d(r,c,p){let b=[];for(let w=r-1200;w<=Math.min(c,r+1200);w+=28)b.push(w);let f=await s(b,p);if(p!==W)return;if(f.length===0){o(r);return}let S=h(f);S!==null&&S.channel&&Ge.set(dt,z.alone(S));let v=null;if(S===null){let w=Ge.get(dt);if(w&&z.seenIn(w,f,.4))v=w;else if(It!==dt){let y=await a(r,p);if(p!==W)return;y!==null&&(Ge.set(dt,y),z.seenIn(y,f,.4)&&(v=y))}}we=r,Z=v||S,ut=new Map,bt=new Map,vt=new Map,Se=Z===null?"none in "+f.length+" pictures":"strength "+Math.round(Z.strength)+(Z.lower?", lower one "+Math.round(Z.lower.strength):"")+(v!==null?", kept":""),Z===null?o(r):se=0}function o(r){we=r-900+Math.min(900,120*2**se),120*2**se<900&&se++}async function a(r,c){let p=null;for(let b=0;b<3;b++){let f=r-1200-b*2*1200,S=[];for(let y=f-2*1200;y<f;y+=28)S.push(y);let v=await s(S,c);if(c!==W)return null;if(v.length===0){if(b===0)return null;break}let w=h(v);if(w!==null&&w.channel){p=z.alone(w);break}}return It=dt,p}function u(r){let c=r;for(;ut.has(c-4);)c-=4;let p=[],b=[];for(let S=c;ut.has(S);S+=4)p.push(ut.get(S)),Z.lower&&b.push(bt.has(S)?bt.get(S):Z.lower.usual);let f=p.map(()=>!0);return{first:c,gone:z.gone(p,Z.usual,f),lowerGone:Z.lower?z.gone(b,Z.lower.usual,f):null}}async function _(r,c,p,b=!0){let f=Math.floor(r/4)*4,S=Math.floor((c-12)/4)*4;if(f>S)return;let v=Math.abs(f-we),w=yt.some(A=>A[0]<=f&&f<=A[1])&&v<=900+z.LOGO_MAX_S;if(v>900&&!w&&await d(f,S,p),Z===null||p!==W)return;await nn(f-64,Math.min(S,f+88),p);for(let A=0;A<4;A++){if(p!==W||!ut.has(f))return;let C=u(f),L=C.gone.length,D=C.first+L*4,I=z.runs(z.solid(C.gone),z.BRIDGE).concat(C.lowerGone?z.runs(z.solid(C.lowerGone),z.BRIDGE):[]),O=I.some(F=>F[1]+z.AROUND>=L&&(L-F[0])*4<=it),U=(f-C.first)/4,G=I.some(F=>F[0]<z.AROUND&&F[1]>=U&&(F[1]+1)*4<=it);if(O&&D<=S)await nn(D,Math.min(S,D+120),p);else if(b&&G&&C.first>f-it)await nn(C.first-120,C.first-4,p);else break}if(p!==W||Z===null||!ut.has(f))return;let y=u(f);if(yt=ht?[]:z.logoBreaks(y.gone,y.first,4,y.lowerGone),Tt||ht){let A=y.gone.map((C,L)=>{let D=y.first+L*4;if(vt.has(D))return[D,null,null,!1];let I=Z.lower&&bt.has(D)?bt.get(D)/Z.lower.usual:null;return[D,ut.get(D)/Z.usual,I,C]});if(ht){let C=Z.channel&&A.length>0?await Xe(A[0][0],A[A.length-1][0],p):[];if(p!==W)return;At=C}Ct={channel:Z.channel,each:A}}for(let A of Array.from(ut.keys()))A<f-_t&&ut.delete(A);for(let A of Array.from(bt.keys()))A<f-_t&&bt.delete(A);for(let A of Array.from(vt.keys()))A<f-_t&&vt.delete(A)}function k(r){let c=Xt.filter(p=>p[0]<=r+Wn).pop();return c&&r<c[1]+Hn?c[1]:null}function E(){let r=m.liveRange(),c=m.currentTime();if(!r||typeof c!="number"||!isFinite(c)||!isFinite(r.end))return null;let p=m.absoluteTime(c),b=m.absoluteTime(r.end),f=Date.now()/1e3;return typeof p!="number"||typeof b!="number"||!(p>f-86400&&p<f+600)||!(b>=p)?null:{at:p,end:b,wall:f}}async function N(r){if(ke!==r){ke=r;try{let c=E(),p=Ce;if(Ce=ce,c===null)return;let b=c.end-c.at>60;if((b||Rt)&&Date.now()-je>=gn&&kt&&(je=Date.now(),await ti(r)),!b)return;if(Rt&&r===W&&await si(c.at,c.end,c.wall,p,r),dt!==null&&r===W){let f=ht?k(c.at):c.at;f!==null&&await _(f,c.end,r,!ht)}}catch(c){Se="error: "+String(c&&c.message).slice(0,40)}finally{ke===r&&(ke=0)}}}function T(){let r=null;try{let c=m.state();if(Ut!==null&&(c==="playing"||c==="paused")){let p=m.currentTime();if(Ht!==null&&c==="playing"){let f=Ht;Ht=null,f.mine===W&&Jn(f.url,f.name,f.mine)}let b=f=>[f[0],f[1]-32];if(Wt){if(!m.joining()){let f=E();if(f!==null){let S=I=>f.at>=I[0]&&f.at<I[1]-1&&I[1]<=f.end-2,v=Tt&&Ct!==null?z.liveSeparated(ae,qe,Ct.each,4,Ct.channel):ae;ze=v.filter(I=>I.placed).map(I=>[Math.round(I[0]),Math.round(I[1])]);let w=v.filter(I=>I.placed),y=yt.map(I=>[z.offeredFrom(I,v),z.reachSeparated(b(I),w)[1]]),A=v.filter(S)[0],C=y.filter(I=>I[1]<=f.end-2),L=I=>{let O=ht&&Ct!==null?z.tail(I[1],Ct.each,Ct.channel,At):null;return O===null?I:z.reachSeparated([I[0],O],Xt)},D=Xt.map(L).filter(S)[0]||A&&[A[0],A.placed?A[1]:z.askedEnd(A,C)]||y.filter(S)[0];if(D){let I=m.mediaTime(D[1]);typeof I=="number"&&isFinite(I)&&I>p&&(r=I)}}Date.now()-Sn>=qn&&(Sn=Date.now(),N(W))}}else{let f=C=>p>=C[0]&&p<C[1]-1,S=Et.map(C=>C.to===void 0?C:Object.assign([C.offered,C.to],{first:C.first,placed:!0})),v=C=>[C[0],S.filter(L=>L.placed&&L[0]<C[1]&&L[1]>C[0]).reduce((L,D)=>Math.min(L,D[1]),C[1])],w=S.filter(f)[0],y=ie.map(C=>v([z.offeredFrom(C,S),z.reachSeparated(b(C),S.filter(L=>L.placed))[1]])),A=w?[w[0],w.placed?w[1]:z.askedEnd(w,y)]:y.filter(f)[0];A&&(r=A[1])}}}catch{r=null}Mt=r,Ee=m.show(Mt!==null)}function M(){if(Mt===null||!Ee)return!1;let r=Mt;return Mt=null,Ee=m.show(!1),m.seek(r),!0}function $(){let r={live:Wt,offered:Mt!==null,skip_to:Mt};if(Wt){r.marked=Ft,r.logo=dt===null?"no pictures":Se,r.found=yt.length,Rt&&(r.separators=jt),Tt&&(r.placed=ze),ht&&(r.captions="segments "+Kt.length+", read "+At.filter(c=>c.cues!==null).length+" of "+At.length);try{let c=E();r.clock=c===null?"none":Math.round(Date.now()/1e3-c.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=lt,r.breaks=ie.map(c=>[Math.round(c[0]),Math.round(c[1])]),r.separators=jt,r.separated=Et.map(c=>[Math.round(c[0]),Math.round(c[1])]),r.placed=Et.filter(c=>c.to!==void 0).map(c=>[Math.round(c.from),Math.round(c.to)]);return r}return{load:Xn,tick:T,skip:M,report:$,played:tn}}var cs=new Set([16,33]),ds=new Set([23,24,35,112]),On=15;function vi(m){return Math.max(0,m.getCurrentLiveLatency()-m.getTargetLiveDelay())||0}var $n=class{constructor({mediaId:t,shown:e,list:n,reload:i,waiting:l,giveUp:g}){Object.assign(this,{mediaId:t,shown:e,list:n,_reload:i,_waiting:l,_giveUp:g}),this.start=void 0,this.paused=!1,this._tries=0,this._held=0,this._onPlay=()=>this.paused=!1,this._onPause=()=>{this._begun&&this._video.readyState>0&&(this.paused=!0)},this._onSeeking=()=>{!this._ready||!this._video.readyState||(this._notePlace(),this._still=0)}}watch(t,e){this.drop(),Object.assign(this,{_player:t,_video:e}),this._failure=null,this._gaveUp=!1,this._ready=!1,this._begun=!1,this._bringing=!1,this._last=null,this._still=0,e.addEventListener("play",this._onPlay),e.addEventListener("pause",this._onPause),e.addEventListener("seeking",this._onSeeking),this.resume()}drop(){this.hold(),this._video?.removeEventListener("play",this._onPlay),this._video?.removeEventListener("pause",this._onPause),this._video?.removeEventListener("seeking",this._onSeeking)}hold(){clearInterval(this._interval),clearTimeout(this._timer),this._interval=this._timer=null}resume(){this.hold(),!(!this._video||this._gaveUp)&&(this._interval=setInterval(()=>this._look(),1e3))}failed(t){let{code:e,message:n}=t||{};cs.has(e)||(this._failure=n||"Erreur de lecture",this._outlived=0,ds.has(e)&&this._stop())}_look(){let{currentTime:t,paused:e,readyState:n,seeking:i,ended:l}=this._video;if(l)return;this._ready||=n>1;let g=n>1&&t!==this._last;(g||n>1&&e)&&this._notePlace(),g&&!e&&!i&&t>this._last&&this._last!==null&&(this._begun=!0,this._held++,this._failure&&++this._outlived>90&&(this._failure=null),this._bringing&&!this._asking&&this._goesOn()),this._still=g?0:this._still+1,this._last=t;let x=e?this._bringing||n<(this._begun?1:2):this._still>=3;this._failure&&x&&!this._timer&&!this._asking&&this._bringBack()}_notePlace(){let t=this._player;if(!t.isDynamic())this.start=t.time();else if(vi(t)<=On)this.start=NaN;else{let e=t.timeAsUTC();Number.isFinite(e)&&(this.start=`posix:${e}`)}}_goesOn(){clearTimeout(this._timer),this._timer=null,this._bringing=!1,this._waiting(!1)}_bringBack(){if(this._held>60&&(this._tries=0),this._held=0,this._tries>=5){this._stop();return}let t=this._tries?2e3<<this._tries-1:0;this._tries++,this._bringing=!0,console.warn(`[Molotov Panel] Playback failed, try ${this._tries} in ${t} ms:`,this._failure),this._waiting(!0),this._timer=setTimeout(async()=>{this._timer=null,this._asking=!0;try{await this._reload()&&(this._failure=null)}catch(e){this._failure=e.message||this._failure}this._asking=!1},t)}get failing(){return!!this._failure}_stop(){this.hold(),this._gaveUp=!0,this._giveUp(this._failure)}};var Vi="molotov_tracks",qi={description:"audiodescription",caption:"malentendants"},Ln={};function Wi(m){return(m.roles||[]).find(t=>t in qi)}function xi(m,t){Ln={...Hi(),[m]:t?{lang:t.lang,role:Wi(t)??t.roles?.[0]}:{off:!0}};try{localStorage.setItem(Vi,JSON.stringify(Ln))}catch{}}function Dn(m){return Hi()[m]}function Hi(){try{return JSON.parse(localStorage.getItem(Vi))||Ln}catch{return Ln}}function Si(m){let t=Wi(m);return t?` (${qi[t]})`:""}var De=class{constructor(){this.next=null,this._forget()}_forget(){this.left=null,this.refused=!1,this._isTaken=!1,this._from=null,this._at=null}tick(t,e,n,i){if(!t)return this.left=null,!1;let l=e>=t.at;if((!l||t.media_id!==this.next?.media_id)&&this._forget(),this.next=t,!l)return!1;(this._from===null||Math.abs(e-this._at)>5)&&(this._from=e),this._at=e;let g=Math.min(this._from+t.wait,(n||1/0)-2.5),x=!this.refused&&!this._isTaken;return this.left=x?Math.max(i?1:0,Math.ceil(g-e)):null,this._isTaken||=this.left===0,this.left===0}refuse(){this.refused=!0,this.left=null}};var Xi="0.1.22";function hs(){let m=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(m),e=/wv|WebView/i.test(m)||window.navigator.standalone===!0;return t||e}var us={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Ki(m){if(!m)return"Inconnu";let t=m.toLowerCase();return us[t]||m.toUpperCase()}function ki(m){let t=m.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let l=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(l)}catch{return null}}function Un(m){return ki(m)?.url}function ps(m,t){let e=m.map(({title:P})=>{let[,j,X]=/^(?:S(\d+) ?)?(?:E(\d+))?/.exec(P),q=P.replace(/^S\d+ E\d+ (S\d+ E\d+ - )?/,"");return{season:j,number:Number(X),name:q}}),n=0;for(let P=1;P<e.length;P++)e[P].season===e[P-1].season&&(n+=Math.sign(e[P].number-e[P-1].number)||0);let i=e[t],l=P=>P&&P.season===i.season&&P.number===i.number&&P.name===i.name,g=n>0?1:-1,x=t+g;for(;l(e[x]);)x+=g;return g<0||x<e.length&&e[x].season===i.season?x:e.findIndex(P=>Number(P.season)===Number(i.season)+1)}var Ue={live:!1,start:0,end:0,at:0,past:!1},fs=10,_s=1e4,gs=5*6e4;function wi(m){let[t,e,,n]=m.split(":");return t==="program"&&n*1e3<=Date.now()?`live:${e}`:m}function Yi(m,t,e){let n=x=>t.find(([P,j])=>P<=x&&x<j),[i,l,g]=n(m)||n(m+60)||[0,0];return{live:!0,start:i,end:l,title:g,at:m,past:e}}var Ei=class extends ve{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_continue:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_nextRecovery:{type:Object},_playerLoading:{type:Boolean},_localBar:{type:Object},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_openMenu:{type:String},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_record:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_castPaused:{type:Boolean},_castVolume:{type:Number},_castMuted:{type:Boolean},_castTime:{type:Number},_castDuration:{type:Number},_castIsLive:{type:Boolean},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_selectedEntityId:{type:String}}}static get styles(){return ji`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._boundRenewChannels=this._renewChannels.bind(this),this._channels=[],this._channelsAt=0,this._continue=[],this._loading=!0,this._error=null,this._playing=!1,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._pageWatch=null,this._recovery=null,this._nextRecovery=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._localBar=Ue,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._localPrograms=[],this._localTitle=null,this._localNext=null,this._upNext=new De,this._openMenu=null,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._record=null,this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=hs(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castPaused=!1,this._castVolume=.5,this._castMuted=!1,this._castTime=0,this._castAsked=null,this._castDuration=0,this._castIsLive=!1,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._asked=null,this._castLists=new Map,this._castRefused=new Map,this._castEnded=null,this._stopped=[],this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Xi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick),document.addEventListener("visibilitychange",this._boundRenewChannels),this._renewInterval=setInterval(this._boundRenewChannels,3e4)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}))}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),document.removeEventListener("visibilitychange",this._boundRenewChannels),clearInterval(this._renewInterval),this._endPageWatch()}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._openMenu=null)}updated(t){if(t.has("hass")&&this.hass){this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels());let e=this.hass.connected&&t.get("hass")?.connected===!1;e&&this._pageWatch&&this._watchPage(),e&&(this._channelsAt=0),this._syncWithEntity()}this._renewChannels()}async _fetchChannels(t){return((await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"}))?.children||[]).map(n=>this._parseChannel(n))}_setChannels(t){let e=new Map(this._channels.map(l=>[l.id,l.mediaContentId]));this._channels=t;let n=t.filter(({id:l,mediaContentId:g})=>e.has(l)&&e.get(l)!==g),i={...this._channelPrograms};for(let{id:l}of n)delete i[l];this._channelPrograms=i,n.filter(({id:l})=>this._expandedChannels[l]).forEach(l=>this._fetchChannelPrograms(l))}async _renewChannels(){if(Date.now()-this._channelsAt<gs)return;let t=this._getEntityId(),e=this.isConnected&&document.visibilityState==="visible"&&this._activeTab==="live"&&!this._showingSearch&&!this._isPlayerShown();if(!(!t||!e)){this._channelsAt=Date.now(),this._loadContinue();try{let n=await this._fetchChannels(t);if(n.length===0||t!==this._getEntityId())return;this._setChannels(n),this._loading=!1,this._error&&(this._error=null,await this._fetchCastTargets(t,n[0].mediaContentId))}catch(n){console.warn("[Molotov Panel] Failed to renew the channels:",n)}}}async _loadChannels(){this._channelsAt=Date.now(),this._loadContinue(),this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this._fetchChannels(t);if(t!==this._getEntityId())return;this._setChannels(e),console.log(`[Molotov Panel] Loaded ${e.length} channels`),e.length>0&&await this._fetchCastTargets(t,e[0].mediaContentId),this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _loadContinue(){let t=this._getEntityId();if(t)try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"continue_watching",media_content_type:"directory"});if(t!==this._getEntityId())return;this._continue=(e?.children||[]).map(n=>this._parseItem(n)).filter(n=>!n.isDead)}catch(e){console.warn("[Molotov Panel] Failed to load what to continue:",e)}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(l=>l.media_content_id.startsWith("cast:")).map(l=>({mediaContentId:l.media_content_id,title:l.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="live"&&this._loadContinue(),t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let l=ki(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:l?.desc||null,isFolder:!!l?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let l of e.children){if(!l.media_content_id.startsWith("tonight_program:"))continue;let g=l.media_content_id.split(":");if(g.length<6)continue;let x=g[1],P=decodeURIComponent(g[2]),j=decodeURIComponent(g[3]),X=parseInt(g[4])*1e3,q=parseInt(g[5])*1e3,J=g.length>6?decodeURIComponent(g.slice(6).join(":")):"",K=l.title;K.startsWith("\u{1F534} ")&&(K=K.substring(3));let Q=K.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);Q&&(K=Q[1]);let tt={mediaContentId:l.media_content_id,title:K,thumbnail:l.thumbnail,start:X,end:q,description:J};n.has(x)||n.set(x,{id:x,name:P,thumbnail:j,programs:[]}),n.get(x).programs.push(tt)}let i=Array.from(n.values());for(let l of i)l.programs.sort((g,x)=>g.start-x.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}if(!this._recordingEpisodes[n]&&(await this._fetchRecordingEpisodes(e),!this.isConnected&&this._isLocalPlayback()))return;let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}_playRecordingDirectly(t){let e=t.mediaContentId.replace(/^recording:/,"");return this._choose(`replay:${e}`,{name:"",currentProgram:{title:t.title}})}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}_playRecordingEpisode(t,e){return this._chooseEpisode(t,e,this._recordingEpisodes)}_buildPlayMediaId(t,e){if(e==="local")return`play_local:${this._sessionId}:${t}`;let n=e.split(":");return n.length>=2?`${n[0]}:${n[1]}:${t}`:t}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>/^(episode|recording|airing):/.test(e.media_content_id)).map(e=>this._parseItem(e))}_parseItem(t){let e=ki(t.media_content_id),n=t.media_content_id.startsWith("airing:"),i=!!e?.resume;return{mediaContentId:t.media_content_id,title:n?e?.title:t.title,thumbnail:t.thumbnail,isToCome:n,isResume:i,isSeries:t.media_content_id.startsWith("program_episodes:"),isDead:!t.can_play&&!t.can_expand,description:(i?e.title:e?.desc)||null}}async _choose(t,e,n=null,i=this._selectedTarget){let l=this._getEntityId();if(!l){console.error("[Molotov Panel] No entity found");return}this._tellPlace();let g=i==="local",x=g?this._makeRecovery(l,t,{shown:e,list:n}):{};g?(this._recovery?.hold(),this._asked=this._nextRecovery=x,this._localPlaybackInitiated=!0,this._showLocalPlayer(),this._watchPage()):(this._lastCast=x,this._castLists.set(t,n),this._castLoading=!0);try{await this.hass.callService("media_player","play_media",{entity_id:l,media_content_id:this._buildPlayMediaId(t,i),media_content_type:"video"});let P=[this._recovery,...this._stopped].some(j=>this._isFor(j,t));this._nextRecovery===x&&P&&this._startAgain()}catch(P){console.error("[Molotov Panel] Play failed:",P),this._nextRecovery===x&&(this._nextRecovery=null,this._recovery?.resume(),this.shadowRoot.querySelector("video")?.ended&&(this._playerError=P.message||"Erreur de lecture"),this._playing||this._endPageWatch()),this._lastCast===x&&!this._castPlaying&&this._resetCast()}finally{this._lastCast===x&&(this._castLoading=!1)}}_makeRecovery(t,e,{shown:n,list:i}={}){return new $n({mediaId:e,shown:n,list:i,reload:()=>this._playAgain(t,e),waiting:l=>{this._playerLoading=l,l&&(this._showPlayOverlay=!1)},giveUp:l=>{this._playerError=l,this._playerLoading=!1,this._showPlayOverlay=!1}})}async _playAgain(t,e){let n=this._streamData;return await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`play_local:${this._sessionId}:${wi(e)}`,media_content_type:"video"},void 0,!1),this._nextRecovery?!1:(this._streamData===n&&this._startAgain(),!0)}_isFor(t,e){return!!t&&[t.mediaId,wi(t.mediaId)].includes(e)}_startAgain(){this._stopped=[],this._currentStreamUrl=null,this._syncWithEntity()}_watchPage(){this._endPageWatch();let{connection:t}=this.hass;this._pageWatch=t.subscribeMessage(()=>{},{type:"molotov_tv/page",session_id:this._sessionId},{resubscribe:!1}).then(e=>{let{socket:n}=t;return()=>t.socket===n&&e()}),this._pageWatch.catch(e=>{console.warn("[Molotov Panel] This page is not watched:",e)})}_endPageWatch(){this._pageWatch?.then(t=>t()).catch(()=>{}),this._pageWatch=null}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),l=null;if(i)try{let K=i,Q=i.length%4;Q&&(K+="=".repeat(4-Q)),l=decodeURIComponent(escape(atob(K.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let g=n.split(":"),x,P,j;g[0]==="program"?(x=g[1],P=g[2]?parseInt(g[2])*1e3:null,j=g[3]?parseInt(g[3])*1e3:null):g[0]==="live"&&(x=g[1]);let X=t.title.split(" - "),q=X[0],J=X.slice(1).join(" - ")||"Direct";return{id:x,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:J,description:l,start:P,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._localPlaybackInitiated&&e&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState(),this._castLists.clear(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._continue=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._record=null,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let l=i.children.filter(g=>/^(episode|replay|program_episodes|root)(:|$)/.test(g.media_content_id)).map(g=>({...this._parseItem(g),channelName:t.name}));this._channelPrograms={...this._channelPrograms,[n]:l}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}async _toggleRecord(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||this._record?.id===e){this._record=null;return}let i={id:e,choices:null};this._record=i;let l=[],g="Aucun enregistrement n'est propos\xE9 pour ce programme";try{l=((await this.hass.callWS({type:"media_player/browse_media",entity_id:n,media_content_id:e,media_content_type:"program"}))?.children||[]).filter(P=>/^record(_action)?:/.test(P.media_content_id))}catch(x){console.error("[Molotov Panel] Failed to fetch what can be recorded:",x),g="Les choix d'enregistrement n'ont pas pu \xEAtre charg\xE9s"}this._record===i&&(this._record={...i,choices:l,nothing:g})}async _recordChoice(t,e){t.stopPropagation();let n=this._getEntityId();if(n){this._record=null;try{await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:e.media_content_id,media_content_type:e.media_content_type})}catch(i){console.error("[Molotov Panel] Recording failed:",i);return}n===this._getEntityId()&&(this._recordings=[],this._activeTab==="recordings"&&this._loadRecordings()),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`C'est demand\xE9 : ${e.title}`},bubbles:!0,composed:!0}))}}_renderRecordButton(t){return R`
      <button
        class="replay-btn ${this._record?.id===t?"expanded":""}"
        title="Enregistrer"
        aria-label="Enregistrer"
        @click=${e=>this._toggleRecord(e,t)}
        @keydown=${e=>e.stopPropagation()}
      >
        <ha-icon icon="mdi:record-rec"></ha-icon>
      </button>
    `}_renderRecordChoices(t){if(this._record?.id!==t)return"";let{choices:e,nothing:n}=this._record;return e===null?R`<div class="record-choices">Chargement...</div>`:R`
      <div class="record-choices">
        ${e.length>0?e.map(i=>R`
                <button class="replay-btn" @click=${l=>this._recordChoice(l,i)}>${i.title}</button>
              `):n}
      </div>
    `}_playReplay(t){return this._choose(t.mediaContentId,{name:t.channelName,currentProgram:{title:t.title}})}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${t}`,media_content_type:"search"});if(n!==this._searchToken)return;this._searchResults=(i?.children||[]).filter(l=>/^(search_result|program_episodes|live|root)(:|$)/.test(l.media_content_id)).map(l=>this._parseItem(l)),console.log(`[Molotov Panel] Found ${this._searchResults.length} results for "${t}"`)}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}_playResult(t){if(!t.mediaContentId.startsWith("live:"))return this._playEpisode(t,t.title);let e=t.mediaContentId.split(":")[1],n=this._channels.find(i=>i.id===e);return this._playChannel({name:n?.name??t.title,mediaContentId:t.mediaContentId})}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1};let{[n]:i,...l}=this._resultEpisodes;this._resultEpisodes=l,this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_chooseEpisode(t,e,n){let i=P=>P.mediaContentId===t.mediaContentId,g=(Object.values(n).find(P=>P.some(i))??[t]).filter(P=>!P.isToCome&&!P.isResume),x=g.findIndex(i);if(t.isResume){let P=Un(t.mediaContentId);x=g.findIndex(j=>Un(j.mediaContentId)===P),x<0&&([g,x]=[[{...t,title:t.description}],0])}return this._playFrom({episodes:g,index:x,parentTitle:e},this._selectedTarget)}_playFrom(t,e){let{title:n,mediaContentId:i}=t.episodes[t.index],l={name:"",currentProgram:{title:n||t.parentTitle}};return this._choose(i,l,t,e)}_playNext(t,e,n){let i=t?.episodes??[],l=-1;if(e){let g=Un(e.media_id);l=i.findIndex(({mediaContentId:x})=>Un(x)===g)}else t&&(l=ps(i,t.index));if(i[l])this._playFrom({...t,index:l},n);else if(e)this._choose(e.media_id,{name:"",currentProgram:{title:e.title}},null,n);else return!1;return!0}_playEpisode(t,e){return this._chooseEpisode(t,e,this._resultEpisodes)}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];i||(this._stopped=[]);let l=this._stopped.some(K=>this._isFor(K,i.media_id));if(i?.url&&this._localPlaybackInitiated&&!l){this._localPrograms=i.programs||[],this._localNext=i.next||null;let K=i.url,Q=i.drm,tt=this._isFor(this._nextRecovery,i.media_id),st=this._isFor(this._recovery,i.media_id);if(!this._playing||this._currentStreamUrl!==K||tt&&!st){if(this._currentStreamUrl=K,this._streamData={url:K,drm:Q,start:i.start,breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,edge_joined:i.edge_joined,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._stopped=[],tt||!st){this._recovery?.drop(),this._localTitle=i.title,this._upNext=new De;let it=this._isFor(this._asked,i.media_id);this._recovery=it?this._asked:this._makeRecovery(t,i.media_id),tt&&(this._nextRecovery=null),this._pageWatch||this._watchPage(),this._localMinimized=!1}this._showPlayOverlay=!1,this._playerError=null,this._playerLoading=!0,this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);let{cast_finished:g,cast_finished_on:x,cast_finished_next:P}=e.attributes,j=g?`${x} ${g}`:null,X=j&&j!==this._castEnded;this._castEnded=j;let q=this._castRefused.get(x)===g;X&&this._castRefused.delete(x);let J=X&&!q&&this._castLists.has(g)&&this._playNext(this._castLists.get(g),P,`cast_next:${encodeURIComponent(x)}`);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let K=e.attributes.active_casts,Q=e.attributes.cast_target;this._activeCasts=K,this._focusedCastHost=Q||null;let tt=Q?K[Q]?.skip_to:null;this._castSkipTo=typeof tt=="number"?tt:null,(!this._castPlaying||this._castTarget!==Q)&&(this._castMinimized=this._isMobile||!this._castPlaying&&this._castMinimized,this._castPlaying=!0,this._castTarget=Q,this._castAsked=null,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",Q,"total casts:",Object.keys(K).length));let st=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,it=st!==this._castPositionUpdatedAt;it&&st===null&&(this._castAsked=null),this._castPositionUpdatedAt=st,this._castBasePosition=e.attributes.media_position||0,this._castDuration=e.attributes.media_duration||0,this._castVolume=e.attributes.volume_level??.5,this._castMuted=e.attributes.is_volume_muted||!1,this._castPaused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._castIsLive=e.attributes.is_live||!1,it&&this._updateCastProgress()}else this._castPlaying&&(this._castPlaying=!1,J||this._resetCast())}_resetCast(){this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()}_playChannel(t){return this._choose(wi(t.mediaContentId),t)}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}if(!(!window.dashjs&&(await this._loadDashJs(),!this.isConnected||!this._streamData))){this._stopTellingPlace(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._localBar=Ue,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e;let n=this._recovery,i=n.start??this._streamData.start??NaN,l=n.paused;this._toldPlace=i||0,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3},lastMediaSettingsCachingInfo:{enabled:!1},saveLastMediaSettingsForCurrentStreamingSession:!1}});let g=this._streamData.drm;g&&g.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:g.license_url,httpRequestHeaders:g.headers||{}}})),e.initialize(t,this._streamData.url,!l,i),n.watch(e,t),this._nextRecovery&&n.hold(),this._adSkip=Gi(this._adSkipEnv(t,e)),this._askForTracks(e),e.on(window.dashjs.MediaPlayer.events.ERROR,({error:x})=>{console.error("[Molotov Panel] Player error:",x),this._player===e&&n.failed(x)}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e),this._updateTracks(),this._localMinimized||this._startProgressUpdate(),l&&(this._playerLoading=!1),!(this._player!==e||this._placeInterval)&&(this._placeInterval=setInterval(()=>{t.paused||this._tellPlace()},_s))}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,x=>{this._player===e&&this._adSkip&&x.request&&x.request.mediaType==="video"&&x.response&&this._adSkip.played(x.request.url,x.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this._tellPlace(),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_SEEKED,()=>this._tellPlace()),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,n.failing||(this._playerError=null),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,x=>{x?.isLast===!1||this._recovery!==n||(console.log("[Molotov Panel] Playback ended"),n.watch(e,t),!this._nextRecovery&&!this._upNext.refused&&this._playNext(n.list,this._localNext,"local"))}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&this._playerLoading&&!l&&!n.failing&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let l=n();return l===null?null:l+(i-t.currentTime)},mediaTime:i=>{let l=n();return l===null?null:t.currentTime+(i-l)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_tellPlace(){let t=this._player;if(!this._placeInterval||t.isDynamic())return;let[e,n]=[t.time(),t.duration()];!Number.isFinite(e)||!Number.isFinite(n)||e!==this._toldPlace&&this.hass.connection.sendMessagePromise({type:"molotov_tv/place",session_id:this._sessionId,stream:t.getSource(),position:Math.max(0,e),duration:n}).then(()=>{this._player===t&&(this._toldPlace=e)}).catch(i=>console.warn("[Molotov Panel] Place not saved:",i))}_stopTellingPlace(){clearInterval(this._placeInterval),this._placeInterval=null}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_readLocalBar(){let t=this._player;return t.isDynamic()?Yi(t.timeAsUTC(),this._localPrograms,vi(t)>On):{...Ue,end:t.duration(),at:t.time()}}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!t||!this._player)return;this._localBar=this._readLocalBar(),this._localTitle=this._localBar.title||this._localTitle,this._paused=t.paused,this._adSkip&&this._adSkip.tick();let{at:e,end:n}=this._localBar;!(this._nextRecovery||this._playerLoading)&&this._upNext.tick(this._localNext,e,n,this._paused)&&this._playLocalNext(),this.requestUpdate()}_playLocalNext(){this._playNext(this._recovery?.list,this._localNext,"local")}_renderUpNext(t,e,n,i,l){return R`
      <div class="up-next">
        <div class="up-next-label">Épisode suivant</div>
        <div class="up-next-title">${t.title}</div>
        ${e?R`<div class="up-next-label">${e}</div>`:""}
        <div class="up-next-buttons">
          <button @click=${n}>Lire maintenant</button>
          ${i?R`<button class="secondary" @click=${i}>${l}</button>`:""}
        </div>
      </div>
    `}_renderLocalNext(){let{next:t,left:e}=this._upNext;if(e===null||this._nextRecovery||this._playerError)return"";let n=()=>{this._upNext.refuse(),this.requestUpdate()};return this._renderUpNext(t,`Commence dans ${e} s`,()=>this._playLocalNext(),n,"Regarder le g\xE9n\xE9rique")}_renderCastNext(){let t=this._castTarget,e=this._activeCasts[t]?.next;if(!e||this._castTime<e.at||this._castLoading||this._castRefused.get(t)===e.after)return"";let n=this._castLists.get(e.after),i=()=>this._playNext(n,e,`cast:${encodeURIComponent(t)}`);if(!this._castLists.has(e.after))return this._renderUpNext(e,"",i);let l=()=>{this._castRefused.set(t,e.after),this.requestUpdate()};return this._renderUpNext(e,"Commence \xE0 la fin du g\xE9n\xE9rique",i,l,"Ne pas encha\xEEner")}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._castPaused){let e=Date.now()/1e3,n=Math.max(0,e-this._castPositionUpdatedAt);this._castTime=this._castBasePosition+n}else this._castTime=this._castBasePosition||0;let t=this._activeCasts[this._castTarget]?.next;t&&this._castPositionUpdatedAt&&this._castTime<t.at-fs&&this._castRefused.delete(this._castTarget),this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((l,g)=>({index:g,lang:l.lang,label:Ki(l.lang)+Si(l)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(l=>l.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((l,g)=>({index:g,lang:l.lang,label:Ki(l.lang)+Si(l)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let l=this._player.getCurrentTrackFor("text");l&&(this._selectedTextIndex=n.findIndex(g=>g.index===l.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_askForTracks(t){let e=Dn("text");t.setInitialMediaSettingsFor("audio",Dn("audio")||{lang:"fr"}),e&&!e.off&&t.setInitialMediaSettingsFor("text",e),t.updateSettings({streaming:{text:{defaultEnabled:!e?.off}}})}_enforceAudioLanguage(t){let e=t.getTracksFor("audio");if(!e||e.length===0)return;let i=t.getCurrentTrackFor("audio")?.lang||"";if(i!==Dn("audio")?.lang&&i!=="fr"&&i!=="fra"&&i!=="fre"){let l=e.find(g=>g.lang==="fr"||g.lang==="fra"||g.lang==="fre");!l&&(i==="en"||i==="eng"||i==="qaa")&&(l=e.find(g=>g.lang!=="en"&&g.lang!=="eng"&&g.lang!=="qaa")),l&&(console.log("[Molotov Panel] Switching audio to:",l.lang),t.setCurrentTrack(l))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._stopTellingPlace(),this._recovery?.drop(),this._recovery=this._nextRecovery=null,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._localBar=Ue,this._localNext=null,this._upNext=new De,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._stopped.push(this._recovery,this._asked),this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._endPageWatch()}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_showLocalPlayer(){this._localMinimized=!1,this._player&&!this._updateInterval&&this._startProgressUpdate()}_expandCurrentPlayback(){this._playing&&this._streamData?this._showLocalPlayer():this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this._player;if(!e)return;let n=(e.duration()||1/0)-1;e.seek(Math.max(0,Math.min(n,e.time()+t)))}_localSeekTo(t){this._player&&this._localSeek(t-this._readLocalBar().at)}_localSeekBeginning(){(this._localBar.start||!this._localBar.live)&&this._localSeekTo(this._localBar.start)}_localSeekLive(){this._player?.seekToOriginalLive(),this._player?.play()}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t,xi("audio",e[t]),this._askForTracks(this._player)),this._openMenu=null}_selectTextTrack(t){this._player&&(this._player.setTextTrack(t),this._selectedTextIndex=t,xi("text",this._player.getTracksFor("text")[t]),this._askForTracks(this._player),this._openMenu=null)}_renderTrackMenu(t,e,n,i){let l=i.find(x=>x.selected);return R`
      <div class="track-menu-container">
        <button class="icon-btn" @click=${x=>{x.stopPropagation(),this._openMenu=this._openMenu===t?null:t}}>
          <ha-icon icon=${e}></ha-icon>
          <span style="font-size: 11px; margin-left: 2px;">${l?l.label:n}</span>
        </button>
        ${this._openMenu===t?R`
              <div class="track-menu">
                ${i.map(x=>R`
                    <div class="track-menu-item ${x.selected?"selected":""}" @click=${x.choose}>
                      ${x.label}
                    </div>
                  `)}
              </div>
            `:""}
      </div>
    `}_renderCastTracks(){let{tracks:t=[]}=this._activeCasts[this._castTarget]||{},e=l=>t.filter(g=>g.type===l).map(({name:g,active:x})=>({label:g.replace(/^[^:]* : /,""),selected:x,choose:()=>this._selectCastTrack(g)})),[n,i]=[e("AUDIO"),e("TEXT")];return R`
      ${n.length>1?this._renderTrackMenu("cast-audio","mdi:volume-source","Audio",n):""}
      ${i.length>0?this._renderTrackMenu("cast-text","mdi:subtitles","Sous-titres",i):""}
    `}async _selectCastTrack(t){this._openMenu=null;let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","select_sound_mode",{entity_id:e,sound_mode:t})}catch(n){console.error("[Molotov Panel] Track selection failed:",n)}}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_castBar(){if(!this._castIsLive)return{...Ue,end:this._castDuration,at:this._castTime};let{clock:t,programs:e}=this._activeCasts[this._castTarget]||{};if(!t)return{...Ue,live:!0};let n=t+this._castTime;return Yi(n,e,Date.now()/1e3-n>On)}_renderProgress({live:t,start:e,end:n,at:i,past:l},g,x){let P=J=>t?this._formatClockTime(J*1e3):this._formatTime(J),j=n-e,X=j>0?Math.min(100,Math.max(0,(i-e)/j*100)):0,q=J=>{let K=J.currentTarget.getBoundingClientRect();j>0&&g(e+(J.clientX-K.left)/K.width*j)};return R`
      <span>${P(i)}</span>
      <div class="progress-bar" @click=${q}>
        <div class="progress-filled" style="width: ${X}%"></div>
      </div>
      <span>${P(n)}</span>
      ${l?R`<button class="icon-btn live-btn" @click=${x}>
            <ha-icon icon="mdi:broadcast"></ha-icon>
            <span>Revenir au direct</span>
          </button>`:t?R`<span class="live-badge">LIVE</span>`:""}
    `}_isPlayerShown(){return!!(this._playing&&this._streamData&&!this._localMinimized)||this._castPlaying&&!this._castMinimized}render(){let t=this._playing&&this._streamData,e=this._castPlaying&&!this._castMinimized;return R`
      ${t?R`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${e?this._renderCastPlayer():""}
      ${this._isPlayerShown()?"":this._renderChannelList()}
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
              ${this._renderContinue()}
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderContinue(){return this._continue.length===0?"":R`
      <h2 class="continue-title">Continuer à regarder</h2>
      <div class="continue-row">
        ${this._continue.map(t=>R`
            <div
              class="continue-card"
              role="button"
              tabindex="0"
              title=${t.title}
              @click=${()=>this._playReplay(t)}
              @keydown=${e=>this._activateOnKey(e,()=>this._playReplay(t))}
            >
              ${t.thumbnail?R`<img src=${t.thumbnail} alt="" loading="lazy" @load=${e=>e.target.style.visibility=""} @error=${e=>e.target.style.visibility="hidden"} />`:""}
              <span>${t.title}</span>
            </div>
          `)}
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),l=Date.now(),g=t.start<=l&&t.end>l,x=t.end<=l,P=this._tonightToProgramId(t.mediaContentId);return R`
      <div
        class="tonight-program ${g?"live":""} ${x?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${j=>this._activateOnKey(j,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?R`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${g?R`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?R`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
        ${x?"":this._renderRecordButton(P)}
      </div>
      ${this._renderRecordChoices(P)}
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}_playTonightProgram(t,e){let n=this._tonightToProgramId(t.mediaContentId);return this._choose(n,{id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title}})}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],l=this._loadingRecordingEpisodes[e],g=this._recordingEpisodes[e]!==void 0,x=!t.isFolder||g&&i.length<=1;return R`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${P=>this._toggleRecordingExpand(P,t)}
          @keydown=${P=>this._activateOnKey(P,()=>this._toggleRecordingExpand(P,t))}
        >
          ${x?R`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:R`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?R`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"}
              />`:R`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?R`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?this._renderEpisodes(i,l,P=>this._playRecordingEpisode(P,t.title)):""}
      </div>
    `}_renderEpisodes(t,e,n){return R`
      <div class="episodes-list">
        ${e?R`<div class="episodes-loading">Chargement des episodes...</div>`:t.length>0?t.map((i,l)=>[i.isToCome&&!t[l-1]?.isToCome?R`<div class="episodes-heading">À venir</div>`:"",this._renderEpisode(i,n)]):R`<div class="episodes-empty">Aucun episode disponible</div>`}
      </div>
    `}_renderEpisode(t,e){let n=R`
      ${t.thumbnail?R`<img class="episode-thumb" src=${t.thumbnail} loading="lazy" @load=${i=>i.target.style.display=""} @error=${i=>i.target.style.display="none"} />`:""}
      <div class="episode-info">
        <div class="episode-title">${t.title}</div>
        ${t.description?R`<div class="episode-desc">${t.description}</div>`:""}
      </div>
    `;return t.isToCome?R`
        <div class="episode-item to-come">${n} ${this._renderRecordButton(t.mediaContentId)}</div>
        ${this._renderRecordChoices(t.mediaContentId)}
      `:R`
      <div
        class="episode-item"
        role="button"
        tabindex="0"
        @click=${()=>e(t)}
        @keydown=${i=>this._activateOnKey(i,()=>e(t))}
      >
        ${t.isResume?R`<ha-icon icon="mdi:play"></ha-icon>`:""} ${n}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],l=this._loadingEpisodes[e],g=P=>t.isSeries?this._toggleResultExpand(P,t):this._playResult(t),x=R`
      ${t.thumbnail?R`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"} />`:""}
      <div class="search-result-info">
        <div class="search-result-title">${t.title}</div>
        ${t.description?R`<div class="search-result-subtitle">${t.description}</div>`:""}
      </div>
    `;return t.isDead?R`<div class="search-result-row"><div class="search-result-main dead">${x}</div></div>`:R`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${g}
          @keydown=${P=>this._activateOnKey(P,()=>g(P))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon=${t.isSeries?"mdi:chevron-right":"mdi:play-circle-outline"}
          ></ha-icon>
          ${x}
        </div>
        ${n?this._renderEpisodes(i,l,P=>this._playEpisode(P,t.title)):""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",l=n&&i?`${n} - ${i}`:"",g=this._expandedChannels[t.id],x=this._channelPrograms[t.id]||[],P=this._loadingPrograms[t.id];return R`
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
                ${l?R`<span class="program-time">(${l})</span>`:""}
              </div>
              ${e?.description?R`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            ${e?.end>Date.now()?this._renderRecordButton(t.mediaContentId):""}
            <button
              class="replay-btn ${g?"expanded":""}"
              @click=${j=>this._toggleChannelExpand(j,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${this._renderRecordChoices(t.mediaContentId)}
        ${g?R`
              <div class="replay-list">
                ${P?R`<div class="replay-loading">Chargement...</div>`:x.length>0?x.map(j=>this._renderReplayItem(j)):R`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderReplayItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=g=>t.isSeries?this._toggleResultExpand(g,t):this._playReplay(t),l=R`
      ${t.thumbnail?R`<img class="replay-thumb" src=${t.thumbnail} loading="lazy" @load=${g=>g.target.style.display=""} @error=${g=>g.target.style.display="none"} />`:""}
      <div class="replay-item-info">
        <span class="replay-item-title">${t.title}</span>
        ${t.description?R`<span class="replay-item-desc">${t.description}</span>`:""}
      </div>
    `;return t.isDead?R`<div class="replay-item dead">${l}</div>`:R`
      <div
        class="replay-item"
        role="button"
        tabindex="0"
        @click=${i}
        @keydown=${g=>this._activateOnKey(g,()=>i(g))}
      >
        ${t.isSeries?R`<ha-icon
              class="expand-icon ${n?"expanded":""}"
              icon="mdi:chevron-right"
            ></ha-icon>`:""}
        ${l}
      </div>
      ${n?this._renderEpisodes(this._resultEpisodes[e]||[],this._loadingEpisodes[e],g=>this._playEpisode(g,t.title)):""}
    `}_renderMiniCastBar(){return R`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._castIsLive?R`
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
    `}_renderPlayer(){let t=this._recovery?.shown,e=this._audioTracks.map(({index:i,label:l})=>({label:l,selected:i===this._selectedAudioIndex,choose:()=>this._selectAudioTrack(i)})),n=[{index:-1,label:"Off"},...this._textTracks].map(({index:i,label:l})=>({label:l,selected:i===this._selectedTextIndex,choose:()=>this._selectTextTrack(i)}));return R`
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

            ${this._playerError&&!this._nextRecovery?R`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?R`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            ${this._renderLocalNext()}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._renderProgress(this._localBar,i=>this._localSeekTo(i),()=>this._localSeekLive())}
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
    `}_renderCastPlayer(){return R`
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
                  ${this._castSkipTo!==null?R`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":R`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,l=n.title||e,g=n.state==="playing";return R`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${x=>this._activateOnKey(x,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${g?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${l}</span>
              <span class="chip-stop" @click=${x=>this._stopSpecificCast(x,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castAsked=null,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(l){console.error("[Molotov Panel] Focus cast failed:",l)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let l=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:l}),await new Promise(g=>setTimeout(g,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(g){console.error("[Molotov Panel] Stop specific cast failed:",g)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._resetCast()}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._castPaused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSeek(t){await this._castMove(t,"media_seek",{seek_position:t})}async _castMove(t,e,n){let i=this._getEntityId();if(i){this._castAsked=t;try{await this.hass.callService("media_player",e,{entity_id:i,...n})}catch(l){console.error("[Molotov Panel] Cast seek failed:",l)}this._castAsked===t&&(this._castAsked=null)}}async _castSeekTo(t){await this._castSeek(Math.max(0,this._castTime+t-this._castBar().at))}async _castSeekBeginning(){let{live:t,start:e}=this._castBar();(e||!t)&&await this._castSeekTo(e)}async _castSeekLive(){let t=this._castTime+Date.now()/1e3-this._castBar().at;await this._castMove(t,"media_seek",{seek_position:t+3600})}async _castSkip(t){let e=Math.max(0,(this._castAsked??this._castTime)+t);t===30&&this._castAsked===null?await this._castMove(e,"media_next_track"):await this._castSeek(e)}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._castVolume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(!t)return;let e=!this._castMuted;try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:e}),this._castMuted=e}catch(n){console.error("[Molotov Panel] Mute toggle failed:",n)}}};customElements.define("molotov-panel",Ei);console.log(`[Molotov Panel] Registered - v${Xi}`);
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
