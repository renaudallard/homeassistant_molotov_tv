var pi=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ie=(f,t,e=null)=>{for(;t!==e;){let i=t.nextSibling;f.removeChild(t),t=i}};var xt=`{{lit-${String(Math.random()).slice(2)}}}`,fi=`<!--${xt}-->`,Di=new RegExp(`${xt}|${fi}`),ge="$lit$",ne=class{constructor(t,e){this.parts=[],this.element=e;let i=[],n=[],o=document.createTreeWalker(e.content,133,null,!1),c=0,b=-1,E=0,{strings:B,values:{length:tt}}=t;for(;E<tt;){let q=o.nextNode();if(q===null){o.currentNode=n.pop();continue}if(b++,q.nodeType===1){if(q.hasAttributes()){let lt=q.attributes,{length:at}=lt,ct=0;for(let dt=0;dt<at;dt++)Fi(lt[dt].name,ge)&&ct++;for(;ct-- >0;){let dt=B[E],Bt=qe.exec(dt)[2],yt=Bt.toLowerCase()+ge,bt=q.getAttribute(yt);q.removeAttribute(yt);let ht=bt.split(Di);this.parts.push({type:"attribute",index:b,name:Bt,strings:ht}),E+=ht.length-1}}q.tagName==="TEMPLATE"&&(n.push(q),o.currentNode=q.content)}else if(q.nodeType===3){let lt=q.data;if(lt.indexOf(xt)>=0){let at=q.parentNode,ct=lt.split(Di),dt=ct.length-1;for(let Bt=0;Bt<dt;Bt++){let yt,bt=ct[Bt];if(bt==="")yt=Rt();else{let ht=qe.exec(bt);ht!==null&&Fi(ht[2],ge)&&(bt=bt.slice(0,ht.index)+ht[1]+ht[2].slice(0,-ge.length)+ht[3]),yt=document.createTextNode(bt)}at.insertBefore(yt,q),this.parts.push({type:"node",index:++b})}ct[dt]===""?(at.insertBefore(Rt(),q),i.push(q)):q.data=ct[dt],E+=dt}}else if(q.nodeType===8)if(q.data===xt){let lt=q.parentNode;(q.previousSibling===null||b===c)&&(b++,lt.insertBefore(Rt(),q)),c=b,this.parts.push({type:"node",index:b}),q.nextSibling===null?q.data="":(i.push(q),b--),E++}else{let lt=-1;for(;(lt=q.data.indexOf(xt,lt+1))!==-1;)this.parts.push({type:"node",index:-1}),E++}}for(let q of i)q.parentNode.removeChild(q)}},Fi=(f,t)=>{let e=f.length-t.length;return e>=0&&f.slice(e)===t},Ae=f=>f.index!==-1,Rt=()=>document.createComment(""),qe=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var _i=133;function gi(f,t){let{element:{content:e},parts:i}=f,n=document.createTreeWalker(e,_i,null,!1),o=Ce(i),c=i[o],b=-1,E=0,B=[],tt=null;for(;n.nextNode();){b++;let q=n.currentNode;for(q.previousSibling===tt&&(tt=null),t.has(q)&&(B.push(q),tt===null&&(tt=q)),tt!==null&&E++;c!==void 0&&c.index===b;)c.index=tt!==null?-1:c.index-E,o=Ce(i,o),c=i[o]}B.forEach(q=>q.parentNode.removeChild(q))}var bn=f=>{let t=f.nodeType===11?0:1,e=document.createTreeWalker(f,_i,null,!1);for(;e.nextNode();)t++;return t},Ce=(f,t=-1)=>{for(let e=t+1;e<f.length;e++){let i=f[e];if(Ae(i))return e}return-1};function Bi(f,t,e=null){let{element:{content:i},parts:n}=f;if(e==null){i.appendChild(t);return}let o=document.createTreeWalker(i,_i,null,!1),c=Ce(n),b=0,E=-1;for(;o.nextNode();)for(E++,o.currentNode===e&&(b=bn(t),e.parentNode.insertBefore(t,e));c!==-1&&n[c].index===E;){if(b>0){for(;c!==-1;)n[c].index+=b,c=Ce(n,c);return}c=Ce(n,c)}}var vn=new WeakMap;var se=f=>typeof f=="function"&&vn.has(f);var mt={},Ge={};var Wt=class{constructor(t,e,i){this.__parts=[],this.template=t,this.processor=e,this.options=i}update(t){let e=0;for(let i of this.__parts)i!==void 0&&i.setValue(t[e]),e++;for(let i of this.__parts)i!==void 0&&i.commit()}_clone(){let t=pi?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],i=this.template.parts,n=document.createTreeWalker(t,133,null,!1),o=0,c=0,b,E=n.nextNode();for(;o<i.length;){if(b=i[o],!Ae(b)){this.__parts.push(void 0),o++;continue}for(;c<b.index;)c++,E.nodeName==="TEMPLATE"&&(e.push(E),n.currentNode=E.content),(E=n.nextNode())===null&&(n.currentNode=e.pop(),E=n.nextNode());if(b.type==="node"){let B=this.processor.handleTextExpression(this.options);B.insertAfterNode(E.previousSibling),this.__parts.push(B)}else this.__parts.push(...this.processor.handleAttributeExpressions(E,b.name,b.strings,this.options));o++}return pi&&(document.adoptNode(t),customElements.upgrade(t)),t}};var zi=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:f=>f}),wn=` ${xt} `,Ft=class{constructor(t,e,i,n){this.strings=t,this.values=e,this.type=i,this.processor=n}getHTML(){let t=this.strings.length-1,e="",i=!1;for(let n=0;n<t;n++){let o=this.strings[n],c=o.lastIndexOf("<!--");i=(c>-1||i)&&o.indexOf("-->",c+1)===-1;let b=qe.exec(o);b===null?e+=o+(i?wn:fi):e+=o.substr(0,b.index)+b[1]+b[2]+ge+b[3]+xt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return zi!==void 0&&(e=zi.createHTML(e)),t.innerHTML=e,t}};var We=f=>f===null||!(typeof f=="object"||typeof f=="function"),Ve=f=>Array.isArray(f)||!!(f&&f[Symbol.iterator]),me=class{constructor(t,e,i){this.dirty=!0,this.element=t,this.name=e,this.strings=i,this.parts=[];for(let n=0;n<i.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new Ie(this)}_getValue(){let t=this.strings,e=t.length-1,i=this.parts;if(e===1&&t[0]===""&&t[1]===""){let o=i[0].value;if(typeof o=="symbol")return String(o);if(typeof o=="string"||!Ve(o))return o}let n="";for(let o=0;o<e;o++){n+=t[o];let c=i[o];if(c!==void 0){let b=c.value;if(We(b)||!Ve(b))n+=typeof b=="string"?b:String(b);else for(let E of b)n+=typeof E=="string"?E:String(E)}}return n+=t[e],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},Ie=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==mt&&(!We(t)||t!==this.value)&&(this.value=t,se(t)||(this.committer.dirty=!0))}commit(){for(;se(this.value);){let t=this.value;this.value=mt,t(this)}this.value!==mt&&this.committer.commit()}},re=class f{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Rt()),this.endNode=t.appendChild(Rt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Rt()),t.__insert(this.endNode=Rt())}insertAfterPart(t){t.__insert(this.startNode=Rt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;se(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=mt,e(this)}let t=this.__pendingValue;t!==mt&&(We(t)?t!==this.value&&this.__commitText(t):t instanceof Ft?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Ve(t)?this.__commitIterable(t):t===Ge?(this.value=Ge,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let i=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=i:this.__commitNode(document.createTextNode(i)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Wt&&this.value.template===e)this.value.update(t.values);else{let i=new Wt(e,t.processor,this.options),n=i._clone();i.update(t.values),this.__commitNode(n),this.value=i}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,i=0,n;for(let o of t)n=e[i],n===void 0&&(n=new f(this.options),e.push(n),i===0?n.appendIntoPart(this):n.insertAfterPart(e[i-1])),n.setValue(o),n.commit(),i++;i<e.length&&(e.length=i,this.clear(n&&n.endNode))}clear(t=this.startNode){ie(this.startNode.parentNode,t.nextSibling,this.endNode)}},Me=class{constructor(t,e,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=i}setValue(t){this.__pendingValue=t}commit(){for(;se(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=mt,e(this)}if(this.__pendingValue===mt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=mt}},Re=class extends me{constructor(t,e,i){super(t,e,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new He(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},He=class extends Ie{},ji=!1;(()=>{try{let f={get capture(){return ji=!0,!1}};window.addEventListener("test",f,f),window.removeEventListener("test",f,f)}catch{}})();var $e=class{constructor(t,e,i){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=i,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(t){this.__pendingValue=t}commit(){for(;se(this.__pendingValue);){let o=this.__pendingValue;this.__pendingValue=mt,o(this)}if(this.__pendingValue===mt)return;let t=this.__pendingValue,e=this.value,i=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),n=t!=null&&(e==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=Sn(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=mt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Sn=f=>f&&(ji?{capture:f.capture,passive:f.passive,once:f.once}:f.capture);function mi(f){let t=oe.get(f.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},oe.set(f.type,t));let e=t.stringsArray.get(f.strings);if(e!==void 0)return e;let i=f.strings.join(xt);return e=t.keyString.get(i),e===void 0&&(e=new ne(f,f.getTemplateElement()),t.keyString.set(i,e)),t.stringsArray.set(f.strings,e),e}var oe=new Map;var Kt=new WeakMap,yi=(f,t,e)=>{let i=Kt.get(t);i===void 0&&(ie(t,t.firstChild),Kt.set(t,i=new re(Object.assign({templateFactory:mi},e))),i.appendInto(t)),i.setValue(f),i.commit()};var Ke=class{handleAttributeExpressions(t,e,i,n){let o=e[0];return o==="."?new Re(t,e.slice(1),i).parts:o==="@"?[new $e(t,e.slice(1),n.eventContext)]:o==="?"?[new Me(t,e.slice(1),i)]:new me(t,e,i).parts}handleTextExpression(t){return new re(t)}},bi=new Ke;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(f,...t)=>new Ft(f,t,"html",bi);var Gi=(f,t)=>`${f}--${t}`,Ye=!0;typeof window.ShadyCSS>"u"?Ye=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),Ye=!1);var En=f=>t=>{let e=Gi(t.type,f),i=oe.get(e);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},oe.set(e,i));let n=i.stringsArray.get(t.strings);if(n!==void 0)return n;let o=t.strings.join(xt);if(n=i.keyString.get(o),n===void 0){let c=t.getTemplateElement();Ye&&window.ShadyCSS.prepareTemplateDom(c,f),n=new ne(t,c),i.keyString.set(o,n)}return i.stringsArray.set(t.strings,n),n},Pn=["html","svg"],Tn=f=>{Pn.forEach(t=>{let e=oe.get(Gi(t,f));e!==void 0&&e.keyString.forEach(i=>{let{element:{content:n}}=i,o=new Set;Array.from(n.querySelectorAll("style")).forEach(c=>{o.add(c)}),gi(i,o)})})},Vi=new Set,An=(f,t,e)=>{Vi.add(f);let i=e?e.element:document.createElement("template"),n=t.querySelectorAll("style"),{length:o}=n;if(o===0){window.ShadyCSS.prepareTemplateStyles(i,f);return}let c=document.createElement("style");for(let B=0;B<o;B++){let tt=n[B];tt.parentNode.removeChild(tt),c.textContent+=tt.textContent}Tn(f);let b=i.content;e?Bi(e,c,b.firstChild):b.insertBefore(c,b.firstChild),window.ShadyCSS.prepareTemplateStyles(i,f);let E=b.querySelector("style");if(window.ShadyCSS.nativeShadow&&E!==null)t.insertBefore(E.cloneNode(!0),t.firstChild);else if(e){b.insertBefore(c,b.firstChild);let B=new Set;B.add(c),gi(e,B)}},Hi=(f,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let i=e.scopeName,n=Kt.has(t),o=Ye&&t.nodeType===11&&!!t.host,c=o&&!Vi.has(i),b=c?document.createDocumentFragment():t;if(yi(f,b,Object.assign({templateFactory:En(i)},e)),c){let E=Kt.get(b);Kt.delete(b);let B=E.value instanceof Wt?E.value.template:void 0;An(i,b,B),ie(t,t.firstChild),t.appendChild(b),Kt.set(t,E)}!n&&o&&window.ShadyCSS.styleElement(t.host)};var Wi;window.JSCompiler_renameProperty=(f,t)=>f;var Ei={toAttribute(f,t){switch(t){case Boolean:return f?"":null;case Object:case Array:return f==null?f:JSON.stringify(f)}return f},fromAttribute(f,t){switch(t){case Boolean:return f!==null;case Number:return f===null?null:Number(f);case Object:case Array:return JSON.parse(f)}return f}},Ki=(f,t)=>t!==f&&(t===t||f===f),vi={attribute:!0,type:String,converter:Ei,reflect:!1,hasChanged:Ki},xi=1,wi=4,Si=8,ki=16,Pi="finalized",ye=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,i)=>{let n=this._attributeNameForProperty(i,e);n!==void 0&&(this._attributeToPropertyMap.set(n,i),t.push(n))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,i)=>this._classProperties.set(i,e))}}static createProperty(t,e=vi){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let i=typeof t=="symbol"?Symbol():`__${t}`,n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Object.defineProperty(this.prototype,t,n)}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){let o=this[t];this[e]=n,this.requestUpdateInternal(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||vi}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(Pi)||t.finalize(),this[Pi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,i=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let n of i)this.createProperty(n,e[n])}}static _attributeNameForProperty(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,i=Ki){return i(t,e)}static _propertyValueFromAttribute(t,e){let i=e.type,n=e.converter||Ei,o=typeof n=="function"?n:n.fromAttribute;return o?o(t,i):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let i=e.type,n=e.converter;return(n&&n.toAttribute||Ei.toAttribute)(t,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let i=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,i){e!==i&&this._attributeToProperty(t,i)}_propertyToAttribute(t,e,i=vi){let n=this.constructor,o=n._attributeNameForProperty(t,i);if(o!==void 0){let c=n._propertyValueToAttribute(e,i);if(c===void 0)return;this._updateState=this._updateState|Si,c==null?this.removeAttribute(o):this.setAttribute(o,c),this._updateState=this._updateState&~Si}}_attributeToProperty(t,e){if(this._updateState&Si)return;let i=this.constructor,n=i._attributeToPropertyMap.get(t);if(n!==void 0){let o=i.getPropertyOptions(n);this._updateState=this._updateState|ki,this[n]=i._propertyValueFromAttribute(e,o),this._updateState=this._updateState&~ki}}requestUpdateInternal(t,e,i){let n=!0;if(t!==void 0){let o=this.constructor;i=i||o.getPropertyOptions(t),o._valueHasChanged(this[t],e,i.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),i.reflect===!0&&!(this._updateState&ki)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,i))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|wi;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&wi}get hasUpdated(){return this._updateState&xi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(i){throw t=!1,this._markUpdated(),i}t&&(this._updateState&xi||(this._updateState=this._updateState|xi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~wi}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,i)=>this._propertyToAttribute(i,this[i],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Wi=Pi;ye[Wi]=!0;var Yi=Element.prototype,As=Yi.msMatchesSelector||Yi.webkitMatchesSelector;var Xe=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ti=Symbol(),Ne=class{constructor(t,e){if(e!==Ti)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Xe?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Xi=f=>new Ne(String(f),Ti),Cn=f=>{if(f instanceof Ne)return f.cssText;if(typeof f=="number")return f;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${f}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Qi=(f,...t)=>{let e=t.reduce((i,n,o)=>i+Cn(n)+f[o+1],f[0]);return new Ne(e,Ti)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Ji={},ae=class extends ye{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(o,c)=>o.reduceRight((b,E)=>Array.isArray(E)?e(E,b):(b.add(E),b),c),i=e(t,new Set),n=[];i.forEach(o=>n.unshift(o)),this._styles=n}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Xe){let i=Array.prototype.slice.call(e.cssRules).reduce((n,o)=>n+o.cssText,"");return Xi(i)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Xe?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Ji&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{let n=document.createElement("style");n.textContent=i.cssText,this.renderRoot.appendChild(n)}))}render(){return Ji}};ae.finalized=!0;ae.render=Hi;ae.shadowRootOptions={mode:"open"};var D=(()=>{function zt(l,g){let _=[],a=0;for(;a<l.length;){if(!l[a]){a++;continue}let d=a,m=a+1;for(;m<l.length&&m-d<=g+1;)l[m]&&(d=m),m++;_.push([a,d]),a=d+1}return _}function ii(l,g,_){let a=0;for(let x of l)x&&a++;if(!(_>0)||a*2<l.length)return null;let d=zt(l,3).filter(x=>(x[1]-x[0]+1)*_>=60),m=[];for(let x=0;x+1<d.length;x++){let P=d[x],A=d[x+1],R=g+(P[1]+1)*_,T=g+A[0]*_,I=0;for(let j=P[1]+1;j<A[0];j++)l[j]&&I++;T-R>=150&&T-R<=800&&I*2<A[0]-P[1]-1&&m.push([R,T])}return m}function jt(l,g,_){let a=new Array(l.length).fill(!1);for(let d=0;d<l.length;d++){if(!_[d])continue;let m=[];for(let x=Math.max(0,d-2);x<=Math.min(l.length-1,d+2);x++)_[x]&&m.push(l[x]);m.sort((x,P)=>x-P),a[d]=m[m.length>>1]<.5*g}return a}function le(l){let g=new Array(l.length).fill(!1);for(let _ of zt(l,0))if(_[1]-_[0]+1>=5)for(let a=_[0];a<=_[1];a++)g[a]=!0;return g}function be(l,g,_,a,d){let m=le(l),x=(I,j)=>{if(I<0||j>m.length)return!1;let X=0;for(let Mt=I;Mt<j;Mt++)m[Mt]||X++;return X>=8},P=I=>{let j=(I[1]+1-I[0])*g;return x(I[0]-15,I[0])&&x(I[1]+1,I[1]+1+15)&&j>=150&&j<=1200},A=zt(m,7);if(!_||!a)return A.filter(P);let R=d?A.filter(I=>I[1]-I[0]+1>=10):A,T=[];for(let I of ni(R,_,a,g)){let j=R.filter(X=>X[0]>=I[0]&&X[1]<=I[1]);if(P(I)&&(!d||j.length===1||j.some(P)))T.push(I);else for(let X of j)P(X)&&T.push([X[0],X[1]])}return T}function ni(l,g,_,a){let d=[];for(let m of l){let x=d[d.length-1];x&&(m[1]+1-x[0])*a<=1200&&si(x[1]+1,m[0],g,_)?x[1]=m[1]:d.push([m[0],m[1]])}return d}function si(l,g,_,a){let d=0;for(let m=l;m<g;m++)(_[m]||a[m])&&d++;return g-l<=29&&d>=g-l-7&&Oe(_,l,g)<=10&&Oe(a,l,g)<=12}function Oe(l,g,_){let a=0,d=0;for(let m=g;m<_;m++)a=l[m]?a+1:0,d=Math.max(d,a);return d}function Le(l,g,_,a){let d=l,m=a?l.map((T,I)=>!T&&a[I]):null,x=a?l.map((T,I)=>T&&!a[I]):null,P=be(d,_,x,m,!0);if(a){d=new Array(l.length).fill(!1);let T=new Array(l.length).fill(!1);for(let I of P)for(let j=I[0];j<=I[1];j++)d[j]=l[j]&&a[j],T[j]=l[j]&&!a[j];P=be(d,_,T,m)}let A=le(d),R=a?oi(l,a,P,g,_):[];return P.map(T=>{let I=zt(A.slice(T[0],T[1]+1),0),j=ve(a?xe(I,T[0],l,a):I);return[g+(T[0]+j[0])*_,g+(T[0]+j[1]+1)*_]}).concat(R)}function ve(l){let g=0,_=l.length-1;for(;_>g&&l[_][1]-l[_][0]+1<10;)_--;for(;g<_&&l[g][1]-l[g][0]+1<10;)g++;return[l[g][0],l[_][1]]}function xe(l,g,_,a){let d=[];for(let m of l){let x=d[d.length-1];x&&!ri(g+x[1]+1,g+m[0],_,a)?x[1]=m[1]:d.push([m[0],m[1]])}return d}function ri(l,g,_,a){let d=0;for(let m=l;m<g;m++)if(!_[m]&&!a[m]||(d=a[m]?0:d+1,d>=5))return!0;return!1}function oi(l,g,_,a,d){let m=le(l),x=(A,R)=>{if(A<0||R>m.length)return!1;let T=0;for(let I=A;I<R;I++)m[I]||T++;return T>=12},P=[];for(let A of be(g,d)){if(_.some(X=>X[0]<=A[1]&&A[0]<=X[1]))continue;let R=0;for(let X=A[0];X<=A[1];X++)l[X]&&R++;if(R<.5*(A[1]-A[0]+1))continue;let T=-1,I=-1;for(let X=A[0];X<=A[1];X++)m[X]&&(T<0&&(T=X),I=X+1);if(T<0||(I-T)*d<150||!x(T-15,T)||!x(I,I+15))continue;let j=ve(xe(zt(m.slice(A[0],A[1]+1),0),A[0],l,g));P.push([a+(A[0]+j[0])*d,a+(A[0]+j[1]+1)*d])}return P}function ai(l,g){if(l===null)return g||[];if(g===null)return l;let _=[];for(let a of l)for(let d of g){let m=Math.max(a[0],d[0]),x=Math.min(a[1],d[1]);x-m<60||_.push([Math.abs(a[0]-d[0])<=90?d[0]:m,Math.abs(a[1]-d[1])<=90?d[1]:x])}return _}function we(l,g,_){let a=Math.floor(g*.22),d=Math.floor(_*.22),m=a-1,x=d-1,P=m*x,A=[[0,0],[g-a,0],[0,_-d],[g-a,_-d]],R=A.map(()=>new Uint8Array(P>0?l*P:0)),T=new Array(l).fill(!1),I=-1;function j($,Z){if(!(P<=0||$<0||$>=l||Z.length<g*_)){for(let K=0;K<A.length;K++){let O=A[K][0],H=A[K][1],it=R[K],st=$*P;for(let et=0;et<x;et++){let nt=(H+et)*g+O;for(let Ut=0;Ut<m;Ut++){let Dt=Z[nt];it[st++]=Math.min(255,Math.abs(Z[nt+1]-Dt)+Math.abs(Z[nt+g]-Dt)),nt++}}}T[$]=!0}}function X($,Z,K){let O=R[$],H=new Uint8Array(P);for(let nt=0;nt<P;nt++){K.fill(0);for(let ze of Z)K[O[ze*P+nt]]++;let Ut=0,Dt=0;for(;Ut+K[Dt]<=Z.length>>1;)Ut+=K[Dt++];H[nt]=Dt}let it=Math.max(1,Array.from(H).sort((nt,Ut)=>nt-Ut)[Math.floor(P*.92)]),st=[],et=0;for(let nt=0;nt<P;nt++)H[nt]>=it&&(st.push(nt),et+=H[nt]);return st.length===0?null:{corner:$,median:H,mask:st,strength:et/st.length,whole:et}}function Mt($,Z,K,O){let H=null;for(let it=$;it<Z;it++){let st=X(it,K,O);st!==null&&(H===null||st.strength>H.strength)&&(H=st)}return H}function fe($,Z){let K=R[$.corner],O=new Float64Array(l),H=[];for(let it of Z){let st=it*P,et=0;for(let nt of $.mask)et+=Math.min(K[st+nt],$.median[nt]);O[it]=et/$.whole,H.push(O[it])}return H.sort((it,st)=>it-st),$.score=O,$.usual=H[H.length>>1],$}function te(){let $=[];for(let et=0;et<l;et++)T[et]&&$.push(et);if(P<=0||$.length<30)return null;let Z=new Int32Array(256),K=et=>et!==null&&et.strength>=25?et:null,O=et=>et!==null&&et.strength>=30?et:null,H=Mt(2,R.length,$,Z),it=I<0?K(Mt(0,2,$,Z)):I<2?X(I,$,Z):null,st=it!==null?it:I<0?K(H):X(I,$,Z);return st===null?null:(I=st.corner,fe(st,$),st.lower=it!==null&&O(H)!==null?fe(H,$):null,st)}function Be($){let Z=A[$.corner][0],K=A[$.corner][1];return{width:g,points:$.mask.map(O=>(K+Math.floor(O/m))*g+Z+O%m),pattern:$.mask.map(O=>$.median[O]),whole:$.whole,usual:$.usual,strength:$.strength,lower:$.lower?Be($.lower):null,channel:$.corner<2}}function li(){let $=te();return $===null?null:Be($)}function Ht(){let $=te();return $===null?null:jt($.score,$.usual,T)}function _e(){let $=te();if($===null)return null;let Z=jt($.score,$.usual,T),K=$.lower;return{strong:$.corner<2&&$.strength>=ot,each:T.map((O,H)=>O?[$.score[H]/$.usual,K?K.score[H]/K.usual:null,Z[H]]:null)}}return{add:j,logo:li,gone:Ht,pictures:_e,breaks:($,Z)=>{let K=te();if(K===null)return null;let O=K.lower?jt(K.lower.score,K.lower.usual,T):null;return Le(jt(K.score,K.usual,T),$,Z,O)}}}function ut(l){return l.lower?Object.assign({},l,{lower:null}):l}function kt(l,g,_){let a=0;for(let d of g)W(l,d)>=.5*l.usual&&a++;return a>=_*g.length}function W(l,g){let _=0;for(let a=0;a<l.points.length;a++){let d=l.points[a],m=g[d];_+=Math.min(Math.abs(g[d+1]-m)+Math.abs(g[d+l.width]-m),l.pattern[a])}return _/l.whole}function Yt(l){let g=String(l).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let _ of g){let a;try{a=atob(_)}catch{continue}if(a.length<20||a.charCodeAt(0)!==252)continue;let d=m=>{if(m<0||m>=a.length)throw new RangeError("short");return a.charCodeAt(m)};try{if(d(13)===5&&!(d(18)&128))return(d(19)&128)!==0;for(let m=16;m+4<=a.length;m++){if(a.substr(m,4)!=="CUEI"||d(m-2)!==2)continue;let x=m+8;if(d(x)&128)continue;x++;let P=d(x);x++,P&128||(x+=1+6*d(x)),P&64&&(x+=5),x+=2+d(x+1);let A=d(x);if([34,48,50,52,54].indexOf(A)>=0)return!0;if([35,49,51,53,55].indexOf(A)>=0)return!1}}catch{return null}return null}return null}function Xt(l){let g=[];if(l.some(_=>_.signalled))for(let _ of l)for(let a of _.marks){if(!a.opens)continue;let d=null;if(a.duration!==null)d=a.at+a.duration;else{let m=_.marks.filter(x=>x.at>a.at).map(x=>x.at);d=m.length>0?Math.min.apply(null,m):_.end}d!==null&&d>a.at&&g.push([a.at,d])}else{let _=a=>a.end-a.start;for(let a=1;a+1<l.length;a++){let d=l[a-1],m=l[a],x=l[a+1];if(d.end===null||m.end===null||x.end===null)continue;_(m)<10&&_(d)>=60&&_(d)<=420&&_(x)>=60&&_(x)<=420&&g.push([d.start,x.end])}if(g.length>0)for(let a=1;a+1<l.length;a++){let d=l[a-1],m=l[a],x=l[a+1];if(d.end===null||m.end===null)continue;_(m)>=60&&_(m)<=420&&_(d)>420&&(x.end===null||_(x)>420)&&g.push([m.start,m.end])}}return Et(g,10)}function Et(l,g){let _=[];for(let a of l.slice().sort((d,m)=>d[0]-m[0])){let d=_[_.length-1];d&&a[0]-d[1]<=g?d[1]=Math.max(d[1],a[1]):_.push([a[0],a[1]])}return _}let _t={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},Qt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},_t),Pt=10,vt=20,qt=.2,Ue=6,ce=90,De=60,Tt=100,Gt=3,Se=.25,Jt=.7,At=5,ot=40,de=2,he=24,Zt=2,ke=65536,Ee=1e4;function pt(l,g){return String.fromCharCode(l[g+4],l[g+5],l[g+6],l[g+7])}function Ct(l){let g=new DataView(l.buffer,l.byteOffset,l.byteLength),_=0;for(;l.length-_>=8;){let a=g.getUint32(_);if(a<8||_+a>ke)return null;if(pt(l,_)==="moof")return _+a;_+=a}return null}function gt(l,g,_,a){let d=[],m=_;for(;a-m>=8;){let x=g.getUint32(m);if(x<8||x>a-m)break;d.push({type:pt(l,m),from:m+8,to:m+x}),m+=x}return d}function ue(l){let g=Ct(l);if(g===null||g>l.length)return null;let _=new DataView(l.buffer,l.byteOffset,l.byteLength),a=gt(l,_,0,g).pop();if(!a||a.type!=="moof")return null;let d=gt(l,_,a.from,a.to).filter(P=>P.type==="traf")[0];if(!d)return null;let m=[],x=-1;for(let P of gt(l,_,d.from,d.to)){if(P.type!=="tfhd"&&P.type!=="trun")continue;let A=P.from;if(P.to-A<8)return null;let R=_.getUint32(A)&16777215;if(P.type==="tfhd"){let T=A+8;if(R&1&&(T+=8),R&2&&(T+=4),R&8&&(T+=4),R&16){if(T+4>P.to)return null;x=_.getUint32(T)}}else{let T=_.getUint32(A+4),I=((R&256?1:0)+(R&512?1:0)+(R&1024?1:0)+(R&2048?1:0))*4,j=A+8+(R&1?4:0)+(R&4?4:0);if(T>Ee||j+T*I>P.to||!(R&512)&&x<0)return null;for(let X=0;X<T;X++)m.push(R&512?_.getUint32(j+(R&256?4:0)):x),j+=I}}return m}function Fe(l,g,_,a){let d=[],m=0,x=0;for(let P=0;P<l.length;P++){let A=l[P];if(A>=0&&A<a.tiny){m++,x+=A;continue}m>=Pt&&m<=vt&&x<=a.mean*m&&A>a.key&&d.push(g+P*_),m=0,x=0}return d}function It(l){let g=[];for(let a of l.slice().sort((d,m)=>d-m)){let d=g[g.length-1];d&&a-d[d.length-1]<=qt||(d&&a-d[d.length-1]<=De?d.push(a):g.push([a]))}let _=[];for(let a=0;a<g.length;a++){let d=g[a],m=g[a+1],x=_[_.length-1];x&&!(x.length>=Gt&&d[0]-x[x.length-1]<=Tt)&&(x=null),x&&d.length>=Gt?x.push(...d):x&&m&&m.length>=Gt&&m[0]-d[d.length-1]<=Tt?(x.push(...d,...m),a++):_.push(d)}return _.filter(a=>a.length>=Ue&&a[a.length-1]-a[0]>=ce).map(a=>Object.assign([a[1],a[a.length-2]],{first:a[0]}))}function pe(l,g){let _=g.filter(a=>a[0]<l[1]&&a[1]>l[1])[0];return _?[l[0],_[1]]:l}function Ot(l,g){let _=g.filter(a=>a.first!==void 0&&a[0]<l[1]&&a[1]>l[0]).map(a=>a.first);return _.length>0?Math.max(l[0],Math.min.apply(null,_)):l[0]}function Lt(l,g){return g.filter(_=>_[0]<l[1]&&_[1]>l[1]).reduce((_,a)=>Math.max(_,a[1]),l[1])}function wt(l,g,_){let a=_>0?g:g-At+1;if(a<0||a+At>l.length)return null;let d=l.slice(a,a+At);if(d.some(x=>x[1]===null))return null;let m=x=>x[2]===null?x[1]:(x[1]+x[2])/2;return m(l[g])>=.5&&d.map(m).sort((x,P)=>x-P)[At>>1]>=Jt}function Vt(l,g){let _=g.filter(R=>R[1]!==null&&R[0]>=l[0]&&R[0]<=l[1]),a=_.filter(R=>R[3]).map(R=>R[0]-l[0]).concat([1/0])[0],d=null;for(let R=g.findIndex(T=>T[0]>=l[0])-1;R>=0;R--){let T=wt(g,R,-1);if(T===null)break;if(T){d=g[R+1][0];break}}let m=null,x=g.findIndex(R=>R[0]>l[0]),P=g.findIndex(R=>R[0]>l[1]),A=P>0?wt(g,P,1):null;for(;A===!1;)A=wt(g,++P,1);if(A){let R=T=>T[2]===null?T[1]:Math.max(T[1],T[2]);for(;;){if(P-1>x&&g[P-1][1]!==null&&R(g[P-1])>=.5){P--;continue}let T=0;for(let I=2;I<=Zt+1&&T===0;I++)P-I>x&&g[P-1][0]<=l[1]&&g.slice(P-I,P).every(j=>j[1]!==null)&&R(g[P-I])>=.5&&(T=I);if(T===0)break;P-=T}g[P-1][1]!==null&&(m=g[P-1][0])}return{from:d,to:m,gone:_.filter(R=>R[3]).length/Math.max(1,_.length),seen:_.length,away:a}}function Pe(l,g,_,a,d,m){let x=[];for(let P of l){let A=m&&_!==null?Vt(P,_):null,R=A===null?null:d&&A.from!==null?A.from:P[0],T=A===null||A.to===null?null:A.to-(d?0:de*a);A!==null&&A.seen>0&&A.gone>=Se&&A.away<=he&&T!==null&&T>R?x.push(Object.assign([P[0],P[1]],{first:P.first,from:R,to:T})):g.some(I=>I[0]<=P[0]&&P[1]<=I[1])&&x.push(P)}return x}function St(l,g){let _=[],a=[];for(let d of l.concat([[1/0,null,null,!1]])){if(d[1]!==null&&d[3]){a.push(d[0]);continue}a.length>=g&&_.push([a[0],a[a.length-1]]),a=[]}return _}return{runs:zt,captionBreaks:ii,gone:jt,solid:le,logoBreaks:Le,combine:ai,track:we,score:W,alone:ut,seenIn:kt,opens:Yt,markedBreaks:Xt,merge:Et,moofEnd:Ct,frameSizes:ue,separatorEnds:Fe,separatedBreaks:It,reachSeparated:pe,offeredFrom:Ot,askedEnd:Lt,placed:Vt,recordingSeparated:Pe,away:St,BLACKS:_t,PLAYED:Qt,SEP_WIDE_GAP_S:Tt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Zi(f){let yt=D.LOGO_MAX_S+160,bt=yt+120,ht=3,Je=4096,$t=Math.min.apply(null,Object.keys(D.BLACKS).map(Number)),Ze=6,ti=2,Nt=480,Ci=20,ei=8,zt=20,ii=64,jt=5,le=1,be=8,ni=60,si=4,Oe=3e4,Le=4e3,ve=150,xe=1e4,ri=5*60*1e3,oi=10,ai=2,we=2e4,ut=240,kt=135,W=0,Yt=null,Xt=!1,Et=null,_t=null,Qt=[],Pt=[],vt="none",qt=null,Ue=null,ce=!1,De=0,Tt=new Map,Gt=[],Se=0,Jt="none",At=[],ot=null,de="none",he=-1/0,Zt=0,ke=new Map,Ee=null,pt=new Map,Ct=new Map,gt=new Map,ue=0,Fe=0,It=null,pe=!1,Ot=null,Lt=!1,wt="none",Vt=[],Pe=0,St=new Map,l=new Map,g=[],_=0,a="",d=!1,m=[],x=[],P=-1/0,A=[],R=0,T=new Map,I=[],j=null,X=0,Mt=[],fe=0;function te(s){let r=String(s).indexOf("?");return r<0?String(s):String(s).slice(0,r)}function Be(s,r){try{let u=s&&s.contentId,h=!!f.isLive(),p=u?te(u):null;Et=u||null;let y=r&&r.live_thumbnails_url;_t=h&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null,Lt=h&&!!(r&&r.separated_breaks===!0);let w=!h&&!!(r&&r.recording)&&p!==null;if(Ue=w?li(r.sheets):null,ce=w&&r.placed_breaks===!0,p!==null&&p===Yt&&h===Xt){w&&/^error/.test(vt)&&(qt={url:Et,name:Yt,mine:W});return}W++,Yt=p,Xt=h,It=null,pe=f.show(!1),Qt=[],Pt=[],vt=w?"waiting":"none",Gt=[],Se=0,Jt="none",At=[],ot=null,de="none",he=-1/0,Zt=0,Ee=null,pt=new Map,Ct=new Map,gt=new Map,wt=Lt?"waiting":"none",Vt=[],Pe=0,St=new Map,l=new Map,g=[],_=0,a="",d=!1,m=[],x=[],P=-1/0,A=[],R=0,T=new Map,I=[],j=null,X=0,Mt=[],fe=0,qt=w?{url:Et,name:Yt,mine:W}:null,De=0}catch{vt="error"}}function li(s){if(!s||typeof s!="object")return null;let{interval:r,first:u,last:h,across:p,urls:y}=s,w=v=>Number.isInteger(v)&&v>=0;return!(typeof r=="number"&&r>0&&r<=600)||!w(u)||!w(h)||u>h||!Number.isInteger(p)||p<1||p>100||!Array.isArray(y)||y.length===0||y.length>ve||!y.every(v=>typeof v=="string"&&v.indexOf("https://")===0)?null:{interval:r,first:u,last:h,across:p,urls:y.slice()}}function Ht(s,r,u){let h=new Array(s.length),p=0,y=async()=>{for(;p<s.length;){let v=p++;h[v]=await u(s[v],v)}},w=[];for(let v=0;v<Math.min(r,s.length);v++)w.push(y());return Promise.all(w).then(()=>h)}async function _e(s){let r=new AbortController,u=setTimeout(()=>r.abort(),we);try{let h=await fetch(s,{credentials:"omit",signal:r.signal});if(!h.ok)throw new Error("http "+h.status);return await h.text()}finally{clearTimeout(u)}}function $(s,r,u){return new Promise(h=>{let p=new Image,y=setTimeout(()=>{p.onload=null,p.onerror=null,h(null)},we);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(y);try{Ot===null&&(Ot=document.createElement("canvas")),(Ot.width!==r||Ot.height!==u)&&(Ot.width=r,Ot.height=u);let w=Ot.getContext("2d",{willReadFrequently:!0});w.drawImage(p,0,0,r,u),h(w.getImageData(0,0,r,u).data)}catch{h(null)}},p.onerror=()=>{clearTimeout(y),h(null)},p.src=s})}function Z(s,r,u){let h=new Uint8Array(ut*kt),p=0;for(let y=0;y<kt;y++){let w=(y*r+u)*4;for(let v=0;v<ut;v++)h[p++]=s[w]*77+s[w+1]*150+s[w+2]*29>>8,w+=4}return h}function K(s){let r=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(s||"");return r?Number(r[1]||0)*3600+Number(r[2]||0)*60+Number(r[3]||0):NaN}function O(s,r){let u=[];for(let h=s.firstElementChild;h;h=h.nextElementSibling)h.localName===r&&u.push(h);return u}function H(s,r){let u=O(s,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),r).href:r}function it(s,r,u,h){let p=h||O(s,"Representation")[0];if(!p)return[];let y=O(s,"SegmentTemplate")[0]||O(p,"SegmentTemplate")[0],w=y&&y.getAttribute("media");if(!w)return[];let v=Number(y.getAttribute("timescale")||1),S=Number(y.getAttribute("presentationTimeOffset")||0),M=(L,N,U)=>L.replace(new RegExp("\\$"+N+"(?:%0(\\d+)d)?\\$","g"),(Q,rt)=>rt?String(U).padStart(Number(rt),"0"):String(U)),C=(L,N)=>new URL(M(M(w.split("$RepresentationID$").join(p.getAttribute("id")),"Time",L),"Number",N),r).href,V=[],J=O(y,"SegmentTimeline")[0];if(J){let L=0,N=Number(y.getAttribute("startNumber")||1),U=O(J,"S");for(let Q=0;Q<U.length;Q++){let rt=U[Q];rt.getAttribute("t")!==null&&(L=Number(rt.getAttribute("t")));let ft=Number(rt.getAttribute("d")),ee=Number(rt.getAttribute("r")||0);if(!(ft>0))return[];if(ee<0){let Te=Q+1<U.length?U[Q+1].getAttribute("t"):null,yn=Te!==null?Number(Te):u*v+S;ee=Math.ceil((yn-L)/ft)-1}if(!(ee>=0))return[];for(let Te=0;Te<=ee;Te++)if(V.push({time:(L-S)/v,duration:ft/v,url:C(L,N)}),L+=ft,N++,V.length>xe)return[]}return V}let F=Number(y.getAttribute("duration"))/v,z=Number(y.getAttribute("startNumber")||1);if(!(F>0))return[];let G=0;y.getAttribute("eptDelta")!==null?G=Number(y.getAttribute("eptDelta"))/v:G=(z-1)*F-S/v,G<0&&-G<F||(G=0);let Y=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):z+Math.ceil((u-G)/F)-1;if(!(Y>=z)||Y-z+1>xe)return[];for(let L=z;L<=Y;L++)V.push({time:(L-z)*F+G,duration:F,url:C("",L)});return V}function st(s){for(let r of O(s,"AdaptationSet")){if(r.getAttribute("contentType")!=="video"&&!/^video\//.test(r.getAttribute("mimeType")||""))continue;let u=O(r,"Representation")[0],h=O(r,"SegmentTemplate")[0]||u&&O(u,"SegmentTemplate")[0];if(!h)continue;let p=Number(h.getAttribute("presentationTimeOffset")||0)/Number(h.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function et(s,r){if(s.length===0)return null;let u=/<p\b[^>]*>([\s\S]*?)<\/p>/g,h=0,p=await Ht(s,4,async y=>{if(r!==W)return!0;try{let w=await _e(y.url).catch(()=>_e(y.url)),v;for(u.lastIndex=0;(v=u.exec(w))!==null;)if(v[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return h++,!0}});if(r!==W)throw new Error("superseded");if(h*20>p.length)throw new Error("captions unread");return D.captionBreaks(p,s[0].time,s[0].duration)}async function nt(s,r,u,h,p,y,w){if(s.length===0||s.length>ve||u!==1||!(r>0))return null;let v=r,S=s[0].duration/v,M=D.track(s.length*v,ut,kt),C=async N=>(await Ht(N,1,async Q=>{if(p!==W)return!1;let rt=await $(s[Q].url,r*ut,kt);if(rt===null&&p===W&&(rt=await $(s[Q].url,r*ut,kt)),rt===null)return!1;for(let ft=0;ft<v;ft++)y(Q*v+ft)&&M.add(Q*v+ft,Z(rt,r*ut,ft*ut));return!0})).every(Q=>Q),V=s.map((N,U)=>U).filter(N=>Array.from({length:v},(U,Q)=>N*v+Q).some(y));if(!await C(w?V:V.filter(N=>N%2===0)))throw new Error("thumbnails unread");let J=M.gone();if(J===null)return null;let F=N=>{if(N<0||N>=s.length)return!1;for(let U=N*v;U<(N+1)*v;U++)if(J[U])return!0;return!1};if(!w&&!await C(V.filter(N=>N%2===1&&(F(N-1)||F(N+1)))))throw new Error("thumbnails unread");let z=M.pictures();if(z===null)return null;let G=[];z.each.forEach((N,U)=>{let Q=s[0].time+U*S;Q>=0&&Q<=h&&G.push(N===null?[Q,null,null,!1]:[Q,N[0],N[1],N[2]])});let Y=Math.max(0,S-4);return{breaks:(M.breaks(s[0].time,S)||[]).map(N=>[N[0],N[1]-Y]).filter(N=>N[1]>N[0]),pictures:G,step:S,strong:z.strong}}async function Ut(s,r,u){if(Tt.has(r)){let h=Tt.get(r);Qt=h.breaks,Pt=h.blacks===null?[]:ze(h),vt="known",h.blacks===null&&await Dt(h,u);return}vt="searching";try{let h=new DOMParser().parseFromString(await _e(s),"application/xml").documentElement,p=h?O(h,"Period"):[],y=h?K(h.getAttribute("mediaPresentationDuration")):NaN;if(h&&(h.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!h||p.length!==1){u===W&&(vt="not a recording");return}let w=H(p[0],H(h,s)),v=null,S=null,M=!1;for(let z of O(p[0],"AdaptationSet")){let G=O(z,"Representation")[0],Y=z.getAttribute("mimeType")||G&&G.getAttribute("mimeType")||"",L=z.getAttribute("contentType")||Y.split("/")[0];if(L==="text"&&v===null)v=await et(it(z,w,y),u);else if(L==="image"&&!M){M=!0;let N=O(z,"EssentialProperty").concat(G?O(G,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],U=/^(\d+)x(\d+)$/.exec(N&&N.getAttribute("value")||"");U&&(S=await nt(it(z,w,y),Number(U[1]),Number(U[2]),y,u,()=>!0,ce))}if(u!==W)return}let C=M?null:Ue;if(C!==null){let z=st(p[0]),G=C.urls.map((Y,L)=>({time:L*C.across*C.interval-z,duration:C.across*C.interval,url:Y}));if(S=await nt(G,C.across,1,y,u,Y=>Y>=C.first&&Y<=C.last,!0),u!==W)return}let V=S===null?null:S.breaks,J=D.combine(v,V).filter(z=>z[0]>0&&z[1]<y),F={breaks:J,blacks:null,pictures:S&&S.pictures,step:S&&S.step,strong:!!S&&S.strong,period:p[0],base:w,total:y};if(Tt.set(r,F),Tt.size>20&&Tt.delete(Tt.keys().next().value),u!==W)return;Qt=J,vt="found "+J.length+" (captions "+(v===null?"none":v.length)+", logo "+(V===null?"none":V.length)+(C!==null?" from sheets":"")+")",await Dt(F,u)}catch(h){u===W&&(vt="error: "+String(h&&h.message).slice(0,40),setTimeout(()=>{u===W&&/^error/.test(vt)&&(qt={url:s,name:r,mine:u})},ri*2**Math.min(De++,12)))}}async function Dt(s,r){let u=s.breaks.concat(ce&&s.pictures!==null?D.away(s.pictures,ai):[]);if(u.length===0){s.blacks=[];return}let h=await nn(s.period,s.base,s.total,u,r);h!==null&&(s.blacks=h,r===W&&(Pt=ze(s),wt+=", breaks "+Pt.length+" (placed "+Pt.filter(p=>p.to!==void 0).length+")"))}function ze(s){return D.recordingSeparated(s.blacks,s.breaks,s.pictures,s.step,s.strong,ce)}async function nn(s,r,u,h,p){let y=[];di(s).forEach((F,z)=>{for(let G of it(F.set,H(F.rep,H(F.set,r)),u,F.rep))y.push({time:G.time,duration:G.duration,url:G.url,height:z})});let w=new Map,v=D.SEP_WIDE_GAP_S,S=h.map(F=>[Math.max(0,F[0]-v),Math.min(u,F[1]+v)]),M=()=>{let F=[];return w.forEach(z=>{typeof z!="string"&&F.push(...z)}),F};for(;;){let F=[];y.forEach((G,Y)=>{!w.has(Y)&&(!d||G.height===$t)&&S.some(L=>G.time+G.duration>L[0]&&G.time<L[1])&&F.push(Y)});for(let G=0;G<ht&&F.length>0;G++){let Y=await Ht(F,d?ti:Ze,N=>p===W?Mi(y[N]):"stopped");if(p!==W)return null;let L=await Ri(F.map(N=>y[N]),Y);if(p!==W)return null;if(L){d=!0,F=F.filter(N=>y[N].height===$t),G=-1;continue}F.forEach((N,U)=>w.set(N,Y[U])),F=F.filter((N,U)=>typeof Y[U]=="string")}let z=Ii(S,M(),0,u);if(z.every((G,Y)=>G[0]===S[Y][0]&&G[1]===S[Y][1]))break;S=z}let C=Array.from(w.entries()).filter(([F])=>!d||y[F].height===$t);if(C.length===0)return null;let V=C.filter(([,F])=>typeof F=="string").length,J=M();return wt="segments "+C.length+(d?" whole "+$t+"p":"")+", blacks "+J.length+(V>0?", failed "+V:""),V*oi>C.length?null:D.separatedBreaks(J)}function Ii(s,r,u,h){let p=D.SEP_WIDE_GAP_S,y=w=>r.some(v=>v>w-p&&v<w+p);return s.map(w=>[w[0]>u&&y(w[0])?Math.max(u,w[0]-p):w[0],w[1]<h&&y(w[1])?Math.min(h,w[1]+p):w[1]])}function sn(s,r,u,h,p){let y=D.SEP_WIDE_GAP_S,w=s.slice();h?w.push([u-Nt,u+y]):r===null&&!p&&w.push([u-Nt,u+Nt]);for(let S of r||[])w.some(M=>S>=M[0]&&S<=M[1])||w.push([S-y,S+y]);w.sort((S,M)=>S[0]-M[0]);let v=[];for(let S of w){let M=v[v.length-1];M&&S[0]<=M[1]?M[1]=Math.max(M[1],S[1]):v.push([S[0],S[1]])}return v.filter(S=>S[1]>=u-2*Nt)}async function rn(s){try{let r=new DOMParser().parseFromString(await _e(Et),"application/xml").documentElement;if(!r||s!==W)return;let u=Date.parse(r.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){Jt="no start time";return}let h=O(r,"Period"),p=h.map(v=>K(v.getAttribute("start"))),y=null,w=h.map((v,S)=>{let M=isFinite(p[S])?u+p[S]:y!==null?y:u,C=K(v.getAttribute("duration")),V=isFinite(C)?M+C:S+1<p.length&&isFinite(p[S+1])?u+p[S+1]:null,J=O(v,"EventStream").filter(z=>(z.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),F=[];for(let z of J){let G=Number(z.getAttribute("timescale")||1),Y=Number(z.getAttribute("presentationTimeOffset")||0);for(let L of O(z,"Event")){let N=D.opens(new XMLSerializer().serializeToString(L));if(N===null)continue;let U=Number(L.getAttribute("duration")||0)/G;F.push({at:M+(Number(L.getAttribute("presentationTime")||0)-Y)/G,duration:U>0?U:null,opens:N})}}return y=V,{start:M,end:V,marks:F,signalled:J.length>0}});Gt=D.markedBreaks(w),Jt="periods "+h.length+", breaks "+Gt.length,Lt&&(Vt=on(r,u),T=an(r,u,Vt),Pe=Date.now()/1e3,A=A.filter(v=>{let S=T.get(v.name);return S&&$i(S,v.sizes),!S}))}catch(r){s===W&&(Jt="error: "+String(r&&r.message).slice(0,40))}}function on(s,r){let u=[],h=Date.now()/1e3,p=H(s,Et);for(let y of O(s,"Period")){let w=r+(K(y.getAttribute("start"))||0);di(y).forEach((v,S)=>{let M=O(v.set,"SegmentTemplate")[0]||O(v.rep,"SegmentTemplate")[0];if(!M||!O(M,"SegmentTimeline")[0])return;let C=H(v.rep,H(v.set,H(y,p)));for(let V of it(v.set,C,h-w,v.rep)){let J=w+V.time;u.push({time:J,duration:V.duration,url:V.url,height:S,key:S+" "+J})}})}return u}function an(s,r,u){let h=new Map(u.map(w=>[ci(w.url),w])),p=Date.now()/1e3,y=H(s,Et);for(let w of O(s,"Period")){let v=r+(K(w.getAttribute("start"))||0),S=new Set(Array.from(di(w).values()).map(M=>M.rep));for(let M of O(w,"AdaptationSet"))if(!(M.getAttribute("contentType")!=="video"&&!/^video\//.test(M.getAttribute("mimeType")||"")))for(let C of O(M,"Representation")){let V=Number(C.getAttribute("height")||M.getAttribute("height"));if(!D.PLAYED[V]||S.has(C))continue;let J=O(M,"SegmentTemplate")[0]||O(C,"SegmentTemplate")[0];if(!J||!O(J,"SegmentTimeline")[0])continue;let F=H(C,H(M,H(w,y)));for(let z of it(M,F,p-v,C))h.set(ci(z.url),{time:v+z.time,duration:z.duration,height:V})}}return h}function ci(s){let r=te(s);return r.slice(r.lastIndexOf("/")+1)}function di(s){let r=new Map;for(let u of O(s,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let h of O(u,"Representation")){let p=Number(h.getAttribute("bandwidth")),y=Number(h.getAttribute("height")||u.getAttribute("height"));if(!(p>0)||!D.BLACKS[y])continue;let w=r.get(y);(!w||p<Number(w.rep.getAttribute("bandwidth")))&&r.set(y,{set:u,rep:h})}return r}async function je(s,r){let u=new AbortController,h=setTimeout(()=>u.abort(),we);try{let p={credentials:"omit",signal:u.signal};r!==null&&(p.headers={Range:"bytes=0-"+(r-1)});let y=await fetch(s,p);if(!y.ok)return"http "+y.status;let w=new Uint8Array(await y.arrayBuffer());return r!==null&&w.length>r?w.subarray(0,r):w}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(h)}}async function Mi(s){let r=await je(s.url,d?null:Je);if(typeof r=="string")return r;let u=D.moofEnd(r);if(u===null)return"no header";if(u>r.length&&(r=await je(s.url,u)),typeof r=="string")return r;let h=D.frameSizes(r);return h===null||h.length===0?"no frames":D.separatorEnds(h,s.time,s.duration/h.length,D.BLACKS[s.height])}async function Ri(s,r){if(d||s.length===0||!r.every(y=>y==="TypeError"))return!1;let u=s.filter(y=>y.height===$t).pop(),h=u?await je(u.url,null):"none",p=typeof h=="string"?h:await je(u.url,Je);return typeof h!="string"&&p==="TypeError"}function ln(s){if(s===void 0)return!1;let r=s.times-ht;return r<0||r<si&&Date.now()/1e3-s.at>=ni*2**r}function cn(s,r){try{if(!Lt||!r)return;let u=D.frameSizes(r instanceof Uint8Array?r:new Uint8Array(r));if(u===null||u.length===0)return;let h=ci(s),p=T.get(h);p?$i(p,u):(A.push({name:h,sizes:u}),A.length>ii&&A.shift())}catch{}}function $i(s,r){for(let p of D.separatorEnds(r,s.time,s.duration/r.length,D.PLAYED[s.height]))m.push(p);let u=[];for(let p of x.concat([[s.time,s.time+s.duration]]).sort((y,w)=>y[0]-w[0])){let y=u[u.length-1];y&&p[0]<=y[1]+.1?y[1]=Math.max(y[1],p[1]):u.push([p[0],p[1]])}P=s.time,R++;let h=P-2*Nt;m=m.filter(p=>p>=h),x=u.filter(p=>p[1]>=h).map(p=>[Math.max(p[0],h),p[1]])}async function dn(s,r,u,h,p){let y=s-Nt,v=Vt.reduce((L,N)=>Math.max(L,N.time+N.duration),-1/0)+(Date.now()/1e3-Pe)-be,S=Math.min(r-le,v,s+Nt),M=u,C=j===null||s<j-jt||s>j+(M-X)+jt,V=x.some(L=>L[0]<=s&&L[1]>=s+Ci),J=h.some(L=>L[0]<=s-ei&&L[1]>=s-ei),F=C&&(j===null||!(V&&J));j=s,X=M,F&&(fe=M),I=sn(I,V?m:null,s,F,M-fe<zt);let z=()=>{let L=[];for(let N of St.values())for(let U of N.ends)L.push(U);return L},G=new Set;for(;;){let L=Vt.filter(U=>(!d||U.height===$t)&&U.time+U.duration>y&&U.time<S&&!G.has(U.key)&&I.some(Q=>U.time+U.duration>Q[0]&&U.time<Q[1])&&(!St.has(U.key)||ln(l.get(U.key))));if(L.forEach(U=>G.add(U.key)),L.length>0){let U=await Ht(L,d?ti:Ze,Mi);if(p!==W)return;let Q=await Ri(L,U);if(p!==W)return;if(Q){d=!0,_+=L.length,a="TypeError",wt="segments "+St.size+", whole "+$t+"p next, failed "+_+" ("+a+")";return}L.forEach((rt,ft)=>{let ee=typeof U[ft]=="string";ee?(l.set(rt.key,{times:(l.has(rt.key)?l.get(rt.key).times:0)+1,at:Date.now()/1e3}),_++,a=U[ft]):l.delete(rt.key),St.set(rt.key,{time:rt.time,ends:ee?[]:U[ft]})})}let N=Ii(I,z(),y,S);if(N.every((U,Q)=>U[0]===I[Q][0]&&U[1]===I[Q][1]))break;I=N}for(let L of Array.from(St.keys()))St.get(L).time>=s-2*Nt||(St.delete(L),l.delete(L));let Y=z();g=D.separatedBreaks(Y),wt="segments "+St.size+(d?" whole "+$t+"p":"")+", blacks "+Y.length+", breaks "+g.length+(_>0?", failed "+_+" ("+a+")":"")+(R>0?", played "+R:"")}async function hi(s,r,u){let h=[];for(let v=s;v<=r;v+=4)(!pt.has(v)||gt.has(v)&&gt.get(v)<ht)&&h.push(v);if(h.length===0)return;let p=ot,y=_t,w=await Ht(h,4,async v=>{if(u!==W)return null;let S=await $(y+"/"+v,ut,kt);if(S===null)return null;let M=Z(S,ut,0);return[D.score(p,M),p.lower?D.score(p.lower,M):null]});u!==W||p!==ot||h.forEach((v,S)=>{w[S]===null?gt.set(v,(gt.get(v)||0)+1):gt.delete(v),pt.set(v,w[S]===null?p.usual:w[S][0]),p.lower&&Ct.set(v,w[S]===null?p.lower.usual:w[S][1])})}async function Ni(s,r){let u=_t;return(await Ht(s,4,async h=>{if(r!==W)return null;let p=await $(u+"/"+h,ut,kt);return p===null?null:Z(p,ut,0)})).filter(h=>h!==null)}function Oi(s){if(s.length===0)return null;let r=D.track(s.length,ut,kt);return s.forEach((u,h)=>r.add(h,u)),r.logo()}async function hn(s,r,u){let h=[];for(let v=s-1200;v<=Math.min(r,s+1200);v+=28)h.push(v);let p=await Ni(h,u);if(u!==W)return;if(p.length===0){Li(s);return}let y=Oi(p);y!==null&&y.channel&&ke.set(_t,D.alone(y));let w=null;if(y===null){let v=ke.get(_t);if(v&&D.seenIn(v,p,.4))w=v;else if(Ee!==_t){let S=await un(s,u);if(u!==W)return;S!==null&&(ke.set(_t,S),D.seenIn(S,p,.4)&&(w=S))}}he=s,ot=w||y,pt=new Map,Ct=new Map,gt=new Map,de=ot===null?"none in "+p.length+" pictures":"strength "+Math.round(ot.strength)+(ot.lower?", lower one "+Math.round(ot.lower.strength):"")+(w!==null?", kept":""),ot===null?Li(s):Zt=0}function Li(s){he=s-900+Math.min(900,120*2**Zt),120*2**Zt<900&&Zt++}async function un(s,r){let u=null;for(let h=0;h<3;h++){let p=s-1200-h*2*1200,y=[];for(let S=p-2*1200;S<p;S+=28)y.push(S);let w=await Ni(y,r);if(r!==W)return null;if(w.length===0){if(h===0)return null;break}let v=Oi(w);if(v!==null&&v.channel){u=D.alone(v);break}}return Ee=_t,u}function Ui(s){let r=s;for(;pt.has(r-4);)r-=4;let u=[],h=[];for(let y=r;pt.has(y);y+=4)u.push(pt.get(y)),ot.lower&&h.push(Ct.has(y)?Ct.get(y):ot.lower.usual);let p=u.map(()=>!0);return{first:r,gone:D.gone(u,ot.usual,p),lowerGone:ot.lower?D.gone(h,ot.lower.usual,p):null}}async function pn(s,r,u){let h=Math.floor(s/4)*4,p=Math.floor((r-12)/4)*4;if(h>p)return;let y=Math.abs(h-he),w=At.some(S=>S[0]<=h&&h<=S[1])&&y<=900+D.LOGO_MAX_S;if(y>900&&!w&&await hn(h,p,u),ot===null||u!==W)return;await hi(h-64,Math.min(p,h+88),u);for(let S=0;S<4;S++){if(u!==W||!pt.has(h))return;let M=Ui(h),C=M.gone.length,V=M.first+C*4,J=D.runs(D.solid(M.gone),D.BRIDGE).concat(M.lowerGone?D.runs(D.solid(M.lowerGone),D.BRIDGE):[]),F=J.some(Y=>Y[1]+D.AROUND>=C&&(C-Y[0])*4<=yt),z=(h-M.first)/4,G=J.some(Y=>Y[0]<D.AROUND&&Y[1]>=z&&(Y[1]+1)*4<=yt);if(F&&V<=p)await hi(V,Math.min(p,V+120),u);else if(G&&M.first>h-yt)await hi(M.first-120,M.first-4,u);else break}if(u!==W||ot===null||!pt.has(h))return;let v=Ui(h);At=D.logoBreaks(v.gone,v.first,4,v.lowerGone);for(let S of Array.from(pt.keys()))S<h-bt&&pt.delete(S);for(let S of Array.from(Ct.keys()))S<h-bt&&Ct.delete(S);for(let S of Array.from(gt.keys()))S<h-bt&&gt.delete(S)}function ui(){let s=f.liveRange(),r=f.currentTime();if(!s||typeof r!="number"||!isFinite(r)||!isFinite(s.end))return null;let u=f.absoluteTime(r),h=f.absoluteTime(s.end),p=Date.now()/1e3;return typeof u!="number"||typeof h!="number"||!(u>p-86400&&u<p+600)||!(h>=u)?null:{at:u,end:h,wall:p}}async function fn(s){if(ue!==s){ue=s;try{let r=ui(),u=Mt;if(Mt=x,r===null)return;let h=r.end-r.at>60;if((h||Lt)&&Date.now()-Se>=Oe&&Et&&(Se=Date.now(),await rn(s)),!h)return;Lt&&s===W&&await dn(r.at,r.end,r.wall,u,s),_t!==null&&s===W&&await pn(r.at,r.end,s)}catch(r){de="error: "+String(r&&r.message).slice(0,40)}finally{ue===s&&(ue=0)}}}function _n(){let s=null;try{let r=f.state();if(Yt!==null&&(r==="playing"||r==="paused")){let u=f.currentTime();if(qt!==null&&r==="playing"){let p=qt;qt=null,p.mine===W&&Ut(p.url,p.name,p.mine)}let h=p=>[p[0],p[1]-32];if(Xt){if(!f.joining()){let p=ui();if(p!==null){let y=C=>p.at>=C[0]&&p.at<C[1]-1&&C[1]<=p.end-2,w=At.map(C=>[D.offeredFrom(C,g),D.reachSeparated(h(C),g)[1]]),v=g.filter(y)[0],S=w.filter(C=>C[1]<=p.end-2),M=Gt.filter(y)[0]||v&&[v[0],D.askedEnd(v,S)]||w.filter(y)[0];if(M){let C=f.mediaTime(M[1]);typeof C=="number"&&isFinite(C)&&C>u&&(s=C)}}Date.now()-Fe>=Le&&(Fe=Date.now(),fn(W))}}else{let p=C=>u>=C[0]&&u<C[1]-1,y=Pt.map(C=>C.to===void 0?C:Object.assign([C.from,C.to],{first:C.first,placed:!0})),w=C=>[C[0],y.filter(V=>V.placed&&V[0]<C[1]&&V[1]>C[0]).reduce((V,J)=>Math.min(V,J[1]),C[1])],v=y.filter(p)[0],S=Qt.map(C=>w([D.offeredFrom(C,y),D.reachSeparated(h(C),y)[1]])),M=v?[v[0],v.placed?v[1]:D.askedEnd(v,S)]:S.filter(p)[0];M&&(s=M[1])}}}catch{s=null}It=s,pe=f.show(It!==null)}function gn(){if(It===null||!pe)return!1;let s=It;return It=null,pe=f.show(!1),f.seek(s),!0}function mn(){let s={live:Xt,offered:It!==null,skip_to:It};if(Xt){s.marked=Jt,s.logo=_t===null?"no pictures":de,s.found=At.length,Lt&&(s.separators=wt);try{let r=ui();s.clock=r===null?"none":Math.round(Date.now()/1e3-r.end)+" s behind at the live point"}catch{s.clock="error"}}else s.recording=vt,s.breaks=Qt.map(r=>[Math.round(r[0]),Math.round(r[1])]),s.separators=wt,s.separated=Pt.map(r=>[Math.round(r[0]),Math.round(r[1])]),s.placed=Pt.filter(r=>r.to!==void 0).map(r=>[Math.round(r.from),Math.round(r.to)]);return s}return{load:Be,tick:_n,skip:gn,report:mn,played:cn}}var en="0.1.22";function In(){let f=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(f),e=/wv|WebView/i.test(f)||window.navigator.standalone===!0;return t||e}var Mn={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function tn(f){if(!f)return"Inconnu";let t=f.toLowerCase();return Mn[t]||f.toUpperCase()}function Qe(f){let t=f.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let i=e,n=e.length%4;n&&(i+="=".repeat(4-n));let o=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(o)}catch{return null}}var Ai=class extends ae{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Qi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=In(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${en}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(i=>this._parseChannel(i)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(i&&i.children){let n=i.children.filter(o=>o.media_content_id.startsWith("cast:")).map(o=>({mediaContentId:o.media_content_id,title:o.title}));this._castTargets=n,this._isMobile&&n.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=n[0].mediaContentId),console.log(`[Molotov Panel] Found ${n.length} cast targets`)}}catch(i){console.error("[Molotov Panel] Failed to fetch cast targets:",i),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});i&&i.children?(this._recordings=i.children.map(n=>{let o=Qe(n.media_content_id);return{mediaContentId:n.media_content_id,title:n.title,thumbnail:n.thumbnail,description:o?.desc||null,isFolder:!!o?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(i){console.error("[Molotov Panel] Failed to load recordings:",i),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(i=>i.isFolder);e.length>0&&(await Promise.all(e.map(i=>this._fetchRecordingEpisodes(i))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let i=new Map;for(let o of e.children){if(!o.media_content_id.startsWith("tonight_program:"))continue;let c=o.media_content_id.split(":");if(c.length<6)continue;let b=c[1],E=decodeURIComponent(c[2]),B=decodeURIComponent(c[3]),tt=parseInt(c[4])*1e3,q=parseInt(c[5])*1e3,lt=c.length>6?decodeURIComponent(c.slice(6).join(":")):"",at=o.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let ct=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ct&&(at=ct[1]);let dt={mediaContentId:o.media_content_id,title:at,thumbnail:o.thumbnail,start:tt,end:q,description:lt};i.has(b)||i.set(b,{id:b,name:E,thumbnail:B,programs:[]}),i.get(b).programs.push(dt)}let n=Array.from(i.values());for(let o of n)o.programs.sort((c,b)=>c.start-b.start);this._tonightChannels=n,console.log(`[Molotov Panel] Loaded tonight EPG for ${n.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedRecordings[i]){this._expandedRecordings={...this._expandedRecordings,[i]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[i]||await this._fetchRecordingEpisodes(e);let n=this._recordingEpisodes[i]||[];if(n.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(n.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(n[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[i]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=t.mediaContentId;i.startsWith("recording:")&&(i=i.substring(10));let n=this._buildPlayMediaId(`replay:${i}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"recording"});if(n&&n.children){let o=this._parseEpisodeChildren(n.children);this._recordingEpisodes={...this._recordingEpisodes,[i]:o},console.log(`[Molotov Panel] Found ${o.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch recording episodes:",n),this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording episode failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let i=e[1],n=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return n?`cast:${i}:${n}:${t}`:`cast:${i}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let i=Qe(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:i?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[i,n]=e.split("|"),o=null;if(n)try{let at=n,ct=n.length%4;ct&&(at+="=".repeat(4-ct)),o=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let c=i.split(":"),b,E,B;c[0]==="program"?(b=c[1],E=c[2]?parseInt(c[2])*1e3:null,B=c[3]?parseInt(c[3])*1e3:null):c[0]==="live"&&(b=c[1]);let tt=t.title.split(" - "),q=tt[0],lt=tt.slice(1).join(" - ")||"Direct";return{id:b,name:q,thumbnail:t.thumbnail,mediaContentId:i,currentProgram:{title:lt,description:o,start:E,end:B},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let i=e.id;if(this._expandedChannels[i]){this._expandedChannels={...this._expandedChannels,[i]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[i]:!0},this._channelPrograms[i]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let i=t.id;this._loadingPrograms={...this._loadingPrograms,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${i}`,media_content_type:"channel"});if(n&&n.children){let o=n.children.filter(c=>c.media_content_id.startsWith("replay:")).map(c=>this._parseReplayItem(c,t));this._channelPrograms={...this._channelPrograms,[i]:o}}}catch(n){console.error("[Molotov Panel] Failed to fetch channel replays:",n),this._channelPrograms={...this._channelPrograms,[i]:[]}}this._loadingPrograms={...this._loadingPrograms,[i]:!1},this.requestUpdate()}_parseReplayItem(t,e){let i=Qe(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:i?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play replay failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let i=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(i!==this._searchToken)return;if(n&&n.children){let o=n.children.filter(b=>b.media_content_id.startsWith("search_result:")).map(b=>this._parseSearchResult(b)),c=await this._filterResultsWithEpisodes(o,e,i);if(i!==this._searchToken)return;this._searchResults=c,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(n){if(i!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",n),this._searchResults=[]}i===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,i){let n=t.map(async c=>{try{let b=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:c.mediaContentId,media_content_type:"search_result"});if(b&&b.children){let E=this._parseEpisodeChildren(b.children);if(E.length>0)return(i===void 0||i===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[c.mediaContentId]:E}),c}return null}catch(b){return console.error(`[Molotov Panel] Failed to check episodes for "${c.title}":`,b),null}});return(await Promise.all(n)).filter(c=>c!==null)}_parseSearchResult(t){let e=Qe(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedResults[i]){this._expandedResults={...this._expandedResults,[i]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[i]:!0},this._resultEpisodes[i]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"search_result"});if(n&&n.children){let o=this._parseEpisodeChildren(n.children);this._resultEpisodes={...this._resultEpisodes,[i]:o},console.log(`[Molotov Panel] Found ${o.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch episodes:",n),this._resultEpisodes={...this._resultEpisodes,[i]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[i]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,i,n){for(let o of Object.values(i)){let c=o.findIndex(b=>b.mediaContentId===t.mediaContentId);if(c!==-1){this._episodePlaylist=o,this._episodeIndex=c,this._episodeParentTitle=e,this._episodeIsRecording=n;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play episode failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],n=(e.attributes.local_streams||{})[this._sessionId];if(n&&n.url&&this._localPlaybackInitiated){let o=n.url,c=n.drm,b=n.selected_track;if(!this._playing||this._currentStreamUrl!==o){this._currentStreamUrl=o,this._streamData={url:o,drm:c,selectedTrack:b,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:n.live_thumbnails_url,recording:n.recording,separated_breaks:n.separated_breaks,placed_breaks:n.placed_breaks,sheets:n.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let E=this._selectedChannel;E?.currentProgram?.start&&E?.currentProgram?.end?(this._isLive=!0,this._programStart=E.currentProgram.start,this._programEnd=E.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let o=e.attributes.active_casts,c=e.attributes.cast_target;this._activeCasts=o,this._focusedCastHost=c||null;let b=c?o[c]?.skip_to:null;this._castSkipTo=typeof b=="number"?b:null,(!this._castPlaying||this._castTarget!==c)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=c,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",c,"total casts:",Object.keys(o).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let i=this._streamData.drm;i&&i.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:i.license_url,httpRequestHeaders:i.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Zi(this._adSkipEnv(t,e));let n=this._streamData.selectedTrack,o="fr";n?.track_audio&&(o=n.track_audio),e.setInitialMediaSettingsFor("audio",{lang:o}),n?.track_text&&e.setInitialMediaSettingsFor("text",{lang:n.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,c=>{let b=c.error?.message||c.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",b),this._playerError=b,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,n),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,c=>{this._player===e&&this._adSkip&&c.request&&c.request.mediaType==="video"&&c.response&&this._adSkip.played(c.request.url,c.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let i=()=>{try{let n=e.timeAsUTC();return typeof n=="number"&&isFinite(n)?n:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:n=>{let o=i();return o===null?null:o+(n-t.currentTime)},mediaTime:n=>{let o=i();return o===null?null:t.currentTime+(n-o)},show:n=>(this._adOffer!==n&&(this._adOffer=n,this.requestUpdate()),n),seek:n=>{t.currentTime=n}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((o,c)=>({index:c,lang:o.lang,label:tn(o.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(o=>o.index===e.index));let i=this._player.getTracksFor("text")||[];if(this._textTracks=i.map((o,c)=>({index:c,lang:o.lang,label:tn(o.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let o=this._player.getCurrentTrackFor("text");o&&(this._selectedTextIndex=i.findIndex(c=>c.index===o.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let i=t.getTracksFor("audio");if(!i||i.length===0)return;let o=t.getCurrentTrackFor("audio")?.lang||"",c="fr";if(e?.track_audio&&(c=e.track_audio),o!==c&&o!=="fra"&&o!=="fre"){let b=i.find(E=>E.lang===c||E.lang==="fra"||E.lang==="fre");!b&&(o==="en"||o==="eng"||o==="qaa")&&(b=i.find(E=>E.lang!=="en"&&E.lang!=="eng"&&E.lang!=="qaa")),b&&(console.log("[Molotov Panel] Switching audio to:",b.lang),t.setCurrentTrack(b))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let i=document.createElement("script");i.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",i.crossOrigin="anonymous",i.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},i.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(i)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let i=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,i))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let i=t.currentTarget.getBoundingClientRect(),n=(t.clientX-i.left)/i.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let c=this._player.duration(),b=n*c;this._player.seek(b)}}else if(this._duration){let o=this.shadowRoot.querySelector("video");o&&(o.currentTime=n*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let i=this.shadowRoot.querySelector("video");i&&(i.volume=e,i.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Math.floor(t%60);return e>0?`${e}:${i.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`:`${i}:${n.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let i=t-this._programStart;return Math.min(100,Math.max(0,i/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,i=this._castPlaying&&!this._castMinimized,n=!e&&!i;return k`
      ${t?k`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${i?this._renderCastPlayer():""}
      ${n?this._renderChannelList():""}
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
    `}_renderTonightProgram(t,e){let i=this._formatClockTime(t.start),n=this._formatClockTime(t.end),o=Date.now(),c=t.start<=o&&t.end>o,b=t.end<=o;return k`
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
            ${i} - ${n}
            ${c?k`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?k`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let i=this._getEntityId();if(!i)return;this._episodePlaylist=[],this._episodeIndex=-1;let n=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let o=Date.now();this._isLive=t.start<=o&&t.end>o,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let c=this._buildPlayMediaId(n);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:c,media_content_type:"video"})}catch(c){console.error("[Molotov Panel] Play tonight program failed:",c),this._playerError=c.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,i=this._expandedRecordings[e],n=this._recordingEpisodes[e]||[],o=this._loadingRecordingEpisodes[e],c=this._recordingEpisodes[e]!==void 0,b=!t.isFolder||c&&n.length<=1;return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${E=>this._toggleRecordingExpand(E,t)}
          @keydown=${E=>this._activateOnKey(E,()=>this._toggleRecordingExpand(E,t))}
        >
          ${b?k`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:k`<ha-icon
                class="expand-icon ${i?"expanded":""}"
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
        ${i?k`
              <div class="episodes-list">
                ${o?k`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(E=>k`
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,i=this._expandedResults[e],n=this._resultEpisodes[e]||[],o=this._loadingEpisodes[e];return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${c=>this._toggleResultExpand(c,t)}
          @keydown=${c=>this._activateOnKey(c,()=>this._toggleResultExpand(c,t))}
        >
          <ha-icon
            class="expand-icon ${i?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?k`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${c=>c.target.style.display=""} @error=${c=>c.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?k`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${i?k`
              <div class="episodes-list">
                ${o?k`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(c=>k`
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
    `}_renderChannelItem(t){let e=t.currentProgram,i=e?.start?this._formatClockTime(e.start):"",n=e?.end?this._formatClockTime(e.end):"",o=i&&n?`${i} - ${n}`:"",c=this._expandedChannels[t.id],b=this._channelPrograms[t.id]||[],E=this._loadingPrograms[t.id];return k`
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
                ${o?k`<span class="program-time">(${o})</span>`:""}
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",i=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return k`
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
                                  ${this._audioTracks.map(n=>k`
                                      <div
                                        class="track-menu-item ${this._selectedAudioIndex===n.index?"selected":""}"
                                        @click=${()=>this._selectAudioTrack(n.index)}
                                      >
                                        ${n.label}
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
                            <span style="font-size: 11px; margin-left: 2px;">${i}</span>
                          </button>
                          ${this._showTextMenu?k`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(n=>k`
                                      <div
                                        class="track-menu-item ${this._selectedTextIndex===n.index?"selected":""}"
                                        @click=${()=>this._selectTextTrack(n.index)}
                                      >
                                        ${n.label}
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
        ${t.map(([e,i])=>{let n=e===this._focusedCastHost,o=i.title||e,c=i.state==="playing";return k`
            <div
              class="cast-chip ${n?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${b=>this._activateOnKey(b,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${c?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${o}</span>
              <span class="chip-stop" @click=${b=>this._stopSpecificCast(b,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let i=this._activeCasts[t];if(!i)return;let n=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:n}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=i.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(o){console.error("[Molotov Panel] Focus cast failed:",o)}}async _stopSpecificCast(t,e){t.stopPropagation();let i=this._getEntityId();if(!i||!this._activeCasts[e])return;let o=e;try{await this.hass.callService("media_player","select_source",{entity_id:i,source:o}),await new Promise(c=>setTimeout(c,200)),await this.hass.callService("media_player","media_stop",{entity_id:i}),console.log("[Molotov Panel] Stopped cast:",e)}catch(c){console.error("[Molotov Panel] Stop specific cast failed:",c)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(i){console.error("[Molotov Panel] Cast seek failed:",i)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let n=t.currentTarget.getBoundingClientRect(),c=(t.clientX-n.left)/n.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:c}),this._setCastPosition(c)}catch(b){console.error("[Molotov Panel] Seek failed:",b)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let i=parseFloat(t.target.value);this._volume=i;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:i})}catch(n){console.error("[Molotov Panel] Volume change failed:",n)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",Ai);console.log(`[Molotov Panel] Registered - v${en}`);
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
