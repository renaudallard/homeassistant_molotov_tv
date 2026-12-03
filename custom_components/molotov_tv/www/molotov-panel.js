var $n=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ye=(m,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;m.removeChild(t),t=n}};var Tt=`{{lit-${String(Math.random()).slice(2)}}}`,Nn=`<!--${Tt}-->`,si=new RegExp(`${Tt}|${Nn}`),$e="$lit$",be=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],c=document.createTreeWalker(e.content,133,null,!1),_=0,w=-1,A=0,{strings:q,values:{length:Z}}=t;for(;A<Z;){let V=c.nextNode();if(V===null){c.currentNode=i.pop();continue}if(w++,V.nodeType===1){if(V.hasAttributes()){let dt=V.attributes,{length:ct}=dt,ht=0;for(let gt=0;gt<ct;gt++)ri(dt[gt].name,$e)&&ht++;for(;ht-- >0;){let gt=q[A],Zt=hn.exec(gt)[2],St=Zt.toLowerCase()+$e,vt=V.getAttribute(St);V.removeAttribute(St);let ut=vt.split(si);this.parts.push({type:"attribute",index:w,name:Zt,strings:ut}),A+=ut.length-1}}V.tagName==="TEMPLATE"&&(i.push(V),c.currentNode=V.content)}else if(V.nodeType===3){let dt=V.data;if(dt.indexOf(Tt)>=0){let ct=V.parentNode,ht=dt.split(si),gt=ht.length-1;for(let Zt=0;Zt<gt;Zt++){let St,vt=ht[Zt];if(vt==="")St=Bt();else{let ut=hn.exec(vt);ut!==null&&ri(ut[2],$e)&&(vt=vt.slice(0,ut.index)+ut[1]+ut[2].slice(0,-$e.length)+ut[3]),St=document.createTextNode(vt)}ct.insertBefore(St,V),this.parts.push({type:"node",index:++w})}ht[gt]===""?(ct.insertBefore(Bt(),V),n.push(V)):V.data=ht[gt],A+=gt}}else if(V.nodeType===8)if(V.data===Tt){let dt=V.parentNode;(V.previousSibling===null||w===_)&&(w++,dt.insertBefore(Bt(),V)),_=w,this.parts.push({type:"node",index:w}),V.nextSibling===null?V.data="":(n.push(V),w--),A++}else{let dt=-1;for(;(dt=V.data.indexOf(Tt,dt+1))!==-1;)this.parts.push({type:"node",index:-1}),A++}}for(let V of n)V.parentNode.removeChild(V)}},ri=(m,t)=>{let e=m.length-t.length;return e>=0&&m.slice(e)===t},He=m=>m.index!==-1,Bt=()=>document.createComment(""),hn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var On=133;function Ln(m,t){let{element:{content:e},parts:n}=m,i=document.createTreeWalker(e,On,null,!1),c=We(n),_=n[c],w=-1,A=0,q=[],Z=null;for(;i.nextNode();){w++;let V=i.currentNode;for(V.previousSibling===Z&&(Z=null),t.has(V)&&(q.push(V),Z===null&&(Z=V)),Z!==null&&A++;_!==void 0&&_.index===w;)_.index=Z!==null?-1:_.index-A,c=We(n,c),_=n[c]}q.forEach(V=>V.parentNode.removeChild(V))}var Ni=m=>{let t=m.nodeType===11?0:1,e=document.createTreeWalker(m,On,null,!1);for(;e.nextNode();)t++;return t},We=(m,t=-1)=>{for(let e=t+1;e<m.length;e++){let n=m[e];if(He(n))return e}return-1};function oi(m,t,e=null){let{element:{content:n},parts:i}=m;if(e==null){n.appendChild(t);return}let c=document.createTreeWalker(n,On,null,!1),_=We(i),w=0,A=-1;for(;c.nextNode();)for(A++,c.currentNode===e&&(w=Ni(t),e.parentNode.insertBefore(t,e));_!==-1&&i[_].index===A;){if(w>0){for(;_!==-1;)i[_].index+=w,_=We(i,_);return}_=We(i,_)}}var Oi=new WeakMap;var ve=m=>typeof m=="function"&&Oi.has(m);var wt={},un={};var oe=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=$n?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),c=0,_=0,w,A=i.nextNode();for(;c<n.length;){if(w=n[c],!He(w)){this.__parts.push(void 0),c++;continue}for(;_<w.index;)_++,A.nodeName==="TEMPLATE"&&(e.push(A),i.currentNode=A.content),(A=i.nextNode())===null&&(i.currentNode=e.pop(),A=i.nextNode());if(w.type==="node"){let q=this.processor.handleTextExpression(this.options);q.insertAfterNode(A.previousSibling),this.__parts.push(q)}else this.__parts.push(...this.processor.handleAttributeExpressions(A,w.name,w.strings,this.options));c++}return $n&&(document.adoptNode(t),customElements.upgrade(t)),t}};var ai=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:m=>m}),Ui=` ${Tt} `,Jt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let c=this.strings[i],_=c.lastIndexOf("<!--");n=(_>-1||n)&&c.indexOf("-->",_+1)===-1;let w=hn.exec(c);w===null?e+=c+(n?Ui:Nn):e+=c.substr(0,w.index)+w[1]+w[2]+$e+w[3]+Tt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return ai!==void 0&&(e=ai.createHTML(e)),t.innerHTML=e,t}};var _n=m=>m===null||!(typeof m=="object"||typeof m=="function"),pn=m=>Array.isArray(m)||!!(m&&m[Symbol.iterator]),Ne=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new Ye(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let c=n[0].value;if(typeof c=="symbol")return String(c);if(typeof c=="string"||!pn(c))return c}let i="";for(let c=0;c<e;c++){i+=t[c];let _=n[c];if(_!==void 0){let w=_.value;if(_n(w)||!pn(w))i+=typeof w=="string"?w:String(w);else for(let A of w)i+=typeof A=="string"?A:String(A)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},Ye=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==wt&&(!_n(t)||t!==this.value)&&(this.value=t,ve(t)||(this.committer.dirty=!0))}commit(){for(;ve(this.value);){let t=this.value;this.value=wt,t(this)}this.value!==wt&&this.committer.commit()}},xe=class m{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Bt()),this.endNode=t.appendChild(Bt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Bt()),t.__insert(this.endNode=Bt())}insertAfterPart(t){t.__insert(this.startNode=Bt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ve(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=wt,e(this)}let t=this.__pendingValue;t!==wt&&(_n(t)?t!==this.value&&this.__commitText(t):t instanceof Jt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):pn(t)?this.__commitIterable(t):t===un?(this.value=un,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof oe&&this.value.template===e)this.value.update(t.values);else{let n=new oe(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let c of t)i=e[n],i===void 0&&(i=new m(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(c),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){ye(this.startNode.parentNode,t.nextSibling,this.endNode)}},Ke=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;ve(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=wt,e(this)}if(this.__pendingValue===wt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=wt}},Xe=class extends Ne{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new fn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},fn=class extends Ye{},li=!1;(()=>{try{let m={get capture(){return li=!0,!1}};window.addEventListener("test",m,m),window.removeEventListener("test",m,m)}catch{}})();var Qe=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;ve(this.__pendingValue);){let c=this.__pendingValue;this.__pendingValue=wt,c(this)}if(this.__pendingValue===wt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Di(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=wt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Di=m=>m&&(li?{capture:m.capture,passive:m.passive,once:m.once}:m.capture);function Un(m){let t=we.get(m.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},we.set(m.type,t));let e=t.stringsArray.get(m.strings);if(e!==void 0)return e;let n=m.strings.join(Tt);return e=t.keyString.get(n),e===void 0&&(e=new be(m,m.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(m.strings,e),e}var we=new Map;var ae=new WeakMap,Dn=(m,t,e)=>{let n=ae.get(t);n===void 0&&(ye(t,t.firstChild),ae.set(t,n=new xe(Object.assign({templateFactory:Un},e))),n.appendInto(t)),n.setValue(m),n.commit()};var gn=class{handleAttributeExpressions(t,e,n,i){let c=e[0];return c==="."?new Xe(t,e.slice(1),n).parts:c==="@"?[new Qe(t,e.slice(1),i.eventContext)]:c==="?"?[new Ke(t,e.slice(1),n)]:new Ne(t,e,n).parts}handleTextExpression(t){return new xe(t)}},Fn=new gn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var E=(m,...t)=>new Jt(m,t,"html",Fn);var di=(m,t)=>`${m}--${t}`,mn=!0;typeof window.ShadyCSS>"u"?mn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),mn=!1);var Bi=m=>t=>{let e=di(t.type,m),n=we.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},we.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let c=t.strings.join(Tt);if(i=n.keyString.get(c),i===void 0){let _=t.getTemplateElement();mn&&window.ShadyCSS.prepareTemplateDom(_,m),i=new be(t,_),n.keyString.set(c,i)}return n.stringsArray.set(t.strings,i),i},zi=["html","svg"],ji=m=>{zi.forEach(t=>{let e=we.get(di(t,m));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,c=new Set;Array.from(i.querySelectorAll("style")).forEach(_=>{c.add(_)}),Ln(n,c)})})},hi=new Set,qi=(m,t,e)=>{hi.add(m);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:c}=i;if(c===0){window.ShadyCSS.prepareTemplateStyles(n,m);return}let _=document.createElement("style");for(let q=0;q<c;q++){let Z=i[q];Z.parentNode.removeChild(Z),_.textContent+=Z.textContent}ji(m);let w=n.content;e?oi(e,_,w.firstChild):w.insertBefore(_,w.firstChild),window.ShadyCSS.prepareTemplateStyles(n,m);let A=w.querySelector("style");if(window.ShadyCSS.nativeShadow&&A!==null)t.insertBefore(A.cloneNode(!0),t.firstChild);else if(e){w.insertBefore(_,w.firstChild);let q=new Set;q.add(_),Ln(e,q)}},ui=(m,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=ae.has(t),c=mn&&t.nodeType===11&&!!t.host,_=c&&!hi.has(n),w=_?document.createDocumentFragment():t;if(Dn(m,w,Object.assign({templateFactory:Bi(n)},e)),_){let A=ae.get(w);ae.delete(w);let q=A.value instanceof oe?A.value.template:void 0;qi(n,w,q),ye(t,t.firstChild),t.appendChild(w),ae.set(t,A)}!i&&c&&window.ShadyCSS.styleElement(t.host)};var pi;window.JSCompiler_renameProperty=(m,t)=>m;var Vn={toAttribute(m,t){switch(t){case Boolean:return m?"":null;case Object:case Array:return m==null?m:JSON.stringify(m)}return m},fromAttribute(m,t){switch(t){case Boolean:return m!==null;case Number:return m===null?null:Number(m);case Object:case Array:return JSON.parse(m)}return m}},fi=(m,t)=>t!==m&&(t===t||m===m),Bn={attribute:!0,type:String,converter:Vn,reflect:!1,hasChanged:fi},zn=1,jn=4,qn=8,Gn=16,Hn="finalized",Oe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Bn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let c=this[t];this[e]=i,this.requestUpdateInternal(t,c,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Bn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(Hn)||t.finalize(),this[Hn]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=fi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||Vn,c=typeof i=="function"?i:i.fromAttribute;return c?c(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||Vn.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Bn){let i=this.constructor,c=i._attributeNameForProperty(t,n);if(c!==void 0){let _=i._propertyValueToAttribute(e,n);if(_===void 0)return;this._updateState=this._updateState|qn,_==null?this.removeAttribute(c):this.setAttribute(c,_),this._updateState=this._updateState&~qn}}_attributeToProperty(t,e){if(this._updateState&qn)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let c=n.getPropertyOptions(i);this._updateState=this._updateState|Gn,this[i]=n._propertyValueFromAttribute(e,c),this._updateState=this._updateState&~Gn}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let c=this.constructor;n=n||c.getPropertyOptions(t),c._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&Gn)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|jn;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&jn}get hasUpdated(){return this._updateState&zn}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&zn||(this._updateState=this._updateState|zn,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~jn}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};pi=Hn;Oe[pi]=!0;var _i=Element.prototype,qs=_i.msMatchesSelector||_i.webkitMatchesSelector;var yn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Wn=Symbol(),Je=class{constructor(t,e){if(e!==Wn)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(yn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},gi=m=>new Je(String(m),Wn),Gi=m=>{if(m instanceof Je)return m.cssText;if(typeof m=="number")return m;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${m}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},mi=(m,...t)=>{let e=t.reduce((n,i,c)=>n+Gi(i)+m[c+1],m[0]);return new Je(e,Wn)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var yi={},Se=class extends Oe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(c,_)=>c.reduceRight((w,A)=>Array.isArray(A)?e(A,w):(w.add(A),w),_),n=e(t,new Set),i=[];n.forEach(c=>i.unshift(c)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!yn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,c)=>i+c.cssText,"");return gi(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):yn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==yi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return yi}};Se.finalized=!0;Se.render=ui;Se.shadowRootOptions={mode:"open"};var F=(()=>{function te(r,f){let d=[],s=0;for(;s<r.length;){if(!r[s]){s++;continue}let l=s,u=s+1;for(;u<r.length&&u-l<=f+1;)r[u]&&(l=u),u++;d.push([s,l]),s=l+1}return d}function Ze(r,f,d){let s=0;for(let v of r)v&&s++;if(!(d>0)||s*2<r.length)return null;let l=te(r,3).filter(v=>(v[1]-v[0]+1)*d>=60),u=[];for(let v=0;v+1<l.length;v++){let k=l[v],M=l[v+1],$=f+(k[1]+1)*d,I=f+M[0]*d,T=0;for(let N=k[1]+1;N<M[0];N++)r[N]&&T++;I-$>=150&&I-$<=800&&T*2<M[0]-k[1]-1&&u.push([$,I])}return u}function le(r,f,d){let s=new Array(r.length).fill(!1);for(let l=0;l<r.length;l++){if(!d[l])continue;let u=[];for(let v=Math.max(0,l-2);v<=Math.min(r.length-1,l+2);v++)d[v]&&u.push(r[v]);u.sort((v,k)=>v-k),s[l]=u[u.length>>1]<.5*f}return s}function ke(r){let f=new Array(r.length).fill(!1);for(let d of te(r,0))if(d[1]-d[0]+1>=5)for(let s=d[0];s<=d[1];s++)f[s]=!0;return f}function Ee(r,f,d,s,l){let u=ke(r),v=(T,N)=>{if(T<0||N>u.length)return!1;let G=0;for(let B=T;B<N;B++)u[B]||G++;return G>=8},k=T=>{let N=(T[1]+1-T[0])*f;return v(T[0]-15,T[0])&&v(T[1]+1,T[1]+1+15)&&N>=150&&N<=1200},M=te(u,7);if(!d||!s)return M.filter(k);let $=l?M.filter(T=>T[1]-T[0]+1>=10):M,I=[];for(let T of Sn($,d,s,f)){let N=$.filter(G=>G[0]>=T[0]&&G[1]<=T[1]);if(k(T)&&(!l||N.length===1||N.some(k)))I.push(T);else for(let G of N)k(G)&&I.push([G[0],G[1]])}return I}function Sn(r,f,d,s){let l=[];for(let u of r){let v=l[l.length-1];v&&(u[1]+1-v[0])*s<=1200&&kn(v[1]+1,u[0],f,d)?v[1]=u[1]:l.push([u[0],u[1]])}return l}function kn(r,f,d,s){let l=0;for(let u=r;u<f;u++)(d[u]||s[u])&&l++;return f-r<=29&&l>=f-r-7&&tn(d,r,f)<=10&&tn(s,r,f)<=12}function tn(r,f,d){let s=0,l=0;for(let u=f;u<d;u++)s=r[u]?s+1:0,l=Math.max(l,s);return l}function en(r,f,d,s){let l=r,u=s?r.map((I,T)=>!I&&s[T]):null,v=s?r.map((I,T)=>I&&!s[T]):null,k=Ee(l,d,v,u,!0);if(s){l=new Array(r.length).fill(!1);let I=new Array(r.length).fill(!1);for(let T of k)for(let N=T[0];N<=T[1];N++)l[N]=r[N]&&s[N],I[N]=r[N]&&!s[N];k=Ee(l,d,I,u)}let M=ke(l),$=s?Tn(r,s,k,f,d):[];return k.map(I=>{let T=te(M.slice(I[0],I[1]+1),0),N=nn(s?sn(T,I[0],r,s):T);return[f+(I[0]+N[0])*d,f+(I[0]+N[1]+1)*d]}).concat($)}function nn(r){let f=0,d=r.length-1;for(;d>f&&r[d][1]-r[d][0]+1<10;)d--;for(;f<d&&r[f][1]-r[f][0]+1<10;)f++;return[r[f][0],r[d][1]]}function sn(r,f,d,s){let l=[];for(let u of r){let v=l[l.length-1];v&&!En(f+v[1]+1,f+u[0],d,s)?v[1]=u[1]:l.push([u[0],u[1]])}return l}function En(r,f,d,s){let l=0;for(let u=r;u<f;u++)if(!d[u]&&!s[u]||(l=s[u]?0:l+1,l>=5))return!0;return!1}function Tn(r,f,d,s,l){let u=ke(r),v=(M,$)=>{if(M<0||$>u.length)return!1;let I=0;for(let T=M;T<$;T++)u[T]||I++;return I>=12},k=[];for(let M of Ee(f,l)){if(d.some(G=>G[0]<=M[1]&&M[0]<=G[1]))continue;let $=0;for(let G=M[0];G<=M[1];G++)r[G]&&$++;if($<.5*(M[1]-M[0]+1))continue;let I=-1,T=-1;for(let G=M[0];G<=M[1];G++)u[G]&&(I<0&&(I=G),T=G+1);if(I<0||(T-I)*l<150||!v(I-15,I)||!v(T,T+15))continue;let N=nn(sn(te(u.slice(M[0],M[1]+1),0),M[0],r,f));k.push([s+(M[0]+N[0])*l,s+(M[0]+N[1]+1)*l])}return k}function rn(r,f){if(r===null)return f||[];if(f===null)return r;let d=[];for(let s of r)for(let l of f){let u=Math.max(s[0],l[0]),v=Math.min(s[1],l[1]);v-u<60||d.push([Math.abs(s[0]-l[0])<=90?l[0]:u,Math.abs(s[1]-l[1])<=90?l[1]:v])}return d}function on(r,f,d){let s=Math.floor(f*.22),l=Math.floor(d*.22),u=s-1,v=l-1,k=u*v,M=[[0,0],[f-s,0],[0,d-l],[f-s,d-l]],$=M.map(()=>new Uint8Array(k>0?r*k:0)),I=new Array(r).fill(!1),T=-1;function N(O,tt){if(!(k<=0||O<0||O>=r||tt.length<f*d)){for(let K=0;K<M.length;K++){let it=M[K][0],J=M[K][1],at=$[K],rt=O*k;for(let et=0;et<v;et++){let ot=(J+et)*f+it;for(let Qt=0;Qt<u;Qt++){let Ft=tt[ot];at[rt++]=Math.min(255,Math.abs(tt[ot+1]-Ft)+Math.abs(tt[ot+f]-Ft)),ot++}}}I[O]=!0}}function G(O,tt,K){let it=$[O],J=new Uint8Array(k);for(let ot=0;ot<k;ot++){K.fill(0);for(let Ge of tt)K[it[Ge*k+ot]]++;let Qt=0,Ft=0;for(;Qt+K[Ft]<=tt.length>>1;)Qt+=K[Ft++];J[ot]=Ft}let at=Math.max(1,Array.from(J).sort((ot,Qt)=>ot-Qt)[Math.floor(k*.92)]),rt=[],et=0;for(let ot=0;ot<k;ot++)J[ot]>=at&&(rt.push(ot),et+=J[ot]);return rt.length===0?null:{corner:O,median:J,mask:rt,strength:et/rt.length,whole:et}}function B(O,tt,K,it){let J=null;for(let at=O;at<tt;at++){let rt=G(at,K,it);rt!==null&&(J===null||rt.strength>J.strength)&&(J=rt)}return J}function st(O,tt){let K=$[O.corner],it=new Float64Array(r),J=[];for(let at of tt){let rt=at*k,et=0;for(let ot of O.mask)et+=Math.min(K[rt+ot],O.median[ot]);it[at]=et/O.whole,J.push(it[at])}return J.sort((at,rt)=>at-rt),O.score=it,O.usual=J[J.length>>1],O}function Mt(){let O=[];for(let et=0;et<r;et++)I[et]&&O.push(et);if(k<=0||O.length<30)return null;let tt=new Int32Array(256),K=et=>et!==null&&et.strength>=25?et:null,it=et=>et!==null&&et.strength>=30?et:null,J=B(2,$.length,O,tt),at=T<0?K(B(0,2,O,tt)):T<2?G(T,O,tt):null,rt=at!==null?at:T<0?K(J):G(T,O,tt);return rt===null?null:(T=rt.corner,st(rt,O),rt.lower=at!==null&&it(J)!==null?st(J,O):null,rt)}function qe(O){let tt=M[O.corner][0],K=M[O.corner][1];return{width:f,points:O.mask.map(it=>(K+Math.floor(it/u))*f+tt+it%u),pattern:O.mask.map(it=>O.median[it]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?qe(O.lower):null,channel:O.corner<2}}function Cn(){let O=Mt();return O===null?null:qe(O)}function cn(){let O=Mt();return O===null?null:le(O.score,O.usual,I)}function In(){let O=Mt();if(O===null)return null;let tt=le(O.score,O.usual,I),K=O.lower;return{strong:re(qe(O)),each:I.map((it,J)=>it?[O.score[J]/O.usual,K?K.score[J]/K.usual:null,tt[J]]:null)}}return{add:N,logo:Cn,gone:cn,pictures:In,breaks:(O,tt)=>{let K=Mt();if(K===null)return null;let it=K.lower?le(K.lower.score,K.lower.usual,I):null;return en(le(K.score,K.usual,I),O,tt,it)}}}function Pn(r){return r.lower?Object.assign({},r,{lower:null}):r}function An(r,f,d){let s=0;for(let l of f)an(r,l)>=.5*r.usual&&s++;return s>=d*f.length}function an(r,f){let d=0;for(let s=0;s<r.points.length;s++){let l=r.points[s],u=f[l];d+=Math.min(Math.abs(f[l+1]-u)+Math.abs(f[l+r.width]-u),r.pattern[s])}return d/r.whole}function Le(r){let f=String(r).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of f){let s;try{s=atob(d)}catch{continue}if(s.length<20||s.charCodeAt(0)!==252)continue;let l=u=>{if(u<0||u>=s.length)throw new RangeError("short");return s.charCodeAt(u)};try{if(l(13)===5&&!(l(18)&128))return(l(19)&128)!==0;for(let u=16;u+4<=s.length;u++){if(s.substr(u,4)!=="CUEI"||l(u-2)!==2)continue;let v=u+8;if(l(v)&128)continue;v++;let k=l(v);v++,k&128||(v+=1+6*l(v)),k&64&&(v+=5),v+=2+l(v+1);let M=l(v);if([34,48,50,52,54].indexOf(M)>=0)return!0;if([35,49,51,53,55].indexOf(M)>=0)return!1}}catch{return null}return null}return null}function mt(r){let f=[];if(r.some(d=>d.signalled))for(let d of r)for(let s of d.marks){if(!s.opens)continue;let l=null;if(s.duration!==null)l=s.at+s.duration;else{let u=d.marks.filter(v=>v.at>s.at).map(v=>v.at);l=u.length>0?Math.min.apply(null,u):d.end}l!==null&&l>s.at&&f.push([s.at,l])}else{let d=s=>s.end-s.start;for(let s=1;s+1<r.length;s++){let l=r[s-1],u=r[s],v=r[s+1];if(l.end===null||u.end===null||v.end===null)continue;d(u)<10&&d(l)>=60&&d(l)<=420&&d(v)>=60&&d(v)<=420&&f.push([l.start,v.end])}if(f.length>0)for(let s=1;s+1<r.length;s++){let l=r[s-1],u=r[s],v=r[s+1];if(l.end===null||u.end===null)continue;d(u)>=60&&d(u)<=420&&d(l)>420&&(v.end===null||d(v)>420)&&f.push([u.start,u.end])}}return Pt(f,10)}function Pt(r,f){let d=[];for(let s of r.slice().sort((l,u)=>l[0]-u[0])){let l=d[d.length-1];l&&s[0]-l[1]<=f?l[1]=Math.max(l[1],s[1]):d.push([s[0],s[1]])}return d}let H={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},ce=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},H),de=10,Rt=20,pt=.2,he=6,$t=90,kt=60,Nt=100,Te=3,qt=.25,xt=.7,Gt=5,Vt=40,Ht=2,ue=24,Ue=2,ee=.4,Wt=32,De=90,pe=2,fe=4,Ot=180,Fe=20,nt=24,Pe=4,_e=3,Yt=.5,Be=65536,ze=1e4;function ft(r,f){return String.fromCharCode(r[f+4],r[f+5],r[f+6],r[f+7])}function Et(r){let f=new DataView(r.buffer,r.byteOffset,r.byteLength),d=0;for(;r.length-d>=8;){let s=f.getUint32(d);if(s<8||d+s>Be)return null;if(ft(r,d)==="moof")return d+s;d+=s}return null}function yt(r,f,d,s){let l=[],u=d;for(;s-u>=8;){let v=f.getUint32(u);if(v<8||v>s-u)break;l.push({type:ft(r,u),from:u+8,to:u+v}),u+=v}return l}function Ae(r){let f=Et(r);if(f===null||f>r.length)return null;let d=new DataView(r.buffer,r.byteOffset,r.byteLength),s=yt(r,d,0,f).pop();if(!s||s.type!=="moof")return null;let l=yt(r,d,s.from,s.to).filter(k=>k.type==="traf")[0];if(!l)return null;let u=[],v=-1;for(let k of yt(r,d,l.from,l.to)){if(k.type!=="tfhd"&&k.type!=="trun")continue;let M=k.from;if(k.to-M<8)return null;let $=d.getUint32(M)&16777215;if(k.type==="tfhd"){let I=M+8;if($&1&&(I+=8),$&2&&(I+=4),$&8&&(I+=4),$&16){if(I+4>k.to)return null;v=d.getUint32(I)}}else{let I=d.getUint32(M+4),T=(($&256?1:0)+($&512?1:0)+($&1024?1:0)+($&2048?1:0))*4,N=M+8+($&1?4:0)+($&4?4:0);if(I>ze||N+I*T>k.to||!($&512)&&v<0)return null;for(let G=0;G<I;G++)u.push($&512?d.getUint32(N+($&256?4:0)):v),N+=T}}return u}function ln(r,f,d,s){let l=[],u=0,v=0;for(let k=0;k<r.length;k++){let M=r[k];if(M>=0&&M<s.tiny){u++,v+=M;continue}u>=de&&u<=Rt&&v<=s.mean*u&&M>s.key&&l.push(f+k*d),u=0,v=0}return l}function Lt(r){let f=[];for(let s of r.slice().sort((l,u)=>l-u)){let l=f[f.length-1];l&&s-l[l.length-1]<=pt||(l&&s-l[l.length-1]<=kt?l.push(s):f.push([s]))}let d=[];for(let s=0;s<f.length;s++){let l=f[s],u=f[s+1],v=d[d.length-1];v&&!(v.length>=Te&&l[0]-v[v.length-1]<=Nt)&&(v=null),v&&l.length>=Te?v.push(...l):v&&u&&u.length>=Te&&u[0]-l[l.length-1]<=Nt?(v.push(...l,...u),s++):d.push(l)}return d.filter(s=>s.length>=he&&s[s.length-1]-s[0]>=$t).map(s=>Object.assign([s[1],s[s.length-2]],{first:s[0]}))}function Ce(r,f){let d=f.filter(s=>s[0]<r[1]&&s[1]>r[1])[0];return d?[r[0],d[1]]:r}function Kt(r,f){let d=f.filter(s=>s.first!==void 0&&s[0]<r[1]&&s[1]>r[0]).map(s=>s.first);return d.length>0?Math.max(r[0],Math.min.apply(null,d)):r[0]}function Ut(r,f){return f.filter(d=>d[0]<r[1]&&d[1]>r[1]).reduce((d,s)=>Math.max(d,s[1]),r[1])}function At(r,f,d){let s=d>0?f:f-Gt+1;if(s<0||s+Gt>r.length)return null;let l=r.slice(s,s+Gt);if(l.some(v=>v[1]===null))return null;let u=v=>v[2]===null||d>0&&v[2]<.5?v[1]:(v[1]+v[2])/2;return u(r[f])>=.5&&l.map(u).sort((v,k)=>v-k)[Gt>>1]>=xt}function Dt(r,f){let d=f.filter($=>$[1]!==null&&$[0]>=r[0]&&$[0]<=r[1]),s=d.filter($=>$[3]).map($=>$[0]-r[0]).concat([1/0])[0],l=null;for(let $=f.findIndex(I=>I[0]>=r[0])-1;$>=0;$--){let I=At(f,$,-1);if(I===null)break;if(I){l=f[$+1][0];break}}let u=null,v=f.findIndex($=>$[0]>r[0]),k=f.findIndex($=>$[0]>r[1]),M=k>0?At(f,k,1):null;for(;M===!1;)M=At(f,++k,1);if(M){let $=I=>I[2]===null?I[1]:Math.max(I[1],I[2]);for(;;){if(k-1>v&&f[k-1][1]!==null&&$(f[k-1])>=ee){k--;continue}let I=0;for(let T=2;T<=Ue+2&&I===0;T++)k-T>v&&f.slice(k-T,k).every(N=>N[1]!==null)&&$(f[k-T])>=(T>Ue+1?xt:.5)&&(I=T);if(I===0)break;k-=I}f[k-1][1]!==null&&(u=f[k-1][0])}return{from:l,to:u,gone:d.filter($=>$[3]).length/Math.max(1,d.length),seen:d.length,away:s}}function Ie(r,f,d){let s=null,l=0;for(let u of r)u[0]<f||u[0]>d||u[1]===null||(u[3]?s=null:(s===null&&(s=u[0]),l=Math.max(l,u[0]-s)));return l}function Ct(r,f,d,s,l,u){let v=[];for(let k of r){let M=u&&d!==null?Dt(k,d):null,$=M===null?null:l&&M.from!==null?M.from:k[0],I=M===null?null:Me(M,s,l);if(M!==null&&Xt(M)&&I!==null&&I>$)Ie(d,$,I)<=Wt&&v.push(Object.assign([k[0],k[1]],{first:k.first,from:$,to:I}));else{if(M!==null&&Xt(M)&&I!==null)continue;f.some(T=>T[0]<=k[0]&&k[1]<=T[1])&&v.push(k)}}return v}function It(r,f,d,s){if(!s)return r;let l=Dt(r,f),u=Me(l,d,!1);return u===null||!Xt(l)?r:u<=r[0]?null:Ie(f,r[0],u)<=Wt?Object.assign([r[0],u],{first:r.first,placed:!0}):null}function ne(r,f,d,s){let l=[],u=null,v=0,k=!1;for(let T=0;T<f.length;T++){let N=f[T];N[1]!==null&&N[3]?(u===null?(u=[N[0],N[0]],k=T>0&&f[T-1][1]!==null&&!f[T-1][3]):u[1]=N[0],v=0):u!==null&&++v>pe&&(k&&l.push(u),u=null,v=0)}u!==null&&k&&l.push(u);let M=r.slice().sort((T,N)=>T-N),$=(T,N)=>N.some(G=>T.first<G[1]&&T[1]>G.first),I=[];for(let T of l){if(T[1]-T[0]<De||T[1]-T[0]>1200)continue;let N=[];for(let B of M)B<=T[0]-d||B>T[1]+Fe||(N.length===0||B-N[N.length-1]>pt)&&N.push(B);if(N.length<fe||N.some((B,st)=>st>0&&B-N[st-1]>Ot))continue;let G=Object.assign([N[1],N[N.length-2]],{first:N[0]});!$(G,s)&&!$(G,I)&&I.push(G)}return I}function je(r,f,d,s,l){let u=l?ne(f,d,s,r).map(v=>It(v,d,s,!0)).filter(v=>v!==null&&v.placed):[];return r.map(v=>It(v,d,s,l)).filter(v=>v!==null).concat(u)}function ie(r,f){if(!/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>/.test(r)||r.indexOf("<![CDATA[")!==-1)return null;let d=[],s=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,l=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=s.exec(r))!==null;){if(u[1].slice(-1)==="/")continue;l.lastIndex=s.lastIndex;let v=l.exec(r);if(v===null)return null;let k=r.slice(s.lastIndex,v.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(k!==""){let M=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(M===null)return null;d.push([f+Number(M[1])*3600+Number(M[2])*60+Number(M[3]),k])}s.lastIndex=l.lastIndex}return d}function se(r,f){let d=f,s=[];for(let l of r)if(!(l.time+l.duration<=d)){if(!Array.isArray(l.cues)||!(l.duration>0)||!(l.time<=d+Yt)||l.cues.some(u=>!(u[0]>=l.time-Yt&&u[0]<=l.time+l.duration+Yt)))break;for(let u of l.cues)s.push(u);d=l.time+l.duration}return s.sort((l,u)=>l[0]-u[0]||l[1].length-u[1].length),{until:d,each:s}}function _t(r){for(let f=1;f<r.length;f++){let d=r[f-1],s=r[f];if(d[1].length>=Pe&&s[1].length>d[1].length&&s[1].indexOf(d[1])===0&&s[0]-d[0]<=_e)return d[0]}return null}function ge(r,f,d,s){if(!d)return null;let l=Dt(Object.assign([r,r],{first:r}),f).to;if(l===null)return null;let u=l;if(s!==null){let v=se(s===void 0?[]:s,r);if(!(v.until>=l+_e))return null;let k=_t(v.each.filter(M=>M[0]>=r));k!==null&&k<l&&(u=k)}return u-nt>r?u-nt:null}function Xt(r){return r.seen>0&&r.gone>=qt&&r.away<=ue}function Me(r,f,d){return r.to===null?null:r.to-(d?0:Ht*f)}function re(r){return r.channel&&r.strength>=Vt}function Re(r,f){let d=[],s=[];for(let l of r.concat([[1/0,null,null,!1]])){if(l[1]!==null&&l[3]){s.push(l[0]);continue}s.length>=f&&d.push([s[0],s[s.length-1]]),s=[]}return d}return{runs:te,captionBreaks:Ze,gone:le,solid:ke,logoBreaks:en,combine:rn,track:on,score:an,alone:Pn,seenIn:An,opens:Le,markedBreaks:mt,merge:Pt,moofEnd:Et,frameSizes:Ae,separatorEnds:ln,separatedBreaks:Lt,reachSeparated:Ce,offeredFrom:Kt,askedEnd:Ut,placed:Dt,recordingSeparated:Ct,livePlaced:It,awaySeparated:ne,liveSeparated:je,tail:ge,cues:ie,captions:se,typed:_t,away:Re,BLACKS:H,PLAYED:ce,SEP_WIDE_GAP_S:Nt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function bi(m){let St=F.LOGO_MAX_S+160,vt=St+120,ut=3,Kn=2e4,Xn=400,vn=4096,zt=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),xn=6,wn=2,jt=480,te=20,Ze=8,le=20,ke=64,Ee=5,Sn=1,kn=8,tn=60,en=4,nn=3e4,sn=4e3,En=60,Tn=F.LOGO_MAX_S,rn=150,on=1e4,Pn=5*60*1e3,An=10,an=2,Le=2e4,mt=240,Pt=135,H=0,ce=null,de=!1,Rt=null,pt=null,he=[],$t=[],kt="none",Nt=null,Te=null,qt=!1,xt=!1,Gt=[],Vt=new Map,Ht=new Map,ue=[],Ue=0,ee=new Map,Wt=[],De=0,pe="none",fe=[],Ot=null,Fe=[],nt=null,Pe="none",_e=-1/0,Yt=0,Be=new Map,ze=null,ft=new Map,Et=new Map,yt=new Map,Ae=0,ln=0,Lt=null,Ce=!1,Kt=null,Ut=!1,At="none",Dt=[],Ie=0,Ct=new Map,It=new Map,ne=[],je=[],ie=0,se="",_t=!1,ge=[],Xt=[],Me=-1/0,re=[],Re=0,r=new Map,f=[],d=null,s=0,l=[],u=0;function v(o){let a=String(o).indexOf("?");return a<0?String(o):String(o).slice(0,a)}function k(o,a){try{let p=o&&o.contentId,g=!!m.isLive(),h=p?v(p):null;Rt=p||null;let b=a&&a.live_thumbnails_url;pt=g&&typeof b=="string"&&b.indexOf("https://")===0?b.replace(/\/+$/,""):null;let y=a&&a.tail_thumbnails_url;xt=pt===null&&g&&typeof y=="string"&&y.indexOf("https://")===0,xt&&(pt=y.replace(/\/+$/,"")),Ut=g&&!!(a&&a.separated_breaks===!0);let x=!g&&!!(a&&a.recording)&&h!==null;if(Te=x?M(a.sheets):null,qt=(x||Ut)&&a.placed_breaks===!0,h!==null&&h===ce&&g===de){x&&/^error/.test(kt)&&(Nt={url:Rt,name:ce,mine:H});return}H++,ce=h,de=g,Lt=null,Ce=m.show(!1),he=[],$t=[],kt=x?"waiting":"none",Wt=[],De=0,pe="none",fe=[],Ot=null,Fe=[],Gt=[],Vt=new Map,Ht=new Map,ue=[],nt=null,Pe="none",_e=-1/0,Yt=0,ze=null,ft=new Map,Et=new Map,yt=new Map,At=Ut?"waiting":"none",Dt=[],Ie=0,Ct=new Map,It=new Map,ne=[],je=[],ie=0,se="",_t=!1,ge=[],Xt=[],Me=-1/0,re=[],Re=0,r=new Map,f=[],d=null,s=0,l=[],u=0,Nt=x?{url:Rt,name:ce,mine:H}:null,Ue=0}catch{kt="error"}}function M(o){if(!o||typeof o!="object")return null;let{interval:a,first:p,last:g,across:h,urls:b}=o,y=x=>Number.isInteger(x)&&x>=0;return!(typeof a=="number"&&a>0&&a<=600)||!y(p)||!y(g)||p>g||!Number.isInteger(h)||h<1||h>100||!Array.isArray(b)||b.length===0||b.length>rn||!b.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:a,first:p,last:g,across:h,urls:b.slice()}}function $(o,a,p){let g=new Array(o.length),h=0,b=async()=>{for(;h<o.length;){let x=h++;g[x]=await p(o[x],x)}},y=[];for(let x=0;x<Math.min(a,o.length);x++)y.push(b());return Promise.all(y).then(()=>g)}async function I(o){let a=new AbortController,p=setTimeout(()=>a.abort(),Le);try{let g=await fetch(o,{credentials:"omit",signal:a.signal});if(!g.ok)throw new Error("http "+g.status);return await g.text()}finally{clearTimeout(p)}}function T(o,a,p){return new Promise(g=>{let h=new Image,b=setTimeout(()=>{h.onload=null,h.onerror=null,g(null)},Le);h.crossOrigin="anonymous",h.onload=()=>{clearTimeout(b);try{Kt===null&&(Kt=document.createElement("canvas")),(Kt.width!==a||Kt.height!==p)&&(Kt.width=a,Kt.height=p);let y=Kt.getContext("2d",{willReadFrequently:!0});y.drawImage(h,0,0,a,p),g(y.getImageData(0,0,a,p).data)}catch{g(null)}},h.onerror=()=>{clearTimeout(b),g(null)},h.src=o})}function N(o,a,p){let g=new Uint8Array(mt*Pt),h=0;for(let b=0;b<Pt;b++){let y=(b*a+p)*4;for(let x=0;x<mt;x++)g[h++]=o[y]*77+o[y+1]*150+o[y+2]*29>>8,y+=4}return g}function G(o){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(o||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function B(o,a){let p=[];for(let g=o.firstElementChild;g;g=g.nextElementSibling)g.localName===a&&p.push(g);return p}function st(o,a){let p=B(o,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),a).href:a}function Mt(o,a,p,g){let h=g||B(o,"Representation")[0];if(!h)return[];let b=B(o,"SegmentTemplate")[0]||B(h,"SegmentTemplate")[0],y=b&&b.getAttribute("media");if(!y)return[];let x=Number(b.getAttribute("timescale")||1),S=Number(b.getAttribute("presentationTimeOffset")||0),P=(L,U,z)=>L.replace(new RegExp("\\$"+U+"(?:%0(\\d+)d)?\\$","g"),(Q,lt)=>lt?String(z).padStart(Number(lt),"0"):String(z)),R=(L,U)=>new URL(P(P(y.split("$RepresentationID$").join(h.getAttribute("id")),"Time",L),"Number",U),a).href,j=[],W=B(b,"SegmentTimeline")[0];if(W){let L=0,U=Number(b.getAttribute("startNumber")||1),z=B(W,"S");for(let Q=0;Q<z.length;Q++){let lt=z[Q];lt.getAttribute("t")!==null&&(L=Number(lt.getAttribute("t")));let bt=Number(lt.getAttribute("d")),me=Number(lt.getAttribute("r")||0);if(!(bt>0))return[];if(me<0){let Ve=Q+1<z.length?z[Q+1].getAttribute("t"):null,$i=Ve!==null?Number(Ve):p*x+S;me=Math.ceil(($i-L)/bt)-1}if(!(me>=0))return[];for(let Ve=0;Ve<=me;Ve++)if(j.push({time:(L-S)/x,duration:bt/x,url:R(L,U)}),L+=bt,U++,j.length>on)return[]}return j}let C=Number(b.getAttribute("duration"))/x,D=Number(b.getAttribute("startNumber")||1);if(!(C>0))return[];let Y=0;b.getAttribute("eptDelta")!==null?Y=Number(b.getAttribute("eptDelta"))/x:Y=(D-1)*C-S/x,Y<0&&-Y<C||(Y=0);let X=b.getAttribute("endNumber")!==null?Number(b.getAttribute("endNumber")):D+Math.ceil((p-Y)/C)-1;if(!(X>=D)||X-D+1>on)return[];for(let L=D;L<=X;L++)j.push({time:(L-D)*C+Y,duration:C,url:R("",L)});return j}function qe(o){for(let a of B(o,"AdaptationSet")){if(a.getAttribute("contentType")!=="video"&&!/^video\//.test(a.getAttribute("mimeType")||""))continue;let p=B(a,"Representation")[0],g=B(a,"SegmentTemplate")[0]||p&&B(p,"SegmentTemplate")[0];if(!g)continue;let h=Number(g.getAttribute("presentationTimeOffset")||0)/Number(g.getAttribute("timescale")||1);return h>0&&isFinite(h)?h:0}return 0}async function Cn(o,a){if(o.length===0)return null;let p=/<p\b[^>]*>([\s\S]*?)<\/p>/g,g=0,h=await $(o,4,async b=>{if(a!==H)return!0;try{let y=await I(b.url).catch(()=>I(b.url)),x;for(p.lastIndex=0;(x=p.exec(y))!==null;)if(x[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return g++,!0}});if(a!==H)throw new Error("superseded");if(g*20>h.length)throw new Error("captions unread");return F.captionBreaks(h,o[0].time,o[0].duration)}async function cn(o,a,p,g,h,b,y){if(o.length===0||o.length>rn||p!==1||!(a>0))return null;let x=a,S=o[0].duration/x,P=F.track(o.length*x,mt,Pt),R=async U=>(await $(U,1,async Q=>{if(h!==H)return!1;let lt=await T(o[Q].url,a*mt,Pt);if(lt===null&&h===H&&(lt=await T(o[Q].url,a*mt,Pt)),lt===null)return!1;for(let bt=0;bt<x;bt++)b(Q*x+bt)&&P.add(Q*x+bt,N(lt,a*mt,bt*mt));return!0})).every(Q=>Q),j=o.map((U,z)=>z).filter(U=>Array.from({length:x},(z,Q)=>U*x+Q).some(b));if(!await R(y?j:j.filter(U=>U%2===0)))throw new Error("thumbnails unread");let W=P.gone();if(W===null)return null;let C=U=>{if(U<0||U>=o.length)return!1;for(let z=U*x;z<(U+1)*x;z++)if(W[z])return!0;return!1};if(!y&&!await R(j.filter(U=>U%2===1&&(C(U-1)||C(U+1)))))throw new Error("thumbnails unread");let D=P.pictures();if(D===null)return null;let Y=[];D.each.forEach((U,z)=>{let Q=o[0].time+z*S;Q>=0&&Q<=g&&Y.push(U===null?[Q,null,null,!1]:[Q,U[0],U[1],U[2]])});let X=Math.max(0,S-4);return{breaks:(P.breaks(o[0].time,S)||[]).map(U=>[U[0],U[1]-X]).filter(U=>U[1]>U[0]),pictures:Y,step:S,strong:D.strong}}async function In(o,a,p){if(ee.has(a)){let g=ee.get(a);he=g.breaks,$t=g.blacks===null?[]:tt(g),kt="known",g.blacks===null&&await O(g,p);return}kt="searching";try{let g=new DOMParser().parseFromString(await I(o),"application/xml").documentElement,h=g?B(g,"Period"):[],b=g?G(g.getAttribute("mediaPresentationDuration")):NaN;if(g&&(g.getAttribute("type")==="dynamic"||!(b>0)))throw new Error("not whole yet");if(!g||h.length!==1){p===H&&(kt="not a recording");return}let y=st(h[0],st(g,o)),x=null,S=null,P=!1;for(let D of B(h[0],"AdaptationSet")){let Y=B(D,"Representation")[0],X=D.getAttribute("mimeType")||Y&&Y.getAttribute("mimeType")||"",L=D.getAttribute("contentType")||X.split("/")[0];if(L==="text"&&x===null)x=await Cn(Mt(D,y,b),p);else if(L==="image"&&!P){P=!0;let U=B(D,"EssentialProperty").concat(Y?B(Y,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],z=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");z&&(S=await cn(Mt(D,y,b),Number(z[1]),Number(z[2]),b,p,()=>!0,qt))}if(p!==H)return}let R=P?null:Te;if(R!==null){let D=qe(h[0]),Y=R.urls.map((X,L)=>({time:L*R.across*R.interval-D,duration:R.across*R.interval,url:X}));if(S=await cn(Y,R.across,1,b,p,X=>X>=R.first&&X<=R.last,!0),p!==H)return}let j=S===null?null:S.breaks,W=F.combine(x,j).filter(D=>D[0]>0&&D[1]<b),C={breaks:W,blacks:null,pictures:S&&S.pictures,step:S&&S.step,strong:!!S&&S.strong,period:h[0],base:y,total:b};if(ee.set(a,C),ee.size>20&&ee.delete(ee.keys().next().value),p!==H)return;he=W,kt="found "+W.length+" (captions "+(x===null?"none":x.length)+", logo "+(j===null?"none":j.length)+(R!==null?" from sheets":"")+")",await O(C,p)}catch(g){p===H&&(kt="error: "+String(g&&g.message).slice(0,40),setTimeout(()=>{p===H&&/^error/.test(kt)&&(Nt={url:o,name:a,mine:p})},Pn*2**Math.min(Ue++,12)))}}async function O(o,a){let p=o.breaks.concat(qt&&o.pictures!==null?F.away(o.pictures,an):[]);if(p.length===0){o.blacks=[];return}let g=await K(o.period,o.base,o.total,p,a);g!==null&&(o.blacks=g,a===H&&($t=tt(o),At+=", breaks "+$t.length+" (placed "+$t.filter(h=>h.to!==void 0).length+")"))}function tt(o){return F.recordingSeparated(o.blacks,o.breaks,o.pictures,o.step,o.strong,qt)}async function K(o,a,p,g,h){let b=[];Ge(o).forEach((C,D)=>{for(let Y of Mt(C.set,st(C.rep,st(C.set,a)),p,C.rep))b.push({time:Y.time,duration:Y.duration,url:Y.url,height:D})});let y=new Map,x=F.SEP_WIDE_GAP_S,S=g.map(C=>[Math.max(0,C[0]-x),Math.min(p,C[1]+x)]),P=()=>{let C=[];return y.forEach(D=>{typeof D!="string"&&C.push(...D)}),C};for(;;){let C=[];b.forEach((Y,X)=>{!y.has(X)&&(!_t||Y.height===zt)&&S.some(L=>Y.time+Y.duration>L[0]&&Y.time<L[1])&&C.push(X)});for(let Y=0;Y<ut&&C.length>0;Y++){let X=await $(C,_t?wn:xn,U=>h===H?Qn(b[U]):"stopped");if(h!==H)return null;let L=await Jn(C.map(U=>b[U]),X);if(h!==H)return null;if(L){_t=!0,C=C.filter(U=>b[U].height===zt),Y=-1;continue}C.forEach((U,z)=>y.set(U,X[z])),C=C.filter((U,z)=>typeof X[z]=="string")}let D=it(S,P(),0,p);if(D.every((Y,X)=>Y[0]===S[X][0]&&Y[1]===S[X][1]))break;S=D}let R=Array.from(y.entries()).filter(([C])=>!_t||b[C].height===zt);if(R.length===0)return null;let j=R.filter(([,C])=>typeof C=="string").length,W=P();return At="segments "+R.length+(_t?" whole "+zt+"p":"")+", blacks "+W.length+(j>0?", failed "+j:""),j*An>R.length?null:F.separatedBreaks(W)}function it(o,a,p,g){let h=F.SEP_WIDE_GAP_S,b=y=>a.some(x=>x>y-h&&x<y+h);return o.map(y=>[y[0]>p&&b(y[0])?Math.max(p,y[0]-h):y[0],y[1]<g&&b(y[1])?Math.min(g,y[1]+h):y[1]])}function J(o,a,p,g,h){let b=F.SEP_WIDE_GAP_S,y=o.slice();g?y.push([p-jt,p+b]):a===null&&!h&&y.push([p-jt,p+jt]);for(let S of a||[])y.some(P=>S>=P[0]&&S<=P[1])||y.push([S-b,S+b]);y.sort((S,P)=>S[0]-P[0]);let x=[];for(let S of y){let P=x[x.length-1];P&&S[0]<=P[1]?P[1]=Math.max(P[1],S[1]):x.push([S[0],S[1]])}return x.filter(S=>S[1]>=p-2*jt)}async function at(o){try{let a=new DOMParser().parseFromString(await I(Rt),"application/xml").documentElement;if(!a||o!==H)return;let p=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){pe="no start time";return}let g=B(a,"Period"),h=g.map(x=>G(x.getAttribute("start"))),b=null,y=g.map((x,S)=>{let P=isFinite(h[S])?p+h[S]:b!==null?b:p,R=G(x.getAttribute("duration")),j=isFinite(R)?P+R:S+1<h.length&&isFinite(h[S+1])?p+h[S+1]:null,W=B(x,"EventStream").filter(D=>(D.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),C=[];for(let D of W){let Y=Number(D.getAttribute("timescale")||1),X=Number(D.getAttribute("presentationTimeOffset")||0);for(let L of B(D,"Event")){let U=F.opens(new XMLSerializer().serializeToString(L));if(U===null)continue;let z=Number(L.getAttribute("duration")||0)/Y;C.push({at:P+(Number(L.getAttribute("presentationTime")||0)-X)/Y,duration:z>0?z:null,opens:U})}}return b=j,{start:P,end:j,marks:C,signalled:W.length>0}});Wt=F.markedBreaks(y),pe="periods "+g.length+", breaks "+Wt.length,xt&&(Gt=rt(a,p)),Ut&&(Dt=ot(a,p),r=Qt(a,p,Dt),Ie=Date.now()/1e3,re=re.filter(x=>{let S=r.get(x.name);return S&&Zn(S,x.sizes),!S}))}catch(a){o===H&&(pe="error: "+String(a&&a.message).slice(0,40))}}function rt(o,a){let p=[],g=Date.now()/1e3,h=st(o,Rt);for(let b of B(o,"Period")){let y=a+(G(b.getAttribute("start"))||0),x=B(b,"AdaptationSet").filter(C=>C.getAttribute("contentType")==="text"),S=x.filter(C=>B(C,"Role").some(D=>D.getAttribute("value")==="caption"))[0]||x[x.length-1],P=S&&B(S,"Representation")[0],R=P&&(B(S,"SegmentTemplate")[0]||B(P,"SegmentTemplate")[0]);if(!R||!B(R,"SegmentTimeline")[0])continue;let j=y-Number(R.getAttribute("presentationTimeOffset")||0)/Number(R.getAttribute("timescale")||1),W=st(P,st(S,st(b,h)));for(let C of Mt(S,W,g-y,P)){let D=y+C.time;p.push({time:D,duration:C.duration,url:C.url,origin:j,key:Math.round(D*100)})}}return p}async function et(o,a,p){let g=Gt.filter(y=>y.time<a&&y.time+y.duration>o).slice(0,Xn),h=g.filter(y=>!Vt.has(y.key)&&(Ht.get(y.key)||0)<ut);if(await $(h,4,async y=>{if(p===H)try{let x=await I(y.url);if(p!==H)return;let S=x.length>Kn?null:F.cues(x,y.origin);if(S===null)throw new Error("not a caption segment");Vt.set(y.key,S),Ht.delete(y.key)}catch{p===H&&Ht.set(y.key,(Ht.get(y.key)||0)+1)}}),p!==H)return[];let b=(o-vt)*100;for(let y of Array.from(Vt.keys()))y<b&&Vt.delete(y);for(let y of Array.from(Ht.keys()))y<b&&Ht.delete(y);return g.map(y=>({time:y.time,duration:y.duration,cues:Vt.has(y.key)?Vt.get(y.key):null}))}function ot(o,a){let p=[],g=Date.now()/1e3,h=st(o,Rt);for(let b of B(o,"Period")){let y=a+(G(b.getAttribute("start"))||0);Ge(b).forEach((x,S)=>{let P=B(x.set,"SegmentTemplate")[0]||B(x.rep,"SegmentTemplate")[0];if(!P||!B(P,"SegmentTimeline")[0])return;let R=st(x.rep,st(x.set,st(b,h)));for(let j of Mt(x.set,R,g-y,x.rep)){let W=y+j.time;p.push({time:W,duration:j.duration,url:j.url,height:S,key:S+" "+W})}})}return p}function Qt(o,a,p){let g=new Map(p.map(y=>[Ft(y.url),y])),h=Date.now()/1e3,b=st(o,Rt);for(let y of B(o,"Period")){let x=a+(G(y.getAttribute("start"))||0),S=new Set(Array.from(Ge(y).values()).map(P=>P.rep));for(let P of B(y,"AdaptationSet"))if(!(P.getAttribute("contentType")!=="video"&&!/^video\//.test(P.getAttribute("mimeType")||"")))for(let R of B(P,"Representation")){let j=Number(R.getAttribute("height")||P.getAttribute("height"));if(!F.PLAYED[j]||S.has(R))continue;let W=B(P,"SegmentTemplate")[0]||B(R,"SegmentTemplate")[0];if(!W||!B(W,"SegmentTimeline")[0])continue;let C=st(R,st(P,st(y,b)));for(let D of Mt(P,C,h-x,R))g.set(Ft(D.url),{time:x+D.time,duration:D.duration,height:j})}}return g}function Ft(o){let a=v(o);return a.slice(a.lastIndexOf("/")+1)}function Ge(o){let a=new Map;for(let p of B(o,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let g of B(p,"Representation")){let h=Number(g.getAttribute("bandwidth")),b=Number(g.getAttribute("height")||p.getAttribute("height"));if(!(h>0)||!F.BLACKS[b])continue;let y=a.get(b);(!y||h<Number(y.rep.getAttribute("bandwidth")))&&a.set(b,{set:p,rep:g})}return a}async function dn(o,a){let p=new AbortController,g=setTimeout(()=>p.abort(),Le);try{let h={credentials:"omit",signal:p.signal};a!==null&&(h.headers={Range:"bytes=0-"+(a-1)});let b=await fetch(o,h);if(!b.ok)return"http "+b.status;let y=new Uint8Array(await b.arrayBuffer());return a!==null&&y.length>a?y.subarray(0,a):y}catch(h){return String(h&&h.name||"error")}finally{clearTimeout(g)}}async function Qn(o){let a=await dn(o.url,_t?null:vn);if(typeof a=="string")return a;let p=F.moofEnd(a);if(p===null)return"no header";if(p>a.length&&(a=await dn(o.url,p)),typeof a=="string")return a;let g=F.frameSizes(a);return g===null||g.length===0?"no frames":F.separatorEnds(g,o.time,o.duration/g.length,F.BLACKS[o.height])}async function Jn(o,a){if(_t||o.length===0||!a.every(b=>b==="TypeError"))return!1;let p=o.filter(b=>b.height===zt).pop(),g=p?await dn(p.url,null):"none",h=typeof g=="string"?g:await dn(p.url,vn);return typeof g!="string"&&h==="TypeError"}function wi(o){if(o===void 0)return!1;let a=o.times-ut;return a<0||a<en&&Date.now()/1e3-o.at>=tn*2**a}function Si(o,a){try{if(!Ut||!a)return;let p=F.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(p===null||p.length===0)return;let g=Ft(o),h=r.get(g);h?Zn(h,p):(re.push({name:g,sizes:p}),re.length>ke&&re.shift())}catch{}}function Zn(o,a){for(let h of F.separatorEnds(a,o.time,o.duration/a.length,F.PLAYED[o.height]))ge.push(h);let p=[];for(let h of Xt.concat([[o.time,o.time+o.duration]]).sort((b,y)=>b[0]-y[0])){let b=p[p.length-1];b&&h[0]<=b[1]+.1?b[1]=Math.max(b[1],h[1]):p.push([h[0],h[1]])}Me=o.time,Re++;let g=Me-2*jt;ge=ge.filter(h=>h>=g),Xt=p.filter(h=>h[1]>=g).map(h=>[Math.max(h[0],g),h[1]])}async function ki(o,a,p,g,h){let b=o-jt,x=Dt.reduce((L,U)=>Math.max(L,U.time+U.duration),-1/0)+(Date.now()/1e3-Ie)-kn,S=Math.min(a-Sn,x,o+jt),P=p,R=d===null||o<d-Ee||o>d+(P-s)+Ee,j=Xt.some(L=>L[0]<=o&&L[1]>=o+te),W=g.some(L=>L[0]<=o-Ze&&L[1]>=o-Ze),C=R&&(d===null||!(j&&W));d=o,s=P,C&&(u=P),f=J(f,j?ge:null,o,C,P-u<le);let D=()=>{let L=[];for(let U of Ct.values())for(let z of U.ends)L.push(z);return L},Y=new Set;for(;;){let L=Dt.filter(z=>(!_t||z.height===zt)&&z.time+z.duration>b&&z.time<S&&!Y.has(z.key)&&f.some(Q=>z.time+z.duration>Q[0]&&z.time<Q[1])&&(!Ct.has(z.key)||wi(It.get(z.key))));if(L.forEach(z=>Y.add(z.key)),L.length>0){let z=await $(L,_t?wn:xn,Qn);if(h!==H)return;let Q=await Jn(L,z);if(h!==H)return;if(Q){_t=!0,ie+=L.length,se="TypeError",At="segments "+Ct.size+", whole "+zt+"p next, failed "+ie+" ("+se+")";return}L.forEach((lt,bt)=>{let me=typeof z[bt]=="string";me?(It.set(lt.key,{times:(It.has(lt.key)?It.get(lt.key).times:0)+1,at:Date.now()/1e3}),ie++,se=z[bt]):It.delete(lt.key),Ct.set(lt.key,{time:lt.time,ends:me?[]:z[bt]})})}let U=it(f,D(),b,S);if(U.every((z,Q)=>z[0]===f[Q][0]&&z[1]===f[Q][1]))break;f=U}for(let L of Array.from(Ct.keys()))Ct.get(L).time>=o-2*jt||(Ct.delete(L),It.delete(L));let X=D();ne=F.separatedBreaks(X),je=X,At="segments "+Ct.size+(_t?" whole "+zt+"p":"")+", blacks "+X.length+", breaks "+ne.length+(ie>0?", failed "+ie+" ("+se+")":"")+(Re>0?", played "+Re:"")}async function Mn(o,a,p){let g=[];for(let x=o;x<=a;x+=4)(!ft.has(x)||yt.has(x)&&yt.get(x)<ut)&&g.push(x);if(g.length===0)return;let h=nt,b=pt,y=await $(g,4,async x=>{if(p!==H)return null;let S=await T(b+"/"+x,mt,Pt);if(S===null)return null;let P=N(S,mt,0);return[F.score(h,P),h.lower?F.score(h.lower,P):null]});p!==H||h!==nt||g.forEach((x,S)=>{y[S]===null?yt.set(x,(yt.get(x)||0)+1):yt.delete(x),ft.set(x,y[S]===null?h.usual:y[S][0]),h.lower&&Et.set(x,y[S]===null?h.lower.usual:y[S][1])})}async function ti(o,a){let p=pt;return(await $(o,4,async g=>{if(a!==H)return null;let h=await T(p+"/"+g,mt,Pt);return h===null?null:N(h,mt,0)})).filter(g=>g!==null)}function ei(o){if(o.length===0)return null;let a=F.track(o.length,mt,Pt);return o.forEach((p,g)=>a.add(g,p)),a.logo()}async function Ei(o,a,p){let g=[];for(let x=o-1200;x<=Math.min(a,o+1200);x+=28)g.push(x);let h=await ti(g,p);if(p!==H)return;if(h.length===0){ni(o);return}let b=ei(h);b!==null&&b.channel&&Be.set(pt,F.alone(b));let y=null;if(b===null){let x=Be.get(pt);if(x&&F.seenIn(x,h,.4))y=x;else if(ze!==pt){let S=await Ti(o,p);if(p!==H)return;S!==null&&(Be.set(pt,S),F.seenIn(S,h,.4)&&(y=S))}}_e=o,nt=y||b,ft=new Map,Et=new Map,yt=new Map,Pe=nt===null?"none in "+h.length+" pictures":"strength "+Math.round(nt.strength)+(nt.lower?", lower one "+Math.round(nt.lower.strength):"")+(y!==null?", kept":""),nt===null?ni(o):Yt=0}function ni(o){_e=o-900+Math.min(900,120*2**Yt),120*2**Yt<900&&Yt++}async function Ti(o,a){let p=null;for(let g=0;g<3;g++){let h=o-1200-g*2*1200,b=[];for(let S=h-2*1200;S<h;S+=28)b.push(S);let y=await ti(b,a);if(a!==H)return null;if(y.length===0){if(g===0)return null;break}let x=ei(y);if(x!==null&&x.channel){p=F.alone(x);break}}return ze=pt,p}function ii(o){let a=o;for(;ft.has(a-4);)a-=4;let p=[],g=[];for(let b=a;ft.has(b);b+=4)p.push(ft.get(b)),nt.lower&&g.push(Et.has(b)?Et.get(b):nt.lower.usual);let h=p.map(()=>!0);return{first:a,gone:F.gone(p,nt.usual,h),lowerGone:nt.lower?F.gone(g,nt.lower.usual,h):null}}async function Pi(o,a,p,g=!0){let h=Math.floor(o/4)*4,b=Math.floor((a-12)/4)*4;if(h>b)return;let y=Math.abs(h-_e),x=fe.some(P=>P[0]<=h&&h<=P[1])&&y<=900+F.LOGO_MAX_S;if(y>900&&!x&&await Ei(h,b,p),nt===null||p!==H)return;await Mn(h-64,Math.min(b,h+88),p);for(let P=0;P<4;P++){if(p!==H||!ft.has(h))return;let R=ii(h),j=R.gone.length,W=R.first+j*4,C=F.runs(F.solid(R.gone),F.BRIDGE).concat(R.lowerGone?F.runs(F.solid(R.lowerGone),F.BRIDGE):[]),D=C.some(L=>L[1]+F.AROUND>=j&&(j-L[0])*4<=St),Y=(h-R.first)/4,X=C.some(L=>L[0]<F.AROUND&&L[1]>=Y&&(L[1]+1)*4<=St);if(D&&W<=b)await Mn(W,Math.min(b,W+120),p);else if(g&&X&&R.first>h-St)await Mn(R.first-120,R.first-4,p);else break}if(p!==H||nt===null||!ft.has(h))return;let S=ii(h);if(fe=xt?[]:F.logoBreaks(S.gone,S.first,4,S.lowerGone),qt||xt){let P=S.gone.map((R,j)=>{let W=S.first+j*4;if(yt.has(W))return[W,null,null,!1];let C=nt.lower&&Et.has(W)?Et.get(W)/nt.lower.usual:null;return[W,ft.get(W)/nt.usual,C,R]});if(xt){let R=nt.channel&&P.length>0?await et(P[0][0],P[P.length-1][0],p):[];if(p!==H)return;ue=R}Ot={channel:nt.channel,each:P}}for(let P of Array.from(ft.keys()))P<h-vt&&ft.delete(P);for(let P of Array.from(Et.keys()))P<h-vt&&Et.delete(P);for(let P of Array.from(yt.keys()))P<h-vt&&yt.delete(P)}function Ai(o){let a=Wt.filter(p=>p[0]<=o+En).pop();return a&&o<a[1]+Tn?a[1]:null}function Rn(){let o=m.liveRange(),a=m.currentTime();if(!o||typeof a!="number"||!isFinite(a)||!isFinite(o.end))return null;let p=m.absoluteTime(a),g=m.absoluteTime(o.end),h=Date.now()/1e3;return typeof p!="number"||typeof g!="number"||!(p>h-86400&&p<h+600)||!(g>=p)?null:{at:p,end:g,wall:h}}async function Ci(o){if(Ae!==o){Ae=o;try{let a=Rn(),p=l;if(l=Xt,a===null)return;let g=a.end-a.at>60;if((g||Ut)&&Date.now()-De>=nn&&Rt&&(De=Date.now(),await at(o)),!g)return;if(Ut&&o===H&&await ki(a.at,a.end,a.wall,p,o),pt!==null&&o===H){let h=xt?Ai(a.at):a.at;h!==null&&await Pi(h,a.end,o,!xt)}}catch(a){Pe="error: "+String(a&&a.message).slice(0,40)}finally{Ae===o&&(Ae=0)}}}function Ii(){let o=null;try{let a=m.state();if(ce!==null&&(a==="playing"||a==="paused")){let p=m.currentTime();if(Nt!==null&&a==="playing"){let h=Nt;Nt=null,h.mine===H&&In(h.url,h.name,h.mine)}let g=h=>[h[0],h[1]-32];if(de){if(!m.joining()){let h=Rn();if(h!==null){let b=C=>h.at>=C[0]&&h.at<C[1]-1&&C[1]<=h.end-2,y=qt&&Ot!==null?F.liveSeparated(ne,je,Ot.each,4,Ot.channel):ne;Fe=y.filter(C=>C.placed).map(C=>[Math.round(C[0]),Math.round(C[1])]);let x=y.filter(C=>C.placed),S=fe.map(C=>[F.offeredFrom(C,y),F.reachSeparated(g(C),x)[1]]),P=y.filter(b)[0],R=S.filter(C=>C[1]<=h.end-2),j=C=>{let D=xt&&Ot!==null?F.tail(C[1],Ot.each,Ot.channel,ue):null;return D===null?C:F.reachSeparated([C[0],D],Wt)},W=Wt.map(j).filter(b)[0]||P&&[P[0],P.placed?P[1]:F.askedEnd(P,R)]||S.filter(b)[0];if(W){let C=m.mediaTime(W[1]);typeof C=="number"&&isFinite(C)&&C>p&&(o=C)}}Date.now()-ln>=sn&&(ln=Date.now(),Ci(H))}}else{let h=R=>p>=R[0]&&p<R[1]-1,b=$t.map(R=>R.to===void 0?R:Object.assign([R.from,R.to],{first:R.first,placed:!0})),y=R=>[R[0],b.filter(j=>j.placed&&j[0]<R[1]&&j[1]>R[0]).reduce((j,W)=>Math.min(j,W[1]),R[1])],x=b.filter(h)[0],S=he.map(R=>y([F.offeredFrom(R,b),F.reachSeparated(g(R),b.filter(j=>j.placed))[1]])),P=x?[x[0],x.placed?x[1]:F.askedEnd(x,S)]:S.filter(h)[0];P&&(o=P[1])}}}catch{o=null}Lt=o,Ce=m.show(Lt!==null)}function Mi(){if(Lt===null||!Ce)return!1;let o=Lt;return Lt=null,Ce=m.show(!1),m.seek(o),!0}function Ri(){let o={live:de,offered:Lt!==null,skip_to:Lt};if(de){o.marked=pe,o.logo=pt===null?"no pictures":Pe,o.found=fe.length,Ut&&(o.separators=At),qt&&(o.placed=Fe),xt&&(o.captions="segments "+Gt.length+", read "+ue.filter(a=>a.cues!==null).length+" of "+ue.length);try{let a=Rn();o.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{o.clock="error"}}else o.recording=kt,o.breaks=he.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.separators=At,o.separated=$t.map(a=>[Math.round(a[0]),Math.round(a[1])]),o.placed=$t.filter(a=>a.to!==void 0).map(a=>[Math.round(a.from),Math.round(a.to)]);return o}return{load:k,tick:Ii,skip:Mi,report:Ri,played:Si}}var xi="0.1.22";function Vi(){let m=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(m),e=/wv|WebView/i.test(m)||window.navigator.standalone===!0;return t||e}var Hi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function vi(m){if(!m)return"Inconnu";let t=m.toLowerCase();return Hi[t]||m.toUpperCase()}function bn(m){let t=m.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let c=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(c)}catch{return null}}var Yn=class extends Se{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return mi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Vi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${xi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(c=>c.media_content_id.startsWith("cast:")).map(c=>({mediaContentId:c.media_content_id,title:c.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let c=bn(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:c?.desc||null,isFolder:!!c?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let c of e.children){if(!c.media_content_id.startsWith("tonight_program:"))continue;let _=c.media_content_id.split(":");if(_.length<6)continue;let w=_[1],A=decodeURIComponent(_[2]),q=decodeURIComponent(_[3]),Z=parseInt(_[4])*1e3,V=parseInt(_[5])*1e3,dt=_.length>6?decodeURIComponent(_.slice(6).join(":")):"",ct=c.title;ct.startsWith("\u{1F534} ")&&(ct=ct.substring(3));let ht=ct.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ht&&(ct=ht[1]);let gt={mediaContentId:c.media_content_id,title:ct,thumbnail:c.thumbnail,start:Z,end:V,description:dt};n.has(w)||n.set(w,{id:w,name:A,thumbnail:q,programs:[]}),n.get(w).programs.push(gt)}let i=Array.from(n.values());for(let c of i)c.programs.sort((_,w)=>_.start-w.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let c=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:c},console.log(`[Molotov Panel] Found ${c.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=bn(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),c=null;if(i)try{let ct=i,ht=i.length%4;ht&&(ct+="=".repeat(4-ht)),c=decodeURIComponent(escape(atob(ct.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let _=n.split(":"),w,A,q;_[0]==="program"?(w=_[1],A=_[2]?parseInt(_[2])*1e3:null,q=_[3]?parseInt(_[3])*1e3:null):_[0]==="live"&&(w=_[1]);let Z=t.title.split(" - "),V=Z[0],dt=Z.slice(1).join(" - ")||"Direct";return{id:w,name:V,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:dt,description:c,start:A,end:q},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let c=i.children.filter(_=>_.media_content_id.startsWith("replay:")).map(_=>this._parseReplayItem(_,t));this._channelPrograms={...this._channelPrograms,[n]:c}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=bn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let c=i.children.filter(w=>w.media_content_id.startsWith("search_result:")).map(w=>this._parseSearchResult(w)),_=await this._filterResultsWithEpisodes(c,e,n);if(n!==this._searchToken)return;this._searchResults=_,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async _=>{try{let w=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:_.mediaContentId,media_content_type:"search_result"});if(w&&w.children){let A=this._parseEpisodeChildren(w.children);if(A.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[_.mediaContentId]:A}),_}return null}catch(w){return console.error(`[Molotov Panel] Failed to check episodes for "${_.title}":`,w),null}});return(await Promise.all(i)).filter(_=>_!==null)}_parseSearchResult(t){let e=bn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let c=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:c},console.log(`[Molotov Panel] Found ${c.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let c of Object.values(n)){let _=c.findIndex(w=>w.mediaContentId===t.mediaContentId);if(_!==-1){this._episodePlaylist=c,this._episodeIndex=_,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let c=i.url,_=i.drm,w=i.selected_track;if(!this._playing||this._currentStreamUrl!==c){this._currentStreamUrl=c,this._streamData={url:c,drm:_,selectedTrack:w,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let A=this._selectedChannel;A?.currentProgram?.start&&A?.currentProgram?.end?(this._isLive=!0,this._programStart=A.currentProgram.start,this._programEnd=A.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let c=e.attributes.active_casts,_=e.attributes.cast_target;this._activeCasts=c,this._focusedCastHost=_||null;let w=_?c[_]?.skip_to:null;this._castSkipTo=typeof w=="number"?w:null,(!this._castPlaying||this._castTarget!==_)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=_,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",_,"total casts:",Object.keys(c).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=bi(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,c="fr";i?.track_audio&&(c=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:c}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,_=>{let w=_.error?.message||_.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",w),this._playerError=w,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,_=>{this._player===e&&this._adSkip&&_.request&&_.request.mediaType==="video"&&_.response&&this._adSkip.played(_.request.url,_.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let c=n();return c===null?null:c+(i-t.currentTime)},mediaTime:i=>{let c=n();return c===null?null:t.currentTime+(i-c)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((c,_)=>({index:_,lang:c.lang,label:vi(c.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(c=>c.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((c,_)=>({index:_,lang:c.lang,label:vi(c.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let c=this._player.getCurrentTrackFor("text");c&&(this._selectedTextIndex=n.findIndex(_=>_.index===c.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let c=t.getCurrentTrackFor("audio")?.lang||"",_="fr";if(e?.track_audio&&(_=e.track_audio),c!==_&&c!=="fra"&&c!=="fre"){let w=n.find(A=>A.lang===_||A.lang==="fra"||A.lang==="fre");!w&&(c==="en"||c==="eng"||c==="qaa")&&(w=n.find(A=>A.lang!=="en"&&A.lang!=="eng"&&A.lang!=="qaa")),w&&(console.log("[Molotov Panel] Switching audio to:",w.lang),t.setCurrentTrack(w))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let _=this._player.duration(),w=i*_;this._player.seek(w)}}else if(this._duration){let c=this.shadowRoot.querySelector("video");c&&(c.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return E`
      ${t?E`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
    `}_renderChannelList(){return E`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?E`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>E`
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
              ${this._isMobile?"":E`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>E`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?E`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return E`
      <div class="content">
        ${this._loading?E`<div class="loading">Chargement des chaines...</div>`:this._error?E`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:E`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return E`
      <div class="content">
        ${this._loadingRecordings?E`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?E`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:E`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return E`
      <div class="content">
        ${this._loadingTonight?E`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?E`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:E`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return E`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),c=Date.now(),_=t.start<=c&&t.end>c,w=t.end<=c;return E`
      <div
        class="tonight-program ${_?"live":""} ${w?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${A=>this._activateOnKey(A,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?E`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${A=>A.target.style.display=""} @error=${A=>A.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${_?E`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?E`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let c=Date.now();this._isLive=t.start<=c&&t.end>c,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let _=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:_,media_content_type:"video"})}catch(_){console.error("[Molotov Panel] Play tonight program failed:",_),this._playerError=_.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],c=this._loadingRecordingEpisodes[e],_=this._recordingEpisodes[e]!==void 0,w=!t.isFolder||_&&i.length<=1;return E`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${A=>this._toggleRecordingExpand(A,t)}
          @keydown=${A=>this._activateOnKey(A,()=>this._toggleRecordingExpand(A,t))}
        >
          ${w?E`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:E`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?E`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${A=>A.target.style.display=""} @error=${A=>A.target.style.display="none"}
              />`:E`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?E`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?E`
              <div class="episodes-list">
                ${c?E`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(A=>E`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(A,t.title)}
                          @keydown=${q=>this._activateOnKey(q,()=>this._playRecordingEpisode(A,t.title))}
                        >
                          ${A.thumbnail?E`<img class="episode-thumb" src=${A.thumbnail} loading="lazy" @load=${q=>q.target.style.display=""} @error=${q=>q.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${A.title}</div>
                            ${A.description?E`<div class="episode-desc">${A.description}</div>`:""}
                          </div>
                        </div>
                      `):E`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return E`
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
        ${this._searching?E`<div class="loading">Recherche...</div>`:this._searchResults.length>0?E`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:E`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],c=this._loadingEpisodes[e];return E`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${_=>this._toggleResultExpand(_,t)}
          @keydown=${_=>this._activateOnKey(_,()=>this._toggleResultExpand(_,t))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?E`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${_=>_.target.style.display=""} @error=${_=>_.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?E`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?E`
              <div class="episodes-list">
                ${c?E`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(_=>E`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(_,t.title)}
                          @keydown=${w=>this._activateOnKey(w,()=>this._playEpisode(_,t.title))}
                        >
                          ${_.thumbnail?E`<img class="episode-thumb" src=${_.thumbnail} loading="lazy" @load=${w=>w.target.style.display=""} @error=${w=>w.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${_.title}</div>
                            ${_.description?E`<div class="episode-desc">${_.description}</div>`:""}
                          </div>
                        </div>
                      `):E`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",c=n&&i?`${n} - ${i}`:"",_=this._expandedChannels[t.id],w=this._channelPrograms[t.id]||[],A=this._loadingPrograms[t.id];return E`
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
                ${c?E`<span class="program-time">(${c})</span>`:""}
              </div>
              ${e?.description?E`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${_?"expanded":""}"
              @click=${q=>this._toggleChannelExpand(q,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${_?E`
              <div class="replay-list">
                ${A?E`<div class="replay-loading">Chargement...</div>`:w.length>0?w.map(q=>E`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(q)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(q))}
                        >
                          ${q.thumbnail?E`<img class="replay-thumb" src=${q.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${q.title}</span>
                            ${q.description?E`<span class="replay-item-desc">${q.description}</span>`:""}
                          </div>
                        </div>
                      `):E`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return E`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?E`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return E`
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

            ${this._playerLoading?E`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?E`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?E`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?E`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:E`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?E`<span>${this._formatClockTime(this._programEnd)}</span>`:E`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?E`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?E`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?E`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?E`
                                <div class="track-menu">
                                  ${this._audioTracks.map(i=>E`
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

                  ${this._textTracks.length>0?E`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?E`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(i=>E`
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return E`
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
                ${this._isLive&&this._programStart?E`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:E`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?E`<span>${this._formatClockTime(this._programEnd)}</span>`:E`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?E`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":E`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,c=n.title||e,_=n.state==="playing";return E`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${w=>this._activateOnKey(w,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${_?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${c}</span>
              <span class="chip-stop" @click=${w=>this._stopSpecificCast(w,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(c){console.error("[Molotov Panel] Focus cast failed:",c)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let c=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:c}),await new Promise(_=>setTimeout(_,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(_){console.error("[Molotov Panel] Stop specific cast failed:",_)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),_=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:_}),this._setCastPosition(_)}catch(w){console.error("[Molotov Panel] Seek failed:",w)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",Yn);console.log(`[Molotov Panel] Registered - v${xi}`);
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
