var vn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var ue=(g,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;g.removeChild(t),t=n}};var kt=`{{lit-${String(Math.random()).slice(2)}}}`,xn=`<!--${kt}-->`,Gn=new RegExp(`${kt}|${xn}`),Se="$lit$",pe=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],l=document.createTreeWalker(e.content,133,null,!1),c=0,b=-1,P=0,{strings:j,values:{length:et}}=t;for(;P<et;){let q=l.nextNode();if(q===null){l.currentNode=i.pop();continue}if(b++,q.nodeType===1){if(q.hasAttributes()){let ct=q.attributes,{length:lt}=ct,dt=0;for(let ut=0;ut<lt;ut++)Vn(ct[ut].name,Se)&&dt++;for(;dt-- >0;){let ut=j[P],Gt=Ye.exec(ut)[2],bt=Gt.toLowerCase()+Se,vt=q.getAttribute(bt);q.removeAttribute(bt);let pt=vt.split(Gn);this.parts.push({type:"attribute",index:b,name:Gt,strings:pt}),P+=pt.length-1}}q.tagName==="TEMPLATE"&&(i.push(q),l.currentNode=q.content)}else if(q.nodeType===3){let ct=q.data;if(ct.indexOf(kt)>=0){let lt=q.parentNode,dt=ct.split(Gn),ut=dt.length-1;for(let Gt=0;Gt<ut;Gt++){let bt,vt=dt[Gt];if(vt==="")bt=Ot();else{let pt=Ye.exec(vt);pt!==null&&Vn(pt[2],Se)&&(vt=vt.slice(0,pt.index)+pt[1]+pt[2].slice(0,-Se.length)+pt[3]),bt=document.createTextNode(vt)}lt.insertBefore(bt,q),this.parts.push({type:"node",index:++b})}dt[ut]===""?(lt.insertBefore(Ot(),q),n.push(q)):q.data=dt[ut],P+=ut}}else if(q.nodeType===8)if(q.data===kt){let ct=q.parentNode;(q.previousSibling===null||b===c)&&(b++,ct.insertBefore(Ot(),q)),c=b,this.parts.push({type:"node",index:b}),q.nextSibling===null?q.data="":(n.push(q),b--),P++}else{let ct=-1;for(;(ct=q.data.indexOf(kt,ct+1))!==-1;)this.parts.push({type:"node",index:-1}),P++}}for(let q of n)q.parentNode.removeChild(q)}},Vn=(g,t)=>{let e=g.length-t.length;return e>=0&&g.slice(e)===t},Le=g=>g.index!==-1,Ot=()=>document.createComment(""),Ye=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var wn=133;function Sn(g,t){let{element:{content:e},parts:n}=g,i=document.createTreeWalker(e,wn,null,!1),l=Ue(n),c=n[l],b=-1,P=0,j=[],et=null;for(;i.nextNode();){b++;let q=i.currentNode;for(q.previousSibling===et&&(et=null),t.has(q)&&(j.push(q),et===null&&(et=q)),et!==null&&P++;c!==void 0&&c.index===b;)c.index=et!==null?-1:c.index-P,l=Ue(n,l),c=n[l]}j.forEach(q=>q.parentNode.removeChild(q))}var xi=g=>{let t=g.nodeType===11?0:1,e=document.createTreeWalker(g,wn,null,!1);for(;e.nextNode();)t++;return t},Ue=(g,t=-1)=>{for(let e=t+1;e<g.length;e++){let n=g[e];if(Le(n))return e}return-1};function Hn(g,t,e=null){let{element:{content:n},parts:i}=g;if(e==null){n.appendChild(t);return}let l=document.createTreeWalker(n,wn,null,!1),c=Ue(i),b=0,P=-1;for(;l.nextNode();)for(P++,l.currentNode===e&&(b=xi(t),e.parentNode.insertBefore(t,e));c!==-1&&i[c].index===P;){if(b>0){for(;c!==-1;)i[c].index+=b,c=Ue(i,c);return}c=Ue(i,c)}}var wi=new WeakMap;var fe=g=>typeof g=="function"&&wi.has(g);var yt={},Xe={};var te=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=vn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),l=0,c=0,b,P=i.nextNode();for(;l<n.length;){if(b=n[l],!Le(b)){this.__parts.push(void 0),l++;continue}for(;c<b.index;)c++,P.nodeName==="TEMPLATE"&&(e.push(P),i.currentNode=P.content),(P=i.nextNode())===null&&(i.currentNode=e.pop(),P=i.nextNode());if(b.type==="node"){let j=this.processor.handleTextExpression(this.options);j.insertAfterNode(P.previousSibling),this.__parts.push(j)}else this.__parts.push(...this.processor.handleAttributeExpressions(P,b.name,b.strings,this.options));l++}return vn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Wn=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:g=>g}),ki=` ${kt} `,qt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let l=this.strings[i],c=l.lastIndexOf("<!--");n=(c>-1||n)&&l.indexOf("-->",c+1)===-1;let b=Ye.exec(l);b===null?e+=l+(n?ki:xn):e+=l.substr(0,b.index)+b[1]+b[2]+Se+b[3]+kt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Wn!==void 0&&(e=Wn.createHTML(e)),t.innerHTML=e,t}};var Ze=g=>g===null||!(typeof g=="object"||typeof g=="function"),Qe=g=>Array.isArray(g)||!!(g&&g[Symbol.iterator]),ke=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new De(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let l=n[0].value;if(typeof l=="symbol")return String(l);if(typeof l=="string"||!Qe(l))return l}let i="";for(let l=0;l<e;l++){i+=t[l];let c=n[l];if(c!==void 0){let b=c.value;if(Ze(b)||!Qe(b))i+=typeof b=="string"?b:String(b);else for(let P of b)i+=typeof P=="string"?P:String(P)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},De=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==yt&&(!Ze(t)||t!==this.value)&&(this.value=t,fe(t)||(this.committer.dirty=!0))}commit(){for(;fe(this.value);){let t=this.value;this.value=yt,t(this)}this.value!==yt&&this.committer.commit()}},_e=class g{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ot()),this.endNode=t.appendChild(Ot())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ot()),t.__insert(this.endNode=Ot())}insertAfterPart(t){t.__insert(this.startNode=Ot()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;fe(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=yt,e(this)}let t=this.__pendingValue;t!==yt&&(Ze(t)?t!==this.value&&this.__commitText(t):t instanceof qt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):Qe(t)?this.__commitIterable(t):t===Xe?(this.value=Xe,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof te&&this.value.template===e)this.value.update(t.values);else{let n=new te(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let l of t)i=e[n],i===void 0&&(i=new g(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(l),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){ue(this.startNode.parentNode,t.nextSibling,this.endNode)}},Fe=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;fe(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=yt,e(this)}if(this.__pendingValue===yt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=yt}},Be=class extends ke{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Je(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Je=class extends De{},Kn=!1;(()=>{try{let g={get capture(){return Kn=!0,!1}};window.addEventListener("test",g,g),window.removeEventListener("test",g,g)}catch{}})();var je=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;fe(this.__pendingValue);){let l=this.__pendingValue;this.__pendingValue=yt,l(this)}if(this.__pendingValue===yt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Ei(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=yt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Ei=g=>g&&(Kn?{capture:g.capture,passive:g.passive,once:g.once}:g.capture);function kn(g){let t=ge.get(g.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},ge.set(g.type,t));let e=t.stringsArray.get(g.strings);if(e!==void 0)return e;let n=g.strings.join(kt);return e=t.keyString.get(n),e===void 0&&(e=new pe(g,g.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(g.strings,e),e}var ge=new Map;var ee=new WeakMap,En=(g,t,e)=>{let n=ee.get(t);n===void 0&&(ue(t,t.firstChild),ee.set(t,n=new _e(Object.assign({templateFactory:kn},e))),n.appendInto(t)),n.setValue(g),n.commit()};var tn=class{handleAttributeExpressions(t,e,n,i){let l=e[0];return l==="."?new Be(t,e.slice(1),n).parts:l==="@"?[new je(t,e.slice(1),i.eventContext)]:l==="?"?[new Fe(t,e.slice(1),n)]:new ke(t,e,n).parts}handleTextExpression(t){return new _e(t)}},Pn=new tn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var k=(g,...t)=>new qt(g,t,"html",Pn);var Xn=(g,t)=>`${g}--${t}`,en=!0;typeof window.ShadyCSS>"u"?en=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),en=!1);var Ti=g=>t=>{let e=Xn(t.type,g),n=ge.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},ge.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let l=t.strings.join(kt);if(i=n.keyString.get(l),i===void 0){let c=t.getTemplateElement();en&&window.ShadyCSS.prepareTemplateDom(c,g),i=new pe(t,c),n.keyString.set(l,i)}return n.stringsArray.set(t.strings,i),i},Ai=["html","svg"],Ci=g=>{Ai.forEach(t=>{let e=ge.get(Xn(t,g));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,l=new Set;Array.from(i.querySelectorAll("style")).forEach(c=>{l.add(c)}),Sn(n,l)})})},Qn=new Set,Ii=(g,t,e)=>{Qn.add(g);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:l}=i;if(l===0){window.ShadyCSS.prepareTemplateStyles(n,g);return}let c=document.createElement("style");for(let j=0;j<l;j++){let et=i[j];et.parentNode.removeChild(et),c.textContent+=et.textContent}Ci(g);let b=n.content;e?Hn(e,c,b.firstChild):b.insertBefore(c,b.firstChild),window.ShadyCSS.prepareTemplateStyles(n,g);let P=b.querySelector("style");if(window.ShadyCSS.nativeShadow&&P!==null)t.insertBefore(P.cloneNode(!0),t.firstChild);else if(e){b.insertBefore(c,b.firstChild);let j=new Set;j.add(c),Sn(e,j)}},Jn=(g,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=ee.has(t),l=en&&t.nodeType===11&&!!t.host,c=l&&!Qn.has(n),b=c?document.createDocumentFragment():t;if(En(g,b,Object.assign({templateFactory:Ti(n)},e)),c){let P=ee.get(b);ee.delete(b);let j=P.value instanceof te?P.value.template:void 0;Ii(n,b,j),ue(t,t.firstChild),t.appendChild(b),ee.set(t,P)}!i&&l&&window.ShadyCSS.styleElement(t.host)};var Zn;window.JSCompiler_renameProperty=(g,t)=>g;var Rn={toAttribute(g,t){switch(t){case Boolean:return g?"":null;case Object:case Array:return g==null?g:JSON.stringify(g)}return g},fromAttribute(g,t){switch(t){case Boolean:return g!==null;case Number:return g===null?null:Number(g);case Object:case Array:return JSON.parse(g)}return g}},ti=(g,t)=>t!==g&&(t===t||g===g),Tn={attribute:!0,type:String,converter:Rn,reflect:!1,hasChanged:ti},An=1,Cn=4,In=8,Mn=16,$n="finalized",Ee=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=Tn){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let l=this[t];this[e]=i,this.requestUpdateInternal(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||Tn}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty($n)||t.finalize(),this[$n]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=ti){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||Rn,l=typeof i=="function"?i:i.fromAttribute;return l?l(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||Rn.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=Tn){let i=this.constructor,l=i._attributeNameForProperty(t,n);if(l!==void 0){let c=i._propertyValueToAttribute(e,n);if(c===void 0)return;this._updateState=this._updateState|In,c==null?this.removeAttribute(l):this.setAttribute(l,c),this._updateState=this._updateState&~In}}_attributeToProperty(t,e){if(this._updateState&In)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let l=n.getPropertyOptions(i);this._updateState=this._updateState|Mn,this[i]=n._propertyValueFromAttribute(e,l),this._updateState=this._updateState&~Mn}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let l=this.constructor;n=n||l.getPropertyOptions(t),l._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&Mn)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|Cn;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&Cn}get hasUpdated(){return this._updateState&An}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&An||(this._updateState=this._updateState|An,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~Cn}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Zn=$n;Ee[Zn]=!0;var ei=Element.prototype,Is=ei.msMatchesSelector||ei.webkitMatchesSelector;var nn=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Nn=Symbol(),ze=class{constructor(t,e){if(e!==Nn)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(nn?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},ni=g=>new ze(String(g),Nn),Mi=g=>{if(g instanceof ze)return g.cssText;if(typeof g=="number")return g;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${g}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},ii=(g,...t)=>{let e=t.reduce((n,i,l)=>n+Mi(i)+g[l+1],g[0]);return new ze(e,Nn)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var si={},me=class extends Ee{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(l,c)=>l.reduceRight((b,P)=>Array.isArray(P)?e(P,b):(b.add(P),b),c),n=e(t,new Set),i=[];n.forEach(l=>i.unshift(l)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!nn){let n=Array.prototype.slice.call(e.cssRules).reduce((i,l)=>i+l.cssText,"");return ni(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):nn?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==si&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return si}};me.finalized=!0;me.render=Jn;me.shadowRootOptions={mode:"open"};var F=(()=>{function Vt(r,m){let f=[],o=0;for(;o<r.length;){if(!r[o]){o++;continue}let d=o,_=o+1;for(;_<r.length&&_-d<=m+1;)r[_]&&(d=_),_++;f.push([o,d]),o=d+1}return f}function cn(r,m,f){let o=0;for(let x of r)x&&o++;if(!(f>0)||o*2<r.length)return null;let d=Vt(r,3).filter(x=>(x[1]-x[0]+1)*f>=60),_=[];for(let x=0;x+1<d.length;x++){let E=d[x],I=d[x+1],M=m+(E[1]+1)*f,T=m+I[0]*f,R=0;for(let V=E[1]+1;V<I[0];V++)r[V]&&R++;T-M>=150&&T-M<=800&&R*2<I[0]-E[1]-1&&_.push([M,T])}return _}function Ht(r,m,f){let o=new Array(r.length).fill(!1);for(let d=0;d<r.length;d++){if(!f[d])continue;let _=[];for(let x=Math.max(0,d-2);x<=Math.min(r.length-1,d+2);x++)f[x]&&_.push(r[x]);_.sort((x,E)=>x-E),o[d]=_[_.length>>1]<.5*m}return o}function ye(r){let m=new Array(r.length).fill(!1);for(let f of Vt(r,0))if(f[1]-f[0]+1>=5)for(let o=f[0];o<=f[1];o++)m[o]=!0;return m}function Pe(r,m,f,o,d){let _=ye(r),x=(R,V)=>{if(R<0||V>_.length)return!1;let X=0;for(let Qt=R;Qt<V;Qt++)_[Qt]||X++;return X>=8},E=R=>{let V=(R[1]+1-R[0])*m;return x(R[0]-15,R[0])&&x(R[1]+1,R[1]+1+15)&&V>=150&&V<=1200},I=Vt(_,7);if(!f||!o)return I.filter(E);let M=d?I.filter(R=>R[1]-R[0]+1>=10):I,T=[];for(let R of dn(M,f,o,m)){let V=M.filter(X=>X[0]>=R[0]&&X[1]<=R[1]);if(E(R)&&(!d||V.length===1||V.some(E)))T.push(R);else for(let X of V)E(X)&&T.push([X[0],X[1]])}return T}function dn(r,m,f,o){let d=[];for(let _ of r){let x=d[d.length-1];x&&(_[1]+1-x[0])*o<=1200&&hn(x[1]+1,_[0],m,f)?x[1]=_[1]:d.push([_[0],_[1]])}return d}function hn(r,m,f,o){let d=0;for(let _=r;_<m;_++)(f[_]||o[_])&&d++;return m-r<=29&&d>=m-r-7&&qe(f,r,m)<=10&&qe(o,r,m)<=12}function qe(r,m,f){let o=0,d=0;for(let _=m;_<f;_++)o=r[_]?o+1:0,d=Math.max(d,o);return d}function Ge(r,m,f,o){let d=r,_=o?r.map((T,R)=>!T&&o[R]):null,x=o?r.map((T,R)=>T&&!o[R]):null,E=Pe(d,f,x,_,!0);if(o){d=new Array(r.length).fill(!1);let T=new Array(r.length).fill(!1);for(let R of E)for(let V=R[0];V<=R[1];V++)d[V]=r[V]&&o[V],T[V]=r[V]&&!o[V];E=Pe(d,f,T,_)}let I=ye(d),M=o?pn(r,o,E,m,f):[];return E.map(T=>{let R=Vt(I.slice(T[0],T[1]+1),0),V=Te(o?Ae(R,T[0],r,o):R);return[m+(T[0]+V[0])*f,m+(T[0]+V[1]+1)*f]}).concat(M)}function Te(r){let m=0,f=r.length-1;for(;f>m&&r[f][1]-r[f][0]+1<10;)f--;for(;m<f&&r[m][1]-r[m][0]+1<10;)m++;return[r[m][0],r[f][1]]}function Ae(r,m,f,o){let d=[];for(let _ of r){let x=d[d.length-1];x&&!un(m+x[1]+1,m+_[0],f,o)?x[1]=_[1]:d.push([_[0],_[1]])}return d}function un(r,m,f,o){let d=0;for(let _=r;_<m;_++)if(!f[_]&&!o[_]||(d=o[_]?0:d+1,d>=5))return!0;return!1}function pn(r,m,f,o,d){let _=ye(r),x=(I,M)=>{if(I<0||M>_.length)return!1;let T=0;for(let R=I;R<M;R++)_[R]||T++;return T>=12},E=[];for(let I of Pe(m,d)){if(f.some(X=>X[0]<=I[1]&&I[0]<=X[1]))continue;let M=0;for(let X=I[0];X<=I[1];X++)r[X]&&M++;if(M<.5*(I[1]-I[0]+1))continue;let T=-1,R=-1;for(let X=I[0];X<=I[1];X++)_[X]&&(T<0&&(T=X),R=X+1);if(T<0||(R-T)*d<150||!x(T-15,T)||!x(R,R+15))continue;let V=Te(Ae(Vt(_.slice(I[0],I[1]+1),0),I[0],r,m));E.push([o+(I[0]+V[0])*d,o+(I[0]+V[1]+1)*d])}return E}function fn(r,m){if(r===null)return m||[];if(m===null)return r;let f=[];for(let o of r)for(let d of m){let _=Math.max(o[0],d[0]),x=Math.min(o[1],d[1]);x-_<60||f.push([Math.abs(o[0]-d[0])<=90?d[0]:_,Math.abs(o[1]-d[1])<=90?d[1]:x])}return f}function Ce(r,m,f){let o=Math.floor(m*.22),d=Math.floor(f*.22),_=o-1,x=d-1,E=_*x,I=[[0,0],[m-o,0],[0,f-d],[m-o,f-d]],M=I.map(()=>new Uint8Array(E>0?r*E:0)),T=new Array(r).fill(!1),R=-1;function V(C,J){if(!(E<=0||C<0||C>=r||J.length<m*f)){for(let Y=0;Y<I.length;Y++){let st=I[Y][0],Z=I[Y][1],ot=M[Y],nt=C*E;for(let tt=0;tt<x;tt++){let rt=(Z+tt)*m+st;for(let Nt=0;Nt<_;Nt++){let Zt=J[rt];ot[nt++]=Math.min(255,Math.abs(J[rt+1]-Zt)+Math.abs(J[rt+m]-Zt)),rt++}}}T[C]=!0}}function X(C,J,Y){let st=M[C],Z=new Uint8Array(E);for(let rt=0;rt<E;rt++){Y.fill(0);for(let _n of J)Y[st[_n*E+rt]]++;let Nt=0,Zt=0;for(;Nt+Y[Zt]<=J.length>>1;)Nt+=Y[Zt++];Z[rt]=Zt}let ot=Math.max(1,Array.from(Z).sort((rt,Nt)=>rt-Nt)[Math.floor(E*.92)]),nt=[],tt=0;for(let rt=0;rt<E;rt++)Z[rt]>=ot&&(nt.push(rt),tt+=Z[rt]);return nt.length===0?null:{corner:C,median:Z,mask:nt,strength:tt/nt.length,whole:tt}}function Qt(C,J,Y,st){let Z=null;for(let ot=C;ot<J;ot++){let nt=X(ot,Y,st);nt!==null&&(Z===null||nt.strength>Z.strength)&&(Z=nt)}return Z}function jt(C,J){let Y=M[C.corner],st=new Float64Array(r),Z=[];for(let ot of J){let nt=ot*E,tt=0;for(let rt of C.mask)tt+=Math.min(Y[nt+rt],C.median[rt]);st[ot]=tt/C.whole,Z.push(st[ot])}return Z.sort((ot,nt)=>ot-nt),C.score=st,C.usual=Z[Z.length>>1],C}function zt(){let C=[];for(let tt=0;tt<r;tt++)T[tt]&&C.push(tt);if(E<=0||C.length<30)return null;let J=new Int32Array(256),Y=tt=>tt!==null&&tt.strength>=25?tt:null,st=tt=>tt!==null&&tt.strength>=30?tt:null,Z=Qt(2,M.length,C,J),ot=R<0?Y(Qt(0,2,C,J)):R<2?X(R,C,J):null,nt=ot!==null?ot:R<0?Y(Z):X(R,C,J);return nt===null?null:(R=nt.corner,jt(nt,C),nt.lower=ot!==null&&st(Z)!==null?jt(Z,C):null,nt)}function Jt(C){let J=I[C.corner][0],Y=I[C.corner][1];return{width:m,points:C.mask.map(st=>(Y+Math.floor(st/_))*m+J+st%_),pattern:C.mask.map(st=>C.median[st]),whole:C.whole,usual:C.usual,strength:C.strength,lower:C.lower?Jt(C.lower):null,channel:C.corner<2}}function Ne(){let C=zt();return C===null?null:Jt(C)}function de(){let C=zt();return C===null?null:Ht(C.score,C.usual,T)}function K(){let C=zt();if(C===null)return null;let J=Ht(C.score,C.usual,T),Y=C.lower;return{strong:Bt(Jt(C)),each:T.map((st,Z)=>st?[C.score[Z]/C.usual,Y?Y.score[Z]/Y.usual:null,J[Z]]:null)}}return{add:V,logo:Ne,gone:de,pictures:K,breaks:(C,J)=>{let Y=zt();if(Y===null)return null;let st=Y.lower?Ht(Y.lower.score,Y.lower.usual,T):null;return Ge(Ht(Y.score,Y.usual,T),C,J,st)}}}function ft(r){return r.lower?Object.assign({},r,{lower:null}):r}function Tt(r,m,f){let o=0;for(let d of m)H(r,d)>=.5*r.usual&&o++;return o>=f*m.length}function H(r,m){let f=0;for(let o=0;o<r.points.length;o++){let d=r.points[o],_=m[d];f+=Math.min(Math.abs(m[d+1]-_)+Math.abs(m[d+r.width]-_),r.pattern[o])}return f/r.whole}function ne(r){let m=String(r).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let f of m){let o;try{o=atob(f)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let d=_=>{if(_<0||_>=o.length)throw new RangeError("short");return o.charCodeAt(_)};try{if(d(13)===5&&!(d(18)&128))return(d(19)&128)!==0;for(let _=16;_+4<=o.length;_++){if(o.substr(_,4)!=="CUEI"||d(_-2)!==2)continue;let x=_+8;if(d(x)&128)continue;x++;let E=d(x);x++,E&128||(x+=1+6*d(x)),E&64&&(x+=5),x+=2+d(x+1);let I=d(x);if([34,48,50,52,54].indexOf(I)>=0)return!0;if([35,49,51,53,55].indexOf(I)>=0)return!1}}catch{return null}return null}return null}function ie(r){let m=[];if(r.some(f=>f.signalled))for(let f of r)for(let o of f.marks){if(!o.opens)continue;let d=null;if(o.duration!==null)d=o.at+o.duration;else{let _=f.marks.filter(x=>x.at>o.at).map(x=>x.at);d=_.length>0?Math.min.apply(null,_):f.end}d!==null&&d>o.at&&m.push([o.at,d])}else{let f=o=>o.end-o.start;for(let o=1;o+1<r.length;o++){let d=r[o-1],_=r[o],x=r[o+1];if(d.end===null||_.end===null||x.end===null)continue;f(_)<10&&f(d)>=60&&f(d)<=420&&f(x)>=60&&f(x)<=420&&m.push([d.start,x.end])}if(m.length>0)for(let o=1;o+1<r.length;o++){let d=r[o-1],_=r[o],x=r[o+1];if(d.end===null||_.end===null)continue;f(_)>=60&&f(_)<=420&&f(d)>420&&(x.end===null||f(x)>420)&&m.push([_.start,_.end])}}return At(m,10)}function At(r,m){let f=[];for(let o of r.slice().sort((d,_)=>d[0]-_[0])){let d=f[f.length-1];d&&o[0]-d[1]<=m?d[1]=Math.max(d[1],o[1]):f.push([o[0],o[1]])}return f}let gt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},se=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},gt),Ct=10,xt=20,Wt=.2,Ve=6,Dt=90,He=60,It=100,Kt=3,Ie=.25,re=.7,Mt=5,oe=40,Me=2,it=24,be=2,ae=32,le=65536,Re=1e4;function ve(r,m){return String.fromCharCode(r[m+4],r[m+5],r[m+6],r[m+7])}function ht(r){let m=new DataView(r.buffer,r.byteOffset,r.byteLength),f=0;for(;r.length-f>=8;){let o=m.getUint32(f);if(o<8||f+o>le)return null;if(ve(r,f)==="moof")return f+o;f+=o}return null}function mt(r,m,f,o){let d=[],_=f;for(;o-_>=8;){let x=m.getUint32(_);if(x<8||x>o-_)break;d.push({type:ve(r,_),from:_+8,to:_+x}),_+=x}return d}function wt(r){let m=ht(r);if(m===null||m>r.length)return null;let f=new DataView(r.buffer,r.byteOffset,r.byteLength),o=mt(r,f,0,m).pop();if(!o||o.type!=="moof")return null;let d=mt(r,f,o.from,o.to).filter(E=>E.type==="traf")[0];if(!d)return null;let _=[],x=-1;for(let E of mt(r,f,d.from,d.to)){if(E.type!=="tfhd"&&E.type!=="trun")continue;let I=E.from;if(E.to-I<8)return null;let M=f.getUint32(I)&16777215;if(E.type==="tfhd"){let T=I+8;if(M&1&&(T+=8),M&2&&(T+=4),M&8&&(T+=4),M&16){if(T+4>E.to)return null;x=f.getUint32(T)}}else{let T=f.getUint32(I+4),R=((M&256?1:0)+(M&512?1:0)+(M&1024?1:0)+(M&2048?1:0))*4,V=I+8+(M&1?4:0)+(M&4?4:0);if(T>Re||V+T*R>E.to||!(M&512)&&x<0)return null;for(let X=0;X<T;X++)_.push(M&512?f.getUint32(V+(M&256?4:0)):x),V+=R}}return _}function xe(r,m,f,o){let d=[],_=0,x=0;for(let E=0;E<r.length;E++){let I=r[E];if(I>=0&&I<o.tiny){_++,x+=I;continue}_>=Ct&&_<=xt&&x<=o.mean*_&&I>o.key&&d.push(m+E*f),_=0,x=0}return d}function We(r){let m=[];for(let o of r.slice().sort((d,_)=>d-_)){let d=m[m.length-1];d&&o-d[d.length-1]<=Wt||(d&&o-d[d.length-1]<=He?d.push(o):m.push([o]))}let f=[];for(let o=0;o<m.length;o++){let d=m[o],_=m[o+1],x=f[f.length-1];x&&!(x.length>=Kt&&d[0]-x[x.length-1]<=It)&&(x=null),x&&d.length>=Kt?x.push(...d):x&&_&&_.length>=Kt&&_[0]-d[d.length-1]<=It?(x.push(...d,..._),o++):f.push(d)}return f.filter(o=>o.length>=Ve&&o[o.length-1]-o[0]>=Dt).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function Rt(r,m){let f=m.filter(o=>o[0]<r[1]&&o[1]>r[1])[0];return f?[r[0],f[1]]:r}function we(r,m){let f=m.filter(o=>o.first!==void 0&&o[0]<r[1]&&o[1]>r[0]).map(o=>o.first);return f.length>0?Math.max(r[0],Math.min.apply(null,f)):r[0]}function Ft(r,m){return m.filter(f=>f[0]<r[1]&&f[1]>r[1]).reduce((f,o)=>Math.max(f,o[1]),r[1])}function St(r,m,f){let o=f>0?m:m-Mt+1;if(o<0||o+Mt>r.length)return null;let d=r.slice(o,o+Mt);if(d.some(x=>x[1]===null))return null;let _=x=>x[2]===null||f>0&&x[2]<.5?x[1]:(x[1]+x[2])/2;return _(r[m])>=.5&&d.map(_).sort((x,E)=>x-E)[Mt>>1]>=re}function Et(r,m){let f=m.filter(M=>M[1]!==null&&M[0]>=r[0]&&M[0]<=r[1]),o=f.filter(M=>M[3]).map(M=>M[0]-r[0]).concat([1/0])[0],d=null;for(let M=m.findIndex(T=>T[0]>=r[0])-1;M>=0;M--){let T=St(m,M,-1);if(T===null)break;if(T){d=m[M+1][0];break}}let _=null,x=m.findIndex(M=>M[0]>r[0]),E=m.findIndex(M=>M[0]>r[1]),I=E>0?St(m,E,1):null;for(;I===!1;)I=St(m,++E,1);if(I){let M=T=>T[2]===null?T[1]:Math.max(T[1],T[2]);for(;;){if(E-1>x&&m[E-1][1]!==null&&M(m[E-1])>=.5){E--;continue}let T=0;for(let R=2;R<=be+1&&T===0;R++)E-R>x&&m[E-1][0]<=r[1]&&m.slice(E-R,E).every(V=>V[1]!==null)&&M(m[E-R])>=.5&&(T=R);if(T===0)break;E-=T}m[E-1][1]!==null&&(_=m[E-1][0])}return{from:d,to:_,gone:f.filter(M=>M[3]).length/Math.max(1,f.length),seen:f.length,away:o}}function Yt(r,m,f){let o=null,d=0;for(let _ of r)_[0]<m||_[0]>f||_[1]===null||(_[3]?o=null:(o===null&&(o=_[0]),d=Math.max(d,_[0]-o)));return d}function $e(r,m,f,o,d,_){let x=[];for(let E of r){let I=_&&f!==null?Et(E,f):null,M=I===null?null:d&&I.from!==null?I.from:E[0],T=I===null?null:Xt(I,o,d);I!==null&&$t(I)&&T!==null&&T>M?Yt(f,M,T)<=ae&&x.push(Object.assign([E[0],E[1]],{first:E.first,from:M,to:T})):m.some(R=>R[0]<=E[0]&&E[1]<=R[1])&&x.push(E)}return x}function Pt(r,m,f,o){let d=Et(r,m),_=Xt(d,f,o);return _===null||!$t(d)||_<=r[0]?r:Yt(m,r[0],_)<=ae?Object.assign([r[0],_],{first:r.first,placed:!0}):null}function $t(r){return r.seen>0&&r.gone>=Ie&&r.away<=it}function Xt(r,m,f){return r.to===null?null:r.to-(f?0:Me*m)}function Bt(r){return r.channel&&r.strength>=oe}function ce(r,m){let f=[],o=[];for(let d of r.concat([[1/0,null,null,!1]])){if(d[1]!==null&&d[3]){o.push(d[0]);continue}o.length>=m&&f.push([o[0],o[o.length-1]]),o=[]}return f}return{runs:Vt,captionBreaks:cn,gone:Ht,solid:ye,logoBreaks:Ge,combine:fn,track:Ce,score:H,alone:ft,seenIn:Tt,opens:ne,markedBreaks:ie,merge:At,moofEnd:ht,frameSizes:wt,separatorEnds:xe,separatedBreaks:We,reachSeparated:Rt,offeredFrom:we,askedEnd:Ft,placed:Et,recordingSeparated:$e,livePlaced:Pt,strongLogo:Bt,away:ce,BLACKS:gt,PLAYED:se,SEP_WIDE_GAP_S:It,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function ri(g){let bt=F.LOGO_MAX_S+160,vt=bt+120,pt=3,rn=4096,Lt=Math.min.apply(null,Object.keys(F.BLACKS).map(Number)),on=6,an=2,Ut=480,Ln=20,ln=8,Vt=20,cn=64,Ht=5,ye=1,Pe=8,dn=60,hn=4,qe=3e4,Ge=4e3,Te=150,Ae=1e4,un=5*60*1e3,pn=10,fn=2,Ce=2e4,ft=240,Tt=135,H=0,ne=null,ie=!1,At=null,gt=null,se=[],Ct=[],xt="none",Wt=null,Ve=null,Dt=!1,He=0,It=new Map,Kt=[],Ie=0,re="none",Mt=[],oe=null,Me=[],it=null,be="none",ae=-1/0,le=0,Re=new Map,ve=null,ht=new Map,mt=new Map,wt=new Map,xe=0,We=0,Rt=null,we=!1,Ft=null,St=!1,Et="none",Yt=[],$e=0,Pt=new Map,$t=new Map,Xt=[],Bt=0,ce="",r=!1,m=[],f=[],o=-1/0,d=[],_=0,x=new Map,E=[],I=null,M=0,T=[],R=0;function V(s){let a=String(s).indexOf("?");return a<0?String(s):String(s).slice(0,a)}function X(s,a){try{let u=s&&s.contentId,h=!!g.isLive(),p=u?V(u):null;At=u||null;let y=a&&a.live_thumbnails_url;gt=h&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null,St=h&&!!(a&&a.separated_breaks===!0);let w=!h&&!!(a&&a.recording)&&p!==null;if(Ve=w?Qt(a.sheets):null,Dt=(w||St)&&a.placed_breaks===!0,p!==null&&p===ne&&h===ie){w&&/^error/.test(xt)&&(Wt={url:At,name:ne,mine:H});return}H++,ne=p,ie=h,Rt=null,we=g.show(!1),se=[],Ct=[],xt=w?"waiting":"none",Kt=[],Ie=0,re="none",Mt=[],oe=null,Me=[],it=null,be="none",ae=-1/0,le=0,ve=null,ht=new Map,mt=new Map,wt=new Map,Et=St?"waiting":"none",Yt=[],$e=0,Pt=new Map,$t=new Map,Xt=[],Bt=0,ce="",r=!1,m=[],f=[],o=-1/0,d=[],_=0,x=new Map,E=[],I=null,M=0,T=[],R=0,Wt=w?{url:At,name:ne,mine:H}:null,He=0}catch{xt="error"}}function Qt(s){if(!s||typeof s!="object")return null;let{interval:a,first:u,last:h,across:p,urls:y}=s,w=v=>Number.isInteger(v)&&v>=0;return!(typeof a=="number"&&a>0&&a<=600)||!w(u)||!w(h)||u>h||!Number.isInteger(p)||p<1||p>100||!Array.isArray(y)||y.length===0||y.length>Te||!y.every(v=>typeof v=="string"&&v.indexOf("https://")===0)?null:{interval:a,first:u,last:h,across:p,urls:y.slice()}}function jt(s,a,u){let h=new Array(s.length),p=0,y=async()=>{for(;p<s.length;){let v=p++;h[v]=await u(s[v],v)}},w=[];for(let v=0;v<Math.min(a,s.length);v++)w.push(y());return Promise.all(w).then(()=>h)}async function zt(s){let a=new AbortController,u=setTimeout(()=>a.abort(),Ce);try{let h=await fetch(s,{credentials:"omit",signal:a.signal});if(!h.ok)throw new Error("http "+h.status);return await h.text()}finally{clearTimeout(u)}}function Jt(s,a,u){return new Promise(h=>{let p=new Image,y=setTimeout(()=>{p.onload=null,p.onerror=null,h(null)},Ce);p.crossOrigin="anonymous",p.onload=()=>{clearTimeout(y);try{Ft===null&&(Ft=document.createElement("canvas")),(Ft.width!==a||Ft.height!==u)&&(Ft.width=a,Ft.height=u);let w=Ft.getContext("2d",{willReadFrequently:!0});w.drawImage(p,0,0,a,u),h(w.getImageData(0,0,a,u).data)}catch{h(null)}},p.onerror=()=>{clearTimeout(y),h(null)},p.src=s})}function Ne(s,a,u){let h=new Uint8Array(ft*Tt),p=0;for(let y=0;y<Tt;y++){let w=(y*a+u)*4;for(let v=0;v<ft;v++)h[p++]=s[w]*77+s[w+1]*150+s[w+2]*29>>8,w+=4}return h}function de(s){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(s||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function K(s,a){let u=[];for(let h=s.firstElementChild;h;h=h.nextElementSibling)h.localName===a&&u.push(h);return u}function C(s,a){let u=K(s,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),a).href:a}function J(s,a,u,h){let p=h||K(s,"Representation")[0];if(!p)return[];let y=K(s,"SegmentTemplate")[0]||K(p,"SegmentTemplate")[0],w=y&&y.getAttribute("media");if(!w)return[];let v=Number(y.getAttribute("timescale")||1),S=Number(y.getAttribute("presentationTimeOffset")||0),A=(U,N,D)=>U.replace(new RegExp("\\$"+N+"(?:%0(\\d+)d)?\\$","g"),(Q,at)=>at?String(D).padStart(Number(at),"0"):String(D)),$=(U,N)=>new URL(A(A(w.split("$RepresentationID$").join(p.getAttribute("id")),"Time",U),"Number",N),a).href,L=[],O=K(y,"SegmentTimeline")[0];if(O){let U=0,N=Number(y.getAttribute("startNumber")||1),D=K(O,"S");for(let Q=0;Q<D.length;Q++){let at=D[Q];at.getAttribute("t")!==null&&(U=Number(at.getAttribute("t")));let _t=Number(at.getAttribute("d")),he=Number(at.getAttribute("r")||0);if(!(_t>0))return[];if(he<0){let Oe=Q+1<D.length?D[Q+1].getAttribute("t"):null,vi=Oe!==null?Number(Oe):u*v+S;he=Math.ceil((vi-U)/_t)-1}if(!(he>=0))return[];for(let Oe=0;Oe<=he;Oe++)if(L.push({time:(U-S)/v,duration:_t/v,url:$(U,N)}),U+=_t,N++,L.length>Ae)return[]}return L}let B=Number(y.getAttribute("duration"))/v,z=Number(y.getAttribute("startNumber")||1);if(!(B>0))return[];let G=0;y.getAttribute("eptDelta")!==null?G=Number(y.getAttribute("eptDelta"))/v:G=(z-1)*B-S/v,G<0&&-G<B||(G=0);let W=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):z+Math.ceil((u-G)/B)-1;if(!(W>=z)||W-z+1>Ae)return[];for(let U=z;U<=W;U++)L.push({time:(U-z)*B+G,duration:B,url:$("",U)});return L}function Y(s){for(let a of K(s,"AdaptationSet")){if(a.getAttribute("contentType")!=="video"&&!/^video\//.test(a.getAttribute("mimeType")||""))continue;let u=K(a,"Representation")[0],h=K(a,"SegmentTemplate")[0]||u&&K(u,"SegmentTemplate")[0];if(!h)continue;let p=Number(h.getAttribute("presentationTimeOffset")||0)/Number(h.getAttribute("timescale")||1);return p>0&&isFinite(p)?p:0}return 0}async function st(s,a){if(s.length===0)return null;let u=/<p\b[^>]*>([\s\S]*?)<\/p>/g,h=0,p=await jt(s,4,async y=>{if(a!==H)return!0;try{let w=await zt(y.url).catch(()=>zt(y.url)),v;for(u.lastIndex=0;(v=u.exec(w))!==null;)if(v[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return h++,!0}});if(a!==H)throw new Error("superseded");if(h*20>p.length)throw new Error("captions unread");return F.captionBreaks(p,s[0].time,s[0].duration)}async function Z(s,a,u,h,p,y,w){if(s.length===0||s.length>Te||u!==1||!(a>0))return null;let v=a,S=s[0].duration/v,A=F.track(s.length*v,ft,Tt),$=async N=>(await jt(N,1,async Q=>{if(p!==H)return!1;let at=await Jt(s[Q].url,a*ft,Tt);if(at===null&&p===H&&(at=await Jt(s[Q].url,a*ft,Tt)),at===null)return!1;for(let _t=0;_t<v;_t++)y(Q*v+_t)&&A.add(Q*v+_t,Ne(at,a*ft,_t*ft));return!0})).every(Q=>Q),L=s.map((N,D)=>D).filter(N=>Array.from({length:v},(D,Q)=>N*v+Q).some(y));if(!await $(w?L:L.filter(N=>N%2===0)))throw new Error("thumbnails unread");let O=A.gone();if(O===null)return null;let B=N=>{if(N<0||N>=s.length)return!1;for(let D=N*v;D<(N+1)*v;D++)if(O[D])return!0;return!1};if(!w&&!await $(L.filter(N=>N%2===1&&(B(N-1)||B(N+1)))))throw new Error("thumbnails unread");let z=A.pictures();if(z===null)return null;let G=[];z.each.forEach((N,D)=>{let Q=s[0].time+D*S;Q>=0&&Q<=h&&G.push(N===null?[Q,null,null,!1]:[Q,N[0],N[1],N[2]])});let W=Math.max(0,S-4);return{breaks:(A.breaks(s[0].time,S)||[]).map(N=>[N[0],N[1]-W]).filter(N=>N[1]>N[0]),pictures:G,step:S,strong:z.strong}}async function ot(s,a,u){if(It.has(a)){let h=It.get(a);se=h.breaks,Ct=h.blacks===null?[]:tt(h),xt="known",h.blacks===null&&await nt(h,u);return}xt="searching";try{let h=new DOMParser().parseFromString(await zt(s),"application/xml").documentElement,p=h?K(h,"Period"):[],y=h?de(h.getAttribute("mediaPresentationDuration")):NaN;if(h&&(h.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!h||p.length!==1){u===H&&(xt="not a recording");return}let w=C(p[0],C(h,s)),v=null,S=null,A=!1;for(let z of K(p[0],"AdaptationSet")){let G=K(z,"Representation")[0],W=z.getAttribute("mimeType")||G&&G.getAttribute("mimeType")||"",U=z.getAttribute("contentType")||W.split("/")[0];if(U==="text"&&v===null)v=await st(J(z,w,y),u);else if(U==="image"&&!A){A=!0;let N=K(z,"EssentialProperty").concat(G?K(G,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],D=/^(\d+)x(\d+)$/.exec(N&&N.getAttribute("value")||"");D&&(S=await Z(J(z,w,y),Number(D[1]),Number(D[2]),y,u,()=>!0,Dt))}if(u!==H)return}let $=A?null:Ve;if($!==null){let z=Y(p[0]),G=$.urls.map((W,U)=>({time:U*$.across*$.interval-z,duration:$.across*$.interval,url:W}));if(S=await Z(G,$.across,1,y,u,W=>W>=$.first&&W<=$.last,!0),u!==H)return}let L=S===null?null:S.breaks,O=F.combine(v,L).filter(z=>z[0]>0&&z[1]<y),B={breaks:O,blacks:null,pictures:S&&S.pictures,step:S&&S.step,strong:!!S&&S.strong,period:p[0],base:w,total:y};if(It.set(a,B),It.size>20&&It.delete(It.keys().next().value),u!==H)return;se=O,xt="found "+O.length+" (captions "+(v===null?"none":v.length)+", logo "+(L===null?"none":L.length)+($!==null?" from sheets":"")+")",await nt(B,u)}catch(h){u===H&&(xt="error: "+String(h&&h.message).slice(0,40),setTimeout(()=>{u===H&&/^error/.test(xt)&&(Wt={url:s,name:a,mine:u})},un*2**Math.min(He++,12)))}}async function nt(s,a){let u=s.breaks.concat(Dt&&s.pictures!==null?F.away(s.pictures,fn):[]);if(u.length===0){s.blacks=[];return}let h=await rt(s.period,s.base,s.total,u,a);h!==null&&(s.blacks=h,a===H&&(Ct=tt(s),Et+=", breaks "+Ct.length+" (placed "+Ct.filter(p=>p.to!==void 0).length+")"))}function tt(s){return F.recordingSeparated(s.blacks,s.breaks,s.pictures,s.step,s.strong,Dt)}async function rt(s,a,u,h,p){let y=[];mn(s).forEach((B,z)=>{for(let G of J(B.set,C(B.rep,C(B.set,a)),u,B.rep))y.push({time:G.time,duration:G.duration,url:G.url,height:z})});let w=new Map,v=F.SEP_WIDE_GAP_S,S=h.map(B=>[Math.max(0,B[0]-v),Math.min(u,B[1]+v)]),A=()=>{let B=[];return w.forEach(z=>{typeof z!="string"&&B.push(...z)}),B};for(;;){let B=[];y.forEach((G,W)=>{!w.has(W)&&(!r||G.height===Lt)&&S.some(U=>G.time+G.duration>U[0]&&G.time<U[1])&&B.push(W)});for(let G=0;G<pt&&B.length>0;G++){let W=await jt(B,r?an:on,N=>p===H?Un(y[N]):"stopped");if(p!==H)return null;let U=await Dn(B.map(N=>y[N]),W);if(p!==H)return null;if(U){r=!0,B=B.filter(N=>y[N].height===Lt),G=-1;continue}B.forEach((N,D)=>w.set(N,W[D])),B=B.filter((N,D)=>typeof W[D]=="string")}let z=Nt(S,A(),0,u);if(z.every((G,W)=>G[0]===S[W][0]&&G[1]===S[W][1]))break;S=z}let $=Array.from(w.entries()).filter(([B])=>!r||y[B].height===Lt);if($.length===0)return null;let L=$.filter(([,B])=>typeof B=="string").length,O=A();return Et="segments "+$.length+(r?" whole "+Lt+"p":"")+", blacks "+O.length+(L>0?", failed "+L:""),L*pn>$.length?null:F.separatedBreaks(O)}function Nt(s,a,u,h){let p=F.SEP_WIDE_GAP_S,y=w=>a.some(v=>v>w-p&&v<w+p);return s.map(w=>[w[0]>u&&y(w[0])?Math.max(u,w[0]-p):w[0],w[1]<h&&y(w[1])?Math.min(h,w[1]+p):w[1]])}function Zt(s,a,u,h,p){let y=F.SEP_WIDE_GAP_S,w=s.slice();h?w.push([u-Ut,u+y]):a===null&&!p&&w.push([u-Ut,u+Ut]);for(let S of a||[])w.some(A=>S>=A[0]&&S<=A[1])||w.push([S-y,S+y]);w.sort((S,A)=>S[0]-A[0]);let v=[];for(let S of w){let A=v[v.length-1];A&&S[0]<=A[1]?A[1]=Math.max(A[1],S[1]):v.push([S[0],S[1]])}return v.filter(S=>S[1]>=u-2*Ut)}async function _n(s){try{let a=new DOMParser().parseFromString(await zt(At),"application/xml").documentElement;if(!a||s!==H)return;let u=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){re="no start time";return}let h=K(a,"Period"),p=h.map(v=>de(v.getAttribute("start"))),y=null,w=h.map((v,S)=>{let A=isFinite(p[S])?u+p[S]:y!==null?y:u,$=de(v.getAttribute("duration")),L=isFinite($)?A+$:S+1<p.length&&isFinite(p[S+1])?u+p[S+1]:null,O=K(v,"EventStream").filter(z=>(z.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),B=[];for(let z of O){let G=Number(z.getAttribute("timescale")||1),W=Number(z.getAttribute("presentationTimeOffset")||0);for(let U of K(z,"Event")){let N=F.opens(new XMLSerializer().serializeToString(U));if(N===null)continue;let D=Number(U.getAttribute("duration")||0)/G;B.push({at:A+(Number(U.getAttribute("presentationTime")||0)-W)/G,duration:D>0?D:null,opens:N})}}return y=L,{start:A,end:L,marks:B,signalled:O.length>0}});Kt=F.markedBreaks(w),re="periods "+h.length+", breaks "+Kt.length,St&&(Yt=li(a,u),x=ci(a,u,Yt),$e=Date.now()/1e3,d=d.filter(v=>{let S=x.get(v.name);return S&&Fn(S,v.sizes),!S}))}catch(a){s===H&&(re="error: "+String(a&&a.message).slice(0,40))}}function li(s,a){let u=[],h=Date.now()/1e3,p=C(s,At);for(let y of K(s,"Period")){let w=a+(de(y.getAttribute("start"))||0);mn(y).forEach((v,S)=>{let A=K(v.set,"SegmentTemplate")[0]||K(v.rep,"SegmentTemplate")[0];if(!A||!K(A,"SegmentTimeline")[0])return;let $=C(v.rep,C(v.set,C(y,p)));for(let L of J(v.set,$,h-w,v.rep)){let O=w+L.time;u.push({time:O,duration:L.duration,url:L.url,height:S,key:S+" "+O})}})}return u}function ci(s,a,u){let h=new Map(u.map(w=>[gn(w.url),w])),p=Date.now()/1e3,y=C(s,At);for(let w of K(s,"Period")){let v=a+(de(w.getAttribute("start"))||0),S=new Set(Array.from(mn(w).values()).map(A=>A.rep));for(let A of K(w,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let $ of K(A,"Representation")){let L=Number($.getAttribute("height")||A.getAttribute("height"));if(!F.PLAYED[L]||S.has($))continue;let O=K(A,"SegmentTemplate")[0]||K($,"SegmentTemplate")[0];if(!O||!K(O,"SegmentTimeline")[0])continue;let B=C($,C(A,C(w,y)));for(let z of J(A,B,p-v,$))h.set(gn(z.url),{time:v+z.time,duration:z.duration,height:L})}}return h}function gn(s){let a=V(s);return a.slice(a.lastIndexOf("/")+1)}function mn(s){let a=new Map;for(let u of K(s,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let h of K(u,"Representation")){let p=Number(h.getAttribute("bandwidth")),y=Number(h.getAttribute("height")||u.getAttribute("height"));if(!(p>0)||!F.BLACKS[y])continue;let w=a.get(y);(!w||p<Number(w.rep.getAttribute("bandwidth")))&&a.set(y,{set:u,rep:h})}return a}async function Ke(s,a){let u=new AbortController,h=setTimeout(()=>u.abort(),Ce);try{let p={credentials:"omit",signal:u.signal};a!==null&&(p.headers={Range:"bytes=0-"+(a-1)});let y=await fetch(s,p);if(!y.ok)return"http "+y.status;let w=new Uint8Array(await y.arrayBuffer());return a!==null&&w.length>a?w.subarray(0,a):w}catch(p){return String(p&&p.name||"error")}finally{clearTimeout(h)}}async function Un(s){let a=await Ke(s.url,r?null:rn);if(typeof a=="string")return a;let u=F.moofEnd(a);if(u===null)return"no header";if(u>a.length&&(a=await Ke(s.url,u)),typeof a=="string")return a;let h=F.frameSizes(a);return h===null||h.length===0?"no frames":F.separatorEnds(h,s.time,s.duration/h.length,F.BLACKS[s.height])}async function Dn(s,a){if(r||s.length===0||!a.every(y=>y==="TypeError"))return!1;let u=s.filter(y=>y.height===Lt).pop(),h=u?await Ke(u.url,null):"none",p=typeof h=="string"?h:await Ke(u.url,rn);return typeof h!="string"&&p==="TypeError"}function di(s){if(s===void 0)return!1;let a=s.times-pt;return a<0||a<hn&&Date.now()/1e3-s.at>=dn*2**a}function hi(s,a){try{if(!St||!a)return;let u=F.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(u===null||u.length===0)return;let h=gn(s),p=x.get(h);p?Fn(p,u):(d.push({name:h,sizes:u}),d.length>cn&&d.shift())}catch{}}function Fn(s,a){for(let p of F.separatorEnds(a,s.time,s.duration/a.length,F.PLAYED[s.height]))m.push(p);let u=[];for(let p of f.concat([[s.time,s.time+s.duration]]).sort((y,w)=>y[0]-w[0])){let y=u[u.length-1];y&&p[0]<=y[1]+.1?y[1]=Math.max(y[1],p[1]):u.push([p[0],p[1]])}o=s.time,_++;let h=o-2*Ut;m=m.filter(p=>p>=h),f=u.filter(p=>p[1]>=h).map(p=>[Math.max(p[0],h),p[1]])}async function ui(s,a,u,h,p){let y=s-Ut,v=Yt.reduce((U,N)=>Math.max(U,N.time+N.duration),-1/0)+(Date.now()/1e3-$e)-Pe,S=Math.min(a-ye,v,s+Ut),A=u,$=I===null||s<I-Ht||s>I+(A-M)+Ht,L=f.some(U=>U[0]<=s&&U[1]>=s+Ln),O=h.some(U=>U[0]<=s-ln&&U[1]>=s-ln),B=$&&(I===null||!(L&&O));I=s,M=A,B&&(R=A),E=Zt(E,L?m:null,s,B,A-R<Vt);let z=()=>{let U=[];for(let N of Pt.values())for(let D of N.ends)U.push(D);return U},G=new Set;for(;;){let U=Yt.filter(D=>(!r||D.height===Lt)&&D.time+D.duration>y&&D.time<S&&!G.has(D.key)&&E.some(Q=>D.time+D.duration>Q[0]&&D.time<Q[1])&&(!Pt.has(D.key)||di($t.get(D.key))));if(U.forEach(D=>G.add(D.key)),U.length>0){let D=await jt(U,r?an:on,Un);if(p!==H)return;let Q=await Dn(U,D);if(p!==H)return;if(Q){r=!0,Bt+=U.length,ce="TypeError",Et="segments "+Pt.size+", whole "+Lt+"p next, failed "+Bt+" ("+ce+")";return}U.forEach((at,_t)=>{let he=typeof D[_t]=="string";he?($t.set(at.key,{times:($t.has(at.key)?$t.get(at.key).times:0)+1,at:Date.now()/1e3}),Bt++,ce=D[_t]):$t.delete(at.key),Pt.set(at.key,{time:at.time,ends:he?[]:D[_t]})})}let N=Nt(E,z(),y,S);if(N.every((D,Q)=>D[0]===E[Q][0]&&D[1]===E[Q][1]))break;E=N}for(let U of Array.from(Pt.keys()))Pt.get(U).time>=s-2*Ut||(Pt.delete(U),$t.delete(U));let W=z();Xt=F.separatedBreaks(W),Et="segments "+Pt.size+(r?" whole "+Lt+"p":"")+", blacks "+W.length+", breaks "+Xt.length+(Bt>0?", failed "+Bt+" ("+ce+")":"")+(_>0?", played "+_:"")}async function yn(s,a,u){let h=[];for(let v=s;v<=a;v+=4)(!ht.has(v)||wt.has(v)&&wt.get(v)<pt)&&h.push(v);if(h.length===0)return;let p=it,y=gt,w=await jt(h,4,async v=>{if(u!==H)return null;let S=await Jt(y+"/"+v,ft,Tt);if(S===null)return null;let A=Ne(S,ft,0);return[F.score(p,A),p.lower?F.score(p.lower,A):null]});u!==H||p!==it||h.forEach((v,S)=>{w[S]===null?wt.set(v,(wt.get(v)||0)+1):wt.delete(v),ht.set(v,w[S]===null?p.usual:w[S][0]),p.lower&&mt.set(v,w[S]===null?p.lower.usual:w[S][1])})}async function Bn(s,a){let u=gt;return(await jt(s,4,async h=>{if(a!==H)return null;let p=await Jt(u+"/"+h,ft,Tt);return p===null?null:Ne(p,ft,0)})).filter(h=>h!==null)}function jn(s){if(s.length===0)return null;let a=F.track(s.length,ft,Tt);return s.forEach((u,h)=>a.add(h,u)),a.logo()}async function pi(s,a,u){let h=[];for(let v=s-1200;v<=Math.min(a,s+1200);v+=28)h.push(v);let p=await Bn(h,u);if(u!==H)return;if(p.length===0){zn(s);return}let y=jn(p);y!==null&&y.channel&&Re.set(gt,F.alone(y));let w=null;if(y===null){let v=Re.get(gt);if(v&&F.seenIn(v,p,.4))w=v;else if(ve!==gt){let S=await fi(s,u);if(u!==H)return;S!==null&&(Re.set(gt,S),F.seenIn(S,p,.4)&&(w=S))}}ae=s,it=w||y,ht=new Map,mt=new Map,wt=new Map,be=it===null?"none in "+p.length+" pictures":"strength "+Math.round(it.strength)+(it.lower?", lower one "+Math.round(it.lower.strength):"")+(w!==null?", kept":""),it===null?zn(s):le=0}function zn(s){ae=s-900+Math.min(900,120*2**le),120*2**le<900&&le++}async function fi(s,a){let u=null;for(let h=0;h<3;h++){let p=s-1200-h*2*1200,y=[];for(let S=p-2*1200;S<p;S+=28)y.push(S);let w=await Bn(y,a);if(a!==H)return null;if(w.length===0){if(h===0)return null;break}let v=jn(w);if(v!==null&&v.channel){u=F.alone(v);break}}return ve=gt,u}function qn(s){let a=s;for(;ht.has(a-4);)a-=4;let u=[],h=[];for(let y=a;ht.has(y);y+=4)u.push(ht.get(y)),it.lower&&h.push(mt.has(y)?mt.get(y):it.lower.usual);let p=u.map(()=>!0);return{first:a,gone:F.gone(u,it.usual,p),lowerGone:it.lower?F.gone(h,it.lower.usual,p):null}}async function _i(s,a,u){let h=Math.floor(s/4)*4,p=Math.floor((a-12)/4)*4;if(h>p)return;let y=Math.abs(h-ae),w=Mt.some(S=>S[0]<=h&&h<=S[1])&&y<=900+F.LOGO_MAX_S;if(y>900&&!w&&await pi(h,p,u),it===null||u!==H)return;await yn(h-64,Math.min(p,h+88),u);for(let S=0;S<4;S++){if(u!==H||!ht.has(h))return;let A=qn(h),$=A.gone.length,L=A.first+$*4,O=F.runs(F.solid(A.gone),F.BRIDGE).concat(A.lowerGone?F.runs(F.solid(A.lowerGone),F.BRIDGE):[]),B=O.some(W=>W[1]+F.AROUND>=$&&($-W[0])*4<=bt),z=(h-A.first)/4,G=O.some(W=>W[0]<F.AROUND&&W[1]>=z&&(W[1]+1)*4<=bt);if(B&&L<=p)await yn(L,Math.min(p,L+120),u);else if(G&&A.first>h-bt)await yn(A.first-120,A.first-4,u);else break}if(u!==H||it===null||!ht.has(h))return;let v=qn(h);if(Mt=F.logoBreaks(v.gone,v.first,4,v.lowerGone),Dt){let S=v.gone.map((A,$)=>{let L=v.first+$*4;if(wt.has(L))return[L,null,null,!1];let O=it.lower&&mt.has(L)?mt.get(L)/it.lower.usual:null;return[L,ht.get(L)/it.usual,O,A]});oe={strong:F.strongLogo(it),each:S}}for(let S of Array.from(ht.keys()))S<h-vt&&ht.delete(S);for(let S of Array.from(mt.keys()))S<h-vt&&mt.delete(S);for(let S of Array.from(wt.keys()))S<h-vt&&wt.delete(S)}function bn(){let s=g.liveRange(),a=g.currentTime();if(!s||typeof a!="number"||!isFinite(a)||!isFinite(s.end))return null;let u=g.absoluteTime(a),h=g.absoluteTime(s.end),p=Date.now()/1e3;return typeof u!="number"||typeof h!="number"||!(u>p-86400&&u<p+600)||!(h>=u)?null:{at:u,end:h,wall:p}}async function gi(s){if(xe!==s){xe=s;try{let a=bn(),u=T;if(T=f,a===null)return;let h=a.end-a.at>60;if((h||St)&&Date.now()-Ie>=qe&&At&&(Ie=Date.now(),await _n(s)),!h)return;St&&s===H&&await ui(a.at,a.end,a.wall,u,s),gt!==null&&s===H&&await _i(a.at,a.end,s)}catch(a){be="error: "+String(a&&a.message).slice(0,40)}finally{xe===s&&(xe=0)}}}function mi(){let s=null;try{let a=g.state();if(ne!==null&&(a==="playing"||a==="paused")){let u=g.currentTime();if(Wt!==null&&a==="playing"){let p=Wt;Wt=null,p.mine===H&&ot(p.url,p.name,p.mine)}let h=p=>[p[0],p[1]-32];if(ie){if(!g.joining()){let p=bn();if(p!==null){let y=O=>p.at>=O[0]&&p.at<O[1]-1&&O[1]<=p.end-2,w=Dt&&oe!==null?Xt.map(O=>F.livePlaced(O,oe.each,4,oe.strong)).filter(O=>O!==null):Xt;Me=w.filter(O=>O.placed).map(O=>[Math.round(O[0]),Math.round(O[1])]);let v=w.filter(O=>O.placed),S=Mt.map(O=>[F.offeredFrom(O,w),F.reachSeparated(h(O),v)[1]]),A=w.filter(y)[0],$=S.filter(O=>O[1]<=p.end-2),L=Kt.filter(y)[0]||A&&[A[0],A.placed?A[1]:F.askedEnd(A,$)]||S.filter(y)[0];if(L){let O=g.mediaTime(L[1]);typeof O=="number"&&isFinite(O)&&O>u&&(s=O)}}Date.now()-We>=Ge&&(We=Date.now(),gi(H))}}else{let p=$=>u>=$[0]&&u<$[1]-1,y=Ct.map($=>$.to===void 0?$:Object.assign([$.from,$.to],{first:$.first,placed:!0})),w=$=>[$[0],y.filter(L=>L.placed&&L[0]<$[1]&&L[1]>$[0]).reduce((L,O)=>Math.min(L,O[1]),$[1])],v=y.filter(p)[0],S=se.map($=>w([F.offeredFrom($,y),F.reachSeparated(h($),y.filter(L=>L.placed))[1]])),A=v?[v[0],v.placed?v[1]:F.askedEnd(v,S)]:S.filter(p)[0];A&&(s=A[1])}}}catch{s=null}Rt=s,we=g.show(Rt!==null)}function yi(){if(Rt===null||!we)return!1;let s=Rt;return Rt=null,we=g.show(!1),g.seek(s),!0}function bi(){let s={live:ie,offered:Rt!==null,skip_to:Rt};if(ie){s.marked=re,s.logo=gt===null?"no pictures":be,s.found=Mt.length,St&&(s.separators=Et),Dt&&(s.placed=Me);try{let a=bn();s.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{s.clock="error"}}else s.recording=xt,s.breaks=se.map(a=>[Math.round(a[0]),Math.round(a[1])]),s.separators=Et,s.separated=Ct.map(a=>[Math.round(a[0]),Math.round(a[1])]),s.placed=Ct.filter(a=>a.to!==void 0).map(a=>[Math.round(a.from),Math.round(a.to)]);return s}return{load:X,tick:mi,skip:yi,report:bi,played:hi}}var ai="0.1.22";function Ri(){let g=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(g),e=/wv|WebView/i.test(g)||window.navigator.standalone===!0;return t||e}var $i={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function oi(g){if(!g)return"Inconnu";let t=g.toLowerCase();return $i[t]||g.toUpperCase()}function sn(g){let t=g.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let l=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(l)}catch{return null}}var On=class extends me{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return ii`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Ri(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${ai}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(l=>l.media_content_id.startsWith("cast:")).map(l=>({mediaContentId:l.media_content_id,title:l.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let l=sn(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:l?.desc||null,isFolder:!!l?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let l of e.children){if(!l.media_content_id.startsWith("tonight_program:"))continue;let c=l.media_content_id.split(":");if(c.length<6)continue;let b=c[1],P=decodeURIComponent(c[2]),j=decodeURIComponent(c[3]),et=parseInt(c[4])*1e3,q=parseInt(c[5])*1e3,ct=c.length>6?decodeURIComponent(c.slice(6).join(":")):"",lt=l.title;lt.startsWith("\u{1F534} ")&&(lt=lt.substring(3));let dt=lt.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);dt&&(lt=dt[1]);let ut={mediaContentId:l.media_content_id,title:lt,thumbnail:l.thumbnail,start:et,end:q,description:ct};n.has(b)||n.set(b,{id:b,name:P,thumbnail:j,programs:[]}),n.get(b).programs.push(ut)}let i=Array.from(n.values());for(let l of i)l.programs.sort((c,b)=>c.start-b.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=sn(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),l=null;if(i)try{let lt=i,dt=i.length%4;dt&&(lt+="=".repeat(4-dt)),l=decodeURIComponent(escape(atob(lt.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let c=n.split(":"),b,P,j;c[0]==="program"?(b=c[1],P=c[2]?parseInt(c[2])*1e3:null,j=c[3]?parseInt(c[3])*1e3:null):c[0]==="live"&&(b=c[1]);let et=t.title.split(" - "),q=et[0],ct=et.slice(1).join(" - ")||"Direct";return{id:b,name:q,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:ct,description:l,start:P,end:j},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let l=i.children.filter(c=>c.media_content_id.startsWith("replay:")).map(c=>this._parseReplayItem(c,t));this._channelPrograms={...this._channelPrograms,[n]:l}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=sn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let l=i.children.filter(b=>b.media_content_id.startsWith("search_result:")).map(b=>this._parseSearchResult(b)),c=await this._filterResultsWithEpisodes(l,e,n);if(n!==this._searchToken)return;this._searchResults=c,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async c=>{try{let b=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:c.mediaContentId,media_content_type:"search_result"});if(b&&b.children){let P=this._parseEpisodeChildren(b.children);if(P.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[c.mediaContentId]:P}),c}return null}catch(b){return console.error(`[Molotov Panel] Failed to check episodes for "${c.title}":`,b),null}});return(await Promise.all(i)).filter(c=>c!==null)}_parseSearchResult(t){let e=sn(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let l of Object.values(n)){let c=l.findIndex(b=>b.mediaContentId===t.mediaContentId);if(c!==-1){this._episodePlaylist=l,this._episodeIndex=c,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let l=i.url,c=i.drm,b=i.selected_track;if(!this._playing||this._currentStreamUrl!==l){this._currentStreamUrl=l,this._streamData={url:l,drm:c,selectedTrack:b,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let P=this._selectedChannel;P?.currentProgram?.start&&P?.currentProgram?.end?(this._isLive=!0,this._programStart=P.currentProgram.start,this._programEnd=P.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let l=e.attributes.active_casts,c=e.attributes.cast_target;this._activeCasts=l,this._focusedCastHost=c||null;let b=c?l[c]?.skip_to:null;this._castSkipTo=typeof b=="number"?b:null,(!this._castPlaying||this._castTarget!==c)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=c,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",c,"total casts:",Object.keys(l).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=ri(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,l="fr";i?.track_audio&&(l=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:l}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,c=>{let b=c.error?.message||c.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",b),this._playerError=b,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,c=>{this._player===e&&this._adSkip&&c.request&&c.request.mediaType==="video"&&c.response&&this._adSkip.played(c.request.url,c.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let l=n();return l===null?null:l+(i-t.currentTime)},mediaTime:i=>{let l=n();return l===null?null:t.currentTime+(i-l)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((l,c)=>({index:c,lang:l.lang,label:oi(l.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(l=>l.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((l,c)=>({index:c,lang:l.lang,label:oi(l.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let l=this._player.getCurrentTrackFor("text");l&&(this._selectedTextIndex=n.findIndex(c=>c.index===l.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let l=t.getCurrentTrackFor("audio")?.lang||"",c="fr";if(e?.track_audio&&(c=e.track_audio),l!==c&&l!=="fra"&&l!=="fre"){let b=n.find(P=>P.lang===c||P.lang==="fra"||P.lang==="fre");!b&&(l==="en"||l==="eng"||l==="qaa")&&(b=n.find(P=>P.lang!=="en"&&P.lang!=="eng"&&P.lang!=="qaa")),b&&(console.log("[Molotov Panel] Switching audio to:",b.lang),t.setCurrentTrack(b))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let c=this._player.duration(),b=i*c;this._player.seek(b)}}else if(this._duration){let l=this.shadowRoot.querySelector("video");l&&(l.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return k`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),l=Date.now(),c=t.start<=l&&t.end>l,b=t.end<=l;return k`
      <div
        class="tonight-program ${c?"live":""} ${b?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${P=>this._activateOnKey(P,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?k`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${c?k`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?k`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let l=Date.now();this._isLive=t.start<=l&&t.end>l,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let c=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:c,media_content_type:"video"})}catch(c){console.error("[Molotov Panel] Play tonight program failed:",c),this._playerError=c.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],l=this._loadingRecordingEpisodes[e],c=this._recordingEpisodes[e]!==void 0,b=!t.isFolder||c&&i.length<=1;return k`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${P=>this._toggleRecordingExpand(P,t)}
          @keydown=${P=>this._activateOnKey(P,()=>this._toggleRecordingExpand(P,t))}
        >
          ${b?k`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:k`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?k`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"}
              />`:k`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?k`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?k`
              <div class="episodes-list">
                ${l?k`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(P=>k`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(P,t.title)}
                          @keydown=${j=>this._activateOnKey(j,()=>this._playRecordingEpisode(P,t.title))}
                        >
                          ${P.thumbnail?k`<img class="episode-thumb" src=${P.thumbnail} loading="lazy" @load=${j=>j.target.style.display=""} @error=${j=>j.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${P.title}</div>
                            ${P.description?k`<div class="episode-desc">${P.description}</div>`:""}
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
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],l=this._loadingEpisodes[e];return k`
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
                ${l?k`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(c=>k`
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
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",l=n&&i?`${n} - ${i}`:"",c=this._expandedChannels[t.id],b=this._channelPrograms[t.id]||[],P=this._loadingPrograms[t.id];return k`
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
                ${l?k`<span class="program-time">(${l})</span>`:""}
              </div>
              ${e?.description?k`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${c?"expanded":""}"
              @click=${j=>this._toggleChannelExpand(j,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${c?k`
              <div class="replay-list">
                ${P?k`<div class="replay-loading">Chargement...</div>`:b.length>0?b.map(j=>k`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(j)}
                          @keydown=${et=>this._activateOnKey(et,()=>this._playReplay(j))}
                        >
                          ${j.thumbnail?k`<img class="replay-thumb" src=${j.thumbnail} loading="lazy" @load=${et=>et.target.style.display=""} @error=${et=>et.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${j.title}</span>
                            ${j.description?k`<span class="replay-item-desc">${j.description}</span>`:""}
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
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,l=n.title||e,c=n.state==="playing";return k`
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
              <span>${l}</span>
              <span class="chip-stop" @click=${b=>this._stopSpecificCast(b,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(l){console.error("[Molotov Panel] Focus cast failed:",l)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let l=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:l}),await new Promise(c=>setTimeout(c,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(c){console.error("[Molotov Panel] Stop specific cast failed:",c)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),c=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:c}),this._setCastPosition(c)}catch(b){console.error("[Molotov Panel] Seek failed:",b)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",On);console.log(`[Molotov Panel] Registered - v${ai}`);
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
