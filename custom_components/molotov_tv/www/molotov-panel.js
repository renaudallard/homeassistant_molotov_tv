var Qn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var Pe=(b,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;b.removeChild(t),t=n}};var Mt=`{{lit-${String(Math.random()).slice(2)}}}`,Jn=`<!--${Mt}-->`,_i=new RegExp(`${Mt}|${Jn}`),Ge="$lit$",Ae=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],u=document.createTreeWalker(e.content,133,null,!1),_=0,w=-1,I=0,{strings:q,values:{length:Z}}=t;for(;I<Z;){let G=u.nextNode();if(G===null){u.currentNode=i.pop();continue}if(w++,G.nodeType===1){if(G.hasAttributes()){let ht=G.attributes,{length:ut}=ht,pt=0;for(let yt=0;yt<ut;yt++)gi(ht[yt].name,Ge)&&pt++;for(;pt-- >0;){let yt=q[I],ee=Pn.exec(yt)[2],Ct=ee.toLowerCase()+Ge,Et=G.getAttribute(Ct);G.removeAttribute(Ct);let ft=Et.split(_i);this.parts.push({type:"attribute",index:w,name:ee,strings:ft}),I+=ft.length-1}}G.tagName==="TEMPLATE"&&(i.push(G),u.currentNode=G.content)}else if(G.nodeType===3){let ht=G.data;if(ht.indexOf(Mt)>=0){let ut=G.parentNode,pt=ht.split(_i),yt=pt.length-1;for(let ee=0;ee<yt;ee++){let Ct,Et=pt[ee];if(Et==="")Ct=jt();else{let ft=Pn.exec(Et);ft!==null&&gi(ft[2],Ge)&&(Et=Et.slice(0,ft.index)+ft[1]+ft[2].slice(0,-Ge.length)+ft[3]),Ct=document.createTextNode(Et)}ut.insertBefore(Ct,G),this.parts.push({type:"node",index:++w})}pt[yt]===""?(ut.insertBefore(jt(),G),n.push(G)):G.data=pt[yt],I+=yt}}else if(G.nodeType===8)if(G.data===Mt){let ht=G.parentNode;(G.previousSibling===null||w===_)&&(w++,ht.insertBefore(jt(),G)),_=w,this.parts.push({type:"node",index:w}),G.nextSibling===null?G.data="":(n.push(G),w--),I++}else{let ht=-1;for(;(ht=G.data.indexOf(Mt,ht+1))!==-1;)this.parts.push({type:"node",index:-1}),I++}}for(let G of n)G.parentNode.removeChild(G)}},gi=(b,t)=>{let e=b.length-t.length;return e>=0&&b.slice(e)===t},ln=b=>b.index!==-1,jt=()=>document.createComment(""),Pn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var Zn=133;function ti(b,t){let{element:{content:e},parts:n}=b,i=document.createTreeWalker(e,Zn,null,!1),u=cn(n),_=n[u],w=-1,I=0,q=[],Z=null;for(;i.nextNode();){w++;let G=i.currentNode;for(G.previousSibling===Z&&(Z=null),t.has(G)&&(q.push(G),Z===null&&(Z=G)),Z!==null&&I++;_!==void 0&&_.index===w;)_.index=Z!==null?-1:_.index-I,u=cn(n,u),_=n[u]}q.forEach(G=>G.parentNode.removeChild(G))}var Oi=b=>{let t=b.nodeType===11?0:1,e=document.createTreeWalker(b,Zn,null,!1);for(;e.nextNode();)t++;return t},cn=(b,t=-1)=>{for(let e=t+1;e<b.length;e++){let n=b[e];if(ln(n))return e}return-1};function mi(b,t,e=null){let{element:{content:n},parts:i}=b;if(e==null){n.appendChild(t);return}let u=document.createTreeWalker(n,Zn,null,!1),_=cn(i),w=0,I=-1;for(;u.nextNode();)for(I++,u.currentNode===e&&(w=Oi(t),e.parentNode.insertBefore(t,e));_!==-1&&i[_].index===I;){if(w>0){for(;_!==-1;)i[_].index+=w,_=cn(i,_);return}_=cn(i,_)}}var Li=new WeakMap;var Ie=b=>typeof b=="function"&&Li.has(b);var It={},An={};var he=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Qn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),u=0,_=0,w,I=i.nextNode();for(;u<n.length;){if(w=n[u],!ln(w)){this.__parts.push(void 0),u++;continue}for(;_<w.index;)_++,I.nodeName==="TEMPLATE"&&(e.push(I),i.currentNode=I.content),(I=i.nextNode())===null&&(i.currentNode=e.pop(),I=i.nextNode());if(w.type==="node"){let q=this.processor.handleTextExpression(this.options);q.insertAfterNode(I.previousSibling),this.__parts.push(q)}else this.__parts.push(...this.processor.handleAttributeExpressions(I,w.name,w.strings,this.options));u++}return Qn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var yi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:b=>b}),Di=` ${Mt} `,te=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let u=this.strings[i],_=u.lastIndexOf("<!--");n=(_>-1||n)&&u.indexOf("-->",_+1)===-1;let w=Pn.exec(u);w===null?e+=u+(n?Di:Jn):e+=u.substr(0,w.index)+w[1]+w[2]+Ge+w[3]+Mt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return yi!==void 0&&(e=yi.createHTML(e)),t.innerHTML=e,t}};var Mn=b=>b===null||!(typeof b=="object"||typeof b=="function"),In=b=>Array.isArray(b)||!!(b&&b[Symbol.iterator]),Ve=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new dn(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let u=n[0].value;if(typeof u=="symbol")return String(u);if(typeof u=="string"||!In(u))return u}let i="";for(let u=0;u<e;u++){i+=t[u];let _=n[u];if(_!==void 0){let w=_.value;if(Mn(w)||!In(w))i+=typeof w=="string"?w:String(w);else for(let I of w)i+=typeof I=="string"?I:String(I)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},dn=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==It&&(!Mn(t)||t!==this.value)&&(this.value=t,Ie(t)||(this.committer.dirty=!0))}commit(){for(;Ie(this.value);){let t=this.value;this.value=It,t(this)}this.value!==It&&this.committer.commit()}},Ce=class b{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(jt()),this.endNode=t.appendChild(jt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=jt()),t.__insert(this.endNode=jt())}insertAfterPart(t){t.__insert(this.startNode=jt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=It,e(this)}let t=this.__pendingValue;t!==It&&(Mn(t)?t!==this.value&&this.__commitText(t):t instanceof te?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):In(t)?this.__commitIterable(t):t===An?(this.value=An,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof he&&this.value.template===e)this.value.update(t.values);else{let n=new he(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let u of t)i=e[n],i===void 0&&(i=new b(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(u),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){Pe(this.startNode.parentNode,t.nextSibling,this.endNode)}},un=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=It,e(this)}if(this.__pendingValue===It)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=It}},hn=class extends Ve{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Cn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Cn=class extends dn{},bi=!1;(()=>{try{let b={get capture(){return bi=!0,!1}};window.addEventListener("test",b,b),window.removeEventListener("test",b,b)}catch{}})();var pn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;Ie(this.__pendingValue);){let u=this.__pendingValue;this.__pendingValue=It,u(this)}if(this.__pendingValue===It)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Fi(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=It}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Fi=b=>b&&(bi?{capture:b.capture,passive:b.passive,once:b.once}:b.capture);function ei(b){let t=Me.get(b.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Me.set(b.type,t));let e=t.stringsArray.get(b.strings);if(e!==void 0)return e;let n=b.strings.join(Mt);return e=t.keyString.get(n),e===void 0&&(e=new Ae(b,b.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(b.strings,e),e}var Me=new Map;var pe=new WeakMap,ni=(b,t,e)=>{let n=pe.get(t);n===void 0&&(Pe(t,t.firstChild),pe.set(t,n=new Ce(Object.assign({templateFactory:ei},e))),n.appendInto(t)),n.setValue(b),n.commit()};var Rn=class{handleAttributeExpressions(t,e,n,i){let u=e[0];return u==="."?new hn(t,e.slice(1),n).parts:u==="@"?[new pn(t,e.slice(1),i.eventContext)]:u==="?"?[new un(t,e.slice(1),n)]:new Ve(t,e,n).parts}handleTextExpression(t){return new Ce(t)}},ii=new Rn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var P=(b,...t)=>new te(b,t,"html",ii);var xi=(b,t)=>`${b}--${t}`,$n=!0;typeof window.ShadyCSS>"u"?$n=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),$n=!1);var zi=b=>t=>{let e=xi(t.type,b),n=Me.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},Me.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let u=t.strings.join(Mt);if(i=n.keyString.get(u),i===void 0){let _=t.getTemplateElement();$n&&window.ShadyCSS.prepareTemplateDom(_,b),i=new Ae(t,_),n.keyString.set(u,i)}return n.stringsArray.set(t.strings,i),i},ji=["html","svg"],qi=b=>{ji.forEach(t=>{let e=Me.get(xi(t,b));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,u=new Set;Array.from(i.querySelectorAll("style")).forEach(_=>{u.add(_)}),ti(n,u)})})},Si=new Set,Gi=(b,t,e)=>{Si.add(b);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:u}=i;if(u===0){window.ShadyCSS.prepareTemplateStyles(n,b);return}let _=document.createElement("style");for(let q=0;q<u;q++){let Z=i[q];Z.parentNode.removeChild(Z),_.textContent+=Z.textContent}qi(b);let w=n.content;e?mi(e,_,w.firstChild):w.insertBefore(_,w.firstChild),window.ShadyCSS.prepareTemplateStyles(n,b);let I=w.querySelector("style");if(window.ShadyCSS.nativeShadow&&I!==null)t.insertBefore(I.cloneNode(!0),t.firstChild);else if(e){w.insertBefore(_,w.firstChild);let q=new Set;q.add(_),ti(e,q)}},wi=(b,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=pe.has(t),u=$n&&t.nodeType===11&&!!t.host,_=u&&!Si.has(n),w=_?document.createDocumentFragment():t;if(ni(b,w,Object.assign({templateFactory:zi(n)},e)),_){let I=pe.get(w);pe.delete(w);let q=I.value instanceof he?I.value.template:void 0;Gi(n,w,q),Pe(t,t.firstChild),t.appendChild(w),pe.set(t,I)}!i&&u&&window.ShadyCSS.styleElement(t.host)};var ki;window.JSCompiler_renameProperty=(b,t)=>b;var ci={toAttribute(b,t){switch(t){case Boolean:return b?"":null;case Object:case Array:return b==null?b:JSON.stringify(b)}return b},fromAttribute(b,t){switch(t){case Boolean:return b!==null;case Number:return b===null?null:Number(b);case Object:case Array:return JSON.parse(b)}return b}},Ei=(b,t)=>t!==b&&(t===t||b===b),si={attribute:!0,type:String,converter:ci,reflect:!1,hasChanged:Ei},ri=1,oi=4,ai=8,li=16,di="finalized",He=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=si){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let u=this[t];this[e]=i,this.requestUpdateInternal(t,u,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||si}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(di)||t.finalize(),this[di]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Ei){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||ci,u=typeof i=="function"?i:i.fromAttribute;return u?u(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||ci.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=si){let i=this.constructor,u=i._attributeNameForProperty(t,n);if(u!==void 0){let _=i._propertyValueToAttribute(e,n);if(_===void 0)return;this._updateState=this._updateState|ai,_==null?this.removeAttribute(u):this.setAttribute(u,_),this._updateState=this._updateState&~ai}}_attributeToProperty(t,e){if(this._updateState&ai)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let u=n.getPropertyOptions(i);this._updateState=this._updateState|li,this[i]=n._propertyValueFromAttribute(e,u),this._updateState=this._updateState&~li}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let u=this.constructor;n=n||u.getPropertyOptions(t),u._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&li)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|oi;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&oi}get hasUpdated(){return this._updateState&ri}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&ri||(this._updateState=this._updateState|ri,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~oi}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};ki=di;He[ki]=!0;var Ti=Element.prototype,Gs=Ti.msMatchesSelector||Ti.webkitMatchesSelector;var Nn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ui=Symbol(),fn=class{constructor(t,e){if(e!==ui)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Nn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Pi=b=>new fn(String(b),ui),Vi=b=>{if(b instanceof fn)return b.cssText;if(typeof b=="number")return b;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${b}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ai=(b,...t)=>{let e=t.reduce((n,i,u)=>n+Vi(i)+b[u+1],b[0]);return new fn(e,ui)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Ii={},Re=class extends He{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(u,_)=>u.reduceRight((w,I)=>Array.isArray(I)?e(I,w):(w.add(I),w),_),n=e(t,new Set),i=[];n.forEach(u=>i.unshift(u)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Nn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,u)=>i+u.cssText,"");return Pi(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Nn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Ii&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return Ii}};Re.finalized=!0;Re.render=wi;Re.shadowRootOptions={mode:"open"};var B=(()=>{function _t(s,c){let d=[],r=0;for(;r<s.length;){if(!s[r]){r++;continue}let o=r,h=r+1;for(;h<s.length&&h-o<=c+1;)s[h]&&(o=h),h++;d.push([r,o]),r=o+1}return d}function Bn(s,c,d){let r=0;for(let g of s)g&&r++;if(!(d>0)||r*2<s.length)return null;let o=_t(s,3).filter(g=>(g[1]-g[0]+1)*d>=60),h=[];for(let g=0;g+1<o.length;g++){let S=o[g],T=o[g+1],$=c+(S[1]+1)*d,k=c+T[0]*d,M=0;for(let N=S[1]+1;N<T[0];N++)s[N]&&M++;k-$>=150&&k-$<=800&&M*2<T[0]-S[1]-1&&h.push([$,k])}return h}function ne(s,c,d){let r=new Array(s.length).fill(!1);for(let o=0;o<s.length;o++){if(!d[o])continue;let h=[];for(let g=Math.max(0,o-2);g<=Math.min(s.length-1,o+2);g++)d[g]&&h.push(s[g]);h.sort((g,S)=>g-S),r[o]=h[h.length>>1]<.5*c}return r}function $e(s){let c=new Array(s.length).fill(!1);for(let d of _t(s,0))if(d[1]-d[0]+1>=5)for(let r=d[0];r<=d[1];r++)c[r]=!0;return c}function We(s,c,d,r,o){let h=$e(s),g=(M,N)=>{if(M<0||N>h.length)return!1;let D=0;for(let lt=M;lt<N;lt++)h[lt]||D++;return D>=8},S=M=>{let N=(M[1]+1-M[0])*c;return g(M[0]-15,M[0])&&g(M[1]+1,M[1]+1+15)&&N>=150&&N<=1200},T=_t(h,7);if(!d||!r)return T.filter(S);let $=o?T.filter(M=>M[1]-M[0]+1>=10):T,k=[];for(let M of _n($,d,r,c)){let N=$.filter(D=>D[0]>=M[0]&&D[1]<=M[1]);if(S(M)&&(!o||N.length===1||N.some(S)))k.push(M);else for(let D of N)S(D)&&k.push([D[0],D[1]])}return k}function _n(s,c,d,r){let o=[];for(let h of s){let g=o[o.length-1];g&&(h[1]+1-g[0])*r<=1200&&zn(g[1]+1,h[0],c,d)?g[1]=h[1]:o.push([h[0],h[1]])}return o}function zn(s,c,d,r){let o=0;for(let h=s;h<c;h++)(d[h]||r[h])&&o++;return c-s<=29&&o>=c-s-7&&gn(d,s,c)<=10&&gn(r,s,c)<=12}function gn(s,c,d){let r=0,o=0;for(let h=c;h<d;h++)r=s[h]?r+1:0,o=Math.max(o,r);return o}function mn(s,c,d,r){let o=s,h=r?s.map((k,M)=>!k&&r[M]):null,g=r?s.map((k,M)=>k&&!r[M]):null,S=We(o,d,g,h,!0);if(r){o=new Array(s.length).fill(!1);let k=new Array(s.length).fill(!1);for(let M of S)for(let N=M[0];N<=M[1];N++)o[N]=s[N]&&r[N],k[N]=s[N]&&!r[N];S=We(o,d,k,h)}let T=$e(o),$=r?qn(s,r,S,c,d):[];return S.map(k=>{let M=_t(T.slice(k[0],k[1]+1),0),N=yn(r?bn(M,k[0],s,r):M);return[c+(k[0]+N[0])*d,c+(k[0]+N[1]+1)*d]}).concat($)}function yn(s){let c=0,d=s.length-1;for(;d>c&&s[d][1]-s[d][0]+1<10;)d--;for(;c<d&&s[c][1]-s[c][0]+1<10;)c++;return[s[c][0],s[d][1]]}function bn(s,c,d,r){let o=[];for(let h of s){let g=o[o.length-1];g&&!jn(c+g[1]+1,c+h[0],d,r)?g[1]=h[1]:o.push([h[0],h[1]])}return o}function jn(s,c,d,r){let o=0;for(let h=s;h<c;h++)if(!d[h]&&!r[h]||(o=r[h]?0:o+1,o>=5))return!0;return!1}function qn(s,c,d,r,o){let h=$e(s),g=(T,$)=>{if(T<0||$>h.length)return!1;let k=0;for(let M=T;M<$;M++)h[M]||k++;return k>=12},S=[];for(let T of We(c,o)){if(d.some(D=>D[0]<=T[1]&&T[0]<=D[1]))continue;let $=0;for(let D=T[0];D<=T[1];D++)s[D]&&$++;if($<.5*(T[1]-T[0]+1))continue;let k=-1,M=-1;for(let D=T[0];D<=T[1];D++)h[D]&&(k<0&&(k=D),M=D+1);if(k<0||(M-k)*o<150||!g(k-15,k)||!g(M,M+15))continue;let N=yn(bn(_t(h.slice(T[0],T[1]+1),0),T[0],s,c));S.push([r+(T[0]+N[0])*o,r+(T[0]+N[1]+1)*o])}return S}function Gn(s,c){if(s===null)return c||[];if(c===null)return s;let d=[];for(let r of s)for(let o of c){let h=Math.max(r[0],o[0]),g=Math.min(r[1],o[1]);g-h<60||d.push([Math.abs(r[0]-o[0])<=90?o[0]:h,Math.abs(r[1]-o[1])<=90?o[1]:g])}return d}function vn(s,c,d){let r=Math.floor(c*.22),o=Math.floor(d*.22),h=r-1,g=o-1,S=h*g,T=[[0,0],[c-r,0],[0,d-o],[c-r,d-o]],$=T.map(()=>new Uint8Array(S>0?s*S:0)),k=new Array(s).fill(!1),M=-1;function N(O,tt){if(!(S<=0||O<0||O>=s||tt.length<c*d)){for(let Y=0;Y<T.length;Y++){let st=T[Y][0],J=T[Y][1],at=$[Y],rt=O*S;for(let et=0;et<g;et++){let nt=(J+et)*c+st;for(let Zt=0;Zt<h;Zt++){let ue=tt[nt];at[rt++]=Math.min(255,Math.abs(tt[nt+1]-ue)+Math.abs(tt[nt+c]-ue)),nt++}}}k[O]=!0}}function D(O,tt,Y){let st=$[O],J=new Uint8Array(S);for(let nt=0;nt<S;nt++){Y.fill(0);for(let Xn of tt)Y[st[Xn*S+nt]]++;let Zt=0,ue=0;for(;Zt+Y[ue]<=tt.length>>1;)Zt+=Y[ue++];J[nt]=ue}let at=Math.max(1,Array.from(J).sort((nt,Zt)=>nt-Zt)[Math.floor(S*.92)]),rt=[],et=0;for(let nt=0;nt<S;nt++)J[nt]>=at&&(rt.push(nt),et+=J[nt]);return rt.length===0?null:{corner:O,median:J,mask:rt,strength:et/rt.length,whole:et}}function lt(O,tt,Y,st){let J=null;for(let at=O;at<tt;at++){let rt=D(at,Y,st);rt!==null&&(J===null||rt.strength>J.strength)&&(J=rt)}return J}function ot(O,tt){let Y=$[O.corner],st=new Float64Array(s),J=[];for(let at of tt){let rt=at*S,et=0;for(let nt of O.mask)et+=Math.min(Y[rt+nt],O.median[nt]);st[at]=et/O.whole,J.push(st[at])}return J.sort((at,rt)=>at-rt),O.score=st,O.usual=J[J.length>>1],O}function de(){let O=[];for(let et=0;et<s;et++)k[et]&&O.push(et);if(S<=0||O.length<30)return null;let tt=new Int32Array(256),Y=et=>et!==null&&et.strength>=25?et:null,st=et=>et!==null&&et.strength>=30?et:null,J=lt(2,$.length,O,tt),at=M<0?Y(lt(0,2,O,tt)):M<2?D(M,O,tt):null,rt=at!==null?at:M<0?Y(J):D(M,O,tt);return rt===null?null:(M=rt.corner,ot(rt,O),rt.lower=at!==null&&st(J)!==null?ot(J,O):null,rt)}function rn(O){let tt=T[O.corner][0],Y=T[O.corner][1];return{width:c,points:O.mask.map(st=>(Y+Math.floor(st/h))*c+tt+st%h),pattern:O.mask.map(st=>O.median[st]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?rn(O.lower):null,channel:O.corner<2}}function Tn(){let O=de();return O===null?null:rn(O)}function Yn(){let O=de();return O===null?null:ne(O.score,O.usual,k)}function on(){let O=de();if(O===null)return null;let tt=ne(O.score,O.usual,k),Y=O.lower;return{strong:Kn(rn(O)),each:k.map((st,J)=>st?[O.score[J]/O.usual,Y?Y.score[J]/Y.usual:null,tt[J]]:null)}}return{add:N,logo:Tn,gone:Yn,pictures:on,breaks:(O,tt)=>{let Y=de();if(Y===null)return null;let st=Y.lower?ne(Y.lower.score,Y.lower.usual,k):null;return mn(ne(Y.score,Y.usual,k),O,tt,st)}}}function xn(s){return s.lower?Object.assign({},s,{lower:null}):s}function Vn(s,c,d){let r=0;for(let o of c)Sn(s,o)>=.5*s.usual&&r++;return r>=d*c.length}function Sn(s,c){let d=0;for(let r=0;r<s.points.length;r++){let o=s.points[r],h=c[o];d+=Math.min(Math.abs(c[o+1]-h)+Math.abs(c[o+s.width]-h),s.pattern[r])}return d/s.whole}function Hn(s){let c=String(s).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of c){let r;try{r=atob(d)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let o=h=>{if(h<0||h>=r.length)throw new RangeError("short");return r.charCodeAt(h)};try{if(o(13)===5&&!(o(18)&128))return(o(19)&128)!==0;for(let h=16;h+4<=r.length;h++){if(r.substr(h,4)!=="CUEI"||o(h-2)!==2)continue;let g=h+8;if(o(g)&128)continue;g++;let S=o(g);g++,S&128||(g+=1+6*o(g)),S&64&&(g+=5),g+=2+o(g+1);let T=o(g);if([34,48,50,52,54].indexOf(T)>=0)return!0;if([35,49,51,53,55].indexOf(T)>=0)return!1}}catch{return null}return null}return null}function Ke(s){let c=[];if(s.some(d=>d.signalled))for(let d of s)for(let r of d.marks){if(!r.opens)continue;let o=null;if(r.duration!==null)o=r.at+r.duration;else{let h=d.marks.filter(g=>g.at>r.at).map(g=>g.at);o=h.length>0?Math.min.apply(null,h):d.end}o!==null&&o>r.at&&c.push([r.at,o])}else{let d=r=>r.end-r.start;for(let r=1;r+1<s.length;r++){let o=s[r-1],h=s[r],g=s[r+1];if(o.end===null||h.end===null||g.end===null)continue;d(h)<10&&d(o)>=60&&d(o)<=420&&d(g)>=60&&d(g)<=420&&c.push([o.start,g.end])}if(c.length>0)for(let r=1;r+1<s.length;r++){let o=s[r-1],h=s[r],g=s[r+1];if(o.end===null||h.end===null)continue;d(h)>=60&&d(h)<=420&&d(o)>420&&(g.end===null||d(g)>420)&&c.push([h.start,h.end])}}return gt(c,10)}function gt(s,c){let d=[];for(let r of s.slice().sort((o,h)=>o[0]-h[0])){let o=d[d.length-1];o&&r[0]-o[1]<=c?o[1]=Math.max(o[1],r[1]):d.push([r[0],r[1]])}return d}let Rt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},V=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},Rt),fe=10,_e=20,Tt=.2,bt=6,ge=90,Nt=60,vt=100,Ot=3,Ye=.25,Lt=.7,mt=5,Ne=40,Gt=2,Vt=24,me=3,Oe=2,ie=.4,se=16,Xe=4,ye=15,be=5,Ut=3,Qe=.02,it=.1,re=32,Le=60,ve=2,xe=5,Je=.5,xt=.09,$t=.05,St=1,Ht=10,wn=90,Dt=2,Ue=4,Wt=180,Ft=20,Bt=24,Se=4,De=3,Pt=.5,Kt=65536,we=1e4;function Fe(s,c){return String.fromCharCode(s[c+4],s[c+5],s[c+6],s[c+7])}function Yt(s){let c=new DataView(s.buffer,s.byteOffset,s.byteLength),d=0;for(;s.length-d>=8;){let r=c.getUint32(d);if(r<8||d+r>Kt)return null;if(Fe(s,d)==="moof")return d+r;d+=r}return null}function Xt(s,c,d,r){let o=[],h=d;for(;r-h>=8;){let g=c.getUint32(h);if(g<8||g>r-h)break;o.push({type:Fe(s,h),from:h+8,to:h+g}),h+=g}return o}function wt(s){let c=Yt(s);if(c===null||c>s.length)return null;let d=new DataView(s.buffer,s.byteOffset,s.byteLength),r=Xt(s,d,0,c).pop();if(!r||r.type!=="moof")return null;let o=Xt(s,d,r.from,r.to).filter(S=>S.type==="traf")[0];if(!o)return null;let h=[],g=-1;for(let S of Xt(s,d,o.from,o.to)){if(S.type!=="tfhd"&&S.type!=="trun")continue;let T=S.from;if(S.to-T<8)return null;let $=d.getUint32(T)&16777215;if(S.type==="tfhd"){let k=T+8;if($&1&&(k+=8),$&2&&(k+=4),$&8&&(k+=4),$&16){if(k+4>S.to)return null;g=d.getUint32(k)}}else{let k=d.getUint32(T+4),M=(($&256?1:0)+($&512?1:0)+($&1024?1:0)+($&2048?1:0))*4,N=T+8+($&1?4:0)+($&4?4:0);if(k>we||N+k*M>S.to||!($&512)&&g<0)return null;for(let D=0;D<k;D++)h.push($&512?d.getUint32(N+($&256?4:0)):g),N+=M}}return h}function ke(s,c,d,r){let o=[],h=0,g=0;for(let S=0;S<s.length;S++){let T=s[S];if(T>=0&&T<r.tiny){h++,g+=T;continue}h>=fe&&h<=_e&&g<=r.mean*h&&T>r.key&&o.push(c+S*d),h=0,g=0}return o}function Ee(s){let c=[];for(let r of s.slice().sort((o,h)=>o-h)){let o=c[c.length-1];o&&r-o[o.length-1]<=Tt||(o&&r-o[o.length-1]<=Nt?o.push(r):c.push([r]))}let d=[];for(let r=0;r<c.length;r++){let o=c[r],h=c[r+1],g=d[d.length-1];g&&!(g.length>=Ot&&o[0]-g[g.length-1]<=vt)&&(g=null),g&&o.length>=Ot?g.push(...o):g&&h&&h.length>=Ot&&h[0]-o[o.length-1]<=vt?(g.push(...o,...h),r++):d.push(o)}return d.filter(r=>r.length>=bt&&r[r.length-1]-r[0]>=ge).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function Ze(s,c){let d=c.filter(r=>r[0]<s[1]&&r[1]>s[1])[0];return d?[s[0],d[1]]:s}function oe(s,c){let d=c.filter(r=>r.first!==void 0&&r[0]<s[1]&&r[1]>s[0]).map(r=>r.first);return d.length>0?Math.max(s[0],Math.min.apply(null,d)):s[0]}function Be(s,c){return c.filter(d=>d[0]<s[1]&&d[1]>s[1]).reduce((d,r)=>Math.max(d,r[1]),s[1])}function ae(s,c,d){let r=d>0?c:c-mt+1;if(r<0||r+mt>s.length)return null;let o=s.slice(r,r+mt);if(o.some(g=>g[1]===null))return null;let h=g=>g[2]===null||d>0&&g[2]<.5?g[1]:(g[1]+g[2])/2;return h(s[c])>=.5&&o.map(h).sort((g,S)=>g-S)[mt>>1]>=Lt}function At(s,c){let d=c.filter($=>$[1]!==null&&$[0]>=s[0]&&$[0]<=s[1]),r=d.filter($=>$[3]).map($=>$[0]-s[0]).concat([1/0])[0],o=null;for(let $=c.findIndex(k=>k[0]>=s[0])-1;$>=0;$--){let k=ae(c,$,-1);if(k===null)break;if(k){o=c[$+1][0];break}}let h=null,g=c.findIndex($=>$[0]>s[0]),S=c.findIndex($=>$[0]>s[1]),T=S>0?ae(c,S,1):null;for(;T===!1;)T=ae(c,++S,1);if(T){let $=D=>D[2]===null?D[1]:Math.max(D[1],D[2]),k=D=>D>g&&c[D][1]!==null&&$(c[D])>=ie,M=1,N=-1;for(;;){if(k(S-1)){S--;continue}let D=0;for(let ot=2;ot<=Oe+2&&D===0;ot++)S-ot<=g||c.slice(S-ot,S).some(de=>de[1]===null)||($(c[S-ot])>=(ot>Oe+1?Lt:.5)||ot<=Oe+1&&k(S-ot)&&k(S-ot-1)&&c[S][0]-c[S-ot-1][0]<=se)&&(D=ot);if(D!==0){S-=D;continue}let lt=M-- >0?le(c,S,g):S;if(lt===S)break;N=S,S=lt}N>=0&&c[S-1][1]===null&&(S=N),c[S-1][1]!==null&&(h=c[S-1][0])}return{from:o,to:h,gone:d.filter($=>$[3]).length/Math.max(1,d.length),seen:d.length,away:r}}function le(s,c,d){let r=o=>s[o][1]!==null&&s[o+1][1]!==null&&s[o][3]&&s[o+1][3]&&Math.abs(s[o][1]-s[o+1][1])<=Qe&&s[o+1][0]-s[o][0]<=be;for(let o=c-1;o>=Math.max(c-1-Ut,d+1);o--){if(s[o][1]===null)return c;let h=o;for(;h-1>d&&r(h-1);)h--;let g=o-h+1;if(g>ye||h-1===d&&r(d))return c;if(g>=Xe&&s[h][1]>=it)return s[h-1][1]!==null?h:c}return c}function ze(s){let c=[];for(let d of s.slice().sort((r,o)=>r-o))(c.length===0||d-c[c.length-1]>Tt)&&c.push(d);return c}function je(s){for(let c of[1,2]){let d=s-c*Je,r=Math.round(d/xe),o=d-r*xe;if(r>=c&&r*xe<=c*re&&o>=-xt&&o<=$t)return!0}return!1}function tn(s,c,d,r){let o=s[c][0],h=s[d][0],g=-1;for(;g+1<r.length&&r[g+1]<=o+St;)g++;let S=r.findIndex(k=>k>h+Ht);if(g<0||S<0||!r.some(k=>k>o+Ht&&k<h+St))return!1;for(let k=g+1;k<=S;k++)if(!je(r[k]-r[k-1]))return!1;let T=null,$=h;for(let k=d+1;k<s.length&&s[k][1]!==null&&s[k][3];k++)T===null&&(T=s[k][0]),$=s[k][0];return T!==null&&$-h>=Le&&r.filter(k=>k>T+Ht&&k<=$+St).length>=ve}function en(s,c,d,r){let o=s.filter(k=>k[0]>=c&&k[0]<=d),h=ze(r),g=0,S=null,T=null,$=()=>{S!==null&&o[T][0]-o[S][0]>g&&!tn(o,S,T,h)&&(g=o[T][0]-o[S][0]),S=null};return o.forEach((k,M)=>{k[1]!==null&&(k[3]?$():(S===null&&(S=M),T=M))}),$(),g}function Wn(s,c,d,r,o,h){let g=[];for(let S of s){let T=h&&d!==null?At(S,d):null,$=T===null?null:o&&T.from!==null?T.from:S[0],k=T===null?null:kn(T,r,o);if(T!==null&&zt(T)&&k!==null&&k>$)en(d,$,k,[])<=re&&g.push(Object.assign([S[0],S[1]],{first:S.first,from:$,to:k}));else{if(T!==null&&zt(T)&&k!==null)continue;c.some(M=>M[0]<=S[0]&&S[1]<=M[1])&&g.push(S)}}return g}function nn(s,c,d,r,o=[]){if(!r)return s;let h=At(s,c),g=kn(h,d,!1);if(g===null)return s;let S=()=>g>s[0]&&en(c,s[0],g,o)<=re,T=Object.assign([s[0],g],{first:s.first,placed:!0});return zt(h)?S()?T:null:Qt(s,h,c,g,o)&&S()?T:s}function Qt(s,c,d,r,o){if(c.gone<Ye)return!1;let h=d.filter(k=>k[0]>=s[0]&&k[0]<=r),g=h.findIndex(k=>k[1]!==null&&k[3]);if(g<1)return!1;let S=ze(o),T=S.findIndex(k=>Math.abs(k-s.first)<=Tt),$=S.findIndex(k=>k>h[g-1][0]+Ht);if(T<0||$-T<me)return!1;for(let k=T+1;k<=$;k++)if(!je(S[k]-S[k-1]))return!1;return!0}function ce(s,c,d,r){let o=[],h=null,g=0,S=!1;for(let M=0;M<c.length;M++){let N=c[M];N[1]!==null&&N[3]?(h===null?(h=[N[0],N[0]],S=M>0&&c[M-1][1]!==null&&!c[M-1][3]):h[1]=N[0],g=0):h!==null&&++g>Dt&&(S&&o.push(h),h=null,g=0)}h!==null&&S&&o.push(h);let T=s.slice().sort((M,N)=>M-N),$=(M,N)=>N.some(D=>M.first<D[1]&&M[1]>D.first),k=[];for(let M of o){if(M[1]-M[0]<wn||M[1]-M[0]>1200)continue;let N=[];for(let lt of T)lt<=M[0]-d||lt>M[1]+Ft||(N.length===0||lt-N[N.length-1]>Tt)&&N.push(lt);if(N.length<Ue||N.some((lt,ot)=>ot>0&&lt-N[ot-1]>Wt))continue;let D=Object.assign([N[1],N[N.length-2]],{first:N[0]});!$(D,r)&&!$(D,k)&&k.push(D)}return k}function qe(s,c,d,r,o){let h=o?ce(c,d,r,s).map(g=>nn(g,d,r,!0,c)).filter(g=>g!==null&&g.placed):[];return s.map(g=>nn(g,d,r,o,c)).filter(g=>g!==null).concat(h)}function sn(s,c){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(s)||s.indexOf("<![CDATA[")!==-1)return null;let d=[],r=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,o=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,h;for(;(h=r.exec(s))!==null;){if(h[1].slice(-1)==="/")continue;o.lastIndex=r.lastIndex;let g=o.exec(s);if(g===null)return null;let S=s.slice(r.lastIndex,g.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(S!==""){let T=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(h[1]);if(T===null)return null;d.push([c+Number(T[1])*3600+Number(T[2])*60+Number(T[3]),S])}r.lastIndex=o.lastIndex}return d}function Jt(s,c){let d=c,r=[];for(let o of s)if(!(o.time+o.duration<=d)){if(!Array.isArray(o.cues)||!(o.duration>0)||!(o.time<=d+Pt)||o.cues.some(h=>!(h[0]>=o.time-Pt&&h[0]<=o.time+o.duration+Pt)))break;for(let h of o.cues)r.push(h);d=o.time+o.duration}return r.sort((o,h)=>o[0]-h[0]||o[1].length-h[1].length),{until:d,each:r}}function K(s){for(let c=1;c<s.length;c++){let d=s[c-1],r=s[c];if(d[1].length>=Se&&r[1].length>d[1].length&&r[1].indexOf(d[1])===0&&r[0]-d[0]<=De)return d[0]}return null}function dt(s,c,d,r){if(!d)return null;let o=At(Object.assign([s,s],{first:s}),c).to;if(o===null)return null;let h=o;if(r!==null){let g=Jt(r===void 0?[]:r,s);if(!(g.until>=o+De))return null;let S=K(g.each.filter(T=>T[0]>=s));S!==null&&S<o&&(h=S)}return h-Bt>s?h-Bt:null}function zt(s){return s.seen>0&&s.gone>=Ye&&s.away<=Vt}function kn(s,c,d){return s.to===null?null:s.to-(d?0:Gt*c)}function Kn(s){return s.channel&&s.strength>=Ne}function En(s,c){let d=[],r=[];for(let o of s.concat([[1/0,null,null,!1]])){if(o[1]!==null&&o[3]){r.push(o[0]);continue}r.length>=c&&d.push([r[0],r[r.length-1]]),r=[]}return d}return{runs:_t,captionBreaks:Bn,gone:ne,solid:$e,logoBreaks:mn,combine:Gn,track:vn,score:Sn,alone:xn,seenIn:Vn,opens:Hn,markedBreaks:Ke,merge:gt,moofEnd:Yt,frameSizes:wt,separatorEnds:ke,separatedBreaks:Ee,reachSeparated:Ze,offeredFrom:oe,askedEnd:Be,placed:At,recordingSeparated:Wn,livePlaced:nn,awaySeparated:ce,liveSeparated:qe,tail:dt,cues:sn,captions:Jt,typed:K,away:En,BLACKS:Rt,PLAYED:V,SEP_WIDE_GAP_S:vt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Ci(b){let Ct=B.LOGO_MAX_S+160,Et=Ct+120,ft=3,pi=2e4,Ln=1e6,fi=400,Un=4096,qt=Math.min.apply(null,Object.keys(B.BLACKS).map(Number)),Dn=6,Fn=2,_t=480,Bn=20,ne=8,$e=20,We=64,_n=5,zn=1,gn=8,mn=60,yn=4,bn=3e4,jn=4e3,qn=60,Gn=B.LOGO_MAX_S,vn=150,xn=1e4,Vn=5*60*1e3,Sn=10,Hn=2,Ke=2e4,gt=240,Rt=135,V=0,fe=null,_e=!1,Tt=null,bt=null,ge=[],Nt=[],vt="none",Ot=null,Ye=null,Lt=!1,mt=!1,Ne=[],Gt=new Map,Vt=new Map,me=[],Oe=0,ie=new Map,se=[],Xe=0,ye="none",be=[],Ut=null,Qe=[],it=null,re="none",Le=-1/0,ve=0,xe=new Map,Je=null,xt=new Map,$t=new Map,St=new Map,Ht=0,wn=0,Dt=null,Ue=!1,Wt=null,Ft=!1,Bt="none",Se=[],De=0,Pt=new Map,Kt=new Map,we=[],Fe=[],Yt=0,Xt="",wt=!1,ke=[],Ee=[],Ze=-1/0,oe=[],Be=0,ae=new Map,At=[],le=null,ze=0,je=[],tn=0;function en(a){let l=String(a).indexOf("?");return l<0?String(a):String(a).slice(0,l)}function Wn(a,l){try{let f=a&&a.contentId,m=!!b.isLive(),p=f?en(f):null;Tt=f||null;let v=l&&l.live_thumbnails_url;bt=m&&typeof v=="string"&&v.indexOf("https://")===0?v.replace(/\/+$/,""):null;let y=l&&l.tail_thumbnails_url;mt=bt===null&&m&&typeof y=="string"&&y.indexOf("https://")===0,mt&&(bt=y.replace(/\/+$/,"")),Ft=m&&!!(l&&l.separated_breaks===!0);let x=!m&&!!(l&&l.recording)&&p!==null;if(Ye=x?nn(l.sheets):null,Lt=(x||Ft)&&l.placed_breaks===!0,p!==null&&p===fe&&m===_e){x&&/^error/.test(vt)&&(Ot={url:Tt,name:fe,mine:V});return}V++,fe=p,_e=m,Dt=null,Ue=b.show(!1),ge=[],Nt=[],vt=x?"waiting":"none",se=[],Xe=0,ye="none",be=[],Ut=null,Qe=[],Ne=[],Gt=new Map,Vt=new Map,me=[],it=null,re="none",Le=-1/0,ve=0,Je=null,xt=new Map,$t=new Map,St=new Map,Bt=Ft?"waiting":"none",Se=[],De=0,Pt=new Map,Kt=new Map,we=[],Fe=[],Yt=0,Xt="",wt=!1,ke=[],Ee=[],Ze=-1/0,oe=[],Be=0,ae=new Map,At=[],le=null,ze=0,je=[],tn=0,Ot=x?{url:Tt,name:fe,mine:V}:null,Oe=0}catch{vt="error"}}function nn(a){if(!a||typeof a!="object")return null;let{interval:l,first:f,last:m,across:p,urls:v}=a,y=x=>Number.isInteger(x)&&x>=0;return!(typeof l=="number"&&l>0&&l<=600)||!y(f)||!y(m)||f>m||!Number.isInteger(p)||p<1||p>100||!Array.isArray(v)||v.length===0||v.length>vn||!v.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:l,first:f,last:m,across:p,urls:v.slice()}}function Qt(a,l,f){let m=new Array(a.length),p=0,v=async()=>{for(;p<a.length;){let x=p++;m[x]=await f(a[x],x)}},y=[];for(let x=0;x<Math.min(l,a.length);x++)y.push(v());return Promise.all(y).then(()=>m)}async function ce(a,l){let f=new AbortController,m=setTimeout(()=>f.abort(),Ke);try{let p=await fetch(a,{credentials:"omit",signal:f.signal});if(!p.ok)throw new Error("http "+p.status);if(l===void 0)return await p.text();let v=p.body.getReader(),y=new TextDecoder,x="",E=0;for(;;){let{done:A,value:R}=await v.read();if(A)return x+y.decode();if(E+=R.length,E>l)return f.abort(),null;x+=y.decode(R,{stream:!0})}}finally{clearTimeout(m)}}function qe(a,l,f){return new Promise(m=>{let p=new Image,v=setTimeout(()=>{p.onload=null,p.onerror=null,m(null)},Ke);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(v);try{Wt===null&&(Wt=document.createElement("canvas")),(Wt.width!==l||Wt.height!==f)&&(Wt.width=l,Wt.height=f);let y=Wt.getContext("2d",{willReadFrequently:!0});y.drawImage(p,0,0,l,f),m(y.getImageData(0,0,l,f).data)}catch{m(null)}},p.onerror=()=>{clearTimeout(v),m(null)},p.src=a})}function sn(a,l,f){let m=new Uint8Array(gt*Rt),p=0;for(let v=0;v<Rt;v++){let y=(v*l+f)*4;for(let x=0;x<gt;x++)m[p++]=a[y]*77+a[y+1]*150+a[y+2]*29>>8,y+=4}return m}function Jt(a){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function K(a,l){let f=[];for(let m=a.firstElementChild;m;m=m.nextElementSibling)m.localName===l&&f.push(m);return f}function dt(a,l){let f=K(a,"BaseURL")[0];return f&&f.textContent?new URL(f.textContent.trim(),l).href:l}function zt(a,l,f,m){let p=m||K(a,"Representation")[0];if(!p)return[];let v=K(a,"SegmentTemplate")[0]||K(p,"SegmentTemplate")[0],y=v&&v.getAttribute("media");if(!y)return[];let x=Number(v.getAttribute("timescale")||1),E=Number(v.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(y))return[];let A=(L,U,z)=>L.replace(new RegExp("\\$"+U+"(?:%0(\\d{1,2})d)?\\$","g"),(Q,ct)=>ct?String(z).padStart(Number(ct),"0"):String(z)),R=(L,U)=>new URL(A(A(y.split("$RepresentationID$").join(p.getAttribute("id")),"Time",L),"Number",U),l).href,j=[],H=K(v,"SegmentTimeline")[0];if(H){let L=0,U=Number(v.getAttribute("startNumber")||1),z=K(H,"S");for(let Q=0;Q<z.length;Q++){let ct=z[Q];ct.getAttribute("t")!==null&&(L=Number(ct.getAttribute("t")));let kt=Number(ct.getAttribute("d")),Te=Number(ct.getAttribute("r")||0);if(!(kt>0))return[];if(Te<0){let an=Q+1<z.length?z[Q+1].getAttribute("t"):null,Ni=an!==null?Number(an):f*x+E;Te=Math.ceil((Ni-L)/kt)-1}if(!(Te>=0))return[];for(let an=0;an<=Te;an++)if(j.push({time:(L-E)/x,duration:kt/x,url:R(L,U)}),L+=kt,U++,j.length>xn)return[]}return j}let C=Number(v.getAttribute("duration"))/x,F=Number(v.getAttribute("startNumber")||1);if(!(C>0))return[];let W=0;v.getAttribute("eptDelta")!==null?W=Number(v.getAttribute("eptDelta"))/x:W=(F-1)*C-E/x,W<0&&-W<C||(W=0);let X=v.getAttribute("endNumber")!==null?Number(v.getAttribute("endNumber")):F+Math.ceil((f-W)/C)-1;if(!(X>=F)||X-F+1>xn)return[];for(let L=F;L<=X;L++)j.push({time:(L-F)*C+W,duration:C,url:R("",L)});return j}function kn(a){for(let l of K(a,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let f=K(l,"Representation")[0],m=K(l,"SegmentTemplate")[0]||f&&K(f,"SegmentTemplate")[0];if(!m)continue;let p=Number(m.getAttribute("presentationTimeOffset")||0)/Number(m.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function Kn(a,l){if(a.length===0)return null;let f=/<p\b[^<>]*>/g,m=0,p=await Qt(a,4,async v=>{if(l!==V||m*20>a.length)return!0;try{let y=await ce(v.url,Ln).catch(()=>ce(v.url,Ln));if(y===null)throw new Error("too long");for(f.lastIndex=0;f.exec(y)!==null;){let x=y.indexOf("</p>",f.lastIndex);if(x<0)break;if(y.slice(f.lastIndex,x).replace(/<[^<>]*>/g,"").trim()!=="")return!0;f.lastIndex=x+4}return!1}catch{return m++,!0}});if(l!==V)throw new Error("superseded");if(m*20>p.length)throw new Error("captions unread");return B.captionBreaks(p,a[0].time,a[0].duration)}async function En(a,l,f,m,p,v,y){if(a.length===0||a.length>vn||f!==1||!(l>0))return null;let x=l,E=a[0].duration/x,A=B.track(a.length*x,gt,Rt),R=async U=>(await Qt(U,1,async Q=>{if(p!==V)return!1;let ct=await qe(a[Q].url,l*gt,Rt);if(ct===null&&p===V&&(ct=await qe(a[Q].url,l*gt,Rt)),ct===null)return!1;for(let kt=0;kt<x;kt++)v(Q*x+kt)&&A.add(Q*x+kt,sn(ct,l*gt,kt*gt));return!0})).every(Q=>Q),j=a.map((U,z)=>z).filter(U=>Array.from({length:x},(z,Q)=>U*x+Q).some(v));if(!await R(y?j:j.filter(U=>U%2===0)))throw new Error("thumbnails unread");let H=A.gone();if(H===null)return null;let C=U=>{if(U<0||U>=a.length)return!1;for(let z=U*x;z<(U+1)*x;z++)if(H[z])return!0;return!1};if(!y&&!await R(j.filter(U=>U%2===1&&(C(U-1)||C(U+1)))))throw new Error("thumbnails unread");let F=A.pictures();if(F===null)return null;let W=[];F.each.forEach((U,z)=>{let Q=a[0].time+z*E;Q>=0&&Q<=m&&W.push(U===null?[Q,null,null,!1]:[Q,U[0],U[1],U[2]])});let X=Math.max(0,E-4);return{breaks:(A.breaks(a[0].time,E)||[]).map(U=>[U[0],U[1]-X]).filter(U=>U[1]>U[0]),pictures:W,step:E,strong:F.strong}}async function s(a,l,f){if(ie.has(l)){let m=ie.get(l);ge=m.breaks,Nt=m.blacks===null?[]:d(m),vt="known",m.blacks===null&&await c(m,f);return}vt="searching";try{let m=new DOMParser().parseFromString(await ce(a),"application/xml").documentElement,p=m?K(m,"Period"):[],v=m?Jt(m.getAttribute("mediaPresentationDuration")):NaN;if(m&&(m.getAttribute("type")==="dynamic"||!(v>0)))throw new Error("not whole yet");if(!m||p.length!==1){f===V&&(vt="not a recording");return}let y=dt(p[0],dt(m,a)),x=null,E=null,A=!1;for(let F of K(p[0],"AdaptationSet")){let W=K(F,"Representation")[0],X=F.getAttribute("mimeType")||W&&W.getAttribute("mimeType")||"",L=F.getAttribute("contentType")||X.split("/")[0];if(L==="text"&&x===null)x=await Kn(zt(F,y,v),f);else if(L==="image"&&!A){A=!0;let U=K(F,"EssentialProperty").concat(W?K(W,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],z=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");z&&(E=await En(zt(F,y,v),Number(z[1]),Number(z[2]),v,f,()=>!0,Lt))}if(f!==V)return}let R=A?null:Ye;if(R!==null){let F=kn(p[0]),W=R.urls.map((X,L)=>({time:L*R.across*R.interval-F,duration:R.across*R.interval,url:X}));if(E=await En(W,R.across,1,v,f,X=>X>=R.first&&X<=R.last,!0),f!==V)return}let j=E===null?null:E.breaks,H=B.combine(x,j).filter(F=>F[0]>0&&F[1]<v),C={breaks:H,blacks:null,pictures:E&&E.pictures,step:E&&E.step,strong:!!E&&E.strong,period:p[0],base:y,total:v};if(ie.set(l,C),ie.size>20&&ie.delete(ie.keys().next().value),f!==V)return;ge=H,vt="found "+H.length+" (captions "+(x===null?"none":x.length)+", logo "+(j===null?"none":j.length)+(R!==null?" from sheets":"")+")",await c(C,f)}catch(m){f===V&&(vt="error: "+String(m&&m.message).slice(0,40),setTimeout(()=>{f===V&&/^error/.test(vt)&&(Ot={url:a,name:l,mine:f})},Vn*2**Math.min(Oe++,12)))}}async function c(a,l){let f=a.breaks.concat(Lt&&a.pictures!==null?B.away(a.pictures,Hn):[]);if(f.length===0){a.blacks=[];return}let m=await r(a.period,a.base,a.total,f,l);m!==null&&(a.blacks=m,l===V&&(Nt=d(a),Bt+=", breaks "+Nt.length+" (placed "+Nt.filter(p=>p.to!==void 0).length+")"))}function d(a){return B.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,Lt)}async function r(a,l,f,m,p){let v=[];N(a).forEach((C,F)=>{for(let W of zt(C.set,dt(C.rep,dt(C.set,l)),f,C.rep))v.push({time:W.time,duration:W.duration,url:W.url,height:F})});let y=new Map,x=B.SEP_WIDE_GAP_S,E=m.map(C=>[Math.max(0,C[0]-x),Math.min(f,C[1]+x)]),A=()=>{let C=[];return y.forEach(F=>{typeof F!="string"&&C.push(...F)}),C};for(;;){let C=[];v.forEach((W,X)=>{!y.has(X)&&(!wt||W.height===qt)&&E.some(L=>W.time+W.duration>L[0]&&W.time<L[1])&&C.push(X)});for(let W=0;W<ft&&C.length>0;W++){let X=await Qt(C,wt?Fn:Dn,U=>p===V?lt(v[U]):"stopped");if(p!==V)return null;let L=await ot(C.map(U=>v[U]),X);if(p!==V)return null;if(L){wt=!0,C=C.filter(U=>v[U].height===qt),W=-1;continue}C.forEach((U,z)=>y.set(U,X[z])),C=C.filter((U,z)=>typeof X[z]=="string")}let F=o(E,A(),0,f);if(F.every((W,X)=>W[0]===E[X][0]&&W[1]===E[X][1]))break;E=F}let R=Array.from(y.entries()).filter(([C])=>!wt||v[C].height===qt);if(R.length===0)return null;let j=R.filter(([,C])=>typeof C=="string").length,H=A();return Bt="segments "+R.length+(wt?" whole "+qt+"p":"")+", blacks "+H.length+(j>0?", failed "+j:""),j*Sn>R.length?null:B.separatedBreaks(H)}function o(a,l,f,m){let p=B.SEP_WIDE_GAP_S,v=y=>l.some(x=>x>y-p&&x<y+p);return a.map(y=>[y[0]>f&&v(y[0])?Math.max(f,y[0]-p):y[0],y[1]<m&&v(y[1])?Math.min(m,y[1]+p):y[1]])}function h(a,l,f,m,p){let v=B.SEP_WIDE_GAP_S,y=a.slice();m?y.push([f-_t,f+v]):l===null&&!p&&y.push([f-_t,f+_t]);for(let E of l||[])y.some(A=>E>=A[0]&&E<=A[1])||y.push([E-v,E+v]);y.sort((E,A)=>E[0]-A[0]);let x=[];for(let E of y){let A=x[x.length-1];A&&E[0]<=A[1]?A[1]=Math.max(A[1],E[1]):x.push([E[0],E[1]])}return x.filter(E=>E[1]>=f-2*_t)}async function g(a){try{let l=new DOMParser().parseFromString(await ce(Tt),"application/xml").documentElement;if(!l||a!==V)return;let f=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(f)){ye="no start time";return}let m=K(l,"Period"),p=m.map(x=>Jt(x.getAttribute("start"))),v=null,y=m.map((x,E)=>{let A=isFinite(p[E])?f+p[E]:v!==null?v:f,R=Jt(x.getAttribute("duration")),j=isFinite(R)?A+R:E+1<p.length&&isFinite(p[E+1])?f+p[E+1]:null,H=K(x,"EventStream").filter(F=>(F.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),C=[];for(let F of H){let W=Number(F.getAttribute("timescale")||1),X=Number(F.getAttribute("presentationTimeOffset")||0);for(let L of K(F,"Event")){let U=B.opens(new XMLSerializer().serializeToString(L));if(U===null)continue;let z=Number(L.getAttribute("duration")||0)/W;C.push({at:A+(Number(L.getAttribute("presentationTime")||0)-X)/W,duration:z>0?z:null,opens:U})}}return v=j,{start:A,end:j,marks:C,signalled:H.length>0}});se=B.markedBreaks(y),ye="periods "+m.length+", breaks "+se.length,mt&&(Ne=S(l,f)),Ft&&(Se=$(l,f),ae=k(l,f,Se),De=Date.now()/1e3,oe=oe.filter(x=>{let E=ae.get(x.name);return E&&Tn(E,x.sizes),!E}))}catch(l){a===V&&(ye="error: "+String(l&&l.message).slice(0,40))}}function S(a,l){let f=[],m=Date.now()/1e3,p=dt(a,Tt);for(let v of K(a,"Period")){let y=l+(Jt(v.getAttribute("start"))||0),x=K(v,"AdaptationSet").filter(C=>C.getAttribute("contentType")==="text"),E=x.filter(C=>K(C,"Role").some(F=>F.getAttribute("value")==="caption"))[0]||x[x.length-1],A=E&&K(E,"Representation")[0],R=A&&(K(E,"SegmentTemplate")[0]||K(A,"SegmentTemplate")[0]);if(!R||!K(R,"SegmentTimeline")[0])continue;let j=y-Number(R.getAttribute("presentationTimeOffset")||0)/Number(R.getAttribute("timescale")||1),H=dt(A,dt(E,dt(v,p)));for(let C of zt(E,H,m-y,A)){let F=y+C.time;f.push({time:F,duration:C.duration,url:C.url,origin:j,key:Math.round(F*100)})}}return f}async function T(a,l,f){let m=Ne.filter(y=>y.time<l&&y.time+y.duration>a).slice(0,fi),p=m.filter(y=>!Gt.has(y.key)&&(Vt.get(y.key)||0)<ft);if(await Qt(p,4,async y=>{if(f===V)try{let x=await ce(y.url,pi);if(f!==V)return;let E=x===null?null:B.cues(x,y.origin);if(E===null)throw new Error("not a caption segment");Gt.set(y.key,E),Vt.delete(y.key)}catch{f===V&&Vt.set(y.key,(Vt.get(y.key)||0)+1)}}),f!==V)return[];let v=(a-Et)*100;for(let y of Array.from(Gt.keys()))y<v&&Gt.delete(y);for(let y of Array.from(Vt.keys()))y<v&&Vt.delete(y);return m.map(y=>({time:y.time,duration:y.duration,cues:Gt.has(y.key)?Gt.get(y.key):null}))}function $(a,l){let f=[],m=Date.now()/1e3,p=dt(a,Tt);for(let v of K(a,"Period")){let y=l+(Jt(v.getAttribute("start"))||0);N(v).forEach((x,E)=>{let A=K(x.set,"SegmentTemplate")[0]||K(x.rep,"SegmentTemplate")[0];if(!A||!K(A,"SegmentTimeline")[0])return;let R=dt(x.rep,dt(x.set,dt(v,p)));for(let j of zt(x.set,R,m-y,x.rep)){let H=y+j.time;f.push({time:H,duration:j.duration,url:j.url,height:E,key:E+" "+H})}})}return f}function k(a,l,f){let m=new Map(f.map(y=>[M(y.url),y])),p=Date.now()/1e3,v=dt(a,Tt);for(let y of K(a,"Period")){let x=l+(Jt(y.getAttribute("start"))||0),E=new Set(Array.from(N(y).values()).map(A=>A.rep));for(let A of K(y,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let R of K(A,"Representation")){let j=Number(R.getAttribute("height")||A.getAttribute("height"));if(!B.PLAYED[j]||E.has(R))continue;let H=K(A,"SegmentTemplate")[0]||K(R,"SegmentTemplate")[0];if(!H||!K(H,"SegmentTimeline")[0])continue;let C=dt(R,dt(A,dt(y,v)));for(let F of zt(A,C,p-x,R))m.set(M(F.url),{time:x+F.time,duration:F.duration,height:j})}}return m}function M(a){let l=en(a);return l.slice(l.lastIndexOf("/")+1)}function N(a){let l=new Map;for(let f of K(a,"AdaptationSet"))if(!(f.getAttribute("contentType")!=="video"&&!/^video\//.test(f.getAttribute("mimeType")||"")))for(let m of K(f,"Representation")){let p=Number(m.getAttribute("bandwidth")),v=Number(m.getAttribute("height")||f.getAttribute("height"));if(!(p>0)||!B.BLACKS[v])continue;let y=l.get(v);(!y||p<Number(y.rep.getAttribute("bandwidth")))&&l.set(v,{set:f,rep:m})}return l}async function D(a,l){let f=new AbortController,m=setTimeout(()=>f.abort(),Ke);try{let p={credentials:"omit",signal:f.signal};l!==null&&(p.headers={Range:"bytes=0-"+(l-1)});let v=await fetch(a,p);if(!v.ok)return"http "+v.status;let y=new Uint8Array(await v.arrayBuffer());return l!==null&&y.length>l?y.subarray(0,l):y}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(m)}}async function lt(a){let l=await D(a.url,wt?null:Un);if(typeof l=="string")return l;let f=B.moofEnd(l);if(f===null)return"no header";if(f>l.length&&(l=await D(a.url,f)),typeof l=="string")return l;let m=B.frameSizes(l);return m===null||m.length===0?"no frames":B.separatorEnds(m,a.time,a.duration/m.length,B.BLACKS[a.height])}async function ot(a,l){if(wt||a.length===0||!l.every(v=>v==="TypeError"))return!1;let f=a.filter(v=>v.height===qt).pop(),m=f?await D(f.url,null):"none",p=typeof m=="string"?m:await D(f.url,Un);return typeof m!="string"&&p==="TypeError"}function de(a){if(a===void 0)return!1;let l=a.times-ft;return l<0||l<yn&&Date.now()/1e3-a.at>=mn*2**l}function rn(a,l){try{if(!Ft||!l)return;let f=B.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(f===null||f.length===0)return;let m=M(a),p=ae.get(m);p?Tn(p,f):(oe.push({name:m,sizes:f}),oe.length>We&&oe.shift())}catch{}}function Tn(a,l){for(let p of B.separatorEnds(l,a.time,a.duration/l.length,B.PLAYED[a.height]))ke.push(p);let f=[];for(let p of Ee.concat([[a.time,a.time+a.duration]]).sort((v,y)=>v[0]-y[0])){let v=f[f.length-1];v&&p[0]<=v[1]+.1?v[1]=Math.max(v[1],p[1]):f.push([p[0],p[1]])}Ze=a.time,Be++;let m=Ze-2*_t;ke=ke.filter(p=>p>=m),Ee=f.filter(p=>p[1]>=m).map(p=>[Math.max(p[0],m),p[1]])}async function Yn(a,l,f,m,p){let v=a-_t,x=Se.reduce((L,U)=>Math.max(L,U.time+U.duration),-1/0)+(Date.now()/1e3-De)-gn,E=Math.min(l-zn,x,a+_t),A=f,R=le===null||a<le-_n||a>le+(A-ze)+_n,j=Ee.some(L=>L[0]<=a&&L[1]>=a+Bn),H=m.some(L=>L[0]<=a-ne&&L[1]>=a-ne),C=R&&(le===null||!(j&&H));le=a,ze=A,C&&(tn=A),At=h(At,j?ke:null,a,C,A-tn<$e);let F=()=>{let L=[];for(let U of Pt.values())for(let z of U.ends)L.push(z);return L},W=new Set;for(;;){let L=Se.filter(z=>(!wt||z.height===qt)&&z.time+z.duration>v&&z.time<E&&!W.has(z.key)&&At.some(Q=>z.time+z.duration>Q[0]&&z.time<Q[1])&&(!Pt.has(z.key)||de(Kt.get(z.key))));if(L.forEach(z=>W.add(z.key)),L.length>0){let z=await Qt(L,wt?Fn:Dn,lt);if(p!==V)return;let Q=await ot(L,z);if(p!==V)return;if(Q){wt=!0,Yt+=L.length,Xt="TypeError",Bt="segments "+Pt.size+", whole "+qt+"p next, failed "+Yt+" ("+Xt+")";return}L.forEach((ct,kt)=>{let Te=typeof z[kt]=="string";Te?(Kt.set(ct.key,{times:(Kt.has(ct.key)?Kt.get(ct.key).times:0)+1,at:Date.now()/1e3}),Yt++,Xt=z[kt]):Kt.delete(ct.key),Pt.set(ct.key,{time:ct.time,ends:Te?[]:z[kt]})})}let U=o(At,F(),v,E);if(U.every((z,Q)=>z[0]===At[Q][0]&&z[1]===At[Q][1]))break;At=U}for(let L of Array.from(Pt.keys()))Pt.get(L).time>=a-2*_t||(Pt.delete(L),Kt.delete(L));let X=F();we=B.separatedBreaks(X),Fe=X,Bt="segments "+Pt.size+(wt?" whole "+qt+"p":"")+", blacks "+X.length+", breaks "+we.length+(Yt>0?", failed "+Yt+" ("+Xt+")":"")+(Be>0?", played "+Be:"")}async function on(a,l,f){let m=[];for(let x=a;x<=l;x+=4)(!xt.has(x)||St.has(x)&&St.get(x)<ft)&&m.push(x);if(m.length===0)return;let p=it,v=bt,y=await Qt(m,4,async x=>{if(f!==V)return null;let E=await qe(v+"/"+x,gt,Rt);if(E===null)return null;let A=sn(E,gt,0);return[B.score(p,A),p.lower?B.score(p.lower,A):null]});f!==V||p!==it||m.forEach((x,E)=>{y[E]===null?St.set(x,(St.get(x)||0)+1):St.delete(x),xt.set(x,y[E]===null?p.usual:y[E][0]),p.lower&&$t.set(x,y[E]===null?p.lower.usual:y[E][1])})}async function O(a,l){let f=bt;return(await Qt(a,4,async m=>{if(l!==V)return null;let p=await qe(f+"/"+m,gt,Rt);return p===null?null:sn(p,gt,0)})).filter(m=>m!==null)}function tt(a){if(a.length===0)return null;let l=B.track(a.length,gt,Rt);return a.forEach((f,m)=>l.add(m,f)),l.logo()}async function Y(a,l,f){let m=[];for(let x=a-1200;x<=Math.min(l,a+1200);x+=28)m.push(x);let p=await O(m,f);if(f!==V)return;if(p.length===0){st(a);return}let v=tt(p);v!==null&&v.channel&&xe.set(bt,B.alone(v));let y=null;if(v===null){let x=xe.get(bt);if(x&&B.seenIn(x,p,.4))y=x;else if(Je!==bt){let E=await J(a,f);if(f!==V)return;E!==null&&(xe.set(bt,E),B.seenIn(E,p,.4)&&(y=E))}}Le=a,it=y||v,xt=new Map,$t=new Map,St=new Map,re=it===null?"none in "+p.length+" pictures":"strength "+Math.round(it.strength)+(it.lower?", lower one "+Math.round(it.lower.strength):"")+(y!==null?", kept":""),it===null?st(a):ve=0}function st(a){Le=a-900+Math.min(900,120*2**ve),120*2**ve<900&&ve++}async function J(a,l){let f=null;for(let m=0;m<3;m++){let p=a-1200-m*2*1200,v=[];for(let E=p-2*1200;E<p;E+=28)v.push(E);let y=await O(v,l);if(l!==V)return null;if(y.length===0){if(m===0)return null;break}let x=tt(y);if(x!==null&&x.channel){f=B.alone(x);break}}return Je=bt,f}function at(a){let l=a;for(;xt.has(l-4);)l-=4;let f=[],m=[];for(let v=l;xt.has(v);v+=4)f.push(xt.get(v)),it.lower&&m.push($t.has(v)?$t.get(v):it.lower.usual);let p=f.map(()=>!0);return{first:l,gone:B.gone(f,it.usual,p),lowerGone:it.lower?B.gone(m,it.lower.usual,p):null}}async function rt(a,l,f,m=!0){let p=Math.floor(a/4)*4,v=Math.floor((l-12)/4)*4;if(p>v)return;let y=Math.abs(p-Le),x=be.some(A=>A[0]<=p&&p<=A[1])&&y<=900+B.LOGO_MAX_S;if(y>900&&!x&&await Y(p,v,f),it===null||f!==V)return;await on(p-64,Math.min(v,p+88),f);for(let A=0;A<4;A++){if(f!==V||!xt.has(p))return;let R=at(p),j=R.gone.length,H=R.first+j*4,C=B.runs(B.solid(R.gone),B.BRIDGE).concat(R.lowerGone?B.runs(B.solid(R.lowerGone),B.BRIDGE):[]),F=C.some(L=>L[1]+B.AROUND>=j&&(j-L[0])*4<=Ct),W=(p-R.first)/4,X=C.some(L=>L[0]<B.AROUND&&L[1]>=W&&(L[1]+1)*4<=Ct);if(F&&H<=v)await on(H,Math.min(v,H+120),f);else if(m&&X&&R.first>p-Ct)await on(R.first-120,R.first-4,f);else break}if(f!==V||it===null||!xt.has(p))return;let E=at(p);if(be=mt?[]:B.logoBreaks(E.gone,E.first,4,E.lowerGone),Lt||mt){let A=E.gone.map((R,j)=>{let H=E.first+j*4;if(St.has(H))return[H,null,null,!1];let C=it.lower&&$t.has(H)?$t.get(H)/it.lower.usual:null;return[H,xt.get(H)/it.usual,C,R]});if(mt){let R=it.channel&&A.length>0?await T(A[0][0],A[A.length-1][0],f):[];if(f!==V)return;me=R}Ut={channel:it.channel,each:A}}for(let A of Array.from(xt.keys()))A<p-Et&&xt.delete(A);for(let A of Array.from($t.keys()))A<p-Et&&$t.delete(A);for(let A of Array.from(St.keys()))A<p-Et&&St.delete(A)}function et(a){let l=se.filter(f=>f[0]<=a+qn).pop();return l&&a<l[1]+Gn?l[1]:null}function nt(){let a=b.liveRange(),l=b.currentTime();if(!a||typeof l!="number"||!isFinite(l)||!isFinite(a.end))return null;let f=b.absoluteTime(l),m=b.absoluteTime(a.end),p=Date.now()/1e3;return typeof f!="number"||typeof m!="number"||!(f>p-86400&&f<p+600)||!(m>=f)?null:{at:f,end:m,wall:p}}async function Zt(a){if(Ht!==a){Ht=a;try{let l=nt(),f=je;if(je=Ee,l===null)return;let m=l.end-l.at>60;if((m||Ft)&&Date.now()-Xe>=bn&&Tt&&(Xe=Date.now(),await g(a)),!m)return;if(Ft&&a===V&&await Yn(l.at,l.end,l.wall,f,a),bt!==null&&a===V){let p=mt?et(l.at):l.at;p!==null&&await rt(p,l.end,a,!mt)}}catch(l){re="error: "+String(l&&l.message).slice(0,40)}finally{Ht===a&&(Ht=0)}}}function ue(){let a=null;try{let l=b.state();if(fe!==null&&(l==="playing"||l==="paused")){let f=b.currentTime();if(Ot!==null&&l==="playing"){let p=Ot;Ot=null,p.mine===V&&s(p.url,p.name,p.mine)}let m=p=>[p[0],p[1]-32];if(_e){if(!b.joining()){let p=nt();if(p!==null){let v=C=>p.at>=C[0]&&p.at<C[1]-1&&C[1]<=p.end-2,y=Lt&&Ut!==null?B.liveSeparated(we,Fe,Ut.each,4,Ut.channel):we;Qe=y.filter(C=>C.placed).map(C=>[Math.round(C[0]),Math.round(C[1])]);let x=y.filter(C=>C.placed),E=be.map(C=>[B.offeredFrom(C,y),B.reachSeparated(m(C),x)[1]]),A=y.filter(v)[0],R=E.filter(C=>C[1]<=p.end-2),j=C=>{let F=mt&&Ut!==null?B.tail(C[1],Ut.each,Ut.channel,me):null;return F===null?C:B.reachSeparated([C[0],F],se)},H=se.map(j).filter(v)[0]||A&&[A[0],A.placed?A[1]:B.askedEnd(A,R)]||E.filter(v)[0];if(H){let C=b.mediaTime(H[1]);typeof C=="number"&&isFinite(C)&&C>f&&(a=C)}}Date.now()-wn>=jn&&(wn=Date.now(),Zt(V))}}else{let p=R=>f>=R[0]&&f<R[1]-1,v=Nt.map(R=>R.to===void 0?R:Object.assign([R.from,R.to],{first:R.first,placed:!0})),y=R=>[R[0],v.filter(j=>j.placed&&j[0]<R[1]&&j[1]>R[0]).reduce((j,H)=>Math.min(j,H[1]),R[1])],x=v.filter(p)[0],E=ge.map(R=>y([B.offeredFrom(R,v),B.reachSeparated(m(R),v.filter(j=>j.placed))[1]])),A=x?[x[0],x.placed?x[1]:B.askedEnd(x,E)]:E.filter(p)[0];A&&(a=A[1])}}}catch{a=null}Dt=a,Ue=b.show(Dt!==null)}function Xn(){if(Dt===null||!Ue)return!1;let a=Dt;return Dt=null,Ue=b.show(!1),b.seek(a),!0}function $i(){let a={live:_e,offered:Dt!==null,skip_to:Dt};if(_e){a.marked=ye,a.logo=bt===null?"no pictures":re,a.found=be.length,Ft&&(a.separators=Bt),Lt&&(a.placed=Qe),mt&&(a.captions="segments "+Ne.length+", read "+me.filter(l=>l.cues!==null).length+" of "+me.length);try{let l=nt();a.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=vt,a.breaks=ge.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.separators=Bt,a.separated=Nt.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.placed=Nt.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return a}return{load:Wn,tick:ue,skip:Xn,report:$i,played:rn}}var Ri="0.1.22";function Hi(){let b=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(b),e=/wv|WebView/i.test(b)||window.navigator.standalone===!0;return t||e}var Wi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Mi(b){if(!b)return"Inconnu";let t=b.toLowerCase();return Wi[t]||b.toUpperCase()}function On(b){let t=b.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let u=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(u)}catch{return null}}var hi=class extends Re{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ai`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Hi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ri}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(u=>u.media_content_id.startsWith("cast:")).map(u=>({mediaContentId:u.media_content_id,title:u.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let u=On(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:u?.desc||null,isFolder:!!u?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let u of e.children){if(!u.media_content_id.startsWith("tonight_program:"))continue;let _=u.media_content_id.split(":");if(_.length<6)continue;let w=_[1],I=decodeURIComponent(_[2]),q=decodeURIComponent(_[3]),Z=parseInt(_[4])*1e3,G=parseInt(_[5])*1e3,ht=_.length>6?decodeURIComponent(_.slice(6).join(":")):"",ut=u.title;ut.startsWith("\u{1F534} ")&&(ut=ut.substring(3));let pt=ut.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);pt&&(ut=pt[1]);let yt={mediaContentId:u.media_content_id,title:ut,thumbnail:u.thumbnail,start:Z,end:G,description:ht};n.has(w)||n.set(w,{id:w,name:I,thumbnail:q,programs:[]}),n.get(w).programs.push(yt)}let i=Array.from(n.values());for(let u of i)u.programs.sort((_,w)=>_.start-w.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let u=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:u},console.log(`[Molotov Panel] Found ${u.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=On(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),u=null;if(i)try{let ut=i,pt=i.length%4;pt&&(ut+="=".repeat(4-pt)),u=decodeURIComponent(escape(atob(ut.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let _=n.split(":"),w,I,q;_[0]==="program"?(w=_[1],I=_[2]?parseInt(_[2])*1e3:null,q=_[3]?parseInt(_[3])*1e3:null):_[0]==="live"&&(w=_[1]);let Z=t.title.split(" - "),G=Z[0],ht=Z.slice(1).join(" - ")||"Direct";return{id:w,name:G,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:ht,description:u,start:I,end:q},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let u=i.children.filter(_=>_.media_content_id.startsWith("replay:")).map(_=>this._parseReplayItem(_,t));this._channelPrograms={...this._channelPrograms,[n]:u}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=On(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let u=i.children.filter(w=>w.media_content_id.startsWith("search_result:")).map(w=>this._parseSearchResult(w)),_=await this._filterResultsWithEpisodes(u,e,n);if(n!==this._searchToken)return;this._searchResults=_,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async _=>{try{let w=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:_.mediaContentId,media_content_type:"search_result"});if(w&&w.children){let I=this._parseEpisodeChildren(w.children);if(I.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[_.mediaContentId]:I}),_}return null}catch(w){return console.error(`[Molotov Panel] Failed to check episodes for "${_.title}":`,w),null}});return(await Promise.all(i)).filter(_=>_!==null)}_parseSearchResult(t){let e=On(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let u=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:u},console.log(`[Molotov Panel] Found ${u.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let u of Object.values(n)){let _=u.findIndex(w=>w.mediaContentId===t.mediaContentId);if(_!==-1){this._episodePlaylist=u,this._episodeIndex=_,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let u=i.url,_=i.drm,w=i.selected_track;if(!this._playing||this._currentStreamUrl!==u){this._currentStreamUrl=u,this._streamData={url:u,drm:_,selectedTrack:w,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let I=this._selectedChannel;I?.currentProgram?.start&&I?.currentProgram?.end?(this._isLive=!0,this._programStart=I.currentProgram.start,this._programEnd=I.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let u=e.attributes.active_casts,_=e.attributes.cast_target;this._activeCasts=u,this._focusedCastHost=_||null;let w=_?u[_]?.skip_to:null;this._castSkipTo=typeof w=="number"?w:null,(!this._castPlaying||this._castTarget!==_)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=_,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",_,"total casts:",Object.keys(u).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Ci(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,u="fr";i?.track_audio&&(u=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:u}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,_=>{let w=_.error?.message||_.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",w),this._playerError=w,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,_=>{this._player===e&&this._adSkip&&_.request&&_.request.mediaType==="video"&&_.response&&this._adSkip.played(_.request.url,_.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let u=n();return u===null?null:u+(i-t.currentTime)},mediaTime:i=>{let u=n();return u===null?null:t.currentTime+(i-u)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((u,_)=>({index:_,lang:u.lang,label:Mi(u.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(u=>u.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((u,_)=>({index:_,lang:u.lang,label:Mi(u.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let u=this._player.getCurrentTrackFor("text");u&&(this._selectedTextIndex=n.findIndex(_=>_.index===u.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let u=t.getCurrentTrackFor("audio")?.lang||"",_="fr";if(e?.track_audio&&(_=e.track_audio),u!==_&&u!=="fra"&&u!=="fre"){let w=n.find(I=>I.lang===_||I.lang==="fra"||I.lang==="fre");!w&&(u==="en"||u==="eng"||u==="qaa")&&(w=n.find(I=>I.lang!=="en"&&I.lang!=="eng"&&I.lang!=="qaa")),w&&(console.log("[Molotov Panel] Switching audio to:",w.lang),t.setCurrentTrack(w))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let _=this._player.duration(),w=i*_;this._player.seek(w)}}else if(this._duration){let u=this.shadowRoot.querySelector("video");u&&(u.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return P`
      ${t?P`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),u=Date.now(),_=t.start<=u&&t.end>u,w=t.end<=u;return P`
      <div
        class="tonight-program ${_?"live":""} ${w?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${I=>this._activateOnKey(I,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?P`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${I=>I.target.style.display=""} @error=${I=>I.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${_?P`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?P`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let u=Date.now();this._isLive=t.start<=u&&t.end>u,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let _=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:_,media_content_type:"video"})}catch(_){console.error("[Molotov Panel] Play tonight program failed:",_),this._playerError=_.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],u=this._loadingRecordingEpisodes[e],_=this._recordingEpisodes[e]!==void 0,w=!t.isFolder||_&&i.length<=1;return P`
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
                ${u?P`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(I=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(I,t.title)}
                          @keydown=${q=>this._activateOnKey(q,()=>this._playRecordingEpisode(I,t.title))}
                        >
                          ${I.thumbnail?P`<img class="episode-thumb" src=${I.thumbnail} loading="lazy" @load=${q=>q.target.style.display=""} @error=${q=>q.target.style.display="none"} />`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],u=this._loadingEpisodes[e];return P`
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
          ${t.thumbnail?P`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${_=>_.target.style.display=""} @error=${_=>_.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?P`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?P`
              <div class="episodes-list">
                ${u?P`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(_=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(_,t.title)}
                          @keydown=${w=>this._activateOnKey(w,()=>this._playEpisode(_,t.title))}
                        >
                          ${_.thumbnail?P`<img class="episode-thumb" src=${_.thumbnail} loading="lazy" @load=${w=>w.target.style.display=""} @error=${w=>w.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${_.title}</div>
                            ${_.description?P`<div class="episode-desc">${_.description}</div>`:""}
                          </div>
                        </div>
                      `):P`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",u=n&&i?`${n} - ${i}`:"",_=this._expandedChannels[t.id],w=this._channelPrograms[t.id]||[],I=this._loadingPrograms[t.id];return P`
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
                ${u?P`<span class="program-time">(${u})</span>`:""}
              </div>
              ${e?.description?P`<div class="program-next">${e.description}</div>`:""}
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
        ${_?P`
              <div class="replay-list">
                ${I?P`<div class="replay-loading">Chargement...</div>`:w.length>0?w.map(q=>P`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(q)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(q))}
                        >
                          ${q.thumbnail?P`<img class="replay-thumb" src=${q.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${q.title}</span>
                            ${q.description?P`<span class="replay-item-desc">${q.description}</span>`:""}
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
                                  ${this._audioTracks.map(i=>P`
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
                                  ${this._textTracks.map(i=>P`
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
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,u=n.title||e,_=n.state==="playing";return P`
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
              <span>${u}</span>
              <span class="chip-stop" @click=${w=>this._stopSpecificCast(w,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(u){console.error("[Molotov Panel] Focus cast failed:",u)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let u=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:u}),await new Promise(_=>setTimeout(_,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(_){console.error("[Molotov Panel] Stop specific cast failed:",_)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),_=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:_}),this._setCastPosition(_)}catch(w){console.error("[Molotov Panel] Seek failed:",w)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",hi);console.log(`[Molotov Panel] Registered - v${Ri}`);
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
