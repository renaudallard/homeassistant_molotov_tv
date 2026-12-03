var jn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var we=(y,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;y.removeChild(t),t=n}};var Et=`{{lit-${String(Math.random()).slice(2)}}}`,qn=`<!--${Et}-->`,li=new RegExp(`${Et}|${qn}`),De="$lit$",ke=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],c=document.createTreeWalker(e.content,133,null,!1),_=0,S=-1,C=0,{strings:j,values:{length:Z}}=t;for(;C<Z;){let q=c.nextNode();if(q===null){c.currentNode=i.pop();continue}if(S++,q.nodeType===1){if(q.hasAttributes()){let ct=q.attributes,{length:at}=ct,ht=0;for(let ft=0;ft<at;ft++)ci(ct[ft].name,De)&&ht++;for(;ht-- >0;){let ft=j[C],te=vn.exec(ft)[2],St=te.toLowerCase()+De,yt=q.getAttribute(St);q.removeAttribute(St);let ut=yt.split(li);this.parts.push({type:"attribute",index:S,name:te,strings:ut}),C+=ut.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),c.currentNode=q.content)}else if(q.nodeType===3){let ct=q.data;if(ct.indexOf(Et)>=0){let at=q.parentNode,ht=ct.split(li),ft=ht.length-1;for(let te=0;te<ft;te++){let St,yt=ht[te];if(yt==="")St=Dt();else{let ut=vn.exec(yt);ut!==null&&ci(ut[2],De)&&(yt=yt.slice(0,ut.index)+ut[1]+ut[2].slice(0,-De.length)+ut[3]),St=document.createTextNode(yt)}at.insertBefore(St,q),this.parts.push({type:"node",index:++S})}ht[ft]===""?(at.insertBefore(Dt(),q),n.push(q)):q.data=ht[ft],C+=ft}}else if(q.nodeType===8)if(q.data===Et){let ct=q.parentNode;(q.previousSibling===null||S===_)&&(S++,ct.insertBefore(Dt(),q)),_=S,this.parts.push({type:"node",index:S}),q.nextSibling===null?q.data="":(n.push(q),S--),C++}else{let ct=-1;for(;(ct=q.data.indexOf(Et,ct+1))!==-1;)this.parts.push({type:"node",index:-1}),C++}}for(let q of n)q.parentNode.removeChild(q)}},ci=(y,t)=>{let e=y.length-t.length;return e>=0&&y.slice(e)===t},nn=y=>y.index!==-1,Dt=()=>document.createComment(""),vn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var Gn=133;function Vn(y,t){let{element:{content:e},parts:n}=y,i=document.createTreeWalker(e,Gn,null,!1),c=sn(n),_=n[c],S=-1,C=0,j=[],Z=null;for(;i.nextNode();){S++;let q=i.currentNode;for(q.previousSibling===Z&&(Z=null),t.has(q)&&(j.push(q),Z===null&&(Z=q)),Z!==null&&C++;_!==void 0&&_.index===S;)_.index=Z!==null?-1:_.index-C,c=sn(n,c),_=n[c]}j.forEach(q=>q.parentNode.removeChild(q))}var Ni=y=>{let t=y.nodeType===11?0:1,e=document.createTreeWalker(y,Gn,null,!1);for(;e.nextNode();)t++;return t},sn=(y,t=-1)=>{for(let e=t+1;e<y.length;e++){let n=y[e];if(nn(n))return e}return-1};function di(y,t,e=null){let{element:{content:n},parts:i}=y;if(e==null){n.appendChild(t);return}let c=document.createTreeWalker(n,Gn,null,!1),_=sn(i),S=0,C=-1;for(;c.nextNode();)for(C++,c.currentNode===e&&(S=Ni(t),e.parentNode.insertBefore(t,e));_!==-1&&i[_].index===C;){if(S>0){for(;_!==-1;)i[_].index+=S,_=sn(i,_);return}_=sn(i,_)}}var Oi=new WeakMap;var Ee=y=>typeof y=="function"&&Oi.has(y);var xt={},xn={};var le=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=jn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),c=0,_=0,S,C=i.nextNode();for(;c<n.length;){if(S=n[c],!nn(S)){this.__parts.push(void 0),c++;continue}for(;_<S.index;)_++,C.nodeName==="TEMPLATE"&&(e.push(C),i.currentNode=C.content),(C=i.nextNode())===null&&(i.currentNode=e.pop(),C=i.nextNode());if(S.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(C.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(C,S.name,S.strings,this.options));c++}return jn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var hi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:y=>y}),Ui=` ${Et} `,Zt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let c=this.strings[i],_=c.lastIndexOf("<!--");n=(_>-1||n)&&c.indexOf("-->",_+1)===-1;let S=vn.exec(c);S===null?e+=c+(n?Ui:qn):e+=c.substr(0,S.index)+S[1]+S[2]+De+S[3]+Et}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return hi!==void 0&&(e=hi.createHTML(e)),t.innerHTML=e,t}};var kn=y=>y===null||!(typeof y=="object"||typeof y=="function"),Sn=y=>Array.isArray(y)||!!(y&&y[Symbol.iterator]),Fe=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new rn(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let c=n[0].value;if(typeof c=="symbol")return String(c);if(typeof c=="string"||!Sn(c))return c}let i="";for(let c=0;c<e;c++){i+=t[c];let _=n[c];if(_!==void 0){let S=_.value;if(kn(S)||!Sn(S))i+=typeof S=="string"?S:String(S);else for(let C of S)i+=typeof C=="string"?C:String(C)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},rn=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==xt&&(!kn(t)||t!==this.value)&&(this.value=t,Ee(t)||(this.committer.dirty=!0))}commit(){for(;Ee(this.value);){let t=this.value;this.value=xt,t(this)}this.value!==xt&&this.committer.commit()}},Te=class y{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Dt()),this.endNode=t.appendChild(Dt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Dt()),t.__insert(this.endNode=Dt())}insertAfterPart(t){t.__insert(this.startNode=Dt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Ee(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}let t=this.__pendingValue;t!==xt&&(kn(t)?t!==this.value&&this.__commitText(t):t instanceof Zt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Sn(t)?this.__commitIterable(t):t===xn?(this.value=xn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof le&&this.value.template===e)this.value.update(t.values);else{let n=new le(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let c of t)i=e[n],i===void 0&&(i=new y(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(c),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){we(this.startNode.parentNode,t.nextSibling,this.endNode)}},on=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Ee(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=xt,e(this)}if(this.__pendingValue===xt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=xt}},an=class extends Fe{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new wn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},wn=class extends rn{},ui=!1;(()=>{try{let y={get capture(){return ui=!0,!1}};window.addEventListener("test",y,y),window.removeEventListener("test",y,y)}catch{}})();var ln=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;Ee(this.__pendingValue);){let c=this.__pendingValue;this.__pendingValue=xt,c(this)}if(this.__pendingValue===xt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Di(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=xt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Di=y=>y&&(ui?{capture:y.capture,passive:y.passive,once:y.once}:y.capture);function Hn(y){let t=Pe.get(y.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Pe.set(y.type,t));let e=t.stringsArray.get(y.strings);if(e!==void 0)return e;let n=y.strings.join(Et);return e=t.keyString.get(n),e===void 0&&(e=new ke(y,y.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(y.strings,e),e}var Pe=new Map;var ce=new WeakMap,Wn=(y,t,e)=>{let n=ce.get(t);n===void 0&&(we(t,t.firstChild),ce.set(t,n=new Te(Object.assign({templateFactory:Hn},e))),n.appendInto(t)),n.setValue(y),n.commit()};var En=class{handleAttributeExpressions(t,e,n,i){let c=e[0];return c==="."?new an(t,e.slice(1),n).parts:c==="@"?[new ln(t,e.slice(1),i.eventContext)]:c==="?"?[new on(t,e.slice(1),n)]:new Fe(t,e,n).parts}handleTextExpression(t){return new Te(t)}},Kn=new En;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var T=(y,...t)=>new Zt(y,t,"html",Kn);var fi=(y,t)=>`${y}--${t}`,Tn=!0;typeof window.ShadyCSS>"u"?Tn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Tn=!1);var Bi=y=>t=>{let e=fi(t.type,y),n=Pe.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},Pe.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let c=t.strings.join(Et);if(i=n.keyString.get(c),i===void 0){let _=t.getTemplateElement();Tn&&window.ShadyCSS.prepareTemplateDom(_,y),i=new ke(t,_),n.keyString.set(c,i)}return n.stringsArray.set(t.strings,i),i},zi=["html","svg"],ji=y=>{zi.forEach(t=>{let e=Pe.get(fi(t,y));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,c=new Set;Array.from(i.querySelectorAll("style")).forEach(_=>{c.add(_)}),Vn(n,c)})})},_i=new Set,qi=(y,t,e)=>{_i.add(y);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:c}=i;if(c===0){window.ShadyCSS.prepareTemplateStyles(n,y);return}let _=document.createElement("style");for(let j=0;j<c;j++){let Z=i[j];Z.parentNode.removeChild(Z),_.textContent+=Z.textContent}ji(y);let S=n.content;e?di(e,_,S.firstChild):S.insertBefore(_,S.firstChild),window.ShadyCSS.prepareTemplateStyles(n,y);let C=S.querySelector("style");if(window.ShadyCSS.nativeShadow&&C!==null)t.insertBefore(C.cloneNode(!0),t.firstChild);else if(e){S.insertBefore(_,S.firstChild);let j=new Set;j.add(_),Vn(e,j)}},gi=(y,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=ce.has(t),c=Tn&&t.nodeType===11&&!!t.host,_=c&&!_i.has(n),S=_?document.createDocumentFragment():t;if(Wn(y,S,Object.assign({templateFactory:Bi(n)},e)),_){let C=ce.get(S);ce.delete(S);let j=C.value instanceof le?C.value.template:void 0;qi(n,S,j),we(t,t.firstChild),t.appendChild(S),ce.set(t,C)}!i&&c&&window.ShadyCSS.styleElement(t.host)};var mi;window.JSCompiler_renameProperty=(y,t)=>y;var ti={toAttribute(y,t){switch(t){case Boolean:return y?"":null;case Object:case Array:return y==null?y:JSON.stringify(y)}return y},fromAttribute(y,t){switch(t){case Boolean:return y!==null;case Number:return y===null?null:Number(y);case Object:case Array:return JSON.parse(y)}return y}},yi=(y,t)=>t!==y&&(t===t||y===y),Yn={attribute:!0,type:String,converter:ti,reflect:!1,hasChanged:yi},Xn=1,Qn=4,Jn=8,Zn=16,ei="finalized",Be=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Yn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let c=this[t];this[e]=i,this.requestUpdateInternal(t,c,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Yn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(ei)||t.finalize(),this[ei]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=yi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||ti,c=typeof i=="function"?i:i.fromAttribute;return c?c(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||ti.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Yn){let i=this.constructor,c=i._attributeNameForProperty(t,n);if(c!==void 0){let _=i._propertyValueToAttribute(e,n);if(_===void 0)return;this._updateState=this._updateState|Jn,_==null?this.removeAttribute(c):this.setAttribute(c,_),this._updateState=this._updateState&~Jn}}_attributeToProperty(t,e){if(this._updateState&Jn)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let c=n.getPropertyOptions(i);this._updateState=this._updateState|Zn,this[i]=n._propertyValueFromAttribute(e,c),this._updateState=this._updateState&~Zn}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let c=this.constructor;n=n||c.getPropertyOptions(t),c._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&Zn)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|Qn;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&Qn}get hasUpdated(){return this._updateState&Xn}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&Xn||(this._updateState=this._updateState|Xn,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~Qn}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};mi=ei;Be[mi]=!0;var bi=Element.prototype,qs=bi.msMatchesSelector||bi.webkitMatchesSelector;var Pn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ni=Symbol(),cn=class{constructor(t,e){if(e!==ni)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Pn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},vi=y=>new cn(String(y),ni),Gi=y=>{if(y instanceof cn)return y.cssText;if(typeof y=="number")return y;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${y}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},xi=(y,...t)=>{let e=t.reduce((n,i,c)=>n+Gi(i)+y[c+1],y[0]);return new cn(e,ni)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Si={},Ae=class extends Be{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(c,_)=>c.reduceRight((S,C)=>Array.isArray(C)?e(C,S):(S.add(C),S),_),n=e(t,new Set),i=[];n.forEach(c=>i.unshift(c)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Pn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,c)=>i+c.cssText,"");return vi(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Pn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Si&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return Si}};Ae.finalized=!0;Ae.render=gi;Ae.shadowRootOptions={mode:"open"};var F=(()=>{function ee(r,h){let d=[],s=0;for(;s<r.length;){if(!r[s]){s++;continue}let o=s,u=s+1;for(;u<r.length&&u-o<=h+1;)r[u]&&(o=u),u++;d.push([s,o]),s=o+1}return d}function dn(r,h,d){let s=0;for(let m of r)m&&s++;if(!(d>0)||s*2<r.length)return null;let o=ee(r,3).filter(m=>(m[1]-m[0]+1)*d>=60),u=[];for(let m=0;m+1<o.length;m++){let k=o[m],I=o[m+1],$=h+(k[1]+1)*d,w=h+I[0]*d,P=0;for(let N=k[1]+1;N<I[0];N++)r[N]&&P++;w-$>=150&&w-$<=800&&P*2<I[0]-k[1]-1&&u.push([$,w])}return u}function de(r,h,d){let s=new Array(r.length).fill(!1);for(let o=0;o<r.length;o++){if(!d[o])continue;let u=[];for(let m=Math.max(0,o-2);m<=Math.min(r.length-1,o+2);m++)d[m]&&u.push(r[m]);u.sort((m,k)=>m-k),s[o]=u[u.length>>1]<.5*h}return s}function Ce(r){let h=new Array(r.length).fill(!1);for(let d of ee(r,0))if(d[1]-d[0]+1>=5)for(let s=d[0];s<=d[1];s++)h[s]=!0;return h}function Ie(r,h,d,s,o){let u=Ce(r),m=(P,N)=>{if(P<0||N>u.length)return!1;let W=0;for(let pt=P;pt<N;pt++)u[pt]||W++;return W>=8},k=P=>{let N=(P[1]+1-P[0])*h;return m(P[0]-15,P[0])&&m(P[1]+1,P[1]+1+15)&&N>=150&&N<=1200},I=ee(u,7);if(!d||!s)return I.filter(k);let $=o?I.filter(P=>P[1]-P[0]+1>=10):I,w=[];for(let P of Rn($,d,s,h)){let N=$.filter(W=>W[0]>=P[0]&&W[1]<=P[1]);if(k(P)&&(!o||N.length===1||N.some(k)))w.push(P);else for(let W of N)k(W)&&w.push([W[0],W[1]])}return w}function Rn(r,h,d,s){let o=[];for(let u of r){let m=o[o.length-1];m&&(u[1]+1-m[0])*s<=1200&&$n(m[1]+1,u[0],h,d)?m[1]=u[1]:o.push([u[0],u[1]])}return o}function $n(r,h,d,s){let o=0;for(let u=r;u<h;u++)(d[u]||s[u])&&o++;return h-r<=29&&o>=h-r-7&&hn(d,r,h)<=10&&hn(s,r,h)<=12}function hn(r,h,d){let s=0,o=0;for(let u=h;u<d;u++)s=r[u]?s+1:0,o=Math.max(o,s);return o}function un(r,h,d,s){let o=r,u=s?r.map((w,P)=>!w&&s[P]):null,m=s?r.map((w,P)=>w&&!s[P]):null,k=Ie(o,d,m,u,!0);if(s){o=new Array(r.length).fill(!1);let w=new Array(r.length).fill(!1);for(let P of k)for(let N=P[0];N<=P[1];N++)o[N]=r[N]&&s[N],w[N]=r[N]&&!s[N];k=Ie(o,d,w,u)}let I=Ce(o),$=s?On(r,s,k,h,d):[];return k.map(w=>{let P=ee(I.slice(w[0],w[1]+1),0),N=pn(s?fn(P,w[0],r,s):P);return[h+(w[0]+N[0])*d,h+(w[0]+N[1]+1)*d]}).concat($)}function pn(r){let h=0,d=r.length-1;for(;d>h&&r[d][1]-r[d][0]+1<10;)d--;for(;h<d&&r[h][1]-r[h][0]+1<10;)h++;return[r[h][0],r[d][1]]}function fn(r,h,d,s){let o=[];for(let u of r){let m=o[o.length-1];m&&!Nn(h+m[1]+1,h+u[0],d,s)?m[1]=u[1]:o.push([u[0],u[1]])}return o}function Nn(r,h,d,s){let o=0;for(let u=r;u<h;u++)if(!d[u]&&!s[u]||(o=s[u]?0:o+1,o>=5))return!0;return!1}function On(r,h,d,s,o){let u=Ce(r),m=(I,$)=>{if(I<0||$>u.length)return!1;let w=0;for(let P=I;P<$;P++)u[P]||w++;return w>=12},k=[];for(let I of Ie(h,o)){if(d.some(W=>W[0]<=I[1]&&I[0]<=W[1]))continue;let $=0;for(let W=I[0];W<=I[1];W++)r[W]&&$++;if($<.5*(I[1]-I[0]+1))continue;let w=-1,P=-1;for(let W=I[0];W<=I[1];W++)u[W]&&(w<0&&(w=W),P=W+1);if(w<0||(P-w)*o<150||!m(w-15,w)||!m(P,P+15))continue;let N=pn(fn(ee(u.slice(I[0],I[1]+1),0),I[0],r,h));k.push([s+(I[0]+N[0])*o,s+(I[0]+N[1]+1)*o])}return k}function _n(r,h){if(r===null)return h||[];if(h===null)return r;let d=[];for(let s of r)for(let o of h){let u=Math.max(s[0],o[0]),m=Math.min(s[1],o[1]);m-u<60||d.push([Math.abs(s[0]-o[0])<=90?o[0]:u,Math.abs(s[1]-o[1])<=90?o[1]:m])}return d}function gn(r,h,d){let s=Math.floor(h*.22),o=Math.floor(d*.22),u=s-1,m=o-1,k=u*m,I=[[0,0],[h-s,0],[0,d-o],[h-s,d-o]],$=I.map(()=>new Uint8Array(k>0?r*k:0)),w=new Array(r).fill(!1),P=-1;function N(O,Q){if(!(k<=0||O<0||O>=r||Q.length<h*d)){for(let K=0;K<I.length;K++){let it=I[K][0],J=I[K][1],rt=$[K],st=O*k;for(let tt=0;tt<m;tt++){let et=(J+tt)*h+it;for(let Ut=0;Ut<u;Ut++){let Jt=Q[et];rt[st++]=Math.min(255,Math.abs(Q[et+1]-Jt)+Math.abs(Q[et+h]-Jt)),et++}}}w[O]=!0}}function W(O,Q,K){let it=$[O],J=new Uint8Array(k);for(let et=0;et<k;et++){K.fill(0);for(let Bn of Q)K[it[Bn*k+et]]++;let Ut=0,Jt=0;for(;Ut+K[Jt]<=Q.length>>1;)Ut+=K[Jt++];J[et]=Jt}let rt=Math.max(1,Array.from(J).sort((et,Ut)=>et-Ut)[Math.floor(k*.92)]),st=[],tt=0;for(let et=0;et<k;et++)J[et]>=rt&&(st.push(et),tt+=J[et]);return st.length===0?null:{corner:O,median:J,mask:st,strength:tt/st.length,whole:tt}}function pt(O,Q,K,it){let J=null;for(let rt=O;rt<Q;rt++){let st=W(rt,K,it);st!==null&&(J===null||st.strength>J.strength)&&(J=st)}return J}function xe(O,Q){let K=$[O.corner],it=new Float64Array(r),J=[];for(let rt of Q){let st=rt*k,tt=0;for(let et of O.mask)tt+=Math.min(K[st+et],O.median[et]);it[rt]=tt/O.whole,J.push(it[rt])}return J.sort((rt,st)=>rt-st),O.score=it,O.usual=J[J.length>>1],O}function Ue(){let O=[];for(let tt=0;tt<r;tt++)w[tt]&&O.push(tt);if(k<=0||O.length<30)return null;let Q=new Int32Array(256),K=tt=>tt!==null&&tt.strength>=25?tt:null,it=tt=>tt!==null&&tt.strength>=30?tt:null,J=pt(2,$.length,O,Q),rt=P<0?K(pt(0,2,O,Q)):P<2?W(P,O,Q):null,st=rt!==null?rt:P<0?K(J):W(P,O,Q);return st===null?null:(P=st.corner,xe(st,O),st.lower=rt!==null&&it(J)!==null?xe(J,O):null,st)}function Ze(O){let Q=I[O.corner][0],K=I[O.corner][1];return{width:h,points:O.mask.map(it=>(K+Math.floor(it/u))*h+Q+it%u),pattern:O.mask.map(it=>O.median[it]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?Ze(O.lower):null,channel:O.corner<2}}function Dn(){let O=Ue();return O===null?null:Ze(O)}function Fn(){let O=Ue();return O===null?null:de(O.score,O.usual,w)}function tn(){let O=Ue();if(O===null)return null;let Q=de(O.score,O.usual,w),K=O.lower;return{strong:Qt(Ze(O)),each:w.map((it,J)=>it?[O.score[J]/O.usual,K?K.score[J]/K.usual:null,Q[J]]:null)}}return{add:N,logo:Dn,gone:Fn,pictures:tn,breaks:(O,Q)=>{let K=Ue();if(K===null)return null;let it=K.lower?de(K.lower.score,K.lower.usual,w):null;return un(de(K.score,K.usual,w),O,Q,it)}}}function Ln(r){return r.lower?Object.assign({},r,{lower:null}):r}function Un(r,h,d){let s=0;for(let o of h)mn(r,o)>=.5*r.usual&&s++;return s>=d*h.length}function mn(r,h){let d=0;for(let s=0;s<r.points.length;s++){let o=r.points[s],u=h[o];d+=Math.min(Math.abs(h[o+1]-u)+Math.abs(h[o+r.width]-u),r.pattern[s])}return d/r.whole}function ze(r){let h=String(r).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let d of h){let s;try{s=atob(d)}catch{continue}if(s.length<20||s.charCodeAt(0)!==252)continue;let o=u=>{if(u<0||u>=s.length)throw new RangeError("short");return s.charCodeAt(u)};try{if(o(13)===5&&!(o(18)&128))return(o(19)&128)!==0;for(let u=16;u+4<=s.length;u++){if(s.substr(u,4)!=="CUEI"||o(u-2)!==2)continue;let m=u+8;if(o(m)&128)continue;m++;let k=o(m);m++,k&128||(m+=1+6*o(m)),k&64&&(m+=5),m+=2+o(m+1);let I=o(m);if([34,48,50,52,54].indexOf(I)>=0)return!0;if([35,49,51,53,55].indexOf(I)>=0)return!1}}catch{return null}return null}return null}function _t(r){let h=[];if(r.some(d=>d.signalled))for(let d of r)for(let s of d.marks){if(!s.opens)continue;let o=null;if(s.duration!==null)o=s.at+s.duration;else{let u=d.marks.filter(m=>m.at>s.at).map(m=>m.at);o=u.length>0?Math.min.apply(null,u):d.end}o!==null&&o>s.at&&h.push([s.at,o])}else{let d=s=>s.end-s.start;for(let s=1;s+1<r.length;s++){let o=r[s-1],u=r[s],m=r[s+1];if(o.end===null||u.end===null||m.end===null)continue;d(u)<10&&d(o)>=60&&d(o)<=420&&d(m)>=60&&d(m)<=420&&h.push([o.start,m.end])}if(h.length>0)for(let s=1;s+1<r.length;s++){let o=r[s-1],u=r[s],m=r[s+1];if(o.end===null||u.end===null)continue;d(u)>=60&&d(u)<=420&&d(o)>420&&(m.end===null||d(m)>420)&&h.push([u.start,u.end])}}return Tt(h,10)}function Tt(r,h){let d=[];for(let s of r.slice().sort((o,u)=>o[0]-u[0])){let o=d[d.length-1];o&&s[0]-o[1]<=h?o[1]=Math.max(o[1],s[1]):d.push([s[0],s[1]])}return d}let G={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},he=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},G),ue=10,Mt=20,dt=.2,pe=6,Rt=90,wt=60,$t=100,Me=3,zt=.25,bt=.7,jt=5,qt=40,Gt=2,fe=24,je=2,ne=.4,Nt=32,qe=60,_e=2,Vt=5,Ot=.5,Ge=.09,nt=.05,ie=1,se=10,ge=90,Ve=2,He=4,gt=180,Pt=20,vt=24,Re=4,We=3,kt=.5,$e=65536,Ht=1e4;function At(r,h){return String.fromCharCode(r[h+4],r[h+5],r[h+6],r[h+7])}function Lt(r){let h=new DataView(r.buffer,r.byteOffset,r.byteLength),d=0;for(;r.length-d>=8;){let s=h.getUint32(d);if(s<8||d+s>$e)return null;if(At(r,d)==="moof")return d+s;d+=s}return null}function Wt(r,h,d,s){let o=[],u=d;for(;s-u>=8;){let m=h.getUint32(u);if(m<8||m>s-u)break;o.push({type:At(r,u),from:u+8,to:u+m}),u+=m}return o}function Ke(r){let h=Lt(r);if(h===null||h>r.length)return null;let d=new DataView(r.buffer,r.byteOffset,r.byteLength),s=Wt(r,d,0,h).pop();if(!s||s.type!=="moof")return null;let o=Wt(r,d,s.from,s.to).filter(k=>k.type==="traf")[0];if(!o)return null;let u=[],m=-1;for(let k of Wt(r,d,o.from,o.to)){if(k.type!=="tfhd"&&k.type!=="trun")continue;let I=k.from;if(k.to-I<8)return null;let $=d.getUint32(I)&16777215;if(k.type==="tfhd"){let w=I+8;if($&1&&(w+=8),$&2&&(w+=4),$&8&&(w+=4),$&16){if(w+4>k.to)return null;m=d.getUint32(w)}}else{let w=d.getUint32(I+4),P=(($&256?1:0)+($&512?1:0)+($&1024?1:0)+($&2048?1:0))*4,N=I+8+($&1?4:0)+($&4?4:0);if(w>Ht||N+w*P>k.to||!($&512)&&m<0)return null;for(let W=0;W<w;W++)u.push($&512?d.getUint32(N+($&256?4:0)):m),N+=P}}return u}function Ct(r,h,d,s){let o=[],u=0,m=0;for(let k=0;k<r.length;k++){let I=r[k];if(I>=0&&I<s.tiny){u++,m+=I;continue}u>=ue&&u<=Mt&&m<=s.mean*u&&I>s.key&&o.push(h+k*d),u=0,m=0}return o}function Kt(r){let h=[];for(let s of r.slice().sort((o,u)=>o-u)){let o=h[h.length-1];o&&s-o[o.length-1]<=dt||(o&&s-o[o.length-1]<=wt?o.push(s):h.push([s]))}let d=[];for(let s=0;s<h.length;s++){let o=h[s],u=h[s+1],m=d[d.length-1];m&&!(m.length>=Me&&o[0]-m[m.length-1]<=$t)&&(m=null),m&&o.length>=Me?m.push(...o):m&&u&&u.length>=Me&&u[0]-o[o.length-1]<=$t?(m.push(...o,...u),s++):d.push(o)}return d.filter(s=>s.length>=pe&&s[s.length-1]-s[0]>=Rt).map(s=>Object.assign([s[1],s[s.length-2]],{first:s[0]}))}function me(r,h){let d=h.filter(s=>s[0]<r[1]&&s[1]>r[1])[0];return d?[r[0],d[1]]:r}function Ye(r,h){let d=h.filter(s=>s.first!==void 0&&s[0]<r[1]&&s[1]>r[0]).map(s=>s.first);return d.length>0?Math.max(r[0],Math.min.apply(null,d)):r[0]}function re(r,h){return h.filter(d=>d[0]<r[1]&&d[1]>r[1]).reduce((d,s)=>Math.max(d,s[1]),r[1])}function Yt(r,h,d){let s=d>0?h:h-jt+1;if(s<0||s+jt>r.length)return null;let o=r.slice(s,s+jt);if(o.some(m=>m[1]===null))return null;let u=m=>m[2]===null||d>0&&m[2]<.5?m[1]:(m[1]+m[2])/2;return u(r[h])>=.5&&o.map(u).sort((m,k)=>m-k)[jt>>1]>=bt}function lt(r,h){let d=h.filter($=>$[1]!==null&&$[0]>=r[0]&&$[0]<=r[1]),s=d.filter($=>$[3]).map($=>$[0]-r[0]).concat([1/0])[0],o=null;for(let $=h.findIndex(w=>w[0]>=r[0])-1;$>=0;$--){let w=Yt(h,$,-1);if(w===null)break;if(w){o=h[$+1][0];break}}let u=null,m=h.findIndex($=>$[0]>r[0]),k=h.findIndex($=>$[0]>r[1]),I=k>0?Yt(h,k,1):null;for(;I===!1;)I=Yt(h,++k,1);if(I){let $=w=>w[2]===null?w[1]:Math.max(w[1],w[2]);for(;;){if(k-1>m&&h[k-1][1]!==null&&$(h[k-1])>=ne){k--;continue}let w=0;for(let P=2;P<=je+2&&w===0;P++)k-P>m&&h.slice(k-P,k).every(N=>N[1]!==null)&&$(h[k-P])>=(P>je+1?bt:.5)&&(w=P);if(w===0)break;k-=w}h[k-1][1]!==null&&(u=h[k-1][0])}return{from:o,to:u,gone:d.filter($=>$[3]).length/Math.max(1,d.length),seen:d.length,away:s}}function ye(r){let h=[];for(let d of r.slice().sort((s,o)=>s-o))(h.length===0||d-h[h.length-1]>dt)&&h.push(d);return h}function be(r){for(let h of[1,2]){let d=r-h*Ot,s=Math.round(d/Vt),o=d-s*Vt;if(s>=h&&s*Vt<=h*Nt&&o>=-Ge&&o<=nt)return!0}return!1}function Xe(r,h,d,s){let o=r[h][0],u=r[d][0],m=-1;for(;m+1<s.length&&s[m+1]<=o+ie;)m++;let k=s.findIndex(w=>w>u+se);if(m<0||k<0||!s.some(w=>w>o+se&&w<u+ie))return!1;for(let w=m+1;w<=k;w++)if(!be(s[w]-s[w-1]))return!1;let I=null,$=u;for(let w=d+1;w<r.length&&r[w][1]!==null&&r[w][3];w++)I===null&&(I=r[w][0]),$=r[w][0];return I!==null&&$-u>=qe&&s.filter(w=>w>I+se&&w<=$+ie).length>=_e}function Xt(r,h,d,s){let o=r.filter(w=>w[0]>=h&&w[0]<=d),u=ye(s),m=0,k=null,I=null,$=()=>{k!==null&&o[I][0]-o[k][0]>m&&!Xe(o,k,I,u)&&(m=o[I][0]-o[k][0]),k=null};return o.forEach((w,P)=>{w[1]!==null&&(w[3]?$():(k===null&&(k=P),I=P))}),$(),m}function Ne(r,h,d,s,o,u){let m=[];for(let k of r){let I=u&&d!==null?lt(k,d):null,$=I===null?null:o&&I.from!==null?I.from:k[0],w=I===null?null:bn(I,s,o);if(I!==null&&Je(I)&&w!==null&&w>$)Xt(d,$,w,[])<=Nt&&m.push(Object.assign([k[0],k[1]],{first:k.first,from:$,to:w}));else{if(I!==null&&Je(I)&&w!==null)continue;h.some(P=>P[0]<=k[0]&&k[1]<=P[1])&&m.push(k)}}return m}function oe(r,h,d,s,o=[]){if(!s)return r;let u=lt(r,h),m=bn(u,d,!1);return m===null||!Je(u)?r:m<=r[0]?null:Xt(h,r[0],m,o)<=Nt?Object.assign([r[0],m],{first:r.first,placed:!0}):null}function It(r,h,d,s){let o=[],u=null,m=0,k=!1;for(let P=0;P<h.length;P++){let N=h[P];N[1]!==null&&N[3]?(u===null?(u=[N[0],N[0]],k=P>0&&h[P-1][1]!==null&&!h[P-1][3]):u[1]=N[0],m=0):u!==null&&++m>Ve&&(k&&o.push(u),u=null,m=0)}u!==null&&k&&o.push(u);let I=r.slice().sort((P,N)=>P-N),$=(P,N)=>N.some(W=>P.first<W[1]&&P[1]>W.first),w=[];for(let P of o){if(P[1]-P[0]<ge||P[1]-P[0]>1200)continue;let N=[];for(let pt of I)pt<=P[0]-d||pt>P[1]+Pt||(N.length===0||pt-N[N.length-1]>dt)&&N.push(pt);if(N.length<He||N.some((pt,xe)=>xe>0&&pt-N[xe-1]>gt))continue;let W=Object.assign([N[1],N[N.length-2]],{first:N[0]});!$(W,s)&&!$(W,w)&&w.push(W)}return w}function ae(r,h,d,s,o){let u=o?It(h,d,s,r).map(m=>oe(m,d,s,!0,h)).filter(m=>m!==null&&m.placed):[];return r.map(m=>oe(m,d,s,o,h)).filter(m=>m!==null).concat(u)}function Qe(r,h){if(!/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>/.test(r)||r.indexOf("<![CDATA[")!==-1)return null;let d=[],s=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,o=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,u;for(;(u=s.exec(r))!==null;){if(u[1].slice(-1)==="/")continue;o.lastIndex=s.lastIndex;let m=o.exec(r);if(m===null)return null;let k=r.slice(s.lastIndex,m.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(k!==""){let I=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(u[1]);if(I===null)return null;d.push([h+Number(I[1])*3600+Number(I[2])*60+Number(I[3]),k])}s.lastIndex=o.lastIndex}return d}function Oe(r,h){let d=h,s=[];for(let o of r)if(!(o.time+o.duration<=d)){if(!Array.isArray(o.cues)||!(o.duration>0)||!(o.time<=d+kt)||o.cues.some(u=>!(u[0]>=o.time-kt&&u[0]<=o.time+o.duration+kt)))break;for(let u of o.cues)s.push(u);d=o.time+o.duration}return s.sort((o,u)=>o[0]-u[0]||o[1].length-u[1].length),{until:d,each:s}}function Le(r){for(let h=1;h<r.length;h++){let d=r[h-1],s=r[h];if(d[1].length>=Re&&s[1].length>d[1].length&&s[1].indexOf(d[1])===0&&s[0]-d[0]<=We)return d[0]}return null}function yn(r,h,d,s){if(!d)return null;let o=lt(Object.assign([r,r],{first:r}),h).to;if(o===null)return null;let u=o;if(s!==null){let m=Oe(s===void 0?[]:s,r);if(!(m.until>=o+We))return null;let k=Le(m.each.filter(I=>I[0]>=r));k!==null&&k<o&&(u=k)}return u-vt>r?u-vt:null}function Je(r){return r.seen>0&&r.gone>=zt&&r.away<=fe}function bn(r,h,d){return r.to===null?null:r.to-(d?0:Gt*h)}function Qt(r){return r.channel&&r.strength>=qt}function ve(r,h){let d=[],s=[];for(let o of r.concat([[1/0,null,null,!1]])){if(o[1]!==null&&o[3]){s.push(o[0]);continue}s.length>=h&&d.push([s[0],s[s.length-1]]),s=[]}return d}return{runs:ee,captionBreaks:dn,gone:de,solid:Ce,logoBreaks:un,combine:_n,track:gn,score:mn,alone:Ln,seenIn:Un,opens:ze,markedBreaks:_t,merge:Tt,moofEnd:Lt,frameSizes:Ke,separatorEnds:Ct,separatedBreaks:Kt,reachSeparated:me,offeredFrom:Ye,askedEnd:re,placed:lt,recordingSeparated:Ne,livePlaced:oe,awaySeparated:It,liveSeparated:ae,tail:yn,cues:Qe,captions:Oe,typed:Le,away:ve,BLACKS:G,PLAYED:he,SEP_WIDE_GAP_S:$t,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function wi(y){let St=F.LOGO_MAX_S+160,yt=St+120,ut=3,si=2e4,ri=400,Cn=4096,Ft=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),In=6,Mn=2,Bt=480,ee=20,dn=8,de=20,Ce=64,Ie=5,Rn=1,$n=8,hn=60,un=4,pn=3e4,fn=4e3,Nn=60,On=F.LOGO_MAX_S,_n=150,gn=1e4,Ln=5*60*1e3,Un=10,mn=2,ze=2e4,_t=240,Tt=135,G=0,he=null,ue=!1,Mt=null,dt=null,pe=[],Rt=[],wt="none",$t=null,Me=null,zt=!1,bt=!1,jt=[],qt=new Map,Gt=new Map,fe=[],je=0,ne=new Map,Nt=[],qe=0,_e="none",Vt=[],Ot=null,Ge=[],nt=null,ie="none",se=-1/0,ge=0,Ve=new Map,He=null,gt=new Map,Pt=new Map,vt=new Map,Re=0,We=0,kt=null,$e=!1,Ht=null,At=!1,Lt="none",Wt=[],Ke=0,Ct=new Map,Kt=new Map,me=[],Ye=[],re=0,Yt="",lt=!1,ye=[],be=[],Xe=-1/0,Xt=[],Ne=0,oe=new Map,It=[],ae=null,Qe=0,Oe=[],Le=0;function yn(a){let l=String(a).indexOf("?");return l<0?String(a):String(a).slice(0,l)}function Je(a,l){try{let f=a&&a.contentId,g=!!y.isLive(),p=f?yn(f):null;Mt=f||null;let v=l&&l.live_thumbnails_url;dt=g&&typeof v=="string"&&v.indexOf("https://")===0?v.replace(/\/+$/,""):null;let b=l&&l.tail_thumbnails_url;bt=dt===null&&g&&typeof b=="string"&&b.indexOf("https://")===0,bt&&(dt=b.replace(/\/+$/,"")),At=g&&!!(l&&l.separated_breaks===!0);let x=!g&&!!(l&&l.recording)&&p!==null;if(Me=x?bn(l.sheets):null,zt=(x||At)&&l.placed_breaks===!0,p!==null&&p===he&&g===ue){x&&/^error/.test(wt)&&($t={url:Mt,name:he,mine:G});return}G++,he=p,ue=g,kt=null,$e=y.show(!1),pe=[],Rt=[],wt=x?"waiting":"none",Nt=[],qe=0,_e="none",Vt=[],Ot=null,Ge=[],jt=[],qt=new Map,Gt=new Map,fe=[],nt=null,ie="none",se=-1/0,ge=0,He=null,gt=new Map,Pt=new Map,vt=new Map,Lt=At?"waiting":"none",Wt=[],Ke=0,Ct=new Map,Kt=new Map,me=[],Ye=[],re=0,Yt="",lt=!1,ye=[],be=[],Xe=-1/0,Xt=[],Ne=0,oe=new Map,It=[],ae=null,Qe=0,Oe=[],Le=0,$t=x?{url:Mt,name:he,mine:G}:null,je=0}catch{wt="error"}}function bn(a){if(!a||typeof a!="object")return null;let{interval:l,first:f,last:g,across:p,urls:v}=a,b=x=>Number.isInteger(x)&&x>=0;return!(typeof l=="number"&&l>0&&l<=600)||!b(f)||!b(g)||f>g||!Number.isInteger(p)||p<1||p>100||!Array.isArray(v)||v.length===0||v.length>_n||!v.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:l,first:f,last:g,across:p,urls:v.slice()}}function Qt(a,l,f){let g=new Array(a.length),p=0,v=async()=>{for(;p<a.length;){let x=p++;g[x]=await f(a[x],x)}},b=[];for(let x=0;x<Math.min(l,a.length);x++)b.push(v());return Promise.all(b).then(()=>g)}async function ve(a){let l=new AbortController,f=setTimeout(()=>l.abort(),ze);try{let g=await fetch(a,{credentials:"omit",signal:l.signal});if(!g.ok)throw new Error("http "+g.status);return await g.text()}finally{clearTimeout(f)}}function r(a,l,f){return new Promise(g=>{let p=new Image,v=setTimeout(()=>{p.onload=null,p.onerror=null,g(null)},ze);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(v);try{Ht===null&&(Ht=document.createElement("canvas")),(Ht.width!==l||Ht.height!==f)&&(Ht.width=l,Ht.height=f);let b=Ht.getContext("2d",{willReadFrequently:!0});b.drawImage(p,0,0,l,f),g(b.getImageData(0,0,l,f).data)}catch{g(null)}},p.onerror=()=>{clearTimeout(v),g(null)},p.src=a})}function h(a,l,f){let g=new Uint8Array(_t*Tt),p=0;for(let v=0;v<Tt;v++){let b=(v*l+f)*4;for(let x=0;x<_t;x++)g[p++]=a[b]*77+a[b+1]*150+a[b+2]*29>>8,b+=4}return g}function d(a){let l=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(a||"");return l?Number(l[1]||0)*3600+Number(l[2]||0)*60+Number(l[3]||0):NaN}function s(a,l){let f=[];for(let g=a.firstElementChild;g;g=g.nextElementSibling)g.localName===l&&f.push(g);return f}function o(a,l){let f=s(a,"BaseURL")[0];return f&&f.textContent?new URL(f.textContent.trim(),l).href:l}function u(a,l,f,g){let p=g||s(a,"Representation")[0];if(!p)return[];let v=s(a,"SegmentTemplate")[0]||s(p,"SegmentTemplate")[0],b=v&&v.getAttribute("media");if(!b)return[];let x=Number(v.getAttribute("timescale")||1),E=Number(v.getAttribute("presentationTimeOffset")||0),A=(L,U,B)=>L.replace(new RegExp("\\$"+U+"(?:%0(\\d+)d)?\\$","g"),(X,ot)=>ot?String(B).padStart(Number(ot),"0"):String(B)),R=(L,U)=>new URL(A(A(b.split("$RepresentationID$").join(p.getAttribute("id")),"Time",L),"Number",U),l).href,z=[],V=s(v,"SegmentTimeline")[0];if(V){let L=0,U=Number(v.getAttribute("startNumber")||1),B=s(V,"S");for(let X=0;X<B.length;X++){let ot=B[X];ot.getAttribute("t")!==null&&(L=Number(ot.getAttribute("t")));let mt=Number(ot.getAttribute("d")),Se=Number(ot.getAttribute("r")||0);if(!(mt>0))return[];if(Se<0){let en=X+1<B.length?B[X+1].getAttribute("t"):null,$i=en!==null?Number(en):f*x+E;Se=Math.ceil(($i-L)/mt)-1}if(!(Se>=0))return[];for(let en=0;en<=Se;en++)if(z.push({time:(L-E)/x,duration:mt/x,url:R(L,U)}),L+=mt,U++,z.length>gn)return[]}return z}let M=Number(v.getAttribute("duration"))/x,D=Number(v.getAttribute("startNumber")||1);if(!(M>0))return[];let H=0;v.getAttribute("eptDelta")!==null?H=Number(v.getAttribute("eptDelta"))/x:H=(D-1)*M-E/x,H<0&&-H<M||(H=0);let Y=v.getAttribute("endNumber")!==null?Number(v.getAttribute("endNumber")):D+Math.ceil((f-H)/M)-1;if(!(Y>=D)||Y-D+1>gn)return[];for(let L=D;L<=Y;L++)z.push({time:(L-D)*M+H,duration:M,url:R("",L)});return z}function m(a){for(let l of s(a,"AdaptationSet")){if(l.getAttribute("contentType")!=="video"&&!/^video\//.test(l.getAttribute("mimeType")||""))continue;let f=s(l,"Representation")[0],g=s(l,"SegmentTemplate")[0]||f&&s(f,"SegmentTemplate")[0];if(!g)continue;let p=Number(g.getAttribute("presentationTimeOffset")||0)/Number(g.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function k(a,l){if(a.length===0)return null;let f=/<p\b[^>]*>([\s\S]*?)<\/p>/g,g=0,p=await Qt(a,4,async v=>{if(l!==G)return!0;try{let b=await ve(v.url).catch(()=>ve(v.url)),x;for(f.lastIndex=0;(x=f.exec(b))!==null;)if(x[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return g++,!0}});if(l!==G)throw new Error("superseded");if(g*20>p.length)throw new Error("captions unread");return F.captionBreaks(p,a[0].time,a[0].duration)}async function I(a,l,f,g,p,v,b){if(a.length===0||a.length>_n||f!==1||!(l>0))return null;let x=l,E=a[0].duration/x,A=F.track(a.length*x,_t,Tt),R=async U=>(await Qt(U,1,async X=>{if(p!==G)return!1;let ot=await r(a[X].url,l*_t,Tt);if(ot===null&&p===G&&(ot=await r(a[X].url,l*_t,Tt)),ot===null)return!1;for(let mt=0;mt<x;mt++)v(X*x+mt)&&A.add(X*x+mt,h(ot,l*_t,mt*_t));return!0})).every(X=>X),z=a.map((U,B)=>B).filter(U=>Array.from({length:x},(B,X)=>U*x+X).some(v));if(!await R(b?z:z.filter(U=>U%2===0)))throw new Error("thumbnails unread");let V=A.gone();if(V===null)return null;let M=U=>{if(U<0||U>=a.length)return!1;for(let B=U*x;B<(U+1)*x;B++)if(V[B])return!0;return!1};if(!b&&!await R(z.filter(U=>U%2===1&&(M(U-1)||M(U+1)))))throw new Error("thumbnails unread");let D=A.pictures();if(D===null)return null;let H=[];D.each.forEach((U,B)=>{let X=a[0].time+B*E;X>=0&&X<=g&&H.push(U===null?[X,null,null,!1]:[X,U[0],U[1],U[2]])});let Y=Math.max(0,E-4);return{breaks:(A.breaks(a[0].time,E)||[]).map(U=>[U[0],U[1]-Y]).filter(U=>U[1]>U[0]),pictures:H,step:E,strong:D.strong}}async function $(a,l,f){if(ne.has(l)){let g=ne.get(l);pe=g.breaks,Rt=g.blacks===null?[]:P(g),wt="known",g.blacks===null&&await w(g,f);return}wt="searching";try{let g=new DOMParser().parseFromString(await ve(a),"application/xml").documentElement,p=g?s(g,"Period"):[],v=g?d(g.getAttribute("mediaPresentationDuration")):NaN;if(g&&(g.getAttribute("type")==="dynamic"||!(v>0)))throw new Error("not whole yet");if(!g||p.length!==1){f===G&&(wt="not a recording");return}let b=o(p[0],o(g,a)),x=null,E=null,A=!1;for(let D of s(p[0],"AdaptationSet")){let H=s(D,"Representation")[0],Y=D.getAttribute("mimeType")||H&&H.getAttribute("mimeType")||"",L=D.getAttribute("contentType")||Y.split("/")[0];if(L==="text"&&x===null)x=await k(u(D,b,v),f);else if(L==="image"&&!A){A=!0;let U=s(D,"EssentialProperty").concat(H?s(H,"EssentialProperty"):[]).filter(X=>/thumbnail_tile$/.test(X.getAttribute("schemeIdUri")||""))[0],B=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");B&&(E=await I(u(D,b,v),Number(B[1]),Number(B[2]),v,f,()=>!0,zt))}if(f!==G)return}let R=A?null:Me;if(R!==null){let D=m(p[0]),H=R.urls.map((Y,L)=>({time:L*R.across*R.interval-D,duration:R.across*R.interval,url:Y}));if(E=await I(H,R.across,1,v,f,Y=>Y>=R.first&&Y<=R.last,!0),f!==G)return}let z=E===null?null:E.breaks,V=F.combine(x,z).filter(D=>D[0]>0&&D[1]<v),M={breaks:V,blacks:null,pictures:E&&E.pictures,step:E&&E.step,strong:!!E&&E.strong,period:p[0],base:b,total:v};if(ne.set(l,M),ne.size>20&&ne.delete(ne.keys().next().value),f!==G)return;pe=V,wt="found "+V.length+" (captions "+(x===null?"none":x.length)+", logo "+(z===null?"none":z.length)+(R!==null?" from sheets":"")+")",await w(M,f)}catch(g){f===G&&(wt="error: "+String(g&&g.message).slice(0,40),setTimeout(()=>{f===G&&/^error/.test(wt)&&($t={url:a,name:l,mine:f})},Ln*2**Math.min(je++,12)))}}async function w(a,l){let f=a.breaks.concat(zt&&a.pictures!==null?F.away(a.pictures,mn):[]);if(f.length===0){a.blacks=[];return}let g=await N(a.period,a.base,a.total,f,l);g!==null&&(a.blacks=g,l===G&&(Rt=P(a),Lt+=", breaks "+Rt.length+" (placed "+Rt.filter(p=>p.to!==void 0).length+")"))}function P(a){return F.recordingSeparated(a.blacks,a.breaks,a.pictures,a.step,a.strong,zt)}async function N(a,l,f,g,p){let v=[];O(a).forEach((M,D)=>{for(let H of u(M.set,o(M.rep,o(M.set,l)),f,M.rep))v.push({time:H.time,duration:H.duration,url:H.url,height:D})});let b=new Map,x=F.SEP_WIDE_GAP_S,E=g.map(M=>[Math.max(0,M[0]-x),Math.min(f,M[1]+x)]),A=()=>{let M=[];return b.forEach(D=>{typeof D!="string"&&M.push(...D)}),M};for(;;){let M=[];v.forEach((H,Y)=>{!b.has(Y)&&(!lt||H.height===Ft)&&E.some(L=>H.time+H.duration>L[0]&&H.time<L[1])&&M.push(Y)});for(let H=0;H<ut&&M.length>0;H++){let Y=await Qt(M,lt?Mn:In,U=>p===G?K(v[U]):"stopped");if(p!==G)return null;let L=await it(M.map(U=>v[U]),Y);if(p!==G)return null;if(L){lt=!0,M=M.filter(U=>v[U].height===Ft),H=-1;continue}M.forEach((U,B)=>b.set(U,Y[B])),M=M.filter((U,B)=>typeof Y[B]=="string")}let D=W(E,A(),0,f);if(D.every((H,Y)=>H[0]===E[Y][0]&&H[1]===E[Y][1]))break;E=D}let R=Array.from(b.entries()).filter(([M])=>!lt||v[M].height===Ft);if(R.length===0)return null;let z=R.filter(([,M])=>typeof M=="string").length,V=A();return Lt="segments "+R.length+(lt?" whole "+Ft+"p":"")+", blacks "+V.length+(z>0?", failed "+z:""),z*Un>R.length?null:F.separatedBreaks(V)}function W(a,l,f,g){let p=F.SEP_WIDE_GAP_S,v=b=>l.some(x=>x>b-p&&x<b+p);return a.map(b=>[b[0]>f&&v(b[0])?Math.max(f,b[0]-p):b[0],b[1]<g&&v(b[1])?Math.min(g,b[1]+p):b[1]])}function pt(a,l,f,g,p){let v=F.SEP_WIDE_GAP_S,b=a.slice();g?b.push([f-Bt,f+v]):l===null&&!p&&b.push([f-Bt,f+Bt]);for(let E of l||[])b.some(A=>E>=A[0]&&E<=A[1])||b.push([E-v,E+v]);b.sort((E,A)=>E[0]-A[0]);let x=[];for(let E of b){let A=x[x.length-1];A&&E[0]<=A[1]?A[1]=Math.max(A[1],E[1]):x.push([E[0],E[1]])}return x.filter(E=>E[1]>=f-2*Bt)}async function xe(a){try{let l=new DOMParser().parseFromString(await ve(Mt),"application/xml").documentElement;if(!l||a!==G)return;let f=Date.parse(l.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(f)){_e="no start time";return}let g=s(l,"Period"),p=g.map(x=>d(x.getAttribute("start"))),v=null,b=g.map((x,E)=>{let A=isFinite(p[E])?f+p[E]:v!==null?v:f,R=d(x.getAttribute("duration")),z=isFinite(R)?A+R:E+1<p.length&&isFinite(p[E+1])?f+p[E+1]:null,V=s(x,"EventStream").filter(D=>(D.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),M=[];for(let D of V){let H=Number(D.getAttribute("timescale")||1),Y=Number(D.getAttribute("presentationTimeOffset")||0);for(let L of s(D,"Event")){let U=F.opens(new XMLSerializer().serializeToString(L));if(U===null)continue;let B=Number(L.getAttribute("duration")||0)/H;M.push({at:A+(Number(L.getAttribute("presentationTime")||0)-Y)/H,duration:B>0?B:null,opens:U})}}return v=z,{start:A,end:z,marks:M,signalled:V.length>0}});Nt=F.markedBreaks(b),_e="periods "+g.length+", breaks "+Nt.length,bt&&(jt=Ue(l,f)),At&&(Wt=Dn(l,f),oe=Fn(l,f,Wt),Ke=Date.now()/1e3,Xt=Xt.filter(x=>{let E=oe.get(x.name);return E&&st(E,x.sizes),!E}))}catch(l){a===G&&(_e="error: "+String(l&&l.message).slice(0,40))}}function Ue(a,l){let f=[],g=Date.now()/1e3,p=o(a,Mt);for(let v of s(a,"Period")){let b=l+(d(v.getAttribute("start"))||0),x=s(v,"AdaptationSet").filter(M=>M.getAttribute("contentType")==="text"),E=x.filter(M=>s(M,"Role").some(D=>D.getAttribute("value")==="caption"))[0]||x[x.length-1],A=E&&s(E,"Representation")[0],R=A&&(s(E,"SegmentTemplate")[0]||s(A,"SegmentTemplate")[0]);if(!R||!s(R,"SegmentTimeline")[0])continue;let z=b-Number(R.getAttribute("presentationTimeOffset")||0)/Number(R.getAttribute("timescale")||1),V=o(A,o(E,o(v,p)));for(let M of u(E,V,g-b,A)){let D=b+M.time;f.push({time:D,duration:M.duration,url:M.url,origin:z,key:Math.round(D*100)})}}return f}async function Ze(a,l,f){let g=jt.filter(b=>b.time<l&&b.time+b.duration>a).slice(0,ri),p=g.filter(b=>!qt.has(b.key)&&(Gt.get(b.key)||0)<ut);if(await Qt(p,4,async b=>{if(f===G)try{let x=await ve(b.url);if(f!==G)return;let E=x.length>si?null:F.cues(x,b.origin);if(E===null)throw new Error("not a caption segment");qt.set(b.key,E),Gt.delete(b.key)}catch{f===G&&Gt.set(b.key,(Gt.get(b.key)||0)+1)}}),f!==G)return[];let v=(a-yt)*100;for(let b of Array.from(qt.keys()))b<v&&qt.delete(b);for(let b of Array.from(Gt.keys()))b<v&&Gt.delete(b);return g.map(b=>({time:b.time,duration:b.duration,cues:qt.has(b.key)?qt.get(b.key):null}))}function Dn(a,l){let f=[],g=Date.now()/1e3,p=o(a,Mt);for(let v of s(a,"Period")){let b=l+(d(v.getAttribute("start"))||0);O(v).forEach((x,E)=>{let A=s(x.set,"SegmentTemplate")[0]||s(x.rep,"SegmentTemplate")[0];if(!A||!s(A,"SegmentTimeline")[0])return;let R=o(x.rep,o(x.set,o(v,p)));for(let z of u(x.set,R,g-b,x.rep)){let V=b+z.time;f.push({time:V,duration:z.duration,url:z.url,height:E,key:E+" "+V})}})}return f}function Fn(a,l,f){let g=new Map(f.map(b=>[tn(b.url),b])),p=Date.now()/1e3,v=o(a,Mt);for(let b of s(a,"Period")){let x=l+(d(b.getAttribute("start"))||0),E=new Set(Array.from(O(b).values()).map(A=>A.rep));for(let A of s(b,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let R of s(A,"Representation")){let z=Number(R.getAttribute("height")||A.getAttribute("height"));if(!F.PLAYED[z]||E.has(R))continue;let V=s(A,"SegmentTemplate")[0]||s(R,"SegmentTemplate")[0];if(!V||!s(V,"SegmentTimeline")[0])continue;let M=o(R,o(A,o(b,v)));for(let D of u(A,M,p-x,R))g.set(tn(D.url),{time:x+D.time,duration:D.duration,height:z})}}return g}function tn(a){let l=yn(a);return l.slice(l.lastIndexOf("/")+1)}function O(a){let l=new Map;for(let f of s(a,"AdaptationSet"))if(!(f.getAttribute("contentType")!=="video"&&!/^video\//.test(f.getAttribute("mimeType")||"")))for(let g of s(f,"Representation")){let p=Number(g.getAttribute("bandwidth")),v=Number(g.getAttribute("height")||f.getAttribute("height"));if(!(p>0)||!F.BLACKS[v])continue;let b=l.get(v);(!b||p<Number(b.rep.getAttribute("bandwidth")))&&l.set(v,{set:f,rep:g})}return l}async function Q(a,l){let f=new AbortController,g=setTimeout(()=>f.abort(),ze);try{let p={credentials:"omit",signal:f.signal};l!==null&&(p.headers={Range:"bytes=0-"+(l-1)});let v=await fetch(a,p);if(!v.ok)return"http "+v.status;let b=new Uint8Array(await v.arrayBuffer());return l!==null&&b.length>l?b.subarray(0,l):b}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(g)}}async function K(a){let l=await Q(a.url,lt?null:Cn);if(typeof l=="string")return l;let f=F.moofEnd(l);if(f===null)return"no header";if(f>l.length&&(l=await Q(a.url,f)),typeof l=="string")return l;let g=F.frameSizes(l);return g===null||g.length===0?"no frames":F.separatorEnds(g,a.time,a.duration/g.length,F.BLACKS[a.height])}async function it(a,l){if(lt||a.length===0||!l.every(v=>v==="TypeError"))return!1;let f=a.filter(v=>v.height===Ft).pop(),g=f?await Q(f.url,null):"none",p=typeof g=="string"?g:await Q(f.url,Cn);return typeof g!="string"&&p==="TypeError"}function J(a){if(a===void 0)return!1;let l=a.times-ut;return l<0||l<un&&Date.now()/1e3-a.at>=hn*2**l}function rt(a,l){try{if(!At||!l)return;let f=F.frameSizes(l instanceof Uint8Array?l:new Uint8Array(l));if(f===null||f.length===0)return;let g=tn(a),p=oe.get(g);p?st(p,f):(Xt.push({name:g,sizes:f}),Xt.length>Ce&&Xt.shift())}catch{}}function st(a,l){for(let p of F.separatorEnds(l,a.time,a.duration/l.length,F.PLAYED[a.height]))ye.push(p);let f=[];for(let p of be.concat([[a.time,a.time+a.duration]]).sort((v,b)=>v[0]-b[0])){let v=f[f.length-1];v&&p[0]<=v[1]+.1?v[1]=Math.max(v[1],p[1]):f.push([p[0],p[1]])}Xe=a.time,Ne++;let g=Xe-2*Bt;ye=ye.filter(p=>p>=g),be=f.filter(p=>p[1]>=g).map(p=>[Math.max(p[0],g),p[1]])}async function tt(a,l,f,g,p){let v=a-Bt,x=Wt.reduce((L,U)=>Math.max(L,U.time+U.duration),-1/0)+(Date.now()/1e3-Ke)-$n,E=Math.min(l-Rn,x,a+Bt),A=f,R=ae===null||a<ae-Ie||a>ae+(A-Qe)+Ie,z=be.some(L=>L[0]<=a&&L[1]>=a+ee),V=g.some(L=>L[0]<=a-dn&&L[1]>=a-dn),M=R&&(ae===null||!(z&&V));ae=a,Qe=A,M&&(Le=A),It=pt(It,z?ye:null,a,M,A-Le<de);let D=()=>{let L=[];for(let U of Ct.values())for(let B of U.ends)L.push(B);return L},H=new Set;for(;;){let L=Wt.filter(B=>(!lt||B.height===Ft)&&B.time+B.duration>v&&B.time<E&&!H.has(B.key)&&It.some(X=>B.time+B.duration>X[0]&&B.time<X[1])&&(!Ct.has(B.key)||J(Kt.get(B.key))));if(L.forEach(B=>H.add(B.key)),L.length>0){let B=await Qt(L,lt?Mn:In,K);if(p!==G)return;let X=await it(L,B);if(p!==G)return;if(X){lt=!0,re+=L.length,Yt="TypeError",Lt="segments "+Ct.size+", whole "+Ft+"p next, failed "+re+" ("+Yt+")";return}L.forEach((ot,mt)=>{let Se=typeof B[mt]=="string";Se?(Kt.set(ot.key,{times:(Kt.has(ot.key)?Kt.get(ot.key).times:0)+1,at:Date.now()/1e3}),re++,Yt=B[mt]):Kt.delete(ot.key),Ct.set(ot.key,{time:ot.time,ends:Se?[]:B[mt]})})}let U=W(It,D(),v,E);if(U.every((B,X)=>B[0]===It[X][0]&&B[1]===It[X][1]))break;It=U}for(let L of Array.from(Ct.keys()))Ct.get(L).time>=a-2*Bt||(Ct.delete(L),Kt.delete(L));let Y=D();me=F.separatedBreaks(Y),Ye=Y,Lt="segments "+Ct.size+(lt?" whole "+Ft+"p":"")+", blacks "+Y.length+", breaks "+me.length+(re>0?", failed "+re+" ("+Yt+")":"")+(Ne>0?", played "+Ne:"")}async function et(a,l,f){let g=[];for(let x=a;x<=l;x+=4)(!gt.has(x)||vt.has(x)&&vt.get(x)<ut)&&g.push(x);if(g.length===0)return;let p=nt,v=dt,b=await Qt(g,4,async x=>{if(f!==G)return null;let E=await r(v+"/"+x,_t,Tt);if(E===null)return null;let A=h(E,_t,0);return[F.score(p,A),p.lower?F.score(p.lower,A):null]});f!==G||p!==nt||g.forEach((x,E)=>{b[E]===null?vt.set(x,(vt.get(x)||0)+1):vt.delete(x),gt.set(x,b[E]===null?p.usual:b[E][0]),p.lower&&Pt.set(x,b[E]===null?p.lower.usual:b[E][1])})}async function Ut(a,l){let f=dt;return(await Qt(a,4,async g=>{if(l!==G)return null;let p=await r(f+"/"+g,_t,Tt);return p===null?null:h(p,_t,0)})).filter(g=>g!==null)}function Jt(a){if(a.length===0)return null;let l=F.track(a.length,_t,Tt);return a.forEach((f,g)=>l.add(g,f)),l.logo()}async function Bn(a,l,f){let g=[];for(let x=a-1200;x<=Math.min(l,a+1200);x+=28)g.push(x);let p=await Ut(g,f);if(f!==G)return;if(p.length===0){oi(a);return}let v=Jt(p);v!==null&&v.channel&&Ve.set(dt,F.alone(v));let b=null;if(v===null){let x=Ve.get(dt);if(x&&F.seenIn(x,p,.4))b=x;else if(He!==dt){let E=await Ti(a,f);if(f!==G)return;E!==null&&(Ve.set(dt,E),F.seenIn(E,p,.4)&&(b=E))}}se=a,nt=b||v,gt=new Map,Pt=new Map,vt=new Map,ie=nt===null?"none in "+p.length+" pictures":"strength "+Math.round(nt.strength)+(nt.lower?", lower one "+Math.round(nt.lower.strength):"")+(b!==null?", kept":""),nt===null?oi(a):ge=0}function oi(a){se=a-900+Math.min(900,120*2**ge),120*2**ge<900&&ge++}async function Ti(a,l){let f=null;for(let g=0;g<3;g++){let p=a-1200-g*2*1200,v=[];for(let E=p-2*1200;E<p;E+=28)v.push(E);let b=await Ut(v,l);if(l!==G)return null;if(b.length===0){if(g===0)return null;break}let x=Jt(b);if(x!==null&&x.channel){f=F.alone(x);break}}return He=dt,f}function ai(a){let l=a;for(;gt.has(l-4);)l-=4;let f=[],g=[];for(let v=l;gt.has(v);v+=4)f.push(gt.get(v)),nt.lower&&g.push(Pt.has(v)?Pt.get(v):nt.lower.usual);let p=f.map(()=>!0);return{first:l,gone:F.gone(f,nt.usual,p),lowerGone:nt.lower?F.gone(g,nt.lower.usual,p):null}}async function Pi(a,l,f,g=!0){let p=Math.floor(a/4)*4,v=Math.floor((l-12)/4)*4;if(p>v)return;let b=Math.abs(p-se),x=Vt.some(A=>A[0]<=p&&p<=A[1])&&b<=900+F.LOGO_MAX_S;if(b>900&&!x&&await Bn(p,v,f),nt===null||f!==G)return;await et(p-64,Math.min(v,p+88),f);for(let A=0;A<4;A++){if(f!==G||!gt.has(p))return;let R=ai(p),z=R.gone.length,V=R.first+z*4,M=F.runs(F.solid(R.gone),F.BRIDGE).concat(R.lowerGone?F.runs(F.solid(R.lowerGone),F.BRIDGE):[]),D=M.some(L=>L[1]+F.AROUND>=z&&(z-L[0])*4<=St),H=(p-R.first)/4,Y=M.some(L=>L[0]<F.AROUND&&L[1]>=H&&(L[1]+1)*4<=St);if(D&&V<=v)await et(V,Math.min(v,V+120),f);else if(g&&Y&&R.first>p-St)await et(R.first-120,R.first-4,f);else break}if(f!==G||nt===null||!gt.has(p))return;let E=ai(p);if(Vt=bt?[]:F.logoBreaks(E.gone,E.first,4,E.lowerGone),zt||bt){let A=E.gone.map((R,z)=>{let V=E.first+z*4;if(vt.has(V))return[V,null,null,!1];let M=nt.lower&&Pt.has(V)?Pt.get(V)/nt.lower.usual:null;return[V,gt.get(V)/nt.usual,M,R]});if(bt){let R=nt.channel&&A.length>0?await Ze(A[0][0],A[A.length-1][0],f):[];if(f!==G)return;fe=R}Ot={channel:nt.channel,each:A}}for(let A of Array.from(gt.keys()))A<p-yt&&gt.delete(A);for(let A of Array.from(Pt.keys()))A<p-yt&&Pt.delete(A);for(let A of Array.from(vt.keys()))A<p-yt&&vt.delete(A)}function Ai(a){let l=Nt.filter(f=>f[0]<=a+Nn).pop();return l&&a<l[1]+On?l[1]:null}function zn(){let a=y.liveRange(),l=y.currentTime();if(!a||typeof l!="number"||!isFinite(l)||!isFinite(a.end))return null;let f=y.absoluteTime(l),g=y.absoluteTime(a.end),p=Date.now()/1e3;return typeof f!="number"||typeof g!="number"||!(f>p-86400&&f<p+600)||!(g>=f)?null:{at:f,end:g,wall:p}}async function Ci(a){if(Re!==a){Re=a;try{let l=zn(),f=Oe;if(Oe=be,l===null)return;let g=l.end-l.at>60;if((g||At)&&Date.now()-qe>=pn&&Mt&&(qe=Date.now(),await xe(a)),!g)return;if(At&&a===G&&await tt(l.at,l.end,l.wall,f,a),dt!==null&&a===G){let p=bt?Ai(l.at):l.at;p!==null&&await Pi(p,l.end,a,!bt)}}catch(l){ie="error: "+String(l&&l.message).slice(0,40)}finally{Re===a&&(Re=0)}}}function Ii(){let a=null;try{let l=y.state();if(he!==null&&(l==="playing"||l==="paused")){let f=y.currentTime();if($t!==null&&l==="playing"){let p=$t;$t=null,p.mine===G&&$(p.url,p.name,p.mine)}let g=p=>[p[0],p[1]-32];if(ue){if(!y.joining()){let p=zn();if(p!==null){let v=M=>p.at>=M[0]&&p.at<M[1]-1&&M[1]<=p.end-2,b=zt&&Ot!==null?F.liveSeparated(me,Ye,Ot.each,4,Ot.channel):me;Ge=b.filter(M=>M.placed).map(M=>[Math.round(M[0]),Math.round(M[1])]);let x=b.filter(M=>M.placed),E=Vt.map(M=>[F.offeredFrom(M,b),F.reachSeparated(g(M),x)[1]]),A=b.filter(v)[0],R=E.filter(M=>M[1]<=p.end-2),z=M=>{let D=bt&&Ot!==null?F.tail(M[1],Ot.each,Ot.channel,fe):null;return D===null?M:F.reachSeparated([M[0],D],Nt)},V=Nt.map(z).filter(v)[0]||A&&[A[0],A.placed?A[1]:F.askedEnd(A,R)]||E.filter(v)[0];if(V){let M=y.mediaTime(V[1]);typeof M=="number"&&isFinite(M)&&M>f&&(a=M)}}Date.now()-We>=fn&&(We=Date.now(),Ci(G))}}else{let p=R=>f>=R[0]&&f<R[1]-1,v=Rt.map(R=>R.to===void 0?R:Object.assign([R.from,R.to],{first:R.first,placed:!0})),b=R=>[R[0],v.filter(z=>z.placed&&z[0]<R[1]&&z[1]>R[0]).reduce((z,V)=>Math.min(z,V[1]),R[1])],x=v.filter(p)[0],E=pe.map(R=>b([F.offeredFrom(R,v),F.reachSeparated(g(R),v.filter(z=>z.placed))[1]])),A=x?[x[0],x.placed?x[1]:F.askedEnd(x,E)]:E.filter(p)[0];A&&(a=A[1])}}}catch{a=null}kt=a,$e=y.show(kt!==null)}function Mi(){if(kt===null||!$e)return!1;let a=kt;return kt=null,$e=y.show(!1),y.seek(a),!0}function Ri(){let a={live:ue,offered:kt!==null,skip_to:kt};if(ue){a.marked=_e,a.logo=dt===null?"no pictures":ie,a.found=Vt.length,At&&(a.separators=Lt),zt&&(a.placed=Ge),bt&&(a.captions="segments "+jt.length+", read "+fe.filter(l=>l.cues!==null).length+" of "+fe.length);try{let l=zn();a.clock=l===null?"none":Math.round(Date.now()/1e3-l.end)+" s behind at the live point"}catch{a.clock="error"}}else a.recording=wt,a.breaks=pe.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.separators=Lt,a.separated=Rt.map(l=>[Math.round(l[0]),Math.round(l[1])]),a.placed=Rt.filter(l=>l.to!==void 0).map(l=>[Math.round(l.from),Math.round(l.to)]);return a}return{load:Je,tick:Ii,skip:Mi,report:Ri,played:rt}}var Ei="0.1.22";function Vi(){let y=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(y),e=/wv|WebView/i.test(y)||window.navigator.standalone===!0;return t||e}var Hi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ki(y){if(!y)return"Inconnu";let t=y.toLowerCase();return Hi[t]||y.toUpperCase()}function An(y){let t=y.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let c=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(c)}catch{return null}}var ii=class extends Ae{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return xi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Vi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ei}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(c=>c.media_content_id.startsWith("cast:")).map(c=>({mediaContentId:c.media_content_id,title:c.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let c=An(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:c?.desc||null,isFolder:!!c?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let c of e.children){if(!c.media_content_id.startsWith("tonight_program:"))continue;let _=c.media_content_id.split(":");if(_.length<6)continue;let S=_[1],C=decodeURIComponent(_[2]),j=decodeURIComponent(_[3]),Z=parseInt(_[4])*1e3,q=parseInt(_[5])*1e3,ct=_.length>6?decodeURIComponent(_.slice(6).join(":")):"",at=c.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let ht=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ht&&(at=ht[1]);let ft={mediaContentId:c.media_content_id,title:at,thumbnail:c.thumbnail,start:Z,end:q,description:ct};n.has(S)||n.set(S,{id:S,name:C,thumbnail:j,programs:[]}),n.get(S).programs.push(ft)}let i=Array.from(n.values());for(let c of i)c.programs.sort((_,S)=>_.start-S.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let c=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:c},console.log(`[Molotov Panel] Found ${c.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=An(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),c=null;if(i)try{let at=i,ht=i.length%4;ht&&(at+="=".repeat(4-ht)),c=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let _=n.split(":"),S,C,j;_[0]==="program"?(S=_[1],C=_[2]?parseInt(_[2])*1e3:null,j=_[3]?parseInt(_[3])*1e3:null):_[0]==="live"&&(S=_[1]);let Z=t.title.split(" - "),q=Z[0],ct=Z.slice(1).join(" - ")||"Direct";return{id:S,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:ct,description:c,start:C,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let c=i.children.filter(_=>_.media_content_id.startsWith("replay:")).map(_=>this._parseReplayItem(_,t));this._channelPrograms={...this._channelPrograms,[n]:c}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=An(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let c=i.children.filter(S=>S.media_content_id.startsWith("search_result:")).map(S=>this._parseSearchResult(S)),_=await this._filterResultsWithEpisodes(c,e,n);if(n!==this._searchToken)return;this._searchResults=_,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async _=>{try{let S=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:_.mediaContentId,media_content_type:"search_result"});if(S&&S.children){let C=this._parseEpisodeChildren(S.children);if(C.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[_.mediaContentId]:C}),_}return null}catch(S){return console.error(`[Molotov Panel] Failed to check episodes for "${_.title}":`,S),null}});return(await Promise.all(i)).filter(_=>_!==null)}_parseSearchResult(t){let e=An(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let c=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:c},console.log(`[Molotov Panel] Found ${c.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let c of Object.values(n)){let _=c.findIndex(S=>S.mediaContentId===t.mediaContentId);if(_!==-1){this._episodePlaylist=c,this._episodeIndex=_,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let c=i.url,_=i.drm,S=i.selected_track;if(!this._playing||this._currentStreamUrl!==c){this._currentStreamUrl=c,this._streamData={url:c,drm:_,selectedTrack:S,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let C=this._selectedChannel;C?.currentProgram?.start&&C?.currentProgram?.end?(this._isLive=!0,this._programStart=C.currentProgram.start,this._programEnd=C.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let c=e.attributes.active_casts,_=e.attributes.cast_target;this._activeCasts=c,this._focusedCastHost=_||null;let S=_?c[_]?.skip_to:null;this._castSkipTo=typeof S=="number"?S:null,(!this._castPlaying||this._castTarget!==_)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=_,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",_,"total casts:",Object.keys(c).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=wi(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,c="fr";i?.track_audio&&(c=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:c}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,_=>{let S=_.error?.message||_.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",S),this._playerError=S,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,_=>{this._player===e&&this._adSkip&&_.request&&_.request.mediaType==="video"&&_.response&&this._adSkip.played(_.request.url,_.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let c=n();return c===null?null:c+(i-t.currentTime)},mediaTime:i=>{let c=n();return c===null?null:t.currentTime+(i-c)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((c,_)=>({index:_,lang:c.lang,label:ki(c.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(c=>c.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((c,_)=>({index:_,lang:c.lang,label:ki(c.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let c=this._player.getCurrentTrackFor("text");c&&(this._selectedTextIndex=n.findIndex(_=>_.index===c.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let c=t.getCurrentTrackFor("audio")?.lang||"",_="fr";if(e?.track_audio&&(_=e.track_audio),c!==_&&c!=="fra"&&c!=="fre"){let S=n.find(C=>C.lang===_||C.lang==="fra"||C.lang==="fre");!S&&(c==="en"||c==="eng"||c==="qaa")&&(S=n.find(C=>C.lang!=="en"&&C.lang!=="eng"&&C.lang!=="qaa")),S&&(console.log("[Molotov Panel] Switching audio to:",S.lang),t.setCurrentTrack(S))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let _=this._player.duration(),S=i*_;this._player.seek(S)}}else if(this._duration){let c=this.shadowRoot.querySelector("video");c&&(c.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return T`
      ${t?T`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
    `}_renderChannelList(){return T`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?T`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>T`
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
              ${this._isMobile?"":T`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>T`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?T`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return T`
      <div class="content">
        ${this._loading?T`<div class="loading">Chargement des chaines...</div>`:this._error?T`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:T`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return T`
      <div class="content">
        ${this._loadingRecordings?T`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?T`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:T`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return T`
      <div class="content">
        ${this._loadingTonight?T`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?T`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:T`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return T`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),c=Date.now(),_=t.start<=c&&t.end>c,S=t.end<=c;return T`
      <div
        class="tonight-program ${_?"live":""} ${S?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${C=>this._activateOnKey(C,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?T`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${_?T`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?T`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let c=Date.now();this._isLive=t.start<=c&&t.end>c,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let _=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:_,media_content_type:"video"})}catch(_){console.error("[Molotov Panel] Play tonight program failed:",_),this._playerError=_.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],c=this._loadingRecordingEpisodes[e],_=this._recordingEpisodes[e]!==void 0,S=!t.isFolder||_&&i.length<=1;return T`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${C=>this._toggleRecordingExpand(C,t)}
          @keydown=${C=>this._activateOnKey(C,()=>this._toggleRecordingExpand(C,t))}
        >
          ${S?T`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:T`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?T`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"}
              />`:T`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?T`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?T`
              <div class="episodes-list">
                ${c?T`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(C=>T`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(C,t.title)}
                          @keydown=${j=>this._activateOnKey(j,()=>this._playRecordingEpisode(C,t.title))}
                        >
                          ${C.thumbnail?T`<img class="episode-thumb" src=${C.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${C.title}</div>
                            ${C.description?T`<div class="episode-desc">${C.description}</div>`:""}
                          </div>
                        </div>
                      `):T`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return T`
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
        ${this._searching?T`<div class="loading">Recherche...</div>`:this._searchResults.length>0?T`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:T`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],c=this._loadingEpisodes[e];return T`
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
          ${t.thumbnail?T`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${_=>_.target.style.display=""} @error=${_=>_.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?T`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?T`
              <div class="episodes-list">
                ${c?T`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(_=>T`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(_,t.title)}
                          @keydown=${S=>this._activateOnKey(S,()=>this._playEpisode(_,t.title))}
                        >
                          ${_.thumbnail?T`<img class="episode-thumb" src=${_.thumbnail} loading="lazy" @load=${S=>S.target.style.display=""} @error=${S=>S.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${_.title}</div>
                            ${_.description?T`<div class="episode-desc">${_.description}</div>`:""}
                          </div>
                        </div>
                      `):T`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",c=n&&i?`${n} - ${i}`:"",_=this._expandedChannels[t.id],S=this._channelPrograms[t.id]||[],C=this._loadingPrograms[t.id];return T`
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
                ${c?T`<span class="program-time">(${c})</span>`:""}
              </div>
              ${e?.description?T`<div class="program-next">${e.description}</div>`:""}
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
        ${_?T`
              <div class="replay-list">
                ${C?T`<div class="replay-loading">Chargement...</div>`:S.length>0?S.map(j=>T`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(j)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(j))}
                        >
                          ${j.thumbnail?T`<img class="replay-thumb" src=${j.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${j.title}</span>
                            ${j.description?T`<span class="replay-item-desc">${j.description}</span>`:""}
                          </div>
                        </div>
                      `):T`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return T`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?T`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return T`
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

            ${this._playerLoading?T`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?T`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?T`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?T`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:T`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?T`<span>${this._formatClockTime(this._programEnd)}</span>`:T`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?T`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?T`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?T`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?T`
                                <div class="track-menu">
                                  ${this._audioTracks.map(i=>T`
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

                  ${this._textTracks.length>0?T`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?T`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(i=>T`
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return T`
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
                ${this._isLive&&this._programStart?T`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:T`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?T`<span>${this._formatClockTime(this._programEnd)}</span>`:T`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?T`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":T`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,c=n.title||e,_=n.state==="playing";return T`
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
              <span>${c}</span>
              <span class="chip-stop" @click=${S=>this._stopSpecificCast(S,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(c){console.error("[Molotov Panel] Focus cast failed:",c)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let c=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:c}),await new Promise(_=>setTimeout(_,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(_){console.error("[Molotov Panel] Stop specific cast failed:",_)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),_=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:_}),this._setCastPosition(_)}catch(S){console.error("[Molotov Panel] Seek failed:",S)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",ii);console.log(`[Molotov Panel] Registered - v${Ei}`);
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
