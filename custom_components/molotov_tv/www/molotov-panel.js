var ii=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var _e=(g,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;g.removeChild(t),t=n}};var xt=`{{lit-${String(Math.random()).slice(2)}}}`,si=`<!--${xt}-->`,Ei=new RegExp(`${xt}|${si}`),$e="$lit$",ge=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],c=document.createTreeWalker(e.content,133,null,!1),m=0,k=-1,C=0,{strings:j,values:{length:Y}}=t;for(;C<Y;){let H=c.nextNode();if(H===null){c.currentNode=i.pop();continue}if(k++,H.nodeType===1){if(H.hasAttributes()){let J=H.attributes,{length:Q}=J,et=0;for(let ot=0;ot<Q;ot++)Pi(J[ot].name,$e)&&et++;for(;et-- >0;){let ot=j[C],Vt=En.exec(ot)[2],gt=Vt.toLowerCase()+$e,pt=H.getAttribute(gt);H.removeAttribute(gt);let nt=pt.split(Ei);this.parts.push({type:"attribute",index:k,name:Vt,strings:nt}),C+=nt.length-1}}H.tagName==="TEMPLATE"&&(i.push(H),c.currentNode=H.content)}else if(H.nodeType===3){let J=H.data;if(J.indexOf(xt)>=0){let Q=H.parentNode,et=J.split(Ei),ot=et.length-1;for(let Vt=0;Vt<ot;Vt++){let gt,pt=et[Vt];if(pt==="")gt=Ot();else{let nt=En.exec(pt);nt!==null&&Pi(nt[2],$e)&&(pt=pt.slice(0,nt.index)+nt[1]+nt[2].slice(0,-$e.length)+nt[3]),gt=document.createTextNode(pt)}Q.insertBefore(gt,H),this.parts.push({type:"node",index:++k})}et[ot]===""?(Q.insertBefore(Ot(),H),n.push(H)):H.data=et[ot],C+=ot}}else if(H.nodeType===8)if(H.data===xt){let J=H.parentNode;(H.previousSibling===null||k===m)&&(k++,J.insertBefore(Ot(),H)),m=k,this.parts.push({type:"node",index:k}),H.nextSibling===null?H.data="":(n.push(H),k--),C++}else{let J=-1;for(;(J=H.data.indexOf(xt,J+1))!==-1;)this.parts.push({type:"node",index:-1}),C++}}for(let H of n)H.parentNode.removeChild(H)}},Pi=(g,t)=>{let e=g.length-t.length;return e>=0&&g.slice(e)===t},sn=g=>g.index!==-1,Ot=()=>document.createComment(""),En=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ri=133;function oi(g,t){let{element:{content:e},parts:n}=g,i=document.createTreeWalker(e,ri,null,!1),c=rn(n),m=n[c],k=-1,C=0,j=[],Y=null;for(;i.nextNode();){k++;let H=i.currentNode;for(H.previousSibling===Y&&(Y=null),t.has(H)&&(j.push(H),Y===null&&(Y=H)),Y!==null&&C++;m!==void 0&&m.index===k;)m.index=Y!==null?-1:m.index-C,c=rn(n,c),m=n[c]}j.forEach(H=>H.parentNode.removeChild(H))}var Xi=g=>{let t=g.nodeType===11?0:1,e=document.createTreeWalker(g,ri,null,!1);for(;e.nextNode();)t++;return t},rn=(g,t=-1)=>{for(let e=t+1;e<g.length;e++){let n=g[e];if(sn(n))return e}return-1};function Ti(g,t,e=null){let{element:{content:n},parts:i}=g;if(e==null){n.appendChild(t);return}let c=document.createTreeWalker(n,ri,null,!1),m=rn(i),k=0,C=-1;for(;c.nextNode();)for(C++,c.currentNode===e&&(k=Xi(t),e.parentNode.insertBefore(t,e));m!==-1&&i[m].index===C;){if(k>0){for(;m!==-1;)i[m].index+=k,m=rn(i,m);return}m=rn(i,m)}}var Ji=new WeakMap;var me=g=>typeof g=="function"&&Ji.has(g);var _t={},Pn={};var ee=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=ii?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),c=0,m=0,k,C=i.nextNode();for(;c<n.length;){if(k=n[c],!sn(k)){this.__parts.push(void 0),c++;continue}for(;m<k.index;)m++,C.nodeName==="TEMPLATE"&&(e.push(C),i.currentNode=C.content),(C=i.nextNode())===null&&(i.currentNode=e.pop(),C=i.nextNode());if(k.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(C.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(C,k.name,k.strings,this.options));c++}return ii&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Ai=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:g=>g}),Zi=` ${xt} `,Gt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let c=this.strings[i],m=c.lastIndexOf("<!--");n=(m>-1||n)&&c.indexOf("-->",m+1)===-1;let k=En.exec(c);k===null?e+=c+(n?Zi:si):e+=c.substr(0,k.index)+k[1]+k[2]+$e+k[3]+xt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Ai!==void 0&&(e=Ai.createHTML(e)),t.innerHTML=e,t}};var In=g=>g===null||!(typeof g=="object"||typeof g=="function"),Tn=g=>Array.isArray(g)||!!(g&&g[Symbol.iterator]),Oe=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new on(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let c=n[0].value;if(typeof c=="symbol")return String(c);if(typeof c=="string"||!Tn(c))return c}let i="";for(let c=0;c<e;c++){i+=t[c];let m=n[c];if(m!==void 0){let k=m.value;if(In(k)||!Tn(k))i+=typeof k=="string"?k:String(k);else for(let C of k)i+=typeof C=="string"?C:String(C)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},on=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==_t&&(!In(t)||t!==this.value)&&(this.value=t,me(t)||(this.committer.dirty=!0))}commit(){for(;me(this.value);){let t=this.value;this.value=_t,t(this)}this.value!==_t&&this.committer.commit()}},ye=class g{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ot()),this.endNode=t.appendChild(Ot())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ot()),t.__insert(this.endNode=Ot())}insertAfterPart(t){t.__insert(this.startNode=Ot()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}let t=this.__pendingValue;t!==_t&&(In(t)?t!==this.value&&this.__commitText(t):t instanceof Gt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Tn(t)?this.__commitIterable(t):t===Pn?(this.value=Pn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ee&&this.value.template===e)this.value.update(t.values);else{let n=new ee(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let c of t)i=e[n],i===void 0&&(i=new g(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(c),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){_e(this.startNode.parentNode,t.nextSibling,this.endNode)}},an=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=_t,e(this)}if(this.__pendingValue===_t)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=_t}},ln=class extends Oe{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new An(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},An=class extends on{},Ii=!1;(()=>{try{let g={get capture(){return Ii=!0,!1}};window.addEventListener("test",g,g),window.removeEventListener("test",g,g)}catch{}})();var cn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;me(this.__pendingValue);){let c=this.__pendingValue;this.__pendingValue=_t,c(this)}if(this.__pendingValue===_t)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=ts(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=_t}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},ts=g=>g&&(Ii?{capture:g.capture,passive:g.passive,once:g.once}:g.capture);function ai(g){let t=be.get(g.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},be.set(g.type,t));let e=t.stringsArray.get(g.strings);if(e!==void 0)return e;let n=g.strings.join(xt);return e=t.keyString.get(n),e===void 0&&(e=new ge(g,g.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(g.strings,e),e}var be=new Map;var ne=new WeakMap,li=(g,t,e)=>{let n=ne.get(t);n===void 0&&(_e(t,t.firstChild),ne.set(t,n=new ye(Object.assign({templateFactory:ai},e))),n.appendInto(t)),n.setValue(g),n.commit()};var Cn=class{handleAttributeExpressions(t,e,n,i){let c=e[0];return c==="."?new ln(t,e.slice(1),n).parts:c==="@"?[new cn(t,e.slice(1),i.eventContext)]:c==="?"?[new an(t,e.slice(1),n)]:new Oe(t,e,n).parts}handleTextExpression(t){return new ye(t)}},ci=new Cn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var N=(g,...t)=>new Gt(g,t,"html",ci);var Mi=(g,t)=>`${g}--${t}`,Mn=!0;typeof window.ShadyCSS>"u"?Mn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Mn=!1);var ns=g=>t=>{let e=Mi(t.type,g),n=be.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},be.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let c=t.strings.join(xt);if(i=n.keyString.get(c),i===void 0){let m=t.getTemplateElement();Mn&&window.ShadyCSS.prepareTemplateDom(m,g),i=new ge(t,m),n.keyString.set(c,i)}return n.stringsArray.set(t.strings,i),i},is=["html","svg"],ss=g=>{is.forEach(t=>{let e=be.get(Mi(t,g));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,c=new Set;Array.from(i.querySelectorAll("style")).forEach(m=>{c.add(m)}),oi(n,c)})})},Ri=new Set,rs=(g,t,e)=>{Ri.add(g);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:c}=i;if(c===0){window.ShadyCSS.prepareTemplateStyles(n,g);return}let m=document.createElement("style");for(let j=0;j<c;j++){let Y=i[j];Y.parentNode.removeChild(Y),m.textContent+=Y.textContent}ss(g);let k=n.content;e?Ti(e,m,k.firstChild):k.insertBefore(m,k.firstChild),window.ShadyCSS.prepareTemplateStyles(n,g);let C=k.querySelector("style");if(window.ShadyCSS.nativeShadow&&C!==null)t.insertBefore(C.cloneNode(!0),t.firstChild);else if(e){k.insertBefore(m,k.firstChild);let j=new Set;j.add(m),oi(e,j)}},Ni=(g,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=ne.has(t),c=Mn&&t.nodeType===11&&!!t.host,m=c&&!Ri.has(n),k=m?document.createDocumentFragment():t;if(li(g,k,Object.assign({templateFactory:ns(n)},e)),m){let C=ne.get(k);ne.delete(k);let j=C.value instanceof ee?C.value.template:void 0;rs(n,k,j),_e(t,t.firstChild),t.appendChild(k),ne.set(t,C)}!i&&c&&window.ShadyCSS.styleElement(t.host)};var $i;window.JSCompiler_renameProperty=(g,t)=>g;var _i={toAttribute(g,t){switch(t){case Boolean:return g?"":null;case Object:case Array:return g==null?g:JSON.stringify(g)}return g},fromAttribute(g,t){switch(t){case Boolean:return g!==null;case Number:return g===null?null:Number(g);case Object:case Array:return JSON.parse(g)}return g}},Oi=(g,t)=>t!==g&&(t===t||g===g),di={attribute:!0,type:String,converter:_i,reflect:!1,hasChanged:Oi},hi=1,ui=4,pi=8,fi=16,gi="finalized",Le=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=di){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let c=this[t];this[e]=i,this.requestUpdateInternal(t,c,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||di}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(gi)||t.finalize(),this[gi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Oi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||_i,c=typeof i=="function"?i:i.fromAttribute;return c?c(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||_i.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=di){let i=this.constructor,c=i._attributeNameForProperty(t,n);if(c!==void 0){let m=i._propertyValueToAttribute(e,n);if(m===void 0)return;this._updateState=this._updateState|pi,m==null?this.removeAttribute(c):this.setAttribute(c,m),this._updateState=this._updateState&~pi}}_attributeToProperty(t,e){if(this._updateState&pi)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let c=n.getPropertyOptions(i);this._updateState=this._updateState|fi,this[i]=n._propertyValueFromAttribute(e,c),this._updateState=this._updateState&~fi}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let c=this.constructor;n=n||c.getPropertyOptions(t),c._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&fi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ui;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ui}get hasUpdated(){return this._updateState&hi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&hi||(this._updateState=this._updateState|hi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ui}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};$i=gi;Le[$i]=!0;var Li=Element.prototype,dr=Li.msMatchesSelector||Li.webkitMatchesSelector;var Rn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,mi=Symbol(),dn=class{constructor(t,e){if(e!==mi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Rn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Di=g=>new dn(String(g),mi),os=g=>{if(g instanceof dn)return g.cssText;if(typeof g=="number")return g;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${g}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Ui=(g,...t)=>{let e=t.reduce((n,i,c)=>n+os(i)+g[c+1],g[0]);return new dn(e,mi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Fi={},ve=class extends Le{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(c,m)=>c.reduceRight((k,C)=>Array.isArray(C)?e(C,k):(k.add(C),k),m),n=e(t,new Set),i=[];n.forEach(c=>i.unshift(c)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Rn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,c)=>i+c.cssText,"");return Di(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Rn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Fi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return Fi}};ve.finalized=!0;ve.render=Ni;ve.shadowRootOptions={mode:"open"};var z=(()=>{function it(s,h){let d=[],o=0;for(;o<s.length;){if(!s[o]){o++;continue}let a=o,u=o+1;for(;u<s.length&&u-a<=h+1;)s[u]&&(a=u),u++;d.push([o,a]),o=a+1}return d}function jn(s,h,d){let o=0;for(let _ of s)_&&o++;if(!(d>0)||o*2<s.length)return null;let a=it(s,3).filter(_=>(_[1]-_[0]+1)*d>=60),u=[];for(let _=0;_+1<a.length;_++){let w=a[_],E=a[_+1],R=h+(w[1]+1)*d,P=h+E[0]*d,M=0;for(let $=w[1]+1;$<E[0];$++)s[$]&&M++;P-R>=150&&P-R<=800&&M*2<E[0]-w[1]-1&&u.push([R,P])}return u}function Ht(s,h,d){let o=new Array(s.length).fill(!1);for(let a=0;a<s.length;a++){if(!d[a])continue;let u=[];for(let _=Math.max(0,a-2);_<=Math.min(s.length-1,a+2);_++)d[_]&&u.push(s[_]);u.sort((_,w)=>_-w),o[a]=u[u.length>>1]<.5*h}return o}function xe(s){let h=new Array(s.length).fill(!1);for(let d of it(s,0))if(d[1]-d[0]+1>=5)for(let o=d[0];o<=d[1];o++)h[o]=!0;return h}function Ue(s,h,d,o,a){let u=xe(s),_=(M,$)=>{if(M<0||$>u.length)return!1;let r=0;for(let l=M;l<$;l++)u[l]||r++;return r>=8},w=M=>{let $=(M[1]+1-M[0])*h;return _(M[0]-15,M[0])&&_(M[1]+1,M[1]+1+15)&&$>=150&&$<=1200},E=it(u,7);if(!d||!o)return E.filter(w);let R=a?E.filter(M=>M[1]-M[0]+1>=10):E,P=[];for(let M of hn(R,d,o,h)){let $=R.filter(r=>r[0]>=M[0]&&r[1]<=M[1]);if(w(M)&&(!a||$.length===1||$.some(w)))P.push(M);else for(let r of $)w(r)&&P.push([r[0],r[1]])}return P}function hn(s,h,d,o){let a=[];for(let u of s){let _=a[a.length-1];_&&(u[1]+1-_[0])*o<=1200&&zn(_[1]+1,u[0],h,d)?_[1]=u[1]:a.push([u[0],u[1]])}return a}function zn(s,h,d,o){let a=0;for(let u=s;u<h;u++)(d[u]||o[u])&&a++;return h-s<=29&&a>=h-s-7&&un(d,s,h)<=10&&un(o,s,h)<=12}function un(s,h,d){let o=0,a=0;for(let u=h;u<d;u++)o=s[u]?o+1:0,a=Math.max(a,o);return a}function pn(s,h,d,o){let a=s,u=o?s.map((P,M)=>!P&&o[M]):null,_=o?s.map((P,M)=>P&&!o[M]):null,w=Ue(a,d,_,u,!0);if(o){a=new Array(s.length).fill(!1);let P=new Array(s.length).fill(!1);for(let M of w)for(let $=M[0];$<=M[1];$++)a[$]=s[$]&&o[$],P[$]=s[$]&&!o[$];w=Ue(a,d,P,u)}let E=xe(a),R=o?Vn(s,o,w,h,d):[];return w.map(P=>{let M=it(E.slice(P[0],P[1]+1),0),$=fn(o?_n(M,P[0],s,o):M);return[h+(P[0]+$[0])*d,h+(P[0]+$[1]+1)*d]}).concat(R)}function fn(s){let h=0,d=s.length-1;for(;d>h&&s[d][1]-s[d][0]+1<10;)d--;for(;h<d&&s[h][1]-s[h][0]+1<10;)h++;return[s[h][0],s[d][1]]}function _n(s,h,d,o){let a=[];for(let u of s){let _=a[a.length-1];_&&!Gn(h+_[1]+1,h+u[0],d,o)?_[1]=u[1]:a.push([u[0],u[1]])}return a}function Gn(s,h,d,o){let a=0;for(let u=s;u<h;u++)if(!d[u]&&!o[u]||(a=o[u]?0:a+1,a>=5))return!0;return!1}function Vn(s,h,d,o,a){let u=xe(s),_=(E,R)=>{if(E<0||R>u.length)return!1;let P=0;for(let M=E;M<R;M++)u[M]||P++;return P>=12},w=[];for(let E of Ue(h,a)){if(d.some(r=>r[0]<=E[1]&&E[0]<=r[1]))continue;let R=0;for(let r=E[0];r<=E[1];r++)s[r]&&R++;if(R<.5*(E[1]-E[0]+1))continue;let P=-1,M=-1;for(let r=E[0];r<=E[1];r++)u[r]&&(P<0&&(P=r),M=r+1);if(P<0||(M-P)*a<150||!_(P-15,P)||!_(M,M+15))continue;let $=fn(_n(it(u.slice(E[0],E[1]+1),0),E[0],s,h));w.push([o+(E[0]+$[0])*a,o+(E[0]+$[1]+1)*a])}return w}function Hn(s,h){if(s===null)return h||[];if(h===null)return s;let d=[];for(let o of s)for(let a of h){let u=Math.max(o[0],a[0]),_=Math.min(o[1],a[1]);_-u<60||d.push([Math.abs(o[0]-a[0])<=90?a[0]:u,Math.abs(o[1]-a[1])<=90?a[1]:_])}return d}function gn(s,h,d){let o=Math.floor(h*.22),a=Math.floor(d*.22),u=o-1,_=a-1,w=u*_,E=[[0,0],[h-o,0],[0,d-a],[h-o,d-a]],R=E.map(()=>new Uint8Array(w>0?s*w:0)),P=new Array(s).fill(!1),M=-1;function $(y,T){if(!(w<=0||y<0||y>=s||T.length<h*d)){for(let A=0;A<E.length;A++){let L=E[A][0],D=E[A][1],I=R[A],O=y*w;for(let U=0;U<_;U++){let G=(D+U)*h+L;for(let F=0;F<u;F++){let B=T[G];I[O++]=Math.min(255,Math.abs(T[G+1]-B)+Math.abs(T[G+h]-B)),G++}}}P[y]=!0}}function r(y,T,A){let L=R[y],D=new Uint8Array(w);for(let G=0;G<w;G++){A.fill(0);for(let V of T)A[L[V*w+G]]++;let F=0,B=0;for(;F+A[B]<=T.length>>1;)F+=A[B++];D[G]=B}let I=Math.max(1,Array.from(D).sort((G,F)=>G-F)[Math.floor(w*.92)]),O=[],U=0;for(let G=0;G<w;G++)D[G]>=I&&(O.push(G),U+=D[G]);return O.length===0?null:{corner:y,median:D,mask:O,strength:U/O.length,whole:U}}function l(y,T,A,L){let D=null;for(let I=y;I<T;I++){let O=r(I,A,L);O!==null&&(D===null||O.strength>D.strength)&&(D=O)}return D}function p(y,T){let A=R[y.corner],L=new Float64Array(s),D=[];for(let I of T){let O=I*w,U=0;for(let G of y.mask)U+=Math.min(A[O+G],y.median[G]);L[I]=U/y.whole,D.push(L[I])}return D.sort((I,O)=>I-O),y.score=L,y.usual=D[D.length>>1],y}function b(){let y=[];for(let U=0;U<s;U++)P[U]&&y.push(U);if(w<=0||y.length<30)return null;let T=new Int32Array(256),A=U=>U!==null&&U.strength>=25?U:null,L=U=>U!==null&&U.strength>=30?U:null,D=l(2,R.length,y,T),I=M<0?A(l(0,2,y,T)):M<2?r(M,y,T):null,O=I!==null?I:M<0?A(D):r(M,y,T);return O===null?null:(M=O.corner,p(O,y),O.lower=I!==null&&L(D)!==null?p(D,y):null,O)}function f(y){let T=E[y.corner][0],A=E[y.corner][1];return{width:h,points:y.mask.map(L=>(A+Math.floor(L/u))*h+T+L%u),pattern:y.mask.map(L=>y.median[L]),whole:y.whole,usual:y.usual,strength:y.strength,lower:y.lower?f(y.lower):null,channel:y.corner<2}}function x(){let y=b();return y===null?null:f(y)}function v(){let y=b();return y===null?null:Ht(y.score,y.usual,P)}function S(){let y=b();if(y===null)return null;let T=Ht(y.score,y.usual,P),A=y.lower,L=f(y);return{channel:L.channel,strong:ni(L),each:P.map((D,I)=>D?[y.score[I]/y.usual,A?A.score[I]/A.usual:null,T[I]]:null)}}return{add:$,logo:x,gone:v,pictures:S,breaks:(y,T)=>{let A=b();if(A===null)return null;let L=A.lower?Ht(A.lower.score,A.lower.usual,P):null;return pn(Ht(A.score,A.usual,P),y,T,L)}}}function mn(s){return s.lower?Object.assign({},s,{lower:null}):s}function qn(s,h,d){let o=0;for(let a of h)yn(s,a)>=.5*s.usual&&o++;return o>=d*h.length}function yn(s,h){let d=0;for(let o=0;o<s.points.length;o++){let a=s.points[o],u=h[a];d+=Math.min(Math.abs(h[a+1]-u)+Math.abs(h[a+s.width]-u),s.pattern[o])}return d/s.whole}function Wn(s){let h=String(s).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of h){let o;try{o=atob(d)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let a=u=>{if(u<0||u>=o.length)throw new RangeError("short");return o.charCodeAt(u)};try{if(a(13)===5&&!(a(18)&128))return(a(19)&128)!==0;for(let u=16;u+4<=o.length;u++){if(o.substr(u,4)!=="CUEI"||a(u-2)!==2)continue;let _=u+8;if(a(_)&128)continue;_++;let w=a(_);_++,w&128||(_+=1+6*a(_)),w&64&&(_+=5),_+=2+a(_+1);let E=a(_);if([34,48,50,52,54].indexOf(E)>=0)return!0;if([35,49,51,53,55].indexOf(E)>=0)return!1}}catch{return null}return null}return null}function Fe(s){let h=[];if(s.some(d=>d.signalled))for(let d of s)for(let o of d.marks){if(!o.opens)continue;let a=null;if(o.duration!==null)a=o.at+o.duration;else{let u=d.marks.filter(_=>_.at>o.at).map(_=>_.at);a=u.length>0?Math.min.apply(null,u):d.end}a!==null&&a>o.at&&h.push([o.at,a])}else{let d=o=>o.end-o.start;for(let o=1;o+1<s.length;o++){let a=s[o-1],u=s[o],_=s[o+1];if(a.end===null||u.end===null||_.end===null)continue;d(u)<10&&d(a)>=60&&d(a)<=420&&d(_)>=60&&d(_)<=420&&h.push([a.start,_.end])}if(h.length>0)for(let o=1;o+1<s.length;o++){let a=s[o-1],u=s[o],_=s[o+1];if(a.end===null||u.end===null)continue;d(u)>=60&&d(u)<=420&&d(a)>420&&(_.end===null||d(_)>420)&&h.push([u.start,u.end])}}return st(h,10)}function st(s,h){let d=[];for(let o of s.slice().sort((a,u)=>a[0]-u[0])){let a=d[d.length-1];a&&o[0]-a[1]<=h?a[1]=Math.max(a[1],o[1]):d.push([o[0],o[1]])}return d}let at={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},q=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},at),Dt=10,qt=20,wt=10,lt=.05,ie=.01,kt=.1,rt=.2,Wt=6,bn=90,Et=60,ct=100,Kt=3,Pt=.25,St=.7,Tt=5,vn=40,Yt=2,Xt=24,Be=3,Ut=2,mt=.4,At=16,je=4,X=15,Se=5,we=3,se=.02,ze=.1,It=32,dt=90,yt=6,bt=4,ke=2,xn=12,Ct=360,Ee=90,Ft=60,Mt=2,re=5,Bt=.5,oe=.09,Ge=.05,ft=1,vt=10,ae=90,Ve=2,Jt=4,le=180,ht=20,jt=24,ce=4,Pe=3,Rt=.5,Te=60,Ae=20,Nt=27,Qt=65536,He=1e4;function Ie(s,h){return String.fromCharCode(s[h+4],s[h+5],s[h+6],s[h+7])}function Ce(s){let h=new DataView(s.buffer,s.byteOffset,s.byteLength),d=0;for(;s.length-d>=8;){let o=h.getUint32(d);if(o<8||d+o>Qt)return null;if(Ie(s,d)==="moof")return d+o;d+=o}return null}function Me(s,h,d,o){let a=[],u=d;for(;o-u>=8;){let _=h.getUint32(u);if(_<8||_>o-u)break;a.push({type:Ie(s,u),from:u+8,to:u+_}),u+=_}return a}function Kn(s){let h=Ce(s);if(h===null||h>s.length)return null;let d=new DataView(s.buffer,s.byteOffset,s.byteLength),o=Me(s,d,0,h).pop();if(!o||o.type!=="moof")return null;let a=Me(s,d,o.from,o.to).filter(w=>w.type==="traf")[0];if(!a)return null;let u=[],_=-1;for(let w of Me(s,d,a.from,a.to)){if(w.type!=="tfhd"&&w.type!=="trun")continue;let E=w.from;if(w.to-E<8)return null;let R=d.getUint32(E)&16777215;if(w.type==="tfhd"){let P=E+8;if(R&1&&(P+=8),R&2&&(P+=4),R&8&&(P+=4),R&16){if(P+4>w.to)return null;_=d.getUint32(P)}}else{let P=d.getUint32(E+4),M=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,$=E+8+(R&1?4:0)+(R&4?4:0);if(P>He-u.length||$+P*M>w.to||!(R&512)&&_<0)return null;for(let r=0;r<P;r++)u.push(R&512?d.getUint32($+(R&256?4:0)):_),$+=M}}return u}function Sn(s,h,d,o){let a=[],u=0,_=0;for(let w=0;w<s.length;w++){let E=s[w];if(E>=0&&E<o.tiny){u++,_+=E;continue}u>=Dt&&u<=qt&&_<=o.mean*u&&E>o.key&&a.push(h+w*d),u=0,_=0}return a}function zt(s,h,d){let o=0,a=0;for(let E=s.length-1;E>=0&&s[E]<d.tiny;E--)o++,a+=s[E];let u=0,_=0;for(let E=1;E<s.length&&s[E]<d.tiny;E++)u++,_+=s[E];let w=s[0]<d.key/wt&&u<Dt&&s[1+u]>d.key;return{tail:o,tailBytes:a,head:w?u:-1,headBytes:_,frame:h}}function de(s,h,d,o){if(s.tail<1||h.head<0)return null;let a=s.tail+1+h.head;return a<Dt||a>qt||s.tailBytes+h.headBytes>o.mean*(a-1)?null:d+(1+h.head)*h.frame}function Re(s,h){let d={time:s.time,end:s.time+s.duration,height:s.height,ends:[],edges:null};if(h===null)return d;let o=s.duration/h.length;return o>=ie&&o<=kt&&(d.ends=Sn(h,s.time,o,at[s.height]),d.edges=zt(h,o,at[s.height])),d}function qe(s,h){let d=[];for(let a of s)d.push(...a.ends);if(!h)return d;let o=s.slice().sort((a,u)=>a.height-u.height||a.time-u.time);for(let a=1;a<o.length;a++){let u=o[a-1],_=o[a];if(u.height!==_.height||Math.abs(_.time-u.end)>lt||u.edges===null||_.edges===null)continue;let w=de(u.edges,_.edges,_.time,at[_.height]);w!==null&&d.push(w)}return d}function Zt(s){let h=[];for(let o of s.slice().sort((a,u)=>a-u)){let a=h[h.length-1];a&&o-a[a.length-1]<=rt||(a&&o-a[a.length-1]<=Et?a.push(o):h.push([o]))}let d=[];for(let o=0;o<h.length;o++){let a=h[o],u=h[o+1],_=d[d.length-1];_&&!(_.length>=Kt&&a[0]-_[_.length-1]<=ct)&&(_=null),_&&a.length>=Kt?_.push(...a):_&&u&&u.length>=Kt&&u[0]-a[a.length-1]<=ct?(_.push(...a,...u),o++):d.push(a)}return d.filter(o=>o.length>=Wt&&o[o.length-1]-o[0]>=bn).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function W(s,h){let d=h.filter(o=>o[0]<s[1]&&o[1]>s[1])[0];return d?[s[0],d[1]]:s}function tt(s,h){let d=h.filter(o=>o.first!==void 0&&o[0]<s[1]&&o[1]>s[0]).map(o=>o.first);return d.length>0?Math.max(s[0],Math.min.apply(null,d)):s[0]}function te(s,h){return h.filter(d=>d[0]<s[1]&&d[1]>s[1]).reduce((d,o)=>Math.max(d,o[1]),s[1])}function We(s,h,d){let o=d>0?h:h-Tt+1;if(o<0||o+Tt>s.length)return null;let a=s.slice(o,o+Tt);if(a.some(_=>_[1]===null))return null;let u=_=>_[2]===null||d>0&&_[2]<.5?_[1]:(_[1]+_[2])/2;return u(s[h])>=.5&&a.map(u).sort((_,w)=>_-w)[Tt>>1]>=St}let $t=s=>s[2]===null?s[1]:Math.max(s[1],s[2]);function he(s,h){let d=h.filter(R=>R[1]!==null&&R[0]>=s[0]&&R[0]<=s[1]),o=d.filter(R=>R[3]).map(R=>R[0]-s[0]).concat([1/0])[0],a=null;for(let R=h.findIndex(P=>P[0]>=s[0])-1;R>=0;R--){let P=We(h,R,-1);if(P===null)break;if(P){a=h[R+1][0];break}}let u=null,_=h.findIndex(R=>R[0]>s[0]),w=h.findIndex(R=>R[0]>s[1]),E=w>0?We(h,w,1):null;for(;E===!1;)E=We(h,++w,1);if(E){let R=$=>$>_&&h[$][1]!==null&&$t(h[$])>=mt,P=1,M=-1;for(;;){if(R(w-1)){w--;continue}let $=0;for(let l=2;l<=Ut+2&&$===0;l++)w-l<=_||h.slice(w-l,w).some(p=>p[1]===null)||($t(h[w-l])>=(l>Ut+1?St:.5)||l<=Ut+1&&R(w-l)&&R(w-l-1)&&h[w][0]-h[w-l-1][0]<=At)&&($=l);if($!==0){w-=$;continue}let r=P-- >0?Yn(h,w,_):w;if(r===w)break;M=w,w=r}M>=0&&h[w-1][1]===null&&(w=M),h[w-1][1]!==null&&(u=h[w-1][0])}return{from:a,to:u,gone:d.filter(R=>R[3]).length/Math.max(1,d.length),seen:d.length,away:o}}function Yn(s,h,d){let o=a=>s[a][1]!==null&&s[a+1][1]!==null&&s[a][3]&&s[a+1][3]&&Math.abs(s[a][1]-s[a+1][1])<=se&&s[a+1][0]-s[a][0]<=Se;for(let a=h-1;a>=Math.max(h-1-we,d+1);a--){if(s[a][1]===null)return h;let u=a;for(;u-1>d&&o(u-1);)u--;let _=a-u+1;if(_>X||u-1===d&&o(d))return h;if(_>=je&&s[u][1]>=ze)return s[u-1][1]!==null?u:h}return h}function Ke(s){let h=[];for(let d of s.slice().sort((o,a)=>o-a))(h.length===0||d-h[h.length-1]>rt)&&h.push(d);return h}function Ne(s){for(let h of[1,2]){let d=s-h*Bt,o=Math.round(d/re),a=d-o*re;if(o>=h&&o*re<=h*It&&a>=-oe&&a<=Ge)return!0}return!1}function Xn(s,h,d,o){let a=s[h][0],u=s[d][0],_=-1;for(;_+1<o.length&&o[_+1]<=a+ft;)_++;let w=o.findIndex(P=>P>u+vt);if(_<0||w<0||!o.some(P=>P>a+vt&&P<u+ft))return!1;for(let P=_+1;P<=w;P++)if(!Ne(o[P]-o[P-1]))return!1;let E=null,R=u;for(let P=d+1;P<s.length&&s[P][1]!==null&&s[P][3];P++)E===null&&(E=s[P][0]),R=s[P][0];return E!==null&&R-u>=Ft&&o.filter(P=>P>E+vt&&P<=R+ft).length>=Mt}function ue(s,h,d,o){let a=s.filter(P=>P[0]>=h&&P[0]<=d),u=Ke(o),_=0,w=null,E=null,R=()=>{w!==null&&a[E][0]-a[w][0]>_&&!Xn(a,w,E,u)&&(_=a[E][0]-a[w][0]),w=null};return a.forEach((P,M)=>{P[1]!==null&&(P[3]?R():(w===null&&(w=M),E=M))}),R(),_}function Jn(s,h,d,o){let a=P=>{let M=d.filter(r=>r[0]>=P&&r[1]!==null),$=0;for(;$<M.length&&$t(M[$])>=mt;)$++;return $>0?M[$-1][0]+o:P};if(h.from===null)return a(s[0]);let u=d.filter(P=>P[0]<=s.first),_=u.some((P,M)=>M>=yt-1&&s.first-P[0]<=dt&&u.slice(M+1-yt,M+1).filter($=>$t($)>=.5).length>=bt),w=d[u.length],E=w!==void 0&&$t(w)>=mt,R=u.length;for(;_&&!E&&R>0&&u[R-1][1]!==null&&$t(u[R-1])<mt;)R--;return R<u.length&&ue(u,h.from,u[R][0],[])<=It?a(Math.max(h.from,u[R][0])):a(Math.max(h.from,Ne(s[0]-s.first)?s.first:s[0]))}function Qn(s,h,d,o,a,u){if(h.from===null)return d;let _=h.from,w=1;for(let E of o.filter(R=>R[0]>=h.from&&R[0]<=s.first))w=$t(E)>=mt?w+1:0,w>=ke&&(E[0]-_<=xn||(w-1)*a>It)&&(_=E[0]+a);return s.first-_>u?d:Math.min(d,_)}function Zn(s,h,d,o,a,u,_){let w=[];for(let E of s){let R=u&&d!==null?he(E,d):null,P=R===null?null:a?Jn(E,R,d,o):E[0],M=R===null?null:tn(R,o,a);if(R!==null&&Ze(R)&&M!==null&&M>P){let $=M-P>1200?Math.min(M,E[1]):M;if($>P&&ue(d,P,M,[])<=It){let r=Qn(E,R,P,d,o,_?Ct:Ee),l=s.some(p=>p[1]>=r-Et&&p[1]<=P)||h.some(p=>p[1]>=r&&p[1]<=P)||ue(d.map(p=>[p[0],p[1],p[2],$t(p)<St]),r,P,[])>It;w.push(Object.assign([E[0],E[1]],{first:E.first,from:P,to:$,offered:l?P:r}))}}else{if(R!==null&&Ze(R)&&M!==null)continue;h.some($=>$[0]<=E[0]&&E[1]<=$[1])&&w.push(E)}}return w}function Ye(s,h,d,o,a=[]){if(!o)return s;let u=he(s,h),_=tn(u,d,!1);if(_===null)return s;let w=()=>_>s[0]&&ue(h,s[0],_,a)<=It,E=Object.assign([s[0],_],{first:s.first,placed:!0});return Ze(u)?w()?E:null:ti(s,u,h,_,a)&&w()?E:s}function ti(s,h,d,o,a){if(h.gone<Pt)return!1;let u=d.filter(P=>P[0]>=s[0]&&P[0]<=o),_=u.findIndex(P=>P[1]!==null&&P[3]);if(_<1)return!1;let w=Ke(a),E=w.findIndex(P=>Math.abs(P-s.first)<=rt),R=w.findIndex(P=>P>u[_-1][0]+vt);if(E<0||R-E<Be)return!1;for(let P=E+1;P<=R;P++)if(!Ne(w[P]-w[P-1]))return!1;return!0}function wn(s,h,d,o){let a=[],u=null,_=0,w=!1;for(let M=0;M<h.length;M++){let $=h[M];$[1]!==null&&$[3]?(u===null?(u=[$[0],$[0]],w=M>0&&h[M-1][1]!==null&&!h[M-1][3]):u[1]=$[0],_=0):u!==null&&++_>Ve&&(w&&a.push(u),u=null,_=0)}u!==null&&w&&a.push(u);let E=s.slice().sort((M,$)=>M-$),R=(M,$)=>$.some(r=>M.first<r[1]&&M[1]>r.first),P=[];for(let M of a){if(M[1]-M[0]<ae||M[1]-M[0]>1200)continue;let $=[];for(let l of E)l<=M[0]-d||l>M[1]+ht||($.length===0||l-$[$.length-1]>rt)&&$.push(l);if($.length<Jt||$.some((l,p)=>p>0&&l-$[p-1]>le))continue;let r=Object.assign([$[1],$[$.length-2]],{first:$[0]});!R(r,o)&&!R(r,P)&&P.push(r)}return P}function Xe(s,h,d,o,a){let u=a?wn(h,d,o,s).map(_=>Ye(_,d,o,!0,h)).filter(_=>_!==null&&_.placed):[];return s.map(_=>Ye(_,d,o,a,h)).filter(_=>_!==null).concat(u)}function Je(s,h){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(s)||s.indexOf("<![CDATA[")!==-1)return null;let d=[],o=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,a=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=o.exec(s))!==null;){if(u[1].slice(-1)==="/")continue;a.lastIndex=o.lastIndex;let _=a.exec(s);if(_===null)return null;let w=s.slice(o.lastIndex,_.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(w!==""){let E=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(E===null)return null;d.push([h+Number(E[1])*3600+Number(E[2])*60+Number(E[3]),w])}o.lastIndex=a.lastIndex}return d}function pe(s,h){let d=h,o=[];for(let a of s)if(!(a.time+a.duration<=d)){if(!Array.isArray(a.cues)||!(a.duration>0)||!(a.time<=d+Rt)||a.cues.some(u=>!(u[0]>=a.time-Rt&&u[0]<=a.time+a.duration+Rt)))break;for(let u of a.cues)o.push(u);d=a.time+a.duration}return o.sort((a,u)=>a[0]-u[0]||a[1].length-u[1].length),{until:d,each:o}}function Qe(s){for(let h=1;h<s.length;h++){let d=s[h-1],o=s[h];if(d[1].length>=ce&&o[1].length>d[1].length&&o[1].indexOf(d[1])===0&&o[0]-d[0]<=Pe)return d[0]}return null}function kn(s,h,d,o){if(!d)return null;let a=he(Object.assign([s,s],{first:s}),h).to;if(a===null)return null;let u=a;if(o!==null){let _=pe(o===void 0?[]:o,s);if(!(_.until>=a+Pe))return null;let w=Qe(_.each.filter(E=>E[0]>=s));if(w!==null&&w<a&&(u=w),ei(s,u-jt,h,_.each))return null}return u-jt>s?u-jt:null}function ei(s,h,d,o){let a=Math.min(h,s+Te);if(a-s<Ae)return!1;let u=new Set(o.filter(E=>E[0]>=s&&E[0]<a).map(E=>E[0]+" "+E[1])).size,_=d.filter(E=>E[1]!==null&&E[0]>s&&E[0]<=a),w=_.filter(E=>E[1]>=mt).length;return u*60>=Nt*(a-s)&&_.length>0&&w*5>=_.length*2}function Ze(s){return s.seen>0&&s.gone>=Pt&&s.away<=Xt}function tn(s,h,d){return s.to===null?null:s.to-(d?0:Yt*h)}function ni(s){return s.channel&&s.strength>=vn}function en(s,h){let d=[],o=[];for(let a of s.concat([[1/0,null,null,!1]])){if(a[1]!==null&&a[3]){o.push(a[0]);continue}o.length>=h&&d.push([o[0],o[o.length-1]]),o=[]}return d}return{runs:it,captionBreaks:jn,gone:Ht,solid:xe,logoBreaks:pn,combine:Hn,track:gn,score:yn,alone:mn,seenIn:qn,opens:Wn,markedBreaks:Fe,merge:st,moofEnd:Ce,frameSizes:Kn,separatorEnds:Sn,segmentBlacks:Re,blackEnds:qe,separatedBreaks:Zt,reachSeparated:W,offeredFrom:tt,askedEnd:te,placed:he,recordingSeparated:Zn,livePlaced:Ye,awaySeparated:wn,liveSeparated:Xe,tail:kn,cues:Je,captions:pe,typed:Qe,away:en,BLACKS:at,PLAYED:q,SEP_WIDE_GAP_S:ct,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Bi(g){let gt=z.LOGO_MAX_S+160,pt=gt+120,nt=3,wi=2e4,Dn=1e6,ki=400,Un=4096,Lt=Math.min.apply(null,Object.keys(z.BLACKS).map(Number)),Fn=6,Bn=2,it=480,jn=20,Ht=8,xe=20,Ue=64,hn=5,zn=1,un=8,pn=60,fn=4,_n=3e4,Gn=4e3,Vn=60,Hn=z.LOGO_MAX_S,gn=150,mn=1e4,qn=5*60*1e3,yn=10,Wn=2,Fe=2e4,st=240,at=135,q=0,Dt=null,qt=!1,wt=null,lt=null,ie=[],kt=[],rt="none",Wt=null,bn=null,Et=!1,ct=!1,Kt=[],Pt=new Map,St=new Map,Tt=[],vn=0,Yt=new Map,Xt=[],Be=0,Ut="none",mt=[],At=null,je=[],X=null,Se="none",we=-1/0,se=0,ze=new Map,It=null,dt=new Map,yt=new Map,bt=new Map,ke=0,xn=0,Ct=null,Ee=!1,Ft=null,Mt=!1,re=!1,Bt="none",oe=[],Ge=0,ft=new Map,vt=new Map,ae=[],Ve=[],Jt=0,le="",ht=!1,jt=[],ce=[],Pe=-1/0,Rt=[],Te=0,Ae=new Map,Nt=[],Qt=null,He=0,Ie=[],Ce=0;function Me(r){let l=String(r).indexOf("?");return l<0?String(r):String(r).slice(0,l)}function Kn(r,l){try{let p=r&&r.contentId,b=!!g.isLive(),f=p?Me(p):null;wt=p||null;let x=l&&l.live_thumbnails_url;lt=b&&typeof x=="string"&&x.indexOf("https://")===0?x.replace(/\/+$/,""):null;let v=l&&l.tail_thumbnails_url;ct=lt===null&&b&&typeof v=="string"&&v.indexOf("https://")===0,ct&&(lt=v.replace(/\/+$/,"")),Mt=b&&!!(l&&l.separated_breaks===!0),re=!!(l&&l.edge_joined===!0);let S=!b&&!!(l&&l.recording)&&f!==null;if(bn=S?Sn(l.sheets):null,Et=(S||Mt)&&l.placed_breaks===!0,f!==null&&f===Dt&&b===qt){S&&/^error/.test(rt)&&(Wt={url:wt,name:Dt,mine:q});return}q++,Dt=f,qt=b,Ct=null,Ee=g.show(!1),ie=[],kt=[],rt=S?"waiting":"none",Xt=[],Be=0,Ut="none",mt=[],At=null,je=[],Kt=[],Pt=new Map,St=new Map,Tt=[],X=null,Se="none",we=-1/0,se=0,It=null,dt=new Map,yt=new Map,bt=new Map,Bt=Mt?"waiting":"none",oe=[],Ge=0,ft=new Map,vt=new Map,ae=[],Ve=[],Jt=0,le="",ht=!1,jt=[],ce=[],Pe=-1/0,Rt=[],Te=0,Ae=new Map,Nt=[],Qt=null,He=0,Ie=[],Ce=0,Wt=S?{url:wt,name:Dt,mine:q}:null,vn=0}catch{rt="error"}}function Sn(r){if(!r||typeof r!="object")return null;let{interval:l,first:p,last:b,across:f,urls:x}=r,v=S=>Number.isInteger(S)&&S>=0;return!(typeof l=="number"&&l>0&&l<=600)||!v(p)||!v(b)||p>b||!Number.isInteger(f)||f<1||f>100||!Array.isArray(x)||x.length===0||x.length>gn||!x.every(S=>typeof S=="string"&&S.indexOf("https://")===0)?null:{interval:l,first:p,last:b,across:f,urls:x.slice()}}function zt(r,l,p){let b=new Array(r.length),f=0,x=async()=>{for(;f<r.length;){let S=f++;b[S]=await p(r[S],S)}},v=[];for(let S=0;S<Math.min(l,r.length);S++)v.push(x());return Promise.all(v).then(()=>b)}async function de(r,l){let p=new AbortController,b=setTimeout(()=>p.abort(),Fe);try{let f=await fetch(r,{credentials:"omit",signal:p.signal});if(!f.ok)throw new Error("http "+f.status);if(l===void 0)return await f.text();let x=f.body.getReader(),v=new TextDecoder,S="",y=0;for(;;){let{done:T,value:A}=await x.read();if(T)return S+v.decode();if(y+=A.length,y>l)return p.abort(),null;S+=v.decode(A,{stream:!0})}}finally{clearTimeout(b)}}function Re(r,l,p){return new Promise(b=>{let f=new Image,x=setTimeout(()=>{f.onload=null,f.onerror=null,b(null)},Fe);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(x);try{Ft===null&&(Ft=document.createElement("canvas")),(Ft.width!==l||Ft.height!==p)&&(Ft.width=l,Ft.height=p);let v=Ft.getContext("2d",{willReadFrequently:!0});v.drawImage(f,0,0,l,p),b(v.getImageData(0,0,l,p).data)}catch{b(null)}},f.onerror=()=>{clearTimeout(x),b(null)},f.src=r})}function qe(r,l,p){let b=new Uint8Array(st*at),f=0;for(let x=0;x<at;x++){let v=(x*l+p)*4;for(let S=0;S<st;S++)b[f++]=r[v]*77+r[v+1]*150+r[v+2]*29>>8,v+=4}return b}function Zt(r){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function W(r,l){let p=[];for(let b=r.firstElementChild;b;b=b.nextElementSibling)b.localName===l&&p.push(b);return p}function tt(r,l){let p=W(r,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),l).href:l}function te(r,l,p,b){let f=b||W(r,"Representation")[0];if(!f)return[];let x=W(r,"SegmentTemplate")[0]||W(f,"SegmentTemplate")[0],v=x&&x.getAttribute("media");if(!v)return[];let S=Number(x.getAttribute("timescale")||1),y=Number(x.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(v))return[];let T=(F,B,V)=>F.replace(new RegExp("\\$"+B+"(?:%0(\\d{1,2})d)?\\$","g"),(K,Z)=>Z?String(V).padStart(Number(Z),"0"):String(V)),A=(F,B)=>new URL(T(T(v.split("$RepresentationID$").join(f.getAttribute("id")),"Time",F),"Number",B),l).href,L=[],D=W(x,"SegmentTimeline")[0];if(D){let F=0,B=Number(x.getAttribute("startNumber")||1),V=W(D,"S");for(let K=0;K<V.length;K++){let Z=V[K];Z.getAttribute("t")!==null&&(F=Number(Z.getAttribute("t")));let ut=Number(Z.getAttribute("d")),fe=Number(Z.getAttribute("r")||0);if(!(ut>0))return[];if(fe<0){let nn=K+1<V.length?V[K+1].getAttribute("t"):null,Yi=nn!==null?Number(nn):p*S+y;fe=Math.ceil((Yi-F)/ut)-1}if(!(fe>=0))return[];for(let nn=0;nn<=fe;nn++)if(L.push({time:(F-y)/S,duration:ut/S,url:A(F,B)}),F+=ut,B++,L.length>mn)return[]}return L}let I=Number(x.getAttribute("duration"))/S,O=Number(x.getAttribute("startNumber")||1);if(!(I>0))return[];let U=0;x.getAttribute("eptDelta")!==null?U=Number(x.getAttribute("eptDelta"))/S:U=(O-1)*I-y/S,U<0&&-U<I||(U=0);let G=x.getAttribute("endNumber")!==null?Number(x.getAttribute("endNumber")):O+Math.ceil((p-U)/I)-1;if(!(G>=O)||G-O+1>mn)return[];for(let F=O;F<=G;F++)L.push({time:(F-O)*I+U,duration:I,url:A("",F)});return L}function We(r){for(let l of W(r,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let p=W(l,"Representation")[0],b=W(l,"SegmentTemplate")[0]||p&&W(p,"SegmentTemplate")[0];if(!b)continue;let f=Number(b.getAttribute("presentationTimeOffset")||0)/Number(b.getAttribute("timescale")||1);return f>0&&isFinite(f)?f:0}return 0}async function $t(r,l){if(r.length===0)return null;let p=/<p\b[^<>]*>/g,b=0,f=await zt(r,4,async x=>{if(l!==q||b*20>r.length)return!0;try{let v=await de(x.url,Dn).catch(()=>de(x.url,Dn));if(v===null)throw new Error("too long");for(p.lastIndex=0;p.exec(v)!==null;){let S=v.indexOf("</p>",p.lastIndex);if(S<0)break;if(v.slice(p.lastIndex,S).replace(/<[^<>]*>/g,"").trim()!=="")return!0;p.lastIndex=S+4}return!1}catch{return b++,!0}});if(l!==q)throw new Error("superseded");if(b*20>f.length)throw new Error("captions unread");return z.captionBreaks(f,r[0].time,r[0].duration)}async function he(r,l,p,b,f,x,v){if(r.length===0||r.length>gn||p!==1||!(l>0))return null;let S=l,y=r[0].duration/S,T=z.track(r.length*S,st,at),A=async B=>(await zt(B,1,async K=>{if(f!==q)return!1;let Z=await Re(r[K].url,l*st,at);if(Z===null&&f===q&&(Z=await Re(r[K].url,l*st,at)),Z===null)return!1;for(let ut=0;ut<S;ut++)x(K*S+ut)&&T.add(K*S+ut,qe(Z,l*st,ut*st));return!0})).every(K=>K),L=r.map((B,V)=>V).filter(B=>Array.from({length:S},(V,K)=>B*S+K).some(x));if(!await A(v?L:L.filter(B=>B%2===0)))throw new Error("thumbnails unread");let D=T.gone();if(D===null)return null;let I=B=>{if(B<0||B>=r.length)return!1;for(let V=B*S;V<(B+1)*S;V++)if(D[V])return!0;return!1};if(!v&&!await A(L.filter(B=>B%2===1&&(I(B-1)||I(B+1)))))throw new Error("thumbnails unread");let O=T.pictures();if(O===null)return null;let U=[];O.each.forEach((B,V)=>{let K=r[0].time+V*y;K>=0&&K<=b&&U.push(B===null?[K,null,null,!1]:[K,B[0],B[1],B[2]])});let G=Math.max(0,y-4);return{breaks:(T.breaks(r[0].time,y)||[]).map(B=>[B[0],B[1]-G]).filter(B=>B[1]>B[0]),pictures:U,step:y,strong:O.strong,channel:O.channel}}async function Yn(r,l,p){if(Yt.has(l)){let b=Yt.get(l);ie=b.breaks,kt=b.blacks===null?[]:Ne(b),rt="known",b.blacks===null&&await Ke(b,p);return}rt="searching";try{let b=new DOMParser().parseFromString(await de(r),"application/xml").documentElement,f=b?W(b,"Period"):[],x=b?Zt(b.getAttribute("mediaPresentationDuration")):NaN;if(b&&(b.getAttribute("type")==="dynamic"||!(x>0)))throw new Error("not whole yet");if(!b||f.length!==1){p===q&&(rt="not a recording");return}let v=tt(f[0],tt(b,r)),S=null,y=null,T=!1;for(let O of W(f[0],"AdaptationSet")){let U=W(O,"Representation")[0],G=O.getAttribute("mimeType")||U&&U.getAttribute("mimeType")||"",F=O.getAttribute("contentType")||G.split("/")[0];if(F==="text"&&S===null)S=await $t(te(O,v,x),p);else if(F==="image"&&!T){T=!0;let B=W(O,"EssentialProperty").concat(U?W(U,"EssentialProperty"):[]).filter(K=>/thumbnail_tile$/.test(K.getAttribute("schemeIdUri")||""))[0],V=/^(\d+)x(\d+)$/.exec(B&&B.getAttribute("value")||"");V&&(y=await he(te(O,v,x),Number(V[1]),Number(V[2]),x,p,()=>!0,Et))}if(p!==q)return}let A=T?null:bn;if(A!==null){let O=We(f[0]),U=A.urls.map((G,F)=>({time:F*A.across*A.interval-O,duration:A.across*A.interval,url:G}));if(y=await he(U,A.across,1,x,p,G=>G>=A.first&&G<=A.last,!0),p!==q)return}let L=y===null?null:y.breaks,D=z.combine(S,L).filter(O=>O[0]>0&&O[1]<x),I={breaks:D,blacks:null,pictures:y&&y.pictures,step:y&&y.step,strong:!!y&&y.strong,channel:!!y&&y.channel,period:f[0],base:v,total:x};if(Yt.set(l,I),Yt.size>20&&Yt.delete(Yt.keys().next().value),p!==q)return;ie=D,rt="found "+D.length+" (captions "+(S===null?"none":S.length)+", logo "+(L===null?"none":L.length)+(A!==null?" from sheets":"")+")",await Ke(I,p)}catch(b){p===q&&(rt="error: "+String(b&&b.message).slice(0,40),setTimeout(()=>{p===q&&/^error/.test(rt)&&(Wt={url:r,name:l,mine:p})},qn*2**Math.min(vn++,12)))}}async function Ke(r,l){let p=r.breaks.concat(Et&&r.pictures!==null?z.away(r.pictures,Wn):[]);if(p.length===0){r.blacks=[];return}let b=await Xn(r.period,r.base,r.total,p,l);b!==null&&(r.blacks=b,l===q&&(kt=Ne(r),Bt+=", breaks "+kt.length+" (placed "+kt.filter(f=>f.to!==void 0).length+")"))}function Ne(r){return z.recordingSeparated(r.blacks,r.breaks,r.pictures,r.step,r.strong,Et,r.channel)}async function Xn(r,l,p,b,f){let x=[];Je(r).forEach((I,O)=>{for(let U of te(I.set,tt(I.rep,tt(I.set,l)),p,I.rep))x.push({time:U.time,duration:U.duration,url:U.url,height:O})});let v=new Map,S=z.SEP_WIDE_GAP_S,y=b.map(I=>[Math.max(0,I[0]-S),Math.min(p,I[1]+S)]),T=()=>z.blackEnds(Array.from(v.values()).filter(I=>typeof I!="string"),re);for(;;){let I=[];x.forEach((U,G)=>{!v.has(G)&&(!ht||U.height===Lt)&&y.some(F=>U.time+U.duration>F[0]&&U.time<F[1])&&I.push(G)});for(let U=0;U<nt&&I.length>0;U++){let G=await zt(I,ht?Bn:Fn,B=>f===q?Qe(x[B]):"stopped");if(f!==q)return null;let F=await kn(I.map(B=>x[B]),G);if(f!==q)return null;if(F){ht=!0,I=I.filter(B=>x[B].height===Lt),U=-1;continue}I.forEach((B,V)=>v.set(B,G[V])),I=I.filter((B,V)=>typeof G[V]=="string")}let O=ue(y,T(),0,p);if(O.every((U,G)=>U[0]===y[G][0]&&U[1]===y[G][1]))break;y=O}let A=Array.from(v.entries()).filter(([I])=>!ht||x[I].height===Lt);if(A.length===0)return null;let L=A.filter(([,I])=>typeof I=="string").length,D=T();return Bt="segments "+A.length+(ht?" whole "+Lt+"p":"")+", blacks "+D.length+(L>0?", failed "+L:""),L*yn>A.length?null:z.separatedBreaks(D)}function ue(r,l,p,b){let f=z.SEP_WIDE_GAP_S,x=v=>l.some(S=>S>v-f&&S<v+f);return r.map(v=>[v[0]>p&&x(v[0])?Math.max(p,v[0]-f):v[0],v[1]<b&&x(v[1])?Math.min(b,v[1]+f):v[1]])}function Jn(r,l,p,b,f){let x=z.SEP_WIDE_GAP_S,v=r.slice();b?v.push([p-it,p+x]):l===null&&!f&&v.push([p-it,p+it]);for(let y of l||[])v.some(T=>y>=T[0]&&y<=T[1])||v.push([y-x,y+x]);v.sort((y,T)=>y[0]-T[0]);let S=[];for(let y of v){let T=S[S.length-1];T&&y[0]<=T[1]?T[1]=Math.max(T[1],y[1]):S.push([y[0],y[1]])}return S.filter(y=>y[1]>=p-2*it)}async function Qn(r){try{let l=new DOMParser().parseFromString(await de(wt),"application/xml").documentElement;if(!l||r!==q)return;let p=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){Ut="no start time";return}let b=W(l,"Period"),f=b.map(S=>Zt(S.getAttribute("start"))),x=null,v=b.map((S,y)=>{let T=isFinite(f[y])?p+f[y]:x!==null?x:p,A=Zt(S.getAttribute("duration")),L=isFinite(A)?T+A:y+1<f.length&&isFinite(f[y+1])?p+f[y+1]:null,D=W(S,"EventStream").filter(O=>(O.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),I=[];for(let O of D){let U=Number(O.getAttribute("timescale")||1),G=Number(O.getAttribute("presentationTimeOffset")||0);for(let F of W(O,"Event")){let B=z.opens(new XMLSerializer().serializeToString(F));if(B===null)continue;let V=Number(F.getAttribute("duration")||0)/U;I.push({at:T+(Number(F.getAttribute("presentationTime")||0)-G)/U,duration:V>0?V:null,opens:B})}}return x=L,{start:T,end:L,marks:I,signalled:D.length>0}});Xt=z.markedBreaks(v),Ut="periods "+b.length+", breaks "+Xt.length,ct&&(Kt=Zn(l,p)),Mt&&(oe=ti(l,p),Ae=wn(l,p,oe),Ge=Date.now()/1e3,Rt=Rt.filter(S=>{let y=Ae.get(S.name);return y&&tn(y,S.sizes),!y}))}catch(l){r===q&&(Ut="error: "+String(l&&l.message).slice(0,40))}}function Zn(r,l){let p=[],b=Date.now()/1e3,f=tt(r,wt);for(let x of W(r,"Period")){let v=l+(Zt(x.getAttribute("start"))||0),S=W(x,"AdaptationSet").filter(I=>I.getAttribute("contentType")==="text"),y=S.filter(I=>W(I,"Role").some(O=>O.getAttribute("value")==="caption"))[0]||S[S.length-1],T=y&&W(y,"Representation")[0],A=T&&(W(y,"SegmentTemplate")[0]||W(T,"SegmentTemplate")[0]);if(!A||!W(A,"SegmentTimeline")[0])continue;let L=v-Number(A.getAttribute("presentationTimeOffset")||0)/Number(A.getAttribute("timescale")||1),D=tt(T,tt(y,tt(x,f)));for(let I of te(y,D,b-v,T)){let O=v+I.time;p.push({time:O,duration:I.duration,url:I.url,origin:L,key:Math.round(O*100)})}}return p}async function Ye(r,l,p){let b=Kt.filter(v=>v.time<l&&v.time+v.duration>r).slice(0,ki),f=b.filter(v=>!Pt.has(v.key)&&(St.get(v.key)||0)<nt);if(await zt(f,4,async v=>{if(p===q)try{let S=await de(v.url,wi);if(p!==q)return;let y=S===null?null:z.cues(S,v.origin);if(y===null)throw new Error("not a caption segment");Pt.set(v.key,y),St.delete(v.key)}catch{p===q&&St.set(v.key,(St.get(v.key)||0)+1)}}),p!==q)return[];let x=(r-pt)*100;for(let v of Array.from(Pt.keys()))v<x&&Pt.delete(v);for(let v of Array.from(St.keys()))v<x&&St.delete(v);return b.map(v=>({time:v.time,duration:v.duration,cues:Pt.has(v.key)?Pt.get(v.key):null}))}function ti(r,l){let p=[],b=Date.now()/1e3,f=tt(r,wt);for(let x of W(r,"Period")){let v=l+(Zt(x.getAttribute("start"))||0);Je(x).forEach((S,y)=>{let T=W(S.set,"SegmentTemplate")[0]||W(S.rep,"SegmentTemplate")[0];if(!T||!W(T,"SegmentTimeline")[0])return;let A=tt(S.rep,tt(S.set,tt(x,f)));for(let L of te(S.set,A,b-v,S.rep)){let D=v+L.time;p.push({time:D,duration:L.duration,url:L.url,height:y,key:y+" "+D})}})}return p}function wn(r,l,p){let b=new Map(p.map(v=>[Xe(v.url),v])),f=Date.now()/1e3,x=tt(r,wt);for(let v of W(r,"Period")){let S=l+(Zt(v.getAttribute("start"))||0),y=new Set(Array.from(Je(v).values()).map(T=>T.rep));for(let T of W(v,"AdaptationSet"))if(!(T.getAttribute("contentType")!=="video"&&!/^video\//.test(T.getAttribute("mimeType")||"")))for(let A of W(T,"Representation")){let L=Number(A.getAttribute("height")||T.getAttribute("height"));if(!z.PLAYED[L]||y.has(A))continue;let D=W(T,"SegmentTemplate")[0]||W(A,"SegmentTemplate")[0];if(!D||!W(D,"SegmentTimeline")[0])continue;let I=tt(A,tt(T,tt(v,x)));for(let O of te(T,I,f-S,A))b.set(Xe(O.url),{time:S+O.time,duration:O.duration,height:L})}}return b}function Xe(r){let l=Me(r);return l.slice(l.lastIndexOf("/")+1)}function Je(r){let l=new Map;for(let p of W(r,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let b of W(p,"Representation")){let f=Number(b.getAttribute("bandwidth")),x=Number(b.getAttribute("height")||p.getAttribute("height"));if(!(f>0)||!z.BLACKS[x])continue;let v=l.get(x);(!v||f<Number(v.rep.getAttribute("bandwidth")))&&l.set(x,{set:p,rep:b})}return l}async function pe(r,l){let p=new AbortController,b=setTimeout(()=>p.abort(),Fe);try{let f={credentials:"omit",signal:p.signal};l!==null&&(f.headers={Range:"bytes=0-"+(l-1)});let x=await fetch(r,f);if(!x.ok)return"http "+x.status;let v=new Uint8Array(await x.arrayBuffer());return l!==null&&v.length>l?v.subarray(0,l):v}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(b)}}async function Qe(r){let l=await pe(r.url,ht?null:Un);if(typeof l=="string")return l;let p=z.moofEnd(l);if(p===null)return"no header";if(p>l.length&&(l=await pe(r.url,p)),typeof l=="string")return l;let b=z.frameSizes(l);return b===null||b.length===0?"no frames":z.segmentBlacks(r,b)}async function kn(r,l){if(ht||r.length===0||!l.every(x=>x==="TypeError"))return!1;let p=r.filter(x=>x.height===Lt).pop(),b=p?await pe(p.url,null):"none",f=typeof b=="string"?b:await pe(p.url,Un);return typeof b!="string"&&f==="TypeError"}function ei(r){if(r===void 0)return!1;let l=r.times-nt;return l<0||l<fn&&Date.now()/1e3-r.at>=pn*2**l}function Ze(r,l){try{if(!Mt||!l)return;let p=z.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(p===null||p.length===0)return;let b=Xe(r),f=Ae.get(b);f?tn(f,p):(Rt.push({name:b,sizes:p}),Rt.length>Ue&&Rt.shift())}catch{}}function tn(r,l){for(let f of z.separatorEnds(l,r.time,r.duration/l.length,z.PLAYED[r.height]))jt.push(f);let p=[];for(let f of ce.concat([[r.time,r.time+r.duration]]).sort((x,v)=>x[0]-v[0])){let x=p[p.length-1];x&&f[0]<=x[1]+.1?x[1]=Math.max(x[1],f[1]):p.push([f[0],f[1]])}Pe=r.time,Te++;let b=Pe-2*it;jt=jt.filter(f=>f>=b),ce=p.filter(f=>f[1]>=b).map(f=>[Math.max(f[0],b),f[1]])}async function ni(r,l,p,b,f){let x=r-it,S=oe.reduce((F,B)=>Math.max(F,B.time+B.duration),-1/0)+(Date.now()/1e3-Ge)-un,y=Math.min(l-zn,S,r+it),T=p,A=Qt===null||r<Qt-hn||r>Qt+(T-He)+hn,L=ce.some(F=>F[0]<=r&&F[1]>=r+jn),D=b.some(F=>F[0]<=r-Ht&&F[1]>=r-Ht),I=A&&(Qt===null||!(L&&D));Qt=r,He=T,I&&(Ce=T),Nt=Jn(Nt,L?jt:null,r,I,T-Ce<xe);let O=()=>z.blackEnds(Array.from(ft.values()),re),U=new Set;for(;;){let F=oe.filter(V=>(!ht||V.height===Lt)&&V.time+V.duration>x&&V.time<y&&!U.has(V.key)&&Nt.some(K=>V.time+V.duration>K[0]&&V.time<K[1])&&(!ft.has(V.key)||ei(vt.get(V.key))));if(F.forEach(V=>U.add(V.key)),F.length>0){let V=await zt(F,ht?Bn:Fn,Qe);if(f!==q)return;let K=await kn(F,V);if(f!==q)return;if(K){ht=!0,Jt+=F.length,le="TypeError",Bt="segments "+ft.size+", whole "+Lt+"p next, failed "+Jt+" ("+le+")";return}F.forEach((Z,ut)=>{let fe=typeof V[ut]=="string";fe?(vt.set(Z.key,{times:(vt.has(Z.key)?vt.get(Z.key).times:0)+1,at:Date.now()/1e3}),Jt++,le=V[ut]):vt.delete(Z.key),ft.set(Z.key,fe?z.segmentBlacks(Z,null):V[ut])})}let B=ue(Nt,O(),x,y);if(B.every((V,K)=>V[0]===Nt[K][0]&&V[1]===Nt[K][1]))break;Nt=B}for(let F of Array.from(ft.keys()))ft.get(F).time>=r-2*it||(ft.delete(F),vt.delete(F));let G=O();ae=z.separatedBreaks(G),Ve=G,Bt="segments "+ft.size+(ht?" whole "+Lt+"p":"")+", blacks "+G.length+", breaks "+ae.length+(Jt>0?", failed "+Jt+" ("+le+")":"")+(Te>0?", played "+Te:"")}async function en(r,l,p){let b=[];for(let S=r;S<=l;S+=4)(!dt.has(S)||bt.has(S)&&bt.get(S)<nt)&&b.push(S);if(b.length===0)return;let f=X,x=lt,v=await zt(b,4,async S=>{if(p!==q)return null;let y=await Re(x+"/"+S,st,at);if(y===null)return null;let T=qe(y,st,0);return[z.score(f,T),f.lower?z.score(f.lower,T):null]});p!==q||f!==X||b.forEach((S,y)=>{v[y]===null?bt.set(S,(bt.get(S)||0)+1):bt.delete(S),dt.set(S,v[y]===null?f.usual:v[y][0]),f.lower&&yt.set(S,v[y]===null?f.lower.usual:v[y][1])})}async function s(r,l){let p=lt;return(await zt(r,4,async b=>{if(l!==q)return null;let f=await Re(p+"/"+b,st,at);return f===null?null:qe(f,st,0)})).filter(b=>b!==null)}function h(r){if(r.length===0)return null;let l=z.track(r.length,st,at);return r.forEach((p,b)=>l.add(b,p)),l.logo()}async function d(r,l,p){let b=[];for(let S=r-1200;S<=Math.min(l,r+1200);S+=28)b.push(S);let f=await s(b,p);if(p!==q)return;if(f.length===0){o(r);return}let x=h(f);x!==null&&x.channel&&ze.set(lt,z.alone(x));let v=null;if(x===null){let S=ze.get(lt);if(S&&z.seenIn(S,f,.4))v=S;else if(It!==lt){let y=await a(r,p);if(p!==q)return;y!==null&&(ze.set(lt,y),z.seenIn(y,f,.4)&&(v=y))}}we=r,X=v||x,dt=new Map,yt=new Map,bt=new Map,Se=X===null?"none in "+f.length+" pictures":"strength "+Math.round(X.strength)+(X.lower?", lower one "+Math.round(X.lower.strength):"")+(v!==null?", kept":""),X===null?o(r):se=0}function o(r){we=r-900+Math.min(900,120*2**se),120*2**se<900&&se++}async function a(r,l){let p=null;for(let b=0;b<3;b++){let f=r-1200-b*2*1200,x=[];for(let y=f-2*1200;y<f;y+=28)x.push(y);let v=await s(x,l);if(l!==q)return null;if(v.length===0){if(b===0)return null;break}let S=h(v);if(S!==null&&S.channel){p=z.alone(S);break}}return It=lt,p}function u(r){let l=r;for(;dt.has(l-4);)l-=4;let p=[],b=[];for(let x=l;dt.has(x);x+=4)p.push(dt.get(x)),X.lower&&b.push(yt.has(x)?yt.get(x):X.lower.usual);let f=p.map(()=>!0);return{first:l,gone:z.gone(p,X.usual,f),lowerGone:X.lower?z.gone(b,X.lower.usual,f):null}}async function _(r,l,p,b=!0){let f=Math.floor(r/4)*4,x=Math.floor((l-12)/4)*4;if(f>x)return;let v=Math.abs(f-we),S=mt.some(T=>T[0]<=f&&f<=T[1])&&v<=900+z.LOGO_MAX_S;if(v>900&&!S&&await d(f,x,p),X===null||p!==q)return;await en(f-64,Math.min(x,f+88),p);for(let T=0;T<4;T++){if(p!==q||!dt.has(f))return;let A=u(f),L=A.gone.length,D=A.first+L*4,I=z.runs(z.solid(A.gone),z.BRIDGE).concat(A.lowerGone?z.runs(z.solid(A.lowerGone),z.BRIDGE):[]),O=I.some(F=>F[1]+z.AROUND>=L&&(L-F[0])*4<=gt),U=(f-A.first)/4,G=I.some(F=>F[0]<z.AROUND&&F[1]>=U&&(F[1]+1)*4<=gt);if(O&&D<=x)await en(D,Math.min(x,D+120),p);else if(b&&G&&A.first>f-gt)await en(A.first-120,A.first-4,p);else break}if(p!==q||X===null||!dt.has(f))return;let y=u(f);if(mt=ct?[]:z.logoBreaks(y.gone,y.first,4,y.lowerGone),Et||ct){let T=y.gone.map((A,L)=>{let D=y.first+L*4;if(bt.has(D))return[D,null,null,!1];let I=X.lower&&yt.has(D)?yt.get(D)/X.lower.usual:null;return[D,dt.get(D)/X.usual,I,A]});if(ct){let A=X.channel&&T.length>0?await Ye(T[0][0],T[T.length-1][0],p):[];if(p!==q)return;Tt=A}At={channel:X.channel,each:T}}for(let T of Array.from(dt.keys()))T<f-pt&&dt.delete(T);for(let T of Array.from(yt.keys()))T<f-pt&&yt.delete(T);for(let T of Array.from(bt.keys()))T<f-pt&&bt.delete(T)}function w(r){let l=Xt.filter(p=>p[0]<=r+Vn).pop();return l&&r<l[1]+Hn?l[1]:null}function E(){let r=g.liveRange(),l=g.currentTime();if(!r||typeof l!="number"||!isFinite(l)||!isFinite(r.end))return null;let p=g.absoluteTime(l),b=g.absoluteTime(r.end),f=Date.now()/1e3;return typeof p!="number"||typeof b!="number"||!(p>f-86400&&p<f+600)||!(b>=p)?null:{at:p,end:b,wall:f}}async function R(r){if(ke!==r){ke=r;try{let l=E(),p=Ie;if(Ie=ce,l===null)return;let b=l.end-l.at>60;if((b||Mt)&&Date.now()-Be>=_n&&wt&&(Be=Date.now(),await Qn(r)),!b)return;if(Mt&&r===q&&await ni(l.at,l.end,l.wall,p,r),lt!==null&&r===q){let f=ct?w(l.at):l.at;f!==null&&await _(f,l.end,r,!ct)}}catch(l){Se="error: "+String(l&&l.message).slice(0,40)}finally{ke===r&&(ke=0)}}}function P(){let r=null;try{let l=g.state();if(Dt!==null&&(l==="playing"||l==="paused")){let p=g.currentTime();if(Wt!==null&&l==="playing"){let f=Wt;Wt=null,f.mine===q&&Yn(f.url,f.name,f.mine)}let b=f=>[f[0],f[1]-32];if(qt){if(!g.joining()){let f=E();if(f!==null){let x=I=>f.at>=I[0]&&f.at<I[1]-1&&I[1]<=f.end-2,v=Et&&At!==null?z.liveSeparated(ae,Ve,At.each,4,At.channel):ae;je=v.filter(I=>I.placed).map(I=>[Math.round(I[0]),Math.round(I[1])]);let S=v.filter(I=>I.placed),y=mt.map(I=>[z.offeredFrom(I,v),z.reachSeparated(b(I),S)[1]]),T=v.filter(x)[0],A=y.filter(I=>I[1]<=f.end-2),L=I=>{let O=ct&&At!==null?z.tail(I[1],At.each,At.channel,Tt):null;return O===null?I:z.reachSeparated([I[0],O],Xt)},D=Xt.map(L).filter(x)[0]||T&&[T[0],T.placed?T[1]:z.askedEnd(T,A)]||y.filter(x)[0];if(D){let I=g.mediaTime(D[1]);typeof I=="number"&&isFinite(I)&&I>p&&(r=I)}}Date.now()-xn>=Gn&&(xn=Date.now(),R(q))}}else{let f=A=>p>=A[0]&&p<A[1]-1,x=kt.map(A=>A.to===void 0?A:Object.assign([A.offered,A.to],{first:A.first,placed:!0})),v=A=>[A[0],x.filter(L=>L.placed&&L[0]<A[1]&&L[1]>A[0]).reduce((L,D)=>Math.min(L,D[1]),A[1])],S=x.filter(f)[0],y=ie.map(A=>v([z.offeredFrom(A,x),z.reachSeparated(b(A),x.filter(L=>L.placed))[1]])),T=S?[S[0],S.placed?S[1]:z.askedEnd(S,y)]:y.filter(f)[0];T&&(r=T[1])}}}catch{r=null}Ct=r,Ee=g.show(Ct!==null)}function M(){if(Ct===null||!Ee)return!1;let r=Ct;return Ct=null,Ee=g.show(!1),g.seek(r),!0}function $(){let r={live:qt,offered:Ct!==null,skip_to:Ct};if(qt){r.marked=Ut,r.logo=lt===null?"no pictures":Se,r.found=mt.length,Mt&&(r.separators=Bt),Et&&(r.placed=je),ct&&(r.captions="segments "+Kt.length+", read "+Tt.filter(l=>l.cues!==null).length+" of "+Tt.length);try{let l=E();r.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=rt,r.breaks=ie.map(l=>[Math.round(l[0]),Math.round(l[1])]),r.separators=Bt,r.separated=kt.map(l=>[Math.round(l[0]),Math.round(l[1])]),r.placed=kt.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return r}return{load:Kn,tick:P,skip:M,report:$,played:Ze}}var as=new Set([16,33]),ls=new Set([23,24,35,112]),$n=15;function yi(g){return Math.max(0,g.getCurrentLiveLatency()-g.getTargetLiveDelay())||0}var Nn=class{constructor({mediaId:t,reload:e,waiting:n,giveUp:i}){Object.assign(this,{mediaId:t,_reload:e,_waiting:n,_giveUp:i}),this.start=void 0,this.paused=!1,this._tries=0,this._held=0,this._onPlay=()=>this.paused=!1,this._onPause=()=>{this._begun&&this._video.readyState>0&&(this.paused=!0)},this._onSeeking=()=>{!this._ready||!this._video.readyState||(this._notePlace(),this._still=0)}}watch(t,e){this.drop(),Object.assign(this,{_player:t,_video:e}),this._failure=null,this._gaveUp=!1,this._ready=!1,this._begun=!1,this._bringing=!1,this._last=null,this._still=0,e.addEventListener("play",this._onPlay),e.addEventListener("pause",this._onPause),e.addEventListener("seeking",this._onSeeking),this.resume()}drop(){this.hold(),this._video?.removeEventListener("play",this._onPlay),this._video?.removeEventListener("pause",this._onPause),this._video?.removeEventListener("seeking",this._onSeeking)}hold(){clearInterval(this._interval),clearTimeout(this._timer),this._interval=this._timer=null}resume(){this.hold(),!(!this._video||this._gaveUp)&&(this._interval=setInterval(()=>this._look(),1e3))}failed(t){let{code:e,message:n}=t||{};as.has(e)||(this._failure=n||"Erreur de lecture",this._outlived=0,ls.has(e)&&this._stop())}_look(){let{currentTime:t,paused:e,readyState:n,seeking:i,ended:c}=this._video;if(c)return;this._ready||=n>1;let m=n>1&&t!==this._last;(m||n>1&&e)&&this._notePlace(),m&&!e&&!i&&t>this._last&&this._last!==null&&(this._begun=!0,this._held++,this._failure&&++this._outlived>90&&(this._failure=null),this._bringing&&!this._asking&&this._goesOn()),this._still=m?0:this._still+1,this._last=t;let k=e?this._bringing||n<(this._begun?1:2):this._still>=3;this._failure&&k&&!this._timer&&!this._asking&&this._bringBack()}_notePlace(){let t=this._player;if(!t.isDynamic())this.start=t.time();else if(yi(t)<=$n)this.start=NaN;else{let e=t.timeAsUTC();Number.isFinite(e)&&(this.start=`posix:${e}`)}}_goesOn(){clearTimeout(this._timer),this._timer=null,this._bringing=!1,this._waiting(!1)}_bringBack(){if(this._held>60&&(this._tries=0),this._held=0,this._tries>=5){this._stop();return}let t=this._tries?2e3<<this._tries-1:0;this._tries++,this._bringing=!0,console.warn(`[Molotov Panel] Playback failed, try ${this._tries} in ${t} ms:`,this._failure),this._waiting(!0),this._timer=setTimeout(async()=>{this._timer=null,this._asking=!0;try{await this._reload()&&(this._failure=null)}catch(e){this._failure=e.message||this._failure}this._asking=!1},t)}get failing(){return!!this._failure}_stop(){this.hold(),this._gaveUp=!0,this._giveUp(this._failure)}};var ji="molotov_tracks",zi={description:"audiodescription",caption:"malentendants"},On={};function Gi(g){return(g.roles||[]).find(t=>t in zi)}function bi(g,t){On={...Vi(),[g]:t?{lang:t.lang,role:Gi(t)??t.roles?.[0]}:{off:!0}};try{localStorage.setItem(ji,JSON.stringify(On))}catch{}}function Ln(g){return Vi()[g]}function Vi(){try{return JSON.parse(localStorage.getItem(ji))||On}catch{return On}}function vi(g){let t=Gi(g);return t?` (${zi[t]})`:""}var Ki="0.1.22";function cs(){let g=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(g),e=/wv|WebView/i.test(g)||window.navigator.standalone===!0;return t||e}var ds={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Hi(g){if(!g)return"Inconnu";let t=g.toLowerCase();return ds[t]||g.toUpperCase()}function qi(g){let t=g.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let c=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(c)}catch{return null}}function hs(g,t){let e=g.map(({title:C})=>{let[,j,Y]=/^(?:S(\d+) ?)?(?:E(\d+))?/.exec(C),H=C.replace(/^S\d+ E\d+ (S\d+ E\d+ - )?/,"");return{season:j,number:Number(Y),name:H}}),n=0;for(let C=1;C<e.length;C++)e[C].season===e[C-1].season&&(n+=Math.sign(e[C].number-e[C-1].number)||0);let i=e[t],c=C=>C&&C.season===i.season&&C.number===i.number&&C.name===i.name,m=n>0?1:-1,k=t+m;for(;c(e[k]);)k+=m;return m<0||k<e.length&&e[k].season===i.season?k:e.findIndex(C=>Number(C.season)===Number(i.season)+1)}var De={live:!1,start:0,end:0,at:0,past:!1},us=1e4,ps=5*6e4;function xi(g){let[t,e,,n]=g.split(":");return t==="program"&&n*1e3<=Date.now()?`live:${e}`:g}function Wi(g,t,e){let n=m=>t.find(([k,C])=>k<=m&&m<C),[i,c]=n(g)||n(g+60)||[0,0];return{live:!0,start:i,end:c,at:g,past:e}}var Si=class extends ve{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_continue:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_localBar:{type:Object},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_openMenu:{type:String},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_record:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_castPaused:{type:Boolean},_castVolume:{type:Number},_castMuted:{type:Boolean},_castTime:{type:Number},_castDuration:{type:Number},_castIsLive:{type:Boolean},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Ui`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._boundRenewChannels=this._renewChannels.bind(this),this._channels=[],this._channelsAt=0,this._continue=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._pageWatch=null,this._recovery=null,this._nextRecovery=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._localBar=De,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._localPrograms=[],this._openMenu=null,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._record=null,this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=cs(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castPaused=!1,this._castVolume=.5,this._castMuted=!1,this._castTime=0,this._castAsked=null,this._castDuration=0,this._castIsLive=!1,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ki}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick),document.addEventListener("visibilitychange",this._boundRenewChannels),this._renewInterval=setInterval(this._boundRenewChannels,3e4)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}))}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),document.removeEventListener("visibilitychange",this._boundRenewChannels),clearInterval(this._renewInterval),this._endPageWatch()}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._openMenu=null)}updated(t){if(t.has("hass")&&this.hass){this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels());let e=this.hass.connected&&t.get("hass")?.connected===!1;e&&this._pageWatch&&this._watchPage(),e&&(this._channelsAt=0),this._syncWithEntity()}this._renewChannels()}async _fetchChannels(t){return((await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"}))?.children||[]).map(n=>this._parseChannel(n))}_setChannels(t){let e=new Map(this._channels.map(c=>[c.id,c.mediaContentId]));this._channels=t;let n=t.filter(({id:c,mediaContentId:m})=>e.has(c)&&e.get(c)!==m),i={...this._channelPrograms};for(let{id:c}of n)delete i[c];this._channelPrograms=i,n.filter(({id:c})=>this._expandedChannels[c]).forEach(c=>this._fetchChannelPrograms(c))}async _renewChannels(){if(Date.now()-this._channelsAt<ps)return;let t=this._getEntityId(),e=this.isConnected&&document.visibilityState==="visible"&&this._activeTab==="live"&&!this._showingSearch&&!this._isPlayerShown();if(!(!t||!e)){this._channelsAt=Date.now(),this._loadContinue();try{let n=await this._fetchChannels(t);if(n.length===0||t!==this._getEntityId())return;this._setChannels(n),this._loading=!1,this._error&&(this._error=null,await this._fetchCastTargets(t,n[0].mediaContentId))}catch(n){console.warn("[Molotov Panel] Failed to renew the channels:",n)}}}async _loadChannels(){this._channelsAt=Date.now(),this._loadContinue(),this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this._fetchChannels(t);if(t!==this._getEntityId())return;this._setChannels(e),console.log(`[Molotov Panel] Loaded ${e.length} channels`),e.length>0&&await this._fetchCastTargets(t,e[0].mediaContentId),this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _loadContinue(){let t=this._getEntityId();if(t)try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"continue_watching",media_content_type:"directory"});if(t!==this._getEntityId())return;this._continue=(e?.children||[]).map(n=>this._parseItem(n)).filter(n=>!n.isDead)}catch(e){console.warn("[Molotov Panel] Failed to load what to continue:",e)}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(c=>c.media_content_id.startsWith("cast:")).map(c=>({mediaContentId:c.media_content_id,title:c.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="live"&&this._loadContinue(),t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let c=qi(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:c?.desc||null,isFolder:!!c?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let c of e.children){if(!c.media_content_id.startsWith("tonight_program:"))continue;let m=c.media_content_id.split(":");if(m.length<6)continue;let k=m[1],C=decodeURIComponent(m[2]),j=decodeURIComponent(m[3]),Y=parseInt(m[4])*1e3,H=parseInt(m[5])*1e3,J=m.length>6?decodeURIComponent(m.slice(6).join(":")):"",Q=c.title;Q.startsWith("\u{1F534} ")&&(Q=Q.substring(3));let et=Q.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);et&&(Q=et[1]);let ot={mediaContentId:c.media_content_id,title:Q,thumbnail:c.thumbnail,start:Y,end:H,description:J};n.has(k)||n.set(k,{id:k,name:C,thumbnail:j,programs:[]}),n.get(k).programs.push(ot)}let i=Array.from(n.values());for(let c of i)c.programs.sort((m,k)=>m.start-k.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}if(!this._recordingEpisodes[n]&&(await this._fetchRecordingEpisodes(e),!this.isConnected&&this._isLocalPlayback()))return;let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title}},this._playerError=null,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10)),await this._play(e,`replay:${n}`)}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture"}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let c=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:c},console.log(`[Molotov Panel] Found ${c.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e}},this._playerError=null,this._initPlaybackFlags();try{await this._play(n,t.mediaContentId)}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._onEpisodeFailed(i)}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");return e.length>=2?`cast:${e[1]}:${t}`:t}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>/^(episode|recording):/.test(e.media_content_id)).map(e=>this._parseItem(e))}_parseItem(t){return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,isSeries:t.media_content_id.startsWith("program_episodes:"),isDead:!t.can_play&&!t.can_expand,description:qi(t.media_content_id)?.desc||null}}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._showLocalPlayer(),this._watchPage()):this._castLoading=!0}async _play(t,e){this._tellPlace();let n=this._isLocalPlayback()?null:{};n?this._lastCast=n:this._recovery?.hold();let i=n?null:this._makeRecovery(t,e);i&&(this._nextRecovery=i);try{await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:this._buildPlayMediaId(e),media_content_type:"video"}),i&&this._nextRecovery===i&&this._isFor(this._recovery,e)&&this._startAgain()}catch(c){throw i&&this._nextRecovery===i&&(this._nextRecovery=null,this._recovery?.resume()),c}finally{n&&this._lastCast===n&&(this._castLoading=!1)}}_makeRecovery(t,e){return new Nn({mediaId:e,reload:()=>this._playAgain(t,e),waiting:n=>{this._playerLoading=n,n&&(this._showPlayOverlay=!1)},giveUp:n=>{this._playerError=n,this._playerLoading=!1,this._showPlayOverlay=!1}})}async _playAgain(t,e){let n=this._streamData;return await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`play_local:${this._sessionId}:${xi(e)}`,media_content_type:"video"},void 0,!1),this._nextRecovery?!1:(this._streamData===n&&this._startAgain(),!0)}_isFor(t,e){return!!t&&[t.mediaId,xi(t.mediaId)].includes(e)}_startAgain(){this._currentStreamUrl=null,this._syncWithEntity()}_watchPage(){this._endPageWatch();let{connection:t}=this.hass;this._pageWatch=t.subscribeMessage(()=>{},{type:"molotov_tv/page",session_id:this._sessionId},{resubscribe:!1}).then(e=>{let{socket:n}=t;return()=>t.socket===n&&e()}),this._pageWatch.catch(e=>{console.warn("[Molotov Panel] This page is not watched:",e)})}_endPageWatch(){this._pageWatch?.then(t=>t()).catch(()=>{}),this._pageWatch=null}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),c=null;if(i)try{let Q=i,et=i.length%4;et&&(Q+="=".repeat(4-et)),c=decodeURIComponent(escape(atob(Q.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let m=n.split(":"),k,C,j;m[0]==="program"?(k=m[1],C=m[2]?parseInt(m[2])*1e3:null,j=m[3]?parseInt(m[3])*1e3:null):m[0]==="live"&&(k=m[1]);let Y=t.title.split(" - "),H=Y[0],J=Y.slice(1).join(" - ")||"Direct";return{id:k,name:H,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:J,description:c,start:C,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._localPlaybackInitiated&&e&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._continue=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._record=null,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let c=i.children.filter(m=>/^(episode|replay|program_episodes|root)(:|$)/.test(m.media_content_id)).map(m=>({...this._parseItem(m),channelName:t.name}));this._channelPrograms={...this._channelPrograms,[n]:c}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}async _toggleRecord(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||this._record?.id===e){this._record=null;return}let i={id:e,choices:null};this._record=i;let c=[],m="Aucun enregistrement n'est propos\xE9 pour ce programme";try{c=((await this.hass.callWS({type:"media_player/browse_media",entity_id:n,media_content_id:e,media_content_type:"program"}))?.children||[]).filter(C=>/^record(_action)?:/.test(C.media_content_id))}catch(k){console.error("[Molotov Panel] Failed to fetch what can be recorded:",k),m="Les choix d'enregistrement n'ont pas pu \xEAtre charg\xE9s"}this._record===i&&(this._record={...i,choices:c,nothing:m})}async _recordChoice(t,e){t.stopPropagation();let n=this._getEntityId();if(n){this._record=null;try{await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:e.media_content_id,media_content_type:e.media_content_type})}catch(i){console.error("[Molotov Panel] Recording failed:",i);return}n===this._getEntityId()&&(this._recordings=[],this._activeTab==="recordings"&&this._loadRecordings()),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`C'est demand\xE9 : ${e.title}`},bubbles:!0,composed:!0}))}}_renderRecordChoices(t){if(this._record?.id!==t)return"";let{choices:e,nothing:n}=this._record;return e===null?N`<div class="record-choices">Chargement...</div>`:N`
      <div class="record-choices">
        ${e.length>0?e.map(i=>N`
                <button class="replay-btn" @click=${c=>this._recordChoice(c,i)}>${i.title}</button>
              `):n}
      </div>
    `}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title}},this._playerError=null,this._initPlaybackFlags();try{await this._play(e,t.mediaContentId)}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${t}`,media_content_type:"search"});if(n!==this._searchToken)return;this._searchResults=(i?.children||[]).filter(c=>/^(search_result|program_episodes|live|root)(:|$)/.test(c.media_content_id)).map(c=>this._parseItem(c)),console.log(`[Molotov Panel] Found ${this._searchResults.length} results for "${t}"`)}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}_playResult(t){return t.mediaContentId.startsWith("live:")?this._playChannel({name:t.title,mediaContentId:t.mediaContentId}):this._playEpisode(t,t.title)}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let c=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:c},console.log(`[Molotov Panel] Found ${c.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let c of[...Object.values(n),this._episodePlaylist]){let m=c.findIndex(k=>k.mediaContentId===t.mediaContentId);if(m!==-1){this._episodePlaylist=c,this._episodeIndex=m,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e}},this._playerError=null,this._initPlaybackFlags();try{await this._play(n,t.mediaContentId)}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._onEpisodeFailed(i)}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){this._localPrograms=i.programs||[];let c=i.url,m=i.drm,k=this._isFor(this._nextRecovery,i.media_id),C=this._isFor(this._recovery,i.media_id);(!this._playing||this._currentStreamUrl!==c||k&&!C)&&(this._currentStreamUrl=c,this._streamData={url:c,drm:m,start:i.start,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,edge_joined:i.edge_joined,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,(k||!C)&&(this._recovery?.drop(),this._recovery=k?this._nextRecovery:this._makeRecovery(t,i.media_id),k&&(this._nextRecovery=null),this._localMinimized=!1),this._showPlayOverlay=!1,this._playerError=null,this._playerLoading=!0,this.updateComplete.then(()=>this._initDashPlayer()))}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let c=e.attributes.active_casts,m=e.attributes.cast_target;this._activeCasts=c,this._focusedCastHost=m||null;let k=m?c[m]?.skip_to:null;this._castSkipTo=typeof k=="number"?k:null,(!this._castPlaying||this._castTarget!==m)&&(this._castMinimized=this._isMobile||!this._castPlaying&&this._castMinimized,this._castPlaying=!0,this._castTarget=m,this._castAsked=null,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",m,"total casts:",Object.keys(c).length));let C=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,j=C!==this._castPositionUpdatedAt;j&&C===null&&(this._castAsked=null),this._castPositionUpdatedAt=C,this._castBasePosition=e.attributes.media_position||0,this._castDuration=e.attributes.media_duration||0,this._castVolume=e.attributes.volume_level??.5,this._castMuted=e.attributes.is_volume_muted||!1,this._castPaused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._castIsLive=e.attributes.is_live||!1,j&&this._updateCastProgress()}else if(this._castPlaying){this._castPlaying=!1;let c=this._episodePlaylist[this._episodeIndex];(!(c&&e.attributes.cast_finished===c.mediaContentId)||!this._onPlaybackEnded())&&this._resetCast()}}_resetCast(){this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()}_onEpisodeFailed(t){this._playerError=t.message||"Erreur de lecture",this._castPlaying||this._resetCast()}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags();try{await this._play(e,xi(t.mediaContentId))}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture"}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}if(!(!window.dashjs&&(await this._loadDashJs(),!this.isConnected||!this._streamData))){this._stopTellingPlace(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._localBar=De,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e;let n=this._recovery,i=n.start??this._streamData.start??NaN,c=n.paused;this._toldPlace=i||0,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3},lastMediaSettingsCachingInfo:{enabled:!1},saveLastMediaSettingsForCurrentStreamingSession:!1}});let m=this._streamData.drm;m&&m.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:m.license_url,httpRequestHeaders:m.headers||{}}})),e.initialize(t,this._streamData.url,!c,i),n.watch(e,t),this._nextRecovery&&n.hold(),this._adSkip=Bi(this._adSkipEnv(t,e)),this._askForTracks(e),e.on(window.dashjs.MediaPlayer.events.ERROR,({error:k})=>{console.error("[Molotov Panel] Player error:",k),this._player===e&&n.failed(k)}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e),this._updateTracks(),this._localMinimized||this._startProgressUpdate(),c&&(this._playerLoading=!1),!(this._player!==e||this._placeInterval)&&(this._placeInterval=setInterval(()=>{t.paused||this._tellPlace()},us))}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,k=>{this._player===e&&this._adSkip&&k.request&&k.request.mediaType==="video"&&k.response&&this._adSkip.played(k.request.url,k.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this._tellPlace(),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_SEEKED,()=>this._tellPlace()),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._player===e&&n.watch(e,t),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&this._playerLoading&&!c&&!n.failing&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let c=n();return c===null?null:c+(i-t.currentTime)},mediaTime:i=>{let c=n();return c===null?null:t.currentTime+(i-c)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_tellPlace(){let t=this._player;if(!this._placeInterval||t.isDynamic())return;let[e,n]=[t.time(),t.duration()];!Number.isFinite(e)||!Number.isFinite(n)||e!==this._toldPlace&&this.hass.connection.sendMessagePromise({type:"molotov_tv/place",session_id:this._sessionId,stream:t.getSource(),position:Math.max(0,e),duration:n}).then(()=>{this._player===t&&(this._toldPlace=e)}).catch(i=>console.warn("[Molotov Panel] Place not saved:",i))}_stopTellingPlace(){clearInterval(this._placeInterval),this._placeInterval=null}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_readLocalBar(){let t=this._player;return t.isDynamic()?Wi(t.timeAsUTC(),this._localPrograms,yi(t)>$n):{...De,end:t.duration(),at:t.time()}}_updateProgress(){let t=this.shadowRoot?.querySelector("video");!t||!this._player||(this._localBar=this._readLocalBar(),this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this.requestUpdate())}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._castPaused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._castTime=this._castBasePosition+e}else this._castTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((c,m)=>({index:m,lang:c.lang,label:Hi(c.lang)+vi(c)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(c=>c.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((c,m)=>({index:m,lang:c.lang,label:Hi(c.lang)+vi(c)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let c=this._player.getCurrentTrackFor("text");c&&(this._selectedTextIndex=n.findIndex(m=>m.index===c.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_askForTracks(t){let e=Ln("text");t.setInitialMediaSettingsFor("audio",Ln("audio")||{lang:"fr"}),e&&!e.off&&t.setInitialMediaSettingsFor("text",e),t.updateSettings({streaming:{text:{defaultEnabled:!e?.off}}})}_enforceAudioLanguage(t){let e=t.getTracksFor("audio");if(!e||e.length===0)return;let i=t.getCurrentTrackFor("audio")?.lang||"";if(i!==Ln("audio")?.lang&&i!=="fr"&&i!=="fra"&&i!=="fre"){let c=e.find(m=>m.lang==="fr"||m.lang==="fra"||m.lang==="fre");!c&&(i==="en"||i==="eng"||i==="qaa")&&(c=e.find(m=>m.lang!=="en"&&m.lang!=="eng"&&m.lang!=="qaa")),c&&(console.log("[Molotov Panel] Switching audio to:",c.lang),t.setCurrentTrack(c))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._stopTellingPlace(),this._recovery?.drop(),this._recovery=this._nextRecovery=null,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._localBar=De,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=hs(this._episodePlaylist,this._episodeIndex);if(t<0)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_showLocalPlayer(){this._localMinimized=!1,this._player&&!this._updateInterval&&this._startProgressUpdate()}_expandCurrentPlayback(){this._playing&&this._streamData?this._showLocalPlayer():this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this._player;if(!e)return;let n=(e.duration()||1/0)-1;e.seek(Math.max(0,Math.min(n,e.time()+t)))}_localSeekTo(t){this._player&&this._localSeek(t-this._readLocalBar().at)}_localSeekBeginning(){(this._localBar.start||!this._localBar.live)&&this._localSeekTo(this._localBar.start)}_localSeekLive(){this._player?.seekToOriginalLive(),this._player?.play()}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t,bi("audio",e[t]),this._askForTracks(this._player)),this._openMenu=null}_selectTextTrack(t){this._player&&(this._player.setTextTrack(t),this._selectedTextIndex=t,bi("text",this._player.getTracksFor("text")[t]),this._askForTracks(this._player),this._openMenu=null)}_renderTrackMenu(t,e,n,i){let c=i.find(k=>k.selected);return N`
      <div class="track-menu-container">
        <button class="icon-btn" @click=${k=>{k.stopPropagation(),this._openMenu=this._openMenu===t?null:t}}>
          <ha-icon icon=${e}></ha-icon>
          <span style="font-size: 11px; margin-left: 2px;">${c?c.label:n}</span>
        </button>
        ${this._openMenu===t?N`
              <div class="track-menu">
                ${i.map(k=>N`
                    <div class="track-menu-item ${k.selected?"selected":""}" @click=${k.choose}>
                      ${k.label}
                    </div>
                  `)}
              </div>
            `:""}
      </div>
    `}_renderCastTracks(){let{tracks:t=[]}=this._activeCasts[this._castTarget]||{},e=c=>t.filter(m=>m.type===c).map(({name:m,active:k})=>({label:m.replace(/^[^:]* : /,""),selected:k,choose:()=>this._selectCastTrack(m)})),[n,i]=[e("AUDIO"),e("TEXT")];return N`
      ${n.length>1?this._renderTrackMenu("cast-audio","mdi:volume-source","Audio",n):""}
      ${i.length>0?this._renderTrackMenu("cast-text","mdi:subtitles","Sous-titres",i):""}
    `}async _selectCastTrack(t){this._openMenu=null;let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","select_sound_mode",{entity_id:e,sound_mode:t})}catch(n){console.error("[Molotov Panel] Track selection failed:",n)}}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_castBar(){if(!this._castIsLive)return{...De,end:this._castDuration,at:this._castTime};let{clock:t,programs:e}=this._activeCasts[this._castTarget]||{};if(!t)return{...De,live:!0};let n=t+this._castTime;return Wi(n,e,Date.now()/1e3-n>$n)}_renderProgress({live:t,start:e,end:n,at:i,past:c},m,k){let C=J=>t?this._formatClockTime(J*1e3):this._formatTime(J),j=n-e,Y=j>0?Math.min(100,Math.max(0,(i-e)/j*100)):0,H=J=>{let Q=J.currentTarget.getBoundingClientRect();j>0&&m(e+(J.clientX-Q.left)/Q.width*j)};return N`
      <span>${C(i)}</span>
      <div class="progress-bar" @click=${H}>
        <div class="progress-filled" style="width: ${Y}%"></div>
      </div>
      <span>${C(n)}</span>
      ${c?N`<button class="icon-btn live-btn" @click=${k}>
            <ha-icon icon="mdi:broadcast"></ha-icon>
            <span>Revenir au direct</span>
          </button>`:t?N`<span class="live-badge">LIVE</span>`:""}
    `}_isPlayerShown(){return!!(this._playing&&this._streamData&&!this._localMinimized)||this._castPlaying&&!this._castMinimized}render(){let t=this._playing&&this._streamData,e=this._castPlaying&&!this._castMinimized;return N`
      ${t?N`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${e?this._renderCastPlayer():""}
      ${this._isPlayerShown()?"":this._renderChannelList()}
    `}_renderChannelList(){return N`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?N`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>N`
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
              ${this._isMobile?"":N`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>N`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?N`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return N`
      <div class="content">
        ${this._loading?N`<div class="loading">Chargement des chaines...</div>`:this._error?N`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:N`
              ${this._renderContinue()}
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderContinue(){return this._continue.length===0?"":N`
      <h2 class="continue-title">Continuer à regarder</h2>
      <div class="continue-row">
        ${this._continue.map(t=>N`
            <div
              class="continue-card"
              role="button"
              tabindex="0"
              title=${t.title}
              @click=${()=>this._playReplay(t)}
              @keydown=${e=>this._activateOnKey(e,()=>this._playReplay(t))}
            >
              ${t.thumbnail?N`<img src=${t.thumbnail} alt="" loading="lazy" @load=${e=>e.target.style.visibility=""} @error=${e=>e.target.style.visibility="hidden"} />`:""}
              <span>${t.title}</span>
            </div>
          `)}
      </div>
    `}_renderRecordings(){return N`
      <div class="content">
        ${this._loadingRecordings?N`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?N`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:N`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return N`
      <div class="content">
        ${this._loadingTonight?N`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?N`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:N`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return N`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),c=Date.now(),m=t.start<=c&&t.end>c,k=t.end<=c,C=this._tonightToProgramId(t.mediaContentId);return N`
      <div
        class="tonight-program ${m?"live":""} ${k?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${j=>this._activateOnKey(j,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?N`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${m?N`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?N`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
        ${k?"":N`<button
              class="replay-btn ${this._record?.id===C?"expanded":""}"
              title="Enregistrer"
              aria-label="Enregistrer"
              @click=${j=>this._toggleRecord(j,C)}
              @keydown=${j=>j.stopPropagation()}
            >
              <ha-icon icon="mdi:record-rec"></ha-icon>
            </button>`}
      </div>
      ${this._renderRecordChoices(C)}
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title}},this._playerError=null,this._initPlaybackFlags();try{await this._play(n,i)}catch(c){console.error("[Molotov Panel] Play tonight program failed:",c),this._playerError=c.message||"Erreur de lecture"}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],c=this._loadingRecordingEpisodes[e],m=this._recordingEpisodes[e]!==void 0,k=!t.isFolder||m&&i.length<=1;return N`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${C=>this._toggleRecordingExpand(C,t)}
          @keydown=${C=>this._activateOnKey(C,()=>this._toggleRecordingExpand(C,t))}
        >
          ${k?N`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:N`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?N`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"}
              />`:N`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?N`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?this._renderEpisodes(i,c,C=>this._playRecordingEpisode(C,t.title)):""}
      </div>
    `}_renderEpisodes(t,e,n){return N`
      <div class="episodes-list">
        ${e?N`<div class="episodes-loading">Chargement des episodes...</div>`:t.length>0?t.map(i=>N`
                <div
                  class="episode-item"
                  role="button"
                  tabindex="0"
                  @click=${()=>n(i)}
                  @keydown=${c=>this._activateOnKey(c,()=>n(i))}
                >
                  ${i.thumbnail?N`<img class="episode-thumb" src=${i.thumbnail} loading="lazy" @load=${c=>c.target.style.display=""} @error=${c=>c.target.style.display="none"} />`:""}
                  <div class="episode-info">
                    <div class="episode-title">${i.title}</div>
                    ${i.description?N`<div class="episode-desc">${i.description}</div>`:""}
                  </div>
                </div>
              `):N`<div class="episodes-empty">Aucun episode disponible</div>`}
      </div>
    `}_renderSearchResults(){return N`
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
        ${this._searching?N`<div class="loading">Recherche...</div>`:this._searchResults.length>0?N`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:N`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],c=this._loadingEpisodes[e],m=C=>t.isSeries?this._toggleResultExpand(C,t):this._playResult(t),k=N`
      ${t.thumbnail?N`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"} />`:""}
      <div class="search-result-info">
        <div class="search-result-title">${t.title}</div>
        ${t.description?N`<div class="search-result-subtitle">${t.description}</div>`:""}
      </div>
    `;return t.isDead?N`<div class="search-result-row"><div class="search-result-main dead">${k}</div></div>`:N`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${m}
          @keydown=${C=>this._activateOnKey(C,()=>m(C))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon=${t.isSeries?"mdi:chevron-right":"mdi:play-circle-outline"}
          ></ha-icon>
          ${k}
        </div>
        ${n?this._renderEpisodes(i,c,C=>this._playEpisode(C,t.title)):""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",c=n&&i?`${n} - ${i}`:"",m=this._expandedChannels[t.id],k=this._channelPrograms[t.id]||[],C=this._loadingPrograms[t.id];return N`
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
                ${c?N`<span class="program-time">(${c})</span>`:""}
              </div>
              ${e?.description?N`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            ${e?.end>Date.now()?N`<button
                  class="replay-btn ${this._record?.id===t.mediaContentId?"expanded":""}"
                  title="Enregistrer"
                  aria-label="Enregistrer"
                  @click=${j=>this._toggleRecord(j,t.mediaContentId)}
                >
                  <ha-icon icon="mdi:record-rec"></ha-icon>
                </button>`:""}
            <button
              class="replay-btn ${m?"expanded":""}"
              @click=${j=>this._toggleChannelExpand(j,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${this._renderRecordChoices(t.mediaContentId)}
        ${m?N`
              <div class="replay-list">
                ${C?N`<div class="replay-loading">Chargement...</div>`:k.length>0?k.map(j=>this._renderReplayItem(j)):N`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderReplayItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=m=>t.isSeries?this._toggleResultExpand(m,t):this._playReplay(t),c=N`
      ${t.thumbnail?N`<img class="replay-thumb" src=${t.thumbnail} loading="lazy" @load=${m=>m.target.style.display=""} @error=${m=>m.target.style.display="none"} />`:""}
      <div class="replay-item-info">
        <span class="replay-item-title">${t.title}</span>
        ${t.description?N`<span class="replay-item-desc">${t.description}</span>`:""}
      </div>
    `;return t.isDead?N`<div class="replay-item dead">${c}</div>`:N`
      <div
        class="replay-item"
        role="button"
        tabindex="0"
        @click=${i}
        @keydown=${m=>this._activateOnKey(m,()=>i(m))}
      >
        ${t.isSeries?N`<ha-icon
              class="expand-icon ${n?"expanded":""}"
              icon="mdi:chevron-right"
            ></ha-icon>`:""}
        ${c}
      </div>
      ${n?this._renderEpisodes(this._resultEpisodes[e]||[],this._loadingEpisodes[e],m=>this._playEpisode(m,t.title)):""}
    `}_renderMiniCastBar(){return N`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._castIsLive?N`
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
    `}_renderPlayer(){let t=this._audioTracks.map(({index:n,label:i})=>({label:i,selected:n===this._selectedAudioIndex,choose:()=>this._selectAudioTrack(n)})),e=[{index:-1,label:"Off"},...this._textTracks].map(({index:n,label:i})=>({label:i,selected:n===this._selectedTextIndex,choose:()=>this._selectTextTrack(n)}));return N`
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

            ${this._playerLoading?N`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?N`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?N`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._renderProgress(this._localBar,n=>this._localSeekTo(n),()=>this._localSeekLive())}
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
                  ${this._adOffer?N`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${t.length>1?this._renderTrackMenu("audio","mdi:volume-source","Audio",t):""}
                  ${e.length>1?this._renderTrackMenu("text","mdi:subtitles","Off",e):""}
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
            ${this._selectedChannel?.name||(this._localBar.live?"En direct":"")}
          </div>
          <div class="now-playing-program">
            ${this._streamData?.title||this._selectedChannel?.currentProgram?.title||""}
          </div>
        </div>
      </div>
    `}_renderCastPlayer(){return N`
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
                  ${this._castSkipTo!==null?N`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":N`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,c=n.title||e,m=n.state==="playing";return N`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${k=>this._activateOnKey(k,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${m?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${c}</span>
              <span class="chip-stop" @click=${k=>this._stopSpecificCast(k,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castAsked=null,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(c){console.error("[Molotov Panel] Focus cast failed:",c)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let c=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:c}),await new Promise(m=>setTimeout(m,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(m){console.error("[Molotov Panel] Stop specific cast failed:",m)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._resetCast(),this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._castPaused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSeek(t){await this._castMove(t,"media_seek",{seek_position:t})}async _castMove(t,e,n){let i=this._getEntityId();if(i){this._castAsked=t;try{await this.hass.callService("media_player",e,{entity_id:i,...n})}catch(c){console.error("[Molotov Panel] Cast seek failed:",c)}this._castAsked===t&&(this._castAsked=null)}}async _castSeekTo(t){await this._castSeek(Math.max(0,this._castTime+t-this._castBar().at))}async _castSeekBeginning(){let{live:t,start:e}=this._castBar();(e||!t)&&await this._castSeekTo(e)}async _castSeekLive(){let t=this._castTime+Date.now()/1e3-this._castBar().at;await this._castMove(t,"media_seek",{seek_position:t+3600})}async _castSkip(t){let e=Math.max(0,(this._castAsked??this._castTime)+t);t===30&&this._castAsked===null?await this._castMove(e,"media_next_track"):await this._castSeek(e)}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._castVolume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(!t)return;let e=!this._castMuted;try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:e}),this._castMuted=e}catch(n){console.error("[Molotov Panel] Mute toggle failed:",n)}}};customElements.define("molotov-panel",Si);console.log(`[Molotov Panel] Registered - v${Ki}`);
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
