var ri=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ee=(p,t,e=null)=>{for(;t!==e;){let i=t.nextSibling;p.removeChild(t),t=i}};var St=`{{lit-${String(Math.random()).slice(2)}}}`,oi=`<!--${St}-->`,Ri=new RegExp(`${St}|${oi}`),ue="$lit$",ie=class{constructor(t,e){this.parts=[],this.element=e;let i=[],n=[],s=document.createTreeWalker(e.content,133,null,!1),l=0,y=-1,E=0,{strings:L,values:{length:J}}=t;for(;E<J;){let F=s.nextNode();if(F===null){s.currentNode=n.pop();continue}if(y++,F.nodeType===1){if(F.hasAttributes()){let lt=F.attributes,{length:at}=lt,ct=0;for(let dt=0;dt<at;dt++)$i(lt[dt].name,ue)&&ct++;for(;ct-- >0;){let dt=L[E],Ut=Ue.exec(dt)[2],mt=Ut.toLowerCase()+ue,yt=F.getAttribute(mt);F.removeAttribute(mt);let ht=yt.split(Ri);this.parts.push({type:"attribute",index:y,name:Ut,strings:ht}),E+=ht.length-1}}F.tagName==="TEMPLATE"&&(n.push(F),s.currentNode=F.content)}else if(F.nodeType===3){let lt=F.data;if(lt.indexOf(St)>=0){let at=F.parentNode,ct=lt.split(Ri),dt=ct.length-1;for(let Ut=0;Ut<dt;Ut++){let mt,yt=ct[Ut];if(yt==="")mt=Tt();else{let ht=Ue.exec(yt);ht!==null&&$i(ht[2],ue)&&(yt=yt.slice(0,ht.index)+ht[1]+ht[2].slice(0,-ue.length)+ht[3]),mt=document.createTextNode(yt)}at.insertBefore(mt,F),this.parts.push({type:"node",index:++y})}ct[dt]===""?(at.insertBefore(Tt(),F),i.push(F)):F.data=ct[dt],E+=dt}}else if(F.nodeType===8)if(F.data===St){let lt=F.parentNode;(F.previousSibling===null||y===l)&&(y++,lt.insertBefore(Tt(),F)),l=y,this.parts.push({type:"node",index:y}),F.nextSibling===null?F.data="":(i.push(F),y--),E++}else{let lt=-1;for(;(lt=F.data.indexOf(St,lt+1))!==-1;)this.parts.push({type:"node",index:-1}),E++}}for(let F of i)F.parentNode.removeChild(F)}},$i=(p,t)=>{let e=p.length-t.length;return e>=0&&p.slice(e)===t},Ee=p=>p.index!==-1,Tt=()=>document.createComment(""),Ue=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ai=133;function li(p,t){let{element:{content:e},parts:i}=p,n=document.createTreeWalker(e,ai,null,!1),s=Pe(i),l=i[s],y=-1,E=0,L=[],J=null;for(;n.nextNode();){y++;let F=n.currentNode;for(F.previousSibling===J&&(J=null),t.has(F)&&(L.push(F),J===null&&(J=F)),J!==null&&E++;l!==void 0&&l.index===y;)l.index=J!==null?-1:l.index-E,s=Pe(i,s),l=i[s]}L.forEach(F=>F.parentNode.removeChild(F))}var gn=p=>{let t=p.nodeType===11?0:1,e=document.createTreeWalker(p,ai,null,!1);for(;e.nextNode();)t++;return t},Pe=(p,t=-1)=>{for(let e=t+1;e<p.length;e++){let i=p[e];if(Ee(i))return e}return-1};function Ni(p,t,e=null){let{element:{content:i},parts:n}=p;if(e==null){i.appendChild(t);return}let s=document.createTreeWalker(i,ai,null,!1),l=Pe(n),y=0,E=-1;for(;s.nextNode();)for(E++,s.currentNode===e&&(y=gn(t),e.parentNode.insertBefore(t,e));l!==-1&&n[l].index===E;){if(y>0){for(;l!==-1;)n[l].index+=y,l=Pe(n,l);return}l=Pe(n,l)}}var mn=new WeakMap;var ne=p=>typeof p=="function"&&mn.has(p);var gt={},De={};var Vt=class{constructor(t,e,i){this.__parts=[],this.template=t,this.processor=e,this.options=i}update(t){let e=0;for(let i of this.__parts)i!==void 0&&i.setValue(t[e]),e++;for(let i of this.__parts)i!==void 0&&i.commit()}_clone(){let t=ri?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],i=this.template.parts,n=document.createTreeWalker(t,133,null,!1),s=0,l=0,y,E=n.nextNode();for(;s<i.length;){if(y=i[s],!Ee(y)){this.__parts.push(void 0),s++;continue}for(;l<y.index;)l++,E.nodeName==="TEMPLATE"&&(e.push(E),n.currentNode=E.content),(E=n.nextNode())===null&&(n.currentNode=e.pop(),E=n.nextNode());if(y.type==="node"){let L=this.processor.handleTextExpression(this.options);L.insertAfterNode(E.previousSibling),this.__parts.push(L)}else this.__parts.push(...this.processor.handleAttributeExpressions(E,y.name,y.strings,this.options));s++}return ri&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Li=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:p=>p}),bn=` ${St} `,Ot=class{constructor(t,e,i,n){this.strings=t,this.values=e,this.type=i,this.processor=n}getHTML(){let t=this.strings.length-1,e="",i=!1;for(let n=0;n<t;n++){let s=this.strings[n],l=s.lastIndexOf("<!--");i=(l>-1||i)&&s.indexOf("-->",l+1)===-1;let y=Ue.exec(s);y===null?e+=s+(i?bn:oi):e+=s.substr(0,y.index)+y[1]+y[2]+ue+y[3]+St}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Li!==void 0&&(e=Li.createHTML(e)),t.innerHTML=e,t}};var ze=p=>p===null||!(typeof p=="object"||typeof p=="function"),Fe=p=>Array.isArray(p)||!!(p&&p[Symbol.iterator]),pe=class{constructor(t,e,i){this.dirty=!0,this.element=t,this.name=e,this.strings=i,this.parts=[];for(let n=0;n<i.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new Te(this)}_getValue(){let t=this.strings,e=t.length-1,i=this.parts;if(e===1&&t[0]===""&&t[1]===""){let s=i[0].value;if(typeof s=="symbol")return String(s);if(typeof s=="string"||!Fe(s))return s}let n="";for(let s=0;s<e;s++){n+=t[s];let l=i[s];if(l!==void 0){let y=l.value;if(ze(y)||!Fe(y))n+=typeof y=="string"?y:String(y);else for(let E of y)n+=typeof E=="string"?E:String(E)}}return n+=t[e],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},Te=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==gt&&(!ze(t)||t!==this.value)&&(this.value=t,ne(t)||(this.committer.dirty=!0))}commit(){for(;ne(this.value);){let t=this.value;this.value=gt,t(this)}this.value!==gt&&this.committer.commit()}},se=class p{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Tt()),this.endNode=t.appendChild(Tt())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Tt()),t.__insert(this.endNode=Tt())}insertAfterPart(t){t.__insert(this.startNode=Tt()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ne(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}let t=this.__pendingValue;t!==gt&&(ze(t)?t!==this.value&&this.__commitText(t):t instanceof Ot?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Fe(t)?this.__commitIterable(t):t===De?(this.value=De,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let i=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=i:this.__commitNode(document.createTextNode(i)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Vt&&this.value.template===e)this.value.update(t.values);else{let i=new Vt(e,t.processor,this.options),n=i._clone();i.update(t.values),this.__commitNode(n),this.value=i}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,i=0,n;for(let s of t)n=e[i],n===void 0&&(n=new p(this.options),e.push(n),i===0?n.appendIntoPart(this):n.insertAfterPart(e[i-1])),n.setValue(s),n.commit(),i++;i<e.length&&(e.length=i,this.clear(n&&n.endNode))}clear(t=this.startNode){ee(this.startNode.parentNode,t.nextSibling,this.endNode)}},Ae=class{constructor(t,e,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=i}setValue(t){this.__pendingValue=t}commit(){for(;ne(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}if(this.__pendingValue===gt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=gt}},Ce=class extends pe{constructor(t,e,i){super(t,e,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new Be(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Be=class extends Te{},Oi=!1;(()=>{try{let p={get capture(){return Oi=!0,!1}};window.addEventListener("test",p,p),window.removeEventListener("test",p,p)}catch{}})();var Ie=class{constructor(t,e,i){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=i,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(t){this.__pendingValue=t}commit(){for(;ne(this.__pendingValue);){let s=this.__pendingValue;this.__pendingValue=gt,s(this)}if(this.__pendingValue===gt)return;let t=this.__pendingValue,e=this.value,i=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),n=t!=null&&(e==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=vn(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=gt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},vn=p=>p&&(Oi?{capture:p.capture,passive:p.passive,once:p.once}:p.capture);function ci(p){let t=re.get(p.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},re.set(p.type,t));let e=t.stringsArray.get(p.strings);if(e!==void 0)return e;let i=p.strings.join(St);return e=t.keyString.get(i),e===void 0&&(e=new ie(p,p.getTemplateElement()),t.keyString.set(i,e)),t.stringsArray.set(p.strings,e),e}var re=new Map;var Ht=new WeakMap,di=(p,t,e)=>{let i=Ht.get(t);i===void 0&&(ee(t,t.firstChild),Ht.set(t,i=new se(Object.assign({templateFactory:ci},e))),i.appendInto(t)),i.setValue(p),i.commit()};var je=class{handleAttributeExpressions(t,e,i,n){let s=e[0];return s==="."?new Ce(t,e.slice(1),i).parts:s==="@"?[new Ie(t,e.slice(1),n.eventContext)]:s==="?"?[new Ae(t,e.slice(1),i)]:new pe(t,e,i).parts}handleTextExpression(t){return new se(t)}},hi=new je;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(p,...t)=>new Ot(p,t,"html",hi);var Di=(p,t)=>`${p}--${t}`,qe=!0;typeof window.ShadyCSS>"u"?qe=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),qe=!1);var wn=p=>t=>{let e=Di(t.type,p),i=re.get(e);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},re.set(e,i));let n=i.stringsArray.get(t.strings);if(n!==void 0)return n;let s=t.strings.join(St);if(n=i.keyString.get(s),n===void 0){let l=t.getTemplateElement();qe&&window.ShadyCSS.prepareTemplateDom(l,p),n=new ie(t,l),i.keyString.set(s,n)}return i.stringsArray.set(t.strings,n),n},Sn=["html","svg"],kn=p=>{Sn.forEach(t=>{let e=re.get(Di(t,p));e!==void 0&&e.keyString.forEach(i=>{let{element:{content:n}}=i,s=new Set;Array.from(n.querySelectorAll("style")).forEach(l=>{s.add(l)}),li(i,s)})})},Fi=new Set,En=(p,t,e)=>{Fi.add(p);let i=e?e.element:document.createElement("template"),n=t.querySelectorAll("style"),{length:s}=n;if(s===0){window.ShadyCSS.prepareTemplateStyles(i,p);return}let l=document.createElement("style");for(let L=0;L<s;L++){let J=n[L];J.parentNode.removeChild(J),l.textContent+=J.textContent}kn(p);let y=i.content;e?Ni(e,l,y.firstChild):y.insertBefore(l,y.firstChild),window.ShadyCSS.prepareTemplateStyles(i,p);let E=y.querySelector("style");if(window.ShadyCSS.nativeShadow&&E!==null)t.insertBefore(E.cloneNode(!0),t.firstChild);else if(e){y.insertBefore(l,y.firstChild);let L=new Set;L.add(l),li(e,L)}},Bi=(p,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let i=e.scopeName,n=Ht.has(t),s=qe&&t.nodeType===11&&!!t.host,l=s&&!Fi.has(i),y=l?document.createDocumentFragment():t;if(di(p,y,Object.assign({templateFactory:wn(i)},e)),l){let E=Ht.get(y);Ht.delete(y);let L=E.value instanceof Vt?E.value.template:void 0;En(i,y,L),ee(t,t.firstChild),t.appendChild(y),Ht.set(t,E)}!n&&s&&window.ShadyCSS.styleElement(t.host)};var zi;window.JSCompiler_renameProperty=(p,t)=>p;var mi={toAttribute(p,t){switch(t){case Boolean:return p?"":null;case Object:case Array:return p==null?p:JSON.stringify(p)}return p},fromAttribute(p,t){switch(t){case Boolean:return p!==null;case Number:return p===null?null:Number(p);case Object:case Array:return JSON.parse(p)}return p}},ji=(p,t)=>t!==p&&(t===t||p===p),ui={attribute:!0,type:String,converter:mi,reflect:!1,hasChanged:ji},pi=1,fi=4,_i=8,gi=16,yi="finalized",fe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,i)=>{let n=this._attributeNameForProperty(i,e);n!==void 0&&(this._attributeToPropertyMap.set(n,i),t.push(n))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,i)=>this._classProperties.set(i,e))}}static createProperty(t,e=ui){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let i=typeof t=="symbol"?Symbol():`__${t}`,n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Object.defineProperty(this.prototype,t,n)}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){let s=this[t];this[e]=n,this.requestUpdateInternal(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ui}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(yi)||t.finalize(),this[yi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,i=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let n of i)this.createProperty(n,e[n])}}static _attributeNameForProperty(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,i=ji){return i(t,e)}static _propertyValueFromAttribute(t,e){let i=e.type,n=e.converter||mi,s=typeof n=="function"?n:n.fromAttribute;return s?s(t,i):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let i=e.type,n=e.converter;return(n&&n.toAttribute||mi.toAttribute)(t,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let i=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,i){e!==i&&this._attributeToProperty(t,i)}_propertyToAttribute(t,e,i=ui){let n=this.constructor,s=n._attributeNameForProperty(t,i);if(s!==void 0){let l=n._propertyValueToAttribute(e,i);if(l===void 0)return;this._updateState=this._updateState|_i,l==null?this.removeAttribute(s):this.setAttribute(s,l),this._updateState=this._updateState&~_i}}_attributeToProperty(t,e){if(this._updateState&_i)return;let i=this.constructor,n=i._attributeToPropertyMap.get(t);if(n!==void 0){let s=i.getPropertyOptions(n);this._updateState=this._updateState|gi,this[n]=i._propertyValueFromAttribute(e,s),this._updateState=this._updateState&~gi}}requestUpdateInternal(t,e,i){let n=!0;if(t!==void 0){let s=this.constructor;i=i||s.getPropertyOptions(t),s._valueHasChanged(this[t],e,i.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),i.reflect===!0&&!(this._updateState&gi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,i))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|fi;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&fi}get hasUpdated(){return this._updateState&pi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(i){throw t=!1,this._markUpdated(),i}t&&(this._updateState&pi||(this._updateState=this._updateState|pi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~fi}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,i)=>this._propertyToAttribute(i,this[i],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};zi=yi;fe[zi]=!0;var qi=Element.prototype,Es=qi.msMatchesSelector||qi.webkitMatchesSelector;var Ge=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bi=Symbol(),Me=class{constructor(t,e){if(e!==bi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(Ge?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},Gi=p=>new Me(String(p),bi),Pn=p=>{if(p instanceof Me)return p.cssText;if(typeof p=="number")return p;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${p}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},Vi=(p,...t)=>{let e=t.reduce((i,n,s)=>i+Pn(n)+p[s+1],p[0]);return new Me(e,bi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Hi={},oe=class extends fe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(s,l)=>s.reduceRight((y,E)=>Array.isArray(E)?e(E,y):(y.add(E),y),l),i=e(t,new Set),n=[];i.forEach(s=>n.unshift(s)),this._styles=n}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!Ge){let i=Array.prototype.slice.call(e.cssRules).reduce((n,s)=>n+s.cssText,"");return Gi(i)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):Ge?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Hi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{let n=document.createElement("style");n.textContent=i.cssText,this.renderRoot.appendChild(n)}))}render(){return Hi}};oe.finalized=!0;oe.render=Bi;oe.shadowRootOptions={mode:"open"};var O=(()=>{function Dt(u,b){let _=[],a=0;for(;a<u.length;){if(!u[a]){a++;continue}let f=a,g=a+1;for(;g<u.length&&g-f<=b+1;)u[g]&&(f=g),g++;_.push([a,f]),a=f+1}return _}function Xe(u,b,_){let a=0;for(let S of u)S&&a++;if(!(_>0)||a*2<u.length)return null;let f=Dt(u,3).filter(S=>(S[1]-S[0]+1)*_>=60),g=[];for(let S=0;S+1<f.length;S++){let R=f[S],C=f[S+1],z=b+(R[1]+1)*_,$=b+C[0]*_,I=0;for(let q=R[1]+1;q<C[0];q++)u[q]&&I++;$-z>=150&&$-z<=800&&I*2<C[0]-R[1]-1&&g.push([z,$])}return g}function Wt(u,b,_){let a=new Array(u.length).fill(!1);for(let f=0;f<u.length;f++){if(!_[f])continue;let g=[];for(let S=Math.max(0,f-2);S<=Math.min(u.length-1,f+2);S++)_[S]&&g.push(u[S]);g.sort((S,R)=>S-R),a[f]=g[g.length>>1]<.5*b}return a}function ae(u){let b=new Array(u.length).fill(!1);for(let _ of Dt(u,0))if(_[1]-_[0]+1>=5)for(let a=_[0];a<=_[1];a++)b[a]=!0;return b}function _e(u,b,_,a,f){let g=ae(u),S=(I,q)=>{if(I<0||q>g.length)return!1;let B=0;for(let vt=I;vt<q;vt++)g[vt]||B++;return B>=8},R=I=>{let q=(I[1]+1-I[0])*b;return S(I[0]-15,I[0])&&S(I[1]+1,I[1]+1+15)&&q>=150&&q<=1200},C=Dt(g,7);if(!_||!a)return C.filter(R);let z=f?C.filter(I=>I[1]-I[0]+1>=10):C,$=[];for(let I of Qe(z,_,a,b)){let q=z.filter(B=>B[0]>=I[0]&&B[1]<=I[1]);if(R(I)&&(!f||q.length===1||q.some(R)))$.push(I);else for(let B of q)R(B)&&$.push([B[0],B[1]])}return $}function Qe(u,b,_,a){let f=[];for(let g of u){let S=f[f.length-1];S&&(g[1]+1-S[0])*a<=1200&&Je(S[1]+1,g[0],b,_)?S[1]=g[1]:f.push([g[0],g[1]])}return f}function Je(u,b,_,a){let f=0;for(let g=u;g<b;g++)(_[g]||a[g])&&f++;return b-u<=29&&f>=b-u-7&&Re(_,u,b)<=10&&Re(a,u,b)<=12}function Re(u,b,_){let a=0,f=0;for(let g=b;g<_;g++)a=u[g]?a+1:0,f=Math.max(f,a);return f}function $e(u,b,_,a){let f=u,g=a?u.map(($,I)=>!$&&a[I]):null,S=a?u.map(($,I)=>$&&!a[I]):null,R=_e(f,_,S,g,!0);if(a){f=new Array(u.length).fill(!1);let $=new Array(u.length).fill(!1);for(let I of R)for(let q=I[0];q<=I[1];q++)f[q]=u[q]&&a[q],$[q]=u[q]&&!a[q];R=_e(f,_,$,g)}let C=ae(f),z=a?ti(u,a,R,b,_):[];return R.map($=>{let I=Dt(C.slice($[0],$[1]+1),0),q=ge(a?me(I,$[0],u,a):I);return[b+($[0]+q[0])*_,b+($[0]+q[1]+1)*_]}).concat(z)}function ge(u){let b=0,_=u.length-1;for(;_>b&&u[_][1]-u[_][0]+1<10;)_--;for(;b<_&&u[b][1]-u[b][0]+1<10;)b++;return[u[b][0],u[_][1]]}function me(u,b,_,a){let f=[];for(let g of u){let S=f[f.length-1];S&&!Ze(b+S[1]+1,b+g[0],_,a)?S[1]=g[1]:f.push([g[0],g[1]])}return f}function Ze(u,b,_,a){let f=0;for(let g=u;g<b;g++)if(!_[g]&&!a[g]||(f=a[g]?0:f+1,f>=5))return!0;return!1}function ti(u,b,_,a,f){let g=ae(u),S=(C,z)=>{if(C<0||z>g.length)return!1;let $=0;for(let I=C;I<z;I++)g[I]||$++;return $>=12},R=[];for(let C of _e(b,f)){if(_.some(B=>B[0]<=C[1]&&C[0]<=B[1]))continue;let z=0;for(let B=C[0];B<=C[1];B++)u[B]&&z++;if(z<.5*(C[1]-C[0]+1))continue;let $=-1,I=-1;for(let B=C[0];B<=C[1];B++)g[B]&&($<0&&($=B),I=B+1);if($<0||(I-$)*f<150||!S($-15,$)||!S(I,I+15))continue;let q=ge(me(Dt(g.slice(C[0],C[1]+1),0),C[0],u,b));R.push([a+(C[0]+q[0])*f,a+(C[0]+q[1]+1)*f])}return R}function ye(u,b){if(u===null)return b||[];if(b===null)return u;let _=[];for(let a of u)for(let f of b){let g=Math.max(a[0],f[0]),S=Math.min(a[1],f[1]);S-g<60||_.push([Math.abs(a[0]-f[0])<=90?f[0]:g,Math.abs(a[1]-f[1])<=90?f[1]:S])}return _}function ut(u,b,_){let a=Math.floor(b*.22),f=Math.floor(_*.22),g=a-1,S=f-1,R=g*S,C=[[0,0],[b-a,0],[0,_-f],[b-a,_-f]],z=C.map(()=>new Uint8Array(R>0?u*R:0)),$=new Array(u).fill(!1),I=-1;function q(M,X){if(!(R<=0||M<0||M>=u||X.length<b*_)){for(let K=0;K<C.length;K++){let it=C[K][0],Z=C[K][1],st=z[K],nt=M*R;for(let tt=0;tt<S;tt++){let Q=(Z+tt)*b+it;for(let xt=0;xt<g;xt++){let Et=X[Q];st[nt++]=Math.min(255,Math.abs(X[Q+1]-Et)+Math.abs(X[Q+b]-Et)),Q++}}}$[M]=!0}}function B(M,X,K){let it=z[M],Z=new Uint8Array(R);for(let Q=0;Q<R;Q++){K.fill(0);for(let xe of X)K[it[xe*R+Q]]++;let xt=0,Et=0;for(;xt+K[Et]<=X.length>>1;)xt+=K[Et++];Z[Q]=Et}let st=Math.max(1,Array.from(Z).sort((Q,xt)=>Q-xt)[Math.floor(R*.92)]),nt=[],tt=0;for(let Q=0;Q<R;Q++)Z[Q]>=st&&(nt.push(Q),tt+=Z[Q]);return nt.length===0?null:{corner:M,median:Z,mask:nt,strength:tt/nt.length,whole:tt}}function vt(M,X,K,it){let Z=null;for(let st=M;st<X;st++){let nt=B(st,K,it);nt!==null&&(Z===null||nt.strength>Z.strength)&&(Z=nt)}return Z}function qt(M,X){let K=z[M.corner],it=new Float64Array(u),Z=[];for(let st of X){let nt=st*R,tt=0;for(let Q of M.mask)tt+=Math.min(K[nt+Q],M.median[Q]);it[st]=tt/M.whole,Z.push(it[st])}return Z.sort((st,nt)=>st-nt),M.score=it,M.usual=Z[Z.length>>1],M}function Zt(){let M=[];for(let tt=0;tt<u;tt++)$[tt]&&M.push(tt);if(R<=0||M.length<30)return null;let X=new Int32Array(256),K=tt=>tt!==null&&tt.strength>=25?tt:null,it=tt=>tt!==null&&tt.strength>=30?tt:null,Z=vt(2,z.length,M,X),st=I<0?K(vt(0,2,M,X)):I<2?B(I,M,X):null,nt=st!==null?st:I<0?K(Z):B(I,M,X);return nt===null?null:(I=nt.corner,qt(nt,M),nt.lower=st!==null&&it(Z)!==null?qt(Z,M):null,nt)}function Lt(M){let X=C[M.corner][0],K=C[M.corner][1];return{width:b,points:M.mask.map(it=>(K+Math.floor(it/g))*b+X+it%g),pattern:M.mask.map(it=>M.median[it]),whole:M.whole,usual:M.usual,strength:M.strength,lower:M.lower?Lt(M.lower):null,channel:M.corner<2}}function de(){let M=Zt();return M===null?null:Lt(M)}function he(){let M=Zt();return M===null?null:Wt(M.score,M.usual,$)}return{add:q,logo:de,gone:he,breaks:(M,X)=>{let K=Zt();if(K===null)return null;let it=K.lower?Wt(K.lower.score,K.lower.usual,$):null;return $e(Wt(K.score,K.usual,$),M,X,it)}}}function Pt(u){return u.lower?Object.assign({},u,{lower:null}):u}function G(u,b,_){let a=0;for(let f of b)Ft(u,f)>=.5*u.usual&&a++;return a>=_*b.length}function Ft(u,b){let _=0;for(let a=0;a<u.points.length;a++){let f=u.points[a],g=b[f];_+=Math.min(Math.abs(b[f+1]-g)+Math.abs(b[f+u.width]-g),u.pattern[a])}return _/u.whole}function Kt(u){let b=String(u).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let _ of b){let a;try{a=atob(_)}catch{continue}if(a.length<20||a.charCodeAt(0)!==252)continue;let f=g=>{if(g<0||g>=a.length)throw new RangeError("short");return a.charCodeAt(g)};try{if(f(13)===5&&!(f(18)&128))return(f(19)&128)!==0;for(let g=16;g+4<=a.length;g++){if(a.substr(g,4)!=="CUEI"||f(g-2)!==2)continue;let S=g+8;if(f(S)&128)continue;S++;let R=f(S);S++,R&128||(S+=1+6*f(S)),R&64&&(S+=5),S+=2+f(S+1);let C=f(S);if([34,48,50,52,54].indexOf(C)>=0)return!0;if([35,49,51,53,55].indexOf(C)>=0)return!1}}catch{return null}return null}return null}function It(u){let b=[];if(u.some(_=>_.signalled))for(let _ of u)for(let a of _.marks){if(!a.opens)continue;let f=null;if(a.duration!==null)f=a.at+a.duration;else{let g=_.marks.filter(S=>S.at>a.at).map(S=>S.at);f=g.length>0?Math.min.apply(null,g):_.end}f!==null&&f>a.at&&b.push([a.at,f])}else{let _=a=>a.end-a.start;for(let a=1;a+1<u.length;a++){let f=u[a-1],g=u[a],S=u[a+1];if(f.end===null||g.end===null||S.end===null)continue;_(g)<10&&_(f)>=60&&_(f)<=420&&_(S)>=60&&_(S)<=420&&b.push([f.start,S.end])}if(b.length>0)for(let a=1;a+1<u.length;a++){let f=u[a-1],g=u[a],S=u[a+1];if(f.end===null||g.end===null)continue;_(g)>=60&&_(g)<=420&&_(f)>420&&(S.end===null||_(S)>420)&&b.push([g.start,g.end])}}return ft(b,10)}function ft(u,b){let _=[];for(let a of u.slice().sort((f,g)=>f[0]-g[0])){let f=_[_.length-1];f&&a[0]-f[1]<=b?f[1]=Math.max(f[1],a[1]):_.push([a[0],a[1]])}return _}let Bt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},Mt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},Bt),bt=10,zt=20,Ne=.2,Le=6,jt=90,le=60,Yt=100,Rt=3,Xt=65536,rt=1e4;function Qt(u,b){return String.fromCharCode(u[b+4],u[b+5],u[b+6],u[b+7])}function Jt(u){let b=new DataView(u.buffer,u.byteOffset,u.byteLength),_=0;for(;u.length-_>=8;){let a=b.getUint32(_);if(a<8||_+a>Xt)return null;if(Qt(u,_)==="moof")return _+a;_+=a}return null}function $t(u,b,_,a){let f=[],g=_;for(;a-g>=8;){let S=b.getUint32(g);if(S<8||S>a-g)break;f.push({type:Qt(u,g),from:g+8,to:g+S}),g+=S}return f}function be(u){let b=Jt(u);if(b===null||b>u.length)return null;let _=new DataView(u.buffer,u.byteOffset,u.byteLength),a=$t(u,_,0,b).pop();if(!a||a.type!=="moof")return null;let f=$t(u,_,a.from,a.to).filter(R=>R.type==="traf")[0];if(!f)return null;let g=[],S=-1;for(let R of $t(u,_,f.from,f.to)){if(R.type!=="tfhd"&&R.type!=="trun")continue;let C=R.from;if(R.to-C<8)return null;let z=_.getUint32(C)&16777215;if(R.type==="tfhd"){let $=C+8;if(z&1&&($+=8),z&2&&($+=4),z&8&&($+=4),z&16){if($+4>R.to)return null;S=_.getUint32($)}}else{let $=_.getUint32(C+4),I=((z&256?1:0)+(z&512?1:0)+(z&1024?1:0)+(z&2048?1:0))*4,q=C+8+(z&1?4:0)+(z&4?4:0);if($>rt||q+$*I>R.to||!(z&512)&&S<0)return null;for(let B=0;B<$;B++)g.push(z&512?_.getUint32(q+(z&256?4:0)):S),q+=I}}return g}function ve(u,b,_,a){let f=[],g=0,S=0;for(let R=0;R<u.length;R++){let C=u[R];if(C>=0&&C<a.tiny){g++,S+=C;continue}g>=bt&&g<=zt&&S<=a.mean*g&&C>a.key&&f.push(b+R*_),g=0,S=0}return f}function _t(u){let b=[];for(let a of u.slice().sort((f,g)=>f-g)){let f=b[b.length-1];f&&a-f[f.length-1]<=Ne||(f&&a-f[f.length-1]<=le?f.push(a):b.push([a]))}let _=[];for(let a=0;a<b.length;a++){let f=b[a],g=b[a+1],S=_[_.length-1];S&&!(S.length>=Rt&&f[0]-S[S.length-1]<=Yt)&&(S=null),S&&f.length>=Rt?S.push(...f):S&&g&&g.length>=Rt&&g[0]-f[f.length-1]<=Yt?(S.push(...f,...g),a++):_.push(f)}return _.filter(a=>a.length>=Le&&a[a.length-1]-a[0]>=jt).map(a=>Object.assign([a[1],a[a.length-2]],{first:a[0]}))}function Nt(u,b){let _=b.filter(a=>a[0]<u[1]&&a[1]>u[1])[0];return _?[u[0],_[1]]:u}function kt(u,b){let _=b.filter(a=>a.first!==void 0&&a[0]<u[1]&&a[1]>u[0]).map(a=>a.first);return _.length>0?Math.max(u[0],Math.min.apply(null,_)):u[0]}function ce(u,b){return b.filter(_=>_[0]<u[1]&&_[1]>u[1]).reduce((_,a)=>Math.max(_,a[1]),u[1])}return{runs:Dt,captionBreaks:Xe,gone:Wt,solid:ae,logoBreaks:$e,combine:ye,track:ut,score:Ft,alone:Pt,seenIn:G,opens:Kt,markedBreaks:It,merge:ft,moofEnd:Jt,frameSizes:be,separatorEnds:ve,separatedBreaks:_t,reachSeparated:Nt,offeredFrom:kt,askedEnd:ce,BLACKS:Bt,PLAYED:Mt,SEP_WIDE_GAP_S:Yt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Wi(p){let mt=O.LOGO_MAX_S+160,yt=mt+120,ht=3,He=4096,At=Math.min.apply(null,Object.keys(O.BLACKS).map(Number)),We=6,Ke=2,Ct=480,xi=20,Ye=8,Dt=20,Xe=64,Wt=5,ae=1,_e=8,Qe=60,Je=4,Re=3e4,$e=4e3,ge=150,me=1e4,Ze=5*60*1e3,ti=10,ye=2e4,ut=240,Pt=135,G=0,Ft=null,Kt=!1,It=null,ft=null,Bt=[],Mt=[],bt="none",zt=null,Ne=null,Le=0,jt=new Map,le=[],Yt=0,Rt="none",Xt=[],rt=null,Qt="none",Jt=-1/0,$t=0,be=new Map,ve=null,_t=new Map,Nt=new Map,kt=new Map,ce=0,u=0,b=null,_=!1,a=null,f=!1,g="none",S=[],R=0,C=new Map,z=new Map,$=[],I=0,q="",B=!1,vt=[],qt=[],Zt=-1/0,Lt=[],de=0,he=new Map,M=[],X=null,K=0,it=[],Z=0;function st(r){let o=String(r).indexOf("?");return o<0?String(r):String(r).slice(0,o)}function nt(r,o){try{let d=r&&r.contentId,c=!!p.isLive(),h=d?st(d):null;It=d||null;let m=o&&o.live_thumbnails_url;ft=c&&typeof m=="string"&&m.indexOf("https://")===0?m.replace(/\/+$/,""):null,f=c&&!!(o&&o.separated_breaks===!0);let v=!c&&!!(o&&o.recording)&&h!==null;if(Ne=v?tt(o.sheets):null,h!==null&&h===Ft&&c===Kt){v&&/^error/.test(bt)&&(zt={url:It,name:Ft,mine:G});return}G++,Ft=h,Kt=c,b=null,_=p.show(!1),Bt=[],Mt=[],bt=v?"waiting":"none",le=[],Yt=0,Rt="none",Xt=[],rt=null,Qt="none",Jt=-1/0,$t=0,ve=null,_t=new Map,Nt=new Map,kt=new Map,g=f?"waiting":"none",S=[],R=0,C=new Map,z=new Map,$=[],I=0,q="",B=!1,vt=[],qt=[],Zt=-1/0,Lt=[],de=0,he=new Map,M=[],X=null,K=0,it=[],Z=0,zt=v?{url:It,name:Ft,mine:G}:null,Le=0}catch{bt="error"}}function tt(r){if(!r||typeof r!="object")return null;let{interval:o,first:d,last:c,across:h,urls:m}=r,v=x=>Number.isInteger(x)&&x>=0;return!(typeof o=="number"&&o>0&&o<=600)||!v(d)||!v(c)||d>c||!Number.isInteger(h)||h<1||h>100||!Array.isArray(m)||m.length===0||m.length>ge||!m.every(x=>typeof x=="string"&&x.indexOf("https://")===0)?null:{interval:o,first:d,last:c,across:h,urls:m.slice()}}function Q(r,o,d){let c=new Array(r.length),h=0,m=async()=>{for(;h<r.length;){let x=h++;c[x]=await d(r[x],x)}},v=[];for(let x=0;x<Math.min(o,r.length);x++)v.push(m());return Promise.all(v).then(()=>c)}async function xt(r){let o=new AbortController,d=setTimeout(()=>o.abort(),ye);try{let c=await fetch(r,{credentials:"omit",signal:o.signal});if(!c.ok)throw new Error("http "+c.status);return await c.text()}finally{clearTimeout(d)}}function Et(r,o,d){return new Promise(c=>{let h=new Image,m=setTimeout(()=>{h.onload=null,h.onerror=null,c(null)},ye);h.crossOrigin="anonymous",h.onload=()=>{clearTimeout(m);try{a===null&&(a=document.createElement("canvas")),(a.width!==o||a.height!==d)&&(a.width=o,a.height=d);let v=a.getContext("2d",{willReadFrequently:!0});v.drawImage(h,0,0,o,d),c(v.getImageData(0,0,o,d).data)}catch{c(null)}},h.onerror=()=>{clearTimeout(m),c(null)},h.src=r})}function xe(r,o,d){let c=new Uint8Array(ut*Pt),h=0;for(let m=0;m<Pt;m++){let v=(m*o+d)*4;for(let x=0;x<ut;x++)c[h++]=r[v]*77+r[v+1]*150+r[v+2]*29>>8,v+=4}return c}function we(r){let o=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return o?Number(o[1]||0)*3600+Number(o[2]||0)*60+Number(o[3]||0):NaN}function Y(r,o){let d=[];for(let c=r.firstElementChild;c;c=c.nextElementSibling)c.localName===o&&d.push(c);return d}function wt(r,o){let d=Y(r,"BaseURL")[0];return d&&d.textContent?new URL(d.textContent.trim(),o).href:o}function Se(r,o,d,c){let h=c||Y(r,"Representation")[0];if(!h)return[];let m=Y(r,"SegmentTemplate")[0]||Y(h,"SegmentTemplate")[0],v=m&&m.getAttribute("media");if(!v)return[];let x=Number(m.getAttribute("timescale")||1),w=Number(m.getAttribute("presentationTimeOffset")||0),T=(A,W,D)=>A.replace(new RegExp("\\$"+W+"(?:%0(\\d+)d)?\\$","g"),(ot,pt)=>pt?String(D).padStart(Number(pt),"0"):String(D)),N=(A,W)=>new URL(T(T(v.split("$RepresentationID$").join(h.getAttribute("id")),"Time",A),"Number",W),o).href,V=[],et=Y(m,"SegmentTimeline")[0];if(et){let A=0,W=Number(m.getAttribute("startNumber")||1),D=Y(et,"S");for(let ot=0;ot<D.length;ot++){let pt=D[ot];pt.getAttribute("t")!==null&&(A=Number(pt.getAttribute("t")));let Gt=Number(pt.getAttribute("d")),te=Number(pt.getAttribute("r")||0);if(!(Gt>0))return[];if(te<0){let ke=ot+1<D.length?D[ot+1].getAttribute("t"):null,_n=ke!==null?Number(ke):d*x+w;te=Math.ceil((_n-A)/Gt)-1}if(!(te>=0))return[];for(let ke=0;ke<=te;ke++)if(V.push({time:(A-w)/x,duration:Gt/x,url:N(A,W)}),A+=Gt,W++,V.length>me)return[]}return V}let H=Number(m.getAttribute("duration"))/x,P=Number(m.getAttribute("startNumber")||1);if(!(H>0))return[];let j=0;m.getAttribute("eptDelta")!==null?j=Number(m.getAttribute("eptDelta"))/x:j=(P-1)*H-w/x,j<0&&-j<H||(j=0);let U=m.getAttribute("endNumber")!==null?Number(m.getAttribute("endNumber")):P+Math.ceil((d-j)/H)-1;if(!(U>=P)||U-P+1>me)return[];for(let A=P;A<=U;A++)V.push({time:(A-P)*H+j,duration:H,url:N("",A)});return V}function Xi(r){for(let o of Y(r,"AdaptationSet")){if(o.getAttribute("contentType")!=="video"&&!/^video\//.test(o.getAttribute("mimeType")||""))continue;let d=Y(o,"Representation")[0],c=Y(o,"SegmentTemplate")[0]||d&&Y(d,"SegmentTemplate")[0];if(!c)continue;let h=Number(c.getAttribute("presentationTimeOffset")||0)/Number(c.getAttribute("timescale")||1);return h>0&&isFinite(h)?h:0}return 0}async function Qi(r,o){if(r.length===0)return null;let d=/<p\b[^>]*>([\s\S]*?)<\/p>/g,c=0,h=await Q(r,4,async m=>{if(o!==G)return!0;try{let v=await xt(m.url).catch(()=>xt(m.url)),x;for(d.lastIndex=0;(x=d.exec(v))!==null;)if(x[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return c++,!0}});if(o!==G)throw new Error("superseded");if(c*20>h.length)throw new Error("captions unread");return O.captionBreaks(h,r[0].time,r[0].duration)}async function wi(r,o,d,c,h,m){if(r.length===0||r.length>ge||d!==1||!(o>0))return null;let v=o,x=r[0].duration/v,w=O.track(r.length*v,ut,Pt),T=async P=>(await Q(P,1,async U=>{if(c!==G)return!1;let A=await Et(r[U].url,o*ut,Pt);if(A===null&&c===G&&(A=await Et(r[U].url,o*ut,Pt)),A===null)return!1;for(let W=0;W<v;W++)h(U*v+W)&&w.add(U*v+W,xe(A,o*ut,W*ut));return!0})).every(U=>U),N=r.map((P,j)=>j).filter(P=>Array.from({length:v},(j,U)=>P*v+U).some(h));if(!await T(m?N:N.filter(P=>P%2===0)))throw new Error("thumbnails unread");let V=w.gone();if(V===null)return null;let et=P=>{if(P<0||P>=r.length)return!1;for(let j=P*v;j<(P+1)*v;j++)if(V[j])return!0;return!1};if(!m&&!await T(N.filter(P=>P%2===1&&(et(P-1)||et(P+1)))))throw new Error("thumbnails unread");let H=Math.max(0,x-4);return(w.breaks(r[0].time,x)||[]).map(P=>[P[0],P[1]-H]).filter(P=>P[1]>P[0])}async function Ji(r,o,d){if(jt.has(o)){let c=jt.get(o);Bt=c.breaks,Mt=c.separated||[],bt="known",c.separated===null&&await Si(c,d);return}bt="searching";try{let c=new DOMParser().parseFromString(await xt(r),"application/xml").documentElement,h=c?Y(c,"Period"):[],m=c?we(c.getAttribute("mediaPresentationDuration")):NaN;if(c&&(c.getAttribute("type")==="dynamic"||!(m>0)))throw new Error("not whole yet");if(!c||h.length!==1){d===G&&(bt="not a recording");return}let v=wt(h[0],wt(c,r)),x=null,w=null,T=!1;for(let H of Y(h[0],"AdaptationSet")){let P=Y(H,"Representation")[0],j=H.getAttribute("mimeType")||P&&P.getAttribute("mimeType")||"",U=H.getAttribute("contentType")||j.split("/")[0];if(U==="text"&&x===null)x=await Qi(Se(H,v,m),d);else if(U==="image"&&!T){T=!0;let A=Y(H,"EssentialProperty").concat(P?Y(P,"EssentialProperty"):[]).filter(D=>/thumbnail_tile$/.test(D.getAttribute("schemeIdUri")||""))[0],W=/^(\d+)x(\d+)$/.exec(A&&A.getAttribute("value")||"");W&&(w=await wi(Se(H,v,m),Number(W[1]),Number(W[2]),d,()=>!0,!1))}if(d!==G)return}let N=T?null:Ne;if(N!==null){let H=Xi(h[0]),P=N.urls.map((j,U)=>({time:U*N.across*N.interval-H,duration:N.across*N.interval,url:j}));if(w=await wi(P,N.across,1,d,j=>j>=N.first&&j<=N.last,!0),d!==G)return}let V=O.combine(x,w).filter(H=>H[0]>0&&H[1]<m),et={breaks:V,separated:null,period:h[0],base:v,total:m};if(jt.set(o,et),jt.size>20&&jt.delete(jt.keys().next().value),d!==G)return;Bt=V,bt="found "+V.length+" (captions "+(x===null?"none":x.length)+", logo "+(w===null?"none":w.length)+(N!==null?" from sheets":"")+")",await Si(et,d)}catch(c){d===G&&(bt="error: "+String(c&&c.message).slice(0,40),setTimeout(()=>{d===G&&/^error/.test(bt)&&(zt={url:r,name:o,mine:d})},Ze*2**Math.min(Le++,12)))}}async function Si(r,o){if(r.breaks.length===0){r.separated=[];return}let d=await Zi(r.period,r.base,r.total,r.breaks,o);d!==null&&(r.separated=d,o===G&&(Mt=d))}async function Zi(r,o,d,c,h){let m=[];ii(r).forEach((P,j)=>{for(let U of Se(P.set,wt(P.rep,wt(P.set,o)),d,P.rep))m.push({time:U.time,duration:U.duration,url:U.url,height:j})});let v=new Map,x=O.SEP_WIDE_GAP_S,w=c.map(P=>[Math.max(0,P[0]-x),Math.min(d,P[1]+x)]),T=()=>{let P=[];return v.forEach(j=>{typeof j!="string"&&P.push(...j)}),P};for(;;){let P=[];m.forEach((U,A)=>{!v.has(A)&&(!B||U.height===At)&&w.some(W=>U.time+U.duration>W[0]&&U.time<W[1])&&P.push(A)});for(let U=0;U<ht&&P.length>0;U++){let A=await Q(P,B?Ke:We,D=>h===G?Ei(m[D]):"stopped");if(h!==G)return null;let W=await Pi(P.map(D=>m[D]),A);if(h!==G)return null;if(W){B=!0,P=P.filter(D=>m[D].height===At),U=-1;continue}P.forEach((D,ot)=>v.set(D,A[ot])),P=P.filter((D,ot)=>typeof A[ot]=="string")}let j=ki(w,T(),0,d);if(j.every((U,A)=>U[0]===w[A][0]&&U[1]===w[A][1]))break;w=j}let N=Array.from(v.entries()).filter(([P])=>!B||m[P].height===At);if(N.length===0)return null;let V=N.filter(([,P])=>typeof P=="string").length,et=T();if(g="segments "+N.length+(B?" whole "+At+"p":"")+", blacks "+et.length+(V>0?", failed "+V:""),V*ti>N.length)return null;let H=O.separatedBreaks(et).filter(P=>c.some(j=>j[0]<=P[0]&&P[1]<=j[1]));return g+=", breaks "+H.length,H}function ki(r,o,d,c){let h=O.SEP_WIDE_GAP_S,m=v=>o.some(x=>x>v-h&&x<v+h);return r.map(v=>[v[0]>d&&m(v[0])?Math.max(d,v[0]-h):v[0],v[1]<c&&m(v[1])?Math.min(c,v[1]+h):v[1]])}function tn(r,o,d,c,h){let m=O.SEP_WIDE_GAP_S,v=r.slice();c?v.push([d-Ct,d+m]):o===null&&!h&&v.push([d-Ct,d+Ct]);for(let w of o||[])v.some(T=>w>=T[0]&&w<=T[1])||v.push([w-m,w+m]);v.sort((w,T)=>w[0]-T[0]);let x=[];for(let w of v){let T=x[x.length-1];T&&w[0]<=T[1]?T[1]=Math.max(T[1],w[1]):x.push([w[0],w[1]])}return x.filter(w=>w[1]>=d-2*Ct)}async function en(r){try{let o=new DOMParser().parseFromString(await xt(It),"application/xml").documentElement;if(!o||r!==G)return;let d=Date.parse(o.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(d)){Rt="no start time";return}let c=Y(o,"Period"),h=c.map(x=>we(x.getAttribute("start"))),m=null,v=c.map((x,w)=>{let T=isFinite(h[w])?d+h[w]:m!==null?m:d,N=we(x.getAttribute("duration")),V=isFinite(N)?T+N:w+1<h.length&&isFinite(h[w+1])?d+h[w+1]:null,et=Y(x,"EventStream").filter(P=>(P.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),H=[];for(let P of et){let j=Number(P.getAttribute("timescale")||1),U=Number(P.getAttribute("presentationTimeOffset")||0);for(let A of Y(P,"Event")){let W=O.opens(new XMLSerializer().serializeToString(A));if(W===null)continue;let D=Number(A.getAttribute("duration")||0)/j;H.push({at:T+(Number(A.getAttribute("presentationTime")||0)-U)/j,duration:D>0?D:null,opens:W})}}return m=V,{start:T,end:V,marks:H,signalled:et.length>0}});le=O.markedBreaks(v),Rt="periods "+c.length+", breaks "+le.length,f&&(S=nn(o,d),he=sn(o,d,S),R=Date.now()/1e3,Lt=Lt.filter(x=>{let w=he.get(x.name);return w&&Ti(w,x.sizes),!w}))}catch(o){r===G&&(Rt="error: "+String(o&&o.message).slice(0,40))}}function nn(r,o){let d=[],c=Date.now()/1e3,h=wt(r,It);for(let m of Y(r,"Period")){let v=o+(we(m.getAttribute("start"))||0);ii(m).forEach((x,w)=>{let T=Y(x.set,"SegmentTemplate")[0]||Y(x.rep,"SegmentTemplate")[0];if(!T||!Y(T,"SegmentTimeline")[0])return;let N=wt(x.rep,wt(x.set,wt(m,h)));for(let V of Se(x.set,N,c-v,x.rep)){let et=v+V.time;d.push({time:et,duration:V.duration,url:V.url,height:w,key:w+" "+et})}})}return d}function sn(r,o,d){let c=new Map(d.map(v=>[ei(v.url),v])),h=Date.now()/1e3,m=wt(r,It);for(let v of Y(r,"Period")){let x=o+(we(v.getAttribute("start"))||0),w=new Set(Array.from(ii(v).values()).map(T=>T.rep));for(let T of Y(v,"AdaptationSet"))if(!(T.getAttribute("contentType")!=="video"&&!/^video\//.test(T.getAttribute("mimeType")||"")))for(let N of Y(T,"Representation")){let V=Number(N.getAttribute("height")||T.getAttribute("height"));if(!O.PLAYED[V]||w.has(N))continue;let et=Y(T,"SegmentTemplate")[0]||Y(N,"SegmentTemplate")[0];if(!et||!Y(et,"SegmentTimeline")[0])continue;let H=wt(N,wt(T,wt(v,m)));for(let P of Se(T,H,h-x,N))c.set(ei(P.url),{time:x+P.time,duration:P.duration,height:V})}}return c}function ei(r){let o=st(r);return o.slice(o.lastIndexOf("/")+1)}function ii(r){let o=new Map;for(let d of Y(r,"AdaptationSet"))if(!(d.getAttribute("contentType")!=="video"&&!/^video\//.test(d.getAttribute("mimeType")||"")))for(let c of Y(d,"Representation")){let h=Number(c.getAttribute("bandwidth")),m=Number(c.getAttribute("height")||d.getAttribute("height"));if(!(h>0)||!O.BLACKS[m])continue;let v=o.get(m);(!v||h<Number(v.rep.getAttribute("bandwidth")))&&o.set(m,{set:d,rep:c})}return o}async function Oe(r,o){let d=new AbortController,c=setTimeout(()=>d.abort(),ye);try{let h={credentials:"omit",signal:d.signal};o!==null&&(h.headers={Range:"bytes=0-"+(o-1)});let m=await fetch(r,h);if(!m.ok)return"http "+m.status;let v=new Uint8Array(await m.arrayBuffer());return o!==null&&v.length>o?v.subarray(0,o):v}catch(h){return String(h&&h.name||"error")}finally{clearTimeout(c)}}async function Ei(r){let o=await Oe(r.url,B?null:He);if(typeof o=="string")return o;let d=O.moofEnd(o);if(d===null)return"no header";if(d>o.length&&(o=await Oe(r.url,d)),typeof o=="string")return o;let c=O.frameSizes(o);return c===null||c.length===0?"no frames":O.separatorEnds(c,r.time,r.duration/c.length,O.BLACKS[r.height])}async function Pi(r,o){if(B||r.length===0||!o.every(m=>m==="TypeError"))return!1;let d=r.filter(m=>m.height===At).pop(),c=d?await Oe(d.url,null):"none",h=typeof c=="string"?c:await Oe(d.url,He);return typeof c!="string"&&h==="TypeError"}function rn(r){if(r===void 0)return!1;let o=r.times-ht;return o<0||o<Je&&Date.now()/1e3-r.at>=Qe*2**o}function on(r,o){try{if(!f||!o)return;let d=O.frameSizes(o instanceof Uint8Array?o:new Uint8Array(o));if(d===null||d.length===0)return;let c=ei(r),h=he.get(c);h?Ti(h,d):(Lt.push({name:c,sizes:d}),Lt.length>Xe&&Lt.shift())}catch{}}function Ti(r,o){for(let h of O.separatorEnds(o,r.time,r.duration/o.length,O.PLAYED[r.height]))vt.push(h);let d=[];for(let h of qt.concat([[r.time,r.time+r.duration]]).sort((m,v)=>m[0]-v[0])){let m=d[d.length-1];m&&h[0]<=m[1]+.1?m[1]=Math.max(m[1],h[1]):d.push([h[0],h[1]])}Zt=r.time,de++;let c=Zt-2*Ct;vt=vt.filter(h=>h>=c),qt=d.filter(h=>h[1]>=c).map(h=>[Math.max(h[0],c),h[1]])}async function an(r,o,d,c,h){let m=r-Ct,x=S.reduce((A,W)=>Math.max(A,W.time+W.duration),-1/0)+(Date.now()/1e3-R)-_e,w=Math.min(o-ae,x,r+Ct),T=d,N=X===null||r<X-Wt||r>X+(T-K)+Wt,V=qt.some(A=>A[0]<=r&&A[1]>=r+xi),et=c.some(A=>A[0]<=r-Ye&&A[1]>=r-Ye),H=N&&(X===null||!(V&&et));X=r,K=T,H&&(Z=T),M=tn(M,V?vt:null,r,H,T-Z<Dt);let P=()=>{let A=[];for(let W of C.values())for(let D of W.ends)A.push(D);return A},j=new Set;for(;;){let A=S.filter(D=>(!B||D.height===At)&&D.time+D.duration>m&&D.time<w&&!j.has(D.key)&&M.some(ot=>D.time+D.duration>ot[0]&&D.time<ot[1])&&(!C.has(D.key)||rn(z.get(D.key))));if(A.forEach(D=>j.add(D.key)),A.length>0){let D=await Q(A,B?Ke:We,Ei);if(h!==G)return;let ot=await Pi(A,D);if(h!==G)return;if(ot){B=!0,I+=A.length,q="TypeError",g="segments "+C.size+", whole "+At+"p next, failed "+I+" ("+q+")";return}A.forEach((pt,Gt)=>{let te=typeof D[Gt]=="string";te?(z.set(pt.key,{times:(z.has(pt.key)?z.get(pt.key).times:0)+1,at:Date.now()/1e3}),I++,q=D[Gt]):z.delete(pt.key),C.set(pt.key,{time:pt.time,ends:te?[]:D[Gt]})})}let W=ki(M,P(),m,w);if(W.every((D,ot)=>D[0]===M[ot][0]&&D[1]===M[ot][1]))break;M=W}for(let A of Array.from(C.keys()))C.get(A).time>=r-2*Ct||(C.delete(A),z.delete(A));let U=P();$=O.separatedBreaks(U),g="segments "+C.size+(B?" whole "+At+"p":"")+", blacks "+U.length+", breaks "+$.length+(I>0?", failed "+I+" ("+q+")":"")+(de>0?", played "+de:"")}async function ni(r,o,d){let c=[];for(let x=r;x<=o;x+=4)(!_t.has(x)||kt.has(x)&&kt.get(x)<ht)&&c.push(x);if(c.length===0)return;let h=rt,m=ft,v=await Q(c,4,async x=>{if(d!==G)return null;let w=await Et(m+"/"+x,ut,Pt);if(w===null)return null;let T=xe(w,ut,0);return[O.score(h,T),h.lower?O.score(h.lower,T):null]});d!==G||h!==rt||c.forEach((x,w)=>{v[w]===null?kt.set(x,(kt.get(x)||0)+1):kt.delete(x),_t.set(x,v[w]===null?h.usual:v[w][0]),h.lower&&Nt.set(x,v[w]===null?h.lower.usual:v[w][1])})}async function Ai(r,o){let d=ft;return(await Q(r,4,async c=>{if(o!==G)return null;let h=await Et(d+"/"+c,ut,Pt);return h===null?null:xe(h,ut,0)})).filter(c=>c!==null)}function Ci(r){if(r.length===0)return null;let o=O.track(r.length,ut,Pt);return r.forEach((d,c)=>o.add(c,d)),o.logo()}async function ln(r,o,d){let c=[];for(let x=r-1200;x<=Math.min(o,r+1200);x+=28)c.push(x);let h=await Ai(c,d);if(d!==G)return;if(h.length===0){Ii(r);return}let m=Ci(h);m!==null&&m.channel&&be.set(ft,O.alone(m));let v=null;if(m===null){let x=be.get(ft);if(x&&O.seenIn(x,h,.4))v=x;else if(ve!==ft){let w=await cn(r,d);if(d!==G)return;w!==null&&(be.set(ft,w),O.seenIn(w,h,.4)&&(v=w))}}Jt=r,rt=v||m,_t=new Map,Nt=new Map,kt=new Map,Qt=rt===null?"none in "+h.length+" pictures":"strength "+Math.round(rt.strength)+(rt.lower?", lower one "+Math.round(rt.lower.strength):"")+(v!==null?", kept":""),rt===null?Ii(r):$t=0}function Ii(r){Jt=r-900+Math.min(900,120*2**$t),120*2**$t<900&&$t++}async function cn(r,o){let d=null;for(let c=0;c<3;c++){let h=r-1200-c*2*1200,m=[];for(let w=h-2*1200;w<h;w+=28)m.push(w);let v=await Ai(m,o);if(o!==G)return null;if(v.length===0){if(c===0)return null;break}let x=Ci(v);if(x!==null&&x.channel){d=O.alone(x);break}}return ve=ft,d}function Mi(r){let o=r;for(;_t.has(o-4);)o-=4;let d=[],c=[];for(let m=o;_t.has(m);m+=4)d.push(_t.get(m)),rt.lower&&c.push(Nt.has(m)?Nt.get(m):rt.lower.usual);let h=d.map(()=>!0);return{first:o,gone:O.gone(d,rt.usual,h),lowerGone:rt.lower?O.gone(c,rt.lower.usual,h):null}}async function dn(r,o,d){let c=Math.floor(r/4)*4,h=Math.floor((o-12)/4)*4;if(c>h)return;let m=Math.abs(c-Jt),v=Xt.some(w=>w[0]<=c&&c<=w[1])&&m<=900+O.LOGO_MAX_S;if(m>900&&!v&&await ln(c,h,d),rt===null||d!==G)return;await ni(c-64,Math.min(h,c+88),d);for(let w=0;w<4;w++){if(d!==G||!_t.has(c))return;let T=Mi(c),N=T.gone.length,V=T.first+N*4,et=O.runs(O.solid(T.gone),O.BRIDGE).concat(T.lowerGone?O.runs(O.solid(T.lowerGone),O.BRIDGE):[]),H=et.some(U=>U[1]+O.AROUND>=N&&(N-U[0])*4<=mt),P=(c-T.first)/4,j=et.some(U=>U[0]<O.AROUND&&U[1]>=P&&(U[1]+1)*4<=mt);if(H&&V<=h)await ni(V,Math.min(h,V+120),d);else if(j&&T.first>c-mt)await ni(T.first-120,T.first-4,d);else break}if(d!==G||rt===null||!_t.has(c))return;let x=Mi(c);Xt=O.logoBreaks(x.gone,x.first,4,x.lowerGone);for(let w of Array.from(_t.keys()))w<c-yt&&_t.delete(w);for(let w of Array.from(Nt.keys()))w<c-yt&&Nt.delete(w);for(let w of Array.from(kt.keys()))w<c-yt&&kt.delete(w)}function si(){let r=p.liveRange(),o=p.currentTime();if(!r||typeof o!="number"||!isFinite(o)||!isFinite(r.end))return null;let d=p.absoluteTime(o),c=p.absoluteTime(r.end),h=Date.now()/1e3;return typeof d!="number"||typeof c!="number"||!(d>h-86400&&d<h+600)||!(c>=d)?null:{at:d,end:c,wall:h}}async function hn(r){if(ce!==r){ce=r;try{let o=si(),d=it;if(it=qt,o===null)return;let c=o.end-o.at>60;if((c||f)&&Date.now()-Yt>=Re&&It&&(Yt=Date.now(),await en(r)),!c)return;f&&r===G&&await an(o.at,o.end,o.wall,d,r),ft!==null&&r===G&&await dn(o.at,o.end,r)}catch(o){Qt="error: "+String(o&&o.message).slice(0,40)}finally{ce===r&&(ce=0)}}}function un(){let r=null;try{let o=p.state();if(Ft!==null&&(o==="playing"||o==="paused")){let d=p.currentTime();if(zt!==null&&o==="playing"){let h=zt;zt=null,h.mine===G&&Ji(h.url,h.name,h.mine)}let c=h=>[h[0],h[1]-32];if(Kt){if(!p.joining()){let h=si();if(h!==null){let m=N=>h.at>=N[0]&&h.at<N[1]-1&&N[1]<=h.end-2,v=Xt.map(N=>[O.offeredFrom(N,$),O.reachSeparated(c(N),$)[1]]),x=$.filter(m)[0],w=v.filter(N=>N[1]<=h.end-2),T=le.filter(m)[0]||x&&[x[0],O.askedEnd(x,w)]||v.filter(m)[0];if(T){let N=p.mediaTime(T[1]);typeof N=="number"&&isFinite(N)&&N>d&&(r=N)}}Date.now()-u>=$e&&(u=Date.now(),hn(G))}}else{let h=w=>d>=w[0]&&d<w[1]-1,m=Mt.filter(h)[0],v=Bt.map(w=>[O.offeredFrom(w,Mt),O.reachSeparated(c(w),Mt)[1]]),x=m?[m[0],O.askedEnd(m,v)]:v.filter(h)[0];x&&(r=x[1])}}}catch{r=null}b=r,_=p.show(b!==null)}function pn(){if(b===null||!_)return!1;let r=b;return b=null,_=p.show(!1),p.seek(r),!0}function fn(){let r={live:Kt,offered:b!==null,skip_to:b};if(Kt){r.marked=Rt,r.logo=ft===null?"no pictures":Qt,r.found=Xt.length,f&&(r.separators=g);try{let o=si();r.clock=o===null?"none":Math.round(Date.now()/1e3-o.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=bt,r.breaks=Bt.map(o=>[Math.round(o[0]),Math.round(o[1])]),r.separators=g,r.separated=Mt.map(o=>[Math.round(o[0]),Math.round(o[1])]);return r}return{load:nt,tick:un,skip:pn,report:fn,played:on}}var Yi="0.1.22";function Tn(){let p=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(p),e=/wv|WebView/i.test(p)||window.navigator.standalone===!0;return t||e}var An={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Ki(p){if(!p)return"Inconnu";let t=p.toLowerCase();return An[t]||p.toUpperCase()}function Ve(p){let t=p.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let i=e,n=e.length%4;n&&(i+="=".repeat(4-n));let s=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(s)}catch{return null}}var vi=class extends oe{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return Vi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Tn(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Yi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(i=>this._parseChannel(i)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(i&&i.children){let n=i.children.filter(s=>s.media_content_id.startsWith("cast:")).map(s=>({mediaContentId:s.media_content_id,title:s.title}));this._castTargets=n,this._isMobile&&n.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=n[0].mediaContentId),console.log(`[Molotov Panel] Found ${n.length} cast targets`)}}catch(i){console.error("[Molotov Panel] Failed to fetch cast targets:",i),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});i&&i.children?(this._recordings=i.children.map(n=>{let s=Ve(n.media_content_id);return{mediaContentId:n.media_content_id,title:n.title,thumbnail:n.thumbnail,description:s?.desc||null,isFolder:!!s?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(i){console.error("[Molotov Panel] Failed to load recordings:",i),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(i=>i.isFolder);e.length>0&&(await Promise.all(e.map(i=>this._fetchRecordingEpisodes(i))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let i=new Map;for(let s of e.children){if(!s.media_content_id.startsWith("tonight_program:"))continue;let l=s.media_content_id.split(":");if(l.length<6)continue;let y=l[1],E=decodeURIComponent(l[2]),L=decodeURIComponent(l[3]),J=parseInt(l[4])*1e3,F=parseInt(l[5])*1e3,lt=l.length>6?decodeURIComponent(l.slice(6).join(":")):"",at=s.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let ct=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ct&&(at=ct[1]);let dt={mediaContentId:s.media_content_id,title:at,thumbnail:s.thumbnail,start:J,end:F,description:lt};i.has(y)||i.set(y,{id:y,name:E,thumbnail:L,programs:[]}),i.get(y).programs.push(dt)}let n=Array.from(i.values());for(let s of n)s.programs.sort((l,y)=>l.start-y.start);this._tonightChannels=n,console.log(`[Molotov Panel] Loaded tonight EPG for ${n.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedRecordings[i]){this._expandedRecordings={...this._expandedRecordings,[i]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[i]||await this._fetchRecordingEpisodes(e);let n=this._recordingEpisodes[i]||[];if(n.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(n.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(n[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[i]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=t.mediaContentId;i.startsWith("recording:")&&(i=i.substring(10));let n=this._buildPlayMediaId(`replay:${i}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"recording"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._recordingEpisodes={...this._recordingEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch recording episodes:",n),this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording episode failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let i=e[1],n=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return n?`cast:${i}:${n}:${t}`:`cast:${i}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let i=Ve(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:i?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[i,n]=e.split("|"),s=null;if(n)try{let at=n,ct=n.length%4;ct&&(at+="=".repeat(4-ct)),s=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let l=i.split(":"),y,E,L;l[0]==="program"?(y=l[1],E=l[2]?parseInt(l[2])*1e3:null,L=l[3]?parseInt(l[3])*1e3:null):l[0]==="live"&&(y=l[1]);let J=t.title.split(" - "),F=J[0],lt=J.slice(1).join(" - ")||"Direct";return{id:y,name:F,thumbnail:t.thumbnail,mediaContentId:i,currentProgram:{title:lt,description:s,start:E,end:L},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let i=e.id;if(this._expandedChannels[i]){this._expandedChannels={...this._expandedChannels,[i]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[i]:!0},this._channelPrograms[i]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let i=t.id;this._loadingPrograms={...this._loadingPrograms,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${i}`,media_content_type:"channel"});if(n&&n.children){let s=n.children.filter(l=>l.media_content_id.startsWith("replay:")).map(l=>this._parseReplayItem(l,t));this._channelPrograms={...this._channelPrograms,[i]:s}}}catch(n){console.error("[Molotov Panel] Failed to fetch channel replays:",n),this._channelPrograms={...this._channelPrograms,[i]:[]}}this._loadingPrograms={...this._loadingPrograms,[i]:!1},this.requestUpdate()}_parseReplayItem(t,e){let i=Ve(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:i?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play replay failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let i=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(i!==this._searchToken)return;if(n&&n.children){let s=n.children.filter(y=>y.media_content_id.startsWith("search_result:")).map(y=>this._parseSearchResult(y)),l=await this._filterResultsWithEpisodes(s,e,i);if(i!==this._searchToken)return;this._searchResults=l,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(n){if(i!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",n),this._searchResults=[]}i===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,i){let n=t.map(async l=>{try{let y=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:l.mediaContentId,media_content_type:"search_result"});if(y&&y.children){let E=this._parseEpisodeChildren(y.children);if(E.length>0)return(i===void 0||i===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[l.mediaContentId]:E}),l}return null}catch(y){return console.error(`[Molotov Panel] Failed to check episodes for "${l.title}":`,y),null}});return(await Promise.all(n)).filter(l=>l!==null)}_parseSearchResult(t){let e=Ve(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedResults[i]){this._expandedResults={...this._expandedResults,[i]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[i]:!0},this._resultEpisodes[i]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"search_result"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._resultEpisodes={...this._resultEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch episodes:",n),this._resultEpisodes={...this._resultEpisodes,[i]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[i]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,i,n){for(let s of Object.values(i)){let l=s.findIndex(y=>y.mediaContentId===t.mediaContentId);if(l!==-1){this._episodePlaylist=s,this._episodeIndex=l,this._episodeParentTitle=e,this._episodeIsRecording=n;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play episode failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],n=(e.attributes.local_streams||{})[this._sessionId];if(n&&n.url&&this._localPlaybackInitiated){let s=n.url,l=n.drm,y=n.selected_track;if(!this._playing||this._currentStreamUrl!==s){this._currentStreamUrl=s,this._streamData={url:s,drm:l,selectedTrack:y,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:n.live_thumbnails_url,recording:n.recording,separated_breaks:n.separated_breaks,sheets:n.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let E=this._selectedChannel;E?.currentProgram?.start&&E?.currentProgram?.end?(this._isLive=!0,this._programStart=E.currentProgram.start,this._programEnd=E.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let s=e.attributes.active_casts,l=e.attributes.cast_target;this._activeCasts=s,this._focusedCastHost=l||null;let y=l?s[l]?.skip_to:null;this._castSkipTo=typeof y=="number"?y:null,(!this._castPlaying||this._castTarget!==l)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=l,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",l,"total casts:",Object.keys(s).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let i=this._streamData.drm;i&&i.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:i.license_url,httpRequestHeaders:i.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Wi(this._adSkipEnv(t,e));let n=this._streamData.selectedTrack,s="fr";n?.track_audio&&(s=n.track_audio),e.setInitialMediaSettingsFor("audio",{lang:s}),n?.track_text&&e.setInitialMediaSettingsFor("text",{lang:n.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,l=>{let y=l.error?.message||l.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",y),this._playerError=y,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,n),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,l=>{this._player===e&&this._adSkip&&l.request&&l.request.mediaType==="video"&&l.response&&this._adSkip.played(l.request.url,l.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let i=()=>{try{let n=e.timeAsUTC();return typeof n=="number"&&isFinite(n)?n:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:n=>{let s=i();return s===null?null:s+(n-t.currentTime)},mediaTime:n=>{let s=i();return s===null?null:t.currentTime+(n-s)},show:n=>(this._adOffer!==n&&(this._adOffer=n,this.requestUpdate()),n),seek:n=>{t.currentTime=n}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((s,l)=>({index:l,lang:s.lang,label:Ki(s.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(s=>s.index===e.index));let i=this._player.getTracksFor("text")||[];if(this._textTracks=i.map((s,l)=>({index:l,lang:s.lang,label:Ki(s.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let s=this._player.getCurrentTrackFor("text");s&&(this._selectedTextIndex=i.findIndex(l=>l.index===s.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let i=t.getTracksFor("audio");if(!i||i.length===0)return;let s=t.getCurrentTrackFor("audio")?.lang||"",l="fr";if(e?.track_audio&&(l=e.track_audio),s!==l&&s!=="fra"&&s!=="fre"){let y=i.find(E=>E.lang===l||E.lang==="fra"||E.lang==="fre");!y&&(s==="en"||s==="eng"||s==="qaa")&&(y=i.find(E=>E.lang!=="en"&&E.lang!=="eng"&&E.lang!=="qaa")),y&&(console.log("[Molotov Panel] Switching audio to:",y.lang),t.setCurrentTrack(y))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let i=document.createElement("script");i.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",i.crossOrigin="anonymous",i.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},i.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(i)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let i=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,i))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let i=t.currentTarget.getBoundingClientRect(),n=(t.clientX-i.left)/i.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let l=this._player.duration(),y=n*l;this._player.seek(y)}}else if(this._duration){let s=this.shadowRoot.querySelector("video");s&&(s.currentTime=n*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let i=this.shadowRoot.querySelector("video");i&&(i.volume=e,i.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Math.floor(t%60);return e>0?`${e}:${i.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`:`${i}:${n.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let i=t-this._programStart;return Math.min(100,Math.max(0,i/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,i=this._castPlaying&&!this._castMinimized,n=!e&&!i;return k`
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
    `}_renderTonightProgram(t,e){let i=this._formatClockTime(t.start),n=this._formatClockTime(t.end),s=Date.now(),l=t.start<=s&&t.end>s,y=t.end<=s;return k`
      <div
        class="tonight-program ${l?"live":""} ${y?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${E=>this._activateOnKey(E,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?k`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${E=>E.target.style.display=""} @error=${E=>E.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${i} - ${n}
            ${l?k`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?k`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let i=this._getEntityId();if(!i)return;this._episodePlaylist=[],this._episodeIndex=-1;let n=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let s=Date.now();this._isLive=t.start<=s&&t.end>s,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let l=this._buildPlayMediaId(n);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:l,media_content_type:"video"})}catch(l){console.error("[Molotov Panel] Play tonight program failed:",l),this._playerError=l.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,i=this._expandedRecordings[e],n=this._recordingEpisodes[e]||[],s=this._loadingRecordingEpisodes[e],l=this._recordingEpisodes[e]!==void 0,y=!t.isFolder||l&&n.length<=1;return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${E=>this._toggleRecordingExpand(E,t)}
          @keydown=${E=>this._activateOnKey(E,()=>this._toggleRecordingExpand(E,t))}
        >
          ${y?k`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:k`<ha-icon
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
                ${s?k`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(E=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(E,t.title)}
                          @keydown=${L=>this._activateOnKey(L,()=>this._playRecordingEpisode(E,t.title))}
                        >
                          ${E.thumbnail?k`<img class="episode-thumb" src=${E.thumbnail} loading="lazy" @load=${L=>L.target.style.display=""} @error=${L=>L.target.style.display="none"} />`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,i=this._expandedResults[e],n=this._resultEpisodes[e]||[],s=this._loadingEpisodes[e];return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${l=>this._toggleResultExpand(l,t)}
          @keydown=${l=>this._activateOnKey(l,()=>this._toggleResultExpand(l,t))}
        >
          <ha-icon
            class="expand-icon ${i?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?k`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${l=>l.target.style.display=""} @error=${l=>l.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?k`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${i?k`
              <div class="episodes-list">
                ${s?k`<div class="episodes-loading">Chargement des episodes...</div>`:n.length>0?n.map(l=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(l,t.title)}
                          @keydown=${y=>this._activateOnKey(y,()=>this._playEpisode(l,t.title))}
                        >
                          ${l.thumbnail?k`<img class="episode-thumb" src=${l.thumbnail} loading="lazy" @load=${y=>y.target.style.display=""} @error=${y=>y.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${l.title}</div>
                            ${l.description?k`<div class="episode-desc">${l.description}</div>`:""}
                          </div>
                        </div>
                      `):k`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,i=e?.start?this._formatClockTime(e.start):"",n=e?.end?this._formatClockTime(e.end):"",s=i&&n?`${i} - ${n}`:"",l=this._expandedChannels[t.id],y=this._channelPrograms[t.id]||[],E=this._loadingPrograms[t.id];return k`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${L=>L.target.style.display=""} @error=${L=>L.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${L=>this._activateOnKey(L,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${s?k`<span class="program-time">(${s})</span>`:""}
              </div>
              ${e?.description?k`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${l?"expanded":""}"
              @click=${L=>this._toggleChannelExpand(L,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${l?k`
              <div class="replay-list">
                ${E?k`<div class="replay-loading">Chargement...</div>`:y.length>0?y.map(L=>k`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(L)}
                          @keydown=${J=>this._activateOnKey(J,()=>this._playReplay(L))}
                        >
                          ${L.thumbnail?k`<img class="replay-thumb" src=${L.thumbnail} loading="lazy" @load=${J=>J.target.style.display=""} @error=${J=>J.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${L.title}</span>
                            ${L.description?k`<span class="replay-item-desc">${L.description}</span>`:""}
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
        ${t.map(([e,i])=>{let n=e===this._focusedCastHost,s=i.title||e,l=i.state==="playing";return k`
            <div
              class="cast-chip ${n?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${y=>this._activateOnKey(y,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${l?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${s}</span>
              <span class="chip-stop" @click=${y=>this._stopSpecificCast(y,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let i=this._activeCasts[t];if(!i)return;let n=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:n}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=i.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(s){console.error("[Molotov Panel] Focus cast failed:",s)}}async _stopSpecificCast(t,e){t.stopPropagation();let i=this._getEntityId();if(!i||!this._activeCasts[e])return;let s=e;try{await this.hass.callService("media_player","select_source",{entity_id:i,source:s}),await new Promise(l=>setTimeout(l,200)),await this.hass.callService("media_player","media_stop",{entity_id:i}),console.log("[Molotov Panel] Stopped cast:",e)}catch(l){console.error("[Molotov Panel] Stop specific cast failed:",l)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(i){console.error("[Molotov Panel] Cast seek failed:",i)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let n=t.currentTarget.getBoundingClientRect(),l=(t.clientX-n.left)/n.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:l}),this._setCastPosition(l)}catch(y){console.error("[Molotov Panel] Seek failed:",y)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let i=parseFloat(t.target.value);this._volume=i;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:i})}catch(n){console.error("[Molotov Panel] Volume change failed:",n)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",vi);console.log(`[Molotov Panel] Registered - v${Yi}`);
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
