var Tn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var fe=(m,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;m.removeChild(t),t=n}};var Tt=`{{lit-${String(Math.random()).slice(2)}}}`,An=`<!--${Tt}-->`,Xn=new RegExp(`${Tt}|${An}`),Pe="$lit$",_e=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],l=document.createTreeWalker(e.content,133,null,!1),h=0,x=-1,P=0,{strings:j,values:{length:Z}}=t;for(;P<Z;){let q=l.nextNode();if(q===null){l.currentNode=i.pop();continue}if(x++,q.nodeType===1){if(q.hasAttributes()){let ct=q.attributes,{length:lt}=ct,dt=0;for(let ft=0;ft<lt;ft++)Qn(ct[ft].name,Pe)&&dt++;for(;dt-- >0;){let ft=j[P],Xt=sn.exec(ft)[2],xt=Xt.toLowerCase()+Pe,wt=q.getAttribute(xt);q.removeAttribute(xt);let _t=wt.split(Xn);this.parts.push({type:"attribute",index:x,name:Xt,strings:_t}),P+=_t.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),l.currentNode=q.content)}else if(q.nodeType===3){let ct=q.data;if(ct.indexOf(Tt)>=0){let lt=q.parentNode,dt=ct.split(Xn),ft=dt.length-1;for(let Xt=0;Xt<ft;Xt++){let xt,wt=dt[Xt];if(wt==="")xt=jt();else{let _t=sn.exec(wt);_t!==null&&Qn(_t[2],Pe)&&(wt=wt.slice(0,_t.index)+_t[1]+_t[2].slice(0,-Pe.length)+_t[3]),xt=document.createTextNode(wt)}lt.insertBefore(xt,q),this.parts.push({type:"node",index:++x})}dt[ft]===""?(lt.insertBefore(jt(),q),n.push(q)):q.data=dt[ft],P+=ft}}else if(q.nodeType===8)if(q.data===Tt){let ct=q.parentNode;(q.previousSibling===null||x===h)&&(x++,ct.insertBefore(jt(),q)),h=x,this.parts.push({type:"node",index:x}),q.nextSibling===null?q.data="":(n.push(q),x--),P++}else{let ct=-1;for(;(ct=q.data.indexOf(Tt,ct+1))!==-1;)this.parts.push({type:"node",index:-1}),P++}}for(let q of n)q.parentNode.removeChild(q)}},Qn=(m,t)=>{let e=m.length-t.length;return e>=0&&m.slice(e)===t},Be=m=>m.index!==-1,jt=()=>document.createComment(""),sn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var Cn=133;function In(m,t){let{element:{content:e},parts:n}=m,i=document.createTreeWalker(e,Cn,null,!1),l=je(n),h=n[l],x=-1,P=0,j=[],Z=null;for(;i.nextNode();){x++;let q=i.currentNode;for(q.previousSibling===Z&&(Z=null),t.has(q)&&(j.push(q),Z===null&&(Z=q)),Z!==null&&P++;h!==void 0&&h.index===x;)h.index=Z!==null?-1:h.index-P,l=je(n,l),h=n[l]}j.forEach(q=>q.parentNode.removeChild(q))}var Pi=m=>{let t=m.nodeType===11?0:1,e=document.createTreeWalker(m,Cn,null,!1);for(;e.nextNode();)t++;return t},je=(m,t=-1)=>{for(let e=t+1;e<m.length;e++){let n=m[e];if(Be(n))return e}return-1};function Jn(m,t,e=null){let{element:{content:n},parts:i}=m;if(e==null){n.appendChild(t);return}let l=document.createTreeWalker(n,Cn,null,!1),h=je(i),x=0,P=-1;for(;l.nextNode();)for(P++,l.currentNode===e&&(x=Pi(t),e.parentNode.insertBefore(t,e));h!==-1&&i[h].index===P;){if(x>0){for(;h!==-1;)i[h].index+=x,h=je(i,h);return}h=je(i,h)}}var Ti=new WeakMap;var ge=m=>typeof m=="function"&&Ti.has(m);var vt={},rn={};var se=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Tn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),l=0,h=0,x,P=i.nextNode();for(;l<n.length;){if(x=n[l],!Be(x)){this.__parts.push(void 0),l++;continue}for(;h<x.index;)h++,P.nodeName==="TEMPLATE"&&(e.push(P),i.currentNode=P.content),(P=i.nextNode())===null&&(i.currentNode=e.pop(),P=i.nextNode());if(x.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(P.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(P,x.name,x.strings,this.options));l++}return Tn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Zn=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:m=>m}),Ci=` ${Tt} `,Yt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let l=this.strings[i],h=l.lastIndexOf("<!--");n=(h>-1||n)&&l.indexOf("-->",h+1)===-1;let x=sn.exec(l);x===null?e+=l+(n?Ci:An):e+=l.substr(0,x.index)+x[1]+x[2]+Pe+x[3]+Tt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Zn!==void 0&&(e=Zn.createHTML(e)),t.innerHTML=e,t}};var ln=m=>m===null||!(typeof m=="object"||typeof m=="function"),on=m=>Array.isArray(m)||!!(m&&m[Symbol.iterator]),Te=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new ze(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let l=n[0].value;if(typeof l=="symbol")return String(l);if(typeof l=="string"||!on(l))return l}let i="";for(let l=0;l<e;l++){i+=t[l];let h=n[l];if(h!==void 0){let x=h.value;if(ln(x)||!on(x))i+=typeof x=="string"?x:String(x);else for(let P of x)i+=typeof P=="string"?P:String(P)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},ze=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==vt&&(!ln(t)||t!==this.value)&&(this.value=t,ge(t)||(this.committer.dirty=!0))}commit(){for(;ge(this.value);){let t=this.value;this.value=vt,t(this)}this.value!==vt&&this.committer.commit()}},me=class m{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(jt()),this.endNode=t.appendChild(jt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=jt()),t.__insert(this.endNode=jt())}insertAfterPart(t){t.__insert(this.startNode=jt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ge(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=vt,e(this)}let t=this.__pendingValue;t!==vt&&(ln(t)?t!==this.value&&this.__commitText(t):t instanceof Yt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):on(t)?this.__commitIterable(t):t===rn?(this.value=rn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof se&&this.value.template===e)this.value.update(t.values);else{let n=new se(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let l of t)i=e[n],i===void 0&&(i=new m(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(l),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){fe(this.startNode.parentNode,t.nextSibling,this.endNode)}},qe=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;ge(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=vt,e(this)}if(this.__pendingValue===vt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=vt}},Ge=class extends Te{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new an(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},an=class extends ze{},ti=!1;(()=>{try{let m={get capture(){return ti=!0,!1}};window.addEventListener("test",m,m),window.removeEventListener("test",m,m)}catch{}})();var Ve=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;ge(this.__pendingValue);){let l=this.__pendingValue;this.__pendingValue=vt,l(this)}if(this.__pendingValue===vt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Ii(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=vt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Ii=m=>m&&(ti?{capture:m.capture,passive:m.passive,once:m.once}:m.capture);function Mn(m){let t=ye.get(m.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},ye.set(m.type,t));let e=t.stringsArray.get(m.strings);if(e!==void 0)return e;let n=m.strings.join(Tt);return e=t.keyString.get(n),e===void 0&&(e=new _e(m,m.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(m.strings,e),e}var ye=new Map;var re=new WeakMap,Rn=(m,t,e)=>{let n=re.get(t);n===void 0&&(fe(t,t.firstChild),re.set(t,n=new me(Object.assign({templateFactory:Mn},e))),n.appendInto(t)),n.setValue(m),n.commit()};var cn=class{handleAttributeExpressions(t,e,n,i){let l=e[0];return l==="."?new Ge(t,e.slice(1),n).parts:l==="@"?[new Ve(t,e.slice(1),i.eventContext)]:l==="?"?[new qe(t,e.slice(1),n)]:new Te(t,e,n).parts}handleTextExpression(t){return new me(t)}},$n=new cn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(m,...t)=>new Yt(m,t,"html",$n);var ni=(m,t)=>`${m}--${t}`,dn=!0;typeof window.ShadyCSS>"u"?dn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),dn=!1);var Ri=m=>t=>{let e=ni(t.type,m),n=ye.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},ye.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let l=t.strings.join(Tt);if(i=n.keyString.get(l),i===void 0){let h=t.getTemplateElement();dn&&window.ShadyCSS.prepareTemplateDom(h,m),i=new _e(t,h),n.keyString.set(l,i)}return n.stringsArray.set(t.strings,i),i},$i=["html","svg"],Ni=m=>{$i.forEach(t=>{let e=ye.get(ni(t,m));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,l=new Set;Array.from(i.querySelectorAll("style")).forEach(h=>{l.add(h)}),In(n,l)})})},ii=new Set,Oi=(m,t,e)=>{ii.add(m);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:l}=i;if(l===0){window.ShadyCSS.prepareTemplateStyles(n,m);return}let h=document.createElement("style");for(let j=0;j<l;j++){let Z=i[j];Z.parentNode.removeChild(Z),h.textContent+=Z.textContent}Ni(m);let x=n.content;e?Jn(e,h,x.firstChild):x.insertBefore(h,x.firstChild),window.ShadyCSS.prepareTemplateStyles(n,m);let P=x.querySelector("style");if(window.ShadyCSS.nativeShadow&&P!==null)t.insertBefore(P.cloneNode(!0),t.firstChild);else if(e){x.insertBefore(h,x.firstChild);let j=new Set;j.add(h),In(e,j)}},si=(m,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=re.has(t),l=dn&&t.nodeType===11&&!!t.host,h=l&&!ii.has(n),x=h?document.createDocumentFragment():t;if(Rn(m,x,Object.assign({templateFactory:Ri(n)},e)),h){let P=re.get(x);re.delete(x);let j=P.value instanceof se?P.value.template:void 0;Oi(n,x,j),fe(t,t.firstChild),t.appendChild(x),re.set(t,P)}!i&&l&&window.ShadyCSS.styleElement(t.host)};var ri;window.JSCompiler_renameProperty=(m,t)=>m;var Fn={toAttribute(m,t){switch(t){case Boolean:return m?"":null;case Object:case Array:return m==null?m:JSON.stringify(m)}return m},fromAttribute(m,t){switch(t){case Boolean:return m!==null;case Number:return m===null?null:Number(m);case Object:case Array:return JSON.parse(m)}return m}},oi=(m,t)=>t!==m&&(t===t||m===m),Nn={attribute:!0,type:String,converter:Fn,reflect:!1,hasChanged:oi},On=1,Ln=4,Un=8,Dn=16,Bn="finalized",Ae=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Nn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let l=this[t];this[e]=i,this.requestUpdateInternal(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Nn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(Bn)||t.finalize(),this[Bn]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=oi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||Fn,l=typeof i=="function"?i:i.fromAttribute;return l?l(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||Fn.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Nn){let i=this.constructor,l=i._attributeNameForProperty(t,n);if(l!==void 0){let h=i._propertyValueToAttribute(e,n);if(h===void 0)return;this._updateState=this._updateState|Un,h==null?this.removeAttribute(l):this.setAttribute(l,h),this._updateState=this._updateState&~Un}}_attributeToProperty(t,e){if(this._updateState&Un)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let l=n.getPropertyOptions(i);this._updateState=this._updateState|Dn,this[i]=n._propertyValueFromAttribute(e,l),this._updateState=this._updateState&~Dn}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let l=this.constructor;n=n||l.getPropertyOptions(t),l._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&Dn)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|Ln;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&Ln}get hasUpdated(){return this._updateState&On}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&On||(this._updateState=this._updateState|On,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~Ln}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};ri=Bn;Ae[ri]=!0;var ai=Element.prototype,Os=ai.msMatchesSelector||ai.webkitMatchesSelector;var hn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,jn=Symbol(),He=class{constructor(t,e){if(e!==jn)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(hn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},li=m=>new He(String(m),jn),Li=m=>{if(m instanceof He)return m.cssText;if(typeof m=="number")return m;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${m}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},ci=(m,...t)=>{let e=t.reduce((n,i,l)=>n+Li(i)+m[l+1],m[0]);return new He(e,jn)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var di={},be=class extends Ae{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(l,h)=>l.reduceRight((x,P)=>Array.isArray(P)?e(P,x):(x.add(P),x),h),n=e(t,new Set),i=[];n.forEach(l=>i.unshift(l)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!hn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,l)=>i+l.cssText,"");return li(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):hn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==di&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return di}};be.finalized=!0;be.render=si;be.shadowRootOptions={mode:"open"};var U=(()=>{function Qt(r,_){let u=[],s=0;for(;s<r.length;){if(!r[s]){s++;continue}let d=s,f=s+1;for(;f<r.length&&f-d<=_+1;)r[f]&&(d=f),f++;u.push([s,d]),s=d+1}return u}function mn(r,_,u){let s=0;for(let b of r)b&&s++;if(!(u>0)||s*2<r.length)return null;let d=Qt(r,3).filter(b=>(b[1]-b[0]+1)*u>=60),f=[];for(let b=0;b+1<d.length;b++){let T=d[b],R=d[b+1],M=_+(T[1]+1)*u,S=_+R[0]*u,A=0;for(let B=T[1]+1;B<R[0];B++)r[B]&&A++;S-M>=150&&S-M<=800&&A*2<R[0]-T[1]-1&&f.push([M,S])}return f}function Jt(r,_,u){let s=new Array(r.length).fill(!1);for(let d=0;d<r.length;d++){if(!u[d])continue;let f=[];for(let b=Math.max(0,d-2);b<=Math.min(r.length-1,d+2);b++)u[b]&&f.push(r[b]);f.sort((b,T)=>b-T),s[d]=f[f.length>>1]<.5*_}return s}function ve(r){let _=new Array(r.length).fill(!1);for(let u of Qt(r,0))if(u[1]-u[0]+1>=5)for(let s=u[0];s<=u[1];s++)_[s]=!0;return _}function Ce(r,_,u,s,d){let f=ve(r),b=(A,B)=>{if(A<0||B>f.length)return!1;let G=0;for(let H=A;H<B;H++)f[H]||G++;return G>=8},T=A=>{let B=(A[1]+1-A[0])*_;return b(A[0]-15,A[0])&&b(A[1]+1,A[1]+1+15)&&B>=150&&B<=1200},R=Qt(f,7);if(!u||!s)return R.filter(T);let M=d?R.filter(A=>A[1]-A[0]+1>=10):R,S=[];for(let A of yn(M,u,s,_)){let B=M.filter(G=>G[0]>=A[0]&&G[1]<=A[1]);if(T(A)&&(!d||B.length===1||B.some(T)))S.push(A);else for(let G of B)T(G)&&S.push([G[0],G[1]])}return S}function yn(r,_,u,s){let d=[];for(let f of r){let b=d[d.length-1];b&&(f[1]+1-b[0])*s<=1200&&bn(b[1]+1,f[0],_,u)?b[1]=f[1]:d.push([f[0],f[1]])}return d}function bn(r,_,u,s){let d=0;for(let f=r;f<_;f++)(u[f]||s[f])&&d++;return _-r<=29&&d>=_-r-7&&We(u,r,_)<=10&&We(s,r,_)<=12}function We(r,_,u){let s=0,d=0;for(let f=_;f<u;f++)s=r[f]?s+1:0,d=Math.max(d,s);return d}function Ke(r,_,u,s){let d=r,f=s?r.map((S,A)=>!S&&s[A]):null,b=s?r.map((S,A)=>S&&!s[A]):null,T=Ce(d,u,b,f,!0);if(s){d=new Array(r.length).fill(!1);let S=new Array(r.length).fill(!1);for(let A of T)for(let B=A[0];B<=A[1];B++)d[B]=r[B]&&s[B],S[B]=r[B]&&!s[B];T=Ce(d,u,S,f)}let R=ve(d),M=s?Je(r,s,T,_,u):[];return T.map(S=>{let A=Qt(R.slice(S[0],S[1]+1),0),B=Ye(s?Xe(A,S[0],r,s):A);return[_+(S[0]+B[0])*u,_+(S[0]+B[1]+1)*u]}).concat(M)}function Ye(r){let _=0,u=r.length-1;for(;u>_&&r[u][1]-r[u][0]+1<10;)u--;for(;_<u&&r[_][1]-r[_][0]+1<10;)_++;return[r[_][0],r[u][1]]}function Xe(r,_,u,s){let d=[];for(let f of r){let b=d[d.length-1];b&&!Qe(_+b[1]+1,_+f[0],u,s)?b[1]=f[1]:d.push([f[0],f[1]])}return d}function Qe(r,_,u,s){let d=0;for(let f=r;f<_;f++)if(!u[f]&&!s[f]||(d=s[f]?0:d+1,d>=5))return!0;return!1}function Je(r,_,u,s,d){let f=ve(r),b=(R,M)=>{if(R<0||M>f.length)return!1;let S=0;for(let A=R;A<M;A++)f[A]||S++;return S>=12},T=[];for(let R of Ce(_,d)){if(u.some(G=>G[0]<=R[1]&&R[0]<=G[1]))continue;let M=0;for(let G=R[0];G<=R[1];G++)r[G]&&M++;if(M<.5*(R[1]-R[0]+1))continue;let S=-1,A=-1;for(let G=R[0];G<=R[1];G++)f[G]&&(S<0&&(S=G),A=G+1);if(S<0||(A-S)*d<150||!b(S-15,S)||!b(A,A+15))continue;let B=Ye(Xe(Qt(f.slice(R[0],R[1]+1),0),R[0],r,_));T.push([s+(R[0]+B[0])*d,s+(R[0]+B[1]+1)*d])}return T}function vn(r,_){if(r===null)return _||[];if(_===null)return r;let u=[];for(let s of r)for(let d of _){let f=Math.max(s[0],d[0]),b=Math.min(s[1],d[1]);b-f<60||u.push([Math.abs(s[0]-d[0])<=90?d[0]:f,Math.abs(s[1]-d[1])<=90?d[1]:b])}return u}function xn(r,_,u){let s=Math.floor(_*.22),d=Math.floor(u*.22),f=s-1,b=d-1,T=f*b,R=[[0,0],[_-s,0],[0,u-d],[_-s,u-d]],M=R.map(()=>new Uint8Array(T>0?r*T:0)),S=new Array(r).fill(!1),A=-1;function B(N,et){if(!(T<=0||N<0||N>=r||et.length<_*u)){for(let Y=0;Y<R.length;Y++){let st=R[Y][0],J=R[Y][1],ot=M[Y],rt=N*T;for(let nt=0;nt<b;nt++){let it=(J+nt)*_+st;for(let Nt=0;Nt<f;Nt++){let Ot=et[it];ot[rt++]=Math.min(255,Math.abs(et[it+1]-Ot)+Math.abs(et[it+_]-Ot)),it++}}}S[N]=!0}}function G(N,et,Y){let st=M[N],J=new Uint8Array(T);for(let it=0;it<T;it++){Y.fill(0);for(let nn of et)Y[st[nn*T+it]]++;let Nt=0,Ot=0;for(;Nt+Y[Ot]<=et.length>>1;)Nt+=Y[Ot++];J[it]=Ot}let ot=Math.max(1,Array.from(J).sort((it,Nt)=>it-Nt)[Math.floor(T*.92)]),rt=[],nt=0;for(let it=0;it<T;it++)J[it]>=ot&&(rt.push(it),nt+=J[it]);return rt.length===0?null:{corner:N,median:J,mask:rt,strength:nt/rt.length,whole:nt}}function H(N,et,Y,st){let J=null;for(let ot=N;ot<et;ot++){let rt=G(ot,Y,st);rt!==null&&(J===null||rt.strength>J.strength)&&(J=rt)}return J}function pt(N,et){let Y=M[N.corner],st=new Float64Array(r),J=[];for(let ot of et){let rt=ot*T,nt=0;for(let it of N.mask)nt+=Math.min(Y[rt+it],N.median[it]);st[ot]=nt/N.whole,J.push(st[ot])}return J.sort((ot,rt)=>ot-rt),N.score=st,N.usual=J[J.length>>1],N}function Bt(){let N=[];for(let nt=0;nt<r;nt++)S[nt]&&N.push(nt);if(T<=0||N.length<30)return null;let et=new Int32Array(256),Y=nt=>nt!==null&&nt.strength>=25?nt:null,st=nt=>nt!==null&&nt.strength>=30?nt:null,J=H(2,M.length,N,et),ot=A<0?Y(H(0,2,N,et)):A<2?G(A,N,et):null,rt=ot!==null?ot:A<0?Y(J):G(A,N,et);return rt===null?null:(A=rt.corner,pt(rt,N),rt.lower=ot!==null&&st(J)!==null?pt(J,N):null,rt)}function De(N){let et=R[N.corner][0],Y=R[N.corner][1];return{width:_,points:N.mask.map(st=>(Y+Math.floor(st/f))*_+et+st%f),pattern:N.mask.map(st=>N.median[st]),whole:N.whole,usual:N.usual,strength:N.strength,lower:N.lower?De(N.lower):null,channel:N.corner<2}}function Sn(){let N=Bt();return N===null?null:De(N)}function en(){let N=Bt();return N===null?null:Jt(N.score,N.usual,S)}function kn(){let N=Bt();if(N===null)return null;let et=Jt(N.score,N.usual,S),Y=N.lower;return{strong:ie(De(N)),each:S.map((st,J)=>st?[N.score[J]/N.usual,Y?Y.score[J]/Y.usual:null,et[J]]:null)}}return{add:B,logo:Sn,gone:en,pictures:kn,breaks:(N,et)=>{let Y=Bt();if(Y===null)return null;let st=Y.lower?Jt(Y.lower.score,Y.lower.usual,S):null;return Ke(Jt(Y.score,Y.usual,S),N,et,st)}}}function wn(r){return r.lower?Object.assign({},r,{lower:null}):r}function Ie(r,_,u){let s=0;for(let d of _)ht(r,d)>=.5*r.usual&&s++;return s>=u*_.length}function ht(r,_){let u=0;for(let s=0;s<r.points.length;s++){let d=r.points[s],f=_[d];u+=Math.min(Math.abs(_[d+1]-f)+Math.abs(_[d+r.width]-f),r.pattern[s])}return u/r.whole}function Lt(r){let _=String(r).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let u of _){let s;try{s=atob(u)}catch{continue}if(s.length<20||s.charCodeAt(0)!==252)continue;let d=f=>{if(f<0||f>=s.length)throw new RangeError("short");return s.charCodeAt(f)};try{if(d(13)===5&&!(d(18)&128))return(d(19)&128)!==0;for(let f=16;f+4<=s.length;f++){if(s.substr(f,4)!=="CUEI"||d(f-2)!==2)continue;let b=f+8;if(d(b)&128)continue;b++;let T=d(b);b++,T&128||(b+=1+6*d(b)),T&64&&(b+=5),b+=2+d(b+1);let R=d(b);if([34,48,50,52,54].indexOf(R)>=0)return!0;if([35,49,51,53,55].indexOf(R)>=0)return!1}}catch{return null}return null}return null}function K(r){let _=[];if(r.some(u=>u.signalled))for(let u of r)for(let s of u.marks){if(!s.opens)continue;let d=null;if(s.duration!==null)d=s.at+s.duration;else{let f=u.marks.filter(b=>b.at>s.at).map(b=>b.at);d=f.length>0?Math.min.apply(null,f):u.end}d!==null&&d>s.at&&_.push([s.at,d])}else{let u=s=>s.end-s.start;for(let s=1;s+1<r.length;s++){let d=r[s-1],f=r[s],b=r[s+1];if(d.end===null||f.end===null||b.end===null)continue;u(f)<10&&u(d)>=60&&u(d)<=420&&u(b)>=60&&u(b)<=420&&_.push([d.start,b.end])}if(_.length>0)for(let s=1;s+1<r.length;s++){let d=r[s-1],f=r[s],b=r[s+1];if(d.end===null||f.end===null)continue;u(f)>=60&&u(f)<=420&&u(d)>420&&(b.end===null||u(b)>420)&&_.push([f.start,f.end])}}return Zt(_,10)}function Zt(r,_){let u=[];for(let s of r.slice().sort((d,f)=>d[0]-f[0])){let d=u[u.length-1];d&&s[0]-d[1]<=_?d[1]=Math.max(d[1],s[1]):u.push([s[0],s[1]])}return u}let te={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},Gt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},te),gt=10,oe=20,At=.2,St=6,ee=90,Ze=60,Ct=100,It=3,tn=.25,Vt=.7,Mt=5,Me=40,ae=2,le=24,Rt=2,Re=.4,tt=32,xe=90,we=2,ce=4,$e=180,Ne=20,ut=24,$t=65536,kt=1e4;function de(r,_){return String.fromCharCode(r[_+4],r[_+5],r[_+6],r[_+7])}function Oe(r){let _=new DataView(r.buffer,r.byteOffset,r.byteLength),u=0;for(;r.length-u>=8;){let s=_.getUint32(u);if(s<8||u+s>$t)return null;if(de(r,u)==="moof")return u+s;u+=s}return null}function Et(r,_,u,s){let d=[],f=u;for(;s-f>=8;){let b=_.getUint32(f);if(b<8||b>s-f)break;d.push({type:de(r,f),from:f+8,to:f+b}),f+=b}return d}function Se(r){let _=Oe(r);if(_===null||_>r.length)return null;let u=new DataView(r.buffer,r.byteOffset,r.byteLength),s=Et(r,u,0,_).pop();if(!s||s.type!=="moof")return null;let d=Et(r,u,s.from,s.to).filter(T=>T.type==="traf")[0];if(!d)return null;let f=[],b=-1;for(let T of Et(r,u,d.from,d.to)){if(T.type!=="tfhd"&&T.type!=="trun")continue;let R=T.from;if(T.to-R<8)return null;let M=u.getUint32(R)&16777215;if(T.type==="tfhd"){let S=R+8;if(M&1&&(S+=8),M&2&&(S+=4),M&8&&(S+=4),M&16){if(S+4>T.to)return null;b=u.getUint32(S)}}else{let S=u.getUint32(R+4),A=((M&256?1:0)+(M&512?1:0)+(M&1024?1:0)+(M&2048?1:0))*4,B=R+8+(M&1?4:0)+(M&4?4:0);if(S>kt||B+S*A>T.to||!(M&512)&&b<0)return null;for(let G=0;G<S;G++)f.push(M&512?u.getUint32(B+(M&256?4:0)):b),B+=A}}return f}function Ht(r,_,u,s){let d=[],f=0,b=0;for(let T=0;T<r.length;T++){let R=r[T];if(R>=0&&R<s.tiny){f++,b+=R;continue}f>=gt&&f<=oe&&b<=s.mean*f&&R>s.key&&d.push(_+T*u),f=0,b=0}return d}function Ut(r){let _=[];for(let s of r.slice().sort((d,f)=>d-f)){let d=_[_.length-1];d&&s-d[d.length-1]<=At||(d&&s-d[d.length-1]<=Ze?d.push(s):_.push([s]))}let u=[];for(let s=0;s<_.length;s++){let d=_[s],f=_[s+1],b=u[u.length-1];b&&!(b.length>=It&&d[0]-b[b.length-1]<=Ct)&&(b=null),b&&d.length>=It?b.push(...d):b&&f&&f.length>=It&&f[0]-d[d.length-1]<=Ct?(b.push(...d,...f),s++):u.push(d)}return u.filter(s=>s.length>=St&&s[s.length-1]-s[0]>=ee).map(s=>Object.assign([s[1],s[s.length-2]],{first:s[0]}))}function Wt(r,_){let u=_.filter(s=>s[0]<r[1]&&s[1]>r[1])[0];return u?[r[0],u[1]]:r}function he(r,_){let u=_.filter(s=>s.first!==void 0&&s[0]<r[1]&&s[1]>r[0]).map(s=>s.first);return u.length>0?Math.max(r[0],Math.min.apply(null,u)):r[0]}function Le(r,_){return _.filter(u=>u[0]<r[1]&&u[1]>r[1]).reduce((u,s)=>Math.max(u,s[1]),r[1])}function bt(r,_,u){let s=u>0?_:_-Mt+1;if(s<0||s+Mt>r.length)return null;let d=r.slice(s,s+Mt);if(d.some(b=>b[1]===null))return null;let f=b=>b[2]===null||u>0&&b[2]<.5?b[1]:(b[1]+b[2])/2;return f(r[_])>=.5&&d.map(f).sort((b,T)=>b-T)[Mt>>1]>=Vt}function Pt(r,_){let u=_.filter(M=>M[1]!==null&&M[0]>=r[0]&&M[0]<=r[1]),s=u.filter(M=>M[3]).map(M=>M[0]-r[0]).concat([1/0])[0],d=null;for(let M=_.findIndex(S=>S[0]>=r[0])-1;M>=0;M--){let S=bt(_,M,-1);if(S===null)break;if(S){d=_[M+1][0];break}}let f=null,b=_.findIndex(M=>M[0]>r[0]),T=_.findIndex(M=>M[0]>r[1]),R=T>0?bt(_,T,1):null;for(;R===!1;)R=bt(_,++T,1);if(R){let M=S=>S[2]===null?S[1]:Math.max(S[1],S[2]);for(;;){if(T-1>b&&_[T-1][1]!==null&&M(_[T-1])>=Re){T--;continue}let S=0;for(let A=2;A<=Rt+2&&S===0;A++)T-A>b&&_.slice(T-A,T).every(B=>B[1]!==null)&&M(_[T-A])>=(A>Rt+1?Vt:.5)&&(S=A);if(S===0)break;T-=S}_[T-1][1]!==null&&(f=_[T-1][0])}return{from:d,to:f,gone:u.filter(M=>M[3]).length/Math.max(1,u.length),seen:u.length,away:s}}function Dt(r,_,u){let s=null,d=0;for(let f of r)f[0]<_||f[0]>u||f[1]===null||(f[3]?s=null:(s===null&&(s=f[0]),d=Math.max(d,f[0]-s)));return d}function Ue(r,_,u,s,d,f){let b=[];for(let T of r){let R=f&&u!==null?Pt(T,u):null,M=R===null?null:d&&R.from!==null?R.from:T[0],S=R===null?null:ke(R,s,d);if(R!==null&&Kt(R)&&S!==null&&S>M)Dt(u,M,S)<=tt&&b.push(Object.assign([T[0],T[1]],{first:T.first,from:M,to:S}));else{if(R!==null&&Kt(R)&&S!==null&&Dt(u,T[0],T[1])>tt)continue;_.some(A=>A[0]<=T[0]&&T[1]<=A[1])&&b.push(T)}}return b}function Ft(r,_,u,s){if(!s)return r;let d=Pt(r,_),f=ke(d,u,!1);return f===null||!Kt(d)?r:f<=r[0]?Dt(_,r[0],r[1])<=tt?r:null:Dt(_,r[0],f)<=tt?Object.assign([r[0],f],{first:r.first,placed:!0}):null}function ne(r,_,u,s){let d=[],f=null,b=0;for(let S of _)S[1]!==null&&S[3]?(f===null?f=[S[0],S[0]]:f[1]=S[0],b=0):f!==null&&++b>we&&(d.push(f),f=null,b=0);f!==null&&d.push(f);let T=r.slice().sort((S,A)=>S-A),R=(S,A)=>A.some(B=>S.first<B[1]&&S[1]>B.first),M=[];for(let S of d){if(S[1]-S[0]<xe||S[1]-S[0]>1200)continue;let A=[];for(let G of T)G<=S[0]-u||G>S[1]+Ne||(A.length===0||G-A[A.length-1]>At)&&A.push(G);if(A.length<ce||A.some((G,H)=>H>0&&G-A[H-1]>$e))continue;let B=Object.assign([A[1],A[A.length-2]],{first:A[0]});!R(B,s)&&!R(B,M)&&M.push(B)}return M}function mt(r,_,u,s,d){let f=d?ne(_,u,s,r).map(b=>Ft(b,u,s,!0)).filter(b=>b!==null&&b.placed):[];return r.map(b=>Ft(b,u,s,d)).filter(b=>b!==null).concat(f)}function ue(r,_,u){if(!u)return null;let s=Pt(Object.assign([r,r],{first:r}),_).to;return s!==null&&s-ut>r?s-ut:null}function Kt(r){return r.seen>0&&r.gone>=tn&&r.away<=le}function ke(r,_,u){return r.to===null?null:r.to-(u?0:ae*_)}function ie(r){return r.channel&&r.strength>=Me}function Ee(r,_){let u=[],s=[];for(let d of r.concat([[1/0,null,null,!1]])){if(d[1]!==null&&d[3]){s.push(d[0]);continue}s.length>=_&&u.push([s[0],s[s.length-1]]),s=[]}return u}return{runs:Qt,captionBreaks:mn,gone:Jt,solid:ve,logoBreaks:Ke,combine:vn,track:xn,score:ht,alone:wn,seenIn:Ie,opens:Lt,markedBreaks:K,merge:Zt,moofEnd:Oe,frameSizes:Se,separatorEnds:Ht,separatedBreaks:Ut,reachSeparated:Wt,offeredFrom:he,askedEnd:Le,placed:Pt,recordingSeparated:Ue,livePlaced:Ft,awaySeparated:ne,liveSeparated:mt,tail:ue,away:Ee,BLACKS:te,PLAYED:Gt,SEP_WIDE_GAP_S:Ct,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function hi(m){let xt=U.LOGO_MAX_S+160,wt=xt+120,_t=3,pn=4096,zt=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),fn=6,_n=2,qt=480,qn=20,gn=8,Qt=20,mn=64,Jt=5,ve=1,Ce=8,yn=60,bn=4,We=3e4,Ke=4e3,Ye=60,Xe=U.LOGO_MAX_S,Qe=150,Je=1e4,vn=5*60*1e3,xn=10,wn=2,Ie=2e4,ht=240,Lt=135,K=0,Zt=null,te=!1,Gt=null,gt=null,oe=[],At=[],St="none",ee=null,Ze=null,Ct=!1,It=!1,tn=0,Vt=new Map,Mt=[],Me=0,ae="none",le=[],Rt=null,Re=[],tt=null,xe="none",we=-1/0,ce=0,$e=new Map,Ne=null,ut=new Map,$t=new Map,kt=new Map,de=0,Oe=0,Et=null,Se=!1,Ht=null,Ut=!1,Wt="none",he=[],Le=0,bt=new Map,Pt=new Map,Dt=[],Ue=[],Ft=0,ne="",mt=!1,ue=[],Kt=[],ke=-1/0,ie=[],Ee=0,r=new Map,_=[],u=null,s=0,d=[],f=0;function b(o){let a=String(o).indexOf("?");return a<0?String(o):String(o).slice(0,a)}function T(o,a){try{let p=o&&o.contentId,g=!!m.isLive(),c=p?b(p):null;Gt=p||null;let y=a&&a.live_thumbnails_url;gt=g&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null;let w=a&&a.tail_thumbnails_url;It=gt===null&&g&&typeof w=="string"&&w.indexOf("https://")===0,It&&(gt=w.replace(/\/+$/,"")),Ut=g&&!!(a&&a.separated_breaks===!0);let v=!g&&!!(a&&a.recording)&&c!==null;if(Ze=v?R(a.sheets):null,Ct=(v||Ut)&&a.placed_breaks===!0,c!==null&&c===Zt&&g===te){v&&/^error/.test(St)&&(ee={url:Gt,name:Zt,mine:K});return}K++,Zt=c,te=g,Et=null,Se=m.show(!1),oe=[],At=[],St=v?"waiting":"none",Mt=[],Me=0,ae="none",le=[],Rt=null,Re=[],tt=null,xe="none",we=-1/0,ce=0,Ne=null,ut=new Map,$t=new Map,kt=new Map,Wt=Ut?"waiting":"none",he=[],Le=0,bt=new Map,Pt=new Map,Dt=[],Ue=[],Ft=0,ne="",mt=!1,ue=[],Kt=[],ke=-1/0,ie=[],Ee=0,r=new Map,_=[],u=null,s=0,d=[],f=0,ee=v?{url:Gt,name:Zt,mine:K}:null,tn=0}catch{St="error"}}function R(o){if(!o||typeof o!="object")return null;let{interval:a,first:p,last:g,across:c,urls:y}=o,w=v=>Number.isInteger(v)&&v>=0;return!(typeof a=="number"&&a>0&&a<=600)||!w(p)||!w(g)||p>g||!Number.isInteger(c)||c<1||c>100||!Array.isArray(y)||y.length===0||y.length>Qe||!y.every(v=>typeof v=="string"&&v.indexOf("https://")===0)?null:{interval:a,first:p,last:g,across:c,urls:y.slice()}}function M(o,a,p){let g=new Array(o.length),c=0,y=async()=>{for(;c<o.length;){let v=c++;g[v]=await p(o[v],v)}},w=[];for(let v=0;v<Math.min(a,o.length);v++)w.push(y());return Promise.all(w).then(()=>g)}async function S(o){let a=new AbortController,p=setTimeout(()=>a.abort(),Ie);try{let g=await fetch(o,{credentials:"omit",signal:a.signal});if(!g.ok)throw new Error("http "+g.status);return await g.text()}finally{clearTimeout(p)}}function A(o,a,p){return new Promise(g=>{let c=new Image,y=setTimeout(()=>{c.onload=null,c.onerror=null,g(null)},Ie);c.crossOrigin="anonymous",c.onload=()=>{clearTimeout(y);try{Ht===null&&(Ht=document.createElement("canvas")),(Ht.width!==a||Ht.height!==p)&&(Ht.width=a,Ht.height=p);let w=Ht.getContext("2d",{willReadFrequently:!0});w.drawImage(c,0,0,a,p),g(w.getImageData(0,0,a,p).data)}catch{g(null)}},c.onerror=()=>{clearTimeout(y),g(null)},c.src=o})}function B(o,a,p){let g=new Uint8Array(ht*Lt),c=0;for(let y=0;y<Lt;y++){let w=(y*a+p)*4;for(let v=0;v<ht;v++)g[c++]=o[w]*77+o[w+1]*150+o[w+2]*29>>8,w+=4}return g}function G(o){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(o||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function H(o,a){let p=[];for(let g=o.firstElementChild;g;g=g.nextElementSibling)g.localName===a&&p.push(g);return p}function pt(o,a){let p=H(o,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),a).href:a}function Bt(o,a,p,g){let c=g||H(o,"Representation")[0];if(!c)return[];let y=H(o,"SegmentTemplate")[0]||H(c,"SegmentTemplate")[0],w=y&&y.getAttribute("media");if(!w)return[];let v=Number(y.getAttribute("timescale")||1),E=Number(y.getAttribute("presentationTimeOffset")||0),C=(O,L,D)=>O.replace(new RegExp("\\$"+L+"(?:%0(\\d+)d)?\\$","g"),(Q,at)=>at?String(D).padStart(Number(at),"0"):String(D)),$=(O,L)=>new URL(C(C(w.split("$RepresentationID$").join(c.getAttribute("id")),"Time",O),"Number",L),a).href,z=[],W=H(y,"SegmentTimeline")[0];if(W){let O=0,L=Number(y.getAttribute("startNumber")||1),D=H(W,"S");for(let Q=0;Q<D.length;Q++){let at=D[Q];at.getAttribute("t")!==null&&(O=Number(at.getAttribute("t")));let yt=Number(at.getAttribute("d")),pe=Number(at.getAttribute("r")||0);if(!(yt>0))return[];if(pe<0){let Fe=Q+1<D.length?D[Q+1].getAttribute("t"):null,Ei=Fe!==null?Number(Fe):p*v+E;pe=Math.ceil((Ei-O)/yt)-1}if(!(pe>=0))return[];for(let Fe=0;Fe<=pe;Fe++)if(z.push({time:(O-E)/v,duration:yt/v,url:$(O,L)}),O+=yt,L++,z.length>Je)return[]}return z}let I=Number(y.getAttribute("duration"))/v,F=Number(y.getAttribute("startNumber")||1);if(!(I>0))return[];let V=0;y.getAttribute("eptDelta")!==null?V=Number(y.getAttribute("eptDelta"))/v:V=(F-1)*I-E/v,V<0&&-V<I||(V=0);let X=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):F+Math.ceil((p-V)/I)-1;if(!(X>=F)||X-F+1>Je)return[];for(let O=F;O<=X;O++)z.push({time:(O-F)*I+V,duration:I,url:$("",O)});return z}function De(o){for(let a of H(o,"AdaptationSet")){if(a.getAttribute("contentType")!=="video"&&!/^video\//.test(a.getAttribute("mimeType")||""))continue;let p=H(a,"Representation")[0],g=H(a,"SegmentTemplate")[0]||p&&H(p,"SegmentTemplate")[0];if(!g)continue;let c=Number(g.getAttribute("presentationTimeOffset")||0)/Number(g.getAttribute("timescale")||1);return c>0&&isFinite(c)?c:0}return 0}async function Sn(o,a){if(o.length===0)return null;let p=/<p\b[^>]*>([\s\S]*?)<\/p>/g,g=0,c=await M(o,4,async y=>{if(a!==K)return!0;try{let w=await S(y.url).catch(()=>S(y.url)),v;for(p.lastIndex=0;(v=p.exec(w))!==null;)if(v[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return g++,!0}});if(a!==K)throw new Error("superseded");if(g*20>c.length)throw new Error("captions unread");return U.captionBreaks(c,o[0].time,o[0].duration)}async function en(o,a,p,g,c,y,w){if(o.length===0||o.length>Qe||p!==1||!(a>0))return null;let v=a,E=o[0].duration/v,C=U.track(o.length*v,ht,Lt),$=async L=>(await M(L,1,async Q=>{if(c!==K)return!1;let at=await A(o[Q].url,a*ht,Lt);if(at===null&&c===K&&(at=await A(o[Q].url,a*ht,Lt)),at===null)return!1;for(let yt=0;yt<v;yt++)y(Q*v+yt)&&C.add(Q*v+yt,B(at,a*ht,yt*ht));return!0})).every(Q=>Q),z=o.map((L,D)=>D).filter(L=>Array.from({length:v},(D,Q)=>L*v+Q).some(y));if(!await $(w?z:z.filter(L=>L%2===0)))throw new Error("thumbnails unread");let W=C.gone();if(W===null)return null;let I=L=>{if(L<0||L>=o.length)return!1;for(let D=L*v;D<(L+1)*v;D++)if(W[D])return!0;return!1};if(!w&&!await $(z.filter(L=>L%2===1&&(I(L-1)||I(L+1)))))throw new Error("thumbnails unread");let F=C.pictures();if(F===null)return null;let V=[];F.each.forEach((L,D)=>{let Q=o[0].time+D*E;Q>=0&&Q<=g&&V.push(L===null?[Q,null,null,!1]:[Q,L[0],L[1],L[2]])});let X=Math.max(0,E-4);return{breaks:(C.breaks(o[0].time,E)||[]).map(L=>[L[0],L[1]-X]).filter(L=>L[1]>L[0]),pictures:V,step:E,strong:F.strong}}async function kn(o,a,p){if(Vt.has(a)){let g=Vt.get(a);oe=g.breaks,At=g.blacks===null?[]:et(g),St="known",g.blacks===null&&await N(g,p);return}St="searching";try{let g=new DOMParser().parseFromString(await S(o),"application/xml").documentElement,c=g?H(g,"Period"):[],y=g?G(g.getAttribute("mediaPresentationDuration")):NaN;if(g&&(g.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!g||c.length!==1){p===K&&(St="not a recording");return}let w=pt(c[0],pt(g,o)),v=null,E=null,C=!1;for(let F of H(c[0],"AdaptationSet")){let V=H(F,"Representation")[0],X=F.getAttribute("mimeType")||V&&V.getAttribute("mimeType")||"",O=F.getAttribute("contentType")||X.split("/")[0];if(O==="text"&&v===null)v=await Sn(Bt(F,w,y),p);else if(O==="image"&&!C){C=!0;let L=H(F,"EssentialProperty").concat(V?H(V,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],D=/^(\d+)x(\d+)$/.exec(L&&L.getAttribute("value")||"");D&&(E=await en(Bt(F,w,y),Number(D[1]),Number(D[2]),y,p,()=>!0,Ct))}if(p!==K)return}let $=C?null:Ze;if($!==null){let F=De(c[0]),V=$.urls.map((X,O)=>({time:O*$.across*$.interval-F,duration:$.across*$.interval,url:X}));if(E=await en(V,$.across,1,y,p,X=>X>=$.first&&X<=$.last,!0),p!==K)return}let z=E===null?null:E.breaks,W=U.combine(v,z).filter(F=>F[0]>0&&F[1]<y),I={breaks:W,blacks:null,pictures:E&&E.pictures,step:E&&E.step,strong:!!E&&E.strong,period:c[0],base:w,total:y};if(Vt.set(a,I),Vt.size>20&&Vt.delete(Vt.keys().next().value),p!==K)return;oe=W,St="found "+W.length+" (captions "+(v===null?"none":v.length)+", logo "+(z===null?"none":z.length)+($!==null?" from sheets":"")+")",await N(I,p)}catch(g){p===K&&(St="error: "+String(g&&g.message).slice(0,40),setTimeout(()=>{p===K&&/^error/.test(St)&&(ee={url:o,name:a,mine:p})},vn*2**Math.min(tn++,12)))}}async function N(o,a){let p=o.breaks.concat(Ct&&o.pictures!==null?U.away(o.pictures,wn):[]);if(p.length===0){o.blacks=[];return}let g=await Y(o.period,o.base,o.total,p,a);g!==null&&(o.blacks=g,a===K&&(At=et(o),Wt+=", breaks "+At.length+" (placed "+At.filter(c=>c.to!==void 0).length+")"))}function et(o){return U.recordingSeparated(o.blacks,o.breaks,o.pictures,o.step,o.strong,Ct)}async function Y(o,a,p,g,c){let y=[];Nt(o).forEach((I,F)=>{for(let V of Bt(I.set,pt(I.rep,pt(I.set,a)),p,I.rep))y.push({time:V.time,duration:V.duration,url:V.url,height:F})});let w=new Map,v=U.SEP_WIDE_GAP_S,E=g.map(I=>[Math.max(0,I[0]-v),Math.min(p,I[1]+v)]),C=()=>{let I=[];return w.forEach(F=>{typeof F!="string"&&I.push(...F)}),I};for(;;){let I=[];y.forEach((V,X)=>{!w.has(X)&&(!mt||V.height===zt)&&E.some(O=>V.time+V.duration>O[0]&&V.time<O[1])&&I.push(X)});for(let V=0;V<_t&&I.length>0;V++){let X=await M(I,mt?_n:fn,L=>c===K?nn(y[L]):"stopped");if(c!==K)return null;let O=await Gn(I.map(L=>y[L]),X);if(c!==K)return null;if(O){mt=!0,I=I.filter(L=>y[L].height===zt),V=-1;continue}I.forEach((L,D)=>w.set(L,X[D])),I=I.filter((L,D)=>typeof X[D]=="string")}let F=st(E,C(),0,p);if(F.every((V,X)=>V[0]===E[X][0]&&V[1]===E[X][1]))break;E=F}let $=Array.from(w.entries()).filter(([I])=>!mt||y[I].height===zt);if($.length===0)return null;let z=$.filter(([,I])=>typeof I=="string").length,W=C();return Wt="segments "+$.length+(mt?" whole "+zt+"p":"")+", blacks "+W.length+(z>0?", failed "+z:""),z*xn>$.length?null:U.separatedBreaks(W)}function st(o,a,p,g){let c=U.SEP_WIDE_GAP_S,y=w=>a.some(v=>v>w-c&&v<w+c);return o.map(w=>[w[0]>p&&y(w[0])?Math.max(p,w[0]-c):w[0],w[1]<g&&y(w[1])?Math.min(g,w[1]+c):w[1]])}function J(o,a,p,g,c){let y=U.SEP_WIDE_GAP_S,w=o.slice();g?w.push([p-qt,p+y]):a===null&&!c&&w.push([p-qt,p+qt]);for(let E of a||[])w.some(C=>E>=C[0]&&E<=C[1])||w.push([E-y,E+y]);w.sort((E,C)=>E[0]-C[0]);let v=[];for(let E of w){let C=v[v.length-1];C&&E[0]<=C[1]?C[1]=Math.max(C[1],E[1]):v.push([E[0],E[1]])}return v.filter(E=>E[1]>=p-2*qt)}async function ot(o){try{let a=new DOMParser().parseFromString(await S(Gt),"application/xml").documentElement;if(!a||o!==K)return;let p=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){ae="no start time";return}let g=H(a,"Period"),c=g.map(v=>G(v.getAttribute("start"))),y=null,w=g.map((v,E)=>{let C=isFinite(c[E])?p+c[E]:y!==null?y:p,$=G(v.getAttribute("duration")),z=isFinite($)?C+$:E+1<c.length&&isFinite(c[E+1])?p+c[E+1]:null,W=H(v,"EventStream").filter(F=>(F.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),I=[];for(let F of W){let V=Number(F.getAttribute("timescale")||1),X=Number(F.getAttribute("presentationTimeOffset")||0);for(let O of H(F,"Event")){let L=U.opens(new XMLSerializer().serializeToString(O));if(L===null)continue;let D=Number(O.getAttribute("duration")||0)/V;I.push({at:C+(Number(O.getAttribute("presentationTime")||0)-X)/V,duration:D>0?D:null,opens:L})}}return y=z,{start:C,end:z,marks:I,signalled:W.length>0}});Mt=U.markedBreaks(w),ae="periods "+g.length+", breaks "+Mt.length,Ut&&(he=rt(a,p),r=nt(a,p,he),Le=Date.now()/1e3,ie=ie.filter(v=>{let E=r.get(v.name);return E&&Vn(E,v.sizes),!E}))}catch(a){o===K&&(ae="error: "+String(a&&a.message).slice(0,40))}}function rt(o,a){let p=[],g=Date.now()/1e3,c=pt(o,Gt);for(let y of H(o,"Period")){let w=a+(G(y.getAttribute("start"))||0);Nt(y).forEach((v,E)=>{let C=H(v.set,"SegmentTemplate")[0]||H(v.rep,"SegmentTemplate")[0];if(!C||!H(C,"SegmentTimeline")[0])return;let $=pt(v.rep,pt(v.set,pt(y,c)));for(let z of Bt(v.set,$,g-w,v.rep)){let W=w+z.time;p.push({time:W,duration:z.duration,url:z.url,height:E,key:E+" "+W})}})}return p}function nt(o,a,p){let g=new Map(p.map(w=>[it(w.url),w])),c=Date.now()/1e3,y=pt(o,Gt);for(let w of H(o,"Period")){let v=a+(G(w.getAttribute("start"))||0),E=new Set(Array.from(Nt(w).values()).map(C=>C.rep));for(let C of H(w,"AdaptationSet"))if(!(C.getAttribute("contentType")!=="video"&&!/^video\//.test(C.getAttribute("mimeType")||"")))for(let $ of H(C,"Representation")){let z=Number($.getAttribute("height")||C.getAttribute("height"));if(!U.PLAYED[z]||E.has($))continue;let W=H(C,"SegmentTemplate")[0]||H($,"SegmentTemplate")[0];if(!W||!H(W,"SegmentTimeline")[0])continue;let I=pt($,pt(C,pt(w,y)));for(let F of Bt(C,I,c-v,$))g.set(it(F.url),{time:v+F.time,duration:F.duration,height:z})}}return g}function it(o){let a=b(o);return a.slice(a.lastIndexOf("/")+1)}function Nt(o){let a=new Map;for(let p of H(o,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let g of H(p,"Representation")){let c=Number(g.getAttribute("bandwidth")),y=Number(g.getAttribute("height")||p.getAttribute("height"));if(!(c>0)||!U.BLACKS[y])continue;let w=a.get(y);(!w||c<Number(w.rep.getAttribute("bandwidth")))&&a.set(y,{set:p,rep:g})}return a}async function Ot(o,a){let p=new AbortController,g=setTimeout(()=>p.abort(),Ie);try{let c={credentials:"omit",signal:p.signal};a!==null&&(c.headers={Range:"bytes=0-"+(a-1)});let y=await fetch(o,c);if(!y.ok)return"http "+y.status;let w=new Uint8Array(await y.arrayBuffer());return a!==null&&w.length>a?w.subarray(0,a):w}catch(c){return String(c&&c.name||"error")}finally{clearTimeout(g)}}async function nn(o){let a=await Ot(o.url,mt?null:pn);if(typeof a=="string")return a;let p=U.moofEnd(a);if(p===null)return"no header";if(p>a.length&&(a=await Ot(o.url,p)),typeof a=="string")return a;let g=U.frameSizes(a);return g===null||g.length===0?"no frames":U.separatorEnds(g,o.time,o.duration/g.length,U.BLACKS[o.height])}async function Gn(o,a){if(mt||o.length===0||!a.every(y=>y==="TypeError"))return!1;let p=o.filter(y=>y.height===zt).pop(),g=p?await Ot(p.url,null):"none",c=typeof g=="string"?g:await Ot(p.url,pn);return typeof g!="string"&&c==="TypeError"}function fi(o){if(o===void 0)return!1;let a=o.times-_t;return a<0||a<bn&&Date.now()/1e3-o.at>=yn*2**a}function _i(o,a){try{if(!Ut||!a)return;let p=U.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(p===null||p.length===0)return;let g=it(o),c=r.get(g);c?Vn(c,p):(ie.push({name:g,sizes:p}),ie.length>mn&&ie.shift())}catch{}}function Vn(o,a){for(let c of U.separatorEnds(a,o.time,o.duration/a.length,U.PLAYED[o.height]))ue.push(c);let p=[];for(let c of Kt.concat([[o.time,o.time+o.duration]]).sort((y,w)=>y[0]-w[0])){let y=p[p.length-1];y&&c[0]<=y[1]+.1?y[1]=Math.max(y[1],c[1]):p.push([c[0],c[1]])}ke=o.time,Ee++;let g=ke-2*qt;ue=ue.filter(c=>c>=g),Kt=p.filter(c=>c[1]>=g).map(c=>[Math.max(c[0],g),c[1]])}async function gi(o,a,p,g,c){let y=o-qt,v=he.reduce((O,L)=>Math.max(O,L.time+L.duration),-1/0)+(Date.now()/1e3-Le)-Ce,E=Math.min(a-ve,v,o+qt),C=p,$=u===null||o<u-Jt||o>u+(C-s)+Jt,z=Kt.some(O=>O[0]<=o&&O[1]>=o+qn),W=g.some(O=>O[0]<=o-gn&&O[1]>=o-gn),I=$&&(u===null||!(z&&W));u=o,s=C,I&&(f=C),_=J(_,z?ue:null,o,I,C-f<Qt);let F=()=>{let O=[];for(let L of bt.values())for(let D of L.ends)O.push(D);return O},V=new Set;for(;;){let O=he.filter(D=>(!mt||D.height===zt)&&D.time+D.duration>y&&D.time<E&&!V.has(D.key)&&_.some(Q=>D.time+D.duration>Q[0]&&D.time<Q[1])&&(!bt.has(D.key)||fi(Pt.get(D.key))));if(O.forEach(D=>V.add(D.key)),O.length>0){let D=await M(O,mt?_n:fn,nn);if(c!==K)return;let Q=await Gn(O,D);if(c!==K)return;if(Q){mt=!0,Ft+=O.length,ne="TypeError",Wt="segments "+bt.size+", whole "+zt+"p next, failed "+Ft+" ("+ne+")";return}O.forEach((at,yt)=>{let pe=typeof D[yt]=="string";pe?(Pt.set(at.key,{times:(Pt.has(at.key)?Pt.get(at.key).times:0)+1,at:Date.now()/1e3}),Ft++,ne=D[yt]):Pt.delete(at.key),bt.set(at.key,{time:at.time,ends:pe?[]:D[yt]})})}let L=st(_,F(),y,E);if(L.every((D,Q)=>D[0]===_[Q][0]&&D[1]===_[Q][1]))break;_=L}for(let O of Array.from(bt.keys()))bt.get(O).time>=o-2*qt||(bt.delete(O),Pt.delete(O));let X=F();Dt=U.separatedBreaks(X),Ue=X,Wt="segments "+bt.size+(mt?" whole "+zt+"p":"")+", blacks "+X.length+", breaks "+Dt.length+(Ft>0?", failed "+Ft+" ("+ne+")":"")+(Ee>0?", played "+Ee:"")}async function En(o,a,p){let g=[];for(let v=o;v<=a;v+=4)(!ut.has(v)||kt.has(v)&&kt.get(v)<_t)&&g.push(v);if(g.length===0)return;let c=tt,y=gt,w=await M(g,4,async v=>{if(p!==K)return null;let E=await A(y+"/"+v,ht,Lt);if(E===null)return null;let C=B(E,ht,0);return[U.score(c,C),c.lower?U.score(c.lower,C):null]});p!==K||c!==tt||g.forEach((v,E)=>{w[E]===null?kt.set(v,(kt.get(v)||0)+1):kt.delete(v),ut.set(v,w[E]===null?c.usual:w[E][0]),c.lower&&$t.set(v,w[E]===null?c.lower.usual:w[E][1])})}async function Hn(o,a){let p=gt;return(await M(o,4,async g=>{if(a!==K)return null;let c=await A(p+"/"+g,ht,Lt);return c===null?null:B(c,ht,0)})).filter(g=>g!==null)}function Wn(o){if(o.length===0)return null;let a=U.track(o.length,ht,Lt);return o.forEach((p,g)=>a.add(g,p)),a.logo()}async function mi(o,a,p){let g=[];for(let v=o-1200;v<=Math.min(a,o+1200);v+=28)g.push(v);let c=await Hn(g,p);if(p!==K)return;if(c.length===0){Kn(o);return}let y=Wn(c);y!==null&&y.channel&&$e.set(gt,U.alone(y));let w=null;if(y===null){let v=$e.get(gt);if(v&&U.seenIn(v,c,.4))w=v;else if(Ne!==gt){let E=await yi(o,p);if(p!==K)return;E!==null&&($e.set(gt,E),U.seenIn(E,c,.4)&&(w=E))}}we=o,tt=w||y,ut=new Map,$t=new Map,kt=new Map,xe=tt===null?"none in "+c.length+" pictures":"strength "+Math.round(tt.strength)+(tt.lower?", lower one "+Math.round(tt.lower.strength):"")+(w!==null?", kept":""),tt===null?Kn(o):ce=0}function Kn(o){we=o-900+Math.min(900,120*2**ce),120*2**ce<900&&ce++}async function yi(o,a){let p=null;for(let g=0;g<3;g++){let c=o-1200-g*2*1200,y=[];for(let E=c-2*1200;E<c;E+=28)y.push(E);let w=await Hn(y,a);if(a!==K)return null;if(w.length===0){if(g===0)return null;break}let v=Wn(w);if(v!==null&&v.channel){p=U.alone(v);break}}return Ne=gt,p}function Yn(o){let a=o;for(;ut.has(a-4);)a-=4;let p=[],g=[];for(let y=a;ut.has(y);y+=4)p.push(ut.get(y)),tt.lower&&g.push($t.has(y)?$t.get(y):tt.lower.usual);let c=p.map(()=>!0);return{first:a,gone:U.gone(p,tt.usual,c),lowerGone:tt.lower?U.gone(g,tt.lower.usual,c):null}}async function bi(o,a,p,g=!0){let c=Math.floor(o/4)*4,y=Math.floor((a-12)/4)*4;if(c>y)return;let w=Math.abs(c-we),v=le.some(C=>C[0]<=c&&c<=C[1])&&w<=900+U.LOGO_MAX_S;if(w>900&&!v&&await mi(c,y,p),tt===null||p!==K)return;await En(c-64,Math.min(y,c+88),p);for(let C=0;C<4;C++){if(p!==K||!ut.has(c))return;let $=Yn(c),z=$.gone.length,W=$.first+z*4,I=U.runs(U.solid($.gone),U.BRIDGE).concat($.lowerGone?U.runs(U.solid($.lowerGone),U.BRIDGE):[]),F=I.some(O=>O[1]+U.AROUND>=z&&(z-O[0])*4<=xt),V=(c-$.first)/4,X=I.some(O=>O[0]<U.AROUND&&O[1]>=V&&(O[1]+1)*4<=xt);if(F&&W<=y)await En(W,Math.min(y,W+120),p);else if(g&&X&&$.first>c-xt)await En($.first-120,$.first-4,p);else break}if(p!==K||tt===null||!ut.has(c))return;let E=Yn(c);if(le=It?[]:U.logoBreaks(E.gone,E.first,4,E.lowerGone),Ct||It){let C=E.gone.map(($,z)=>{let W=E.first+z*4;if(kt.has(W))return[W,null,null,!1];let I=tt.lower&&$t.has(W)?$t.get(W)/tt.lower.usual:null;return[W,ut.get(W)/tt.usual,I,$]});Rt={channel:tt.channel,each:C}}for(let C of Array.from(ut.keys()))C<c-wt&&ut.delete(C);for(let C of Array.from($t.keys()))C<c-wt&&$t.delete(C);for(let C of Array.from(kt.keys()))C<c-wt&&kt.delete(C)}function vi(o){let a=Mt.filter(p=>p[0]<=o+Ye).pop();return a&&o<a[1]+Xe?a[1]:null}function Pn(){let o=m.liveRange(),a=m.currentTime();if(!o||typeof a!="number"||!isFinite(a)||!isFinite(o.end))return null;let p=m.absoluteTime(a),g=m.absoluteTime(o.end),c=Date.now()/1e3;return typeof p!="number"||typeof g!="number"||!(p>c-86400&&p<c+600)||!(g>=p)?null:{at:p,end:g,wall:c}}async function xi(o){if(de!==o){de=o;try{let a=Pn(),p=d;if(d=Kt,a===null)return;let g=a.end-a.at>60;if((g||Ut)&&Date.now()-Me>=We&&Gt&&(Me=Date.now(),await ot(o)),!g)return;if(Ut&&o===K&&await gi(a.at,a.end,a.wall,p,o),gt!==null&&o===K){let c=It?vi(a.at):a.at;c!==null&&await bi(c,a.end,o,!It)}}catch(a){xe="error: "+String(a&&a.message).slice(0,40)}finally{de===o&&(de=0)}}}function wi(){let o=null;try{let a=m.state();if(Zt!==null&&(a==="playing"||a==="paused")){let p=m.currentTime();if(ee!==null&&a==="playing"){let c=ee;ee=null,c.mine===K&&kn(c.url,c.name,c.mine)}let g=c=>[c[0],c[1]-32];if(te){if(!m.joining()){let c=Pn();if(c!==null){let y=I=>c.at>=I[0]&&c.at<I[1]-1&&I[1]<=c.end-2,w=Ct&&Rt!==null?U.liveSeparated(Dt,Ue,Rt.each,4,Rt.channel):Dt;Re=w.filter(I=>I.placed).map(I=>[Math.round(I[0]),Math.round(I[1])]);let v=w.filter(I=>I.placed),E=le.map(I=>[U.offeredFrom(I,w),U.reachSeparated(g(I),v)[1]]),C=w.filter(y)[0],$=E.filter(I=>I[1]<=c.end-2),z=I=>{let F=It&&Rt!==null?U.tail(I[1],Rt.each,Rt.channel):null;return F===null?I:U.reachSeparated([I[0],F],Mt)},W=Mt.map(z).filter(y)[0]||C&&[C[0],C.placed?C[1]:U.askedEnd(C,$)]||E.filter(y)[0];if(W){let I=m.mediaTime(W[1]);typeof I=="number"&&isFinite(I)&&I>p&&(o=I)}}Date.now()-Oe>=Ke&&(Oe=Date.now(),xi(K))}}else{let c=$=>p>=$[0]&&p<$[1]-1,y=At.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),w=$=>[$[0],y.filter(z=>z.placed&&z[0]<$[1]&&z[1]>$[0]).reduce((z,W)=>Math.min(z,W[1]),$[1])],v=y.filter(c)[0],E=oe.map($=>w([U.offeredFrom($,y),U.reachSeparated(g($),y.filter(z=>z.placed))[1]])),C=v?[v[0],v.placed?v[1]:U.askedEnd(v,E)]:E.filter(c)[0];C&&(o=C[1])}}}catch{o=null}Et=o,Se=m.show(Et!==null)}function Si(){if(Et===null||!Se)return!1;let o=Et;return Et=null,Se=m.show(!1),m.seek(o),!0}function ki(){let o={live:te,offered:Et!==null,skip_to:Et};if(te){o.marked=ae,o.logo=gt===null?"no pictures":xe,o.found=le.length,Ut&&(o.separators=Wt),Ct&&(o.placed=Re);try{let a=Pn();o.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{o.clock="error"}}else o.recording=St,o.breaks=oe.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.separators=Wt,o.separated=At.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.placed=At.filter(a=>a.to!==void 0).map(a=>[Math.round(a.from),Math.round(a.to)]);return o}return{load:T,tick:wi,skip:Si,report:ki,played:_i}}var pi="0.1.22";function Ui(){let m=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(m),e=/wv|WebView/i.test(m)||window.navigator.standalone===!0;return t||e}var Di={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ui(m){if(!m)return"Inconnu";let t=m.toLowerCase();return Di[t]||m.toUpperCase()}function un(m){let t=m.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let l=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(l)}catch{return null}}var zn=class extends be{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return ci`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Ui(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${pi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(l=>l.media_content_id.startsWith("cast:")).map(l=>({mediaContentId:l.media_content_id,title:l.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let l=un(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:l?.desc||null,isFolder:!!l?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let l of e.children){if(!l.media_content_id.startsWith("tonight_program:"))continue;let h=l.media_content_id.split(":");if(h.length<6)continue;let x=h[1],P=decodeURIComponent(h[2]),j=decodeURIComponent(h[3]),Z=parseInt(h[4])*1e3,q=parseInt(h[5])*1e3,ct=h.length>6?decodeURIComponent(h.slice(6).join(":")):"",lt=l.title;lt.startsWith("\u{1F534} ")&&(lt=lt.substring(3));let dt=lt.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);dt&&(lt=dt[1]);let ft={mediaContentId:l.media_content_id,title:lt,thumbnail:l.thumbnail,start:Z,end:q,description:ct};n.has(x)||n.set(x,{id:x,name:P,thumbnail:j,programs:[]}),n.get(x).programs.push(ft)}let i=Array.from(n.values());for(let l of i)l.programs.sort((h,x)=>h.start-x.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=un(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),l=null;if(i)try{let lt=i,dt=i.length%4;dt&&(lt+="=".repeat(4-dt)),l=decodeURIComponent(escape(atob(lt.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let h=n.split(":"),x,P,j;h[0]==="program"?(x=h[1],P=h[2]?parseInt(h[2])*1e3:null,j=h[3]?parseInt(h[3])*1e3:null):h[0]==="live"&&(x=h[1]);let Z=t.title.split(" - "),q=Z[0],ct=Z.slice(1).join(" - ")||"Direct";return{id:x,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:ct,description:l,start:P,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let l=i.children.filter(h=>h.media_content_id.startsWith("replay:")).map(h=>this._parseReplayItem(h,t));this._channelPrograms={...this._channelPrograms,[n]:l}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=un(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let l=i.children.filter(x=>x.media_content_id.startsWith("search_result:")).map(x=>this._parseSearchResult(x)),h=await this._filterResultsWithEpisodes(l,e,n);if(n!==this._searchToken)return;this._searchResults=h,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async h=>{try{let x=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:h.mediaContentId,media_content_type:"search_result"});if(x&&x.children){let P=this._parseEpisodeChildren(x.children);if(P.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[h.mediaContentId]:P}),h}return null}catch(x){return console.error(`[Molotov Panel] Failed to check episodes for "${h.title}":`,x),null}});return(await Promise.all(i)).filter(h=>h!==null)}_parseSearchResult(t){let e=un(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let l of Object.values(n)){let h=l.findIndex(x=>x.mediaContentId===t.mediaContentId);if(h!==-1){this._episodePlaylist=l,this._episodeIndex=h,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let l=i.url,h=i.drm,x=i.selected_track;if(!this._playing||this._currentStreamUrl!==l){this._currentStreamUrl=l,this._streamData={url:l,drm:h,selectedTrack:x,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let P=this._selectedChannel;P?.currentProgram?.start&&P?.currentProgram?.end?(this._isLive=!0,this._programStart=P.currentProgram.start,this._programEnd=P.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let l=e.attributes.active_casts,h=e.attributes.cast_target;this._activeCasts=l,this._focusedCastHost=h||null;let x=h?l[h]?.skip_to:null;this._castSkipTo=typeof x=="number"?x:null,(!this._castPlaying||this._castTarget!==h)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=h,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",h,"total casts:",Object.keys(l).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=hi(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,l="fr";i?.track_audio&&(l=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:l}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,h=>{let x=h.error?.message||h.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",x),this._playerError=x,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,h=>{this._player===e&&this._adSkip&&h.request&&h.request.mediaType==="video"&&h.response&&this._adSkip.played(h.request.url,h.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let l=n();return l===null?null:l+(i-t.currentTime)},mediaTime:i=>{let l=n();return l===null?null:t.currentTime+(i-l)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((l,h)=>({index:h,lang:l.lang,label:ui(l.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(l=>l.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((l,h)=>({index:h,lang:l.lang,label:ui(l.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let l=this._player.getCurrentTrackFor("text");l&&(this._selectedTextIndex=n.findIndex(h=>h.index===l.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let l=t.getCurrentTrackFor("audio")?.lang||"",h="fr";if(e?.track_audio&&(h=e.track_audio),l!==h&&l!=="fra"&&l!=="fre"){let x=n.find(P=>P.lang===h||P.lang==="fra"||P.lang==="fre");!x&&(l==="en"||l==="eng"||l==="qaa")&&(x=n.find(P=>P.lang!=="en"&&P.lang!=="eng"&&P.lang!=="qaa")),x&&(console.log("[Molotov Panel] Switching audio to:",x.lang),t.setCurrentTrack(x))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let h=this._player.duration(),x=i*h;this._player.seek(x)}}else if(this._duration){let l=this.shadowRoot.querySelector("video");l&&(l.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return k`
      ${t?k`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),l=Date.now(),h=t.start<=l&&t.end>l,x=t.end<=l;return k`
      <div
        class="tonight-program ${h?"live":""} ${x?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${P=>this._activateOnKey(P,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?k`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${h?k`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?k`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let l=Date.now();this._isLive=t.start<=l&&t.end>l,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let h=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:h,media_content_type:"video"})}catch(h){console.error("[Molotov Panel] Play tonight program failed:",h),this._playerError=h.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],l=this._loadingRecordingEpisodes[e],h=this._recordingEpisodes[e]!==void 0,x=!t.isFolder||h&&i.length<=1;return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${P=>this._toggleRecordingExpand(P,t)}
          @keydown=${P=>this._activateOnKey(P,()=>this._toggleRecordingExpand(P,t))}
        >
          ${x?k`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:k`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?k`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"}
              />`:k`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?k`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?k`
              <div class="episodes-list">
                ${l?k`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(P=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(P,t.title)}
                          @keydown=${j=>this._activateOnKey(j,()=>this._playRecordingEpisode(P,t.title))}
                        >
                          ${P.thumbnail?k`<img class="episode-thumb" src=${P.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${P.title}</div>
                            ${P.description?k`<div class="episode-desc">${P.description}</div>`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],l=this._loadingEpisodes[e];return k`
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
          ${t.thumbnail?k`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${h=>h.target.style.display=""} @error=${h=>h.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?k`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?k`
              <div class="episodes-list">
                ${l?k`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(h=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(h,t.title)}
                          @keydown=${x=>this._activateOnKey(x,()=>this._playEpisode(h,t.title))}
                        >
                          ${h.thumbnail?k`<img class="episode-thumb" src=${h.thumbnail} loading="lazy" @load=${x=>x.target.style.display=""} @error=${x=>x.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${h.title}</div>
                            ${h.description?k`<div class="episode-desc">${h.description}</div>`:""}
                          </div>
                        </div>
                      `):k`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",l=n&&i?`${n} - ${i}`:"",h=this._expandedChannels[t.id],x=this._channelPrograms[t.id]||[],P=this._loadingPrograms[t.id];return k`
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
                ${l?k`<span class="program-time">(${l})</span>`:""}
              </div>
              ${e?.description?k`<div class="program-next">${e.description}</div>`:""}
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
        ${h?k`
              <div class="replay-list">
                ${P?k`<div class="replay-loading">Chargement...</div>`:x.length>0?x.map(j=>k`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(j)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(j))}
                        >
                          ${j.thumbnail?k`<img class="replay-thumb" src=${j.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${j.title}</span>
                            ${j.description?k`<span class="replay-item-desc">${j.description}</span>`:""}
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return k`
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
                                  ${this._audioTracks.map(i=>k`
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

                  ${this._textTracks.length>0?k`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?k`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(i=>k`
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
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,l=n.title||e,h=n.state==="playing";return k`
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
