var ni=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var te=(p,t,e=null)=>{for(;t!==e;){let i=t.nextSibling;p.removeChild(t),t=i}};var St=`{{lit-${String(Math.random()).slice(2)}}}`,si=`<!--${St}-->`,Ci=new RegExp(`${St}|${si}`),ue="$lit$",ee=class{constructor(t,e){this.parts=[],this.element=e;let i=[],n=[],s=document.createTreeWalker(e.content,133,null,!1),l=0,m=-1,E=0,{strings:O,values:{length:J}}=t;for(;E<J;){let F=s.nextNode();if(F===null){s.currentNode=n.pop();continue}if(m++,F.nodeType===1){if(F.hasAttributes()){let lt=F.attributes,{length:at}=lt,ct=0;for(let dt=0;dt<at;dt++)Ii(lt[dt].name,ue)&&ct++;for(;ct-- >0;){let dt=O[E],Dt=Le.exec(dt)[2],mt=Dt.toLowerCase()+ue,yt=F.getAttribute(mt);F.removeAttribute(mt);let ht=yt.split(Ci);this.parts.push({type:"attribute",index:m,name:Dt,strings:ht}),E+=ht.length-1}}F.tagName==="TEMPLATE"&&(n.push(F),s.currentNode=F.content)}else if(F.nodeType===3){let lt=F.data;if(lt.indexOf(St)>=0){let at=F.parentNode,ct=lt.split(Ci),dt=ct.length-1;for(let Dt=0;Dt<dt;Dt++){let mt,yt=ct[Dt];if(yt==="")mt=Ct();else{let ht=Le.exec(yt);ht!==null&&Ii(ht[2],ue)&&(yt=yt.slice(0,ht.index)+ht[1]+ht[2].slice(0,-ue.length)+ht[3]),mt=document.createTextNode(yt)}at.insertBefore(mt,F),this.parts.push({type:"node",index:++m})}ct[dt]===""?(at.insertBefore(Ct(),F),i.push(F)):F.data=ct[dt],E+=dt}}else if(F.nodeType===8)if(F.data===St){let lt=F.parentNode;(F.previousSibling===null||m===l)&&(m++,lt.insertBefore(Ct(),F)),l=m,this.parts.push({type:"node",index:m}),F.nextSibling===null?F.data="":(i.push(F),m--),E++}else{let lt=-1;for(;(lt=F.data.indexOf(St,lt+1))!==-1;)this.parts.push({type:"node",index:-1}),E++}}for(let F of i)F.parentNode.removeChild(F)}},Ii=(p,t)=>{let e=p.length-t.length;return e>=0&&p.slice(e)===t},we=p=>p.index!==-1,Ct=()=>document.createComment(""),Le=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ri=133;function oi(p,t){let{element:{content:e},parts:i}=p,n=document.createTreeWalker(e,ri,null,!1),s=Se(i),l=i[s],m=-1,E=0,O=[],J=null;for(;n.nextNode();){m++;let F=n.currentNode;for(F.previousSibling===J&&(J=null),t.has(F)&&(O.push(F),J===null&&(J=F)),J!==null&&E++;l!==void 0&&l.index===m;)l.index=J!==null?-1:l.index-E,s=Se(i,s),l=i[s]}O.forEach(F=>F.parentNode.removeChild(F))}var pn=p=>{let t=p.nodeType===11?0:1,e=document.createTreeWalker(p,ri,null,!1);for(;e.nextNode();)t++;return t},Se=(p,t=-1)=>{for(let e=t+1;e<p.length;e++){let i=p[e];if(we(i))return e}return-1};function Mi(p,t,e=null){let{element:{content:i},parts:n}=p;if(e==null){i.appendChild(t);return}let s=document.createTreeWalker(i,ri,null,!1),l=Se(n),m=0,E=-1;for(;s.nextNode();)for(E++,s.currentNode===e&&(m=pn(t),e.parentNode.insertBefore(t,e));l!==-1&&n[l].index===E;){if(m>0){for(;l!==-1;)n[l].index+=m,l=Se(n,l);return}l=Se(n,l)}}var fn=new WeakMap;var ie=p=>typeof p=="function"&&fn.has(p);var gt={},Oe={};var Ht=class{constructor(t,e,i){this.__parts=[],this.template=t,this.processor=e,this.options=i}update(t){let e=0;for(let i of this.__parts)i!==void 0&&i.setValue(t[e]),e++;for(let i of this.__parts)i!==void 0&&i.commit()}_clone(){let t=ni?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],i=this.template.parts,n=document.createTreeWalker(t,133,null,!1),s=0,l=0,m,E=n.nextNode();for(;s<i.length;){if(m=i[s],!we(m)){this.__parts.push(void 0),s++;continue}for(;l<m.index;)l++,E.nodeName==="TEMPLATE"&&(e.push(E),n.currentNode=E.content),(E=n.nextNode())===null&&(n.currentNode=e.pop(),E=n.nextNode());if(m.type==="node"){let O=this.processor.handleTextExpression(this.options);O.insertAfterNode(E.previousSibling),this.__parts.push(O)}else this.__parts.push(...this.processor.handleAttributeExpressions(E,m.name,m.strings,this.options));s++}return ni&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Ri=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:p=>p}),gn=` ${St} `,Ut=class{constructor(t,e,i,n){this.strings=t,this.values=e,this.type=i,this.processor=n}getHTML(){let t=this.strings.length-1,e="",i=!1;for(let n=0;n<t;n++){let s=this.strings[n],l=s.lastIndexOf("<!--");i=(l>-1||i)&&s.indexOf("-->",l+1)===-1;let m=Le.exec(s);m===null?e+=s+(i?gn:si):e+=s.substr(0,m.index)+m[1]+m[2]+ue+m[3]+St}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Ri!==void 0&&(e=Ri.createHTML(e)),t.innerHTML=e,t}};var Fe=p=>p===null||!(typeof p=="object"||typeof p=="function"),Ue=p=>Array.isArray(p)||!!(p&&p[Symbol.iterator]),pe=class{constructor(t,e,i){this.dirty=!0,this.element=t,this.name=e,this.strings=i,this.parts=[];for(let n=0;n<i.length-1;n++)this.parts[n]=this._createPart()}_createPart(){return new ke(this)}_getValue(){let t=this.strings,e=t.length-1,i=this.parts;if(e===1&&t[0]===""&&t[1]===""){let s=i[0].value;if(typeof s=="symbol")return String(s);if(typeof s=="string"||!Ue(s))return s}let n="";for(let s=0;s<e;s++){n+=t[s];let l=i[s];if(l!==void 0){let m=l.value;if(Fe(m)||!Ue(m))n+=typeof m=="string"?m:String(m);else for(let E of m)n+=typeof E=="string"?E:String(E)}}return n+=t[e],n}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},ke=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==gt&&(!Fe(t)||t!==this.value)&&(this.value=t,ie(t)||(this.committer.dirty=!0))}commit(){for(;ie(this.value);){let t=this.value;this.value=gt,t(this)}this.value!==gt&&this.committer.commit()}},ne=class p{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ct()),this.endNode=t.appendChild(Ct())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ct()),t.__insert(this.endNode=Ct())}insertAfterPart(t){t.__insert(this.startNode=Ct()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}let t=this.__pendingValue;t!==gt&&(Fe(t)?t!==this.value&&this.__commitText(t):t instanceof Ut?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Ue(t)?this.__commitIterable(t):t===Oe?(this.value=Oe,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let i=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=i:this.__commitNode(document.createTextNode(i)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Ht&&this.value.template===e)this.value.update(t.values);else{let i=new Ht(e,t.processor,this.options),n=i._clone();i.update(t.values),this.__commitNode(n),this.value=i}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,i=0,n;for(let s of t)n=e[i],n===void 0&&(n=new p(this.options),e.push(n),i===0?n.appendIntoPart(this):n.insertAfterPart(e[i-1])),n.setValue(s),n.commit(),i++;i<e.length&&(e.length=i,this.clear(n&&n.endNode))}clear(t=this.startNode){te(this.startNode.parentNode,t.nextSibling,this.endNode)}},Ee=class{constructor(t,e,i){if(this.value=void 0,this.__pendingValue=void 0,i.length!==2||i[0]!==""||i[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=i}setValue(t){this.__pendingValue=t}commit(){for(;ie(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=gt,e(this)}if(this.__pendingValue===gt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=gt}},Pe=class extends pe{constructor(t,e,i){super(t,e,i),this.single=i.length===2&&i[0]===""&&i[1]===""}_createPart(){return new De(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},De=class extends ke{},$i=!1;(()=>{try{let p={get capture(){return $i=!0,!1}};window.addEventListener("test",p,p),window.removeEventListener("test",p,p)}catch{}})();var Te=class{constructor(t,e,i){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=i,this.__boundHandleEvent=n=>this.handleEvent(n)}setValue(t){this.__pendingValue=t}commit(){for(;ie(this.__pendingValue);){let s=this.__pendingValue;this.__pendingValue=gt,s(this)}if(this.__pendingValue===gt)return;let t=this.__pendingValue,e=this.value,i=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),n=t!=null&&(e==null||i);i&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),n&&(this.__options=mn(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=gt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},mn=p=>p&&($i?{capture:p.capture,passive:p.passive,once:p.once}:p.capture);function ai(p){let t=se.get(p.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},se.set(p.type,t));let e=t.stringsArray.get(p.strings);if(e!==void 0)return e;let i=p.strings.join(St);return e=t.keyString.get(i),e===void 0&&(e=new ee(p,p.getTemplateElement()),t.keyString.set(i,e)),t.stringsArray.set(p.strings,e),e}var se=new Map;var Wt=new WeakMap,li=(p,t,e)=>{let i=Wt.get(t);i===void 0&&(te(t,t.firstChild),Wt.set(t,i=new ne(Object.assign({templateFactory:ai},e))),i.appendInto(t)),i.setValue(p),i.commit()};var Be=class{handleAttributeExpressions(t,e,i,n){let s=e[0];return s==="."?new Pe(t,e.slice(1),i).parts:s==="@"?[new Te(t,e.slice(1),n.eventContext)]:s==="?"?[new Ee(t,e.slice(1),i)]:new pe(t,e,i).parts}handleTextExpression(t){return new ne(t)}},ci=new Be;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(p,...t)=>new Ut(p,t,"html",ci);var Li=(p,t)=>`${p}--${t}`,ze=!0;typeof window.ShadyCSS>"u"?ze=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),ze=!1);var bn=p=>t=>{let e=Li(t.type,p),i=se.get(e);i===void 0&&(i={stringsArray:new WeakMap,keyString:new Map},se.set(e,i));let n=i.stringsArray.get(t.strings);if(n!==void 0)return n;let s=t.strings.join(St);if(n=i.keyString.get(s),n===void 0){let l=t.getTemplateElement();ze&&window.ShadyCSS.prepareTemplateDom(l,p),n=new ee(t,l),i.keyString.set(s,n)}return i.stringsArray.set(t.strings,n),n},vn=["html","svg"],xn=p=>{vn.forEach(t=>{let e=se.get(Li(t,p));e!==void 0&&e.keyString.forEach(i=>{let{element:{content:n}}=i,s=new Set;Array.from(n.querySelectorAll("style")).forEach(l=>{s.add(l)}),oi(i,s)})})},Oi=new Set,wn=(p,t,e)=>{Oi.add(p);let i=e?e.element:document.createElement("template"),n=t.querySelectorAll("style"),{length:s}=n;if(s===0){window.ShadyCSS.prepareTemplateStyles(i,p);return}let l=document.createElement("style");for(let O=0;O<s;O++){let J=n[O];J.parentNode.removeChild(J),l.textContent+=J.textContent}xn(p);let m=i.content;e?Mi(e,l,m.firstChild):m.insertBefore(l,m.firstChild),window.ShadyCSS.prepareTemplateStyles(i,p);let E=m.querySelector("style");if(window.ShadyCSS.nativeShadow&&E!==null)t.insertBefore(E.cloneNode(!0),t.firstChild);else if(e){m.insertBefore(l,m.firstChild);let O=new Set;O.add(l),oi(e,O)}},Ui=(p,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let i=e.scopeName,n=Wt.has(t),s=ze&&t.nodeType===11&&!!t.host,l=s&&!Oi.has(i),m=l?document.createDocumentFragment():t;if(li(p,m,Object.assign({templateFactory:bn(i)},e)),l){let E=Wt.get(m);Wt.delete(m);let O=E.value instanceof Ht?E.value.template:void 0;wn(i,m,O),te(t,t.firstChild),t.appendChild(m),Wt.set(t,E)}!n&&s&&window.ShadyCSS.styleElement(t.host)};var Di;window.JSCompiler_renameProperty=(p,t)=>p;var _i={toAttribute(p,t){switch(t){case Boolean:return p?"":null;case Object:case Array:return p==null?p:JSON.stringify(p)}return p},fromAttribute(p,t){switch(t){case Boolean:return p!==null;case Number:return p===null?null:Number(p);case Object:case Array:return JSON.parse(p)}return p}},Fi=(p,t)=>t!==p&&(t===t||p===p),di={attribute:!0,type:String,converter:_i,reflect:!1,hasChanged:Fi},hi=1,ui=4,pi=8,fi=16,gi="finalized",fe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,i)=>{let n=this._attributeNameForProperty(i,e);n!==void 0&&(this._attributeToPropertyMap.set(n,i),t.push(n))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,i)=>this._classProperties.set(i,e))}}static createProperty(t,e=di){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let i=typeof t=="symbol"?Symbol():`__${t}`,n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Object.defineProperty(this.prototype,t,n)}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){let s=this[t];this[e]=n,this.requestUpdateInternal(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||di}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(gi)||t.finalize(),this[gi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,i=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let n of i)this.createProperty(n,e[n])}}static _attributeNameForProperty(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,i=Fi){return i(t,e)}static _propertyValueFromAttribute(t,e){let i=e.type,n=e.converter||_i,s=typeof n=="function"?n:n.fromAttribute;return s?s(t,i):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let i=e.type,n=e.converter;return(n&&n.toAttribute||_i.toAttribute)(t,i)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let i=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,i)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,i){e!==i&&this._attributeToProperty(t,i)}_propertyToAttribute(t,e,i=di){let n=this.constructor,s=n._attributeNameForProperty(t,i);if(s!==void 0){let l=n._propertyValueToAttribute(e,i);if(l===void 0)return;this._updateState=this._updateState|pi,l==null?this.removeAttribute(s):this.setAttribute(s,l),this._updateState=this._updateState&~pi}}_attributeToProperty(t,e){if(this._updateState&pi)return;let i=this.constructor,n=i._attributeToPropertyMap.get(t);if(n!==void 0){let s=i.getPropertyOptions(n);this._updateState=this._updateState|fi,this[n]=i._propertyValueFromAttribute(e,s),this._updateState=this._updateState&~fi}}requestUpdateInternal(t,e,i){let n=!0;if(t!==void 0){let s=this.constructor;i=i||s.getPropertyOptions(t),s._valueHasChanged(this[t],e,i.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),i.reflect===!0&&!(this._updateState&fi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,i))):n=!1}!this._hasRequestedUpdate&&n&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|ui;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&ui}get hasUpdated(){return this._updateState&hi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(i){throw t=!1,this._markUpdated(),i}t&&(this._updateState&hi||(this._updateState=this._updateState|hi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~ui}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,i)=>this._propertyToAttribute(i,this[i],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Di=gi;fe[Di]=!0;var Bi=Element.prototype,ws=Bi.msMatchesSelector||Bi.webkitMatchesSelector;var je=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,mi=Symbol(),Ae=class{constructor(t,e){if(e!==mi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(je?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},zi=p=>new Ae(String(p),mi),Sn=p=>{if(p instanceof Ae)return p.cssText;if(typeof p=="number")return p;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${p}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},ji=(p,...t)=>{let e=t.reduce((i,n,s)=>i+Sn(n)+p[s+1],p[0]);return new Ae(e,mi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var qi={},re=class extends fe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(s,l)=>s.reduceRight((m,E)=>Array.isArray(E)?e(E,m):(m.add(E),m),l),i=e(t,new Set),n=[];i.forEach(s=>n.unshift(s)),this._styles=n}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!je){let i=Array.prototype.slice.call(e.cssRules).reduce((n,s)=>n+s.cssText,"");return zi(i)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):je?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==qi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(i=>{let n=document.createElement("style");n.textContent=i.cssText,this.renderRoot.appendChild(n)}))}render(){return qi}};re.finalized=!0;re.render=Ui;re.shadowRootOptions={mode:"open"};var U=(()=>{function Ft(c,b){let _=[],o=0;for(;o<c.length;){if(!c[o]){o++;continue}let f=o,g=o+1;for(;g<c.length&&g-f<=b+1;)c[g]&&(f=g),g++;_.push([o,f]),o=f+1}return _}function Ke(c,b,_){let o=0;for(let S of c)S&&o++;if(!(_>0)||o*2<c.length)return null;let f=Ft(c,3).filter(S=>(S[1]-S[0]+1)*_>=60),g=[];for(let S=0;S+1<f.length;S++){let P=f[S],C=f[S+1],z=b+(P[1]+1)*_,$=b+C[0]*_,I=0;for(let L=P[1]+1;L<C[0];L++)c[L]&&I++;$-z>=150&&$-z<=800&&I*2<C[0]-P[1]-1&&g.push([z,$])}return g}function Kt(c,b,_){let o=new Array(c.length).fill(!1);for(let f=0;f<c.length;f++){if(!_[f])continue;let g=[];for(let S=Math.max(0,f-2);S<=Math.min(c.length-1,f+2);S++)_[S]&&g.push(c[S]);g.sort((S,P)=>S-P),o[f]=g[g.length>>1]<.5*b}return o}function oe(c){let b=new Array(c.length).fill(!1);for(let _ of Ft(c,0))if(_[1]-_[0]+1>=5)for(let o=_[0];o<=_[1];o++)b[o]=!0;return b}function _e(c,b,_,o,f){let g=oe(c),S=(I,L)=>{if(I<0||L>g.length)return!1;let q=0;for(let vt=I;vt<L;vt++)g[vt]||q++;return q>=8},P=I=>{let L=(I[1]+1-I[0])*b;return S(I[0]-15,I[0])&&S(I[1]+1,I[1]+1+15)&&L>=150&&L<=1200},C=Ft(g,7);if(!_||!o)return C.filter(P);let z=f?C.filter(I=>I[1]-I[0]+1>=10):C,$=[];for(let I of Ye(z,_,o,b)){let L=z.filter(q=>q[0]>=I[0]&&q[1]<=I[1]);if(P(I)&&(!f||L.length===1||L.some(P)))$.push(I);else for(let q of L)P(q)&&$.push([q[0],q[1]])}return $}function Ye(c,b,_,o){let f=[];for(let g of c){let S=f[f.length-1];S&&(g[1]+1-S[0])*o<=1200&&Xe(S[1]+1,g[0],b,_)?S[1]=g[1]:f.push([g[0],g[1]])}return f}function Xe(c,b,_,o){let f=0;for(let g=c;g<b;g++)(_[g]||o[g])&&f++;return b-c<=29&&f>=b-c-7&&Ce(_,c,b)<=10&&Ce(o,c,b)<=12}function Ce(c,b,_){let o=0,f=0;for(let g=b;g<_;g++)o=c[g]?o+1:0,f=Math.max(f,o);return f}function Ie(c,b,_,o){let f=c,g=o?c.map(($,I)=>!$&&o[I]):null,S=o?c.map(($,I)=>$&&!o[I]):null,P=_e(f,_,S,g,!0);if(o){f=new Array(c.length).fill(!1);let $=new Array(c.length).fill(!1);for(let I of P)for(let L=I[0];L<=I[1];L++)f[L]=c[L]&&o[L],$[L]=c[L]&&!o[L];P=_e(f,_,$,g)}let C=oe(f),z=o?Je(c,o,P,b,_):[];return P.map($=>{let I=Ft(C.slice($[0],$[1]+1),0),L=Me(o?ge(I,$[0],c,o):I);return[b+($[0]+L[0])*_,b+($[0]+L[1]+1)*_]}).concat(z)}function Me(c){let b=0,_=c.length-1;for(;_>b&&c[_][1]-c[_][0]+1<10;)_--;for(;b<_&&c[b][1]-c[b][0]+1<10;)b++;return[c[b][0],c[_][1]]}function ge(c,b,_,o){let f=[];for(let g of c){let S=f[f.length-1];S&&!Qe(b+S[1]+1,b+g[0],_,o)?S[1]=g[1]:f.push([g[0],g[1]])}return f}function Qe(c,b,_,o){let f=0;for(let g=c;g<b;g++)if(!_[g]&&!o[g]||(f=o[g]?0:f+1,f>=5))return!0;return!1}function Je(c,b,_,o,f){let g=oe(c),S=(C,z)=>{if(C<0||z>g.length)return!1;let $=0;for(let I=C;I<z;I++)g[I]||$++;return $>=12},P=[];for(let C of _e(b,f)){if(_.some(q=>q[0]<=C[1]&&C[0]<=q[1]))continue;let z=0;for(let q=C[0];q<=C[1];q++)c[q]&&z++;if(z<.5*(C[1]-C[0]+1))continue;let $=-1,I=-1;for(let q=C[0];q<=C[1];q++)g[q]&&($<0&&($=q),I=q+1);if($<0||(I-$)*f<150||!S($-15,$)||!S(I,I+15))continue;let L=Me(ge(Ft(g.slice(C[0],C[1]+1),0),C[0],c,b));P.push([o+(C[0]+L[0])*f,o+(C[0]+L[1]+1)*f])}return P}function me(c,b){if(c===null)return b||[];if(b===null)return c;let _=[];for(let o of c)for(let f of b){let g=Math.max(o[0],f[0]),S=Math.min(o[1],f[1]);S-g<60||_.push([Math.abs(o[0]-f[0])<=90?f[0]:g,Math.abs(o[1]-f[1])<=90?f[1]:S])}return _}function ut(c,b,_){let o=Math.floor(b*.22),f=Math.floor(_*.22),g=o-1,S=f-1,P=g*S,C=[[0,0],[b-o,0],[0,_-f],[b-o,_-f]],z=C.map(()=>new Uint8Array(P>0?c*P:0)),$=new Array(c).fill(!1),I=-1;function L(R,tt){if(!(P<=0||R<0||R>=c||tt.length<b*_)){for(let V=0;V<C.length;V++){let it=C[V][0],et=C[V][1],st=z[V],X=R*P;for(let K=0;K<S;K++){let Z=(et+K)*b+it;for(let Et=0;Et<g;Et++){let xt=tt[Z];st[X++]=Math.min(255,Math.abs(tt[Z+1]-xt)+Math.abs(tt[Z+b]-xt)),Z++}}}$[R]=!0}}function q(R,tt,V){let it=z[R],et=new Uint8Array(P);for(let Z=0;Z<P;Z++){V.fill(0);for(let Y of tt)V[it[Y*P+Z]]++;let Et=0,xt=0;for(;Et+V[xt]<=tt.length>>1;)Et+=V[xt++];et[Z]=xt}let st=Math.max(1,Array.from(et).sort((Z,Et)=>Z-Et)[Math.floor(P*.92)]),X=[],K=0;for(let Z=0;Z<P;Z++)et[Z]>=st&&(X.push(Z),K+=et[Z]);return X.length===0?null:{corner:R,median:et,mask:X,strength:K/X.length,whole:K}}function vt(R,tt,V,it){let et=null;for(let st=R;st<tt;st++){let X=q(st,V,it);X!==null&&(et===null||X.strength>et.strength)&&(et=X)}return et}function de(R,tt){let V=z[R.corner],it=new Float64Array(c),et=[];for(let st of tt){let X=st*P,K=0;for(let Z of R.mask)K+=Math.min(V[X+Z],R.median[Z]);it[st]=K/R.whole,et.push(it[st])}return et.sort((st,X)=>st-X),R.score=it,R.usual=et[et.length>>1],R}function Tt(){let R=[];for(let K=0;K<c;K++)$[K]&&R.push(K);if(P<=0||R.length<30)return null;let tt=new Int32Array(256),V=K=>K!==null&&K.strength>=25?K:null,it=K=>K!==null&&K.strength>=30?K:null,et=vt(2,z.length,R,tt),st=I<0?V(vt(0,2,R,tt)):I<2?q(I,R,tt):null,X=st!==null?st:I<0?V(et):q(I,R,tt);return X===null?null:(I=X.corner,de(X,R),X.lower=st!==null&&it(et)!==null?de(et,R):null,X)}function Jt(R){let tt=C[R.corner][0],V=C[R.corner][1];return{width:b,points:R.mask.map(it=>(V+Math.floor(it/g))*b+tt+it%g),pattern:R.mask.map(it=>R.median[it]),whole:R.whole,usual:R.usual,strength:R.strength,lower:R.lower?Jt(R.lower):null,channel:R.corner<2}}function he(){let R=Tt();return R===null?null:Jt(R)}function At(){let R=Tt();return R===null?null:Kt(R.score,R.usual,$)}return{add:L,logo:he,gone:At,breaks:(R,tt)=>{let V=Tt();if(V===null)return null;let it=V.lower?Kt(V.lower.score,V.lower.usual,$):null;return Ie(Kt(V.score,V.usual,$),R,tt,it)}}}function Pt(c){return c.lower?Object.assign({},c,{lower:null}):c}function j(c,b,_){let o=0;for(let f of b)Bt(c,f)>=.5*c.usual&&o++;return o>=_*b.length}function Bt(c,b){let _=0;for(let o=0;o<c.points.length;o++){let f=c.points[o],g=b[f];_+=Math.min(Math.abs(b[f+1]-g)+Math.abs(b[f+c.width]-g),c.pattern[o])}return _/c.whole}function Yt(c){let b=String(c).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let _ of b){let o;try{o=atob(_)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let f=g=>{if(g<0||g>=o.length)throw new RangeError("short");return o.charCodeAt(g)};try{if(f(13)===5&&!(f(18)&128))return(f(19)&128)!==0;for(let g=16;g+4<=o.length;g++){if(o.substr(g,4)!=="CUEI"||f(g-2)!==2)continue;let S=g+8;if(f(S)&128)continue;S++;let P=f(S);S++,P&128||(S+=1+6*f(S)),P&64&&(S+=5),S+=2+f(S+1);let C=f(S);if([34,48,50,52,54].indexOf(C)>=0)return!0;if([35,49,51,53,55].indexOf(C)>=0)return!1}}catch{return null}return null}return null}function Rt(c){let b=[];if(c.some(_=>_.signalled))for(let _ of c)for(let o of _.marks){if(!o.opens)continue;let f=null;if(o.duration!==null)f=o.at+o.duration;else{let g=_.marks.filter(S=>S.at>o.at).map(S=>S.at);f=g.length>0?Math.min.apply(null,g):_.end}f!==null&&f>o.at&&b.push([o.at,f])}else{let _=o=>o.end-o.start;for(let o=1;o+1<c.length;o++){let f=c[o-1],g=c[o],S=c[o+1];if(f.end===null||g.end===null||S.end===null)continue;_(g)<10&&_(f)>=60&&_(f)<=420&&_(S)>=60&&_(S)<=420&&b.push([f.start,S.end])}if(b.length>0)for(let o=1;o+1<c.length;o++){let f=c[o-1],g=c[o],S=c[o+1];if(f.end===null||g.end===null)continue;_(g)>=60&&_(g)<=420&&_(f)>420&&(S.end===null||_(S)>420)&&b.push([g.start,g.end])}}return ft(b,10)}function ft(c,b){let _=[];for(let o of c.slice().sort((f,g)=>f[0]-g[0])){let f=_[_.length-1];f&&o[0]-f[1]<=b?f[1]=Math.max(f[1],o[1]):_.push([o[0],o[1]])}return _}let zt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},$t=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},zt),bt=10,jt=20,Re=.2,qt=6,ae=90,ye=60,Nt=100,Lt=3,rt=65536,le=1e4;function Xt(c,b){return String.fromCharCode(c[b+4],c[b+5],c[b+6],c[b+7])}function Gt(c){let b=new DataView(c.buffer,c.byteOffset,c.byteLength),_=0;for(;c.length-_>=8;){let o=b.getUint32(_);if(o<8||_+o>rt)return null;if(Xt(c,_)==="moof")return _+o;_+=o}return null}function Qt(c,b,_,o){let f=[],g=_;for(;o-g>=8;){let S=b.getUint32(g);if(S<8||S>o-g)break;f.push({type:Xt(c,g),from:g+8,to:g+S}),g+=S}return f}function be(c){let b=Gt(c);if(b===null||b>c.length)return null;let _=new DataView(c.buffer,c.byteOffset,c.byteLength),o=Qt(c,_,0,b).pop();if(!o||o.type!=="moof")return null;let f=Qt(c,_,o.from,o.to).filter(P=>P.type==="traf")[0];if(!f)return null;let g=[],S=-1;for(let P of Qt(c,_,f.from,f.to)){if(P.type!=="tfhd"&&P.type!=="trun")continue;let C=P.from;if(P.to-C<8)return null;let z=_.getUint32(C)&16777215;if(P.type==="tfhd"){let $=C+8;if(z&1&&($+=8),z&2&&($+=4),z&8&&($+=4),z&16){if($+4>P.to)return null;S=_.getUint32($)}}else{let $=_.getUint32(C+4),I=((z&256?1:0)+(z&512?1:0)+(z&1024?1:0)+(z&2048?1:0))*4,L=C+8+(z&1?4:0)+(z&4?4:0);if($>le||L+$*I>P.to||!(z&512)&&S<0)return null;for(let q=0;q<$;q++)g.push(z&512?_.getUint32(L+(z&256?4:0)):S),L+=I}}return g}function _t(c,b,_,o){let f=[],g=0,S=0;for(let P=0;P<c.length;P++){let C=c[P];if(C>=0&&C<o.tiny){g++,S+=C;continue}g>=bt&&g<=jt&&S<=o.mean*g&&C>o.key&&f.push(b+P*_),g=0,S=0}return f}function Ot(c){let b=[];for(let o of c.slice().sort((f,g)=>f-g)){let f=b[b.length-1];f&&o-f[f.length-1]<=Re||(f&&o-f[f.length-1]<=ye?f.push(o):b.push([o]))}let _=[];for(let o=0;o<b.length;o++){let f=b[o],g=b[o+1],S=_[_.length-1];S&&!(S.length>=Lt&&f[0]-S[S.length-1]<=Nt)&&(S=null),S&&f.length>=Lt?S.push(...f):S&&g&&g.length>=Lt&&g[0]-f[f.length-1]<=Nt?(S.push(...f,...g),o++):_.push(f)}return _.filter(o=>o.length>=qt&&o[o.length-1]-o[0]>=ae).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function kt(c,b){let _=b.filter(o=>o[0]<c[1]&&o[1]>c[1])[0];return _?[c[0],_[1]]:c}function ce(c,b){let _=b.filter(o=>o.first!==void 0&&o[0]<c[1]&&o[1]>c[0]).map(o=>o.first);return _.length>0?Math.max(c[0],Math.min.apply(null,_)):c[0]}function $e(c,b){return b.filter(_=>_[0]<c[1]&&_[1]>c[1]).reduce((_,o)=>Math.max(_,o[1]),c[1])}return{runs:Ft,captionBreaks:Ke,gone:Kt,solid:oe,logoBreaks:Ie,combine:me,track:ut,score:Bt,alone:Pt,seenIn:j,opens:Yt,markedBreaks:Rt,merge:ft,moofEnd:Gt,frameSizes:be,separatorEnds:_t,separatedBreaks:Ot,reachSeparated:kt,offeredFrom:ce,askedEnd:$e,BLACKS:zt,PLAYED:$t,SEP_WIDE_GAP_S:Nt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Gi(p){let mt=U.LOGO_MAX_S+160,yt=mt+120,ht=3,Ge=4096,It=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),Ve=6,He=2,Mt=480,bi=20,We=8,Ft=20,Ke=64,Kt=5,oe=1,_e=8,Ye=60,Xe=4,Ce=3e4,Ie=4e3,Me=150,ge=1e4,Qe=5*60*1e3,Je=10,me=2e4,ut=240,Pt=135,j=0,Bt=null,Yt=!1,Rt=null,ft=null,zt=[],$t=[],bt="none",jt=null,Re=0,qt=new Map,ae=[],ye=0,Nt="none",Lt=[],rt=null,le="none",Xt=-1/0,Gt=0,Qt=new Map,be=null,_t=new Map,Ot=new Map,kt=new Map,ce=0,$e=0,c=null,b=!1,_=null,o=!1,f="none",g=[],S=0,P=new Map,C=new Map,z=[],$=0,I="",L=!1,q=[],vt=[],de=-1/0,Tt=[],Jt=0,he=new Map,At=[],R=null,tt=0,V=[],it=0;function et(r){let a=String(r).indexOf("?");return a<0?String(r):String(r).slice(0,a)}function st(r,a){try{let h=r&&r.contentId,d=!!p.isLive(),u=h?et(h):null;Rt=h||null;let y=a&&a.live_thumbnails_url;ft=d&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null,o=d&&!!(a&&a.separated_breaks===!0);let v=!d&&!!(a&&a.recording)&&u!==null;if(u!==null&&u===Bt&&d===Yt){v&&/^error/.test(bt)&&(jt={url:Rt,name:Bt,mine:j});return}j++,Bt=u,Yt=d,c=null,b=p.show(!1),zt=[],$t=[],bt=v?"waiting":"none",ae=[],ye=0,Nt="none",Lt=[],rt=null,le="none",Xt=-1/0,Gt=0,be=null,_t=new Map,Ot=new Map,kt=new Map,f=o?"waiting":"none",g=[],S=0,P=new Map,C=new Map,z=[],$=0,I="",L=!1,q=[],vt=[],de=-1/0,Tt=[],Jt=0,he=new Map,At=[],R=null,tt=0,V=[],it=0,jt=v?{url:Rt,name:Bt,mine:j}:null,Re=0}catch{bt="error"}}function X(r,a,h){let d=new Array(r.length),u=0,y=async()=>{for(;u<r.length;){let x=u++;d[x]=await h(r[x],x)}},v=[];for(let x=0;x<Math.min(a,r.length);x++)v.push(y());return Promise.all(v).then(()=>d)}async function K(r){let a=new AbortController,h=setTimeout(()=>a.abort(),me);try{let d=await fetch(r,{credentials:"omit",signal:a.signal});if(!d.ok)throw new Error("http "+d.status);return await d.text()}finally{clearTimeout(h)}}function Z(r,a,h){return new Promise(d=>{let u=new Image,y=setTimeout(()=>{u.onload=null,u.onerror=null,d(null)},me);u.crossOrigin="anonymous",u.onload=()=>{clearTimeout(y);try{_===null&&(_=document.createElement("canvas")),(_.width!==a||_.height!==h)&&(_.width=a,_.height=h);let v=_.getContext("2d",{willReadFrequently:!0});v.drawImage(u,0,0,a,h),d(v.getImageData(0,0,a,h).data)}catch{d(null)}},u.onerror=()=>{clearTimeout(y),d(null)},u.src=r})}function Et(r,a,h){let d=new Uint8Array(ut*Pt),u=0;for(let y=0;y<Pt;y++){let v=(y*a+h)*4;for(let x=0;x<ut;x++)d[u++]=r[v]*77+r[v+1]*150+r[v+2]*29>>8,v+=4}return d}function xt(r){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function Y(r,a){let h=[];for(let d=r.firstElementChild;d;d=d.nextElementSibling)d.localName===a&&h.push(d);return h}function wt(r,a){let h=Y(r,"BaseURL")[0];return h&&h.textContent?new URL(h.textContent.trim(),a).href:a}function ve(r,a,h,d){let u=d||Y(r,"Representation")[0];if(!u)return[];let y=Y(r,"SegmentTemplate")[0]||Y(u,"SegmentTemplate")[0],v=y&&y.getAttribute("media");if(!v)return[];let x=Number(y.getAttribute("timescale")||1),w=Number(y.getAttribute("presentationTimeOffset")||0),T=(N,nt,B)=>N.replace(new RegExp("\\$"+nt+"(?:%0(\\d+)d)?\\$","g"),(ot,pt)=>pt?String(B).padStart(Number(pt),"0"):String(B)),M=(N,nt)=>new URL(T(T(v.split("$RepresentationID$").join(u.getAttribute("id")),"Time",N),"Number",nt),a).href,D=[],H=Y(y,"SegmentTimeline")[0];if(H){let N=0,nt=Number(y.getAttribute("startNumber")||1),B=Y(H,"S");for(let ot=0;ot<B.length;ot++){let pt=B[ot];pt.getAttribute("t")!==null&&(N=Number(pt.getAttribute("t")));let Vt=Number(pt.getAttribute("d")),Zt=Number(pt.getAttribute("r")||0);if(!(Vt>0))return[];if(Zt<0){let xe=ot+1<B.length?B[ot+1].getAttribute("t"):null,un=xe!==null?Number(xe):h*x+w;Zt=Math.ceil((un-N)/Vt)-1}if(!(Zt>=0))return[];for(let xe=0;xe<=Zt;xe++)if(D.push({time:(N-w)/x,duration:Vt/x,url:M(N,nt)}),N+=Vt,nt++,D.length>ge)return[]}return D}let Q=Number(y.getAttribute("duration"))/x,A=Number(y.getAttribute("startNumber")||1);if(!(Q>0))return[];let W=0;y.getAttribute("eptDelta")!==null?W=Number(y.getAttribute("eptDelta"))/x:W=(A-1)*Q-w/x,W<0&&-W<Q||(W=0);let G=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):A+Math.ceil((h-W)/Q)-1;if(!(G>=A)||G-A+1>ge)return[];for(let N=A;N<=G;N++)D.push({time:(N-A)*Q+W,duration:Q,url:M("",N)});return D}async function Wi(r,a){if(r.length===0)return null;let h=/<p\b[^>]*>([\s\S]*?)<\/p>/g,d=0,u=await X(r,4,async y=>{if(a!==j)return!0;try{let v=await K(y.url).catch(()=>K(y.url)),x;for(h.lastIndex=0;(x=h.exec(v))!==null;)if(x[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return d++,!0}});if(a!==j)throw new Error("superseded");if(d*20>u.length)throw new Error("captions unread");return U.captionBreaks(u,r[0].time,r[0].duration)}async function Ki(r,a,h,d){if(r.length===0||r.length>Me||h!==1||!(a>0))return null;let u=a,y=U.track(r.length*u,ut,Pt),v=async M=>(await X(M,1,async H=>{if(d!==j)return!1;let Q=await Z(r[H].url,a*ut,Pt);if(Q===null&&d===j&&(Q=await Z(r[H].url,a*ut,Pt)),Q===null)return!1;for(let A=0;A<u;A++)y.add(H*u+A,Et(Q,a*ut,A*ut));return!0})).every(H=>H),x=r.map((M,D)=>D);if(!await v(x.filter(M=>M%2===0)))throw new Error("thumbnails unread");let w=y.gone();if(w===null)return null;let T=M=>{if(M<0||M>=r.length)return!1;for(let D=M*u;D<(M+1)*u;D++)if(w[D])return!0;return!1};if(!await v(x.filter(M=>M%2===1&&(T(M-1)||T(M+1)))))throw new Error("thumbnails unread");return y.breaks(r[0].time,r[0].duration/u)}async function Yi(r,a,h){if(qt.has(a)){let d=qt.get(a);zt=d.breaks,$t=d.separated||[],bt="known",d.separated===null&&await vi(d,h);return}bt="searching";try{let d=new DOMParser().parseFromString(await K(r),"application/xml").documentElement,u=d?Y(d,"Period"):[],y=d?xt(d.getAttribute("mediaPresentationDuration")):NaN;if(d&&(d.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!d||u.length!==1){h===j&&(bt="not a recording");return}let v=wt(u[0],wt(d,r)),x=null,w=null;for(let D of Y(u[0],"AdaptationSet")){let H=Y(D,"Representation")[0],Q=D.getAttribute("mimeType")||H&&H.getAttribute("mimeType")||"",A=D.getAttribute("contentType")||Q.split("/")[0];if(A==="text"&&x===null)x=await Wi(ve(D,v,y),h);else if(A==="image"&&w===null){let W=Y(D,"EssentialProperty").concat(H?Y(H,"EssentialProperty"):[]).filter(N=>/thumbnail_tile$/.test(N.getAttribute("schemeIdUri")||""))[0],G=/^(\d+)x(\d+)$/.exec(W&&W.getAttribute("value")||"");G&&(w=await Ki(ve(D,v,y),Number(G[1]),Number(G[2]),h))}if(h!==j)return}let T=U.combine(x,w).filter(D=>D[0]>0&&D[1]<y),M={breaks:T,separated:null,period:u[0],base:v,total:y};if(qt.set(a,M),qt.size>20&&qt.delete(qt.keys().next().value),h!==j)return;zt=T,bt="found "+T.length+" (captions "+(x===null?"none":x.length)+", logo "+(w===null?"none":w.length)+")",await vi(M,h)}catch(d){h===j&&(bt="error: "+String(d&&d.message).slice(0,40),setTimeout(()=>{h===j&&/^error/.test(bt)&&(jt={url:r,name:a,mine:h})},Qe*2**Math.min(Re++,12)))}}async function vi(r,a){if(r.breaks.length===0){r.separated=[];return}let h=await Xi(r.period,r.base,r.total,r.breaks,a);h!==null&&(r.separated=h,a===j&&($t=h))}async function Xi(r,a,h,d,u){let y=[];ti(r).forEach((A,W)=>{for(let G of ve(A.set,wt(A.rep,wt(A.set,a)),h,A.rep))y.push({time:G.time,duration:G.duration,url:G.url,height:W})});let v=new Map,x=U.SEP_WIDE_GAP_S,w=d.map(A=>[Math.max(0,A[0]-x),Math.min(h,A[1]+x)]),T=()=>{let A=[];return v.forEach(W=>{typeof W!="string"&&A.push(...W)}),A};for(;;){let A=[];y.forEach((G,N)=>{!v.has(N)&&(!L||G.height===It)&&w.some(nt=>G.time+G.duration>nt[0]&&G.time<nt[1])&&A.push(N)});for(let G=0;G<ht&&A.length>0;G++){let N=await X(A,L?He:Ve,B=>u===j?wi(y[B]):"stopped");if(u!==j)return null;let nt=await Si(A.map(B=>y[B]),N);if(u!==j)return null;if(nt){L=!0,A=A.filter(B=>y[B].height===It),G=-1;continue}A.forEach((B,ot)=>v.set(B,N[ot])),A=A.filter((B,ot)=>typeof N[ot]=="string")}let W=xi(w,T(),0,h);if(W.every((G,N)=>G[0]===w[N][0]&&G[1]===w[N][1]))break;w=W}let M=Array.from(v.entries()).filter(([A])=>!L||y[A].height===It);if(M.length===0)return null;let D=M.filter(([,A])=>typeof A=="string").length,H=T();if(f="segments "+M.length+(L?" whole "+It+"p":"")+", blacks "+H.length+(D>0?", failed "+D:""),D*Je>M.length)return null;let Q=U.separatedBreaks(H).filter(A=>d.some(W=>W[0]<=A[0]&&A[1]<=W[1]));return f+=", breaks "+Q.length,Q}function xi(r,a,h,d){let u=U.SEP_WIDE_GAP_S,y=v=>a.some(x=>x>v-u&&x<v+u);return r.map(v=>[v[0]>h&&y(v[0])?Math.max(h,v[0]-u):v[0],v[1]<d&&y(v[1])?Math.min(d,v[1]+u):v[1]])}function Qi(r,a,h,d,u){let y=U.SEP_WIDE_GAP_S,v=r.slice();d?v.push([h-Mt,h+y]):a===null&&!u&&v.push([h-Mt,h+Mt]);for(let w of a||[])v.some(T=>w>=T[0]&&w<=T[1])||v.push([w-y,w+y]);v.sort((w,T)=>w[0]-T[0]);let x=[];for(let w of v){let T=x[x.length-1];T&&w[0]<=T[1]?T[1]=Math.max(T[1],w[1]):x.push([w[0],w[1]])}return x.filter(w=>w[1]>=h-2*Mt)}async function Ji(r){try{let a=new DOMParser().parseFromString(await K(Rt),"application/xml").documentElement;if(!a||r!==j)return;let h=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(h)){Nt="no start time";return}let d=Y(a,"Period"),u=d.map(x=>xt(x.getAttribute("start"))),y=null,v=d.map((x,w)=>{let T=isFinite(u[w])?h+u[w]:y!==null?y:h,M=xt(x.getAttribute("duration")),D=isFinite(M)?T+M:w+1<u.length&&isFinite(u[w+1])?h+u[w+1]:null,H=Y(x,"EventStream").filter(A=>(A.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),Q=[];for(let A of H){let W=Number(A.getAttribute("timescale")||1),G=Number(A.getAttribute("presentationTimeOffset")||0);for(let N of Y(A,"Event")){let nt=U.opens(new XMLSerializer().serializeToString(N));if(nt===null)continue;let B=Number(N.getAttribute("duration")||0)/W;Q.push({at:T+(Number(N.getAttribute("presentationTime")||0)-G)/W,duration:B>0?B:null,opens:nt})}}return y=D,{start:T,end:D,marks:Q,signalled:H.length>0}});ae=U.markedBreaks(v),Nt="periods "+d.length+", breaks "+ae.length,o&&(g=Zi(a,h),he=tn(a,h,g),S=Date.now()/1e3,Tt=Tt.filter(x=>{let w=he.get(x.name);return w&&ki(w,x.sizes),!w}))}catch(a){r===j&&(Nt="error: "+String(a&&a.message).slice(0,40))}}function Zi(r,a){let h=[],d=Date.now()/1e3,u=wt(r,Rt);for(let y of Y(r,"Period")){let v=a+(xt(y.getAttribute("start"))||0);ti(y).forEach((x,w)=>{let T=Y(x.set,"SegmentTemplate")[0]||Y(x.rep,"SegmentTemplate")[0];if(!T||!Y(T,"SegmentTimeline")[0])return;let M=wt(x.rep,wt(x.set,wt(y,u)));for(let D of ve(x.set,M,d-v,x.rep)){let H=v+D.time;h.push({time:H,duration:D.duration,url:D.url,height:w,key:w+" "+H})}})}return h}function tn(r,a,h){let d=new Map(h.map(v=>[Ze(v.url),v])),u=Date.now()/1e3,y=wt(r,Rt);for(let v of Y(r,"Period")){let x=a+(xt(v.getAttribute("start"))||0),w=new Set(Array.from(ti(v).values()).map(T=>T.rep));for(let T of Y(v,"AdaptationSet"))if(!(T.getAttribute("contentType")!=="video"&&!/^video\//.test(T.getAttribute("mimeType")||"")))for(let M of Y(T,"Representation")){let D=Number(M.getAttribute("height")||T.getAttribute("height"));if(!U.PLAYED[D]||w.has(M))continue;let H=Y(T,"SegmentTemplate")[0]||Y(M,"SegmentTemplate")[0];if(!H||!Y(H,"SegmentTimeline")[0])continue;let Q=wt(M,wt(T,wt(v,y)));for(let A of ve(T,Q,u-x,M))d.set(Ze(A.url),{time:x+A.time,duration:A.duration,height:D})}}return d}function Ze(r){let a=et(r);return a.slice(a.lastIndexOf("/")+1)}function ti(r){let a=new Map;for(let h of Y(r,"AdaptationSet"))if(!(h.getAttribute("contentType")!=="video"&&!/^video\//.test(h.getAttribute("mimeType")||"")))for(let d of Y(h,"Representation")){let u=Number(d.getAttribute("bandwidth")),y=Number(d.getAttribute("height")||h.getAttribute("height"));if(!(u>0)||!U.BLACKS[y])continue;let v=a.get(y);(!v||u<Number(v.rep.getAttribute("bandwidth")))&&a.set(y,{set:h,rep:d})}return a}async function Ne(r,a){let h=new AbortController,d=setTimeout(()=>h.abort(),me);try{let u={credentials:"omit",signal:h.signal};a!==null&&(u.headers={Range:"bytes=0-"+(a-1)});let y=await fetch(r,u);if(!y.ok)return"http "+y.status;let v=new Uint8Array(await y.arrayBuffer());return a!==null&&v.length>a?v.subarray(0,a):v}catch(u){return String(u&&u.name||"error")}finally{clearTimeout(d)}}async function wi(r){let a=await Ne(r.url,L?null:Ge);if(typeof a=="string")return a;let h=U.moofEnd(a);if(h===null)return"no header";if(h>a.length&&(a=await Ne(r.url,h)),typeof a=="string")return a;let d=U.frameSizes(a);return d===null||d.length===0?"no frames":U.separatorEnds(d,r.time,r.duration/d.length,U.BLACKS[r.height])}async function Si(r,a){if(L||r.length===0||!a.every(y=>y==="TypeError"))return!1;let h=r.filter(y=>y.height===It).pop(),d=h?await Ne(h.url,null):"none",u=typeof d=="string"?d:await Ne(h.url,Ge);return typeof d!="string"&&u==="TypeError"}function en(r){if(r===void 0)return!1;let a=r.times-ht;return a<0||a<Xe&&Date.now()/1e3-r.at>=Ye*2**a}function nn(r,a){try{if(!o||!a)return;let h=U.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(h===null||h.length===0)return;let d=Ze(r),u=he.get(d);u?ki(u,h):(Tt.push({name:d,sizes:h}),Tt.length>Ke&&Tt.shift())}catch{}}function ki(r,a){for(let u of U.separatorEnds(a,r.time,r.duration/a.length,U.PLAYED[r.height]))q.push(u);let h=[];for(let u of vt.concat([[r.time,r.time+r.duration]]).sort((y,v)=>y[0]-v[0])){let y=h[h.length-1];y&&u[0]<=y[1]+.1?y[1]=Math.max(y[1],u[1]):h.push([u[0],u[1]])}de=r.time,Jt++;let d=de-2*Mt;q=q.filter(u=>u>=d),vt=h.filter(u=>u[1]>=d).map(u=>[Math.max(u[0],d),u[1]])}async function sn(r,a,h,d,u){let y=r-Mt,x=g.reduce((N,nt)=>Math.max(N,nt.time+nt.duration),-1/0)+(Date.now()/1e3-S)-_e,w=Math.min(a-oe,x,r+Mt),T=h,M=R===null||r<R-Kt||r>R+(T-tt)+Kt,D=vt.some(N=>N[0]<=r&&N[1]>=r+bi),H=d.some(N=>N[0]<=r-We&&N[1]>=r-We),Q=M&&(R===null||!(D&&H));R=r,tt=T,Q&&(it=T),At=Qi(At,D?q:null,r,Q,T-it<Ft);let A=()=>{let N=[];for(let nt of P.values())for(let B of nt.ends)N.push(B);return N},W=new Set;for(;;){let N=g.filter(B=>(!L||B.height===It)&&B.time+B.duration>y&&B.time<w&&!W.has(B.key)&&At.some(ot=>B.time+B.duration>ot[0]&&B.time<ot[1])&&(!P.has(B.key)||en(C.get(B.key))));if(N.forEach(B=>W.add(B.key)),N.length>0){let B=await X(N,L?He:Ve,wi);if(u!==j)return;let ot=await Si(N,B);if(u!==j)return;if(ot){L=!0,$+=N.length,I="TypeError",f="segments "+P.size+", whole "+It+"p next, failed "+$+" ("+I+")";return}N.forEach((pt,Vt)=>{let Zt=typeof B[Vt]=="string";Zt?(C.set(pt.key,{times:(C.has(pt.key)?C.get(pt.key).times:0)+1,at:Date.now()/1e3}),$++,I=B[Vt]):C.delete(pt.key),P.set(pt.key,{time:pt.time,ends:Zt?[]:B[Vt]})})}let nt=xi(At,A(),y,w);if(nt.every((B,ot)=>B[0]===At[ot][0]&&B[1]===At[ot][1]))break;At=nt}for(let N of Array.from(P.keys()))P.get(N).time>=r-2*Mt||(P.delete(N),C.delete(N));let G=A();z=U.separatedBreaks(G),f="segments "+P.size+(L?" whole "+It+"p":"")+", blacks "+G.length+", breaks "+z.length+($>0?", failed "+$+" ("+I+")":"")+(Jt>0?", played "+Jt:"")}async function ei(r,a,h){let d=[];for(let x=r;x<=a;x+=4)(!_t.has(x)||kt.has(x)&&kt.get(x)<ht)&&d.push(x);if(d.length===0)return;let u=rt,y=ft,v=await X(d,4,async x=>{if(h!==j)return null;let w=await Z(y+"/"+x,ut,Pt);if(w===null)return null;let T=Et(w,ut,0);return[U.score(u,T),u.lower?U.score(u.lower,T):null]});h!==j||u!==rt||d.forEach((x,w)=>{v[w]===null?kt.set(x,(kt.get(x)||0)+1):kt.delete(x),_t.set(x,v[w]===null?u.usual:v[w][0]),u.lower&&Ot.set(x,v[w]===null?u.lower.usual:v[w][1])})}async function Ei(r,a){let h=ft;return(await X(r,4,async d=>{if(a!==j)return null;let u=await Z(h+"/"+d,ut,Pt);return u===null?null:Et(u,ut,0)})).filter(d=>d!==null)}function Pi(r){if(r.length===0)return null;let a=U.track(r.length,ut,Pt);return r.forEach((h,d)=>a.add(d,h)),a.logo()}async function rn(r,a,h){let d=[];for(let x=r-1200;x<=Math.min(a,r+1200);x+=28)d.push(x);let u=await Ei(d,h);if(h!==j)return;if(u.length===0){Ti(r);return}let y=Pi(u);y!==null&&y.channel&&Qt.set(ft,U.alone(y));let v=null;if(y===null){let x=Qt.get(ft);if(x&&U.seenIn(x,u,.4))v=x;else if(be!==ft){let w=await on(r,h);if(h!==j)return;w!==null&&(Qt.set(ft,w),U.seenIn(w,u,.4)&&(v=w))}}Xt=r,rt=v||y,_t=new Map,Ot=new Map,kt=new Map,le=rt===null?"none in "+u.length+" pictures":"strength "+Math.round(rt.strength)+(rt.lower?", lower one "+Math.round(rt.lower.strength):"")+(v!==null?", kept":""),rt===null?Ti(r):Gt=0}function Ti(r){Xt=r-900+Math.min(900,120*2**Gt),120*2**Gt<900&&Gt++}async function on(r,a){let h=null;for(let d=0;d<3;d++){let u=r-1200-d*2*1200,y=[];for(let w=u-2*1200;w<u;w+=28)y.push(w);let v=await Ei(y,a);if(a!==j)return null;if(v.length===0){if(d===0)return null;break}let x=Pi(v);if(x!==null&&x.channel){h=U.alone(x);break}}return be=ft,h}function Ai(r){let a=r;for(;_t.has(a-4);)a-=4;let h=[],d=[];for(let y=a;_t.has(y);y+=4)h.push(_t.get(y)),rt.lower&&d.push(Ot.has(y)?Ot.get(y):rt.lower.usual);let u=h.map(()=>!0);return{first:a,gone:U.gone(h,rt.usual,u),lowerGone:rt.lower?U.gone(d,rt.lower.usual,u):null}}async function an(r,a,h){let d=Math.floor(r/4)*4,u=Math.floor((a-12)/4)*4;if(d>u)return;let y=Math.abs(d-Xt),v=Lt.some(w=>w[0]<=d&&d<=w[1])&&y<=900+U.LOGO_MAX_S;if(y>900&&!v&&await rn(d,u,h),rt===null||h!==j)return;await ei(d-64,Math.min(u,d+88),h);for(let w=0;w<4;w++){if(h!==j||!_t.has(d))return;let T=Ai(d),M=T.gone.length,D=T.first+M*4,H=U.runs(U.solid(T.gone),U.BRIDGE).concat(T.lowerGone?U.runs(U.solid(T.lowerGone),U.BRIDGE):[]),Q=H.some(G=>G[1]+U.AROUND>=M&&(M-G[0])*4<=mt),A=(d-T.first)/4,W=H.some(G=>G[0]<U.AROUND&&G[1]>=A&&(G[1]+1)*4<=mt);if(Q&&D<=u)await ei(D,Math.min(u,D+120),h);else if(W&&T.first>d-mt)await ei(T.first-120,T.first-4,h);else break}if(h!==j||rt===null||!_t.has(d))return;let x=Ai(d);Lt=U.logoBreaks(x.gone,x.first,4,x.lowerGone);for(let w of Array.from(_t.keys()))w<d-yt&&_t.delete(w);for(let w of Array.from(Ot.keys()))w<d-yt&&Ot.delete(w);for(let w of Array.from(kt.keys()))w<d-yt&&kt.delete(w)}function ii(){let r=p.liveRange(),a=p.currentTime();if(!r||typeof a!="number"||!isFinite(a)||!isFinite(r.end))return null;let h=p.absoluteTime(a),d=p.absoluteTime(r.end),u=Date.now()/1e3;return typeof h!="number"||typeof d!="number"||!(h>u-86400&&h<u+600)||!(d>=h)?null:{at:h,end:d,wall:u}}async function ln(r){if(ce!==r){ce=r;try{let a=ii(),h=V;if(V=vt,a===null)return;let d=a.end-a.at>60;if((d||o)&&Date.now()-ye>=Ce&&Rt&&(ye=Date.now(),await Ji(r)),!d)return;o&&r===j&&await sn(a.at,a.end,a.wall,h,r),ft!==null&&r===j&&await an(a.at,a.end,r)}catch(a){le="error: "+String(a&&a.message).slice(0,40)}finally{ce===r&&(ce=0)}}}function cn(){let r=null;try{let a=p.state();if(Bt!==null&&(a==="playing"||a==="paused")){let h=p.currentTime();if(jt!==null&&a==="playing"){let u=jt;jt=null,u.mine===j&&Yi(u.url,u.name,u.mine)}let d=u=>[u[0],u[1]-32];if(Yt){if(!p.joining()){let u=ii();if(u!==null){let y=M=>u.at>=M[0]&&u.at<M[1]-1&&M[1]<=u.end-2,v=Lt.map(M=>[U.offeredFrom(M,z),U.reachSeparated(d(M),z)[1]]),x=z.filter(y)[0],w=v.filter(M=>M[1]<=u.end-2),T=ae.filter(y)[0]||x&&[x[0],U.askedEnd(x,w)]||v.filter(y)[0];if(T){let M=p.mediaTime(T[1]);typeof M=="number"&&isFinite(M)&&M>h&&(r=M)}}Date.now()-$e>=Ie&&($e=Date.now(),ln(j))}}else{let u=w=>h>=w[0]&&h<w[1]-1,y=$t.filter(u)[0],v=zt.map(w=>[U.offeredFrom(w,$t),U.reachSeparated(d(w),$t)[1]]),x=y?[y[0],U.askedEnd(y,v)]:v.filter(u)[0];x&&(r=x[1])}}}catch{r=null}c=r,b=p.show(c!==null)}function dn(){if(c===null||!b)return!1;let r=c;return c=null,b=p.show(!1),p.seek(r),!0}function hn(){let r={live:Yt,offered:c!==null,skip_to:c};if(Yt){r.marked=Nt,r.logo=ft===null?"no pictures":le,r.found=Lt.length,o&&(r.separators=f);try{let a=ii();r.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=bt,r.breaks=zt.map(a=>[Math.round(a[0]),Math.round(a[1])]),r.separators=f,r.separated=$t.map(a=>[Math.round(a[0]),Math.round(a[1])]);return r}return{load:st,tick:cn,skip:dn,report:hn,played:nn}}var Hi="0.1.22";function kn(){let p=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(p),e=/wv|WebView/i.test(p)||window.navigator.standalone===!0;return t||e}var En={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Vi(p){if(!p)return"Inconnu";let t=p.toLowerCase();return En[t]||p.toUpperCase()}function qe(p){let t=p.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let i=e,n=e.length%4;n&&(i+="=".repeat(4-n));let s=atob(i.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(s)}catch{return null}}var yi=class extends re{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return ji`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=kn(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Hi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(i=>this._parseChannel(i)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(i&&i.children){let n=i.children.filter(s=>s.media_content_id.startsWith("cast:")).map(s=>({mediaContentId:s.media_content_id,title:s.title}));this._castTargets=n,this._isMobile&&n.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=n[0].mediaContentId),console.log(`[Molotov Panel] Found ${n.length} cast targets`)}}catch(i){console.error("[Molotov Panel] Failed to fetch cast targets:",i),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});i&&i.children?(this._recordings=i.children.map(n=>{let s=qe(n.media_content_id);return{mediaContentId:n.media_content_id,title:n.title,thumbnail:n.thumbnail,description:s?.desc||null,isFolder:!!s?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(i){console.error("[Molotov Panel] Failed to load recordings:",i),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(i=>i.isFolder);e.length>0&&(await Promise.all(e.map(i=>this._fetchRecordingEpisodes(i))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let i=new Map;for(let s of e.children){if(!s.media_content_id.startsWith("tonight_program:"))continue;let l=s.media_content_id.split(":");if(l.length<6)continue;let m=l[1],E=decodeURIComponent(l[2]),O=decodeURIComponent(l[3]),J=parseInt(l[4])*1e3,F=parseInt(l[5])*1e3,lt=l.length>6?decodeURIComponent(l.slice(6).join(":")):"",at=s.title;at.startsWith("\u{1F534} ")&&(at=at.substring(3));let ct=at.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ct&&(at=ct[1]);let dt={mediaContentId:s.media_content_id,title:at,thumbnail:s.thumbnail,start:J,end:F,description:lt};i.has(m)||i.set(m,{id:m,name:E,thumbnail:O,programs:[]}),i.get(m).programs.push(dt)}let n=Array.from(i.values());for(let s of n)s.programs.sort((l,m)=>l.start-m.start);this._tonightChannels=n,console.log(`[Molotov Panel] Loaded tonight EPG for ${n.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedRecordings[i]){this._expandedRecordings={...this._expandedRecordings,[i]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[i]||await this._fetchRecordingEpisodes(e);let n=this._recordingEpisodes[i]||[];if(n.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(n.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(n[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[i]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=t.mediaContentId;i.startsWith("recording:")&&(i=i.substring(10));let n=this._buildPlayMediaId(`replay:${i}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"recording"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._recordingEpisodes={...this._recordingEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch recording episodes:",n),this._recordingEpisodes={...this._recordingEpisodes,[i]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[i]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording episode failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let i=e[1],n=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return n?`cast:${i}:${n}:${t}`:`cast:${i}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let i=qe(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:i?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[i,n]=e.split("|"),s=null;if(n)try{let at=n,ct=n.length%4;ct&&(at+="=".repeat(4-ct)),s=decodeURIComponent(escape(atob(at.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let l=i.split(":"),m,E,O;l[0]==="program"?(m=l[1],E=l[2]?parseInt(l[2])*1e3:null,O=l[3]?parseInt(l[3])*1e3:null):l[0]==="live"&&(m=l[1]);let J=t.title.split(" - "),F=J[0],lt=J.slice(1).join(" - ")||"Direct";return{id:m,name:F,thumbnail:t.thumbnail,mediaContentId:i,currentProgram:{title:lt,description:s,start:E,end:O},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let i=e.id;if(this._expandedChannels[i]){this._expandedChannels={...this._expandedChannels,[i]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[i]:!0},this._channelPrograms[i]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let i=t.id;this._loadingPrograms={...this._loadingPrograms,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${i}`,media_content_type:"channel"});if(n&&n.children){let s=n.children.filter(l=>l.media_content_id.startsWith("replay:")).map(l=>this._parseReplayItem(l,t));this._channelPrograms={...this._channelPrograms,[i]:s}}}catch(n){console.error("[Molotov Panel] Failed to fetch channel replays:",n),this._channelPrograms={...this._channelPrograms,[i]:[]}}this._loadingPrograms={...this._loadingPrograms,[i]:!1},this.requestUpdate()}_parseReplayItem(t,e){let i=qe(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:i?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play replay failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let i=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(i!==this._searchToken)return;if(n&&n.children){let s=n.children.filter(m=>m.media_content_id.startsWith("search_result:")).map(m=>this._parseSearchResult(m)),l=await this._filterResultsWithEpisodes(s,e,i);if(i!==this._searchToken)return;this._searchResults=l,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(n){if(i!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",n),this._searchResults=[]}i===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,i){let n=t.map(async l=>{try{let m=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:l.mediaContentId,media_content_type:"search_result"});if(m&&m.children){let E=this._parseEpisodeChildren(m.children);if(E.length>0)return(i===void 0||i===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[l.mediaContentId]:E}),l}return null}catch(m){return console.error(`[Molotov Panel] Failed to check episodes for "${l.title}":`,m),null}});return(await Promise.all(n)).filter(l=>l!==null)}_parseSearchResult(t){let e=qe(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let i=e.mediaContentId;if(this._expandedResults[i]){this._expandedResults={...this._expandedResults,[i]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[i]:!0},this._resultEpisodes[i]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let i=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[i]:!0},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:i,media_content_type:"search_result"});if(n&&n.children){let s=this._parseEpisodeChildren(n.children);this._resultEpisodes={...this._resultEpisodes,[i]:s},console.log(`[Molotov Panel] Found ${s.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[i]:[]}}catch(n){console.error("[Molotov Panel] Failed to fetch episodes:",n),this._resultEpisodes={...this._resultEpisodes,[i]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[i]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,i,n){for(let s of Object.values(i)){let l=s.findIndex(m=>m.mediaContentId===t.mediaContentId);if(l!==-1){this._episodePlaylist=s,this._episodeIndex=l,this._episodeParentTitle=e,this._episodeIsRecording=n;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let i=this._getEntityId();if(i){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play episode failed:",n),this._playerError=n.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],n=(e.attributes.local_streams||{})[this._sessionId];if(n&&n.url&&this._localPlaybackInitiated){let s=n.url,l=n.drm,m=n.selected_track;if(!this._playing||this._currentStreamUrl!==s){this._currentStreamUrl=s,this._streamData={url:s,drm:l,selectedTrack:m,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:n.live_thumbnails_url,recording:n.recording,separated_breaks:n.separated_breaks}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let E=this._selectedChannel;E?.currentProgram?.start&&E?.currentProgram?.end?(this._isLive=!0,this._programStart=E.currentProgram.start,this._programEnd=E.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let s=e.attributes.active_casts,l=e.attributes.cast_target;this._activeCasts=s,this._focusedCastHost=l||null;let m=l?s[l]?.skip_to:null;this._castSkipTo=typeof m=="number"?m:null,(!this._castPlaying||this._castTarget!==l)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=l,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",l,"total casts:",Object.keys(s).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let i=this._streamData.drm;i&&i.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:i.license_url,httpRequestHeaders:i.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=Gi(this._adSkipEnv(t,e));let n=this._streamData.selectedTrack,s="fr";n?.track_audio&&(s=n.track_audio),e.setInitialMediaSettingsFor("audio",{lang:s}),n?.track_text&&e.setInitialMediaSettingsFor("text",{lang:n.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,l=>{let m=l.error?.message||l.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",m),this._playerError=m,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,n),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,l=>{this._player===e&&this._adSkip&&l.request&&l.request.mediaType==="video"&&l.response&&this._adSkip.played(l.request.url,l.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let i=()=>{try{let n=e.timeAsUTC();return typeof n=="number"&&isFinite(n)?n:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:n=>{let s=i();return s===null?null:s+(n-t.currentTime)},mediaTime:n=>{let s=i();return s===null?null:t.currentTime+(n-s)},show:n=>(this._adOffer!==n&&(this._adOffer=n,this.requestUpdate()),n),seek:n=>{t.currentTime=n}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((s,l)=>({index:l,lang:s.lang,label:Vi(s.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(s=>s.index===e.index));let i=this._player.getTracksFor("text")||[];if(this._textTracks=i.map((s,l)=>({index:l,lang:s.lang,label:Vi(s.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let s=this._player.getCurrentTrackFor("text");s&&(this._selectedTextIndex=i.findIndex(l=>l.index===s.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let i=t.getTracksFor("audio");if(!i||i.length===0)return;let s=t.getCurrentTrackFor("audio")?.lang||"",l="fr";if(e?.track_audio&&(l=e.track_audio),s!==l&&s!=="fra"&&s!=="fre"){let m=i.find(E=>E.lang===l||E.lang==="fra"||E.lang==="fre");!m&&(s==="en"||s==="eng"||s==="qaa")&&(m=i.find(E=>E.lang!=="en"&&E.lang!=="eng"&&E.lang!=="qaa")),m&&(console.log("[Molotov Panel] Switching audio to:",m.lang),t.setCurrentTrack(m))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let i=document.createElement("script");i.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",i.crossOrigin="anonymous",i.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},i.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(i)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let i=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,i))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let i=t.currentTarget.getBoundingClientRect(),n=(t.clientX-i.left)/i.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let l=this._player.duration(),m=n*l;this._player.seek(m)}}else if(this._duration){let s=this.shadowRoot.querySelector("video");s&&(s.currentTime=n*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let i=this.shadowRoot.querySelector("video");i&&(i.volume=e,i.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Math.floor(t%60);return e>0?`${e}:${i.toString().padStart(2,"0")}:${n.toString().padStart(2,"0")}`:`${i}:${n.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let i=t-this._programStart;return Math.min(100,Math.max(0,i/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,i=this._castPlaying&&!this._castMinimized,n=!e&&!i;return k`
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
    `}_renderTonightProgram(t,e){let i=this._formatClockTime(t.start),n=this._formatClockTime(t.end),s=Date.now(),l=t.start<=s&&t.end>s,m=t.end<=s;return k`
      <div
        class="tonight-program ${l?"live":""} ${m?"past":""}"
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
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let i=this._getEntityId();if(!i)return;this._episodePlaylist=[],this._episodeIndex=-1;let n=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let s=Date.now();this._isLive=t.start<=s&&t.end>s,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let l=this._buildPlayMediaId(n);await this.hass.callService("media_player","play_media",{entity_id:i,media_content_id:l,media_content_type:"video"})}catch(l){console.error("[Molotov Panel] Play tonight program failed:",l),this._playerError=l.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,i=this._expandedRecordings[e],n=this._recordingEpisodes[e]||[],s=this._loadingRecordingEpisodes[e],l=this._recordingEpisodes[e]!==void 0,m=!t.isFolder||l&&n.length<=1;return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${E=>this._toggleRecordingExpand(E,t)}
          @keydown=${E=>this._activateOnKey(E,()=>this._toggleRecordingExpand(E,t))}
        >
          ${m?k`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:k`<ha-icon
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
                          @keydown=${O=>this._activateOnKey(O,()=>this._playRecordingEpisode(E,t.title))}
                        >
                          ${E.thumbnail?k`<img class="episode-thumb" src=${E.thumbnail} loading="lazy" @load=${O=>O.target.style.display=""} @error=${O=>O.target.style.display="none"} />`:""}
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
                          @keydown=${m=>this._activateOnKey(m,()=>this._playEpisode(l,t.title))}
                        >
                          ${l.thumbnail?k`<img class="episode-thumb" src=${l.thumbnail} loading="lazy" @load=${m=>m.target.style.display=""} @error=${m=>m.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${l.title}</div>
                            ${l.description?k`<div class="episode-desc">${l.description}</div>`:""}
                          </div>
                        </div>
                      `):k`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,i=e?.start?this._formatClockTime(e.start):"",n=e?.end?this._formatClockTime(e.end):"",s=i&&n?`${i} - ${n}`:"",l=this._expandedChannels[t.id],m=this._channelPrograms[t.id]||[],E=this._loadingPrograms[t.id];return k`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${O=>O.target.style.display=""} @error=${O=>O.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${O=>this._activateOnKey(O,()=>this._playChannel(t))}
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
              @click=${O=>this._toggleChannelExpand(O,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${l?k`
              <div class="replay-list">
                ${E?k`<div class="replay-loading">Chargement...</div>`:m.length>0?m.map(O=>k`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(O)}
                          @keydown=${J=>this._activateOnKey(J,()=>this._playReplay(O))}
                        >
                          ${O.thumbnail?k`<img class="replay-thumb" src=${O.thumbnail} loading="lazy" @load=${J=>J.target.style.display=""} @error=${J=>J.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${O.title}</span>
                            ${O.description?k`<span class="replay-item-desc">${O.description}</span>`:""}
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
              @keydown=${m=>this._activateOnKey(m,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${l?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${s}</span>
              <span class="chip-stop" @click=${m=>this._stopSpecificCast(m,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let i=this._activeCasts[t];if(!i)return;let n=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:n}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=i.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(s){console.error("[Molotov Panel] Focus cast failed:",s)}}async _stopSpecificCast(t,e){t.stopPropagation();let i=this._getEntityId();if(!i||!this._activeCasts[e])return;let s=e;try{await this.hass.callService("media_player","select_source",{entity_id:i,source:s}),await new Promise(l=>setTimeout(l,200)),await this.hass.callService("media_player","media_stop",{entity_id:i}),console.log("[Molotov Panel] Stopped cast:",e)}catch(l){console.error("[Molotov Panel] Stop specific cast failed:",l)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(i){console.error("[Molotov Panel] Cast seek failed:",i)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let n=t.currentTarget.getBoundingClientRect(),l=(t.clientX-n.left)/n.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:l}),this._setCastPosition(l)}catch(m){console.error("[Molotov Panel] Seek failed:",m)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let i=parseFloat(t.target.value);this._volume=i;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:i})}catch(n){console.error("[Molotov Panel] Volume change failed:",n)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",yi);console.log(`[Molotov Panel] Registered - v${Hi}`);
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
