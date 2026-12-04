var qn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var Te=(y,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;y.removeChild(t),t=n}};var Tt=`{{lit-${String(Math.random()).slice(2)}}}`,Gn=`<!--${Tt}-->`,li=new RegExp(`${Tt}|${Gn}`),ze="$lit$",Pe=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],d=document.createTreeWalker(e.content,133,null,!1),_=0,S=-1,C=0,{strings:j,values:{length:Z}}=t;for(;C<Z;){let q=d.nextNode();if(q===null){d.currentNode=i.pop();continue}if(S++,q.nodeType===1){if(q.hasAttributes()){let lt=q.attributes,{length:at}=lt,ht=0;for(let ft=0;ft<at;ft++)ci(lt[ft].name,ze)&&ht++;for(;ht-- >0;){let ft=j[C],Qt=Sn.exec(ft)[2],xt=Qt.toLowerCase()+ze,yt=q.getAttribute(xt);q.removeAttribute(xt);let ut=yt.split(li);this.parts.push({type:"attribute",index:S,name:Qt,strings:ut}),C+=ut.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),d.currentNode=q.content)}else if(q.nodeType===3){let lt=q.data;if(lt.indexOf(Tt)>=0){let at=q.parentNode,ht=lt.split(li),ft=ht.length-1;for(let Qt=0;Qt<ft;Qt++){let xt,yt=ht[Qt];if(yt==="")xt=Ft();else{let ut=Sn.exec(yt);ut!==null&&ci(ut[2],ze)&&(yt=yt.slice(0,ut.index)+ut[1]+ut[2].slice(0,-ze.length)+ut[3]),xt=document.createTextNode(yt)}at.insertBefore(xt,q),this.parts.push({type:"node",index:++S})}ht[ft]===""?(at.insertBefore(Ft(),q),n.push(q)):q.data=ht[ft],C+=ft}}else if(q.nodeType===8)if(q.data===Tt){let lt=q.parentNode;(q.previousSibling===null||S===_)&&(S++,lt.insertBefore(Ft(),q)),_=S,this.parts.push({type:"node",index:S}),q.nextSibling===null?q.data="":(n.push(q),S--),C++}else{let lt=-1;for(;(lt=q.data.indexOf(Tt,lt+1))!==-1;)this.parts.push({type:"node",index:-1}),C++}}for(let q of n)q.parentNode.removeChild(q)}},ci=(y,t)=>{let e=y.length-t.length;return e>=0&&y.slice(e)===t},rn=y=>y.index!==-1,Ft=()=>document.createComment(""),Sn=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var Vn=133;function Hn(y,t){let{element:{content:e},parts:n}=y,i=document.createTreeWalker(e,Vn,null,!1),d=on(n),_=n[d],S=-1,C=0,j=[],Z=null;for(;i.nextNode();){S++;let q=i.currentNode;for(q.previousSibling===Z&&(Z=null),t.has(q)&&(j.push(q),Z===null&&(Z=q)),Z!==null&&C++;_!==void 0&&_.index===S;)_.index=Z!==null?-1:_.index-C,d=on(n,d),_=n[d]}j.forEach(q=>q.parentNode.removeChild(q))}var Ni=y=>{let t=y.nodeType===11?0:1,e=document.createTreeWalker(y,Vn,null,!1);for(;e.nextNode();)t++;return t},on=(y,t=-1)=>{for(let e=t+1;e<y.length;e++){let n=y[e];if(rn(n))return e}return-1};function di(y,t,e=null){let{element:{content:n},parts:i}=y;if(e==null){n.appendChild(t);return}let d=document.createTreeWalker(n,Vn,null,!1),_=on(i),S=0,C=-1;for(;d.nextNode();)for(C++,d.currentNode===e&&(S=Ni(t),e.parentNode.insertBefore(t,e));_!==-1&&i[_].index===C;){if(S>0){for(;_!==-1;)i[_].index+=S,_=on(i,_);return}_=on(i,_)}}var Oi=new WeakMap;var Ae=y=>typeof y=="function"&&Oi.has(y);var vt={},wn={};var ae=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=qn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),d=0,_=0,S,C=i.nextNode();for(;d<n.length;){if(S=n[d],!rn(S)){this.__parts.push(void 0),d++;continue}for(;_<S.index;)_++,C.nodeName==="TEMPLATE"&&(e.push(C),i.currentNode=C.content),(C=i.nextNode())===null&&(i.currentNode=e.pop(),C=i.nextNode());if(S.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(C.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(C,S.name,S.strings,this.options));d++}return qn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var hi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:y=>y}),Ui=` ${Tt} `,Xt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let d=this.strings[i],_=d.lastIndexOf("<!--");n=(_>-1||n)&&d.indexOf("-->",_+1)===-1;let S=Sn.exec(d);S===null?e+=d+(n?Ui:Gn):e+=d.substr(0,S.index)+S[1]+S[2]+ze+S[3]+Tt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return hi!==void 0&&(e=hi.createHTML(e)),t.innerHTML=e,t}};var Tn=y=>y===null||!(typeof y=="object"||typeof y=="function"),kn=y=>Array.isArray(y)||!!(y&&y[Symbol.iterator]),je=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new an(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let d=n[0].value;if(typeof d=="symbol")return String(d);if(typeof d=="string"||!kn(d))return d}let i="";for(let d=0;d<e;d++){i+=t[d];let _=n[d];if(_!==void 0){let S=_.value;if(Tn(S)||!kn(S))i+=typeof S=="string"?S:String(S);else for(let C of S)i+=typeof C=="string"?C:String(C)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},an=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==vt&&(!Tn(t)||t!==this.value)&&(this.value=t,Ae(t)||(this.committer.dirty=!0))}commit(){for(;Ae(this.value);){let t=this.value;this.value=vt,t(this)}this.value!==vt&&this.committer.commit()}},Ce=class y{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ft()),this.endNode=t.appendChild(Ft())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ft()),t.__insert(this.endNode=Ft())}insertAfterPart(t){t.__insert(this.startNode=Ft()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;Ae(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=vt,e(this)}let t=this.__pendingValue;t!==vt&&(Tn(t)?t!==this.value&&this.__commitText(t):t instanceof Xt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):kn(t)?this.__commitIterable(t):t===wn?(this.value=wn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ae&&this.value.template===e)this.value.update(t.values);else{let n=new ae(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let d of t)i=e[n],i===void 0&&(i=new y(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(d),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){Te(this.startNode.parentNode,t.nextSibling,this.endNode)}},ln=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;Ae(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=vt,e(this)}if(this.__pendingValue===vt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=vt}},cn=class extends je{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new En(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},En=class extends an{},ui=!1;(()=>{try{let y={get capture(){return ui=!0,!1}};window.addEventListener("test",y,y),window.removeEventListener("test",y,y)}catch{}})();var dn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;Ae(this.__pendingValue);){let d=this.__pendingValue;this.__pendingValue=vt,d(this)}if(this.__pendingValue===vt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Di(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=vt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Di=y=>y&&(ui?{capture:y.capture,passive:y.passive,once:y.once}:y.capture);function Wn(y){let t=Ie.get(y.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},Ie.set(y.type,t));let e=t.stringsArray.get(y.strings);if(e!==void 0)return e;let n=y.strings.join(Tt);return e=t.keyString.get(n),e===void 0&&(e=new Pe(y,y.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(y.strings,e),e}var Ie=new Map;var le=new WeakMap,Kn=(y,t,e)=>{let n=le.get(t);n===void 0&&(Te(t,t.firstChild),le.set(t,n=new Ce(Object.assign({templateFactory:Wn},e))),n.appendInto(t)),n.setValue(y),n.commit()};var Pn=class{handleAttributeExpressions(t,e,n,i){let d=e[0];return d==="."?new cn(t,e.slice(1),n).parts:d==="@"?[new dn(t,e.slice(1),i.eventContext)]:d==="?"?[new ln(t,e.slice(1),n)]:new je(t,e,n).parts}handleTextExpression(t){return new Ce(t)}},Yn=new Pn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var P=(y,...t)=>new Xt(y,t,"html",Yn);var fi=(y,t)=>`${y}--${t}`,An=!0;typeof window.ShadyCSS>"u"?An=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),An=!1);var Bi=y=>t=>{let e=fi(t.type,y),n=Ie.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},Ie.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let d=t.strings.join(Tt);if(i=n.keyString.get(d),i===void 0){let _=t.getTemplateElement();An&&window.ShadyCSS.prepareTemplateDom(_,y),i=new Pe(t,_),n.keyString.set(d,i)}return n.stringsArray.set(t.strings,i),i},zi=["html","svg"],ji=y=>{zi.forEach(t=>{let e=Ie.get(fi(t,y));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,d=new Set;Array.from(i.querySelectorAll("style")).forEach(_=>{d.add(_)}),Hn(n,d)})})},_i=new Set,qi=(y,t,e)=>{_i.add(y);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:d}=i;if(d===0){window.ShadyCSS.prepareTemplateStyles(n,y);return}let _=document.createElement("style");for(let j=0;j<d;j++){let Z=i[j];Z.parentNode.removeChild(Z),_.textContent+=Z.textContent}ji(y);let S=n.content;e?di(e,_,S.firstChild):S.insertBefore(_,S.firstChild),window.ShadyCSS.prepareTemplateStyles(n,y);let C=S.querySelector("style");if(window.ShadyCSS.nativeShadow&&C!==null)t.insertBefore(C.cloneNode(!0),t.firstChild);else if(e){S.insertBefore(_,S.firstChild);let j=new Set;j.add(_),Hn(e,j)}},gi=(y,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=le.has(t),d=An&&t.nodeType===11&&!!t.host,_=d&&!_i.has(n),S=_?document.createDocumentFragment():t;if(Kn(y,S,Object.assign({templateFactory:Bi(n)},e)),_){let C=le.get(S);le.delete(S);let j=C.value instanceof ae?C.value.template:void 0;qi(n,S,j),Te(t,t.firstChild),t.appendChild(S),le.set(t,C)}!i&&d&&window.ShadyCSS.styleElement(t.host)};var mi;window.JSCompiler_renameProperty=(y,t)=>y;var ei={toAttribute(y,t){switch(t){case Boolean:return y?"":null;case Object:case Array:return y==null?y:JSON.stringify(y)}return y},fromAttribute(y,t){switch(t){case Boolean:return y!==null;case Number:return y===null?null:Number(y);case Object:case Array:return JSON.parse(y)}return y}},yi=(y,t)=>t!==y&&(t===t||y===y),Xn={attribute:!0,type:String,converter:ei,reflect:!1,hasChanged:yi},Qn=1,Jn=4,Zn=8,ti=16,ni="finalized",qe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Xn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let d=this[t];this[e]=i,this.requestUpdateInternal(t,d,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Xn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(ni)||t.finalize(),this[ni]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=yi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||ei,d=typeof i=="function"?i:i.fromAttribute;return d?d(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||ei.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Xn){let i=this.constructor,d=i._attributeNameForProperty(t,n);if(d!==void 0){let _=i._propertyValueToAttribute(e,n);if(_===void 0)return;this._updateState=this._updateState|Zn,_==null?this.removeAttribute(d):this.setAttribute(d,_),this._updateState=this._updateState&~Zn}}_attributeToProperty(t,e){if(this._updateState&Zn)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let d=n.getPropertyOptions(i);this._updateState=this._updateState|ti,this[i]=n._propertyValueFromAttribute(e,d),this._updateState=this._updateState&~ti}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let d=this.constructor;n=n||d.getPropertyOptions(t),d._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&ti)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|Jn;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&Jn}get hasUpdated(){return this._updateState&Qn}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&Qn||(this._updateState=this._updateState|Qn,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~Jn}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};mi=ni;qe[mi]=!0;var bi=Element.prototype,qs=bi.msMatchesSelector||bi.webkitMatchesSelector;var Cn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ii=Symbol(),hn=class{constructor(t,e){if(e!==ii)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Cn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},vi=y=>new hn(String(y),ii),Gi=y=>{if(y instanceof hn)return y.cssText;if(typeof y=="number")return y;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${y}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},xi=(y,...t)=>{let e=t.reduce((n,i,d)=>n+Gi(i)+y[d+1],y[0]);return new hn(e,ii)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Si={},Me=class extends qe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(d,_)=>d.reduceRight((S,C)=>Array.isArray(C)?e(C,S):(S.add(C),S),_),n=e(t,new Set),i=[];n.forEach(d=>i.unshift(d)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Cn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,d)=>i+d.cssText,"");return vi(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Cn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Si&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return Si}};Me.finalized=!0;Me.render=gi;Me.shadowRootOptions={mode:"open"};var F=(()=>{function Jt(r,h){let o=[],s=0;for(;s<r.length;){if(!r[s]){s++;continue}let a=s,f=s+1;for(;f<r.length&&f-a<=h+1;)r[f]&&(a=f),f++;o.push([s,a]),s=a+1}return o}function un(r,h,o){let s=0;for(let m of r)m&&s++;if(!(o>0)||s*2<r.length)return null;let a=Jt(r,3).filter(m=>(m[1]-m[0]+1)*o>=60),f=[];for(let m=0;m+1<a.length;m++){let w=a[m],M=a[m+1],R=h+(w[1]+1)*o,k=h+M[0]*o,T=0;for(let N=w[1]+1;N<M[0];N++)r[N]&&T++;k-R>=150&&k-R<=800&&T*2<M[0]-w[1]-1&&f.push([R,k])}return f}function ce(r,h,o){let s=new Array(r.length).fill(!1);for(let a=0;a<r.length;a++){if(!o[a])continue;let f=[];for(let m=Math.max(0,a-2);m<=Math.min(r.length-1,a+2);m++)o[m]&&f.push(r[m]);f.sort((m,w)=>m-w),s[a]=f[f.length>>1]<.5*h}return s}function Re(r){let h=new Array(r.length).fill(!1);for(let o of Jt(r,0))if(o[1]-o[0]+1>=5)for(let s=o[0];s<=o[1];s++)h[s]=!0;return h}function $e(r,h,o,s,a){let f=Re(r),m=(T,N)=>{if(T<0||N>f.length)return!1;let W=0;for(let pt=T;pt<N;pt++)f[pt]||W++;return W>=8},w=T=>{let N=(T[1]+1-T[0])*h;return m(T[0]-15,T[0])&&m(T[1]+1,T[1]+1+15)&&N>=150&&N<=1200},M=Jt(f,7);if(!o||!s)return M.filter(w);let R=a?M.filter(T=>T[1]-T[0]+1>=10):M,k=[];for(let T of Nn(R,o,s,h)){let N=R.filter(W=>W[0]>=T[0]&&W[1]<=T[1]);if(w(T)&&(!a||N.length===1||N.some(w)))k.push(T);else for(let W of N)w(W)&&k.push([W[0],W[1]])}return k}function Nn(r,h,o,s){let a=[];for(let f of r){let m=a[a.length-1];m&&(f[1]+1-m[0])*s<=1200&&On(m[1]+1,f[0],h,o)?m[1]=f[1]:a.push([f[0],f[1]])}return a}function On(r,h,o,s){let a=0;for(let f=r;f<h;f++)(o[f]||s[f])&&a++;return h-r<=29&&a>=h-r-7&&pn(o,r,h)<=10&&pn(s,r,h)<=12}function pn(r,h,o){let s=0,a=0;for(let f=h;f<o;f++)s=r[f]?s+1:0,a=Math.max(a,s);return a}function fn(r,h,o,s){let a=r,f=s?r.map((k,T)=>!k&&s[T]):null,m=s?r.map((k,T)=>k&&!s[T]):null,w=$e(a,o,m,f,!0);if(s){a=new Array(r.length).fill(!1);let k=new Array(r.length).fill(!1);for(let T of w)for(let N=T[0];N<=T[1];N++)a[N]=r[N]&&s[N],k[N]=r[N]&&!s[N];w=$e(a,o,k,f)}let M=Re(a),R=s?Un(r,s,w,h,o):[];return w.map(k=>{let T=Jt(M.slice(k[0],k[1]+1),0),N=_n(s?gn(T,k[0],r,s):T);return[h+(k[0]+N[0])*o,h+(k[0]+N[1]+1)*o]}).concat(R)}function _n(r){let h=0,o=r.length-1;for(;o>h&&r[o][1]-r[o][0]+1<10;)o--;for(;h<o&&r[h][1]-r[h][0]+1<10;)h++;return[r[h][0],r[o][1]]}function gn(r,h,o,s){let a=[];for(let f of r){let m=a[a.length-1];m&&!Ln(h+m[1]+1,h+f[0],o,s)?m[1]=f[1]:a.push([f[0],f[1]])}return a}function Ln(r,h,o,s){let a=0;for(let f=r;f<h;f++)if(!o[f]&&!s[f]||(a=s[f]?0:a+1,a>=5))return!0;return!1}function Un(r,h,o,s,a){let f=Re(r),m=(M,R)=>{if(M<0||R>f.length)return!1;let k=0;for(let T=M;T<R;T++)f[T]||k++;return k>=12},w=[];for(let M of $e(h,a)){if(o.some(W=>W[0]<=M[1]&&M[0]<=W[1]))continue;let R=0;for(let W=M[0];W<=M[1];W++)r[W]&&R++;if(R<.5*(M[1]-M[0]+1))continue;let k=-1,T=-1;for(let W=M[0];W<=M[1];W++)f[W]&&(k<0&&(k=W),T=W+1);if(k<0||(T-k)*a<150||!m(k-15,k)||!m(T,T+15))continue;let N=_n(gn(Jt(f.slice(M[0],M[1]+1),0),M[0],r,h));w.push([s+(M[0]+N[0])*a,s+(M[0]+N[1]+1)*a])}return w}function mn(r,h){if(r===null)return h||[];if(h===null)return r;let o=[];for(let s of r)for(let a of h){let f=Math.max(s[0],a[0]),m=Math.min(s[1],a[1]);m-f<60||o.push([Math.abs(s[0]-a[0])<=90?a[0]:f,Math.abs(s[1]-a[1])<=90?a[1]:m])}return o}function yn(r,h,o){let s=Math.floor(h*.22),a=Math.floor(o*.22),f=s-1,m=a-1,w=f*m,M=[[0,0],[h-s,0],[0,o-a],[h-s,o-a]],R=M.map(()=>new Uint8Array(w>0?r*w:0)),k=new Array(r).fill(!1),T=-1;function N(O,tt){if(!(w<=0||O<0||O>=r||tt.length<h*o)){for(let K=0;K<M.length;K++){let it=M[K][0],Q=M[K][1],rt=R[K],st=O*w;for(let J=0;J<m;J++){let nt=(Q+J)*h+it;for(let Dt=0;Dt<f;Dt++){let oe=tt[nt];rt[st++]=Math.min(255,Math.abs(tt[nt+1]-oe)+Math.abs(tt[nt+h]-oe)),nt++}}}k[O]=!0}}function W(O,tt,K){let it=R[O],Q=new Uint8Array(w);for(let nt=0;nt<w;nt++){K.fill(0);for(let xn of tt)K[it[xn*w+nt]]++;let Dt=0,oe=0;for(;Dt+K[oe]<=tt.length>>1;)Dt+=K[oe++];Q[nt]=oe}let rt=Math.max(1,Array.from(Q).sort((nt,Dt)=>nt-Dt)[Math.floor(w*.92)]),st=[],J=0;for(let nt=0;nt<w;nt++)Q[nt]>=rt&&(st.push(nt),J+=Q[nt]);return st.length===0?null:{corner:O,median:Q,mask:st,strength:J/st.length,whole:J}}function pt(O,tt,K,it){let Q=null;for(let rt=O;rt<tt;rt++){let st=W(rt,K,it);st!==null&&(Q===null||st.strength>Q.strength)&&(Q=st)}return Q}function ke(O,tt){let K=R[O.corner],it=new Float64Array(r),Q=[];for(let rt of tt){let st=rt*w,J=0;for(let nt of O.mask)J+=Math.min(K[st+nt],O.median[nt]);it[rt]=J/O.whole,Q.push(it[rt])}return Q.sort((rt,st)=>rt-st),O.score=it,O.usual=Q[Q.length>>1],O}function Be(){let O=[];for(let J=0;J<r;J++)k[J]&&O.push(J);if(w<=0||O.length<30)return null;let tt=new Int32Array(256),K=J=>J!==null&&J.strength>=25?J:null,it=J=>J!==null&&J.strength>=30?J:null,Q=pt(2,R.length,O,tt),rt=T<0?K(pt(0,2,O,tt)):T<2?W(T,O,tt):null,st=rt!==null?rt:T<0?K(Q):W(T,O,tt);return st===null?null:(T=st.corner,ke(st,O),st.lower=rt!==null&&it(Q)!==null?ke(Q,O):null,st)}function tn(O){let tt=M[O.corner][0],K=M[O.corner][1];return{width:h,points:O.mask.map(it=>(K+Math.floor(it/f))*h+tt+it%f),pattern:O.mask.map(it=>O.median[it]),whole:O.whole,usual:O.usual,strength:O.strength,lower:O.lower?tn(O.lower):null,channel:O.corner<2}}function zn(){let O=Be();return O===null?null:tn(O)}function en(){let O=Be();return O===null?null:ce(O.score,O.usual,k)}function nn(){let O=Be();if(O===null)return null;let tt=ce(O.score,O.usual,k),K=O.lower;return{strong:we(tn(O)),each:k.map((it,Q)=>it?[O.score[Q]/O.usual,K?K.score[Q]/K.usual:null,tt[Q]]:null)}}return{add:N,logo:zn,gone:en,pictures:nn,breaks:(O,tt)=>{let K=Be();if(K===null)return null;let it=K.lower?ce(K.lower.score,K.lower.usual,k):null;return fn(ce(K.score,K.usual,k),O,tt,it)}}}function Dn(r){return r.lower?Object.assign({},r,{lower:null}):r}function Fn(r,h,o){let s=0;for(let a of h)bn(r,a)>=.5*r.usual&&s++;return s>=o*h.length}function bn(r,h){let o=0;for(let s=0;s<r.points.length;s++){let a=r.points[s],f=h[a];o+=Math.min(Math.abs(h[a+1]-f)+Math.abs(h[a+r.width]-f),r.pattern[s])}return o/r.whole}function Ge(r){let h=String(r).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let o of h){let s;try{s=atob(o)}catch{continue}if(s.length<20||s.charCodeAt(0)!==252)continue;let a=f=>{if(f<0||f>=s.length)throw new RangeError("short");return s.charCodeAt(f)};try{if(a(13)===5&&!(a(18)&128))return(a(19)&128)!==0;for(let f=16;f+4<=s.length;f++){if(s.substr(f,4)!=="CUEI"||a(f-2)!==2)continue;let m=f+8;if(a(m)&128)continue;m++;let w=a(m);m++,w&128||(m+=1+6*a(m)),w&64&&(m+=5),m+=2+a(m+1);let M=a(m);if([34,48,50,52,54].indexOf(M)>=0)return!0;if([35,49,51,53,55].indexOf(M)>=0)return!1}}catch{return null}return null}return null}function _t(r){let h=[];if(r.some(o=>o.signalled))for(let o of r)for(let s of o.marks){if(!s.opens)continue;let a=null;if(s.duration!==null)a=s.at+s.duration;else{let f=o.marks.filter(m=>m.at>s.at).map(m=>m.at);a=f.length>0?Math.min.apply(null,f):o.end}a!==null&&a>s.at&&h.push([s.at,a])}else{let o=s=>s.end-s.start;for(let s=1;s+1<r.length;s++){let a=r[s-1],f=r[s],m=r[s+1];if(a.end===null||f.end===null||m.end===null)continue;o(f)<10&&o(a)>=60&&o(a)<=420&&o(m)>=60&&o(m)<=420&&h.push([a.start,m.end])}if(h.length>0)for(let s=1;s+1<r.length;s++){let a=r[s-1],f=r[s],m=r[s+1];if(a.end===null||f.end===null)continue;o(f)>=60&&o(f)<=420&&o(a)>420&&(m.end===null||o(m)>420)&&h.push([f.start,f.end])}}return Pt(h,10)}function Pt(r,h){let o=[];for(let s of r.slice().sort((a,f)=>a[0]-f[0])){let a=o[o.length-1];a&&s[0]-a[1]<=h?a[1]=Math.max(a[1],s[1]):o.push([s[0],s[1]])}return o}let G={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},de=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},G),he=10,Mt=20,ct=.2,ue=6,Rt=90,St=60,$t=100,Ne=3,jt=.25,bt=.7,qt=5,Gt=40,Vt=2,pe=24,Oe=2,Zt=.4,te=16,fe=32,_e=60,ge=2,wt=5,Ve=.5,et=.09,Le=.05,ee=1,Ht=10,He=90,We=2,gt=4,At=180,kt=20,me=24,vn=4,Ct=3,ne=.5,Wt=65536,Nt=1e4;function Ot(r,h){return String.fromCharCode(r[h+4],r[h+5],r[h+6],r[h+7])}function ie(r){let h=new DataView(r.buffer,r.byteOffset,r.byteLength),o=0;for(;r.length-o>=8;){let s=h.getUint32(o);if(s<8||o+s>Wt)return null;if(Ot(r,o)==="moof")return o+s;o+=s}return null}function ye(r,h,o,s){let a=[],f=o;for(;s-f>=8;){let m=h.getUint32(f);if(m<8||m>s-f)break;a.push({type:Ot(r,f),from:f+8,to:f+m}),f+=m}return a}function It(r){let h=ie(r);if(h===null||h>r.length)return null;let o=new DataView(r.buffer,r.byteOffset,r.byteLength),s=ye(r,o,0,h).pop();if(!s||s.type!=="moof")return null;let a=ye(r,o,s.from,s.to).filter(w=>w.type==="traf")[0];if(!a)return null;let f=[],m=-1;for(let w of ye(r,o,a.from,a.to)){if(w.type!=="tfhd"&&w.type!=="trun")continue;let M=w.from;if(w.to-M<8)return null;let R=o.getUint32(M)&16777215;if(w.type==="tfhd"){let k=M+8;if(R&1&&(k+=8),R&2&&(k+=4),R&8&&(k+=4),R&16){if(k+4>w.to)return null;m=o.getUint32(k)}}else{let k=o.getUint32(M+4),T=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,N=M+8+(R&1?4:0)+(R&4?4:0);if(k>Nt||N+k*T>w.to||!(R&512)&&m<0)return null;for(let W=0;W<k;W++)f.push(R&512?o.getUint32(N+(R&256?4:0)):m),N+=T}}return f}function Kt(r,h,o,s){let a=[],f=0,m=0;for(let w=0;w<r.length;w++){let M=r[w];if(M>=0&&M<s.tiny){f++,m+=M;continue}f>=he&&f<=Mt&&m<=s.mean*f&&M>s.key&&a.push(h+w*o),f=0,m=0}return a}function be(r){let h=[];for(let s of r.slice().sort((a,f)=>a-f)){let a=h[h.length-1];a&&s-a[a.length-1]<=ct||(a&&s-a[a.length-1]<=St?a.push(s):h.push([s]))}let o=[];for(let s=0;s<h.length;s++){let a=h[s],f=h[s+1],m=o[o.length-1];m&&!(m.length>=Ne&&a[0]-m[m.length-1]<=$t)&&(m=null),m&&a.length>=Ne?m.push(...a):m&&f&&f.length>=Ne&&f[0]-a[a.length-1]<=$t?(m.push(...a,...f),s++):o.push(a)}return o.filter(s=>s.length>=ue&&s[s.length-1]-s[0]>=Rt).map(s=>Object.assign([s[1],s[s.length-2]],{first:s[0]}))}function Ke(r,h){let o=h.filter(s=>s[0]<r[1]&&s[1]>r[1])[0];return o?[r[0],o[1]]:r}function se(r,h){let o=h.filter(s=>s.first!==void 0&&s[0]<r[1]&&s[1]>r[0]).map(s=>s.first);return o.length>0?Math.max(r[0],Math.min.apply(null,o)):r[0]}function ve(r,h){return h.filter(o=>o[0]<r[1]&&o[1]>r[1]).reduce((o,s)=>Math.max(o,s[1]),r[1])}function dt(r,h,o){let s=o>0?h:h-qt+1;if(s<0||s+qt>r.length)return null;let a=r.slice(s,s+qt);if(a.some(m=>m[1]===null))return null;let f=m=>m[2]===null||o>0&&m[2]<.5?m[1]:(m[1]+m[2])/2;return f(r[h])>=.5&&a.map(f).sort((m,w)=>m-w)[qt>>1]>=bt}function Lt(r,h){let o=h.filter(R=>R[1]!==null&&R[0]>=r[0]&&R[0]<=r[1]),s=o.filter(R=>R[3]).map(R=>R[0]-r[0]).concat([1/0])[0],a=null;for(let R=h.findIndex(k=>k[0]>=r[0])-1;R>=0;R--){let k=dt(h,R,-1);if(k===null)break;if(k){a=h[R+1][0];break}}let f=null,m=h.findIndex(R=>R[0]>r[0]),w=h.findIndex(R=>R[0]>r[1]),M=w>0?dt(h,w,1):null;for(;M===!1;)M=dt(h,++w,1);if(M){let R=T=>T[2]===null?T[1]:Math.max(T[1],T[2]),k=T=>T>m&&h[T][1]!==null&&R(h[T])>=Zt;for(;;){if(k(w-1)){w--;continue}let T=0;for(let N=2;N<=Oe+2&&T===0;N++)w-N<=m||h.slice(w-N,w).some(W=>W[1]===null)||(R(h[w-N])>=(N>Oe+1?bt:.5)||N<=Oe+1&&k(w-N)&&k(w-N-1)&&h[w][0]-h[w-N-1][0]<=te)&&(T=N);if(T===0)break;w-=T}h[w-1][1]!==null&&(f=h[w-1][0])}return{from:a,to:f,gone:o.filter(R=>R[3]).length/Math.max(1,o.length),seen:o.length,away:s}}function xe(r){let h=[];for(let o of r.slice().sort((s,a)=>s-a))(h.length===0||o-h[h.length-1]>ct)&&h.push(o);return h}function Ye(r){for(let h of[1,2]){let o=r-h*Ve,s=Math.round(o/wt),a=o-s*wt;if(s>=h&&s*wt<=h*fe&&a>=-et&&a<=Le)return!0}return!1}function re(r,h,o,s){let a=r[h][0],f=r[o][0],m=-1;for(;m+1<s.length&&s[m+1]<=a+ee;)m++;let w=s.findIndex(k=>k>f+Ht);if(m<0||w<0||!s.some(k=>k>a+Ht&&k<f+ee))return!1;for(let k=m+1;k<=w;k++)if(!Ye(s[k]-s[k-1]))return!1;let M=null,R=f;for(let k=o+1;k<r.length&&r[k][1]!==null&&r[k][3];k++)M===null&&(M=r[k][0]),R=r[k][0];return M!==null&&R-f>=_e&&s.filter(k=>k>M+Ht&&k<=R+ee).length>=ge}function Se(r,h,o,s){let a=r.filter(k=>k[0]>=h&&k[0]<=o),f=xe(s),m=0,w=null,M=null,R=()=>{w!==null&&a[M][0]-a[w][0]>m&&!re(a,w,M,f)&&(m=a[M][0]-a[w][0]),w=null};return a.forEach((k,T)=>{k[1]!==null&&(k[3]?R():(w===null&&(w=T),M=T))}),R(),m}function Ue(r,h,o,s,a,f){let m=[];for(let w of r){let M=f&&o!==null?Lt(w,o):null,R=M===null?null:a&&M.from!==null?M.from:w[0],k=M===null?null:Ut(M,s,a);if(M!==null&&Ze(M)&&k!==null&&k>R)Se(o,R,k,[])<=fe&&m.push(Object.assign([w[0],w[1]],{first:w.first,from:R,to:k}));else{if(M!==null&&Ze(M)&&k!==null)continue;h.some(T=>T[0]<=w[0]&&w[1]<=T[1])&&m.push(w)}}return m}function Et(r,h,o,s,a=[]){if(!s)return r;let f=Lt(r,h),m=Ut(f,o,!1);return m===null||!Ze(f)?r:m<=r[0]?null:Se(h,r[0],m,a)<=fe?Object.assign([r[0],m],{first:r.first,placed:!0}):null}function Yt(r,h,o,s){let a=[],f=null,m=0,w=!1;for(let T=0;T<h.length;T++){let N=h[T];N[1]!==null&&N[3]?(f===null?(f=[N[0],N[0]],w=T>0&&h[T-1][1]!==null&&!h[T-1][3]):f[1]=N[0],m=0):f!==null&&++m>We&&(w&&a.push(f),f=null,m=0)}f!==null&&w&&a.push(f);let M=r.slice().sort((T,N)=>T-N),R=(T,N)=>N.some(W=>T.first<W[1]&&T[1]>W.first),k=[];for(let T of a){if(T[1]-T[0]<He||T[1]-T[0]>1200)continue;let N=[];for(let pt of M)pt<=T[0]-o||pt>T[1]+kt||(N.length===0||pt-N[N.length-1]>ct)&&N.push(pt);if(N.length<gt||N.some((pt,ke)=>ke>0&&pt-N[ke-1]>At))continue;let W=Object.assign([N[1],N[N.length-2]],{first:N[0]});!R(W,s)&&!R(W,k)&&k.push(W)}return k}function Xe(r,h,o,s,a){let f=a?Yt(h,o,s,r).map(m=>Et(m,o,s,!0,h)).filter(m=>m!==null&&m.placed):[];return r.map(m=>Et(m,o,s,a,h)).filter(m=>m!==null).concat(f)}function Qe(r,h){if(!/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>/.test(r)||r.indexOf("<![CDATA[")!==-1)return null;let o=[],s=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,a=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,f;for(;(f=s.exec(r))!==null;){if(f[1].slice(-1)==="/")continue;a.lastIndex=s.lastIndex;let m=a.exec(r);if(m===null)return null;let w=r.slice(s.lastIndex,m.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(w!==""){let M=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(f[1]);if(M===null)return null;o.push([h+Number(M[1])*3600+Number(M[2])*60+Number(M[3]),w])}s.lastIndex=a.lastIndex}return o}function De(r,h){let o=h,s=[];for(let a of r)if(!(a.time+a.duration<=o)){if(!Array.isArray(a.cues)||!(a.duration>0)||!(a.time<=o+ne)||a.cues.some(f=>!(f[0]>=a.time-ne&&f[0]<=a.time+a.duration+ne)))break;for(let f of a.cues)s.push(f);o=a.time+a.duration}return s.sort((a,f)=>a[0]-f[0]||a[1].length-f[1].length),{until:o,each:s}}function Je(r){for(let h=1;h<r.length;h++){let o=r[h-1],s=r[h];if(o[1].length>=vn&&s[1].length>o[1].length&&s[1].indexOf(o[1])===0&&s[0]-o[0]<=Ct)return o[0]}return null}function Bn(r,h,o,s){if(!o)return null;let a=Lt(Object.assign([r,r],{first:r}),h).to;if(a===null)return null;let f=a;if(s!==null){let m=De(s===void 0?[]:s,r);if(!(m.until>=a+Ct))return null;let w=Je(m.each.filter(M=>M[0]>=r));w!==null&&w<a&&(f=w)}return f-me>r?f-me:null}function Ze(r){return r.seen>0&&r.gone>=jt&&r.away<=pe}function Ut(r,h,o){return r.to===null?null:r.to-(o?0:Vt*h)}function we(r){return r.channel&&r.strength>=Gt}function Fe(r,h){let o=[],s=[];for(let a of r.concat([[1/0,null,null,!1]])){if(a[1]!==null&&a[3]){s.push(a[0]);continue}s.length>=h&&o.push([s[0],s[s.length-1]]),s=[]}return o}return{runs:Jt,captionBreaks:un,gone:ce,solid:Re,logoBreaks:fn,combine:mn,track:yn,score:bn,alone:Dn,seenIn:Fn,opens:Ge,markedBreaks:_t,merge:Pt,moofEnd:ie,frameSizes:It,separatorEnds:Kt,separatedBreaks:be,reachSeparated:Ke,offeredFrom:se,askedEnd:ve,placed:Lt,recordingSeparated:Ue,livePlaced:Et,awaySeparated:Yt,liveSeparated:Xe,tail:Bn,cues:Qe,captions:De,typed:Je,away:Fe,BLACKS:G,PLAYED:de,SEP_WIDE_GAP_S:$t,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function wi(y){let xt=F.LOGO_MAX_S+160,yt=xt+120,ut=3,ri=2e4,oi=400,Mn=4096,Bt=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),Rn=6,$n=2,zt=480,Jt=20,un=8,ce=20,Re=64,$e=5,Nn=1,On=8,pn=60,fn=4,_n=3e4,gn=4e3,Ln=60,Un=F.LOGO_MAX_S,mn=150,yn=1e4,Dn=5*60*1e3,Fn=10,bn=2,Ge=2e4,_t=240,Pt=135,G=0,de=null,he=!1,Mt=null,ct=null,ue=[],Rt=[],St="none",$t=null,Ne=null,jt=!1,bt=!1,qt=[],Gt=new Map,Vt=new Map,pe=[],Oe=0,Zt=new Map,te=[],fe=0,_e="none",ge=[],wt=null,Ve=[],et=null,Le="none",ee=-1/0,Ht=0,He=new Map,We=null,gt=new Map,At=new Map,kt=new Map,me=0,vn=0,Ct=null,ne=!1,Wt=null,Nt=!1,Ot="none",ie=[],ye=0,It=new Map,Kt=new Map,be=[],Ke=[],se=0,ve="",dt=!1,Lt=[],xe=[],Ye=-1/0,re=[],Se=0,Ue=new Map,Et=[],Yt=null,Xe=0,Qe=[],De=0;function Je(l){let c=String(l).indexOf("?");return c<0?String(l):String(l).slice(0,c)}function Bn(l,c){try{let p=l&&l.contentId,g=!!y.isLive(),u=p?Je(p):null;Mt=p||null;let v=c&&c.live_thumbnails_url;ct=g&&typeof v=="string"&&v.indexOf("https://")===0?v.replace(/\/+$/,""):null;let b=c&&c.tail_thumbnails_url;bt=ct===null&&g&&typeof b=="string"&&b.indexOf("https://")===0,bt&&(ct=b.replace(/\/+$/,"")),Nt=g&&!!(c&&c.separated_breaks===!0);let x=!g&&!!(c&&c.recording)&&u!==null;if(Ne=x?Ze(c.sheets):null,jt=(x||Nt)&&c.placed_breaks===!0,u!==null&&u===de&&g===he){x&&/^error/.test(St)&&($t={url:Mt,name:de,mine:G});return}G++,de=u,he=g,Ct=null,ne=y.show(!1),ue=[],Rt=[],St=x?"waiting":"none",te=[],fe=0,_e="none",ge=[],wt=null,Ve=[],qt=[],Gt=new Map,Vt=new Map,pe=[],et=null,Le="none",ee=-1/0,Ht=0,We=null,gt=new Map,At=new Map,kt=new Map,Ot=Nt?"waiting":"none",ie=[],ye=0,It=new Map,Kt=new Map,be=[],Ke=[],se=0,ve="",dt=!1,Lt=[],xe=[],Ye=-1/0,re=[],Se=0,Ue=new Map,Et=[],Yt=null,Xe=0,Qe=[],De=0,$t=x?{url:Mt,name:de,mine:G}:null,Oe=0}catch{St="error"}}function Ze(l){if(!l||typeof l!="object")return null;let{interval:c,first:p,last:g,across:u,urls:v}=l,b=x=>Number.isInteger(x)&&x>=0;return!(typeof c=="number"&&c>0&&c<=600)||!b(p)||!b(g)||p>g||!Number.isInteger(u)||u<1||u>100||!Array.isArray(v)||v.length===0||v.length>mn||!v.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:c,first:p,last:g,across:u,urls:v.slice()}}function Ut(l,c,p){let g=new Array(l.length),u=0,v=async()=>{for(;u<l.length;){let x=u++;g[x]=await p(l[x],x)}},b=[];for(let x=0;x<Math.min(c,l.length);x++)b.push(v());return Promise.all(b).then(()=>g)}async function we(l){let c=new AbortController,p=setTimeout(()=>c.abort(),Ge);try{let g=await fetch(l,{credentials:"omit",signal:c.signal});if(!g.ok)throw new Error("http "+g.status);return await g.text()}finally{clearTimeout(p)}}function Fe(l,c,p){return new Promise(g=>{let u=new Image,v=setTimeout(()=>{u.onload=null,u.onerror=null,g(null)},Ge);u.crossOrigin="anonymous",u.onload=()=>{clearTimeout(v);try{Wt===null&&(Wt=document.createElement("canvas")),(Wt.width!==c||Wt.height!==p)&&(Wt.width=c,Wt.height=p);let b=Wt.getContext("2d",{willReadFrequently:!0});b.drawImage(u,0,0,c,p),g(b.getImageData(0,0,c,p).data)}catch{g(null)}},u.onerror=()=>{clearTimeout(v),g(null)},u.src=l})}function r(l,c,p){let g=new Uint8Array(_t*Pt),u=0;for(let v=0;v<Pt;v++){let b=(v*c+p)*4;for(let x=0;x<_t;x++)g[u++]=l[b]*77+l[b+1]*150+l[b+2]*29>>8,b+=4}return g}function h(l){let c=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(l||"");return c?Number(c[1]||0)*3600+Number(c[2]||0)*60+Number(c[3]||0):NaN}function o(l,c){let p=[];for(let g=l.firstElementChild;g;g=g.nextElementSibling)g.localName===c&&p.push(g);return p}function s(l,c){let p=o(l,"BaseURL")[0];return p&&p.textContent?new URL(p.textContent.trim(),c).href:c}function a(l,c,p,g){let u=g||o(l,"Representation")[0];if(!u)return[];let v=o(l,"SegmentTemplate")[0]||o(u,"SegmentTemplate")[0],b=v&&v.getAttribute("media");if(!b)return[];let x=Number(v.getAttribute("timescale")||1),E=Number(v.getAttribute("presentationTimeOffset")||0),A=(L,U,B)=>L.replace(new RegExp("\\$"+U+"(?:%0(\\d+)d)?\\$","g"),(X,ot)=>ot?String(B).padStart(Number(ot),"0"):String(B)),$=(L,U)=>new URL(A(A(b.split("$RepresentationID$").join(u.getAttribute("id")),"Time",L),"Number",U),c).href,z=[],V=o(v,"SegmentTimeline")[0];if(V){let L=0,U=Number(v.getAttribute("startNumber")||1),B=o(V,"S");for(let X=0;X<B.length;X++){let ot=B[X];ot.getAttribute("t")!==null&&(L=Number(ot.getAttribute("t")));let mt=Number(ot.getAttribute("d")),Ee=Number(ot.getAttribute("r")||0);if(!(mt>0))return[];if(Ee<0){let sn=X+1<B.length?B[X+1].getAttribute("t"):null,$i=sn!==null?Number(sn):p*x+E;Ee=Math.ceil(($i-L)/mt)-1}if(!(Ee>=0))return[];for(let sn=0;sn<=Ee;sn++)if(z.push({time:(L-E)/x,duration:mt/x,url:$(L,U)}),L+=mt,U++,z.length>yn)return[]}return z}let I=Number(v.getAttribute("duration"))/x,D=Number(v.getAttribute("startNumber")||1);if(!(I>0))return[];let H=0;v.getAttribute("eptDelta")!==null?H=Number(v.getAttribute("eptDelta"))/x:H=(D-1)*I-E/x,H<0&&-H<I||(H=0);let Y=v.getAttribute("endNumber")!==null?Number(v.getAttribute("endNumber")):D+Math.ceil((p-H)/I)-1;if(!(Y>=D)||Y-D+1>yn)return[];for(let L=D;L<=Y;L++)z.push({time:(L-D)*I+H,duration:I,url:$("",L)});return z}function f(l){for(let c of o(l,"AdaptationSet")){if(c.getAttribute("contentType")!=="video"&&!/^video\//.test(c.getAttribute("mimeType")||""))continue;let p=o(c,"Representation")[0],g=o(c,"SegmentTemplate")[0]||p&&o(p,"SegmentTemplate")[0];if(!g)continue;let u=Number(g.getAttribute("presentationTimeOffset")||0)/Number(g.getAttribute("timescale")||1);return u>0&&isFinite(u)?u:0}return 0}async function m(l,c){if(l.length===0)return null;let p=/<p\b[^>]*>([\s\S]*?)<\/p>/g,g=0,u=await Ut(l,4,async v=>{if(c!==G)return!0;try{let b=await we(v.url).catch(()=>we(v.url)),x;for(p.lastIndex=0;(x=p.exec(b))!==null;)if(x[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return g++,!0}});if(c!==G)throw new Error("superseded");if(g*20>u.length)throw new Error("captions unread");return F.captionBreaks(u,l[0].time,l[0].duration)}async function w(l,c,p,g,u,v,b){if(l.length===0||l.length>mn||p!==1||!(c>0))return null;let x=c,E=l[0].duration/x,A=F.track(l.length*x,_t,Pt),$=async U=>(await Ut(U,1,async X=>{if(u!==G)return!1;let ot=await Fe(l[X].url,c*_t,Pt);if(ot===null&&u===G&&(ot=await Fe(l[X].url,c*_t,Pt)),ot===null)return!1;for(let mt=0;mt<x;mt++)v(X*x+mt)&&A.add(X*x+mt,r(ot,c*_t,mt*_t));return!0})).every(X=>X),z=l.map((U,B)=>B).filter(U=>Array.from({length:x},(B,X)=>U*x+X).some(v));if(!await $(b?z:z.filter(U=>U%2===0)))throw new Error("thumbnails unread");let V=A.gone();if(V===null)return null;let I=U=>{if(U<0||U>=l.length)return!1;for(let B=U*x;B<(U+1)*x;B++)if(V[B])return!0;return!1};if(!b&&!await $(z.filter(U=>U%2===1&&(I(U-1)||I(U+1)))))throw new Error("thumbnails unread");let D=A.pictures();if(D===null)return null;let H=[];D.each.forEach((U,B)=>{let X=l[0].time+B*E;X>=0&&X<=g&&H.push(U===null?[X,null,null,!1]:[X,U[0],U[1],U[2]])});let Y=Math.max(0,E-4);return{breaks:(A.breaks(l[0].time,E)||[]).map(U=>[U[0],U[1]-Y]).filter(U=>U[1]>U[0]),pictures:H,step:E,strong:D.strong}}async function M(l,c,p){if(Zt.has(c)){let g=Zt.get(c);ue=g.breaks,Rt=g.blacks===null?[]:k(g),St="known",g.blacks===null&&await R(g,p);return}St="searching";try{let g=new DOMParser().parseFromString(await we(l),"application/xml").documentElement,u=g?o(g,"Period"):[],v=g?h(g.getAttribute("mediaPresentationDuration")):NaN;if(g&&(g.getAttribute("type")==="dynamic"||!(v>0)))throw new Error("not whole yet");if(!g||u.length!==1){p===G&&(St="not a recording");return}let b=s(u[0],s(g,l)),x=null,E=null,A=!1;for(let D of o(u[0],"AdaptationSet")){let H=o(D,"Representation")[0],Y=D.getAttribute("mimeType")||H&&H.getAttribute("mimeType")||"",L=D.getAttribute("contentType")||Y.split("/")[0];if(L==="text"&&x===null)x=await m(a(D,b,v),p);else if(L==="image"&&!A){A=!0;let U=o(D,"EssentialProperty").concat(H?o(H,"EssentialProperty"):[]).filter(X=>/thumbnail_tile$/.test(X.getAttribute("schemeIdUri")||""))[0],B=/^(\d+)x(\d+)$/.exec(U&&U.getAttribute("value")||"");B&&(E=await w(a(D,b,v),Number(B[1]),Number(B[2]),v,p,()=>!0,jt))}if(p!==G)return}let $=A?null:Ne;if($!==null){let D=f(u[0]),H=$.urls.map((Y,L)=>({time:L*$.across*$.interval-D,duration:$.across*$.interval,url:Y}));if(E=await w(H,$.across,1,v,p,Y=>Y>=$.first&&Y<=$.last,!0),p!==G)return}let z=E===null?null:E.breaks,V=F.combine(x,z).filter(D=>D[0]>0&&D[1]<v),I={breaks:V,blacks:null,pictures:E&&E.pictures,step:E&&E.step,strong:!!E&&E.strong,period:u[0],base:b,total:v};if(Zt.set(c,I),Zt.size>20&&Zt.delete(Zt.keys().next().value),p!==G)return;ue=V,St="found "+V.length+" (captions "+(x===null?"none":x.length)+", logo "+(z===null?"none":z.length)+($!==null?" from sheets":"")+")",await R(I,p)}catch(g){p===G&&(St="error: "+String(g&&g.message).slice(0,40),setTimeout(()=>{p===G&&/^error/.test(St)&&($t={url:l,name:c,mine:p})},Dn*2**Math.min(Oe++,12)))}}async function R(l,c){let p=l.breaks.concat(jt&&l.pictures!==null?F.away(l.pictures,bn):[]);if(p.length===0){l.blacks=[];return}let g=await T(l.period,l.base,l.total,p,c);g!==null&&(l.blacks=g,c===G&&(Rt=k(l),Ot+=", breaks "+Rt.length+" (placed "+Rt.filter(u=>u.to!==void 0).length+")"))}function k(l){return F.recordingSeparated(l.blacks,l.breaks,l.pictures,l.step,l.strong,jt)}async function T(l,c,p,g,u){let v=[];nn(l).forEach((I,D)=>{for(let H of a(I.set,s(I.rep,s(I.set,c)),p,I.rep))v.push({time:H.time,duration:H.duration,url:H.url,height:D})});let b=new Map,x=F.SEP_WIDE_GAP_S,E=g.map(I=>[Math.max(0,I[0]-x),Math.min(p,I[1]+x)]),A=()=>{let I=[];return b.forEach(D=>{typeof D!="string"&&I.push(...D)}),I};for(;;){let I=[];v.forEach((H,Y)=>{!b.has(Y)&&(!dt||H.height===Bt)&&E.some(L=>H.time+H.duration>L[0]&&H.time<L[1])&&I.push(Y)});for(let H=0;H<ut&&I.length>0;H++){let Y=await Ut(I,dt?$n:Rn,U=>u===G?tt(v[U]):"stopped");if(u!==G)return null;let L=await K(I.map(U=>v[U]),Y);if(u!==G)return null;if(L){dt=!0,I=I.filter(U=>v[U].height===Bt),H=-1;continue}I.forEach((U,B)=>b.set(U,Y[B])),I=I.filter((U,B)=>typeof Y[B]=="string")}let D=N(E,A(),0,p);if(D.every((H,Y)=>H[0]===E[Y][0]&&H[1]===E[Y][1]))break;E=D}let $=Array.from(b.entries()).filter(([I])=>!dt||v[I].height===Bt);if($.length===0)return null;let z=$.filter(([,I])=>typeof I=="string").length,V=A();return Ot="segments "+$.length+(dt?" whole "+Bt+"p":"")+", blacks "+V.length+(z>0?", failed "+z:""),z*Fn>$.length?null:F.separatedBreaks(V)}function N(l,c,p,g){let u=F.SEP_WIDE_GAP_S,v=b=>c.some(x=>x>b-u&&x<b+u);return l.map(b=>[b[0]>p&&v(b[0])?Math.max(p,b[0]-u):b[0],b[1]<g&&v(b[1])?Math.min(g,b[1]+u):b[1]])}function W(l,c,p,g,u){let v=F.SEP_WIDE_GAP_S,b=l.slice();g?b.push([p-zt,p+v]):c===null&&!u&&b.push([p-zt,p+zt]);for(let E of c||[])b.some(A=>E>=A[0]&&E<=A[1])||b.push([E-v,E+v]);b.sort((E,A)=>E[0]-A[0]);let x=[];for(let E of b){let A=x[x.length-1];A&&E[0]<=A[1]?A[1]=Math.max(A[1],E[1]):x.push([E[0],E[1]])}return x.filter(E=>E[1]>=p-2*zt)}async function pt(l){try{let c=new DOMParser().parseFromString(await we(Mt),"application/xml").documentElement;if(!c||l!==G)return;let p=Date.parse(c.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(p)){_e="no start time";return}let g=o(c,"Period"),u=g.map(x=>h(x.getAttribute("start"))),v=null,b=g.map((x,E)=>{let A=isFinite(u[E])?p+u[E]:v!==null?v:p,$=h(x.getAttribute("duration")),z=isFinite($)?A+$:E+1<u.length&&isFinite(u[E+1])?p+u[E+1]:null,V=o(x,"EventStream").filter(D=>(D.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),I=[];for(let D of V){let H=Number(D.getAttribute("timescale")||1),Y=Number(D.getAttribute("presentationTimeOffset")||0);for(let L of o(D,"Event")){let U=F.opens(new XMLSerializer().serializeToString(L));if(U===null)continue;let B=Number(L.getAttribute("duration")||0)/H;I.push({at:A+(Number(L.getAttribute("presentationTime")||0)-Y)/H,duration:B>0?B:null,opens:U})}}return v=z,{start:A,end:z,marks:I,signalled:V.length>0}});te=F.markedBreaks(b),_e="periods "+g.length+", breaks "+te.length,bt&&(qt=ke(c,p)),Nt&&(ie=tn(c,p),Ue=zn(c,p,ie),ye=Date.now()/1e3,re=re.filter(x=>{let E=Ue.get(x.name);return E&&rt(E,x.sizes),!E}))}catch(c){l===G&&(_e="error: "+String(c&&c.message).slice(0,40))}}function ke(l,c){let p=[],g=Date.now()/1e3,u=s(l,Mt);for(let v of o(l,"Period")){let b=c+(h(v.getAttribute("start"))||0),x=o(v,"AdaptationSet").filter(I=>I.getAttribute("contentType")==="text"),E=x.filter(I=>o(I,"Role").some(D=>D.getAttribute("value")==="caption"))[0]||x[x.length-1],A=E&&o(E,"Representation")[0],$=A&&(o(E,"SegmentTemplate")[0]||o(A,"SegmentTemplate")[0]);if(!$||!o($,"SegmentTimeline")[0])continue;let z=b-Number($.getAttribute("presentationTimeOffset")||0)/Number($.getAttribute("timescale")||1),V=s(A,s(E,s(v,u)));for(let I of a(E,V,g-b,A)){let D=b+I.time;p.push({time:D,duration:I.duration,url:I.url,origin:z,key:Math.round(D*100)})}}return p}async function Be(l,c,p){let g=qt.filter(b=>b.time<c&&b.time+b.duration>l).slice(0,oi),u=g.filter(b=>!Gt.has(b.key)&&(Vt.get(b.key)||0)<ut);if(await Ut(u,4,async b=>{if(p===G)try{let x=await we(b.url);if(p!==G)return;let E=x.length>ri?null:F.cues(x,b.origin);if(E===null)throw new Error("not a caption segment");Gt.set(b.key,E),Vt.delete(b.key)}catch{p===G&&Vt.set(b.key,(Vt.get(b.key)||0)+1)}}),p!==G)return[];let v=(l-yt)*100;for(let b of Array.from(Gt.keys()))b<v&&Gt.delete(b);for(let b of Array.from(Vt.keys()))b<v&&Vt.delete(b);return g.map(b=>({time:b.time,duration:b.duration,cues:Gt.has(b.key)?Gt.get(b.key):null}))}function tn(l,c){let p=[],g=Date.now()/1e3,u=s(l,Mt);for(let v of o(l,"Period")){let b=c+(h(v.getAttribute("start"))||0);nn(v).forEach((x,E)=>{let A=o(x.set,"SegmentTemplate")[0]||o(x.rep,"SegmentTemplate")[0];if(!A||!o(A,"SegmentTimeline")[0])return;let $=s(x.rep,s(x.set,s(v,u)));for(let z of a(x.set,$,g-b,x.rep)){let V=b+z.time;p.push({time:V,duration:z.duration,url:z.url,height:E,key:E+" "+V})}})}return p}function zn(l,c,p){let g=new Map(p.map(b=>[en(b.url),b])),u=Date.now()/1e3,v=s(l,Mt);for(let b of o(l,"Period")){let x=c+(h(b.getAttribute("start"))||0),E=new Set(Array.from(nn(b).values()).map(A=>A.rep));for(let A of o(b,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let $ of o(A,"Representation")){let z=Number($.getAttribute("height")||A.getAttribute("height"));if(!F.PLAYED[z]||E.has($))continue;let V=o(A,"SegmentTemplate")[0]||o($,"SegmentTemplate")[0];if(!V||!o(V,"SegmentTimeline")[0])continue;let I=s($,s(A,s(b,v)));for(let D of a(A,I,u-x,$))g.set(en(D.url),{time:x+D.time,duration:D.duration,height:z})}}return g}function en(l){let c=Je(l);return c.slice(c.lastIndexOf("/")+1)}function nn(l){let c=new Map;for(let p of o(l,"AdaptationSet"))if(!(p.getAttribute("contentType")!=="video"&&!/^video\//.test(p.getAttribute("mimeType")||"")))for(let g of o(p,"Representation")){let u=Number(g.getAttribute("bandwidth")),v=Number(g.getAttribute("height")||p.getAttribute("height"));if(!(u>0)||!F.BLACKS[v])continue;let b=c.get(v);(!b||u<Number(b.rep.getAttribute("bandwidth")))&&c.set(v,{set:p,rep:g})}return c}async function O(l,c){let p=new AbortController,g=setTimeout(()=>p.abort(),Ge);try{let u={credentials:"omit",signal:p.signal};c!==null&&(u.headers={Range:"bytes=0-"+(c-1)});let v=await fetch(l,u);if(!v.ok)return"http "+v.status;let b=new Uint8Array(await v.arrayBuffer());return c!==null&&b.length>c?b.subarray(0,c):b}catch(u){return String(u&&u.name||"error")}finally{clearTimeout(g)}}async function tt(l){let c=await O(l.url,dt?null:Mn);if(typeof c=="string")return c;let p=F.moofEnd(c);if(p===null)return"no header";if(p>c.length&&(c=await O(l.url,p)),typeof c=="string")return c;let g=F.frameSizes(c);return g===null||g.length===0?"no frames":F.separatorEnds(g,l.time,l.duration/g.length,F.BLACKS[l.height])}async function K(l,c){if(dt||l.length===0||!c.every(v=>v==="TypeError"))return!1;let p=l.filter(v=>v.height===Bt).pop(),g=p?await O(p.url,null):"none",u=typeof g=="string"?g:await O(p.url,Mn);return typeof g!="string"&&u==="TypeError"}function it(l){if(l===void 0)return!1;let c=l.times-ut;return c<0||c<fn&&Date.now()/1e3-l.at>=pn*2**c}function Q(l,c){try{if(!Nt||!c)return;let p=F.frameSizes(c instanceof Uint8Array?c:new Uint8Array(c));if(p===null||p.length===0)return;let g=en(l),u=Ue.get(g);u?rt(u,p):(re.push({name:g,sizes:p}),re.length>Re&&re.shift())}catch{}}function rt(l,c){for(let u of F.separatorEnds(c,l.time,l.duration/c.length,F.PLAYED[l.height]))Lt.push(u);let p=[];for(let u of xe.concat([[l.time,l.time+l.duration]]).sort((v,b)=>v[0]-b[0])){let v=p[p.length-1];v&&u[0]<=v[1]+.1?v[1]=Math.max(v[1],u[1]):p.push([u[0],u[1]])}Ye=l.time,Se++;let g=Ye-2*zt;Lt=Lt.filter(u=>u>=g),xe=p.filter(u=>u[1]>=g).map(u=>[Math.max(u[0],g),u[1]])}async function st(l,c,p,g,u){let v=l-zt,x=ie.reduce((L,U)=>Math.max(L,U.time+U.duration),-1/0)+(Date.now()/1e3-ye)-On,E=Math.min(c-Nn,x,l+zt),A=p,$=Yt===null||l<Yt-$e||l>Yt+(A-Xe)+$e,z=xe.some(L=>L[0]<=l&&L[1]>=l+Jt),V=g.some(L=>L[0]<=l-un&&L[1]>=l-un),I=$&&(Yt===null||!(z&&V));Yt=l,Xe=A,I&&(De=A),Et=W(Et,z?Lt:null,l,I,A-De<ce);let D=()=>{let L=[];for(let U of It.values())for(let B of U.ends)L.push(B);return L},H=new Set;for(;;){let L=ie.filter(B=>(!dt||B.height===Bt)&&B.time+B.duration>v&&B.time<E&&!H.has(B.key)&&Et.some(X=>B.time+B.duration>X[0]&&B.time<X[1])&&(!It.has(B.key)||it(Kt.get(B.key))));if(L.forEach(B=>H.add(B.key)),L.length>0){let B=await Ut(L,dt?$n:Rn,tt);if(u!==G)return;let X=await K(L,B);if(u!==G)return;if(X){dt=!0,se+=L.length,ve="TypeError",Ot="segments "+It.size+", whole "+Bt+"p next, failed "+se+" ("+ve+")";return}L.forEach((ot,mt)=>{let Ee=typeof B[mt]=="string";Ee?(Kt.set(ot.key,{times:(Kt.has(ot.key)?Kt.get(ot.key).times:0)+1,at:Date.now()/1e3}),se++,ve=B[mt]):Kt.delete(ot.key),It.set(ot.key,{time:ot.time,ends:Ee?[]:B[mt]})})}let U=N(Et,D(),v,E);if(U.every((B,X)=>B[0]===Et[X][0]&&B[1]===Et[X][1]))break;Et=U}for(let L of Array.from(It.keys()))It.get(L).time>=l-2*zt||(It.delete(L),Kt.delete(L));let Y=D();be=F.separatedBreaks(Y),Ke=Y,Ot="segments "+It.size+(dt?" whole "+Bt+"p":"")+", blacks "+Y.length+", breaks "+be.length+(se>0?", failed "+se+" ("+ve+")":"")+(Se>0?", played "+Se:"")}async function J(l,c,p){let g=[];for(let x=l;x<=c;x+=4)(!gt.has(x)||kt.has(x)&&kt.get(x)<ut)&&g.push(x);if(g.length===0)return;let u=et,v=ct,b=await Ut(g,4,async x=>{if(p!==G)return null;let E=await Fe(v+"/"+x,_t,Pt);if(E===null)return null;let A=r(E,_t,0);return[F.score(u,A),u.lower?F.score(u.lower,A):null]});p!==G||u!==et||g.forEach((x,E)=>{b[E]===null?kt.set(x,(kt.get(x)||0)+1):kt.delete(x),gt.set(x,b[E]===null?u.usual:b[E][0]),u.lower&&At.set(x,b[E]===null?u.lower.usual:b[E][1])})}async function nt(l,c){let p=ct;return(await Ut(l,4,async g=>{if(c!==G)return null;let u=await Fe(p+"/"+g,_t,Pt);return u===null?null:r(u,_t,0)})).filter(g=>g!==null)}function Dt(l){if(l.length===0)return null;let c=F.track(l.length,_t,Pt);return l.forEach((p,g)=>c.add(g,p)),c.logo()}async function oe(l,c,p){let g=[];for(let x=l-1200;x<=Math.min(c,l+1200);x+=28)g.push(x);let u=await nt(g,p);if(p!==G)return;if(u.length===0){xn(l);return}let v=Dt(u);v!==null&&v.channel&&He.set(ct,F.alone(v));let b=null;if(v===null){let x=He.get(ct);if(x&&F.seenIn(x,u,.4))b=x;else if(We!==ct){let E=await Ti(l,p);if(p!==G)return;E!==null&&(He.set(ct,E),F.seenIn(E,u,.4)&&(b=E))}}ee=l,et=b||v,gt=new Map,At=new Map,kt=new Map,Le=et===null?"none in "+u.length+" pictures":"strength "+Math.round(et.strength)+(et.lower?", lower one "+Math.round(et.lower.strength):"")+(b!==null?", kept":""),et===null?xn(l):Ht=0}function xn(l){ee=l-900+Math.min(900,120*2**Ht),120*2**Ht<900&&Ht++}async function Ti(l,c){let p=null;for(let g=0;g<3;g++){let u=l-1200-g*2*1200,v=[];for(let E=u-2*1200;E<u;E+=28)v.push(E);let b=await nt(v,c);if(c!==G)return null;if(b.length===0){if(g===0)return null;break}let x=Dt(b);if(x!==null&&x.channel){p=F.alone(x);break}}return We=ct,p}function ai(l){let c=l;for(;gt.has(c-4);)c-=4;let p=[],g=[];for(let v=c;gt.has(v);v+=4)p.push(gt.get(v)),et.lower&&g.push(At.has(v)?At.get(v):et.lower.usual);let u=p.map(()=>!0);return{first:c,gone:F.gone(p,et.usual,u),lowerGone:et.lower?F.gone(g,et.lower.usual,u):null}}async function Pi(l,c,p,g=!0){let u=Math.floor(l/4)*4,v=Math.floor((c-12)/4)*4;if(u>v)return;let b=Math.abs(u-ee),x=ge.some(A=>A[0]<=u&&u<=A[1])&&b<=900+F.LOGO_MAX_S;if(b>900&&!x&&await oe(u,v,p),et===null||p!==G)return;await J(u-64,Math.min(v,u+88),p);for(let A=0;A<4;A++){if(p!==G||!gt.has(u))return;let $=ai(u),z=$.gone.length,V=$.first+z*4,I=F.runs(F.solid($.gone),F.BRIDGE).concat($.lowerGone?F.runs(F.solid($.lowerGone),F.BRIDGE):[]),D=I.some(L=>L[1]+F.AROUND>=z&&(z-L[0])*4<=xt),H=(u-$.first)/4,Y=I.some(L=>L[0]<F.AROUND&&L[1]>=H&&(L[1]+1)*4<=xt);if(D&&V<=v)await J(V,Math.min(v,V+120),p);else if(g&&Y&&$.first>u-xt)await J($.first-120,$.first-4,p);else break}if(p!==G||et===null||!gt.has(u))return;let E=ai(u);if(ge=bt?[]:F.logoBreaks(E.gone,E.first,4,E.lowerGone),jt||bt){let A=E.gone.map(($,z)=>{let V=E.first+z*4;if(kt.has(V))return[V,null,null,!1];let I=et.lower&&At.has(V)?At.get(V)/et.lower.usual:null;return[V,gt.get(V)/et.usual,I,$]});if(bt){let $=et.channel&&A.length>0?await Be(A[0][0],A[A.length-1][0],p):[];if(p!==G)return;pe=$}wt={channel:et.channel,each:A}}for(let A of Array.from(gt.keys()))A<u-yt&&gt.delete(A);for(let A of Array.from(At.keys()))A<u-yt&&At.delete(A);for(let A of Array.from(kt.keys()))A<u-yt&&kt.delete(A)}function Ai(l){let c=te.filter(p=>p[0]<=l+Ln).pop();return c&&l<c[1]+Un?c[1]:null}function jn(){let l=y.liveRange(),c=y.currentTime();if(!l||typeof c!="number"||!isFinite(c)||!isFinite(l.end))return null;let p=y.absoluteTime(c),g=y.absoluteTime(l.end),u=Date.now()/1e3;return typeof p!="number"||typeof g!="number"||!(p>u-86400&&p<u+600)||!(g>=p)?null:{at:p,end:g,wall:u}}async function Ci(l){if(me!==l){me=l;try{let c=jn(),p=Qe;if(Qe=xe,c===null)return;let g=c.end-c.at>60;if((g||Nt)&&Date.now()-fe>=_n&&Mt&&(fe=Date.now(),await pt(l)),!g)return;if(Nt&&l===G&&await st(c.at,c.end,c.wall,p,l),ct!==null&&l===G){let u=bt?Ai(c.at):c.at;u!==null&&await Pi(u,c.end,l,!bt)}}catch(c){Le="error: "+String(c&&c.message).slice(0,40)}finally{me===l&&(me=0)}}}function Ii(){let l=null;try{let c=y.state();if(de!==null&&(c==="playing"||c==="paused")){let p=y.currentTime();if($t!==null&&c==="playing"){let u=$t;$t=null,u.mine===G&&M(u.url,u.name,u.mine)}let g=u=>[u[0],u[1]-32];if(he){if(!y.joining()){let u=jn();if(u!==null){let v=I=>u.at>=I[0]&&u.at<I[1]-1&&I[1]<=u.end-2,b=jt&&wt!==null?F.liveSeparated(be,Ke,wt.each,4,wt.channel):be;Ve=b.filter(I=>I.placed).map(I=>[Math.round(I[0]),Math.round(I[1])]);let x=b.filter(I=>I.placed),E=ge.map(I=>[F.offeredFrom(I,b),F.reachSeparated(g(I),x)[1]]),A=b.filter(v)[0],$=E.filter(I=>I[1]<=u.end-2),z=I=>{let D=bt&&wt!==null?F.tail(I[1],wt.each,wt.channel,pe):null;return D===null?I:F.reachSeparated([I[0],D],te)},V=te.map(z).filter(v)[0]||A&&[A[0],A.placed?A[1]:F.askedEnd(A,$)]||E.filter(v)[0];if(V){let I=y.mediaTime(V[1]);typeof I=="number"&&isFinite(I)&&I>p&&(l=I)}}Date.now()-vn>=gn&&(vn=Date.now(),Ci(G))}}else{let u=$=>p>=$[0]&&p<$[1]-1,v=Rt.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),b=$=>[$[0],v.filter(z=>z.placed&&z[0]<$[1]&&z[1]>$[0]).reduce((z,V)=>Math.min(z,V[1]),$[1])],x=v.filter(u)[0],E=ue.map($=>b([F.offeredFrom($,v),F.reachSeparated(g($),v.filter(z=>z.placed))[1]])),A=x?[x[0],x.placed?x[1]:F.askedEnd(x,E)]:E.filter(u)[0];A&&(l=A[1])}}}catch{l=null}Ct=l,ne=y.show(Ct!==null)}function Mi(){if(Ct===null||!ne)return!1;let l=Ct;return Ct=null,ne=y.show(!1),y.seek(l),!0}function Ri(){let l={live:he,offered:Ct!==null,skip_to:Ct};if(he){l.marked=_e,l.logo=ct===null?"no pictures":Le,l.found=ge.length,Nt&&(l.separators=Ot),jt&&(l.placed=Ve),bt&&(l.captions="segments "+qt.length+", read "+pe.filter(c=>c.cues!==null).length+" of "+pe.length);try{let c=jn();l.clock=c===null?"none":Math.round(Date.now()/1e3-c.end)+" s behind at the live point"}catch{l.clock="error"}}else l.recording=St,l.breaks=ue.map(c=>[Math.round(c[0]),Math.round(c[1])]),l.separators=Ot,l.separated=Rt.map(c=>[Math.round(c[0]),Math.round(c[1])]),l.placed=Rt.filter(c=>c.to!==void 0).map(c=>[Math.round(c.from),Math.round(c.to)]);return l}return{load:Bn,tick:Ii,skip:Mi,report:Ri,played:Q}}var Ei="0.1.22";function Vi(){let y=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(y),e=/wv|WebView/i.test(y)||window.navigator.standalone===!0;return t||e}var Hi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ki(y){if(!y)return"Inconnu";let t=y.toLowerCase();return Hi[t]||y.toUpperCase()}function In(y){let t=y.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let d=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(d)}catch{return null}}var si=class extends Me{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return xi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Vi(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Ei}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(d=>d.media_content_id.startsWith("cast:")).map(d=>({mediaContentId:d.media_content_id,title:d.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let d=In(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:d?.desc||null,isFolder:!!d?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let d of e.children){if(!d.media_content_id.startsWith("tonight_program:"))continue;let _=d.media_content_id.split(":");if(_.length<6)continue;let S=_[1],C=decodeURIComponent(_[2]),j=decodeURIComponent(_[3]),Z=parseInt(_[4])*1e3,q=parseInt(_[5])*1e3,lt=_.length>6?decodeURIComponent(_.slice(6).join(":")):"",at=d.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let ht=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ht&&(at=ht[1]);let ft={mediaContentId:d.media_content_id,title:at,thumbnail:d.thumbnail,start:Z,end:q,description:lt};n.has(S)||n.set(S,{id:S,name:C,thumbnail:j,programs:[]}),n.get(S).programs.push(ft)}let i=Array.from(n.values());for(let d of i)d.programs.sort((_,S)=>_.start-S.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let d=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:d},console.log(`[Molotov Panel] Found ${d.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=In(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),d=null;if(i)try{let at=i,ht=i.length%4;ht&&(at+="=".repeat(4-ht)),d=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let _=n.split(":"),S,C,j;_[0]==="program"?(S=_[1],C=_[2]?parseInt(_[2])*1e3:null,j=_[3]?parseInt(_[3])*1e3:null):_[0]==="live"&&(S=_[1]);let Z=t.title.split(" - "),q=Z[0],lt=Z.slice(1).join(" - ")||"Direct";return{id:S,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:lt,description:d,start:C,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let d=i.children.filter(_=>_.media_content_id.startsWith("replay:")).map(_=>this._parseReplayItem(_,t));this._channelPrograms={...this._channelPrograms,[n]:d}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=In(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let d=i.children.filter(S=>S.media_content_id.startsWith("search_result:")).map(S=>this._parseSearchResult(S)),_=await this._filterResultsWithEpisodes(d,e,n);if(n!==this._searchToken)return;this._searchResults=_,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async _=>{try{let S=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:_.mediaContentId,media_content_type:"search_result"});if(S&&S.children){let C=this._parseEpisodeChildren(S.children);if(C.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[_.mediaContentId]:C}),_}return null}catch(S){return console.error(`[Molotov Panel] Failed to check episodes for "${_.title}":`,S),null}});return(await Promise.all(i)).filter(_=>_!==null)}_parseSearchResult(t){let e=In(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let d=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:d},console.log(`[Molotov Panel] Found ${d.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let d of Object.values(n)){let _=d.findIndex(S=>S.mediaContentId===t.mediaContentId);if(_!==-1){this._episodePlaylist=d,this._episodeIndex=_,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let d=i.url,_=i.drm,S=i.selected_track;if(!this._playing||this._currentStreamUrl!==d){this._currentStreamUrl=d,this._streamData={url:d,drm:_,selectedTrack:S,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let C=this._selectedChannel;C?.currentProgram?.start&&C?.currentProgram?.end?(this._isLive=!0,this._programStart=C.currentProgram.start,this._programEnd=C.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let d=e.attributes.active_casts,_=e.attributes.cast_target;this._activeCasts=d,this._focusedCastHost=_||null;let S=_?d[_]?.skip_to:null;this._castSkipTo=typeof S=="number"?S:null,(!this._castPlaying||this._castTarget!==_)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=_,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",_,"total casts:",Object.keys(d).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=wi(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,d="fr";i?.track_audio&&(d=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:d}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,_=>{let S=_.error?.message||_.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",S),this._playerError=S,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,_=>{this._player===e&&this._adSkip&&_.request&&_.request.mediaType==="video"&&_.response&&this._adSkip.played(_.request.url,_.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let d=n();return d===null?null:d+(i-t.currentTime)},mediaTime:i=>{let d=n();return d===null?null:t.currentTime+(i-d)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((d,_)=>({index:_,lang:d.lang,label:ki(d.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(d=>d.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((d,_)=>({index:_,lang:d.lang,label:ki(d.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let d=this._player.getCurrentTrackFor("text");d&&(this._selectedTextIndex=n.findIndex(_=>_.index===d.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let d=t.getCurrentTrackFor("audio")?.lang||"",_="fr";if(e?.track_audio&&(_=e.track_audio),d!==_&&d!=="fra"&&d!=="fre"){let S=n.find(C=>C.lang===_||C.lang==="fra"||C.lang==="fre");!S&&(d==="en"||d==="eng"||d==="qaa")&&(S=n.find(C=>C.lang!=="en"&&C.lang!=="eng"&&C.lang!=="qaa")),S&&(console.log("[Molotov Panel] Switching audio to:",S.lang),t.setCurrentTrack(S))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let _=this._player.duration(),S=i*_;this._player.seek(S)}}else if(this._duration){let d=this.shadowRoot.querySelector("video");d&&(d.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return P`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),d=Date.now(),_=t.start<=d&&t.end>d,S=t.end<=d;return P`
      <div
        class="tonight-program ${_?"live":""} ${S?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${C=>this._activateOnKey(C,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?P`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${_?P`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?P`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let d=Date.now();this._isLive=t.start<=d&&t.end>d,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let _=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:_,media_content_type:"video"})}catch(_){console.error("[Molotov Panel] Play tonight program failed:",_),this._playerError=_.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],d=this._loadingRecordingEpisodes[e],_=this._recordingEpisodes[e]!==void 0,S=!t.isFolder||_&&i.length<=1;return P`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${C=>this._toggleRecordingExpand(C,t)}
          @keydown=${C=>this._activateOnKey(C,()=>this._toggleRecordingExpand(C,t))}
        >
          ${S?P`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:P`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?P`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${C=>C.target.style.display=""} @error=${C=>C.target.style.display="none"}
              />`:P`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?P`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?P`
              <div class="episodes-list">
                ${d?P`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(C=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(C,t.title)}
                          @keydown=${j=>this._activateOnKey(j,()=>this._playRecordingEpisode(C,t.title))}
                        >
                          ${C.thumbnail?P`<img class="episode-thumb" src=${C.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${C.title}</div>
                            ${C.description?P`<div class="episode-desc">${C.description}</div>`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],d=this._loadingEpisodes[e];return P`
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
                ${d?P`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(_=>P`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(_,t.title)}
                          @keydown=${S=>this._activateOnKey(S,()=>this._playEpisode(_,t.title))}
                        >
                          ${_.thumbnail?P`<img class="episode-thumb" src=${_.thumbnail} loading="lazy" @load=${S=>S.target.style.display=""} @error=${S=>S.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${_.title}</div>
                            ${_.description?P`<div class="episode-desc">${_.description}</div>`:""}
                          </div>
                        </div>
                      `):P`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",d=n&&i?`${n} - ${i}`:"",_=this._expandedChannels[t.id],S=this._channelPrograms[t.id]||[],C=this._loadingPrograms[t.id];return P`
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
                ${d?P`<span class="program-time">(${d})</span>`:""}
              </div>
              ${e?.description?P`<div class="program-next">${e.description}</div>`:""}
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
        ${_?P`
              <div class="replay-list">
                ${C?P`<div class="replay-loading">Chargement...</div>`:S.length>0?S.map(j=>P`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(j)}
                          @keydown=${Z=>this._activateOnKey(Z,()=>this._playReplay(j))}
                        >
                          ${j.thumbnail?P`<img class="replay-thumb" src=${j.thumbnail} loading="lazy" @load=${Z=>Z.target.style.display=""} @error=${Z=>Z.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${j.title}</span>
                            ${j.description?P`<span class="replay-item-desc">${j.description}</span>`:""}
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
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,d=n.title||e,_=n.state==="playing";return P`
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
              <span>${d}</span>
              <span class="chip-stop" @click=${S=>this._stopSpecificCast(S,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(d){console.error("[Molotov Panel] Focus cast failed:",d)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let d=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:d}),await new Promise(_=>setTimeout(_,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(_){console.error("[Molotov Panel] Stop specific cast failed:",_)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),_=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:_}),this._setCastPosition(_)}catch(S){console.error("[Molotov Panel] Seek failed:",S)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",si);console.log(`[Molotov Panel] Registered - v${Ei}`);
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
