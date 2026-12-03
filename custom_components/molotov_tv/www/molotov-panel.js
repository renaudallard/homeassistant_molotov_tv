var Tn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var fe=(m,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;m.removeChild(t),t=n}};var Tt=`{{lit-${String(Math.random()).slice(2)}}}`,An=`<!--${Tt}-->`,Xn=new RegExp(`${Tt}|${An}`),Pe="$lit$",_e=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],l=document.createTreeWalker(e.content,133,null,!1),h=0,x=-1,T=0,{strings:j,values:{length:Z}}=t;for(;T<Z;){let G=l.nextNode();if(G===null){l.currentNode=i.pop();continue}if(x++,G.nodeType===1){if(G.hasAttributes()){let dt=G.attributes,{length:ct}=dt,ht=0;for(let ft=0;ft<ct;ft++)Qn(dt[ft].name,Pe)&&ht++;for(;ht-- >0;){let ft=j[T],Xt=sn.exec(ft)[2],xt=Xt.toLowerCase()+Pe,wt=G.getAttribute(xt);G.removeAttribute(xt);let _t=wt.split(Xn);this.parts.push({type:"attribute",index:x,name:Xt,strings:_t}),T+=_t.length-1}}G.tagName==="TEMPLATE"&&(i.push(G),l.currentNode=G.content)}else if(G.nodeType===3){let dt=G.data;if(dt.indexOf(Tt)>=0){let ct=G.parentNode,ht=dt.split(Xn),ft=ht.length-1;for(let Xt=0;Xt<ft;Xt++){let xt,wt=ht[Xt];if(wt==="")xt=jt();else{let _t=sn.exec(wt);_t!==null&&Qn(_t[2],Pe)&&(wt=wt.slice(0,_t.index)+_t[1]+_t[2].slice(0,-Pe.length)+_t[3]),xt=document.createTextNode(wt)}ct.insertBefore(xt,G),this.parts.push({type:"node",index:++x})}ht[ft]===""?(ct.insertBefore(jt(),G),n.push(G)):G.data=ht[ft],T+=ft}}else if(G.nodeType===8)if(G.data===Tt){let dt=G.parentNode;(G.previousSibling===null||x===h)&&(x++,dt.insertBefore(jt(),G)),h=x,this.parts.push({type:"node",index:x}),G.nextSibling===null?G.data="":(n.push(G),x--),T++}else{let dt=-1;for(;(dt=G.data.indexOf(Tt,dt+1))!==-1;)this.parts.push({type:"node",index:-1}),T++}}for(let G of n)G.parentNode.removeChild(G)}},Qn=(m,t)=>{let e=m.length-t.length;return e>=0&&m.slice(e)===t},Be=m=>m.index!==-1,jt=()=>document.createComment(""),sn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var Cn=133;function In(m,t){let{element:{content:e},parts:n}=m,i=document.createTreeWalker(e,Cn,null,!1),l=je(n),h=n[l],x=-1,T=0,j=[],Z=null;for(;i.nextNode();){x++;let G=i.currentNode;for(G.previousSibling===Z&&(Z=null),t.has(G)&&(j.push(G),Z===null&&(Z=G)),Z!==null&&T++;h!==void 0&&h.index===x;)h.index=Z!==null?-1:h.index-T,l=je(n,l),h=n[l]}j.forEach(G=>G.parentNode.removeChild(G))}var Pi=m=>{let t=m.nodeType===11?0:1,e=document.createTreeWalker(m,Cn,null,!1);for(;e.nextNode();)t++;return t},je=(m,t=-1)=>{for(let e=t+1;e<m.length;e++){let n=m[e];if(Be(n))return e}return-1};function Jn(m,t,e=null){let{element:{content:n},parts:i}=m;if(e==null){n.appendChild(t);return}let l=document.createTreeWalker(n,Cn,null,!1),h=je(i),x=0,T=-1;for(;l.nextNode();)for(T++,l.currentNode===e&&(x=Pi(t),e.parentNode.insertBefore(t,e));h!==-1&&i[h].index===T;){if(x>0){for(;h!==-1;)i[h].index+=x,h=je(i,h);return}h=je(i,h)}}var Ti=new WeakMap;var ge=m=>typeof m=="function"&&Ti.has(m);var vt={},rn={};var se=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Tn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),l=0,h=0,x,T=i.nextNode();for(;l<n.length;){if(x=n[l],!Be(x)){this.__parts.push(void 0),l++;continue}for(;h<x.index;)h++,T.nodeName==="TEMPLATE"&&(e.push(T),i.currentNode=T.content),(T=i.nextNode())===null&&(i.currentNode=e.pop(),T=i.nextNode());if(x.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(T.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(T,x.name,x.strings,this.options));l++}return Tn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Zn=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:m=>m}),Ci=` ${Tt} `,Yt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let l=this.strings[i],h=l.lastIndexOf("<!--");n=(h>-1||n)&&l.indexOf("-->",h+1)===-1;let x=sn.exec(l);x===null?e+=l+(n?Ci:An):e+=l.substr(0,x.index)+x[1]+x[2]+Pe+x[3]+Tt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Zn!==void 0&&(e=Zn.createHTML(e)),t.innerHTML=e,t}};var ln=m=>m===null||!(typeof m=="object"||typeof m=="function"),on=m=>Array.isArray(m)||!!(m&&m[Symbol.iterator]),Te=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new ze(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let l=n[0].value;if(typeof l=="symbol")return String(l);if(typeof l=="string"||!on(l))return l}let i="";for(let l=0;l<e;l++){i+=t[l];let h=n[l];if(h!==void 0){let x=h.value;if(ln(x)||!on(x))i+=typeof x=="string"?x:String(x);else for(let T of x)i+=typeof T=="string"?T:String(T)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},ze=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==vt&&(!ln(t)||t!==this.value)&&(this.value=t,ge(t)||(this.committer.dirty=!0))}commit(){for(;ge(this.value);){let t=this.value;this.value=vt,t(this)}this.value!==vt&&this.committer.commit()}},me=class m{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(jt()),this.endNode=t.appendChild(jt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=jt()),t.__insert(this.endNode=jt())}insertAfterPart(t){t.__insert(this.startNode=jt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ge(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=vt,e(this)}let t=this.__pendingValue;t!==vt&&(ln(t)?t!==this.value&&this.__commitText(t):t instanceof Yt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):on(t)?this.__commitIterable(t):t===rn?(this.value=rn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof se&&this.value.template===e)this.value.update(t.values);else{let n=new se(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let l of t)i=e[n],i===void 0&&(i=new m(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(l),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){fe(this.startNode.parentNode,t.nextSibling,this.endNode)}},qe=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;ge(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=vt,e(this)}if(this.__pendingValue===vt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=vt}},Ge=class extends Te{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new an(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},an=class extends ze{},ti=!1;(()=>{try{let m={get capture(){return ti=!0,!1}};window.addEventListener("test",m,m),window.removeEventListener("test",m,m)}catch{}})();var Ve=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;ge(this.__pendingValue);){let l=this.__pendingValue;this.__pendingValue=vt,l(this)}if(this.__pendingValue===vt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Ii(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=vt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Ii=m=>m&&(ti?{capture:m.capture,passive:m.passive,once:m.once}:m.capture);function Mn(m){let t=ye.get(m.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},ye.set(m.type,t));let e=t.stringsArray.get(m.strings);if(e!==void 0)return e;let n=m.strings.join(Tt);return e=t.keyString.get(n),e===void 0&&(e=new _e(m,m.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(m.strings,e),e}var ye=new Map;var re=new WeakMap,Rn=(m,t,e)=>{let n=re.get(t);n===void 0&&(fe(t,t.firstChild),re.set(t,n=new me(Object.assign({templateFactory:Mn},e))),n.appendInto(t)),n.setValue(m),n.commit()};var cn=class{handleAttributeExpressions(t,e,n,i){let l=e[0];return l==="."?new Ge(t,e.slice(1),n).parts:l==="@"?[new Ve(t,e.slice(1),i.eventContext)]:l==="?"?[new qe(t,e.slice(1),n)]:new Te(t,e,n).parts}handleTextExpression(t){return new me(t)}},$n=new cn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var S=(m,...t)=>new Yt(m,t,"html",$n);var ni=(m,t)=>`${m}--${t}`,dn=!0;typeof window.ShadyCSS>"u"?dn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),dn=!1);var Ri=m=>t=>{let e=ni(t.type,m),n=ye.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},ye.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let l=t.strings.join(Tt);if(i=n.keyString.get(l),i===void 0){let h=t.getTemplateElement();dn&&window.ShadyCSS.prepareTemplateDom(h,m),i=new _e(t,h),n.keyString.set(l,i)}return n.stringsArray.set(t.strings,i),i},$i=["html","svg"],Ni=m=>{$i.forEach(t=>{let e=ye.get(ni(t,m));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,l=new Set;Array.from(i.querySelectorAll("style")).forEach(h=>{l.add(h)}),In(n,l)})})},ii=new Set,Oi=(m,t,e)=>{ii.add(m);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:l}=i;if(l===0){window.ShadyCSS.prepareTemplateStyles(n,m);return}let h=document.createElement("style");for(let j=0;j<l;j++){let Z=i[j];Z.parentNode.removeChild(Z),h.textContent+=Z.textContent}Ni(m);let x=n.content;e?Jn(e,h,x.firstChild):x.insertBefore(h,x.firstChild),window.ShadyCSS.prepareTemplateStyles(n,m);let T=x.querySelector("style");if(window.ShadyCSS.nativeShadow&&T!==null)t.insertBefore(T.cloneNode(!0),t.firstChild);else if(e){x.insertBefore(h,x.firstChild);let j=new Set;j.add(h),In(e,j)}},si=(m,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=re.has(t),l=dn&&t.nodeType===11&&!!t.host,h=l&&!ii.has(n),x=h?document.createDocumentFragment():t;if(Rn(m,x,Object.assign({templateFactory:Ri(n)},e)),h){let T=re.get(x);re.delete(x);let j=T.value instanceof se?T.value.template:void 0;Oi(n,x,j),fe(t,t.firstChild),t.appendChild(x),re.set(t,T)}!i&&l&&window.ShadyCSS.styleElement(t.host)};var ri;window.JSCompiler_renameProperty=(m,t)=>m;var Fn={toAttribute(m,t){switch(t){case Boolean:return m?"":null;case Object:case Array:return m==null?m:JSON.stringify(m)}return m},fromAttribute(m,t){switch(t){case Boolean:return m!==null;case Number:return m===null?null:Number(m);case Object:case Array:return JSON.parse(m)}return m}},oi=(m,t)=>t!==m&&(t===t||m===m),Nn={attribute:!0,type:String,converter:Fn,reflect:!1,hasChanged:oi},On=1,Ln=4,Un=8,Dn=16,Bn="finalized",Ae=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Nn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let l=this[t];this[e]=i,this.requestUpdateInternal(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Nn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(Bn)||t.finalize(),this[Bn]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=oi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||Fn,l=typeof i=="function"?i:i.fromAttribute;return l?l(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||Fn.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Nn){let i=this.constructor,l=i._attributeNameForProperty(t,n);if(l!==void 0){let h=i._propertyValueToAttribute(e,n);if(h===void 0)return;this._updateState=this._updateState|Un,h==null?this.removeAttribute(l):this.setAttribute(l,h),this._updateState=this._updateState&~Un}}_attributeToProperty(t,e){if(this._updateState&Un)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let l=n.getPropertyOptions(i);this._updateState=this._updateState|Dn,this[i]=n._propertyValueFromAttribute(e,l),this._updateState=this._updateState&~Dn}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let l=this.constructor;n=n||l.getPropertyOptions(t),l._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&Dn)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|Ln;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&Ln}get hasUpdated(){return this._updateState&On}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&On||(this._updateState=this._updateState|On,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~Ln}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};ri=Bn;Ae[ri]=!0;var ai=Element.prototype,Os=ai.msMatchesSelector||ai.webkitMatchesSelector;var hn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,jn=Symbol(),He=class{constructor(t,e){if(e!==jn)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(hn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},li=m=>new He(String(m),jn),Li=m=>{if(m instanceof He)return m.cssText;if(typeof m=="number")return m;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${m}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},ci=(m,...t)=>{let e=t.reduce((n,i,l)=>n+Li(i)+m[l+1],m[0]);return new He(e,jn)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var di={},be=class extends Ae{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(l,h)=>l.reduceRight((x,T)=>Array.isArray(T)?e(T,x):(x.add(T),x),h),n=e(t,new Set),i=[];n.forEach(l=>i.unshift(l)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!hn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,l)=>i+l.cssText,"");return li(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):hn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==di&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return di}};be.finalized=!0;be.render=si;be.shadowRootOptions={mode:"open"};var D=(()=>{function Qt(r,f){let u=[],s=0;for(;s<r.length;){if(!r[s]){s++;continue}let d=s,_=s+1;for(;_<r.length&&_-d<=f+1;)r[_]&&(d=_),_++;u.push([s,d]),s=d+1}return u}function mn(r,f,u){let s=0;for(let b of r)b&&s++;if(!(u>0)||s*2<r.length)return null;let d=Qt(r,3).filter(b=>(b[1]-b[0]+1)*u>=60),_=[];for(let b=0;b+1<d.length;b++){let E=d[b],R=d[b+1],M=f+(E[1]+1)*u,A=f+R[0]*u,P=0;for(let N=E[1]+1;N<R[0];N++)r[N]&&P++;A-M>=150&&A-M<=800&&P*2<R[0]-E[1]-1&&_.push([M,A])}return _}function Jt(r,f,u){let s=new Array(r.length).fill(!1);for(let d=0;d<r.length;d++){if(!u[d])continue;let _=[];for(let b=Math.max(0,d-2);b<=Math.min(r.length-1,d+2);b++)u[b]&&_.push(r[b]);_.sort((b,E)=>b-E),s[d]=_[_.length>>1]<.5*f}return s}function ve(r){let f=new Array(r.length).fill(!1);for(let u of Qt(r,0))if(u[1]-u[0]+1>=5)for(let s=u[0];s<=u[1];s++)f[s]=!0;return f}function Ce(r,f,u,s,d){let _=ve(r),b=(P,N)=>{if(P<0||N>_.length)return!1;let V=0;for(let q=P;q<N;q++)_[q]||V++;return V>=8},E=P=>{let N=(P[1]+1-P[0])*f;return b(P[0]-15,P[0])&&b(P[1]+1,P[1]+1+15)&&N>=150&&N<=1200},R=Qt(_,7);if(!u||!s)return R.filter(E);let M=d?R.filter(P=>P[1]-P[0]+1>=10):R,A=[];for(let P of yn(M,u,s,f)){let N=M.filter(V=>V[0]>=P[0]&&V[1]<=P[1]);if(E(P)&&(!d||N.length===1||N.some(E)))A.push(P);else for(let V of N)E(V)&&A.push([V[0],V[1]])}return A}function yn(r,f,u,s){let d=[];for(let _ of r){let b=d[d.length-1];b&&(_[1]+1-b[0])*s<=1200&&bn(b[1]+1,_[0],f,u)?b[1]=_[1]:d.push([_[0],_[1]])}return d}function bn(r,f,u,s){let d=0;for(let _=r;_<f;_++)(u[_]||s[_])&&d++;return f-r<=29&&d>=f-r-7&&We(u,r,f)<=10&&We(s,r,f)<=12}function We(r,f,u){let s=0,d=0;for(let _=f;_<u;_++)s=r[_]?s+1:0,d=Math.max(d,s);return d}function Ke(r,f,u,s){let d=r,_=s?r.map((A,P)=>!A&&s[P]):null,b=s?r.map((A,P)=>A&&!s[P]):null,E=Ce(d,u,b,_,!0);if(s){d=new Array(r.length).fill(!1);let A=new Array(r.length).fill(!1);for(let P of E)for(let N=P[0];N<=P[1];N++)d[N]=r[N]&&s[N],A[N]=r[N]&&!s[N];E=Ce(d,u,A,_)}let R=ve(d),M=s?Je(r,s,E,f,u):[];return E.map(A=>{let P=Qt(R.slice(A[0],A[1]+1),0),N=Ye(s?Xe(P,A[0],r,s):P);return[f+(A[0]+N[0])*u,f+(A[0]+N[1]+1)*u]}).concat(M)}function Ye(r){let f=0,u=r.length-1;for(;u>f&&r[u][1]-r[u][0]+1<10;)u--;for(;f<u&&r[f][1]-r[f][0]+1<10;)f++;return[r[f][0],r[u][1]]}function Xe(r,f,u,s){let d=[];for(let _ of r){let b=d[d.length-1];b&&!Qe(f+b[1]+1,f+_[0],u,s)?b[1]=_[1]:d.push([_[0],_[1]])}return d}function Qe(r,f,u,s){let d=0;for(let _=r;_<f;_++)if(!u[_]&&!s[_]||(d=s[_]?0:d+1,d>=5))return!0;return!1}function Je(r,f,u,s,d){let _=ve(r),b=(R,M)=>{if(R<0||M>_.length)return!1;let A=0;for(let P=R;P<M;P++)_[P]||A++;return A>=12},E=[];for(let R of Ce(f,d)){if(u.some(V=>V[0]<=R[1]&&R[0]<=V[1]))continue;let M=0;for(let V=R[0];V<=R[1];V++)r[V]&&M++;if(M<.5*(R[1]-R[0]+1))continue;let A=-1,P=-1;for(let V=R[0];V<=R[1];V++)_[V]&&(A<0&&(A=V),P=V+1);if(A<0||(P-A)*d<150||!b(A-15,A)||!b(P,P+15))continue;let N=Ye(Xe(Qt(_.slice(R[0],R[1]+1),0),R[0],r,f));E.push([s+(R[0]+N[0])*d,s+(R[0]+N[1]+1)*d])}return E}function vn(r,f){if(r===null)return f||[];if(f===null)return r;let u=[];for(let s of r)for(let d of f){let _=Math.max(s[0],d[0]),b=Math.min(s[1],d[1]);b-_<60||u.push([Math.abs(s[0]-d[0])<=90?d[0]:_,Math.abs(s[1]-d[1])<=90?d[1]:b])}return u}function xn(r,f,u){let s=Math.floor(f*.22),d=Math.floor(u*.22),_=s-1,b=d-1,E=_*b,R=[[0,0],[f-s,0],[0,u-d],[f-s,u-d]],M=R.map(()=>new Uint8Array(E>0?r*E:0)),A=new Array(r).fill(!1),P=-1;function N(O,et){if(!(E<=0||O<0||O>=r||et.length<f*u)){for(let Y=0;Y<R.length;Y++){let st=R[Y][0],J=R[Y][1],ot=M[Y],rt=O*E;for(let nt=0;nt<b;nt++){let it=(J+nt)*f+st;for(let Nt=0;Nt<_;Nt++){let Ot=et[it];ot[rt++]=Math.min(255,Math.abs(et[it+1]-Ot)+Math.abs(et[it+f]-Ot)),it++}}}A[O]=!0}}function V(O,et,Y){let st=M[O],J=new Uint8Array(E);for(let it=0;it<E;it++){Y.fill(0);for(let nn of et)Y[st[nn*E+it]]++;let Nt=0,Ot=0;for(;Nt+Y[Ot]<=et.length>>1;)Nt+=Y[Ot++];J[it]=Ot}let ot=Math.max(1,Array.from(J).sort((it,Nt)=>it-Nt)[Math.floor(E*.92)]),rt=[],nt=0;for(let it=0;it<E;it++)J[it]>=ot&&(rt.push(it),nt+=J[it]);return rt.length===0?null:{corner:O,median:J,mask:rt,strength:nt/rt.length,whole:nt}}function q(O,et,Y,st){let J=null;for(let ot=O;ot<et;ot++){let rt=V(ot,Y,st);rt!==null&&(J===null||rt.strength>J.strength)&&(J=rt)}return J}function lt(O,et){let Y=M[O.corner],st=new Float64Array(r),J=[];for(let ot of et){let rt=ot*E,nt=0;for(let it of O.mask)nt+=Math.min(Y[rt+it],O.median[it]);st[ot]=nt/O.whole,J.push(st[ot])}return J.sort((ot,rt)=>ot-rt),O.score=st,O.usual=J[J.length>>1],O}function Bt(){let O=[];for(let nt=0;nt<r;nt++)A[nt]&&O.push(nt);if(E<=0||O.length<30)return null;let et=new Int32Array(256),Y=nt=>nt!==null&&nt.strength>=25?nt:null,st=nt=>nt!==null&&nt.strength>=30?nt:null,J=q(2,M.length,O,et),ot=P<0?Y(q(0,2,O,et)):P<2?V(P,O,et):null,rt=ot!==null?ot:P<0?Y(J):V(P,O,et);return rt===null?null:(P=rt.corner,lt(rt,O),rt.lower=ot!==null&&st(J)!==null?lt(J,O):null,rt)}function De(O){let et=R[O.corner][0],Y=R[O.corner][1];return{width:f,points:O.mask.map(st=>(Y+Math.floor(st/_))*f+et+st%_),pattern:O.mask.map(st=>O.median[st]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?De(O.lower):null,channel:O.corner<2}}function Sn(){let O=Bt();return O===null?null:De(O)}function en(){let O=Bt();return O===null?null:Jt(O.score,O.usual,A)}function kn(){let O=Bt();if(O===null)return null;let et=Jt(O.score,O.usual,A),Y=O.lower;return{strong:ie(De(O)),each:A.map((st,J)=>st?[O.score[J]/O.usual,Y?Y.score[J]/Y.usual:null,et[J]]:null)}}return{add:N,logo:Sn,gone:en,pictures:kn,breaks:(O,et)=>{let Y=Bt();if(Y===null)return null;let st=Y.lower?Jt(Y.lower.score,Y.lower.usual,A):null;return Ke(Jt(Y.score,Y.usual,A),O,et,st)}}}function wn(r){return r.lower?Object.assign({},r,{lower:null}):r}function Ie(r,f,u){let s=0;for(let d of f)ut(r,d)>=.5*r.usual&&s++;return s>=u*f.length}function ut(r,f){let u=0;for(let s=0;s<r.points.length;s++){let d=r.points[s],_=f[d];u+=Math.min(Math.abs(f[d+1]-_)+Math.abs(f[d+r.width]-_),r.pattern[s])}return u/r.whole}function Lt(r){let f=String(r).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let u of f){let s;try{s=atob(u)}catch{continue}if(s.length<20||s.charCodeAt(0)!==252)continue;let d=_=>{if(_<0||_>=s.length)throw new RangeError("short");return s.charCodeAt(_)};try{if(d(13)===5&&!(d(18)&128))return(d(19)&128)!==0;for(let _=16;_+4<=s.length;_++){if(s.substr(_,4)!=="CUEI"||d(_-2)!==2)continue;let b=_+8;if(d(b)&128)continue;b++;let E=d(b);b++,E&128||(b+=1+6*d(b)),E&64&&(b+=5),b+=2+d(b+1);let R=d(b);if([34,48,50,52,54].indexOf(R)>=0)return!0;if([35,49,51,53,55].indexOf(R)>=0)return!1}}catch{return null}return null}return null}function K(r){let f=[];if(r.some(u=>u.signalled))for(let u of r)for(let s of u.marks){if(!s.opens)continue;let d=null;if(s.duration!==null)d=s.at+s.duration;else{let _=u.marks.filter(b=>b.at>s.at).map(b=>b.at);d=_.length>0?Math.min.apply(null,_):u.end}d!==null&&d>s.at&&f.push([s.at,d])}else{let u=s=>s.end-s.start;for(let s=1;s+1<r.length;s++){let d=r[s-1],_=r[s],b=r[s+1];if(d.end===null||_.end===null||b.end===null)continue;u(_)<10&&u(d)>=60&&u(d)<=420&&u(b)>=60&&u(b)<=420&&f.push([d.start,b.end])}if(f.length>0)for(let s=1;s+1<r.length;s++){let d=r[s-1],_=r[s],b=r[s+1];if(d.end===null||_.end===null)continue;u(_)>=60&&u(_)<=420&&u(d)>420&&(b.end===null||u(b)>420)&&f.push([_.start,_.end])}}return Zt(f,10)}function Zt(r,f){let u=[];for(let s of r.slice().sort((d,_)=>d[0]-_[0])){let d=u[u.length-1];d&&s[0]-d[1]<=f?d[1]=Math.max(d[1],s[1]):u.push([s[0],s[1]])}return u}let te={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},Gt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},te),gt=10,oe=20,At=.2,St=6,ee=90,Ze=60,Ct=100,It=3,tn=.25,Vt=.7,Mt=5,Me=40,ae=2,le=24,Rt=2,Re=.4,tt=32,xe=90,we=2,ce=4,$e=180,Ne=20,pt=24,$t=65536,kt=1e4;function de(r,f){return String.fromCharCode(r[f+4],r[f+5],r[f+6],r[f+7])}function Oe(r){let f=new DataView(r.buffer,r.byteOffset,r.byteLength),u=0;for(;r.length-u>=8;){let s=f.getUint32(u);if(s<8||u+s>$t)return null;if(de(r,u)==="moof")return u+s;u+=s}return null}function Et(r,f,u,s){let d=[],_=u;for(;s-_>=8;){let b=f.getUint32(_);if(b<8||b>s-_)break;d.push({type:de(r,_),from:_+8,to:_+b}),_+=b}return d}function Se(r){let f=Oe(r);if(f===null||f>r.length)return null;let u=new DataView(r.buffer,r.byteOffset,r.byteLength),s=Et(r,u,0,f).pop();if(!s||s.type!=="moof")return null;let d=Et(r,u,s.from,s.to).filter(E=>E.type==="traf")[0];if(!d)return null;let _=[],b=-1;for(let E of Et(r,u,d.from,d.to)){if(E.type!=="tfhd"&&E.type!=="trun")continue;let R=E.from;if(E.to-R<8)return null;let M=u.getUint32(R)&16777215;if(E.type==="tfhd"){let A=R+8;if(M&1&&(A+=8),M&2&&(A+=4),M&8&&(A+=4),M&16){if(A+4>E.to)return null;b=u.getUint32(A)}}else{let A=u.getUint32(R+4),P=((M&256?1:0)+(M&512?1:0)+(M&1024?1:0)+(M&2048?1:0))*4,N=R+8+(M&1?4:0)+(M&4?4:0);if(A>kt||N+A*P>E.to||!(M&512)&&b<0)return null;for(let V=0;V<A;V++)_.push(M&512?u.getUint32(N+(M&256?4:0)):b),N+=P}}return _}function Ht(r,f,u,s){let d=[],_=0,b=0;for(let E=0;E<r.length;E++){let R=r[E];if(R>=0&&R<s.tiny){_++,b+=R;continue}_>=gt&&_<=oe&&b<=s.mean*_&&R>s.key&&d.push(f+E*u),_=0,b=0}return d}function Ut(r){let f=[];for(let s of r.slice().sort((d,_)=>d-_)){let d=f[f.length-1];d&&s-d[d.length-1]<=At||(d&&s-d[d.length-1]<=Ze?d.push(s):f.push([s]))}let u=[];for(let s=0;s<f.length;s++){let d=f[s],_=f[s+1],b=u[u.length-1];b&&!(b.length>=It&&d[0]-b[b.length-1]<=Ct)&&(b=null),b&&d.length>=It?b.push(...d):b&&_&&_.length>=It&&_[0]-d[d.length-1]<=Ct?(b.push(...d,..._),s++):u.push(d)}return u.filter(s=>s.length>=St&&s[s.length-1]-s[0]>=ee).map(s=>Object.assign([s[1],s[s.length-2]],{first:s[0]}))}function Wt(r,f){let u=f.filter(s=>s[0]<r[1]&&s[1]>r[1])[0];return u?[r[0],u[1]]:r}function he(r,f){let u=f.filter(s=>s.first!==void 0&&s[0]<r[1]&&s[1]>r[0]).map(s=>s.first);return u.length>0?Math.max(r[0],Math.min.apply(null,u)):r[0]}function Le(r,f){return f.filter(u=>u[0]<r[1]&&u[1]>r[1]).reduce((u,s)=>Math.max(u,s[1]),r[1])}function bt(r,f,u){let s=u>0?f:f-Mt+1;if(s<0||s+Mt>r.length)return null;let d=r.slice(s,s+Mt);if(d.some(b=>b[1]===null))return null;let _=b=>b[2]===null||u>0&&b[2]<.5?b[1]:(b[1]+b[2])/2;return _(r[f])>=.5&&d.map(_).sort((b,E)=>b-E)[Mt>>1]>=Vt}function Pt(r,f){let u=f.filter(M=>M[1]!==null&&M[0]>=r[0]&&M[0]<=r[1]),s=u.filter(M=>M[3]).map(M=>M[0]-r[0]).concat([1/0])[0],d=null;for(let M=f.findIndex(A=>A[0]>=r[0])-1;M>=0;M--){let A=bt(f,M,-1);if(A===null)break;if(A){d=f[M+1][0];break}}let _=null,b=f.findIndex(M=>M[0]>r[0]),E=f.findIndex(M=>M[0]>r[1]),R=E>0?bt(f,E,1):null;for(;R===!1;)R=bt(f,++E,1);if(R){let M=A=>A[2]===null?A[1]:Math.max(A[1],A[2]);for(;;){if(E-1>b&&f[E-1][1]!==null&&M(f[E-1])>=Re){E--;continue}let A=0;for(let P=2;P<=Rt+2&&A===0;P++)E-P>b&&f.slice(E-P,E).every(N=>N[1]!==null)&&M(f[E-P])>=(P>Rt+1?Vt:.5)&&(A=P);if(A===0)break;E-=A}f[E-1][1]!==null&&(_=f[E-1][0])}return{from:d,to:_,gone:u.filter(M=>M[3]).length/Math.max(1,u.length),seen:u.length,away:s}}function Dt(r,f,u){let s=null,d=0;for(let _ of r)_[0]<f||_[0]>u||_[1]===null||(_[3]?s=null:(s===null&&(s=_[0]),d=Math.max(d,_[0]-s)));return d}function Ue(r,f,u,s,d,_){let b=[];for(let E of r){let R=_&&u!==null?Pt(E,u):null,M=R===null?null:d&&R.from!==null?R.from:E[0],A=R===null?null:ke(R,s,d);if(R!==null&&Kt(R)&&A!==null&&A>M)Dt(u,M,A)<=tt&&b.push(Object.assign([E[0],E[1]],{first:E.first,from:M,to:A}));else{if(R!==null&&Kt(R)&&A!==null&&Dt(u,E[0],E[1])>tt)continue;f.some(P=>P[0]<=E[0]&&E[1]<=P[1])&&b.push(E)}}return b}function Ft(r,f,u,s){if(!s)return r;let d=Pt(r,f),_=ke(d,u,!1);return _===null||!Kt(d)?r:_<=r[0]?Dt(f,r[0],r[1])<=tt?r:null:Dt(f,r[0],_)<=tt?Object.assign([r[0],_],{first:r.first,placed:!0}):null}function ne(r,f,u,s){let d=[],_=null,b=0,E=!1;for(let P=0;P<f.length;P++){let N=f[P];N[1]!==null&&N[3]?(_===null?(_=[N[0],N[0]],E=P>0&&f[P-1][1]!==null&&!f[P-1][3]):_[1]=N[0],b=0):_!==null&&++b>we&&(E&&d.push(_),_=null,b=0)}_!==null&&E&&d.push(_);let R=r.slice().sort((P,N)=>P-N),M=(P,N)=>N.some(V=>P.first<V[1]&&P[1]>V.first),A=[];for(let P of d){if(P[1]-P[0]<xe||P[1]-P[0]>1200)continue;let N=[];for(let q of R)q<=P[0]-u||q>P[1]+Ne||(N.length===0||q-N[N.length-1]>At)&&N.push(q);if(N.length<ce||N.some((q,lt)=>lt>0&&q-N[lt-1]>$e))continue;let V=Object.assign([N[1],N[N.length-2]],{first:N[0]});!M(V,s)&&!M(V,A)&&A.push(V)}return A}function mt(r,f,u,s,d){let _=d?ne(f,u,s,r).map(b=>Ft(b,u,s,!0)).filter(b=>b!==null&&b.placed):[];return r.map(b=>Ft(b,u,s,d)).filter(b=>b!==null).concat(_)}function ue(r,f,u){if(!u)return null;let s=Pt(Object.assign([r,r],{first:r}),f).to;return s!==null&&s-pt>r?s-pt:null}function Kt(r){return r.seen>0&&r.gone>=tn&&r.away<=le}function ke(r,f,u){return r.to===null?null:r.to-(u?0:ae*f)}function ie(r){return r.channel&&r.strength>=Me}function Ee(r,f){let u=[],s=[];for(let d of r.concat([[1/0,null,null,!1]])){if(d[1]!==null&&d[3]){s.push(d[0]);continue}s.length>=f&&u.push([s[0],s[s.length-1]]),s=[]}return u}return{runs:Qt,captionBreaks:mn,gone:Jt,solid:ve,logoBreaks:Ke,combine:vn,track:xn,score:ut,alone:wn,seenIn:Ie,opens:Lt,markedBreaks:K,merge:Zt,moofEnd:Oe,frameSizes:Se,separatorEnds:Ht,separatedBreaks:Ut,reachSeparated:Wt,offeredFrom:he,askedEnd:Le,placed:Pt,recordingSeparated:Ue,livePlaced:Ft,awaySeparated:ne,liveSeparated:mt,tail:ue,away:Ee,BLACKS:te,PLAYED:Gt,SEP_WIDE_GAP_S:Ct,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function hi(m){let xt=D.LOGO_MAX_S+160,wt=xt+120,_t=3,pn=4096,zt=Math.min.apply(null,Object.keys(D.BLACKS).map(Number)),fn=6,_n=2,qt=480,qn=20,gn=8,Qt=20,mn=64,Jt=5,ve=1,Ce=8,yn=60,bn=4,We=3e4,Ke=4e3,Ye=60,Xe=D.LOGO_MAX_S,Qe=150,Je=1e4,vn=5*60*1e3,xn=10,wn=2,Ie=2e4,ut=240,Lt=135,K=0,Zt=null,te=!1,Gt=null,gt=null,oe=[],At=[],St="none",ee=null,Ze=null,Ct=!1,It=!1,tn=0,Vt=new Map,Mt=[],Me=0,ae="none",le=[],Rt=null,Re=[],tt=null,xe="none",we=-1/0,ce=0,$e=new Map,Ne=null,pt=new Map,$t=new Map,kt=new Map,de=0,Oe=0,Et=null,Se=!1,Ht=null,Ut=!1,Wt="none",he=[],Le=0,bt=new Map,Pt=new Map,Dt=[],Ue=[],Ft=0,ne="",mt=!1,ue=[],Kt=[],ke=-1/0,ie=[],Ee=0,r=new Map,f=[],u=null,s=0,d=[],_=0;function b(o){let a=String(o).indexOf("?");return a<0?String(o):String(o).slice(0,a)}function E(o,a){try{let p=o&&o.contentId,g=!!m.isLive(),c=p?b(p):null;Gt=p||null;let y=a&&a.live_thumbnails_url;gt=g&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null;let w=a&&a.tail_thumbnails_url;It=gt===null&&g&&typeof w=="string"&&w.indexOf("https://")===0,It&&(gt=w.replace(/\/+$/,"")),Ut=g&&!!(a&&a.separated_breaks===!0);let v=!g&&!!(a&&a.recording)&&c!==null;if(Ze=v?R(a.sheets):null,Ct=(v||Ut)&&a.placed_breaks===!0,c!==null&&c===Zt&&g===te){v&&/^error/.test(St)&&(ee={url:Gt,name:Zt,mine:K});return}K++,Zt=c,te=g,Et=null,Se=m.show(!1),oe=[],At=[],St=v?"waiting":"none",Mt=[],Me=0,ae="none",le=[],Rt=null,Re=[],tt=null,xe="none",we=-1/0,ce=0,Ne=null,pt=new Map,$t=new Map,kt=new Map,Wt=Ut?"waiting":"none",he=[],Le=0,bt=new Map,Pt=new Map,Dt=[],Ue=[],Ft=0,ne="",mt=!1,ue=[],Kt=[],ke=-1/0,ie=[],Ee=0,r=new Map,f=[],u=null,s=0,d=[],_=0,ee=v?{url:Gt,name:Zt,mine:K}:null,tn=0}catch{St="error"}}function R(o){if(!o||typeof o!="object")return null;let{interval:a,first:p,last:g,across:c,urls:y}=o,w=v=>Number.isInteger(v)&&v>=0;return!(typeof a=="number"&&a>0&&a<=600)||!w(p)||!w(g)||p>g||!Number.isInteger(c)||c<1||c>100||!Array.isArray(y)||y.length===0||y.length>Qe||!y.every(v=>typeof v=="string"&&v.indexOf("https://")===0)?null:{interval:a,first:p,last:g,across:c,urls:y.slice()}}function M(o,a,p){let g=new Array(o.length),c=0,y=async()=>{for(;c<o.length;){let v=c++;g[v]=await p(o[v],v)}},w=[];for(let v=0;v<Math.min(a,o.length);v++)w.push(y());return Promise.all(w).then(()=>g)}async function A(o){let a=new AbortController,p=setTimeout(()=>a.abort(),Ie);try{let g=await fetch(o,{credentials:"omit",signal:a.signal});if(!g.ok)throw new Error("http "+g.status);return await g.text()}finally{clearTimeout(p)}}function P(o,a,p){return new Promise(g=>{let c=new Image,y=setTimeout(()=>{c.onload=null,c.onerror=null,g(null)},Ie);c.crossOrigin="anonymous",c.onload=()=>{clearTimeout(y);try{Ht===null&&(Ht=document.createElement("canvas")),(Ht.width!==a||Ht.height!==p)&&(Ht.width=a,Ht.height=p);let w=Ht.getContext("2d",{willReadFrequently:!0});w.drawImage(c,0,0,a,p),g(w.getImageData(0,0,a,p).data)}catch{g(null)}},c.onerror=()=>{clearTimeout(y),g(null)},c.src=o})}function N(o,a,p){let g=new Uint8Array(ut*Lt),c=0;for(let y=0;y<Lt;y++){let w=(y*a+p)*4;for(let v=0;v<ut;v++)g[c++]=o[w]*77+o[w+1]*150+o[w+2]*29>>8,w+=4}return g}function V(o){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(o||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function q(o,a){let p=[];for(let g=o.firstElementChild;g;g=g.nextElementSibling)g.localName===a&&p.push(g);return p}function lt(o,a){let p=q(o,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),a).href:a}function Bt(o,a,p,g){let c=g||q(o,"Representation")[0];if(!c)return[];let y=q(o,"SegmentTemplate")[0]||q(c,"SegmentTemplate")[0],w=y&&y.getAttribute("media");if(!w)return[];let v=Number(y.getAttribute("timescale")||1),k=Number(y.getAttribute("presentationTimeOffset")||0),C=(L,U,F)=>L.replace(new RegExp("\\$"+U+"(?:%0(\\d+)d)?\\$","g"),(Q,at)=>at?String(F).padStart(Number(at),"0"):String(F)),$=(L,U)=>new URL(C(C(w.split("$RepresentationID$").join(c.getAttribute("id")),"Time",L),"Number",U),a).href,z=[],W=q(y,"SegmentTimeline")[0];if(W){let L=0,U=Number(y.getAttribute("startNumber")||1),F=q(W,"S");for(let Q=0;Q<F.length;Q++){let at=F[Q];at.getAttribute("t")!==null&&(L=Number(at.getAttribute("t")));let yt=Number(at.getAttribute("d")),pe=Number(at.getAttribute("r")||0);if(!(yt>0))return[];if(pe<0){let Fe=Q+1<F.length?F[Q+1].getAttribute("t"):null,Ei=Fe!==null?Number(Fe):p*v+k;pe=Math.ceil((Ei-L)/yt)-1}if(!(pe>=0))return[];for(let Fe=0;Fe<=pe;Fe++)if(z.push({time:(L-k)/v,duration:yt/v,url:$(L,U)}),L+=yt,U++,z.length>Je)return[]}return z}let I=Number(y.getAttribute("duration"))/v,B=Number(y.getAttribute("startNumber")||1);if(!(I>0))return[];let H=0;y.getAttribute("eptDelta")!==null?H=Number(y.getAttribute("eptDelta"))/v:H=(B-1)*I-k/v,H<0&&-H<I||(H=0);let X=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):B+Math.ceil((p-H)/I)-1;if(!(X>=B)||X-B+1>Je)return[];for(let L=B;L<=X;L++)z.push({time:(L-B)*I+H,duration:I,url:$("",L)});return z}function De(o){for(let a of q(o,"AdaptationSet")){if(a.getAttribute("contentType")!=="video"&&!/^video\//.test(a.getAttribute("mimeType")||""))continue;let p=q(a,"Representation")[0],g=q(a,"SegmentTemplate")[0]||p&&q(p,"SegmentTemplate")[0];if(!g)continue;let c=Number(g.getAttribute("presentationTimeOffset")||0)/Number(g.getAttribute("timescale")||1);return c>0&&isFinite(c)?c:0}return 0}async function Sn(o,a){if(o.length===0)return null;let p=/<p\b[^>]*>([\s\S]*?)<\/p>/g,g=0,c=await M(o,4,async y=>{if(a!==K)return!0;try{let w=await A(y.url).catch(()=>A(y.url)),v;for(p.lastIndex=0;(v=p.exec(w))!==null;)if(v[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return g++,!0}});if(a!==K)throw new Error("superseded");if(g*20>c.length)throw new Error("captions unread");return D.captionBreaks(c,o[0].time,o[0].duration)}async function en(o,a,p,g,c,y,w){if(o.length===0||o.length>Qe||p!==1||!(a>0))return null;let v=a,k=o[0].duration/v,C=D.track(o.length*v,ut,Lt),$=async U=>(await M(U,1,async Q=>{if(c!==K)return!1;let at=await P(o[Q].url,a*ut,Lt);if(at===null&&c===K&&(at=await P(o[Q].url,a*ut,Lt)),at===null)return!1;for(let yt=0;yt<v;yt++)y(Q*v+yt)&&C.add(Q*v+yt,N(at,a*ut,yt*ut));return!0})).every(Q=>Q),z=o.map((U,F)=>F).filter(U=>Array.from({length:v},(F,Q)=>U*v+Q).some(y));if(!await $(w?z:z.filter(U=>U%2===0)))throw new Error("thumbnails unread");let W=C.gone();if(W===null)return null;let I=U=>{if(U<0||U>=o.length)return!1;for(let F=U*v;F<(U+1)*v;F++)if(W[F])return!0;return!1};if(!w&&!await $(z.filter(U=>U%2===1&&(I(U-1)||I(U+1)))))throw new Error("thumbnails unread");let B=C.pictures();if(B===null)return null;let H=[];B.each.forEach((U,F)=>{let Q=o[0].time+F*k;Q>=0&&Q<=g&&H.push(U===null?[Q,null,null,!1]:[Q,U[0],U[1],U[2]])});let X=Math.max(0,k-4);return{breaks:(C.breaks(o[0].time,k)||[]).map(U=>[U[0],U[1]-X]).filter(U=>U[1]>U[0]),pictures:H,step:k,strong:B.strong}}async function kn(o,a,p){if(Vt.has(a)){let g=Vt.get(a);oe=g.breaks,At=g.blacks===null?[]:et(g),St="known",g.blacks===null&&await O(g,p);return}St="searching";try{let g=new DOMParser().parseFromString(await A(o),"application/xml").documentElement,c=g?q(g,"Period"):[],y=g?V(g.getAttribute("mediaPresentationDuration")):NaN;if(g&&(g.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!g||c.length!==1){p===K&&(St="not a recording");return}let w=lt(c[0],lt(g,o)),v=null,k=null,C=!1;for(let B of q(c[0],"AdaptationSet")){let H=q(B,"Representation")[0],X=B.getAttribute("mimeType")||H&&H.getAttribute("mimeType")||"",L=B.getAttribute("contentType")||X.split("/")[0];if(L==="text"&&v===null)v=await Sn(Bt(B,w,y),p);else if(L==="image"&&!C){C=!0;let U=q(B,"EssentialProperty").concat(H?q(H,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],F=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");F&&(k=await en(Bt(B,w,y),Number(F[1]),Number(F[2]),y,p,()=>!0,Ct))}if(p!==K)return}let $=C?null:Ze;if($!==null){let B=De(c[0]),H=$.urls.map((X,L)=>({time:L*$.across*$.interval-B,duration:$.across*$.interval,url:X}));if(k=await en(H,$.across,1,y,p,X=>X>=$.first&&X<=$.last,!0),p!==K)return}let z=k===null?null:k.breaks,W=D.combine(v,z).filter(B=>B[0]>0&&B[1]<y),I={breaks:W,blacks:null,pictures:k&&k.pictures,step:k&&k.step,strong:!!k&&k.strong,period:c[0],base:w,total:y};if(Vt.set(a,I),Vt.size>20&&Vt.delete(Vt.keys().next().value),p!==K)return;oe=W,St="found "+W.length+" (captions "+(v===null?"none":v.length)+", logo "+(z===null?"none":z.length)+($!==null?" from sheets":"")+")",await O(I,p)}catch(g){p===K&&(St="error: "+String(g&&g.message).slice(0,40),setTimeout(()=>{p===K&&/^error/.test(St)&&(ee={url:o,name:a,mine:p})},vn*2**Math.min(tn++,12)))}}async function O(o,a){let p=o.breaks.concat(Ct&&o.pictures!==null?D.away(o.pictures,wn):[]);if(p.length===0){o.blacks=[];return}let g=await Y(o.period,o.base,o.total,p,a);g!==null&&(o.blacks=g,a===K&&(At=et(o),Wt+=", breaks "+At.length+" (placed "+At.filter(c=>c.to!==void 0).length+")"))}function et(o){return D.recordingSeparated(o.blacks,o.breaks,o.pictures,o.step,o.strong,Ct)}async function Y(o,a,p,g,c){let y=[];Nt(o).forEach((I,B)=>{for(let H of Bt(I.set,lt(I.rep,lt(I.set,a)),p,I.rep))y.push({time:H.time,duration:H.duration,url:H.url,height:B})});let w=new Map,v=D.SEP_WIDE_GAP_S,k=g.map(I=>[Math.max(0,I[0]-v),Math.min(p,I[1]+v)]),C=()=>{let I=[];return w.forEach(B=>{typeof B!="string"&&I.push(...B)}),I};for(;;){let I=[];y.forEach((H,X)=>{!w.has(X)&&(!mt||H.height===zt)&&k.some(L=>H.time+H.duration>L[0]&&H.time<L[1])&&I.push(X)});for(let H=0;H<_t&&I.length>0;H++){let X=await M(I,mt?_n:fn,U=>c===K?nn(y[U]):"stopped");if(c!==K)return null;let L=await Gn(I.map(U=>y[U]),X);if(c!==K)return null;if(L){mt=!0,I=I.filter(U=>y[U].height===zt),H=-1;continue}I.forEach((U,F)=>w.set(U,X[F])),I=I.filter((U,F)=>typeof X[F]=="string")}let B=st(k,C(),0,p);if(B.every((H,X)=>H[0]===k[X][0]&&H[1]===k[X][1]))break;k=B}let $=Array.from(w.entries()).filter(([I])=>!mt||y[I].height===zt);if($.length===0)return null;let z=$.filter(([,I])=>typeof I=="string").length,W=C();return Wt="segments "+$.length+(mt?" whole "+zt+"p":"")+", blacks "+W.length+(z>0?", failed "+z:""),z*xn>$.length?null:D.separatedBreaks(W)}function st(o,a,p,g){let c=D.SEP_WIDE_GAP_S,y=w=>a.some(v=>v>w-c&&v<w+c);return o.map(w=>[w[0]>p&&y(w[0])?Math.max(p,w[0]-c):w[0],w[1]<g&&y(w[1])?Math.min(g,w[1]+c):w[1]])}function J(o,a,p,g,c){let y=D.SEP_WIDE_GAP_S,w=o.slice();g?w.push([p-qt,p+y]):a===null&&!c&&w.push([p-qt,p+qt]);for(let k of a||[])w.some(C=>k>=C[0]&&k<=C[1])||w.push([k-y,k+y]);w.sort((k,C)=>k[0]-C[0]);let v=[];for(let k of w){let C=v[v.length-1];C&&k[0]<=C[1]?C[1]=Math.max(C[1],k[1]):v.push([k[0],k[1]])}return v.filter(k=>k[1]>=p-2*qt)}async function ot(o){try{let a=new DOMParser().parseFromString(await A(Gt),"application/xml").documentElement;if(!a||o!==K)return;let p=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){ae="no start time";return}let g=q(a,"Period"),c=g.map(v=>V(v.getAttribute("start"))),y=null,w=g.map((v,k)=>{let C=isFinite(c[k])?p+c[k]:y!==null?y:p,$=V(v.getAttribute("duration")),z=isFinite($)?C+$:k+1<c.length&&isFinite(c[k+1])?p+c[k+1]:null,W=q(v,"EventStream").filter(B=>(B.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),I=[];for(let B of W){let H=Number(B.getAttribute("timescale")||1),X=Number(B.getAttribute("presentationTimeOffset")||0);for(let L of q(B,"Event")){let U=D.opens(new XMLSerializer().serializeToString(L));if(U===null)continue;let F=Number(L.getAttribute("duration")||0)/H;I.push({at:C+(Number(L.getAttribute("presentationTime")||0)-X)/H,duration:F>0?F:null,opens:U})}}return y=z,{start:C,end:z,marks:I,signalled:W.length>0}});Mt=D.markedBreaks(w),ae="periods "+g.length+", breaks "+Mt.length,Ut&&(he=rt(a,p),r=nt(a,p,he),Le=Date.now()/1e3,ie=ie.filter(v=>{let k=r.get(v.name);return k&&Vn(k,v.sizes),!k}))}catch(a){o===K&&(ae="error: "+String(a&&a.message).slice(0,40))}}function rt(o,a){let p=[],g=Date.now()/1e3,c=lt(o,Gt);for(let y of q(o,"Period")){let w=a+(V(y.getAttribute("start"))||0);Nt(y).forEach((v,k)=>{let C=q(v.set,"SegmentTemplate")[0]||q(v.rep,"SegmentTemplate")[0];if(!C||!q(C,"SegmentTimeline")[0])return;let $=lt(v.rep,lt(v.set,lt(y,c)));for(let z of Bt(v.set,$,g-w,v.rep)){let W=w+z.time;p.push({time:W,duration:z.duration,url:z.url,height:k,key:k+" "+W})}})}return p}function nt(o,a,p){let g=new Map(p.map(w=>[it(w.url),w])),c=Date.now()/1e3,y=lt(o,Gt);for(let w of q(o,"Period")){let v=a+(V(w.getAttribute("start"))||0),k=new Set(Array.from(Nt(w).values()).map(C=>C.rep));for(let C of q(w,"AdaptationSet"))if(!(C.getAttribute("contentType")!=="video"&&!/^video\//.test(C.getAttribute("mimeType")||"")))for(let $ of q(C,"Representation")){let z=Number($.getAttribute("height")||C.getAttribute("height"));if(!D.PLAYED[z]||k.has($))continue;let W=q(C,"SegmentTemplate")[0]||q($,"SegmentTemplate")[0];if(!W||!q(W,"SegmentTimeline")[0])continue;let I=lt($,lt(C,lt(w,y)));for(let B of Bt(C,I,c-v,$))g.set(it(B.url),{time:v+B.time,duration:B.duration,height:z})}}return g}function it(o){let a=b(o);return a.slice(a.lastIndexOf("/")+1)}function Nt(o){let a=new Map;for(let p of q(o,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let g of q(p,"Representation")){let c=Number(g.getAttribute("bandwidth")),y=Number(g.getAttribute("height")||p.getAttribute("height"));if(!(c>0)||!D.BLACKS[y])continue;let w=a.get(y);(!w||c<Number(w.rep.getAttribute("bandwidth")))&&a.set(y,{set:p,rep:g})}return a}async function Ot(o,a){let p=new AbortController,g=setTimeout(()=>p.abort(),Ie);try{let c={credentials:"omit",signal:p.signal};a!==null&&(c.headers={Range:"bytes=0-"+(a-1)});let y=await fetch(o,c);if(!y.ok)return"http "+y.status;let w=new Uint8Array(await y.arrayBuffer());return a!==null&&w.length>a?w.subarray(0,a):w}catch(c){return String(c&&c.name||"error")}finally{clearTimeout(g)}}async function nn(o){let a=await Ot(o.url,mt?null:pn);if(typeof a=="string")return a;let p=D.moofEnd(a);if(p===null)return"no header";if(p>a.length&&(a=await Ot(o.url,p)),typeof a=="string")return a;let g=D.frameSizes(a);return g===null||g.length===0?"no frames":D.separatorEnds(g,o.time,o.duration/g.length,D.BLACKS[o.height])}async function Gn(o,a){if(mt||o.length===0||!a.every(y=>y==="TypeError"))return!1;let p=o.filter(y=>y.height===zt).pop(),g=p?await Ot(p.url,null):"none",c=typeof g=="string"?g:await Ot(p.url,pn);return typeof g!="string"&&c==="TypeError"}function fi(o){if(o===void 0)return!1;let a=o.times-_t;return a<0||a<bn&&Date.now()/1e3-o.at>=yn*2**a}function _i(o,a){try{if(!Ut||!a)return;let p=D.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(p===null||p.length===0)return;let g=it(o),c=r.get(g);c?Vn(c,p):(ie.push({name:g,sizes:p}),ie.length>mn&&ie.shift())}catch{}}function Vn(o,a){for(let c of D.separatorEnds(a,o.time,o.duration/a.length,D.PLAYED[o.height]))ue.push(c);let p=[];for(let c of Kt.concat([[o.time,o.time+o.duration]]).sort((y,w)=>y[0]-w[0])){let y=p[p.length-1];y&&c[0]<=y[1]+.1?y[1]=Math.max(y[1],c[1]):p.push([c[0],c[1]])}ke=o.time,Ee++;let g=ke-2*qt;ue=ue.filter(c=>c>=g),Kt=p.filter(c=>c[1]>=g).map(c=>[Math.max(c[0],g),c[1]])}async function gi(o,a,p,g,c){let y=o-qt,v=he.reduce((L,U)=>Math.max(L,U.time+U.duration),-1/0)+(Date.now()/1e3-Le)-Ce,k=Math.min(a-ve,v,o+qt),C=p,$=u===null||o<u-Jt||o>u+(C-s)+Jt,z=Kt.some(L=>L[0]<=o&&L[1]>=o+qn),W=g.some(L=>L[0]<=o-gn&&L[1]>=o-gn),I=$&&(u===null||!(z&&W));u=o,s=C,I&&(_=C),f=J(f,z?ue:null,o,I,C-_<Qt);let B=()=>{let L=[];for(let U of bt.values())for(let F of U.ends)L.push(F);return L},H=new Set;for(;;){let L=he.filter(F=>(!mt||F.height===zt)&&F.time+F.duration>y&&F.time<k&&!H.has(F.key)&&f.some(Q=>F.time+F.duration>Q[0]&&F.time<Q[1])&&(!bt.has(F.key)||fi(Pt.get(F.key))));if(L.forEach(F=>H.add(F.key)),L.length>0){let F=await M(L,mt?_n:fn,nn);if(c!==K)return;let Q=await Gn(L,F);if(c!==K)return;if(Q){mt=!0,Ft+=L.length,ne="TypeError",Wt="segments "+bt.size+", whole "+zt+"p next, failed "+Ft+" ("+ne+")";return}L.forEach((at,yt)=>{let pe=typeof F[yt]=="string";pe?(Pt.set(at.key,{times:(Pt.has(at.key)?Pt.get(at.key).times:0)+1,at:Date.now()/1e3}),Ft++,ne=F[yt]):Pt.delete(at.key),bt.set(at.key,{time:at.time,ends:pe?[]:F[yt]})})}let U=st(f,B(),y,k);if(U.every((F,Q)=>F[0]===f[Q][0]&&F[1]===f[Q][1]))break;f=U}for(let L of Array.from(bt.keys()))bt.get(L).time>=o-2*qt||(bt.delete(L),Pt.delete(L));let X=B();Dt=D.separatedBreaks(X),Ue=X,Wt="segments "+bt.size+(mt?" whole "+zt+"p":"")+", blacks "+X.length+", breaks "+Dt.length+(Ft>0?", failed "+Ft+" ("+ne+")":"")+(Ee>0?", played "+Ee:"")}async function En(o,a,p){let g=[];for(let v=o;v<=a;v+=4)(!pt.has(v)||kt.has(v)&&kt.get(v)<_t)&&g.push(v);if(g.length===0)return;let c=tt,y=gt,w=await M(g,4,async v=>{if(p!==K)return null;let k=await P(y+"/"+v,ut,Lt);if(k===null)return null;let C=N(k,ut,0);return[D.score(c,C),c.lower?D.score(c.lower,C):null]});p!==K||c!==tt||g.forEach((v,k)=>{w[k]===null?kt.set(v,(kt.get(v)||0)+1):kt.delete(v),pt.set(v,w[k]===null?c.usual:w[k][0]),c.lower&&$t.set(v,w[k]===null?c.lower.usual:w[k][1])})}async function Hn(o,a){let p=gt;return(await M(o,4,async g=>{if(a!==K)return null;let c=await P(p+"/"+g,ut,Lt);return c===null?null:N(c,ut,0)})).filter(g=>g!==null)}function Wn(o){if(o.length===0)return null;let a=D.track(o.length,ut,Lt);return o.forEach((p,g)=>a.add(g,p)),a.logo()}async function mi(o,a,p){let g=[];for(let v=o-1200;v<=Math.min(a,o+1200);v+=28)g.push(v);let c=await Hn(g,p);if(p!==K)return;if(c.length===0){Kn(o);return}let y=Wn(c);y!==null&&y.channel&&$e.set(gt,D.alone(y));let w=null;if(y===null){let v=$e.get(gt);if(v&&D.seenIn(v,c,.4))w=v;else if(Ne!==gt){let k=await yi(o,p);if(p!==K)return;k!==null&&($e.set(gt,k),D.seenIn(k,c,.4)&&(w=k))}}we=o,tt=w||y,pt=new Map,$t=new Map,kt=new Map,xe=tt===null?"none in "+c.length+" pictures":"strength "+Math.round(tt.strength)+(tt.lower?", lower one "+Math.round(tt.lower.strength):"")+(w!==null?", kept":""),tt===null?Kn(o):ce=0}function Kn(o){we=o-900+Math.min(900,120*2**ce),120*2**ce<900&&ce++}async function yi(o,a){let p=null;for(let g=0;g<3;g++){let c=o-1200-g*2*1200,y=[];for(let k=c-2*1200;k<c;k+=28)y.push(k);let w=await Hn(y,a);if(a!==K)return null;if(w.length===0){if(g===0)return null;break}let v=Wn(w);if(v!==null&&v.channel){p=D.alone(v);break}}return Ne=gt,p}function Yn(o){let a=o;for(;pt.has(a-4);)a-=4;let p=[],g=[];for(let y=a;pt.has(y);y+=4)p.push(pt.get(y)),tt.lower&&g.push($t.has(y)?$t.get(y):tt.lower.usual);let c=p.map(()=>!0);return{first:a,gone:D.gone(p,tt.usual,c),lowerGone:tt.lower?D.gone(g,tt.lower.usual,c):null}}async function bi(o,a,p,g=!0){let c=Math.floor(o/4)*4,y=Math.floor((a-12)/4)*4;if(c>y)return;let w=Math.abs(c-we),v=le.some(C=>C[0]<=c&&c<=C[1])&&w<=900+D.LOGO_MAX_S;if(w>900&&!v&&await mi(c,y,p),tt===null||p!==K)return;await En(c-64,Math.min(y,c+88),p);for(let C=0;C<4;C++){if(p!==K||!pt.has(c))return;let $=Yn(c),z=$.gone.length,W=$.first+z*4,I=D.runs(D.solid($.gone),D.BRIDGE).concat($.lowerGone?D.runs(D.solid($.lowerGone),D.BRIDGE):[]),B=I.some(L=>L[1]+D.AROUND>=z&&(z-L[0])*4<=xt),H=(c-$.first)/4,X=I.some(L=>L[0]<D.AROUND&&L[1]>=H&&(L[1]+1)*4<=xt);if(B&&W<=y)await En(W,Math.min(y,W+120),p);else if(g&&X&&$.first>c-xt)await En($.first-120,$.first-4,p);else break}if(p!==K||tt===null||!pt.has(c))return;let k=Yn(c);if(le=It?[]:D.logoBreaks(k.gone,k.first,4,k.lowerGone),Ct||It){let C=k.gone.map(($,z)=>{let W=k.first+z*4;if(kt.has(W))return[W,null,null,!1];let I=tt.lower&&$t.has(W)?$t.get(W)/tt.lower.usual:null;return[W,pt.get(W)/tt.usual,I,$]});Rt={channel:tt.channel,each:C}}for(let C of Array.from(pt.keys()))C<c-wt&&pt.delete(C);for(let C of Array.from($t.keys()))C<c-wt&&$t.delete(C);for(let C of Array.from(kt.keys()))C<c-wt&&kt.delete(C)}function vi(o){let a=Mt.filter(p=>p[0]<=o+Ye).pop();return a&&o<a[1]+Xe?a[1]:null}function Pn(){let o=m.liveRange(),a=m.currentTime();if(!o||typeof a!="number"||!isFinite(a)||!isFinite(o.end))return null;let p=m.absoluteTime(a),g=m.absoluteTime(o.end),c=Date.now()/1e3;return typeof p!="number"||typeof g!="number"||!(p>c-86400&&p<c+600)||!(g>=p)?null:{at:p,end:g,wall:c}}async function xi(o){if(de!==o){de=o;try{let a=Pn(),p=d;if(d=Kt,a===null)return;let g=a.end-a.at>60;if((g||Ut)&&Date.now()-Me>=We&&Gt&&(Me=Date.now(),await ot(o)),!g)return;if(Ut&&o===K&&await gi(a.at,a.end,a.wall,p,o),gt!==null&&o===K){let c=It?vi(a.at):a.at;c!==null&&await bi(c,a.end,o,!It)}}catch(a){xe="error: "+String(a&&a.message).slice(0,40)}finally{de===o&&(de=0)}}}function wi(){let o=null;try{let a=m.state();if(Zt!==null&&(a==="playing"||a==="paused")){let p=m.currentTime();if(ee!==null&&a==="playing"){let c=ee;ee=null,c.mine===K&&kn(c.url,c.name,c.mine)}let g=c=>[c[0],c[1]-32];if(te){if(!m.joining()){let c=Pn();if(c!==null){let y=I=>c.at>=I[0]&&c.at<I[1]-1&&I[1]<=c.end-2,w=Ct&&Rt!==null?D.liveSeparated(Dt,Ue,Rt.each,4,Rt.channel):Dt;Re=w.filter(I=>I.placed).map(I=>[Math.round(I[0]),Math.round(I[1])]);let v=w.filter(I=>I.placed),k=le.map(I=>[D.offeredFrom(I,w),D.reachSeparated(g(I),v)[1]]),C=w.filter(y)[0],$=k.filter(I=>I[1]<=c.end-2),z=I=>{let B=It&&Rt!==null?D.tail(I[1],Rt.each,Rt.channel):null;return B===null?I:D.reachSeparated([I[0],B],Mt)},W=Mt.map(z).filter(y)[0]||C&&[C[0],C.placed?C[1]:D.askedEnd(C,$)]||k.filter(y)[0];if(W){let I=m.mediaTime(W[1]);typeof I=="number"&&isFinite(I)&&I>p&&(o=I)}}Date.now()-Oe>=Ke&&(Oe=Date.now(),xi(K))}}else{let c=$=>p>=$[0]&&p<$[1]-1,y=At.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),w=$=>[$[0],y.filter(z=>z.placed&&z[0]<$[1]&&z[1]>$[0]).reduce((z,W)=>Math.min(z,W[1]),$[1])],v=y.filter(c)[0],k=oe.map($=>w([D.offeredFrom($,y),D.reachSeparated(g($),y.filter(z=>z.placed))[1]])),C=v?[v[0],v.placed?v[1]:D.askedEnd(v,k)]:k.filter(c)[0];C&&(o=C[1])}}}catch{o=null}Et=o,Se=m.show(Et!==null)}function Si(){if(Et===null||!Se)return!1;let o=Et;return Et=null,Se=m.show(!1),m.seek(o),!0}function ki(){let o={live:te,offered:Et!==null,skip_to:Et};if(te){o.marked=ae,o.logo=gt===null?"no pictures":xe,o.found=le.length,Ut&&(o.separators=Wt),Ct&&(o.placed=Re);try{let a=Pn();o.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{o.clock="error"}}else o.recording=St,o.breaks=oe.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.separators=Wt,o.separated=At.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.placed=At.filter(a=>a.to!==void 0).map(a=>[Math.round(a.from),Math.round(a.to)]);return o}return{load:E,tick:wi,skip:Si,report:ki,played:_i}}var pi="0.1.22";function Ui(){let m=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(m),e=/wv|WebView/i.test(m)||window.navigator.standalone===!0;return t||e}var Di={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ui(m){if(!m)return"Inconnu";let t=m.toLowerCase();return Di[t]||m.toUpperCase()}function un(m){let t=m.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let l=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(l)}catch{return null}}var zn=class extends be{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return ci`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Ui(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${pi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(l=>l.media_content_id.startsWith("cast:")).map(l=>({mediaContentId:l.media_content_id,title:l.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let l=un(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:l?.desc||null,isFolder:!!l?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let l of e.children){if(!l.media_content_id.startsWith("tonight_program:"))continue;let h=l.media_content_id.split(":");if(h.length<6)continue;let x=h[1],T=decodeURIComponent(h[2]),j=decodeURIComponent(h[3]),Z=parseInt(h[4])*1e3,G=parseInt(h[5])*1e3,dt=h.length>6?decodeURIComponent(h.slice(6).join(":")):"",ct=l.title;ct.startsWith("\u{1F534} ")&&(ct=ct.substring(3));let ht=ct.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ht&&(ct=ht[1]);let ft={mediaContentId:l.media_content_id,title:ct,thumbnail:l.thumbnail,start:Z,end:G,description:dt};n.has(x)||n.set(x,{id:x,name:T,thumbnail:j,programs:[]}),n.get(x).programs.push(ft)}let i=Array.from(n.values());for(let l of i)l.programs.sort((h,x)=>h.start-x.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=un(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),l=null;if(i)try{let ct=i,ht=i.length%4;ht&&(ct+="=".repeat(4-ht)),l=decodeURIComponent(escape(atob(ct.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let h=n.split(":"),x,T,j;h[0]==="program"?(x=h[1],T=h[2]?parseInt(h[2])*1e3:null,j=h[3]?parseInt(h[3])*1e3:null):h[0]==="live"&&(x=h[1]);let Z=t.title.split(" - "),G=Z[0],dt=Z.slice(1).join(" - ")||"Direct";return{id:x,name:G,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:dt,description:l,start:T,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let l=i.children.filter(h=>h.media_content_id.startsWith("replay:")).map(h=>this._parseReplayItem(h,t));this._channelPrograms={...this._channelPrograms,[n]:l}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=un(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let l=i.children.filter(x=>x.media_content_id.startsWith("search_result:")).map(x=>this._parseSearchResult(x)),h=await this._filterResultsWithEpisodes(l,e,n);if(n!==this._searchToken)return;this._searchResults=h,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async h=>{try{let x=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:h.mediaContentId,media_content_type:"search_result"});if(x&&x.children){let T=this._parseEpisodeChildren(x.children);if(T.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[h.mediaContentId]:T}),h}return null}catch(x){return console.error(`[Molotov Panel] Failed to check episodes for "${h.title}":`,x),null}});return(await Promise.all(i)).filter(h=>h!==null)}_parseSearchResult(t){let e=un(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let l of Object.values(n)){let h=l.findIndex(x=>x.mediaContentId===t.mediaContentId);if(h!==-1){this._episodePlaylist=l,this._episodeIndex=h,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let l=i.url,h=i.drm,x=i.selected_track;if(!this._playing||this._currentStreamUrl!==l){this._currentStreamUrl=l,this._streamData={url:l,drm:h,selectedTrack:x,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let T=this._selectedChannel;T?.currentProgram?.start&&T?.currentProgram?.end?(this._isLive=!0,this._programStart=T.currentProgram.start,this._programEnd=T.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let l=e.attributes.active_casts,h=e.attributes.cast_target;this._activeCasts=l,this._focusedCastHost=h||null;let x=h?l[h]?.skip_to:null;this._castSkipTo=typeof x=="number"?x:null,(!this._castPlaying||this._castTarget!==h)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=h,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",h,"total casts:",Object.keys(l).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=hi(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,l="fr";i?.track_audio&&(l=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:l}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,h=>{let x=h.error?.message||h.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",x),this._playerError=x,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,h=>{this._player===e&&this._adSkip&&h.request&&h.request.mediaType==="video"&&h.response&&this._adSkip.played(h.request.url,h.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let l=n();return l===null?null:l+(i-t.currentTime)},mediaTime:i=>{let l=n();return l===null?null:t.currentTime+(i-l)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((l,h)=>({index:h,lang:l.lang,label:ui(l.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(l=>l.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((l,h)=>({index:h,lang:l.lang,label:ui(l.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let l=this._player.getCurrentTrackFor("text");l&&(this._selectedTextIndex=n.findIndex(h=>h.index===l.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let l=t.getCurrentTrackFor("audio")?.lang||"",h="fr";if(e?.track_audio&&(h=e.track_audio),l!==h&&l!=="fra"&&l!=="fre"){let x=n.find(T=>T.lang===h||T.lang==="fra"||T.lang==="fre");!x&&(l==="en"||l==="eng"||l==="qaa")&&(x=n.find(T=>T.lang!=="en"&&T.lang!=="eng"&&T.lang!=="qaa")),x&&(console.log("[Molotov Panel] Switching audio to:",x.lang),t.setCurrentTrack(x))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let h=this._player.duration(),x=i*h;this._player.seek(x)}}else if(this._duration){let l=this.shadowRoot.querySelector("video");l&&(l.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return S`
      ${t?S`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
    `}_renderChannelList(){return S`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?S`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>S`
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
              ${this._isMobile?"":S`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>S`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?S`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return S`
      <div class="content">
        ${this._loading?S`<div class="loading">Chargement des chaines...</div>`:this._error?S`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:S`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return S`
      <div class="content">
        ${this._loadingRecordings?S`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?S`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:S`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return S`
      <div class="content">
        ${this._loadingTonight?S`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?S`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:S`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return S`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),l=Date.now(),h=t.start<=l&&t.end>l,x=t.end<=l;return S`
      <div
        class="tonight-program ${h?"live":""} ${x?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${T=>this._activateOnKey(T,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?S`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${h?S`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?S`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let l=Date.now();this._isLive=t.start<=l&&t.end>l,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let h=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:h,media_content_type:"video"})}catch(h){console.error("[Molotov Panel] Play tonight program failed:",h),this._playerError=h.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],l=this._loadingRecordingEpisodes[e],h=this._recordingEpisodes[e]!==void 0,x=!t.isFolder||h&&i.length<=1;return S`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${T=>this._toggleRecordingExpand(T,t)}
          @keydown=${T=>this._activateOnKey(T,()=>this._toggleRecordingExpand(T,t))}
        >
          ${x?S`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:S`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?S`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${T=>T.target.style.display=""} @error=${T=>T.target.style.display="none"}
              />`:S`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?S`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?S`
              <div class="episodes-list">
                ${l?S`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(T=>S`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(T,t.title)}
                          @keydown=${j=>this._activateOnKey(j,()=>this._playRecordingEpisode(T,t.title))}
                        >
                          ${T.thumbnail?S`<img class="episode-thumb" src=${T.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${T.title}</div>
                            ${T.description?S`<div class="episode-desc">${T.description}</div>`:""}
                          </div>
                        </div>
                      `):S`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return S`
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
        ${this._searching?S`<div class="loading">Recherche...</div>`:this._searchResults.length>0?S`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:S`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],l=this._loadingEpisodes[e];return S`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${h=>this._toggleResultExpand(h,t)}
          @keydown=${h=>this._activateOnKey(h,()=>this._toggleResultExpand(h,t))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?S`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${h=>h.target.style.display=""} @error=${h=>h.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?S`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?S`
              <div class="episodes-list">
                ${l?S`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(h=>S`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(h,t.title)}
                          @keydown=${x=>this._activateOnKey(x,()=>this._playEpisode(h,t.title))}
                        >
                          ${h.thumbnail?S`<img class="episode-thumb" src=${h.thumbnail} loading="lazy" @load=${x=>x.target.style.display=""} @error=${x=>x.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${h.title}</div>
                            ${h.description?S`<div class="episode-desc">${h.description}</div>`:""}
                          </div>
                        </div>
                      `):S`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",l=n&&i?`${n} - ${i}`:"",h=this._expandedChannels[t.id],x=this._channelPrograms[t.id]||[],T=this._loadingPrograms[t.id];return S`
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
                ${l?S`<span class="program-time">(${l})</span>`:""}
              </div>
              ${e?.description?S`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${h?"expanded":""}"
              @click=${j=>this._toggleChannelExpand(j,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${h?S`
              <div class="replay-list">
                ${T?S`<div class="replay-loading">Chargement...</div>`:x.length>0?x.map(j=>S`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(j)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(j))}
                        >
                          ${j.thumbnail?S`<img class="replay-thumb" src=${j.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${j.title}</span>
                            ${j.description?S`<span class="replay-item-desc">${j.description}</span>`:""}
                          </div>
                        </div>
                      `):S`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return S`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?S`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return S`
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

            ${this._playerLoading?S`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?S`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?S`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?S`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:S`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?S`<span>${this._formatClockTime(this._programEnd)}</span>`:S`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?S`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?S`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?S`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?S`
                                <div class="track-menu">
                                  ${this._audioTracks.map(i=>S`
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

                  ${this._textTracks.length>0?S`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?S`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(i=>S`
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return S`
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
                ${this._isLive&&this._programStart?S`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:S`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?S`<span>${this._formatClockTime(this._programEnd)}</span>`:S`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?S`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":S`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,l=n.title||e,h=n.state==="playing";return S`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${x=>this._activateOnKey(x,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${h?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${l}</span>
              <span class="chip-stop" @click=${x=>this._stopSpecificCast(x,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(l){console.error("[Molotov Panel] Focus cast failed:",l)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let l=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:l}),await new Promise(h=>setTimeout(h,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(h){console.error("[Molotov Panel] Stop specific cast failed:",h)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),h=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:h}),this._setCastPosition(h)}catch(x){console.error("[Molotov Panel] Seek failed:",x)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",zn);console.log(`[Molotov Panel] Registered - v${pi}`);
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
