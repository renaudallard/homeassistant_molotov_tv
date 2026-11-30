var gn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var se=(_,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;_.removeChild(t),t=n}};var xt=`{{lit-${String(Math.random()).slice(2)}}}`,mn=`<!--${xt}-->`,Bn=new RegExp(`${xt}|${mn}`),be="$lit$",re=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],a=document.createTreeWalker(e.content,133,null,!1),c=0,b=-1,E=0,{strings:B,values:{length:tt}}=t;for(;E<tt;){let q=a.nextNode();if(q===null){a.currentNode=i.pop();continue}if(b++,q.nodeType===1){if(q.hasAttributes()){let lt=q.attributes,{length:at}=lt,ct=0;for(let dt=0;dt<at;dt++)zn(lt[dt].name,be)&&ct++;for(;ct-- >0;){let dt=B[E],jt=He.exec(dt)[2],mt=jt.toLowerCase()+be,yt=q.getAttribute(mt);q.removeAttribute(mt);let ht=yt.split(Bn);this.parts.push({type:"attribute",index:b,name:jt,strings:ht}),E+=ht.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),a.currentNode=q.content)}else if(q.nodeType===3){let lt=q.data;if(lt.indexOf(xt)>=0){let at=q.parentNode,ct=lt.split(Bn),dt=ct.length-1;for(let jt=0;jt<dt;jt++){let mt,yt=ct[jt];if(yt==="")mt=Mt();else{let ht=He.exec(yt);ht!==null&&zn(ht[2],be)&&(yt=yt.slice(0,ht.index)+ht[1]+ht[2].slice(0,-be.length)+ht[3]),mt=document.createTextNode(yt)}at.insertBefore(mt,q),this.parts.push({type:"node",index:++b})}ct[dt]===""?(at.insertBefore(Mt(),q),n.push(q)):q.data=ct[dt],E+=dt}}else if(q.nodeType===8)if(q.data===xt){let lt=q.parentNode;(q.previousSibling===null||b===c)&&(b++,lt.insertBefore(Mt(),q)),c=b,this.parts.push({type:"node",index:b}),q.nextSibling===null?q.data="":(n.push(q),b--),E++}else{let lt=-1;for(;(lt=q.data.indexOf(xt,lt+1))!==-1;)this.parts.push({type:"node",index:-1}),E++}}for(let q of n)q.parentNode.removeChild(q)}},zn=(_,t)=>{let e=_.length-t.length;return e>=0&&_.slice(e)===t},Me=_=>_.index!==-1,Mt=()=>document.createComment(""),He=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var yn=133;function bn(_,t){let{element:{content:e},parts:n}=_,i=document.createTreeWalker(e,yn,null,!1),a=Re(n),c=n[a],b=-1,E=0,B=[],tt=null;for(;i.nextNode();){b++;let q=i.currentNode;for(q.previousSibling===tt&&(tt=null),t.has(q)&&(B.push(q),tt===null&&(tt=q)),tt!==null&&E++;c!==void 0&&c.index===b;)c.index=tt!==null?-1:c.index-E,a=Re(n,a),c=n[a]}B.forEach(q=>q.parentNode.removeChild(q))}var bi=_=>{let t=_.nodeType===11?0:1,e=document.createTreeWalker(_,yn,null,!1);for(;e.nextNode();)t++;return t},Re=(_,t=-1)=>{for(let e=t+1;e<_.length;e++){let n=_[e];if(Me(n))return e}return-1};function jn(_,t,e=null){let{element:{content:n},parts:i}=_;if(e==null){n.appendChild(t);return}let a=document.createTreeWalker(n,yn,null,!1),c=Re(i),b=0,E=-1;for(;a.nextNode();)for(E++,a.currentNode===e&&(b=bi(t),e.parentNode.insertBefore(t,e));c!==-1&&i[c].index===E;){if(b>0){for(;c!==-1;)i[c].index+=b,c=Re(i,c);return}c=Re(i,c)}}var vi=new WeakMap;var oe=_=>typeof _=="function"&&vi.has(_);var gt={},We={};var Xt=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=gn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),a=0,c=0,b,E=i.nextNode();for(;a<n.length;){if(b=n[a],!Me(b)){this.__parts.push(void 0),a++;continue}for(;c<b.index;)c++,E.nodeName==="TEMPLATE"&&(e.push(E),i.currentNode=E.content),(E=i.nextNode())===null&&(i.currentNode=e.pop(),E=i.nextNode());if(b.type==="node"){let B=this.processor.handleTextExpression(this.options);B.insertAfterNode(E.previousSibling),this.__parts.push(B)}else this.__parts.push(...this.processor.handleAttributeExpressions(E,b.name,b.strings,this.options));a++}return gn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var qn=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:_=>_}),wi=` ${xt} `,zt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let a=this.strings[i],c=a.lastIndexOf("<!--");n=(c>-1||n)&&a.indexOf("-->",c+1)===-1;let b=He.exec(a);b===null?e+=a+(n?wi:mn):e+=a.substr(0,b.index)+b[1]+b[2]+be+b[3]+xt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return qn!==void 0&&(e=qn.createHTML(e)),t.innerHTML=e,t}};var Xe=_=>_===null||!(typeof _=="object"||typeof _=="function"),Ke=_=>Array.isArray(_)||!!(_&&_[Symbol.iterator]),ve=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new $e(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let a=n[0].value;if(typeof a=="symbol")return String(a);if(typeof a=="string"||!Ke(a))return a}let i="";for(let a=0;a<e;a++){i+=t[a];let c=n[a];if(c!==void 0){let b=c.value;if(Xe(b)||!Ke(b))i+=typeof b=="string"?b:String(b);else for(let E of b)i+=typeof E=="string"?E:String(E)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},$e=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==gt&&(!Xe(t)||t!==this.value)&&(this.value=t,oe(t)||(this.committer.dirty=!0))}commit(){for(;oe(this.value);){let t=this.value;this.value=gt,t(this)}this.value!==gt&&this.committer.commit()}},ae=class _{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Mt()),this.endNode=t.appendChild(Mt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Mt()),t.__insert(this.endNode=Mt())}insertAfterPart(t){t.__insert(this.startNode=Mt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;oe(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}let t=this.__pendingValue;t!==gt&&(Xe(t)?t!==this.value&&this.__commitText(t):t instanceof zt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Ke(t)?this.__commitIterable(t):t===We?(this.value=We,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Xt&&this.value.template===e)this.value.update(t.values);else{let n=new Xt(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let a of t)i=e[n],i===void 0&&(i=new _(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(a),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){se(this.startNode.parentNode,t.nextSibling,this.endNode)}},Ne=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;oe(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}if(this.__pendingValue===gt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=gt}},Oe=class extends ve{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Ye(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Ye=class extends $e{},Gn=!1;(()=>{try{let _={get capture(){return Gn=!0,!1}};window.addEventListener("test",_,_),window.removeEventListener("test",_,_)}catch{}})();var Le=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;oe(this.__pendingValue);){let a=this.__pendingValue;this.__pendingValue=gt,a(this)}if(this.__pendingValue===gt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Si(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=gt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Si=_=>_&&(Gn?{capture:_.capture,passive:_.passive,once:_.once}:_.capture);function vn(_){let t=le.get(_.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},le.set(_.type,t));let e=t.stringsArray.get(_.strings);if(e!==void 0)return e;let n=_.strings.join(xt);return e=t.keyString.get(n),e===void 0&&(e=new re(_,_.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(_.strings,e),e}var le=new Map;var Qt=new WeakMap,xn=(_,t,e)=>{let n=Qt.get(t);n===void 0&&(se(t,t.firstChild),Qt.set(t,n=new ae(Object.assign({templateFactory:vn},e))),n.appendInto(t)),n.setValue(_),n.commit()};var Qe=class{handleAttributeExpressions(t,e,n,i){let a=e[0];return a==="."?new Oe(t,e.slice(1),n).parts:a==="@"?[new Le(t,e.slice(1),i.eventContext)]:a==="?"?[new Ne(t,e.slice(1),n)]:new ve(t,e,n).parts}handleTextExpression(t){return new ae(t)}},wn=new Qe;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(_,...t)=>new zt(_,t,"html",wn);var Hn=(_,t)=>`${_}--${t}`,Je=!0;typeof window.ShadyCSS>"u"?Je=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Je=!1);var Ei=_=>t=>{let e=Hn(t.type,_),n=le.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},le.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let a=t.strings.join(xt);if(i=n.keyString.get(a),i===void 0){let c=t.getTemplateElement();Je&&window.ShadyCSS.prepareTemplateDom(c,_),i=new re(t,c),n.keyString.set(a,i)}return n.stringsArray.set(t.strings,i),i},Pi=["html","svg"],Ti=_=>{Pi.forEach(t=>{let e=le.get(Hn(t,_));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,a=new Set;Array.from(i.querySelectorAll("style")).forEach(c=>{a.add(c)}),bn(n,a)})})},Wn=new Set,Ai=(_,t,e)=>{Wn.add(_);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:a}=i;if(a===0){window.ShadyCSS.prepareTemplateStyles(n,_);return}let c=document.createElement("style");for(let B=0;B<a;B++){let tt=i[B];tt.parentNode.removeChild(tt),c.textContent+=tt.textContent}Ti(_);let b=n.content;e?jn(e,c,b.firstChild):b.insertBefore(c,b.firstChild),window.ShadyCSS.prepareTemplateStyles(n,_);let E=b.querySelector("style");if(window.ShadyCSS.nativeShadow&&E!==null)t.insertBefore(E.cloneNode(!0),t.firstChild);else if(e){b.insertBefore(c,b.firstChild);let B=new Set;B.add(c),bn(e,B)}},Kn=(_,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=Qt.has(t),a=Je&&t.nodeType===11&&!!t.host,c=a&&!Wn.has(n),b=c?document.createDocumentFragment():t;if(xn(_,b,Object.assign({templateFactory:Ei(n)},e)),c){let E=Qt.get(b);Qt.delete(b);let B=E.value instanceof Xt?E.value.template:void 0;Ai(n,b,B),se(t,t.firstChild),t.appendChild(b),Qt.set(t,E)}!i&&a&&window.ShadyCSS.styleElement(t.host)};var Yn;window.JSCompiler_renameProperty=(_,t)=>_;var An={toAttribute(_,t){switch(t){case Boolean:return _?"":null;case Object:case Array:return _==null?_:JSON.stringify(_)}return _},fromAttribute(_,t){switch(t){case Boolean:return _!==null;case Number:return _===null?null:Number(_);case Object:case Array:return JSON.parse(_)}return _}},Xn=(_,t)=>t!==_&&(t===t||_===_),Sn={attribute:!0,type:String,converter:An,reflect:!1,hasChanged:Xn},kn=1,En=4,Pn=8,Tn=16,Cn="finalized",xe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Sn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let a=this[t];this[e]=i,this.requestUpdateInternal(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Sn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(Cn)||t.finalize(),this[Cn]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Xn){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||An,a=typeof i=="function"?i:i.fromAttribute;return a?a(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||An.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Sn){let i=this.constructor,a=i._attributeNameForProperty(t,n);if(a!==void 0){let c=i._propertyValueToAttribute(e,n);if(c===void 0)return;this._updateState=this._updateState|Pn,c==null?this.removeAttribute(a):this.setAttribute(a,c),this._updateState=this._updateState&~Pn}}_attributeToProperty(t,e){if(this._updateState&Pn)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let a=n.getPropertyOptions(i);this._updateState=this._updateState|Tn,this[i]=n._propertyValueFromAttribute(e,a),this._updateState=this._updateState&~Tn}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let a=this.constructor;n=n||a.getPropertyOptions(t),a._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&Tn)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|En;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&En}get hasUpdated(){return this._updateState&kn}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&kn||(this._updateState=this._updateState|kn,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~En}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Yn=Cn;xe[Yn]=!0;var Qn=Element.prototype,As=Qn.msMatchesSelector||Qn.webkitMatchesSelector;var Ze=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,In=Symbol(),Ue=class{constructor(t,e){if(e!==In)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Ze?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Jn=_=>new Ue(String(_),In),Ci=_=>{if(_ instanceof Ue)return _.cssText;if(typeof _=="number")return _;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${_}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Zn=(_,...t)=>{let e=t.reduce((n,i,a)=>n+Ci(i)+_[a+1],_[0]);return new Ue(e,In)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var ti={},ce=class extends xe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(a,c)=>a.reduceRight((b,E)=>Array.isArray(E)?e(E,b):(b.add(E),b),c),n=e(t,new Set),i=[];n.forEach(a=>i.unshift(a)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Ze){let n=Array.prototype.slice.call(e.cssRules).reduce((i,a)=>i+a.cssText,"");return Jn(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Ze?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==ti&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return ti}};ce.finalized=!0;ce.render=Kn;ce.shadowRootOptions={mode:"open"};var D=(()=>{function qt(l,g){let f=[],r=0;for(;r<l.length;){if(!l[r]){r++;continue}let h=r,m=r+1;for(;m<l.length&&m-h<=g+1;)l[m]&&(h=m),m++;f.push([r,h]),r=h+1}return f}function on(l,g,f){let r=0;for(let x of l)x&&r++;if(!(f>0)||r*2<l.length)return null;let h=qt(l,3).filter(x=>(x[1]-x[0]+1)*f>=60),m=[];for(let x=0;x+1<h.length;x++){let P=h[x],I=h[x+1],C=g+(P[1]+1)*f,T=g+I[0]*f,R=0;for(let V=P[1]+1;V<I[0];V++)l[V]&&R++;T-C>=150&&T-C<=800&&R*2<I[0]-P[1]-1&&m.push([C,T])}return m}function Gt(l,g,f){let r=new Array(l.length).fill(!1);for(let h=0;h<l.length;h++){if(!f[h])continue;let m=[];for(let x=Math.max(0,h-2);x<=Math.min(l.length-1,h+2);x++)f[x]&&m.push(l[x]);m.sort((x,P)=>x-P),r[h]=m[m.length>>1]<.5*g}return r}function de(l){let g=new Array(l.length).fill(!1);for(let f of qt(l,0))if(f[1]-f[0]+1>=5)for(let r=f[0];r<=f[1];r++)g[r]=!0;return g}function we(l,g,f,r,h){let m=de(l),x=(R,V)=>{if(R<0||V>m.length)return!1;let Y=0;for(let Ft=R;Ft<V;Ft++)m[Ft]||Y++;return Y>=8},P=R=>{let V=(R[1]+1-R[0])*g;return x(R[0]-15,R[0])&&x(R[1]+1,R[1]+1+15)&&V>=150&&V<=1200},I=qt(m,7);if(!f||!r)return I.filter(P);let C=h?I.filter(R=>R[1]-R[0]+1>=10):I,T=[];for(let R of an(C,f,r,g)){let V=C.filter(Y=>Y[0]>=R[0]&&Y[1]<=R[1]);if(P(R)&&(!h||V.length===1||V.some(P)))T.push(R);else for(let Y of V)P(Y)&&T.push([Y[0],Y[1]])}return T}function an(l,g,f,r){let h=[];for(let m of l){let x=h[h.length-1];x&&(m[1]+1-x[0])*r<=1200&&ln(x[1]+1,m[0],g,f)?x[1]=m[1]:h.push([m[0],m[1]])}return h}function ln(l,g,f,r){let h=0;for(let m=l;m<g;m++)(f[m]||r[m])&&h++;return g-l<=29&&h>=g-l-7&&De(f,l,g)<=10&&De(r,l,g)<=12}function De(l,g,f){let r=0,h=0;for(let m=g;m<f;m++)r=l[m]?r+1:0,h=Math.max(h,r);return h}function Fe(l,g,f,r){let h=l,m=r?l.map((T,R)=>!T&&r[R]):null,x=r?l.map((T,R)=>T&&!r[R]):null,P=we(h,f,x,m,!0);if(r){h=new Array(l.length).fill(!1);let T=new Array(l.length).fill(!1);for(let R of P)for(let V=R[0];V<=R[1];V++)h[V]=l[V]&&r[V],T[V]=l[V]&&!r[V];P=we(h,f,T,m)}let I=de(h),C=r?dn(l,r,P,g,f):[];return P.map(T=>{let R=qt(I.slice(T[0],T[1]+1),0),V=Se(r?ke(R,T[0],l,r):R);return[g+(T[0]+V[0])*f,g+(T[0]+V[1]+1)*f]}).concat(C)}function Se(l){let g=0,f=l.length-1;for(;f>g&&l[f][1]-l[f][0]+1<10;)f--;for(;g<f&&l[g][1]-l[g][0]+1<10;)g++;return[l[g][0],l[f][1]]}function ke(l,g,f,r){let h=[];for(let m of l){let x=h[h.length-1];x&&!cn(g+x[1]+1,g+m[0],f,r)?x[1]=m[1]:h.push([m[0],m[1]])}return h}function cn(l,g,f,r){let h=0;for(let m=l;m<g;m++)if(!f[m]&&!r[m]||(h=r[m]?0:h+1,h>=5))return!0;return!1}function dn(l,g,f,r,h){let m=de(l),x=(I,C)=>{if(I<0||C>m.length)return!1;let T=0;for(let R=I;R<C;R++)m[R]||T++;return T>=12},P=[];for(let I of we(g,h)){if(f.some(Y=>Y[0]<=I[1]&&I[0]<=Y[1]))continue;let C=0;for(let Y=I[0];Y<=I[1];Y++)l[Y]&&C++;if(C<.5*(I[1]-I[0]+1))continue;let T=-1,R=-1;for(let Y=I[0];Y<=I[1];Y++)m[Y]&&(T<0&&(T=Y),R=Y+1);if(T<0||(R-T)*h<150||!x(T-15,T)||!x(R,R+15))continue;let V=Se(ke(qt(m.slice(I[0],I[1]+1),0),I[0],l,g));P.push([r+(I[0]+V[0])*h,r+(I[0]+V[1]+1)*h])}return P}function hn(l,g){if(l===null)return g||[];if(g===null)return l;let f=[];for(let r of l)for(let h of g){let m=Math.max(r[0],h[0]),x=Math.min(r[1],h[1]);x-m<60||f.push([Math.abs(r[0]-h[0])<=90?h[0]:m,Math.abs(r[1]-h[1])<=90?h[1]:x])}return f}function Ee(l,g,f){let r=Math.floor(g*.22),h=Math.floor(f*.22),m=r-1,x=h-1,P=m*x,I=[[0,0],[g-r,0],[0,f-h],[g-r,f-h]],C=I.map(()=>new Uint8Array(P>0?l*P:0)),T=new Array(l).fill(!1),R=-1;function V($,O){if(!(P<=0||$<0||$>=l||O.length<g*f)){for(let j=0;j<I.length;j++){let Z=I[j][0],J=I[j][1],st=C[j],nt=$*P;for(let et=0;et<x;et++){let it=(J+et)*g+Z;for(let It=0;It<m;It++){let Yt=O[it];st[nt++]=Math.min(255,Math.abs(O[it+1]-Yt)+Math.abs(O[it+g]-Yt)),it++}}}T[$]=!0}}function Y($,O,j){let Z=C[$],J=new Uint8Array(P);for(let it=0;it<P;it++){j.fill(0);for(let Ge of O)j[Z[Ge*P+it]]++;let It=0,Yt=0;for(;It+j[Yt]<=O.length>>1;)It+=j[Yt++];J[it]=Yt}let st=Math.max(1,Array.from(J).sort((it,It)=>it-It)[Math.floor(P*.92)]),nt=[],et=0;for(let it=0;it<P;it++)J[it]>=st&&(nt.push(it),et+=J[it]);return nt.length===0?null:{corner:$,median:J,mask:nt,strength:et/nt.length,whole:et}}function Ft($,O,j,Z){let J=null;for(let st=$;st<O;st++){let nt=Y(st,j,Z);nt!==null&&(J===null||nt.strength>J.strength)&&(J=nt)}return J}function qe($,O){let j=C[$.corner],Z=new Float64Array(l),J=[];for(let st of O){let nt=st*P,et=0;for(let it of $.mask)et+=Math.min(j[nt+it],$.median[it]);Z[st]=et/$.whole,J.push(Z[st])}return J.sort((st,nt)=>st-nt),$.score=Z,$.usual=J[J.length>>1],$}function ge(){let $=[];for(let et=0;et<l;et++)T[et]&&$.push(et);if(P<=0||$.length<30)return null;let O=new Int32Array(256),j=et=>et!==null&&et.strength>=25?et:null,Z=et=>et!==null&&et.strength>=30?et:null,J=Ft(2,C.length,$,O),st=R<0?j(Ft(0,2,$,O)):R<2?Y(R,$,O):null,nt=st!==null?st:R<0?j(J):Y(R,$,O);return nt===null?null:(R=nt.corner,qe(nt,$),nt.lower=st!==null&&Z(J)!==null?qe(J,$):null,nt)}function Bt($){let O=I[$.corner][0],j=I[$.corner][1];return{width:g,points:$.mask.map(Z=>(j+Math.floor(Z/m))*g+O+Z%m),pattern:$.mask.map(Z=>$.median[Z]),whole:$.whole,usual:$.usual,strength:$.strength,lower:$.lower?Bt($.lower):null,channel:$.corner<2}}function me(){let $=ge();return $===null?null:Bt($)}function ye(){let $=ge();return $===null?null:Gt($.score,$.usual,T)}function Ce(){let $=ge();if($===null)return null;let O=Gt($.score,$.usual,T),j=$.lower;return{strong:$.corner<2&&$.strength>=ot,each:T.map((Z,J)=>Z?[$.score[J]/$.usual,j?j.score[J]/j.usual:null,O[J]]:null)}}return{add:V,logo:me,gone:ye,pictures:Ce,breaks:($,O)=>{let j=ge();if(j===null)return null;let Z=j.lower?Gt(j.lower.score,j.lower.usual,T):null;return Fe(Gt(j.score,j.usual,T),$,O,Z)}}}function ut(l){return l.lower?Object.assign({},l,{lower:null}):l}function St(l,g,f){let r=0;for(let h of g)W(l,h)>=.5*l.usual&&r++;return r>=f*g.length}function W(l,g){let f=0;for(let r=0;r<l.points.length;r++){let h=l.points[r],m=g[h];f+=Math.min(Math.abs(g[h+1]-m)+Math.abs(g[h+l.width]-m),l.pattern[r])}return f/l.whole}function Jt(l){let g=String(l).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let f of g){let r;try{r=atob(f)}catch{continue}if(r.length<20||r.charCodeAt(0)!==252)continue;let h=m=>{if(m<0||m>=r.length)throw new RangeError("short");return r.charCodeAt(m)};try{if(h(13)===5&&!(h(18)&128))return(h(19)&128)!==0;for(let m=16;m+4<=r.length;m++){if(r.substr(m,4)!=="CUEI"||h(m-2)!==2)continue;let x=m+8;if(h(x)&128)continue;x++;let P=h(x);x++,P&128||(x+=1+6*h(x)),P&64&&(x+=5),x+=2+h(x+1);let I=h(x);if([34,48,50,52,54].indexOf(I)>=0)return!0;if([35,49,51,53,55].indexOf(I)>=0)return!1}}catch{return null}return null}return null}function Zt(l){let g=[];if(l.some(f=>f.signalled))for(let f of l)for(let r of f.marks){if(!r.opens)continue;let h=null;if(r.duration!==null)h=r.at+r.duration;else{let m=f.marks.filter(x=>x.at>r.at).map(x=>x.at);h=m.length>0?Math.min.apply(null,m):f.end}h!==null&&h>r.at&&g.push([r.at,h])}else{let f=r=>r.end-r.start;for(let r=1;r+1<l.length;r++){let h=l[r-1],m=l[r],x=l[r+1];if(h.end===null||m.end===null||x.end===null)continue;f(m)<10&&f(h)>=60&&f(h)<=420&&f(x)>=60&&f(x)<=420&&g.push([h.start,x.end])}if(g.length>0)for(let r=1;r+1<l.length;r++){let h=l[r-1],m=l[r],x=l[r+1];if(h.end===null||m.end===null)continue;f(m)>=60&&f(m)<=420&&f(h)>420&&(x.end===null||f(x)>420)&&g.push([m.start,m.end])}}return kt(g,10)}function kt(l,g){let f=[];for(let r of l.slice().sort((h,m)=>h[0]-m[0])){let h=f[f.length-1];h&&r[0]-h[1]<=g?h[1]=Math.max(h[1],r[1]):f.push([r[0],r[1]])}return f}let ft={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},te=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},ft),Et=10,bt=20,Vt=.2,Be=6,he=90,ze=60,Pt=100,Ht=3,Pe=.25,ee=.7,Tt=5,ot=40,ue=2,pe=24,ne=2,Te=32,Ae=65536,_t=1e4;function At(l,g){return String.fromCharCode(l[g+4],l[g+5],l[g+6],l[g+7])}function vt(l){let g=new DataView(l.buffer,l.byteOffset,l.byteLength),f=0;for(;l.length-f>=8;){let r=g.getUint32(f);if(r<8||f+r>Ae)return null;if(At(l,f)==="moof")return f+r;f+=r}return null}function Wt(l,g,f,r){let h=[],m=f;for(;r-m>=8;){let x=g.getUint32(m);if(x<8||x>r-m)break;h.push({type:At(l,m),from:m+8,to:m+x}),m+=x}return h}function je(l){let g=vt(l);if(g===null||g>l.length)return null;let f=new DataView(l.buffer,l.byteOffset,l.byteLength),r=Wt(l,f,0,g).pop();if(!r||r.type!=="moof")return null;let h=Wt(l,f,r.from,r.to).filter(P=>P.type==="traf")[0];if(!h)return null;let m=[],x=-1;for(let P of Wt(l,f,h.from,h.to)){if(P.type!=="tfhd"&&P.type!=="trun")continue;let I=P.from;if(P.to-I<8)return null;let C=f.getUint32(I)&16777215;if(P.type==="tfhd"){let T=I+8;if(C&1&&(T+=8),C&2&&(T+=4),C&8&&(T+=4),C&16){if(T+4>P.to)return null;x=f.getUint32(T)}}else{let T=f.getUint32(I+4),R=((C&256?1:0)+(C&512?1:0)+(C&1024?1:0)+(C&2048?1:0))*4,V=I+8+(C&1?4:0)+(C&4?4:0);if(T>_t||V+T*R>P.to||!(C&512)&&x<0)return null;for(let Y=0;Y<T;Y++)m.push(C&512?f.getUint32(V+(C&256?4:0)):x),V+=R}}return m}function Ct(l,g,f,r){let h=[],m=0,x=0;for(let P=0;P<l.length;P++){let I=l[P];if(I>=0&&I<r.tiny){m++,x+=I;continue}m>=Et&&m<=bt&&x<=r.mean*m&&I>r.key&&h.push(g+P*f),m=0,x=0}return h}function fe(l){let g=[];for(let r of l.slice().sort((h,m)=>h-m)){let h=g[g.length-1];h&&r-h[h.length-1]<=Vt||(h&&r-h[h.length-1]<=ze?h.push(r):g.push([r]))}let f=[];for(let r=0;r<g.length;r++){let h=g[r],m=g[r+1],x=f[f.length-1];x&&!(x.length>=Ht&&h[0]-x[x.length-1]<=Pt)&&(x=null),x&&h.length>=Ht?x.push(...h):x&&m&&m.length>=Ht&&m[0]-h[h.length-1]<=Pt?(x.push(...h,...m),r++):f.push(h)}return f.filter(r=>r.length>=Be&&r[r.length-1]-r[0]>=he).map(r=>Object.assign([r[1],r[r.length-2]],{first:r[0]}))}function Nt(l,g){let f=g.filter(r=>r[0]<l[1]&&r[1]>l[1])[0];return f?[l[0],f[1]]:l}function Ot(l,g){let f=g.filter(r=>r.first!==void 0&&r[0]<l[1]&&r[1]>l[0]).map(r=>r.first);return f.length>0?Math.max(l[0],Math.min.apply(null,f)):l[0]}function Lt(l,g){return g.filter(f=>f[0]<l[1]&&f[1]>l[1]).reduce((f,r)=>Math.max(f,r[1]),l[1])}function Ut(l,g,f){let r=f>0?g:g-Tt+1;if(r<0||r+Tt>l.length)return null;let h=l.slice(r,r+Tt);if(h.some(x=>x[1]===null))return null;let m=x=>x[2]===null?x[1]:(x[1]+x[2])/2;return m(l[g])>=.5&&h.map(m).sort((x,P)=>x-P)[Tt>>1]>=ee}function _e(l,g){let f=g.filter(C=>C[1]!==null&&C[0]>=l[0]&&C[0]<=l[1]),r=f.filter(C=>C[3]).map(C=>C[0]-l[0]).concat([1/0])[0],h=null;for(let C=g.findIndex(T=>T[0]>=l[0])-1;C>=0;C--){let T=Ut(g,C,-1);if(T===null)break;if(T){h=g[C+1][0];break}}let m=null,x=g.findIndex(C=>C[0]>l[0]),P=g.findIndex(C=>C[0]>l[1]),I=P>0?Ut(g,P,1):null;for(;I===!1;)I=Ut(g,++P,1);if(I){let C=T=>T[2]===null?T[1]:Math.max(T[1],T[2]);for(;;){if(P-1>x&&g[P-1][1]!==null&&C(g[P-1])>=.5){P--;continue}let T=0;for(let R=2;R<=ne+1&&T===0;R++)P-R>x&&g[P-1][0]<=l[1]&&g.slice(P-R,P).every(V=>V[1]!==null)&&C(g[P-R])>=.5&&(T=R);if(T===0)break;P-=T}g[P-1][1]!==null&&(m=g[P-1][0])}return{from:h,to:m,gone:f.filter(C=>C[3]).length/Math.max(1,f.length),seen:f.length,away:r}}function wt(l,g,f){let r=null,h=0;for(let m of l)m[0]<g||m[0]>f||(m[1]!==null&&!m[3]?(r===null&&(r=m[0]),h=Math.max(h,m[0]-r)):r=null);return h}function Dt(l,g,f,r,h,m){let x=[];for(let P of l){let I=m&&f!==null?_e(P,f):null,C=I===null?null:h&&I.from!==null?I.from:P[0],T=I===null||I.to===null?null:I.to-(h?0:ue*r);I!==null&&I.seen>0&&I.gone>=Pe&&I.away<=pe&&T!==null&&T>C&&wt(f,C,T)<=Te?x.push(Object.assign([P[0],P[1]],{first:P.first,from:C,to:T})):g.some(R=>R[0]<=P[0]&&P[1]<=R[1])&&x.push(P)}return x}function Kt(l,g){let f=[],r=[];for(let h of l.concat([[1/0,null,null,!1]])){if(h[1]!==null&&h[3]){r.push(h[0]);continue}r.length>=g&&f.push([r[0],r[r.length-1]]),r=[]}return f}return{runs:qt,captionBreaks:on,gone:Gt,solid:de,logoBreaks:Fe,combine:hn,track:Ee,score:W,alone:ut,seenIn:St,opens:Jt,markedBreaks:Zt,merge:kt,moofEnd:vt,frameSizes:je,separatorEnds:Ct,separatedBreaks:fe,reachSeparated:Nt,offeredFrom:Ot,askedEnd:Lt,placed:_e,recordingSeparated:Dt,away:Kt,BLACKS:ft,PLAYED:te,SEP_WIDE_GAP_S:Pt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function ei(_){let mt=D.LOGO_MAX_S+160,yt=mt+120,ht=3,en=4096,Rt=Math.min.apply(null,Object.keys(D.BLACKS).map(Number)),nn=6,sn=2,$t=480,Rn=20,rn=8,qt=20,on=64,Gt=5,de=1,we=8,an=60,ln=4,De=3e4,Fe=4e3,Se=150,ke=1e4,cn=5*60*1e3,dn=10,hn=2,Ee=2e4,ut=240,St=135,W=0,Jt=null,Zt=!1,kt=null,ft=null,te=[],Et=[],bt="none",Vt=null,Be=null,he=!1,ze=0,Pt=new Map,Ht=[],Pe=0,ee="none",Tt=[],ot=null,ue="none",pe=-1/0,ne=0,Te=new Map,Ae=null,_t=new Map,At=new Map,vt=new Map,Wt=0,je=0,Ct=null,fe=!1,Nt=null,Ot=!1,Lt="none",Ut=[],_e=0,wt=new Map,Dt=new Map,Kt=[],l=0,g="",f=!1,r=[],h=[],m=-1/0,x=[],P=0,I=new Map,C=[],T=null,R=0,V=[],Y=0;function Ft(s){let o=String(s).indexOf("?");return o<0?String(s):String(s).slice(0,o)}function qe(s,o){try{let u=s&&s.contentId,d=!!_.isLive(),p=u?Ft(u):null;kt=u||null;let y=o&&o.live_thumbnails_url;ft=d&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null,Ot=d&&!!(o&&o.separated_breaks===!0);let w=!d&&!!(o&&o.recording)&&p!==null;if(Be=w?ge(o.sheets):null,he=w&&o.placed_breaks===!0,p!==null&&p===Jt&&d===Zt){w&&/^error/.test(bt)&&(Vt={url:kt,name:Jt,mine:W});return}W++,Jt=p,Zt=d,Ct=null,fe=_.show(!1),te=[],Et=[],bt=w?"waiting":"none",Ht=[],Pe=0,ee="none",Tt=[],ot=null,ue="none",pe=-1/0,ne=0,Ae=null,_t=new Map,At=new Map,vt=new Map,Lt=Ot?"waiting":"none",Ut=[],_e=0,wt=new Map,Dt=new Map,Kt=[],l=0,g="",f=!1,r=[],h=[],m=-1/0,x=[],P=0,I=new Map,C=[],T=null,R=0,V=[],Y=0,Vt=w?{url:kt,name:Jt,mine:W}:null,ze=0}catch{bt="error"}}function ge(s){if(!s||typeof s!="object")return null;let{interval:o,first:u,last:d,across:p,urls:y}=s,w=v=>Number.isInteger(v)&&v>=0;return!(typeof o=="number"&&o>0&&o<=600)||!w(u)||!w(d)||u>d||!Number.isInteger(p)||p<1||p>100||!Array.isArray(y)||y.length===0||y.length>Se||!y.every(v=>typeof v=="string"&&v.indexOf("https://")===0)?null:{interval:o,first:u,last:d,across:p,urls:y.slice()}}function Bt(s,o,u){let d=new Array(s.length),p=0,y=async()=>{for(;p<s.length;){let v=p++;d[v]=await u(s[v],v)}},w=[];for(let v=0;v<Math.min(o,s.length);v++)w.push(y());return Promise.all(w).then(()=>d)}async function me(s){let o=new AbortController,u=setTimeout(()=>o.abort(),Ee);try{let d=await fetch(s,{credentials:"omit",signal:o.signal});if(!d.ok)throw new Error("http "+d.status);return await d.text()}finally{clearTimeout(u)}}function ye(s,o,u){return new Promise(d=>{let p=new Image,y=setTimeout(()=>{p.onload=null,p.onerror=null,d(null)},Ee);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(y);try{Nt===null&&(Nt=document.createElement("canvas")),(Nt.width!==o||Nt.height!==u)&&(Nt.width=o,Nt.height=u);let w=Nt.getContext("2d",{willReadFrequently:!0});w.drawImage(p,0,0,o,u),d(w.getImageData(0,0,o,u).data)}catch{d(null)}},p.onerror=()=>{clearTimeout(y),d(null)},p.src=s})}function Ce(s,o,u){let d=new Uint8Array(ut*St),p=0;for(let y=0;y<St;y++){let w=(y*o+u)*4;for(let v=0;v<ut;v++)d[p++]=s[w]*77+s[w+1]*150+s[w+2]*29>>8,w+=4}return d}function $(s){let o=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(s||"");return o?Number(o[1]||0)*3600+Number(o[2]||0)*60+Number(o[3]||0):NaN}function O(s,o){let u=[];for(let d=s.firstElementChild;d;d=d.nextElementSibling)d.localName===o&&u.push(d);return u}function j(s,o){let u=O(s,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),o).href:o}function Z(s,o,u,d){let p=d||O(s,"Representation")[0];if(!p)return[];let y=O(s,"SegmentTemplate")[0]||O(p,"SegmentTemplate")[0],w=y&&y.getAttribute("media");if(!w)return[];let v=Number(y.getAttribute("timescale")||1),S=Number(y.getAttribute("presentationTimeOffset")||0),M=(L,N,U)=>L.replace(new RegExp("\\$"+N+"(?:%0(\\d+)d)?\\$","g"),(X,rt)=>rt?String(U).padStart(Number(rt),"0"):String(U)),A=(L,N)=>new URL(M(M(w.split("$RepresentationID$").join(p.getAttribute("id")),"Time",L),"Number",N),o).href,H=[],Q=O(y,"SegmentTimeline")[0];if(Q){let L=0,N=Number(y.getAttribute("startNumber")||1),U=O(Q,"S");for(let X=0;X<U.length;X++){let rt=U[X];rt.getAttribute("t")!==null&&(L=Number(rt.getAttribute("t")));let pt=Number(rt.getAttribute("d")),ie=Number(rt.getAttribute("r")||0);if(!(pt>0))return[];if(ie<0){let Ie=X+1<U.length?U[X+1].getAttribute("t"):null,yi=Ie!==null?Number(Ie):u*v+S;ie=Math.ceil((yi-L)/pt)-1}if(!(ie>=0))return[];for(let Ie=0;Ie<=ie;Ie++)if(H.push({time:(L-S)/v,duration:pt/v,url:A(L,N)}),L+=pt,N++,H.length>ke)return[]}return H}let F=Number(y.getAttribute("duration"))/v,z=Number(y.getAttribute("startNumber")||1);if(!(F>0))return[];let G=0;y.getAttribute("eptDelta")!==null?G=Number(y.getAttribute("eptDelta"))/v:G=(z-1)*F-S/v,G<0&&-G<F||(G=0);let K=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):z+Math.ceil((u-G)/F)-1;if(!(K>=z)||K-z+1>ke)return[];for(let L=z;L<=K;L++)H.push({time:(L-z)*F+G,duration:F,url:A("",L)});return H}function J(s){for(let o of O(s,"AdaptationSet")){if(o.getAttribute("contentType")!=="video"&&!/^video\//.test(o.getAttribute("mimeType")||""))continue;let u=O(o,"Representation")[0],d=O(o,"SegmentTemplate")[0]||u&&O(u,"SegmentTemplate")[0];if(!d)continue;let p=Number(d.getAttribute("presentationTimeOffset")||0)/Number(d.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function st(s,o){if(s.length===0)return null;let u=/<p\b[^>]*>([\s\S]*?)<\/p>/g,d=0,p=await Bt(s,4,async y=>{if(o!==W)return!0;try{let w=await me(y.url).catch(()=>me(y.url)),v;for(u.lastIndex=0;(v=u.exec(w))!==null;)if(v[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return d++,!0}});if(o!==W)throw new Error("superseded");if(d*20>p.length)throw new Error("captions unread");return D.captionBreaks(p,s[0].time,s[0].duration)}async function nt(s,o,u,d,p,y,w){if(s.length===0||s.length>Se||u!==1||!(o>0))return null;let v=o,S=s[0].duration/v,M=D.track(s.length*v,ut,St),A=async N=>(await Bt(N,1,async X=>{if(p!==W)return!1;let rt=await ye(s[X].url,o*ut,St);if(rt===null&&p===W&&(rt=await ye(s[X].url,o*ut,St)),rt===null)return!1;for(let pt=0;pt<v;pt++)y(X*v+pt)&&M.add(X*v+pt,Ce(rt,o*ut,pt*ut));return!0})).every(X=>X),H=s.map((N,U)=>U).filter(N=>Array.from({length:v},(U,X)=>N*v+X).some(y));if(!await A(w?H:H.filter(N=>N%2===0)))throw new Error("thumbnails unread");let Q=M.gone();if(Q===null)return null;let F=N=>{if(N<0||N>=s.length)return!1;for(let U=N*v;U<(N+1)*v;U++)if(Q[U])return!0;return!1};if(!w&&!await A(H.filter(N=>N%2===1&&(F(N-1)||F(N+1)))))throw new Error("thumbnails unread");let z=M.pictures();if(z===null)return null;let G=[];z.each.forEach((N,U)=>{let X=s[0].time+U*S;X>=0&&X<=d&&G.push(N===null?[X,null,null,!1]:[X,N[0],N[1],N[2]])});let K=Math.max(0,S-4);return{breaks:(M.breaks(s[0].time,S)||[]).map(N=>[N[0],N[1]-K]).filter(N=>N[1]>N[0]),pictures:G,step:S,strong:z.strong}}async function et(s,o,u){if(Pt.has(o)){let d=Pt.get(o);te=d.breaks,Et=d.blacks===null?[]:It(d),bt="known",d.blacks===null&&await it(d,u);return}bt="searching";try{let d=new DOMParser().parseFromString(await me(s),"application/xml").documentElement,p=d?O(d,"Period"):[],y=d?$(d.getAttribute("mediaPresentationDuration")):NaN;if(d&&(d.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!d||p.length!==1){u===W&&(bt="not a recording");return}let w=j(p[0],j(d,s)),v=null,S=null,M=!1;for(let z of O(p[0],"AdaptationSet")){let G=O(z,"Representation")[0],K=z.getAttribute("mimeType")||G&&G.getAttribute("mimeType")||"",L=z.getAttribute("contentType")||K.split("/")[0];if(L==="text"&&v===null)v=await st(Z(z,w,y),u);else if(L==="image"&&!M){M=!0;let N=O(z,"EssentialProperty").concat(G?O(G,"EssentialProperty"):[]).filter(X=>/thumbnail_tile$/.test(X.getAttribute("schemeIdUri")||""))[0],U=/^(\d+)x(\d+)$/.exec(N&&N.getAttribute("value")||"");U&&(S=await nt(Z(z,w,y),Number(U[1]),Number(U[2]),y,u,()=>!0,he))}if(u!==W)return}let A=M?null:Be;if(A!==null){let z=J(p[0]),G=A.urls.map((K,L)=>({time:L*A.across*A.interval-z,duration:A.across*A.interval,url:K}));if(S=await nt(G,A.across,1,y,u,K=>K>=A.first&&K<=A.last,!0),u!==W)return}let H=S===null?null:S.breaks,Q=D.combine(v,H).filter(z=>z[0]>0&&z[1]<y),F={breaks:Q,blacks:null,pictures:S&&S.pictures,step:S&&S.step,strong:!!S&&S.strong,period:p[0],base:w,total:y};if(Pt.set(o,F),Pt.size>20&&Pt.delete(Pt.keys().next().value),u!==W)return;te=Q,bt="found "+Q.length+" (captions "+(v===null?"none":v.length)+", logo "+(H===null?"none":H.length)+(A!==null?" from sheets":"")+")",await it(F,u)}catch(d){u===W&&(bt="error: "+String(d&&d.message).slice(0,40),setTimeout(()=>{u===W&&/^error/.test(bt)&&(Vt={url:s,name:o,mine:u})},cn*2**Math.min(ze++,12)))}}async function it(s,o){let u=s.breaks.concat(he&&s.pictures!==null?D.away(s.pictures,hn):[]);if(u.length===0){s.blacks=[];return}let d=await Yt(s.period,s.base,s.total,u,o);d!==null&&(s.blacks=d,o===W&&(Et=It(s),Lt+=", breaks "+Et.length+" (placed "+Et.filter(p=>p.to!==void 0).length+")"))}function It(s){return D.recordingSeparated(s.blacks,s.breaks,s.pictures,s.step,s.strong,he)}async function Yt(s,o,u,d,p){let y=[];pn(s).forEach((F,z)=>{for(let G of Z(F.set,j(F.rep,j(F.set,o)),u,F.rep))y.push({time:G.time,duration:G.duration,url:G.url,height:z})});let w=new Map,v=D.SEP_WIDE_GAP_S,S=d.map(F=>[Math.max(0,F[0]-v),Math.min(u,F[1]+v)]),M=()=>{let F=[];return w.forEach(z=>{typeof z!="string"&&F.push(...z)}),F};for(;;){let F=[];y.forEach((G,K)=>{!w.has(K)&&(!f||G.height===Rt)&&S.some(L=>G.time+G.duration>L[0]&&G.time<L[1])&&F.push(K)});for(let G=0;G<ht&&F.length>0;G++){let K=await Bt(F,f?sn:nn,N=>p===W?$n(y[N]):"stopped");if(p!==W)return null;let L=await Nn(F.map(N=>y[N]),K);if(p!==W)return null;if(L){f=!0,F=F.filter(N=>y[N].height===Rt),G=-1;continue}F.forEach((N,U)=>w.set(N,K[U])),F=F.filter((N,U)=>typeof K[U]=="string")}let z=Ge(S,M(),0,u);if(z.every((G,K)=>G[0]===S[K][0]&&G[1]===S[K][1]))break;S=z}let A=Array.from(w.entries()).filter(([F])=>!f||y[F].height===Rt);if(A.length===0)return null;let H=A.filter(([,F])=>typeof F=="string").length,Q=M();return Lt="segments "+A.length+(f?" whole "+Rt+"p":"")+", blacks "+Q.length+(H>0?", failed "+H:""),H*dn>A.length?null:D.separatedBreaks(Q)}function Ge(s,o,u,d){let p=D.SEP_WIDE_GAP_S,y=w=>o.some(v=>v>w-p&&v<w+p);return s.map(w=>[w[0]>u&&y(w[0])?Math.max(u,w[0]-p):w[0],w[1]<d&&y(w[1])?Math.min(d,w[1]+p):w[1]])}function si(s,o,u,d,p){let y=D.SEP_WIDE_GAP_S,w=s.slice();d?w.push([u-$t,u+y]):o===null&&!p&&w.push([u-$t,u+$t]);for(let S of o||[])w.some(M=>S>=M[0]&&S<=M[1])||w.push([S-y,S+y]);w.sort((S,M)=>S[0]-M[0]);let v=[];for(let S of w){let M=v[v.length-1];M&&S[0]<=M[1]?M[1]=Math.max(M[1],S[1]):v.push([S[0],S[1]])}return v.filter(S=>S[1]>=u-2*$t)}async function ri(s){try{let o=new DOMParser().parseFromString(await me(kt),"application/xml").documentElement;if(!o||s!==W)return;let u=Date.parse(o.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){ee="no start time";return}let d=O(o,"Period"),p=d.map(v=>$(v.getAttribute("start"))),y=null,w=d.map((v,S)=>{let M=isFinite(p[S])?u+p[S]:y!==null?y:u,A=$(v.getAttribute("duration")),H=isFinite(A)?M+A:S+1<p.length&&isFinite(p[S+1])?u+p[S+1]:null,Q=O(v,"EventStream").filter(z=>(z.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),F=[];for(let z of Q){let G=Number(z.getAttribute("timescale")||1),K=Number(z.getAttribute("presentationTimeOffset")||0);for(let L of O(z,"Event")){let N=D.opens(new XMLSerializer().serializeToString(L));if(N===null)continue;let U=Number(L.getAttribute("duration")||0)/G;F.push({at:M+(Number(L.getAttribute("presentationTime")||0)-K)/G,duration:U>0?U:null,opens:N})}}return y=H,{start:M,end:H,marks:F,signalled:Q.length>0}});Ht=D.markedBreaks(w),ee="periods "+d.length+", breaks "+Ht.length,Ot&&(Ut=oi(o,u),I=ai(o,u,Ut),_e=Date.now()/1e3,x=x.filter(v=>{let S=I.get(v.name);return S&&On(S,v.sizes),!S}))}catch(o){s===W&&(ee="error: "+String(o&&o.message).slice(0,40))}}function oi(s,o){let u=[],d=Date.now()/1e3,p=j(s,kt);for(let y of O(s,"Period")){let w=o+($(y.getAttribute("start"))||0);pn(y).forEach((v,S)=>{let M=O(v.set,"SegmentTemplate")[0]||O(v.rep,"SegmentTemplate")[0];if(!M||!O(M,"SegmentTimeline")[0])return;let A=j(v.rep,j(v.set,j(y,p)));for(let H of Z(v.set,A,d-w,v.rep)){let Q=w+H.time;u.push({time:Q,duration:H.duration,url:H.url,height:S,key:S+" "+Q})}})}return u}function ai(s,o,u){let d=new Map(u.map(w=>[un(w.url),w])),p=Date.now()/1e3,y=j(s,kt);for(let w of O(s,"Period")){let v=o+($(w.getAttribute("start"))||0),S=new Set(Array.from(pn(w).values()).map(M=>M.rep));for(let M of O(w,"AdaptationSet"))if(!(M.getAttribute("contentType")!=="video"&&!/^video\//.test(M.getAttribute("mimeType")||"")))for(let A of O(M,"Representation")){let H=Number(A.getAttribute("height")||M.getAttribute("height"));if(!D.PLAYED[H]||S.has(A))continue;let Q=O(M,"SegmentTemplate")[0]||O(A,"SegmentTemplate")[0];if(!Q||!O(Q,"SegmentTimeline")[0])continue;let F=j(A,j(M,j(w,y)));for(let z of Z(M,F,p-v,A))d.set(un(z.url),{time:v+z.time,duration:z.duration,height:H})}}return d}function un(s){let o=Ft(s);return o.slice(o.lastIndexOf("/")+1)}function pn(s){let o=new Map;for(let u of O(s,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let d of O(u,"Representation")){let p=Number(d.getAttribute("bandwidth")),y=Number(d.getAttribute("height")||u.getAttribute("height"));if(!(p>0)||!D.BLACKS[y])continue;let w=o.get(y);(!w||p<Number(w.rep.getAttribute("bandwidth")))&&o.set(y,{set:u,rep:d})}return o}async function Ve(s,o){let u=new AbortController,d=setTimeout(()=>u.abort(),Ee);try{let p={credentials:"omit",signal:u.signal};o!==null&&(p.headers={Range:"bytes=0-"+(o-1)});let y=await fetch(s,p);if(!y.ok)return"http "+y.status;let w=new Uint8Array(await y.arrayBuffer());return o!==null&&w.length>o?w.subarray(0,o):w}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(d)}}async function $n(s){let o=await Ve(s.url,f?null:en);if(typeof o=="string")return o;let u=D.moofEnd(o);if(u===null)return"no header";if(u>o.length&&(o=await Ve(s.url,u)),typeof o=="string")return o;let d=D.frameSizes(o);return d===null||d.length===0?"no frames":D.separatorEnds(d,s.time,s.duration/d.length,D.BLACKS[s.height])}async function Nn(s,o){if(f||s.length===0||!o.every(y=>y==="TypeError"))return!1;let u=s.filter(y=>y.height===Rt).pop(),d=u?await Ve(u.url,null):"none",p=typeof d=="string"?d:await Ve(u.url,en);return typeof d!="string"&&p==="TypeError"}function li(s){if(s===void 0)return!1;let o=s.times-ht;return o<0||o<ln&&Date.now()/1e3-s.at>=an*2**o}function ci(s,o){try{if(!Ot||!o)return;let u=D.frameSizes(o instanceof Uint8Array?o:new Uint8Array(o));if(u===null||u.length===0)return;let d=un(s),p=I.get(d);p?On(p,u):(x.push({name:d,sizes:u}),x.length>on&&x.shift())}catch{}}function On(s,o){for(let p of D.separatorEnds(o,s.time,s.duration/o.length,D.PLAYED[s.height]))r.push(p);let u=[];for(let p of h.concat([[s.time,s.time+s.duration]]).sort((y,w)=>y[0]-w[0])){let y=u[u.length-1];y&&p[0]<=y[1]+.1?y[1]=Math.max(y[1],p[1]):u.push([p[0],p[1]])}m=s.time,P++;let d=m-2*$t;r=r.filter(p=>p>=d),h=u.filter(p=>p[1]>=d).map(p=>[Math.max(p[0],d),p[1]])}async function di(s,o,u,d,p){let y=s-$t,v=Ut.reduce((L,N)=>Math.max(L,N.time+N.duration),-1/0)+(Date.now()/1e3-_e)-we,S=Math.min(o-de,v,s+$t),M=u,A=T===null||s<T-Gt||s>T+(M-R)+Gt,H=h.some(L=>L[0]<=s&&L[1]>=s+Rn),Q=d.some(L=>L[0]<=s-rn&&L[1]>=s-rn),F=A&&(T===null||!(H&&Q));T=s,R=M,F&&(Y=M),C=si(C,H?r:null,s,F,M-Y<qt);let z=()=>{let L=[];for(let N of wt.values())for(let U of N.ends)L.push(U);return L},G=new Set;for(;;){let L=Ut.filter(U=>(!f||U.height===Rt)&&U.time+U.duration>y&&U.time<S&&!G.has(U.key)&&C.some(X=>U.time+U.duration>X[0]&&U.time<X[1])&&(!wt.has(U.key)||li(Dt.get(U.key))));if(L.forEach(U=>G.add(U.key)),L.length>0){let U=await Bt(L,f?sn:nn,$n);if(p!==W)return;let X=await Nn(L,U);if(p!==W)return;if(X){f=!0,l+=L.length,g="TypeError",Lt="segments "+wt.size+", whole "+Rt+"p next, failed "+l+" ("+g+")";return}L.forEach((rt,pt)=>{let ie=typeof U[pt]=="string";ie?(Dt.set(rt.key,{times:(Dt.has(rt.key)?Dt.get(rt.key).times:0)+1,at:Date.now()/1e3}),l++,g=U[pt]):Dt.delete(rt.key),wt.set(rt.key,{time:rt.time,ends:ie?[]:U[pt]})})}let N=Ge(C,z(),y,S);if(N.every((U,X)=>U[0]===C[X][0]&&U[1]===C[X][1]))break;C=N}for(let L of Array.from(wt.keys()))wt.get(L).time>=s-2*$t||(wt.delete(L),Dt.delete(L));let K=z();Kt=D.separatedBreaks(K),Lt="segments "+wt.size+(f?" whole "+Rt+"p":"")+", blacks "+K.length+", breaks "+Kt.length+(l>0?", failed "+l+" ("+g+")":"")+(P>0?", played "+P:"")}async function fn(s,o,u){let d=[];for(let v=s;v<=o;v+=4)(!_t.has(v)||vt.has(v)&&vt.get(v)<ht)&&d.push(v);if(d.length===0)return;let p=ot,y=ft,w=await Bt(d,4,async v=>{if(u!==W)return null;let S=await ye(y+"/"+v,ut,St);if(S===null)return null;let M=Ce(S,ut,0);return[D.score(p,M),p.lower?D.score(p.lower,M):null]});u!==W||p!==ot||d.forEach((v,S)=>{w[S]===null?vt.set(v,(vt.get(v)||0)+1):vt.delete(v),_t.set(v,w[S]===null?p.usual:w[S][0]),p.lower&&At.set(v,w[S]===null?p.lower.usual:w[S][1])})}async function Ln(s,o){let u=ft;return(await Bt(s,4,async d=>{if(o!==W)return null;let p=await ye(u+"/"+d,ut,St);return p===null?null:Ce(p,ut,0)})).filter(d=>d!==null)}function Un(s){if(s.length===0)return null;let o=D.track(s.length,ut,St);return s.forEach((u,d)=>o.add(d,u)),o.logo()}async function hi(s,o,u){let d=[];for(let v=s-1200;v<=Math.min(o,s+1200);v+=28)d.push(v);let p=await Ln(d,u);if(u!==W)return;if(p.length===0){Dn(s);return}let y=Un(p);y!==null&&y.channel&&Te.set(ft,D.alone(y));let w=null;if(y===null){let v=Te.get(ft);if(v&&D.seenIn(v,p,.4))w=v;else if(Ae!==ft){let S=await ui(s,u);if(u!==W)return;S!==null&&(Te.set(ft,S),D.seenIn(S,p,.4)&&(w=S))}}pe=s,ot=w||y,_t=new Map,At=new Map,vt=new Map,ue=ot===null?"none in "+p.length+" pictures":"strength "+Math.round(ot.strength)+(ot.lower?", lower one "+Math.round(ot.lower.strength):"")+(w!==null?", kept":""),ot===null?Dn(s):ne=0}function Dn(s){pe=s-900+Math.min(900,120*2**ne),120*2**ne<900&&ne++}async function ui(s,o){let u=null;for(let d=0;d<3;d++){let p=s-1200-d*2*1200,y=[];for(let S=p-2*1200;S<p;S+=28)y.push(S);let w=await Ln(y,o);if(o!==W)return null;if(w.length===0){if(d===0)return null;break}let v=Un(w);if(v!==null&&v.channel){u=D.alone(v);break}}return Ae=ft,u}function Fn(s){let o=s;for(;_t.has(o-4);)o-=4;let u=[],d=[];for(let y=o;_t.has(y);y+=4)u.push(_t.get(y)),ot.lower&&d.push(At.has(y)?At.get(y):ot.lower.usual);let p=u.map(()=>!0);return{first:o,gone:D.gone(u,ot.usual,p),lowerGone:ot.lower?D.gone(d,ot.lower.usual,p):null}}async function pi(s,o,u){let d=Math.floor(s/4)*4,p=Math.floor((o-12)/4)*4;if(d>p)return;let y=Math.abs(d-pe),w=Tt.some(S=>S[0]<=d&&d<=S[1])&&y<=900+D.LOGO_MAX_S;if(y>900&&!w&&await hi(d,p,u),ot===null||u!==W)return;await fn(d-64,Math.min(p,d+88),u);for(let S=0;S<4;S++){if(u!==W||!_t.has(d))return;let M=Fn(d),A=M.gone.length,H=M.first+A*4,Q=D.runs(D.solid(M.gone),D.BRIDGE).concat(M.lowerGone?D.runs(D.solid(M.lowerGone),D.BRIDGE):[]),F=Q.some(K=>K[1]+D.AROUND>=A&&(A-K[0])*4<=mt),z=(d-M.first)/4,G=Q.some(K=>K[0]<D.AROUND&&K[1]>=z&&(K[1]+1)*4<=mt);if(F&&H<=p)await fn(H,Math.min(p,H+120),u);else if(G&&M.first>d-mt)await fn(M.first-120,M.first-4,u);else break}if(u!==W||ot===null||!_t.has(d))return;let v=Fn(d);Tt=D.logoBreaks(v.gone,v.first,4,v.lowerGone);for(let S of Array.from(_t.keys()))S<d-yt&&_t.delete(S);for(let S of Array.from(At.keys()))S<d-yt&&At.delete(S);for(let S of Array.from(vt.keys()))S<d-yt&&vt.delete(S)}function _n(){let s=_.liveRange(),o=_.currentTime();if(!s||typeof o!="number"||!isFinite(o)||!isFinite(s.end))return null;let u=_.absoluteTime(o),d=_.absoluteTime(s.end),p=Date.now()/1e3;return typeof u!="number"||typeof d!="number"||!(u>p-86400&&u<p+600)||!(d>=u)?null:{at:u,end:d,wall:p}}async function fi(s){if(Wt!==s){Wt=s;try{let o=_n(),u=V;if(V=h,o===null)return;let d=o.end-o.at>60;if((d||Ot)&&Date.now()-Pe>=De&&kt&&(Pe=Date.now(),await ri(s)),!d)return;Ot&&s===W&&await di(o.at,o.end,o.wall,u,s),ft!==null&&s===W&&await pi(o.at,o.end,s)}catch(o){ue="error: "+String(o&&o.message).slice(0,40)}finally{Wt===s&&(Wt=0)}}}function _i(){let s=null;try{let o=_.state();if(Jt!==null&&(o==="playing"||o==="paused")){let u=_.currentTime();if(Vt!==null&&o==="playing"){let p=Vt;Vt=null,p.mine===W&&et(p.url,p.name,p.mine)}let d=p=>[p[0],p[1]-32];if(Zt){if(!_.joining()){let p=_n();if(p!==null){let y=A=>p.at>=A[0]&&p.at<A[1]-1&&A[1]<=p.end-2,w=Tt.map(A=>[D.offeredFrom(A,Kt),D.reachSeparated(d(A),Kt)[1]]),v=Kt.filter(y)[0],S=w.filter(A=>A[1]<=p.end-2),M=Ht.filter(y)[0]||v&&[v[0],D.askedEnd(v,S)]||w.filter(y)[0];if(M){let A=_.mediaTime(M[1]);typeof A=="number"&&isFinite(A)&&A>u&&(s=A)}}Date.now()-je>=Fe&&(je=Date.now(),fi(W))}}else{let p=A=>u>=A[0]&&u<A[1]-1,y=Et.map(A=>A.to===void 0?A:Object.assign([A.from,A.to],{first:A.first,placed:!0})),w=A=>[A[0],y.filter(H=>H.placed&&H[0]<A[1]&&H[1]>A[0]).reduce((H,Q)=>Math.min(H,Q[1]),A[1])],v=y.filter(p)[0],S=te.map(A=>w([D.offeredFrom(A,y),D.reachSeparated(d(A),y)[1]])),M=v?[v[0],v.placed?v[1]:D.askedEnd(v,S)]:S.filter(p)[0];M&&(s=M[1])}}}catch{s=null}Ct=s,fe=_.show(Ct!==null)}function gi(){if(Ct===null||!fe)return!1;let s=Ct;return Ct=null,fe=_.show(!1),_.seek(s),!0}function mi(){let s={live:Zt,offered:Ct!==null,skip_to:Ct};if(Zt){s.marked=ee,s.logo=ft===null?"no pictures":ue,s.found=Tt.length,Ot&&(s.separators=Lt);try{let o=_n();s.clock=o===null?"none":Math.round(Date.now()/1e3-o.end)+" s behind at the live point"}catch{s.clock="error"}}else s.recording=bt,s.breaks=te.map(o=>[Math.round(o[0]),Math.round(o[1])]),s.separators=Lt,s.separated=Et.map(o=>[Math.round(o[0]),Math.round(o[1])]),s.placed=Et.filter(o=>o.to!==void 0).map(o=>[Math.round(o.from),Math.round(o.to)]);return s}return{load:qe,tick:_i,skip:gi,report:mi,played:ci}}var ii="0.1.22";function Ii(){let _=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(_),e=/wv|WebView/i.test(_)||window.navigator.standalone===!0;return t||e}var Mi={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ni(_){if(!_)return"Inconnu";let t=_.toLowerCase();return Mi[t]||_.toUpperCase()}function tn(_){let t=_.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let a=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(a)}catch{return null}}var Mn=class extends ce{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Zn`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Ii(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${ii}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(a=>a.media_content_id.startsWith("cast:")).map(a=>({mediaContentId:a.media_content_id,title:a.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let a=tn(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:a?.desc||null,isFolder:!!a?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let a of e.children){if(!a.media_content_id.startsWith("tonight_program:"))continue;let c=a.media_content_id.split(":");if(c.length<6)continue;let b=c[1],E=decodeURIComponent(c[2]),B=decodeURIComponent(c[3]),tt=parseInt(c[4])*1e3,q=parseInt(c[5])*1e3,lt=c.length>6?decodeURIComponent(c.slice(6).join(":")):"",at=a.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let ct=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ct&&(at=ct[1]);let dt={mediaContentId:a.media_content_id,title:at,thumbnail:a.thumbnail,start:tt,end:q,description:lt};n.has(b)||n.set(b,{id:b,name:E,thumbnail:B,programs:[]}),n.get(b).programs.push(dt)}let i=Array.from(n.values());for(let a of i)a.programs.sort((c,b)=>c.start-b.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let a=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:a},console.log(`[Molotov Panel] Found ${a.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=tn(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),a=null;if(i)try{let at=i,ct=i.length%4;ct&&(at+="=".repeat(4-ct)),a=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let c=n.split(":"),b,E,B;c[0]==="program"?(b=c[1],E=c[2]?parseInt(c[2])*1e3:null,B=c[3]?parseInt(c[3])*1e3:null):c[0]==="live"&&(b=c[1]);let tt=t.title.split(" - "),q=tt[0],lt=tt.slice(1).join(" - ")||"Direct";return{id:b,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:lt,description:a,start:E,end:B},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let a=i.children.filter(c=>c.media_content_id.startsWith("replay:")).map(c=>this._parseReplayItem(c,t));this._channelPrograms={...this._channelPrograms,[n]:a}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=tn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let a=i.children.filter(b=>b.media_content_id.startsWith("search_result:")).map(b=>this._parseSearchResult(b)),c=await this._filterResultsWithEpisodes(a,e,n);if(n!==this._searchToken)return;this._searchResults=c,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async c=>{try{let b=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:c.mediaContentId,media_content_type:"search_result"});if(b&&b.children){let E=this._parseEpisodeChildren(b.children);if(E.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[c.mediaContentId]:E}),c}return null}catch(b){return console.error(`[Molotov Panel] Failed to check episodes for "${c.title}":`,b),null}});return(await Promise.all(i)).filter(c=>c!==null)}_parseSearchResult(t){let e=tn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let a=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:a},console.log(`[Molotov Panel] Found ${a.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let a of Object.values(n)){let c=a.findIndex(b=>b.mediaContentId===t.mediaContentId);if(c!==-1){this._episodePlaylist=a,this._episodeIndex=c,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let a=i.url,c=i.drm,b=i.selected_track;if(!this._playing||this._currentStreamUrl!==a){this._currentStreamUrl=a,this._streamData={url:a,drm:c,selectedTrack:b,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let E=this._selectedChannel;E?.currentProgram?.start&&E?.currentProgram?.end?(this._isLive=!0,this._programStart=E.currentProgram.start,this._programEnd=E.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let a=e.attributes.active_casts,c=e.attributes.cast_target;this._activeCasts=a,this._focusedCastHost=c||null;let b=c?a[c]?.skip_to:null;this._castSkipTo=typeof b=="number"?b:null,(!this._castPlaying||this._castTarget!==c)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=c,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",c,"total casts:",Object.keys(a).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=ei(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,a="fr";i?.track_audio&&(a=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:a}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,c=>{let b=c.error?.message||c.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",b),this._playerError=b,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,c=>{this._player===e&&this._adSkip&&c.request&&c.request.mediaType==="video"&&c.response&&this._adSkip.played(c.request.url,c.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let a=n();return a===null?null:a+(i-t.currentTime)},mediaTime:i=>{let a=n();return a===null?null:t.currentTime+(i-a)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((a,c)=>({index:c,lang:a.lang,label:ni(a.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(a=>a.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((a,c)=>({index:c,lang:a.lang,label:ni(a.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let a=this._player.getCurrentTrackFor("text");a&&(this._selectedTextIndex=n.findIndex(c=>c.index===a.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let a=t.getCurrentTrackFor("audio")?.lang||"",c="fr";if(e?.track_audio&&(c=e.track_audio),a!==c&&a!=="fra"&&a!=="fre"){let b=n.find(E=>E.lang===c||E.lang==="fra"||E.lang==="fre");!b&&(a==="en"||a==="eng"||a==="qaa")&&(b=n.find(E=>E.lang!=="en"&&E.lang!=="eng"&&E.lang!=="qaa")),b&&(console.log("[Molotov Panel] Switching audio to:",b.lang),t.setCurrentTrack(b))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let c=this._player.duration(),b=i*c;this._player.seek(b)}}else if(this._duration){let a=this.shadowRoot.querySelector("video");a&&(a.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return k`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),a=Date.now(),c=t.start<=a&&t.end>a,b=t.end<=a;return k`
      <div
        class="tonight-program ${c?"live":""} ${b?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${E=>this._activateOnKey(E,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?k`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${E=>E.target.style.display=""} @error=${E=>E.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${c?k`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?k`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let a=Date.now();this._isLive=t.start<=a&&t.end>a,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let c=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:c,media_content_type:"video"})}catch(c){console.error("[Molotov Panel] Play tonight program failed:",c),this._playerError=c.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],a=this._loadingRecordingEpisodes[e],c=this._recordingEpisodes[e]!==void 0,b=!t.isFolder||c&&i.length<=1;return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${E=>this._toggleRecordingExpand(E,t)}
          @keydown=${E=>this._activateOnKey(E,()=>this._toggleRecordingExpand(E,t))}
        >
          ${b?k`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:k`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?k`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${E=>E.target.style.display=""} @error=${E=>E.target.style.display="none"}
              />`:k`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?k`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?k`
              <div class="episodes-list">
                ${a?k`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(E=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(E,t.title)}
                          @keydown=${B=>this._activateOnKey(B,()=>this._playRecordingEpisode(E,t.title))}
                        >
                          ${E.thumbnail?k`<img class="episode-thumb" src=${E.thumbnail} loading="lazy" @load=${B=>B.target.style.display=""} @error=${B=>B.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${E.title}</div>
                            ${E.description?k`<div class="episode-desc">${E.description}</div>`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],a=this._loadingEpisodes[e];return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${c=>this._toggleResultExpand(c,t)}
          @keydown=${c=>this._activateOnKey(c,()=>this._toggleResultExpand(c,t))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?k`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${c=>c.target.style.display=""} @error=${c=>c.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?k`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?k`
              <div class="episodes-list">
                ${a?k`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(c=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(c,t.title)}
                          @keydown=${b=>this._activateOnKey(b,()=>this._playEpisode(c,t.title))}
                        >
                          ${c.thumbnail?k`<img class="episode-thumb" src=${c.thumbnail} loading="lazy" @load=${b=>b.target.style.display=""} @error=${b=>b.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${c.title}</div>
                            ${c.description?k`<div class="episode-desc">${c.description}</div>`:""}
                          </div>
                        </div>
                      `):k`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",a=n&&i?`${n} - ${i}`:"",c=this._expandedChannels[t.id],b=this._channelPrograms[t.id]||[],E=this._loadingPrograms[t.id];return k`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${B=>B.target.style.display=""} @error=${B=>B.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${B=>this._activateOnKey(B,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${a?k`<span class="program-time">(${a})</span>`:""}
              </div>
              ${e?.description?k`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${c?"expanded":""}"
              @click=${B=>this._toggleChannelExpand(B,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${c?k`
              <div class="replay-list">
                ${E?k`<div class="replay-loading">Chargement...</div>`:b.length>0?b.map(B=>k`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(B)}
                          @keydown=${tt=>this._activateOnKey(tt,()=>this._playReplay(B))}
                        >
                          ${B.thumbnail?k`<img class="replay-thumb" src=${B.thumbnail} loading="lazy" @load=${tt=>tt.target.style.display=""} @error=${tt=>tt.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${B.title}</span>
                            ${B.description?k`<span class="replay-item-desc">${B.description}</span>`:""}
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
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,a=n.title||e,c=n.state==="playing";return k`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${b=>this._activateOnKey(b,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${c?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${a}</span>
              <span class="chip-stop" @click=${b=>this._stopSpecificCast(b,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(a){console.error("[Molotov Panel] Focus cast failed:",a)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let a=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:a}),await new Promise(c=>setTimeout(c,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(c){console.error("[Molotov Panel] Stop specific cast failed:",c)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),c=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:c}),this._setCastPosition(c)}catch(b){console.error("[Molotov Panel] Seek failed:",b)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",Mn);console.log(`[Molotov Panel] Registered - v${ii}`);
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
