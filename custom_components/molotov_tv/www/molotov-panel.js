var Vn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var Pe=(y,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;y.removeChild(t),t=n}};var Et=`{{lit-${String(Math.random()).slice(2)}}}`,Hn=`<!--${Et}-->`,ci=new RegExp(`${Et}|${Hn}`),Ve="$lit$",Ae=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],h=document.createTreeWalker(e.content,133,null,!1),_=0,S=-1,I=0,{strings:j,values:{length:Z}}=t;for(;I<Z;){let q=h.nextNode();if(q===null){h.currentNode=i.pop();continue}if(S++,q.nodeType===1){if(q.hasAttributes()){let ct=q.attributes,{length:at}=ct,dt=0;for(let pt=0;pt<at;pt++)di(ct[pt].name,Ve)&&dt++;for(;dt-- >0;){let pt=j[I],ne=Tn.exec(pt)[2],St=ne.toLowerCase()+Ve,yt=q.getAttribute(St);q.removeAttribute(St);let ht=yt.split(ci);this.parts.push({type:"attribute",index:S,name:ne,strings:ht}),I+=ht.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),h.currentNode=q.content)}else if(q.nodeType===3){let ct=q.data;if(ct.indexOf(Et)>=0){let at=q.parentNode,dt=ct.split(ci),pt=dt.length-1;for(let ne=0;ne<pt;ne++){let St,yt=dt[ne];if(yt==="")St=zt();else{let ht=Tn.exec(yt);ht!==null&&di(ht[2],Ve)&&(yt=yt.slice(0,ht.index)+ht[1]+ht[2].slice(0,-Ve.length)+ht[3]),St=document.createTextNode(yt)}at.insertBefore(St,q),this.parts.push({type:"node",index:++S})}dt[pt]===""?(at.insertBefore(zt(),q),n.push(q)):q.data=dt[pt],I+=pt}}else if(q.nodeType===8)if(q.data===Et){let ct=q.parentNode;(q.previousSibling===null||S===_)&&(S++,ct.insertBefore(zt(),q)),_=S,this.parts.push({type:"node",index:S}),q.nextSibling===null?q.data="":(n.push(q),S--),I++}else{let ct=-1;for(;(ct=q.data.indexOf(Et,ct+1))!==-1;)this.parts.push({type:"node",index:-1}),I++}}for(let q of n)q.parentNode.removeChild(q)}},di=(y,t)=>{let e=y.length-t.length;return e>=0&&y.slice(e)===t},rn=y=>y.index!==-1,zt=()=>document.createComment(""),Tn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var Wn=133;function Kn(y,t){let{element:{content:e},parts:n}=y,i=document.createTreeWalker(e,Wn,null,!1),h=on(n),_=n[h],S=-1,I=0,j=[],Z=null;for(;i.nextNode();){S++;let q=i.currentNode;for(q.previousSibling===Z&&(Z=null),t.has(q)&&(j.push(q),Z===null&&(Z=q)),Z!==null&&I++;_!==void 0&&_.index===S;)_.index=Z!==null?-1:_.index-I,h=on(n,h),_=n[h]}j.forEach(q=>q.parentNode.removeChild(q))}var Ni=y=>{let t=y.nodeType===11?0:1,e=document.createTreeWalker(y,Wn,null,!1);for(;e.nextNode();)t++;return t},on=(y,t=-1)=>{for(let e=t+1;e<y.length;e++){let n=y[e];if(rn(n))return e}return-1};function hi(y,t,e=null){let{element:{content:n},parts:i}=y;if(e==null){n.appendChild(t);return}let h=document.createTreeWalker(n,Wn,null,!1),_=on(i),S=0,I=-1;for(;h.nextNode();)for(I++,h.currentNode===e&&(S=Ni(t),e.parentNode.insertBefore(t,e));_!==-1&&i[_].index===I;){if(S>0){for(;_!==-1;)i[_].index+=S,_=on(i,_);return}_=on(i,_)}}var Oi=new WeakMap;var Ce=y=>typeof y=="function"&&Oi.has(y);var xt={},Pn={};var de=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Vn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),h=0,_=0,S,I=i.nextNode();for(;h<n.length;){if(S=n[h],!rn(S)){this.__parts.push(void 0),h++;continue}for(;_<S.index;)_++,I.nodeName==="TEMPLATE"&&(e.push(I),i.currentNode=I.content),(I=i.nextNode())===null&&(i.currentNode=e.pop(),I=i.nextNode());if(S.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(I.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(I,S.name,S.strings,this.options));h++}return Vn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var ui=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:y=>y}),Ui=` ${Et} `,ee=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let h=this.strings[i],_=h.lastIndexOf("<!--");n=(_>-1||n)&&h.indexOf("-->",_+1)===-1;let S=Tn.exec(h);S===null?e+=h+(n?Ui:Hn):e+=h.substr(0,S.index)+S[1]+S[2]+Ve+S[3]+Et}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return ui!==void 0&&(e=ui.createHTML(e)),t.innerHTML=e,t}};var In=y=>y===null||!(typeof y=="object"||typeof y=="function"),An=y=>Array.isArray(y)||!!(y&&y[Symbol.iterator]),He=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new an(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let h=n[0].value;if(typeof h=="symbol")return String(h);if(typeof h=="string"||!An(h))return h}let i="";for(let h=0;h<e;h++){i+=t[h];let _=n[h];if(_!==void 0){let S=_.value;if(In(S)||!An(S))i+=typeof S=="string"?S:String(S);else for(let I of S)i+=typeof I=="string"?I:String(I)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},an=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==xt&&(!In(t)||t!==this.value)&&(this.value=t,Ce(t)||(this.committer.dirty=!0))}commit(){for(;Ce(this.value);){let t=this.value;this.value=xt,t(this)}this.value!==xt&&this.committer.commit()}},Ie=class y{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(zt()),this.endNode=t.appendChild(zt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=zt()),t.__insert(this.endNode=zt())}insertAfterPart(t){t.__insert(this.startNode=zt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Ce(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}let t=this.__pendingValue;t!==xt&&(In(t)?t!==this.value&&this.__commitText(t):t instanceof ee?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):An(t)?this.__commitIterable(t):t===Pn?(this.value=Pn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof de&&this.value.template===e)this.value.update(t.values);else{let n=new de(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let h of t)i=e[n],i===void 0&&(i=new y(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(h),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){Pe(this.startNode.parentNode,t.nextSibling,this.endNode)}},ln=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Ce(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}if(this.__pendingValue===xt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=xt}},cn=class extends He{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Cn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Cn=class extends an{},pi=!1;(()=>{try{let y={get capture(){return pi=!0,!1}};window.addEventListener("test",y,y),window.removeEventListener("test",y,y)}catch{}})();var dn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;Ce(this.__pendingValue);){let h=this.__pendingValue;this.__pendingValue=xt,h(this)}if(this.__pendingValue===xt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Di(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=xt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Di=y=>y&&(pi?{capture:y.capture,passive:y.passive,once:y.once}:y.capture);function Yn(y){let t=Me.get(y.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Me.set(y.type,t));let e=t.stringsArray.get(y.strings);if(e!==void 0)return e;let n=y.strings.join(Et);return e=t.keyString.get(n),e===void 0&&(e=new Ae(y,y.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(y.strings,e),e}var Me=new Map;var he=new WeakMap,Xn=(y,t,e)=>{let n=he.get(t);n===void 0&&(Pe(t,t.firstChild),he.set(t,n=new Ie(Object.assign({templateFactory:Yn},e))),n.appendInto(t)),n.setValue(y),n.commit()};var Mn=class{handleAttributeExpressions(t,e,n,i){let h=e[0];return h==="."?new cn(t,e.slice(1),n).parts:h==="@"?[new dn(t,e.slice(1),i.eventContext)]:h==="?"?[new ln(t,e.slice(1),n)]:new He(t,e,n).parts}handleTextExpression(t){return new Ie(t)}},Qn=new Mn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var A=(y,...t)=>new ee(y,t,"html",Qn);var _i=(y,t)=>`${y}--${t}`,Rn=!0;typeof window.ShadyCSS>"u"?Rn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Rn=!1);var Bi=y=>t=>{let e=_i(t.type,y),n=Me.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},Me.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let h=t.strings.join(Et);if(i=n.keyString.get(h),i===void 0){let _=t.getTemplateElement();Rn&&window.ShadyCSS.prepareTemplateDom(_,y),i=new Ae(t,_),n.keyString.set(h,i)}return n.stringsArray.set(t.strings,i),i},zi=["html","svg"],ji=y=>{zi.forEach(t=>{let e=Me.get(_i(t,y));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,h=new Set;Array.from(i.querySelectorAll("style")).forEach(_=>{h.add(_)}),Kn(n,h)})})},gi=new Set,qi=(y,t,e)=>{gi.add(y);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:h}=i;if(h===0){window.ShadyCSS.prepareTemplateStyles(n,y);return}let _=document.createElement("style");for(let j=0;j<h;j++){let Z=i[j];Z.parentNode.removeChild(Z),_.textContent+=Z.textContent}ji(y);let S=n.content;e?hi(e,_,S.firstChild):S.insertBefore(_,S.firstChild),window.ShadyCSS.prepareTemplateStyles(n,y);let I=S.querySelector("style");if(window.ShadyCSS.nativeShadow&&I!==null)t.insertBefore(I.cloneNode(!0),t.firstChild);else if(e){S.insertBefore(_,S.firstChild);let j=new Set;j.add(_),Kn(e,j)}},mi=(y,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=he.has(t),h=Rn&&t.nodeType===11&&!!t.host,_=h&&!gi.has(n),S=_?document.createDocumentFragment():t;if(Xn(y,S,Object.assign({templateFactory:Bi(n)},e)),_){let I=he.get(S);he.delete(S);let j=I.value instanceof de?I.value.template:void 0;qi(n,S,j),Pe(t,t.firstChild),t.appendChild(S),he.set(t,I)}!i&&h&&window.ShadyCSS.styleElement(t.host)};var yi;window.JSCompiler_renameProperty=(y,t)=>y;var ii={toAttribute(y,t){switch(t){case Boolean:return y?"":null;case Object:case Array:return y==null?y:JSON.stringify(y)}return y},fromAttribute(y,t){switch(t){case Boolean:return y!==null;case Number:return y===null?null:Number(y);case Object:case Array:return JSON.parse(y)}return y}},bi=(y,t)=>t!==y&&(t===t||y===y),Jn={attribute:!0,type:String,converter:ii,reflect:!1,hasChanged:bi},Zn=1,ti=4,ei=8,ni=16,si="finalized",We=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Jn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let h=this[t];this[e]=i,this.requestUpdateInternal(t,h,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Jn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(si)||t.finalize(),this[si]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=bi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||ii,h=typeof i=="function"?i:i.fromAttribute;return h?h(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||ii.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Jn){let i=this.constructor,h=i._attributeNameForProperty(t,n);if(h!==void 0){let _=i._propertyValueToAttribute(e,n);if(_===void 0)return;this._updateState=this._updateState|ei,_==null?this.removeAttribute(h):this.setAttribute(h,_),this._updateState=this._updateState&~ei}}_attributeToProperty(t,e){if(this._updateState&ei)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let h=n.getPropertyOptions(i);this._updateState=this._updateState|ni,this[i]=n._propertyValueFromAttribute(e,h),this._updateState=this._updateState&~ni}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let h=this.constructor;n=n||h.getPropertyOptions(t),h._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&ni)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ti;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ti}get hasUpdated(){return this._updateState&Zn}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&Zn||(this._updateState=this._updateState|Zn,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ti}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};yi=si;We[yi]=!0;var vi=Element.prototype,qs=vi.msMatchesSelector||vi.webkitMatchesSelector;var $n=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ri=Symbol(),hn=class{constructor(t,e){if(e!==ri)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&($n?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},xi=y=>new hn(String(y),ri),Gi=y=>{if(y instanceof hn)return y.cssText;if(typeof y=="number")return y;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${y}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Si=(y,...t)=>{let e=t.reduce((n,i,h)=>n+Gi(i)+y[h+1],y[0]);return new hn(e,ri)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var wi={},Re=class extends We{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(h,_)=>h.reduceRight((S,I)=>Array.isArray(I)?e(I,S):(S.add(I),S),_),n=e(t,new Set),i=[];n.forEach(h=>i.unshift(h)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!$n){let n=Array.prototype.slice.call(e.cssRules).reduce((i,h)=>i+h.cssText,"");return xi(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):$n?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==wi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return wi}};Re.finalized=!0;Re.render=mi;Re.shadowRootOptions={mode:"open"};var F=(()=>{function ie(s,c){let d=[],r=0;for(;r<s.length;){if(!s[r]){r++;continue}let o=r,u=r+1;for(;u<s.length&&u-o<=c+1;)s[u]&&(o=u),u++;d.push([r,o]),r=o+1}return d}function un(s,c,d){let r=0;for(let g of s)g&&r++;if(!(d>0)||r*2<s.length)return null;let o=ie(s,3).filter(g=>(g[1]-g[0]+1)*d>=60),u=[];for(let g=0;g+1<o.length;g++){let w=o[g],T=o[g+1],R=c+(w[1]+1)*d,k=c+T[0]*d,P=0;for(let N=w[1]+1;N<T[0];N++)s[N]&&P++;k-R>=150&&k-R<=800&&P*2<T[0]-w[1]-1&&u.push([R,k])}return u}function ue(s,c,d){let r=new Array(s.length).fill(!1);for(let o=0;o<s.length;o++){if(!d[o])continue;let u=[];for(let g=Math.max(0,o-2);g<=Math.min(s.length-1,o+2);g++)d[g]&&u.push(s[g]);u.sort((g,w)=>g-w),r[o]=u[u.length>>1]<.5*c}return r}function $e(s){let c=new Array(s.length).fill(!1);for(let d of ie(s,0))if(d[1]-d[0]+1>=5)for(let r=d[0];r<=d[1];r++)c[r]=!0;return c}function Ne(s,c,d,r,o){let u=$e(s),g=(P,N)=>{if(P<0||N>u.length)return!1;let W=0;for(let ut=P;ut<N;ut++)u[ut]||W++;return W>=8},w=P=>{let N=(P[1]+1-P[0])*c;return g(P[0]-15,P[0])&&g(P[1]+1,P[1]+1+15)&&N>=150&&N<=1200},T=ie(u,7);if(!d||!r)return T.filter(w);let R=o?T.filter(P=>P[1]-P[0]+1>=10):T,k=[];for(let P of Dn(R,d,r,c)){let N=R.filter(W=>W[0]>=P[0]&&W[1]<=P[1]);if(w(P)&&(!o||N.length===1||N.some(w)))k.push(P);else for(let W of N)w(W)&&k.push([W[0],W[1]])}return k}function Dn(s,c,d,r){let o=[];for(let u of s){let g=o[o.length-1];g&&(u[1]+1-g[0])*r<=1200&&Fn(g[1]+1,u[0],c,d)?g[1]=u[1]:o.push([u[0],u[1]])}return o}function Fn(s,c,d,r){let o=0;for(let u=s;u<c;u++)(d[u]||r[u])&&o++;return c-s<=29&&o>=c-s-7&&pn(d,s,c)<=10&&pn(r,s,c)<=12}function pn(s,c,d){let r=0,o=0;for(let u=c;u<d;u++)r=s[u]?r+1:0,o=Math.max(o,r);return o}function fn(s,c,d,r){let o=s,u=r?s.map((k,P)=>!k&&r[P]):null,g=r?s.map((k,P)=>k&&!r[P]):null,w=Ne(o,d,g,u,!0);if(r){o=new Array(s.length).fill(!1);let k=new Array(s.length).fill(!1);for(let P of w)for(let N=P[0];N<=P[1];N++)o[N]=s[N]&&r[N],k[N]=s[N]&&!r[N];w=Ne(o,d,k,u)}let T=$e(o),R=r?zn(s,r,w,c,d):[];return w.map(k=>{let P=ie(T.slice(k[0],k[1]+1),0),N=_n(r?gn(P,k[0],s,r):P);return[c+(k[0]+N[0])*d,c+(k[0]+N[1]+1)*d]}).concat(R)}function _n(s){let c=0,d=s.length-1;for(;d>c&&s[d][1]-s[d][0]+1<10;)d--;for(;c<d&&s[c][1]-s[c][0]+1<10;)c++;return[s[c][0],s[d][1]]}function gn(s,c,d,r){let o=[];for(let u of s){let g=o[o.length-1];g&&!Bn(c+g[1]+1,c+u[0],d,r)?g[1]=u[1]:o.push([u[0],u[1]])}return o}function Bn(s,c,d,r){let o=0;for(let u=s;u<c;u++)if(!d[u]&&!r[u]||(o=r[u]?0:o+1,o>=5))return!0;return!1}function zn(s,c,d,r,o){let u=$e(s),g=(T,R)=>{if(T<0||R>u.length)return!1;let k=0;for(let P=T;P<R;P++)u[P]||k++;return k>=12},w=[];for(let T of Ne(c,o)){if(d.some(W=>W[0]<=T[1]&&T[0]<=W[1]))continue;let R=0;for(let W=T[0];W<=T[1];W++)s[W]&&R++;if(R<.5*(T[1]-T[0]+1))continue;let k=-1,P=-1;for(let W=T[0];W<=T[1];W++)u[W]&&(k<0&&(k=W),P=W+1);if(k<0||(P-k)*o<150||!g(k-15,k)||!g(P,P+15))continue;let N=_n(gn(ie(u.slice(T[0],T[1]+1),0),T[0],s,c));w.push([r+(T[0]+N[0])*o,r+(T[0]+N[1]+1)*o])}return w}function mn(s,c){if(s===null)return c||[];if(c===null)return s;let d=[];for(let r of s)for(let o of c){let u=Math.max(r[0],o[0]),g=Math.min(r[1],o[1]);g-u<60||d.push([Math.abs(r[0]-o[0])<=90?o[0]:u,Math.abs(r[1]-o[1])<=90?o[1]:g])}return d}function yn(s,c,d){let r=Math.floor(c*.22),o=Math.floor(d*.22),u=r-1,g=o-1,w=u*g,T=[[0,0],[c-r,0],[0,d-o],[c-r,d-o]],R=T.map(()=>new Uint8Array(w>0?s*w:0)),k=new Array(s).fill(!1),P=-1;function N(O,tt){if(!(w<=0||O<0||O>=s||tt.length<c*d)){for(let K=0;K<T.length;K++){let nt=T[K][0],Q=T[K][1],rt=R[K],it=O*w;for(let J=0;J<g;J++){let st=(Q+J)*c+nt;for(let Bt=0;Bt<u;Bt++){let ce=tt[st];rt[it++]=Math.min(255,Math.abs(tt[st+1]-ce)+Math.abs(tt[st+c]-ce)),st++}}}k[O]=!0}}function W(O,tt,K){let nt=R[O],Q=new Uint8Array(w);for(let st=0;st<w;st++){K.fill(0);for(let En of tt)K[nt[En*w+st]]++;let Bt=0,ce=0;for(;Bt+K[ce]<=tt.length>>1;)Bt+=K[ce++];Q[st]=ce}let rt=Math.max(1,Array.from(Q).sort((st,Bt)=>st-Bt)[Math.floor(w*.92)]),it=[],J=0;for(let st=0;st<w;st++)Q[st]>=rt&&(it.push(st),J+=Q[st]);return it.length===0?null:{corner:O,median:Q,mask:it,strength:J/it.length,whole:J}}function ut(O,tt,K,nt){let Q=null;for(let rt=O;rt<tt;rt++){let it=W(rt,K,nt);it!==null&&(Q===null||it.strength>Q.strength)&&(Q=it)}return Q}function ke(O,tt){let K=R[O.corner],nt=new Float64Array(s),Q=[];for(let rt of tt){let it=rt*w,J=0;for(let st of O.mask)J+=Math.min(K[it+st],O.median[st]);nt[rt]=J/O.whole,Q.push(nt[rt])}return Q.sort((rt,it)=>rt-it),O.score=nt,O.usual=Q[Q.length>>1],O}function qe(){let O=[];for(let J=0;J<s;J++)k[J]&&O.push(J);if(w<=0||O.length<30)return null;let tt=new Int32Array(256),K=J=>J!==null&&J.strength>=25?J:null,nt=J=>J!==null&&J.strength>=30?J:null,Q=ut(2,R.length,O,tt),rt=P<0?K(ut(0,2,O,tt)):P<2?W(P,O,tt):null,it=rt!==null?rt:P<0?K(Q):W(P,O,tt);return it===null?null:(P=it.corner,ke(it,O),it.lower=rt!==null&&nt(Q)!==null?ke(Q,O):null,it)}function Ee(O){let tt=T[O.corner][0],K=T[O.corner][1];return{width:c,points:O.mask.map(nt=>(K+Math.floor(nt/u))*c+tt+nt%u),pattern:O.mask.map(nt=>O.median[nt]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?Ee(O.lower):null,channel:O.corner<2}}function nn(){let O=qe();return O===null?null:Ee(O)}function Ge(){let O=qe();return O===null?null:ue(O.score,O.usual,k)}function kn(){let O=qe();if(O===null)return null;let tt=ue(O.score,O.usual,k),K=O.lower;return{strong:en(Ee(O)),each:k.map((nt,Q)=>nt?[O.score[Q]/O.usual,K?K.score[Q]/K.usual:null,tt[Q]]:null)}}return{add:N,logo:nn,gone:Ge,pictures:kn,breaks:(O,tt)=>{let K=qe();if(K===null)return null;let nt=K.lower?ue(K.lower.score,K.lower.usual,k):null;return fn(ue(K.score,K.usual,k),O,tt,nt)}}}function jn(s){return s.lower?Object.assign({},s,{lower:null}):s}function qn(s,c,d){let r=0;for(let o of c)bn(s,o)>=.5*s.usual&&r++;return r>=d*c.length}function bn(s,c){let d=0;for(let r=0;r<s.points.length;r++){let o=s.points[r],u=c[o];d+=Math.min(Math.abs(c[o+1]-u)+Math.abs(c[o+s.width]-u),s.pattern[r])}return d/s.whole}function Ke(s){let c=String(s).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of c){let r;try{r=atob(d)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let o=u=>{if(u<0||u>=r.length)throw new RangeError("short");return r.charCodeAt(u)};try{if(o(13)===5&&!(o(18)&128))return(o(19)&128)!==0;for(let u=16;u+4<=r.length;u++){if(r.substr(u,4)!=="CUEI"||o(u-2)!==2)continue;let g=u+8;if(o(g)&128)continue;g++;let w=o(g);g++,w&128||(g+=1+6*o(g)),w&64&&(g+=5),g+=2+o(g+1);let T=o(g);if([34,48,50,52,54].indexOf(T)>=0)return!0;if([35,49,51,53,55].indexOf(T)>=0)return!1}}catch{return null}return null}return null}function ft(s){let c=[];if(s.some(d=>d.signalled))for(let d of s)for(let r of d.marks){if(!r.opens)continue;let o=null;if(r.duration!==null)o=r.at+r.duration;else{let u=d.marks.filter(g=>g.at>r.at).map(g=>g.at);o=u.length>0?Math.min.apply(null,u):d.end}o!==null&&o>r.at&&c.push([r.at,o])}else{let d=r=>r.end-r.start;for(let r=1;r+1<s.length;r++){let o=s[r-1],u=s[r],g=s[r+1];if(o.end===null||u.end===null||g.end===null)continue;d(u)<10&&d(o)>=60&&d(o)<=420&&d(g)>=60&&d(g)<=420&&c.push([o.start,g.end])}if(c.length>0)for(let r=1;r+1<s.length;r++){let o=s[r-1],u=s[r],g=s[r+1];if(o.end===null||u.end===null)continue;d(u)>=60&&d(u)<=420&&d(o)>420&&(g.end===null||d(g)>420)&&c.push([u.start,u.end])}}return Tt(c,10)}function Tt(s,c){let d=[];for(let r of s.slice().sort((o,u)=>o[0]-u[0])){let o=d[d.length-1];o&&r[0]-o[1]<=c?o[1]=Math.max(o[1],r[1]):d.push([r[0],r[1]])}return d}let G={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},pe=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},G),fe=10,Ct=20,lt=.2,_e=6,It=90,wt=60,Mt=100,Oe=3,Rt=.25,bt=.7,Gt=5,Vt=40,Ht=2,ge=24,vn=3,$t=2,se=.4,Ye=16,Wt=32,me=60,Nt=2,ye=5,et=.5,Le=.09,Ue=.05,Kt=1,re=10,Xe=90,_t=2,Pt=4,kt=180,De=20,Qe=24,Ot=4,be=3,At=.5,Lt=65536,Yt=1e4;function oe(s,c){return String.fromCharCode(s[c+4],s[c+5],s[c+6],s[c+7])}function Fe(s){let c=new DataView(s.buffer,s.byteOffset,s.byteLength),d=0;for(;s.length-d>=8;){let r=c.getUint32(d);if(r<8||d+r>Lt)return null;if(oe(s,d)==="moof")return d+r;d+=r}return null}function vt(s,c,d,r){let o=[],u=d;for(;r-u>=8;){let g=c.getUint32(u);if(g<8||g>r-u)break;o.push({type:oe(s,u),from:u+8,to:u+g}),u+=g}return o}function Xt(s){let c=Fe(s);if(c===null||c>s.length)return null;let d=new DataView(s.buffer,s.byteOffset,s.byteLength),r=vt(s,d,0,c).pop();if(!r||r.type!=="moof")return null;let o=vt(s,d,r.from,r.to).filter(w=>w.type==="traf")[0];if(!o)return null;let u=[],g=-1;for(let w of vt(s,d,o.from,o.to)){if(w.type!=="tfhd"&&w.type!=="trun")continue;let T=w.from;if(w.to-T<8)return null;let R=d.getUint32(T)&16777215;if(w.type==="tfhd"){let k=T+8;if(R&1&&(k+=8),R&2&&(k+=4),R&8&&(k+=4),R&16){if(k+4>w.to)return null;g=d.getUint32(k)}}else{let k=d.getUint32(T+4),P=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,N=T+8+(R&1?4:0)+(R&4?4:0);if(k>Yt||N+k*P>w.to||!(R&512)&&g<0)return null;for(let W=0;W<k;W++)u.push(R&512?d.getUint32(N+(R&256?4:0)):g),N+=P}}return u}function ve(s,c,d,r){let o=[],u=0,g=0;for(let w=0;w<s.length;w++){let T=s[w];if(T>=0&&T<r.tiny){u++,g+=T;continue}u>=fe&&u<=Ct&&g<=r.mean*u&&T>r.key&&o.push(c+w*d),u=0,g=0}return o}function Je(s){let c=[];for(let r of s.slice().sort((o,u)=>o-u)){let o=c[c.length-1];o&&r-o[o.length-1]<=lt||(o&&r-o[o.length-1]<=wt?o.push(r):c.push([r]))}let d=[];for(let r=0;r<c.length;r++){let o=c[r],u=c[r+1],g=d[d.length-1];g&&!(g.length>=Oe&&o[0]-g[g.length-1]<=Mt)&&(g=null),g&&o.length>=Oe?g.push(...o):g&&u&&u.length>=Oe&&u[0]-o[o.length-1]<=Mt?(g.push(...o,...u),r++):d.push(o)}return d.filter(r=>r.length>=_e&&r[r.length-1]-r[0]>=It).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function ae(s,c){let d=c.filter(r=>r[0]<s[1]&&r[1]>s[1])[0];return d?[s[0],d[1]]:s}function xe(s,c){let d=c.filter(r=>r.first!==void 0&&r[0]<s[1]&&r[1]>s[0]).map(r=>r.first);return d.length>0?Math.max(s[0],Math.min.apply(null,d)):s[0]}function gt(s,c){return c.filter(d=>d[0]<s[1]&&d[1]>s[1]).reduce((d,r)=>Math.max(d,r[1]),s[1])}function Qt(s,c,d){let r=d>0?c:c-Gt+1;if(r<0||r+Gt>s.length)return null;let o=s.slice(r,r+Gt);if(o.some(g=>g[1]===null))return null;let u=g=>g[2]===null||d>0&&g[2]<.5?g[1]:(g[1]+g[2])/2;return u(s[c])>=.5&&o.map(u).sort((g,w)=>g-w)[Gt>>1]>=bt}function Ut(s,c){let d=c.filter(R=>R[1]!==null&&R[0]>=s[0]&&R[0]<=s[1]),r=d.filter(R=>R[3]).map(R=>R[0]-s[0]).concat([1/0])[0],o=null;for(let R=c.findIndex(k=>k[0]>=s[0])-1;R>=0;R--){let k=Qt(c,R,-1);if(k===null)break;if(k){o=c[R+1][0];break}}let u=null,g=c.findIndex(R=>R[0]>s[0]),w=c.findIndex(R=>R[0]>s[1]),T=w>0?Qt(c,w,1):null;for(;T===!1;)T=Qt(c,++w,1);if(T){let R=P=>P[2]===null?P[1]:Math.max(P[1],P[2]),k=P=>P>g&&c[P][1]!==null&&R(c[P])>=se;for(;;){if(k(w-1)){w--;continue}let P=0;for(let N=2;N<=$t+2&&P===0;N++)w-N<=g||c.slice(w-N,w).some(W=>W[1]===null)||(R(c[w-N])>=(N>$t+1?bt:.5)||N<=$t+1&&k(w-N)&&k(w-N-1)&&c[w][0]-c[w-N-1][0]<=Ye)&&(P=N);if(P===0)break;w-=P}c[w-1][1]!==null&&(u=c[w-1][0])}return{from:o,to:u,gone:d.filter(R=>R[3]).length/Math.max(1,d.length),seen:d.length,away:r}}function Be(s){let c=[];for(let d of s.slice().sort((r,o)=>r-o))(c.length===0||d-c[c.length-1]>lt)&&c.push(d);return c}function Jt(s){for(let c of[1,2]){let d=s-c*et,r=Math.round(d/ye),o=d-r*ye;if(r>=c&&r*ye<=c*Wt&&o>=-Le&&o<=Ue)return!0}return!1}function ze(s,c,d,r){let o=s[c][0],u=s[d][0],g=-1;for(;g+1<r.length&&r[g+1]<=o+Kt;)g++;let w=r.findIndex(k=>k>u+re);if(g<0||w<0||!r.some(k=>k>o+re&&k<u+Kt))return!1;for(let k=g+1;k<=w;k++)if(!Jt(r[k]-r[k-1]))return!1;let T=null,R=u;for(let k=d+1;k<s.length&&s[k][1]!==null&&s[k][3];k++)T===null&&(T=s[k][0]),R=s[k][0];return T!==null&&R-u>=me&&r.filter(k=>k>T+re&&k<=R+Kt).length>=Nt}function Se(s,c,d,r){let o=s.filter(k=>k[0]>=c&&k[0]<=d),u=Be(r),g=0,w=null,T=null,R=()=>{w!==null&&o[T][0]-o[w][0]>g&&!ze(o,w,T,u)&&(g=o[T][0]-o[w][0]),w=null};return o.forEach((k,P)=>{k[1]!==null&&(k[3]?R():(w===null&&(w=P),T=P))}),R(),g}function Dt(s,c,d,r,o,u){let g=[];for(let w of s){let T=u&&d!==null?Ut(w,d):null,R=T===null?null:o&&T.from!==null?T.from:w[0],k=T===null?null:we(T,r,o);if(T!==null&&te(T)&&k!==null&&k>R)Se(d,R,k,[])<=Wt&&g.push(Object.assign([w[0],w[1]],{first:w.first,from:R,to:k}));else{if(T!==null&&te(T)&&k!==null)continue;c.some(P=>P[0]<=w[0]&&w[1]<=P[1])&&g.push(w)}}return g}function Ft(s,c,d,r,o=[]){if(!r)return s;let u=Ut(s,c),g=we(u,d,!1);if(g===null)return s;let w=()=>g>s[0]&&Se(c,s[0],g,o)<=Wt,T=Object.assign([s[0],g],{first:s.first,placed:!0});return te(u)?w()?T:null:Ze(s,u,c,g,o)&&w()?T:s}function Ze(s,c,d,r,o){if(c.gone<Rt)return!1;let u=d.filter(k=>k[0]>=s[0]&&k[0]<=r),g=u.findIndex(k=>k[1]!==null&&k[3]);if(g<1)return!1;let w=Be(o),T=w.findIndex(k=>Math.abs(k-s.first)<=lt),R=w.findIndex(k=>k>u[g-1][0]+re);if(T<0||R-T<vn)return!1;for(let k=T+1;k<=R;k++)if(!Jt(w[k]-w[k-1]))return!1;return!0}function je(s,c,d,r){let o=[],u=null,g=0,w=!1;for(let P=0;P<c.length;P++){let N=c[P];N[1]!==null&&N[3]?(u===null?(u=[N[0],N[0]],w=P>0&&c[P-1][1]!==null&&!c[P-1][3]):u[1]=N[0],g=0):u!==null&&++g>_t&&(w&&o.push(u),u=null,g=0)}u!==null&&w&&o.push(u);let T=s.slice().sort((P,N)=>P-N),R=(P,N)=>N.some(W=>P.first<W[1]&&P[1]>W.first),k=[];for(let P of o){if(P[1]-P[0]<Xe||P[1]-P[0]>1200)continue;let N=[];for(let ut of T)ut<=P[0]-d||ut>P[1]+De||(N.length===0||ut-N[N.length-1]>lt)&&N.push(ut);if(N.length<Pt||N.some((ut,ke)=>ke>0&&ut-N[ke-1]>kt))continue;let W=Object.assign([N[1],N[N.length-2]],{first:N[0]});!R(W,r)&&!R(W,k)&&k.push(W)}return k}function tn(s,c,d,r,o){let u=o?je(c,d,r,s).map(g=>Ft(g,d,r,!0,c)).filter(g=>g!==null&&g.placed):[];return s.map(g=>Ft(g,d,r,o,c)).filter(g=>g!==null).concat(u)}function xn(s,c){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(s)||s.indexOf("<![CDATA[")!==-1)return null;let d=[],r=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,o=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=r.exec(s))!==null;){if(u[1].slice(-1)==="/")continue;o.lastIndex=r.lastIndex;let g=o.exec(s);if(g===null)return null;let w=s.slice(r.lastIndex,g.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(w!==""){let T=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(T===null)return null;d.push([c+Number(T[1])*3600+Number(T[2])*60+Number(T[3]),w])}r.lastIndex=o.lastIndex}return d}function Sn(s,c){let d=c,r=[];for(let o of s)if(!(o.time+o.duration<=d)){if(!Array.isArray(o.cues)||!(o.duration>0)||!(o.time<=d+At)||o.cues.some(u=>!(u[0]>=o.time-At&&u[0]<=o.time+o.duration+At)))break;for(let u of o.cues)r.push(u);d=o.time+o.duration}return r.sort((o,u)=>o[0]-u[0]||o[1].length-u[1].length),{until:d,each:r}}function wn(s){for(let c=1;c<s.length;c++){let d=s[c-1],r=s[c];if(d[1].length>=Ot&&r[1].length>d[1].length&&r[1].indexOf(d[1])===0&&r[0]-d[0]<=be)return d[0]}return null}function Zt(s,c,d,r){if(!d)return null;let o=Ut(Object.assign([s,s],{first:s}),c).to;if(o===null)return null;let u=o;if(r!==null){let g=Sn(r===void 0?[]:r,s);if(!(g.until>=o+be))return null;let w=wn(g.each.filter(T=>T[0]>=s));w!==null&&w<o&&(u=w)}return u-Qe>s?u-Qe:null}function te(s){return s.seen>0&&s.gone>=Rt&&s.away<=ge}function we(s,c,d){return s.to===null?null:s.to-(d?0:Ht*c)}function en(s){return s.channel&&s.strength>=Vt}function le(s,c){let d=[],r=[];for(let o of s.concat([[1/0,null,null,!1]])){if(o[1]!==null&&o[3]){r.push(o[0]);continue}r.length>=c&&d.push([r[0],r[r.length-1]]),r=[]}return d}return{runs:ie,captionBreaks:un,gone:ue,solid:$e,logoBreaks:fn,combine:mn,track:yn,score:bn,alone:jn,seenIn:qn,opens:Ke,markedBreaks:ft,merge:Tt,moofEnd:Fe,frameSizes:Xt,separatorEnds:ve,separatedBreaks:Je,reachSeparated:ae,offeredFrom:xe,askedEnd:gt,placed:Ut,recordingSeparated:Dt,livePlaced:Ft,awaySeparated:je,liveSeparated:tn,tail:Zt,cues:xn,captions:Sn,typed:wn,away:le,BLACKS:G,PLAYED:pe,SEP_WIDE_GAP_S:Mt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function ki(y){let St=F.LOGO_MAX_S+160,yt=St+120,ht=3,ai=2e4,li=400,On=4096,jt=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),Ln=6,Un=2,qt=480,ie=20,un=8,ue=20,$e=64,Ne=5,Dn=1,Fn=8,pn=60,fn=4,_n=3e4,gn=4e3,Bn=60,zn=F.LOGO_MAX_S,mn=150,yn=1e4,jn=5*60*1e3,qn=10,bn=2,Ke=2e4,ft=240,Tt=135,G=0,pe=null,fe=!1,Ct=null,lt=null,_e=[],It=[],wt="none",Mt=null,Oe=null,Rt=!1,bt=!1,Gt=[],Vt=new Map,Ht=new Map,ge=[],vn=0,$t=new Map,se=[],Ye=0,Wt="none",me=[],Nt=null,ye=[],et=null,Le="none",Ue=-1/0,Kt=0,re=new Map,Xe=null,_t=new Map,Pt=new Map,kt=new Map,De=0,Qe=0,Ot=null,be=!1,At=null,Lt=!1,Yt="none",oe=[],Fe=0,vt=new Map,Xt=new Map,ve=[],Je=[],ae=0,xe="",gt=!1,Qt=[],Ut=[],Be=-1/0,Jt=[],ze=0,Se=new Map,Dt=[],Ft=null,Ze=0,je=[],tn=0;function xn(a){let l=String(a).indexOf("?");return l<0?String(a):String(a).slice(0,l)}function Sn(a,l){try{let f=a&&a.contentId,m=!!y.isLive(),p=f?xn(f):null;Ct=f||null;let v=l&&l.live_thumbnails_url;lt=m&&typeof v=="string"&&v.indexOf("https://")===0?v.replace(/\/+$/,""):null;let b=l&&l.tail_thumbnails_url;bt=lt===null&&m&&typeof b=="string"&&b.indexOf("https://")===0,bt&&(lt=b.replace(/\/+$/,"")),Lt=m&&!!(l&&l.separated_breaks===!0);let x=!m&&!!(l&&l.recording)&&p!==null;if(Oe=x?wn(l.sheets):null,Rt=(x||Lt)&&l.placed_breaks===!0,p!==null&&p===pe&&m===fe){x&&/^error/.test(wt)&&(Mt={url:Ct,name:pe,mine:G});return}G++,pe=p,fe=m,Ot=null,be=y.show(!1),_e=[],It=[],wt=x?"waiting":"none",se=[],Ye=0,Wt="none",me=[],Nt=null,ye=[],Gt=[],Vt=new Map,Ht=new Map,ge=[],et=null,Le="none",Ue=-1/0,Kt=0,Xe=null,_t=new Map,Pt=new Map,kt=new Map,Yt=Lt?"waiting":"none",oe=[],Fe=0,vt=new Map,Xt=new Map,ve=[],Je=[],ae=0,xe="",gt=!1,Qt=[],Ut=[],Be=-1/0,Jt=[],ze=0,Se=new Map,Dt=[],Ft=null,Ze=0,je=[],tn=0,Mt=x?{url:Ct,name:pe,mine:G}:null,vn=0}catch{wt="error"}}function wn(a){if(!a||typeof a!="object")return null;let{interval:l,first:f,last:m,across:p,urls:v}=a,b=x=>Number.isInteger(x)&&x>=0;return!(typeof l=="number"&&l>0&&l<=600)||!b(f)||!b(m)||f>m||!Number.isInteger(p)||p<1||p>100||!Array.isArray(v)||v.length===0||v.length>mn||!v.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:l,first:f,last:m,across:p,urls:v.slice()}}function Zt(a,l,f){let m=new Array(a.length),p=0,v=async()=>{for(;p<a.length;){let x=p++;m[x]=await f(a[x],x)}},b=[];for(let x=0;x<Math.min(l,a.length);x++)b.push(v());return Promise.all(b).then(()=>m)}async function te(a){let l=new AbortController,f=setTimeout(()=>l.abort(),Ke);try{let m=await fetch(a,{credentials:"omit",signal:l.signal});if(!m.ok)throw new Error("http "+m.status);return await m.text()}finally{clearTimeout(f)}}function we(a,l,f){return new Promise(m=>{let p=new Image,v=setTimeout(()=>{p.onload=null,p.onerror=null,m(null)},Ke);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(v);try{At===null&&(At=document.createElement("canvas")),(At.width!==l||At.height!==f)&&(At.width=l,At.height=f);let b=At.getContext("2d",{willReadFrequently:!0});b.drawImage(p,0,0,l,f),m(b.getImageData(0,0,l,f).data)}catch{m(null)}},p.onerror=()=>{clearTimeout(v),m(null)},p.src=a})}function en(a,l,f){let m=new Uint8Array(ft*Tt),p=0;for(let v=0;v<Tt;v++){let b=(v*l+f)*4;for(let x=0;x<ft;x++)m[p++]=a[b]*77+a[b+1]*150+a[b+2]*29>>8,b+=4}return m}function le(a){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function s(a,l){let f=[];for(let m=a.firstElementChild;m;m=m.nextElementSibling)m.localName===l&&f.push(m);return f}function c(a,l){let f=s(a,"BaseURL")[0];return f&&f.textContent?new URL(f.textContent.trim(),l).href:l}function d(a,l,f,m){let p=m||s(a,"Representation")[0];if(!p)return[];let v=s(a,"SegmentTemplate")[0]||s(p,"SegmentTemplate")[0],b=v&&v.getAttribute("media");if(!b)return[];let x=Number(v.getAttribute("timescale")||1),E=Number(v.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(b))return[];let C=(L,U,B)=>L.replace(new RegExp("\\$"+U+"(?:%0(\\d{1,2})d)?\\$","g"),(X,ot)=>ot?String(B).padStart(Number(ot),"0"):String(B)),$=(L,U)=>new URL(C(C(b.split("$RepresentationID$").join(p.getAttribute("id")),"Time",L),"Number",U),l).href,z=[],V=s(v,"SegmentTimeline")[0];if(V){let L=0,U=Number(v.getAttribute("startNumber")||1),B=s(V,"S");for(let X=0;X<B.length;X++){let ot=B[X];ot.getAttribute("t")!==null&&(L=Number(ot.getAttribute("t")));let mt=Number(ot.getAttribute("d")),Te=Number(ot.getAttribute("r")||0);if(!(mt>0))return[];if(Te<0){let sn=X+1<B.length?B[X+1].getAttribute("t"):null,$i=sn!==null?Number(sn):f*x+E;Te=Math.ceil(($i-L)/mt)-1}if(!(Te>=0))return[];for(let sn=0;sn<=Te;sn++)if(z.push({time:(L-E)/x,duration:mt/x,url:$(L,U)}),L+=mt,U++,z.length>yn)return[]}return z}let M=Number(v.getAttribute("duration"))/x,D=Number(v.getAttribute("startNumber")||1);if(!(M>0))return[];let H=0;v.getAttribute("eptDelta")!==null?H=Number(v.getAttribute("eptDelta"))/x:H=(D-1)*M-E/x,H<0&&-H<M||(H=0);let Y=v.getAttribute("endNumber")!==null?Number(v.getAttribute("endNumber")):D+Math.ceil((f-H)/M)-1;if(!(Y>=D)||Y-D+1>yn)return[];for(let L=D;L<=Y;L++)z.push({time:(L-D)*M+H,duration:M,url:$("",L)});return z}function r(a){for(let l of s(a,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let f=s(l,"Representation")[0],m=s(l,"SegmentTemplate")[0]||f&&s(f,"SegmentTemplate")[0];if(!m)continue;let p=Number(m.getAttribute("presentationTimeOffset")||0)/Number(m.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function o(a,l){if(a.length===0)return null;let f=/<p\b[^>]*>([\s\S]*?)<\/p>/g,m=0,p=await Zt(a,4,async v=>{if(l!==G)return!0;try{let b=await te(v.url).catch(()=>te(v.url)),x;for(f.lastIndex=0;(x=f.exec(b))!==null;)if(x[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return m++,!0}});if(l!==G)throw new Error("superseded");if(m*20>p.length)throw new Error("captions unread");return F.captionBreaks(p,a[0].time,a[0].duration)}async function u(a,l,f,m,p,v,b){if(a.length===0||a.length>mn||f!==1||!(l>0))return null;let x=l,E=a[0].duration/x,C=F.track(a.length*x,ft,Tt),$=async U=>(await Zt(U,1,async X=>{if(p!==G)return!1;let ot=await we(a[X].url,l*ft,Tt);if(ot===null&&p===G&&(ot=await we(a[X].url,l*ft,Tt)),ot===null)return!1;for(let mt=0;mt<x;mt++)v(X*x+mt)&&C.add(X*x+mt,en(ot,l*ft,mt*ft));return!0})).every(X=>X),z=a.map((U,B)=>B).filter(U=>Array.from({length:x},(B,X)=>U*x+X).some(v));if(!await $(b?z:z.filter(U=>U%2===0)))throw new Error("thumbnails unread");let V=C.gone();if(V===null)return null;let M=U=>{if(U<0||U>=a.length)return!1;for(let B=U*x;B<(U+1)*x;B++)if(V[B])return!0;return!1};if(!b&&!await $(z.filter(U=>U%2===1&&(M(U-1)||M(U+1)))))throw new Error("thumbnails unread");let D=C.pictures();if(D===null)return null;let H=[];D.each.forEach((U,B)=>{let X=a[0].time+B*E;X>=0&&X<=m&&H.push(U===null?[X,null,null,!1]:[X,U[0],U[1],U[2]])});let Y=Math.max(0,E-4);return{breaks:(C.breaks(a[0].time,E)||[]).map(U=>[U[0],U[1]-Y]).filter(U=>U[1]>U[0]),pictures:H,step:E,strong:D.strong}}async function g(a,l,f){if($t.has(l)){let m=$t.get(l);_e=m.breaks,It=m.blacks===null?[]:T(m),wt="known",m.blacks===null&&await w(m,f);return}wt="searching";try{let m=new DOMParser().parseFromString(await te(a),"application/xml").documentElement,p=m?s(m,"Period"):[],v=m?le(m.getAttribute("mediaPresentationDuration")):NaN;if(m&&(m.getAttribute("type")==="dynamic"||!(v>0)))throw new Error("not whole yet");if(!m||p.length!==1){f===G&&(wt="not a recording");return}let b=c(p[0],c(m,a)),x=null,E=null,C=!1;for(let D of s(p[0],"AdaptationSet")){let H=s(D,"Representation")[0],Y=D.getAttribute("mimeType")||H&&H.getAttribute("mimeType")||"",L=D.getAttribute("contentType")||Y.split("/")[0];if(L==="text"&&x===null)x=await o(d(D,b,v),f);else if(L==="image"&&!C){C=!0;let U=s(D,"EssentialProperty").concat(H?s(H,"EssentialProperty"):[]).filter(X=>/thumbnail_tile$/.test(X.getAttribute("schemeIdUri")||""))[0],B=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");B&&(E=await u(d(D,b,v),Number(B[1]),Number(B[2]),v,f,()=>!0,Rt))}if(f!==G)return}let $=C?null:Oe;if($!==null){let D=r(p[0]),H=$.urls.map((Y,L)=>({time:L*$.across*$.interval-D,duration:$.across*$.interval,url:Y}));if(E=await u(H,$.across,1,v,f,Y=>Y>=$.first&&Y<=$.last,!0),f!==G)return}let z=E===null?null:E.breaks,V=F.combine(x,z).filter(D=>D[0]>0&&D[1]<v),M={breaks:V,blacks:null,pictures:E&&E.pictures,step:E&&E.step,strong:!!E&&E.strong,period:p[0],base:b,total:v};if($t.set(l,M),$t.size>20&&$t.delete($t.keys().next().value),f!==G)return;_e=V,wt="found "+V.length+" (captions "+(x===null?"none":x.length)+", logo "+(z===null?"none":z.length)+($!==null?" from sheets":"")+")",await w(M,f)}catch(m){f===G&&(wt="error: "+String(m&&m.message).slice(0,40),setTimeout(()=>{f===G&&/^error/.test(wt)&&(Mt={url:a,name:l,mine:f})},jn*2**Math.min(vn++,12)))}}async function w(a,l){let f=a.breaks.concat(Rt&&a.pictures!==null?F.away(a.pictures,bn):[]);if(f.length===0){a.blacks=[];return}let m=await R(a.period,a.base,a.total,f,l);m!==null&&(a.blacks=m,l===G&&(It=T(a),Yt+=", breaks "+It.length+" (placed "+It.filter(p=>p.to!==void 0).length+")"))}function T(a){return F.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,Rt)}async function R(a,l,f,m,p){let v=[];nn(a).forEach((M,D)=>{for(let H of d(M.set,c(M.rep,c(M.set,l)),f,M.rep))v.push({time:H.time,duration:H.duration,url:H.url,height:D})});let b=new Map,x=F.SEP_WIDE_GAP_S,E=m.map(M=>[Math.max(0,M[0]-x),Math.min(f,M[1]+x)]),C=()=>{let M=[];return b.forEach(D=>{typeof D!="string"&&M.push(...D)}),M};for(;;){let M=[];v.forEach((H,Y)=>{!b.has(Y)&&(!gt||H.height===jt)&&E.some(L=>H.time+H.duration>L[0]&&H.time<L[1])&&M.push(Y)});for(let H=0;H<ht&&M.length>0;H++){let Y=await Zt(M,gt?Un:Ln,U=>p===G?kn(v[U]):"stopped");if(p!==G)return null;let L=await O(M.map(U=>v[U]),Y);if(p!==G)return null;if(L){gt=!0,M=M.filter(U=>v[U].height===jt),H=-1;continue}M.forEach((U,B)=>b.set(U,Y[B])),M=M.filter((U,B)=>typeof Y[B]=="string")}let D=k(E,C(),0,f);if(D.every((H,Y)=>H[0]===E[Y][0]&&H[1]===E[Y][1]))break;E=D}let $=Array.from(b.entries()).filter(([M])=>!gt||v[M].height===jt);if($.length===0)return null;let z=$.filter(([,M])=>typeof M=="string").length,V=C();return Yt="segments "+$.length+(gt?" whole "+jt+"p":"")+", blacks "+V.length+(z>0?", failed "+z:""),z*qn>$.length?null:F.separatedBreaks(V)}function k(a,l,f,m){let p=F.SEP_WIDE_GAP_S,v=b=>l.some(x=>x>b-p&&x<b+p);return a.map(b=>[b[0]>f&&v(b[0])?Math.max(f,b[0]-p):b[0],b[1]<m&&v(b[1])?Math.min(m,b[1]+p):b[1]])}function P(a,l,f,m,p){let v=F.SEP_WIDE_GAP_S,b=a.slice();m?b.push([f-qt,f+v]):l===null&&!p&&b.push([f-qt,f+qt]);for(let E of l||[])b.some(C=>E>=C[0]&&E<=C[1])||b.push([E-v,E+v]);b.sort((E,C)=>E[0]-C[0]);let x=[];for(let E of b){let C=x[x.length-1];C&&E[0]<=C[1]?C[1]=Math.max(C[1],E[1]):x.push([E[0],E[1]])}return x.filter(E=>E[1]>=f-2*qt)}async function N(a){try{let l=new DOMParser().parseFromString(await te(Ct),"application/xml").documentElement;if(!l||a!==G)return;let f=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(f)){Wt="no start time";return}let m=s(l,"Period"),p=m.map(x=>le(x.getAttribute("start"))),v=null,b=m.map((x,E)=>{let C=isFinite(p[E])?f+p[E]:v!==null?v:f,$=le(x.getAttribute("duration")),z=isFinite($)?C+$:E+1<p.length&&isFinite(p[E+1])?f+p[E+1]:null,V=s(x,"EventStream").filter(D=>(D.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),M=[];for(let D of V){let H=Number(D.getAttribute("timescale")||1),Y=Number(D.getAttribute("presentationTimeOffset")||0);for(let L of s(D,"Event")){let U=F.opens(new XMLSerializer().serializeToString(L));if(U===null)continue;let B=Number(L.getAttribute("duration")||0)/H;M.push({at:C+(Number(L.getAttribute("presentationTime")||0)-Y)/H,duration:B>0?B:null,opens:U})}}return v=z,{start:C,end:z,marks:M,signalled:V.length>0}});se=F.markedBreaks(b),Wt="periods "+m.length+", breaks "+se.length,bt&&(Gt=W(l,f)),Lt&&(oe=ke(l,f),Se=qe(l,f,oe),Fe=Date.now()/1e3,Jt=Jt.filter(x=>{let E=Se.get(x.name);return E&&nt(E,x.sizes),!E}))}catch(l){a===G&&(Wt="error: "+String(l&&l.message).slice(0,40))}}function W(a,l){let f=[],m=Date.now()/1e3,p=c(a,Ct);for(let v of s(a,"Period")){let b=l+(le(v.getAttribute("start"))||0),x=s(v,"AdaptationSet").filter(M=>M.getAttribute("contentType")==="text"),E=x.filter(M=>s(M,"Role").some(D=>D.getAttribute("value")==="caption"))[0]||x[x.length-1],C=E&&s(E,"Representation")[0],$=C&&(s(E,"SegmentTemplate")[0]||s(C,"SegmentTemplate")[0]);if(!$||!s($,"SegmentTimeline")[0])continue;let z=b-Number($.getAttribute("presentationTimeOffset")||0)/Number($.getAttribute("timescale")||1),V=c(C,c(E,c(v,p)));for(let M of d(E,V,m-b,C)){let D=b+M.time;f.push({time:D,duration:M.duration,url:M.url,origin:z,key:Math.round(D*100)})}}return f}async function ut(a,l,f){let m=Gt.filter(b=>b.time<l&&b.time+b.duration>a).slice(0,li),p=m.filter(b=>!Vt.has(b.key)&&(Ht.get(b.key)||0)<ht);if(await Zt(p,4,async b=>{if(f===G)try{let x=await te(b.url);if(f!==G)return;let E=x.length>ai?null:F.cues(x,b.origin);if(E===null)throw new Error("not a caption segment");Vt.set(b.key,E),Ht.delete(b.key)}catch{f===G&&Ht.set(b.key,(Ht.get(b.key)||0)+1)}}),f!==G)return[];let v=(a-yt)*100;for(let b of Array.from(Vt.keys()))b<v&&Vt.delete(b);for(let b of Array.from(Ht.keys()))b<v&&Ht.delete(b);return m.map(b=>({time:b.time,duration:b.duration,cues:Vt.has(b.key)?Vt.get(b.key):null}))}function ke(a,l){let f=[],m=Date.now()/1e3,p=c(a,Ct);for(let v of s(a,"Period")){let b=l+(le(v.getAttribute("start"))||0);nn(v).forEach((x,E)=>{let C=s(x.set,"SegmentTemplate")[0]||s(x.rep,"SegmentTemplate")[0];if(!C||!s(C,"SegmentTimeline")[0])return;let $=c(x.rep,c(x.set,c(v,p)));for(let z of d(x.set,$,m-b,x.rep)){let V=b+z.time;f.push({time:V,duration:z.duration,url:z.url,height:E,key:E+" "+V})}})}return f}function qe(a,l,f){let m=new Map(f.map(b=>[Ee(b.url),b])),p=Date.now()/1e3,v=c(a,Ct);for(let b of s(a,"Period")){let x=l+(le(b.getAttribute("start"))||0),E=new Set(Array.from(nn(b).values()).map(C=>C.rep));for(let C of s(b,"AdaptationSet"))if(!(C.getAttribute("contentType")!=="video"&&!/^video\//.test(C.getAttribute("mimeType")||"")))for(let $ of s(C,"Representation")){let z=Number($.getAttribute("height")||C.getAttribute("height"));if(!F.PLAYED[z]||E.has($))continue;let V=s(C,"SegmentTemplate")[0]||s($,"SegmentTemplate")[0];if(!V||!s(V,"SegmentTimeline")[0])continue;let M=c($,c(C,c(b,v)));for(let D of d(C,M,p-x,$))m.set(Ee(D.url),{time:x+D.time,duration:D.duration,height:z})}}return m}function Ee(a){let l=xn(a);return l.slice(l.lastIndexOf("/")+1)}function nn(a){let l=new Map;for(let f of s(a,"AdaptationSet"))if(!(f.getAttribute("contentType")!=="video"&&!/^video\//.test(f.getAttribute("mimeType")||"")))for(let m of s(f,"Representation")){let p=Number(m.getAttribute("bandwidth")),v=Number(m.getAttribute("height")||f.getAttribute("height"));if(!(p>0)||!F.BLACKS[v])continue;let b=l.get(v);(!b||p<Number(b.rep.getAttribute("bandwidth")))&&l.set(v,{set:f,rep:m})}return l}async function Ge(a,l){let f=new AbortController,m=setTimeout(()=>f.abort(),Ke);try{let p={credentials:"omit",signal:f.signal};l!==null&&(p.headers={Range:"bytes=0-"+(l-1)});let v=await fetch(a,p);if(!v.ok)return"http "+v.status;let b=new Uint8Array(await v.arrayBuffer());return l!==null&&b.length>l?b.subarray(0,l):b}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(m)}}async function kn(a){let l=await Ge(a.url,gt?null:On);if(typeof l=="string")return l;let f=F.moofEnd(l);if(f===null)return"no header";if(f>l.length&&(l=await Ge(a.url,f)),typeof l=="string")return l;let m=F.frameSizes(l);return m===null||m.length===0?"no frames":F.separatorEnds(m,a.time,a.duration/m.length,F.BLACKS[a.height])}async function O(a,l){if(gt||a.length===0||!l.every(v=>v==="TypeError"))return!1;let f=a.filter(v=>v.height===jt).pop(),m=f?await Ge(f.url,null):"none",p=typeof m=="string"?m:await Ge(f.url,On);return typeof m!="string"&&p==="TypeError"}function tt(a){if(a===void 0)return!1;let l=a.times-ht;return l<0||l<fn&&Date.now()/1e3-a.at>=pn*2**l}function K(a,l){try{if(!Lt||!l)return;let f=F.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(f===null||f.length===0)return;let m=Ee(a),p=Se.get(m);p?nt(p,f):(Jt.push({name:m,sizes:f}),Jt.length>$e&&Jt.shift())}catch{}}function nt(a,l){for(let p of F.separatorEnds(l,a.time,a.duration/l.length,F.PLAYED[a.height]))Qt.push(p);let f=[];for(let p of Ut.concat([[a.time,a.time+a.duration]]).sort((v,b)=>v[0]-b[0])){let v=f[f.length-1];v&&p[0]<=v[1]+.1?v[1]=Math.max(v[1],p[1]):f.push([p[0],p[1]])}Be=a.time,ze++;let m=Be-2*qt;Qt=Qt.filter(p=>p>=m),Ut=f.filter(p=>p[1]>=m).map(p=>[Math.max(p[0],m),p[1]])}async function Q(a,l,f,m,p){let v=a-qt,x=oe.reduce((L,U)=>Math.max(L,U.time+U.duration),-1/0)+(Date.now()/1e3-Fe)-Fn,E=Math.min(l-Dn,x,a+qt),C=f,$=Ft===null||a<Ft-Ne||a>Ft+(C-Ze)+Ne,z=Ut.some(L=>L[0]<=a&&L[1]>=a+ie),V=m.some(L=>L[0]<=a-un&&L[1]>=a-un),M=$&&(Ft===null||!(z&&V));Ft=a,Ze=C,M&&(tn=C),Dt=P(Dt,z?Qt:null,a,M,C-tn<ue);let D=()=>{let L=[];for(let U of vt.values())for(let B of U.ends)L.push(B);return L},H=new Set;for(;;){let L=oe.filter(B=>(!gt||B.height===jt)&&B.time+B.duration>v&&B.time<E&&!H.has(B.key)&&Dt.some(X=>B.time+B.duration>X[0]&&B.time<X[1])&&(!vt.has(B.key)||tt(Xt.get(B.key))));if(L.forEach(B=>H.add(B.key)),L.length>0){let B=await Zt(L,gt?Un:Ln,kn);if(p!==G)return;let X=await O(L,B);if(p!==G)return;if(X){gt=!0,ae+=L.length,xe="TypeError",Yt="segments "+vt.size+", whole "+jt+"p next, failed "+ae+" ("+xe+")";return}L.forEach((ot,mt)=>{let Te=typeof B[mt]=="string";Te?(Xt.set(ot.key,{times:(Xt.has(ot.key)?Xt.get(ot.key).times:0)+1,at:Date.now()/1e3}),ae++,xe=B[mt]):Xt.delete(ot.key),vt.set(ot.key,{time:ot.time,ends:Te?[]:B[mt]})})}let U=k(Dt,D(),v,E);if(U.every((B,X)=>B[0]===Dt[X][0]&&B[1]===Dt[X][1]))break;Dt=U}for(let L of Array.from(vt.keys()))vt.get(L).time>=a-2*qt||(vt.delete(L),Xt.delete(L));let Y=D();ve=F.separatedBreaks(Y),Je=Y,Yt="segments "+vt.size+(gt?" whole "+jt+"p":"")+", blacks "+Y.length+", breaks "+ve.length+(ae>0?", failed "+ae+" ("+xe+")":"")+(ze>0?", played "+ze:"")}async function rt(a,l,f){let m=[];for(let x=a;x<=l;x+=4)(!_t.has(x)||kt.has(x)&&kt.get(x)<ht)&&m.push(x);if(m.length===0)return;let p=et,v=lt,b=await Zt(m,4,async x=>{if(f!==G)return null;let E=await we(v+"/"+x,ft,Tt);if(E===null)return null;let C=en(E,ft,0);return[F.score(p,C),p.lower?F.score(p.lower,C):null]});f!==G||p!==et||m.forEach((x,E)=>{b[E]===null?kt.set(x,(kt.get(x)||0)+1):kt.delete(x),_t.set(x,b[E]===null?p.usual:b[E][0]),p.lower&&Pt.set(x,b[E]===null?p.lower.usual:b[E][1])})}async function it(a,l){let f=lt;return(await Zt(a,4,async m=>{if(l!==G)return null;let p=await we(f+"/"+m,ft,Tt);return p===null?null:en(p,ft,0)})).filter(m=>m!==null)}function J(a){if(a.length===0)return null;let l=F.track(a.length,ft,Tt);return a.forEach((f,m)=>l.add(m,f)),l.logo()}async function st(a,l,f){let m=[];for(let x=a-1200;x<=Math.min(l,a+1200);x+=28)m.push(x);let p=await it(m,f);if(f!==G)return;if(p.length===0){Bt(a);return}let v=J(p);v!==null&&v.channel&&re.set(lt,F.alone(v));let b=null;if(v===null){let x=re.get(lt);if(x&&F.seenIn(x,p,.4))b=x;else if(Xe!==lt){let E=await ce(a,f);if(f!==G)return;E!==null&&(re.set(lt,E),F.seenIn(E,p,.4)&&(b=E))}}Ue=a,et=b||v,_t=new Map,Pt=new Map,kt=new Map,Le=et===null?"none in "+p.length+" pictures":"strength "+Math.round(et.strength)+(et.lower?", lower one "+Math.round(et.lower.strength):"")+(b!==null?", kept":""),et===null?Bt(a):Kt=0}function Bt(a){Ue=a-900+Math.min(900,120*2**Kt),120*2**Kt<900&&Kt++}async function ce(a,l){let f=null;for(let m=0;m<3;m++){let p=a-1200-m*2*1200,v=[];for(let E=p-2*1200;E<p;E+=28)v.push(E);let b=await it(v,l);if(l!==G)return null;if(b.length===0){if(m===0)return null;break}let x=J(b);if(x!==null&&x.channel){f=F.alone(x);break}}return Xe=lt,f}function En(a){let l=a;for(;_t.has(l-4);)l-=4;let f=[],m=[];for(let v=l;_t.has(v);v+=4)f.push(_t.get(v)),et.lower&&m.push(Pt.has(v)?Pt.get(v):et.lower.usual);let p=f.map(()=>!0);return{first:l,gone:F.gone(f,et.usual,p),lowerGone:et.lower?F.gone(m,et.lower.usual,p):null}}async function Pi(a,l,f,m=!0){let p=Math.floor(a/4)*4,v=Math.floor((l-12)/4)*4;if(p>v)return;let b=Math.abs(p-Ue),x=me.some(C=>C[0]<=p&&p<=C[1])&&b<=900+F.LOGO_MAX_S;if(b>900&&!x&&await st(p,v,f),et===null||f!==G)return;await rt(p-64,Math.min(v,p+88),f);for(let C=0;C<4;C++){if(f!==G||!_t.has(p))return;let $=En(p),z=$.gone.length,V=$.first+z*4,M=F.runs(F.solid($.gone),F.BRIDGE).concat($.lowerGone?F.runs(F.solid($.lowerGone),F.BRIDGE):[]),D=M.some(L=>L[1]+F.AROUND>=z&&(z-L[0])*4<=St),H=(p-$.first)/4,Y=M.some(L=>L[0]<F.AROUND&&L[1]>=H&&(L[1]+1)*4<=St);if(D&&V<=v)await rt(V,Math.min(v,V+120),f);else if(m&&Y&&$.first>p-St)await rt($.first-120,$.first-4,f);else break}if(f!==G||et===null||!_t.has(p))return;let E=En(p);if(me=bt?[]:F.logoBreaks(E.gone,E.first,4,E.lowerGone),Rt||bt){let C=E.gone.map(($,z)=>{let V=E.first+z*4;if(kt.has(V))return[V,null,null,!1];let M=et.lower&&Pt.has(V)?Pt.get(V)/et.lower.usual:null;return[V,_t.get(V)/et.usual,M,$]});if(bt){let $=et.channel&&C.length>0?await ut(C[0][0],C[C.length-1][0],f):[];if(f!==G)return;ge=$}Nt={channel:et.channel,each:C}}for(let C of Array.from(_t.keys()))C<p-yt&&_t.delete(C);for(let C of Array.from(Pt.keys()))C<p-yt&&Pt.delete(C);for(let C of Array.from(kt.keys()))C<p-yt&&kt.delete(C)}function Ai(a){let l=se.filter(f=>f[0]<=a+Bn).pop();return l&&a<l[1]+zn?l[1]:null}function Gn(){let a=y.liveRange(),l=y.currentTime();if(!a||typeof l!="number"||!isFinite(l)||!isFinite(a.end))return null;let f=y.absoluteTime(l),m=y.absoluteTime(a.end),p=Date.now()/1e3;return typeof f!="number"||typeof m!="number"||!(f>p-86400&&f<p+600)||!(m>=f)?null:{at:f,end:m,wall:p}}async function Ci(a){if(De!==a){De=a;try{let l=Gn(),f=je;if(je=Ut,l===null)return;let m=l.end-l.at>60;if((m||Lt)&&Date.now()-Ye>=_n&&Ct&&(Ye=Date.now(),await N(a)),!m)return;if(Lt&&a===G&&await Q(l.at,l.end,l.wall,f,a),lt!==null&&a===G){let p=bt?Ai(l.at):l.at;p!==null&&await Pi(p,l.end,a,!bt)}}catch(l){Le="error: "+String(l&&l.message).slice(0,40)}finally{De===a&&(De=0)}}}function Ii(){let a=null;try{let l=y.state();if(pe!==null&&(l==="playing"||l==="paused")){let f=y.currentTime();if(Mt!==null&&l==="playing"){let p=Mt;Mt=null,p.mine===G&&g(p.url,p.name,p.mine)}let m=p=>[p[0],p[1]-32];if(fe){if(!y.joining()){let p=Gn();if(p!==null){let v=M=>p.at>=M[0]&&p.at<M[1]-1&&M[1]<=p.end-2,b=Rt&&Nt!==null?F.liveSeparated(ve,Je,Nt.each,4,Nt.channel):ve;ye=b.filter(M=>M.placed).map(M=>[Math.round(M[0]),Math.round(M[1])]);let x=b.filter(M=>M.placed),E=me.map(M=>[F.offeredFrom(M,b),F.reachSeparated(m(M),x)[1]]),C=b.filter(v)[0],$=E.filter(M=>M[1]<=p.end-2),z=M=>{let D=bt&&Nt!==null?F.tail(M[1],Nt.each,Nt.channel,ge):null;return D===null?M:F.reachSeparated([M[0],D],se)},V=se.map(z).filter(v)[0]||C&&[C[0],C.placed?C[1]:F.askedEnd(C,$)]||E.filter(v)[0];if(V){let M=y.mediaTime(V[1]);typeof M=="number"&&isFinite(M)&&M>f&&(a=M)}}Date.now()-Qe>=gn&&(Qe=Date.now(),Ci(G))}}else{let p=$=>f>=$[0]&&f<$[1]-1,v=It.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),b=$=>[$[0],v.filter(z=>z.placed&&z[0]<$[1]&&z[1]>$[0]).reduce((z,V)=>Math.min(z,V[1]),$[1])],x=v.filter(p)[0],E=_e.map($=>b([F.offeredFrom($,v),F.reachSeparated(m($),v.filter(z=>z.placed))[1]])),C=x?[x[0],x.placed?x[1]:F.askedEnd(x,E)]:E.filter(p)[0];C&&(a=C[1])}}}catch{a=null}Ot=a,be=y.show(Ot!==null)}function Mi(){if(Ot===null||!be)return!1;let a=Ot;return Ot=null,be=y.show(!1),y.seek(a),!0}function Ri(){let a={live:fe,offered:Ot!==null,skip_to:Ot};if(fe){a.marked=Wt,a.logo=lt===null?"no pictures":Le,a.found=me.length,Lt&&(a.separators=Yt),Rt&&(a.placed=ye),bt&&(a.captions="segments "+Gt.length+", read "+ge.filter(l=>l.cues!==null).length+" of "+ge.length);try{let l=Gn();a.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=wt,a.breaks=_e.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.separators=Yt,a.separated=It.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.placed=It.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return a}return{load:Sn,tick:Ii,skip:Mi,report:Ri,played:K}}var Ti="0.1.22";function Vi(){let y=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(y),e=/wv|WebView/i.test(y)||window.navigator.standalone===!0;return t||e}var Hi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Ei(y){if(!y)return"Inconnu";let t=y.toLowerCase();return Hi[t]||y.toUpperCase()}function Nn(y){let t=y.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let h=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(h)}catch{return null}}var oi=class extends Re{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Si`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Vi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ti}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(h=>h.media_content_id.startsWith("cast:")).map(h=>({mediaContentId:h.media_content_id,title:h.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let h=Nn(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:h?.desc||null,isFolder:!!h?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let h of e.children){if(!h.media_content_id.startsWith("tonight_program:"))continue;let _=h.media_content_id.split(":");if(_.length<6)continue;let S=_[1],I=decodeURIComponent(_[2]),j=decodeURIComponent(_[3]),Z=parseInt(_[4])*1e3,q=parseInt(_[5])*1e3,ct=_.length>6?decodeURIComponent(_.slice(6).join(":")):"",at=h.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let dt=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);dt&&(at=dt[1]);let pt={mediaContentId:h.media_content_id,title:at,thumbnail:h.thumbnail,start:Z,end:q,description:ct};n.has(S)||n.set(S,{id:S,name:I,thumbnail:j,programs:[]}),n.get(S).programs.push(pt)}let i=Array.from(n.values());for(let h of i)h.programs.sort((_,S)=>_.start-S.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let h=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:h},console.log(`[Molotov Panel] Found ${h.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=Nn(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),h=null;if(i)try{let at=i,dt=i.length%4;dt&&(at+="=".repeat(4-dt)),h=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let _=n.split(":"),S,I,j;_[0]==="program"?(S=_[1],I=_[2]?parseInt(_[2])*1e3:null,j=_[3]?parseInt(_[3])*1e3:null):_[0]==="live"&&(S=_[1]);let Z=t.title.split(" - "),q=Z[0],ct=Z.slice(1).join(" - ")||"Direct";return{id:S,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:ct,description:h,start:I,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let h=i.children.filter(_=>_.media_content_id.startsWith("replay:")).map(_=>this._parseReplayItem(_,t));this._channelPrograms={...this._channelPrograms,[n]:h}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=Nn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let h=i.children.filter(S=>S.media_content_id.startsWith("search_result:")).map(S=>this._parseSearchResult(S)),_=await this._filterResultsWithEpisodes(h,e,n);if(n!==this._searchToken)return;this._searchResults=_,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async _=>{try{let S=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:_.mediaContentId,media_content_type:"search_result"});if(S&&S.children){let I=this._parseEpisodeChildren(S.children);if(I.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[_.mediaContentId]:I}),_}return null}catch(S){return console.error(`[Molotov Panel] Failed to check episodes for "${_.title}":`,S),null}});return(await Promise.all(i)).filter(_=>_!==null)}_parseSearchResult(t){let e=Nn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let h=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:h},console.log(`[Molotov Panel] Found ${h.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let h of Object.values(n)){let _=h.findIndex(S=>S.mediaContentId===t.mediaContentId);if(_!==-1){this._episodePlaylist=h,this._episodeIndex=_,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let h=i.url,_=i.drm,S=i.selected_track;if(!this._playing||this._currentStreamUrl!==h){this._currentStreamUrl=h,this._streamData={url:h,drm:_,selectedTrack:S,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let I=this._selectedChannel;I?.currentProgram?.start&&I?.currentProgram?.end?(this._isLive=!0,this._programStart=I.currentProgram.start,this._programEnd=I.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let h=e.attributes.active_casts,_=e.attributes.cast_target;this._activeCasts=h,this._focusedCastHost=_||null;let S=_?h[_]?.skip_to:null;this._castSkipTo=typeof S=="number"?S:null,(!this._castPlaying||this._castTarget!==_)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=_,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",_,"total casts:",Object.keys(h).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=ki(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,h="fr";i?.track_audio&&(h=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:h}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,_=>{let S=_.error?.message||_.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",S),this._playerError=S,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,_=>{this._player===e&&this._adSkip&&_.request&&_.request.mediaType==="video"&&_.response&&this._adSkip.played(_.request.url,_.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let h=n();return h===null?null:h+(i-t.currentTime)},mediaTime:i=>{let h=n();return h===null?null:t.currentTime+(i-h)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((h,_)=>({index:_,lang:h.lang,label:Ei(h.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(h=>h.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((h,_)=>({index:_,lang:h.lang,label:Ei(h.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let h=this._player.getCurrentTrackFor("text");h&&(this._selectedTextIndex=n.findIndex(_=>_.index===h.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let h=t.getCurrentTrackFor("audio")?.lang||"",_="fr";if(e?.track_audio&&(_=e.track_audio),h!==_&&h!=="fra"&&h!=="fre"){let S=n.find(I=>I.lang===_||I.lang==="fra"||I.lang==="fre");!S&&(h==="en"||h==="eng"||h==="qaa")&&(S=n.find(I=>I.lang!=="en"&&I.lang!=="eng"&&I.lang!=="qaa")),S&&(console.log("[Molotov Panel] Switching audio to:",S.lang),t.setCurrentTrack(S))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let _=this._player.duration(),S=i*_;this._player.seek(S)}}else if(this._duration){let h=this.shadowRoot.querySelector("video");h&&(h.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return A`
      ${t?A`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),h=Date.now(),_=t.start<=h&&t.end>h,S=t.end<=h;return A`
      <div
        class="tonight-program ${_?"live":""} ${S?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${I=>this._activateOnKey(I,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?A`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${I=>I.target.style.display=""} @error=${I=>I.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${_?A`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?A`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let h=Date.now();this._isLive=t.start<=h&&t.end>h,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let _=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:_,media_content_type:"video"})}catch(_){console.error("[Molotov Panel] Play tonight program failed:",_),this._playerError=_.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],h=this._loadingRecordingEpisodes[e],_=this._recordingEpisodes[e]!==void 0,S=!t.isFolder||_&&i.length<=1;return A`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${I=>this._toggleRecordingExpand(I,t)}
          @keydown=${I=>this._activateOnKey(I,()=>this._toggleRecordingExpand(I,t))}
        >
          ${S?A`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:A`<ha-icon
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
                ${h?A`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(I=>A`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(I,t.title)}
                          @keydown=${j=>this._activateOnKey(j,()=>this._playRecordingEpisode(I,t.title))}
                        >
                          ${I.thumbnail?A`<img class="episode-thumb" src=${I.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],h=this._loadingEpisodes[e];return A`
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
          ${t.thumbnail?A`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${_=>_.target.style.display=""} @error=${_=>_.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?A`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?A`
              <div class="episodes-list">
                ${h?A`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(_=>A`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(_,t.title)}
                          @keydown=${S=>this._activateOnKey(S,()=>this._playEpisode(_,t.title))}
                        >
                          ${_.thumbnail?A`<img class="episode-thumb" src=${_.thumbnail} loading="lazy" @load=${S=>S.target.style.display=""} @error=${S=>S.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${_.title}</div>
                            ${_.description?A`<div class="episode-desc">${_.description}</div>`:""}
                          </div>
                        </div>
                      `):A`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",h=n&&i?`${n} - ${i}`:"",_=this._expandedChannels[t.id],S=this._channelPrograms[t.id]||[],I=this._loadingPrograms[t.id];return A`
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
                ${h?A`<span class="program-time">(${h})</span>`:""}
              </div>
              ${e?.description?A`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${_?"expanded":""}"
              @click=${j=>this._toggleChannelExpand(j,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${_?A`
              <div class="replay-list">
                ${I?A`<div class="replay-loading">Chargement...</div>`:S.length>0?S.map(j=>A`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(j)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(j))}
                        >
                          ${j.thumbnail?A`<img class="replay-thumb" src=${j.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${j.title}</span>
                            ${j.description?A`<span class="replay-item-desc">${j.description}</span>`:""}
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
                                  ${this._audioTracks.map(i=>A`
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
                                  ${this._textTracks.map(i=>A`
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
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,h=n.title||e,_=n.state==="playing";return A`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${S=>this._activateOnKey(S,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${_?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${h}</span>
              <span class="chip-stop" @click=${S=>this._stopSpecificCast(S,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(h){console.error("[Molotov Panel] Focus cast failed:",h)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let h=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:h}),await new Promise(_=>setTimeout(_,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(_){console.error("[Molotov Panel] Stop specific cast failed:",_)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),_=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:_}),this._setCastPosition(_)}catch(S){console.error("[Molotov Panel] Seek failed:",S)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",oi);console.log(`[Molotov Panel] Registered - v${Ti}`);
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
