var ri=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var me=(m,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;m.removeChild(t),t=n}};var mt=`{{lit-${String(Math.random()).slice(2)}}}`,oi=`<!--${mt}-->`,Ci=new RegExp(`${mt}|${oi}`),De="$lit$",ye=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],c=document.createTreeWalker(e.content,133,null,!1),y=0,v=-1,P=0,{strings:F,values:{length:K}}=t;for(;P<K;){let G=c.nextNode();if(G===null){c.currentNode=i.pop();continue}if(v++,G.nodeType===1){if(G.hasAttributes()){let Y=G.attributes,{length:q}=Y,X=0;for(let Z=0;Z<q;Z++)Ii(Y[Z].name,De)&&X++;for(;X-- >0;){let Z=F[P],it=An.exec(Z)[2],et=it.toLowerCase()+De,dt=G.getAttribute(et);G.removeAttribute(et);let st=dt.split(Ci);this.parts.push({type:"attribute",index:v,name:it,strings:st}),P+=st.length-1}}G.tagName==="TEMPLATE"&&(i.push(G),c.currentNode=G.content)}else if(G.nodeType===3){let Y=G.data;if(Y.indexOf(mt)>=0){let q=G.parentNode,X=Y.split(Ci),Z=X.length-1;for(let it=0;it<Z;it++){let et,dt=X[it];if(dt==="")et=It();else{let st=An.exec(dt);st!==null&&Ii(st[2],De)&&(dt=dt.slice(0,st.index)+st[1]+st[2].slice(0,-De.length)+st[3]),et=document.createTextNode(dt)}q.insertBefore(et,G),this.parts.push({type:"node",index:++v})}X[Z]===""?(q.insertBefore(It(),G),n.push(G)):G.data=X[Z],P+=Z}}else if(G.nodeType===8)if(G.data===mt){let Y=G.parentNode;(G.previousSibling===null||v===y)&&(v++,Y.insertBefore(It(),G)),y=v,this.parts.push({type:"node",index:v}),G.nextSibling===null?G.data="":(n.push(G),v--),P++}else{let Y=-1;for(;(Y=G.data.indexOf(mt,Y+1))!==-1;)this.parts.push({type:"node",index:-1}),P++}}for(let G of n)G.parentNode.removeChild(G)}},Ii=(m,t)=>{let e=m.length-t.length;return e>=0&&m.slice(e)===t},rn=m=>m.index!==-1,It=()=>document.createComment(""),An=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var ai=133;function li(m,t){let{element:{content:e},parts:n}=m,i=document.createTreeWalker(e,ai,null,!1),c=on(n),y=n[c],v=-1,P=0,F=[],K=null;for(;i.nextNode();){v++;let G=i.currentNode;for(G.previousSibling===K&&(K=null),t.has(G)&&(F.push(G),K===null&&(K=G)),K!==null&&P++;y!==void 0&&y.index===v;)y.index=K!==null?-1:y.index-P,c=on(n,c),y=n[c]}F.forEach(G=>G.parentNode.removeChild(G))}var ts=m=>{let t=m.nodeType===11?0:1,e=document.createTreeWalker(m,ai,null,!1);for(;e.nextNode();)t++;return t},on=(m,t=-1)=>{for(let e=t+1;e<m.length;e++){let n=m[e];if(rn(n))return e}return-1};function Mi(m,t,e=null){let{element:{content:n},parts:i}=m;if(e==null){n.appendChild(t);return}let c=document.createTreeWalker(n,ai,null,!1),y=on(i),v=0,P=-1;for(;c.nextNode();)for(P++,c.currentNode===e&&(v=ts(t),e.parentNode.insertBefore(t,e));y!==-1&&i[y].index===P;){if(v>0){for(;y!==-1;)i[y].index+=v,y=on(i,y);return}y=on(i,y)}}var es=new WeakMap;var be=m=>typeof m=="function"&&es.has(m);var ht={},Cn={};var Zt=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=ri?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),c=0,y=0,v,P=i.nextNode();for(;c<n.length;){if(v=n[c],!rn(v)){this.__parts.push(void 0),c++;continue}for(;y<v.index;)y++,P.nodeName==="TEMPLATE"&&(e.push(P),i.currentNode=P.content),(P=i.nextNode())===null&&(i.currentNode=e.pop(),P=i.nextNode());if(v.type==="node"){let F=this.processor.handleTextExpression(this.options);F.insertAfterNode(P.previousSibling),this.__parts.push(F)}else this.__parts.push(...this.processor.handleAttributeExpressions(P,v.name,v.strings,this.options));c++}return ri&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Ri=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:m=>m}),is=` ${mt} `,Bt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let c=this.strings[i],y=c.lastIndexOf("<!--");n=(y>-1||n)&&c.indexOf("-->",y+1)===-1;let v=An.exec(c);v===null?e+=c+(n?is:oi):e+=c.substr(0,v.index)+v[1]+v[2]+De+v[3]+mt}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Ri!==void 0&&(e=Ri.createHTML(e)),t.innerHTML=e,t}};var Rn=m=>m===null||!(typeof m=="object"||typeof m=="function"),In=m=>Array.isArray(m)||!!(m&&m[Symbol.iterator]),Ue=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new an(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let c=n[0].value;if(typeof c=="symbol")return String(c);if(typeof c=="string"||!In(c))return c}let i="";for(let c=0;c<e;c++){i+=t[c];let y=n[c];if(y!==void 0){let v=y.value;if(Rn(v)||!In(v))i+=typeof v=="string"?v:String(v);else for(let P of v)i+=typeof P=="string"?P:String(P)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},an=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==ht&&(!Rn(t)||t!==this.value)&&(this.value=t,be(t)||(this.committer.dirty=!0))}commit(){for(;be(this.value);){let t=this.value;this.value=ht,t(this)}this.value!==ht&&this.committer.commit()}},ve=class m{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(It()),this.endNode=t.appendChild(It())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=It()),t.__insert(this.endNode=It())}insertAfterPart(t){t.__insert(this.startNode=It()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;be(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=ht,e(this)}let t=this.__pendingValue;t!==ht&&(Rn(t)?t!==this.value&&this.__commitText(t):t instanceof Bt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):In(t)?this.__commitIterable(t):t===Cn?(this.value=Cn,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof Zt&&this.value.template===e)this.value.update(t.values);else{let n=new Zt(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let c of t)i=e[n],i===void 0&&(i=new m(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(c),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){me(this.startNode.parentNode,t.nextSibling,this.endNode)}},ln=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;be(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=ht,e(this)}if(this.__pendingValue===ht)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=ht}},cn=class extends Ue{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new Mn(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},Mn=class extends an{},Ni=!1;(()=>{try{let m={get capture(){return Ni=!0,!1}};window.addEventListener("test",m,m),window.removeEventListener("test",m,m)}catch{}})();var dn=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;be(this.__pendingValue);){let c=this.__pendingValue;this.__pendingValue=ht,c(this)}if(this.__pendingValue===ht)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=ss(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=ht}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},ss=m=>m&&(Ni?{capture:m.capture,passive:m.passive,once:m.once}:m.capture);function ci(m){let t=xe.get(m.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},xe.set(m.type,t));let e=t.stringsArray.get(m.strings);if(e!==void 0)return e;let n=m.strings.join(mt);return e=t.keyString.get(n),e===void 0&&(e=new ye(m,m.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(m.strings,e),e}var xe=new Map;var te=new WeakMap,di=(m,t,e)=>{let n=te.get(t);n===void 0&&(me(t,t.firstChild),te.set(t,n=new ve(Object.assign({templateFactory:ci},e))),n.appendInto(t)),n.setValue(m),n.commit()};var Nn=class{handleAttributeExpressions(t,e,n,i){let c=e[0];return c==="."?new cn(t,e.slice(1),n).parts:c==="@"?[new dn(t,e.slice(1),i.eventContext)]:c==="?"?[new ln(t,e.slice(1),n)]:new Ue(t,e,n).parts}handleTextExpression(t){return new ve(t)}},hi=new Nn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var I=(m,...t)=>new Bt(m,t,"html",hi);var Oi=(m,t)=>`${m}--${t}`,$n=!0;typeof window.ShadyCSS>"u"?$n=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),$n=!1);var os=m=>t=>{let e=Oi(t.type,m),n=xe.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},xe.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let c=t.strings.join(mt);if(i=n.keyString.get(c),i===void 0){let y=t.getTemplateElement();$n&&window.ShadyCSS.prepareTemplateDom(y,m),i=new ye(t,y),n.keyString.set(c,i)}return n.stringsArray.set(t.strings,i),i},as=["html","svg"],ls=m=>{as.forEach(t=>{let e=xe.get(Oi(t,m));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,c=new Set;Array.from(i.querySelectorAll("style")).forEach(y=>{c.add(y)}),li(n,c)})})},Li=new Set,cs=(m,t,e)=>{Li.add(m);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:c}=i;if(c===0){window.ShadyCSS.prepareTemplateStyles(n,m);return}let y=document.createElement("style");for(let F=0;F<c;F++){let K=i[F];K.parentNode.removeChild(K),y.textContent+=K.textContent}ls(m);let v=n.content;e?Mi(e,y,v.firstChild):v.insertBefore(y,v.firstChild),window.ShadyCSS.prepareTemplateStyles(n,m);let P=v.querySelector("style");if(window.ShadyCSS.nativeShadow&&P!==null)t.insertBefore(P.cloneNode(!0),t.firstChild);else if(e){v.insertBefore(y,v.firstChild);let F=new Set;F.add(y),li(e,F)}},Di=(m,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=te.has(t),c=$n&&t.nodeType===11&&!!t.host,y=c&&!Li.has(n),v=y?document.createDocumentFragment():t;if(di(m,v,Object.assign({templateFactory:os(n)},e)),y){let P=te.get(v);te.delete(v);let F=P.value instanceof Zt?P.value.template:void 0;cs(n,v,F),me(t,t.firstChild),t.appendChild(v),te.set(t,P)}!i&&c&&window.ShadyCSS.styleElement(t.host)};var Ui;window.JSCompiler_renameProperty=(m,t)=>m;var mi={toAttribute(m,t){switch(t){case Boolean:return m?"":null;case Object:case Array:return m==null?m:JSON.stringify(m)}return m},fromAttribute(m,t){switch(t){case Boolean:return m!==null;case Number:return m===null?null:Number(m);case Object:case Array:return JSON.parse(m)}return m}},Fi=(m,t)=>t!==m&&(t===t||m===m),ui={attribute:!0,type:String,converter:mi,reflect:!1,hasChanged:Fi},pi=1,fi=4,_i=8,gi=16,yi="finalized",Fe=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=ui){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let c=this[t];this[e]=i,this.requestUpdateInternal(t,c,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||ui}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(yi)||t.finalize(),this[yi]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=Fi){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||mi,c=typeof i=="function"?i:i.fromAttribute;return c?c(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||mi.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=ui){let i=this.constructor,c=i._attributeNameForProperty(t,n);if(c!==void 0){let y=i._propertyValueToAttribute(e,n);if(y===void 0)return;this._updateState=this._updateState|_i,y==null?this.removeAttribute(c):this.setAttribute(c,y),this._updateState=this._updateState&~_i}}_attributeToProperty(t,e){if(this._updateState&_i)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let c=n.getPropertyOptions(i);this._updateState=this._updateState|gi,this[i]=n._propertyValueFromAttribute(e,c),this._updateState=this._updateState&~gi}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let c=this.constructor;n=n||c.getPropertyOptions(t),c._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&gi)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|fi;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&fi}get hasUpdated(){return this._updateState&pi}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&pi||(this._updateState=this._updateState|pi,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~fi}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};Ui=yi;Fe[Ui]=!0;var Bi=Element.prototype,_r=Bi.msMatchesSelector||Bi.webkitMatchesSelector;var On=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bi=Symbol(),hn=class{constructor(t,e){if(e!==bi)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(On?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},ji=m=>new hn(String(m),bi),ds=m=>{if(m instanceof hn)return m.cssText;if(typeof m=="number")return m;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${m}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},zi=(m,...t)=>{let e=t.reduce((n,i,c)=>n+ds(i)+m[c+1],m[0]);return new hn(e,bi)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var Gi={},Se=class extends Fe{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(c,y)=>c.reduceRight((v,P)=>Array.isArray(P)?e(P,v):(v.add(P),v),y),n=e(t,new Set),i=[];n.forEach(c=>i.unshift(c)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!On){let n=Array.prototype.slice.call(e.cssRules).reduce((i,c)=>i+c.cssText,"");return ji(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):On?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==Gi&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return Gi}};Se.finalized=!0;Se.render=Di;Se.shadowRootOptions={mode:"open"};var j=(()=>{function jt(r,u){let h=[],l=0;for(;l<r.length;){if(!r[l]){l++;continue}let a=l,p=l+1;for(;p<r.length&&p-a<=u+1;)r[p]&&(a=p),p++;h.push([l,a]),l=a+1}return h}function un(r,u,h){let l=0;for(let _ of r)_&&l++;if(!(h>0)||l*2<r.length)return null;let a=jt(r,3).filter(_=>(_[1]-_[0]+1)*h>=60),p=[];for(let _=0;_+1<a.length;_++){let k=a[_],T=a[_+1],M=u+(k[1]+1)*h,E=u+T[0]*h,s=0;for(let o=k[1]+1;o<T[0];o++)r[o]&&s++;E-M>=150&&E-M<=800&&s*2<T[0]-k[1]-1&&p.push([M,E])}return p}function ee(r,u,h){let l=new Array(r.length).fill(!1);for(let a=0;a<r.length;a++){if(!h[a])continue;let p=[];for(let _=Math.max(0,a-2);_<=Math.min(r.length-1,a+2);_++)h[_]&&p.push(r[_]);p.sort((_,k)=>_-k),l[a]=p[p.length>>1]<.5*u}return l}function we(r){let u=new Array(r.length).fill(!1);for(let h of jt(r,0))if(h[1]-h[0]+1>=5)for(let l=h[0];l<=h[1];l++)u[l]=!0;return u}function ke(r,u,h,l,a){let p=we(r),_=(s,o)=>{if(s<0||o>p.length)return!1;let d=0;for(let g=s;g<o;g++)p[g]||d++;return d>=8},k=s=>{let o=(s[1]+1-s[0])*u;return _(s[0]-15,s[0])&&_(s[1]+1,s[1]+1+15)&&o>=150&&o<=1200},T=jt(p,7);if(!h||!l)return T.filter(k);let M=a?T.filter(s=>s[1]-s[0]+1>=10):T,E=[];for(let s of Wn(M,h,l,u)){let o=M.filter(d=>d[0]>=s[0]&&d[1]<=s[1]);if(k(s)&&(!a||o.length===1||o.some(k)))E.push(s);else for(let d of o)k(d)&&E.push([d[0],d[1]])}return E}function Wn(r,u,h,l){let a=[];for(let p of r){let _=a[a.length-1];_&&(p[1]+1-_[0])*l<=1200&&Hn(_[1]+1,p[0],u,h)?_[1]=p[1]:a.push([p[0],p[1]])}return a}function Hn(r,u,h,l){let a=0;for(let p=r;p<u;p++)(h[p]||l[p])&&a++;return u-r<=29&&a>=u-r-7&&pn(h,r,u)<=10&&pn(l,r,u)<=12}function pn(r,u,h){let l=0,a=0;for(let p=u;p<h;p++)l=r[p]?l+1:0,a=Math.max(a,l);return a}function fn(r,u,h,l){let a=r,p=l?r.map((E,s)=>!E&&l[s]):null,_=l?r.map((E,s)=>E&&!l[s]):null,k=ke(a,h,_,p,!0);if(l){a=new Array(r.length).fill(!1);let E=new Array(r.length).fill(!1);for(let s of k)for(let o=s[0];o<=s[1];o++)a[o]=r[o]&&l[o],E[o]=r[o]&&!l[o];k=ke(a,h,E,p)}let T=we(a),M=l?Kn(r,l,k,u,h):[];return k.map(E=>{let s=jt(T.slice(E[0],E[1]+1),0),o=_n(l?gn(s,E[0],r,l):s);return[u+(E[0]+o[0])*h,u+(E[0]+o[1]+1)*h]}).concat(M)}function _n(r){let u=0,h=r.length-1;for(;h>u&&r[h][1]-r[h][0]+1<10;)h--;for(;u<h&&r[u][1]-r[u][0]+1<10;)u++;return[r[u][0],r[h][1]]}function gn(r,u,h,l){let a=[];for(let p of r){let _=a[a.length-1];_&&!qn(u+_[1]+1,u+p[0],h,l)?_[1]=p[1]:a.push([p[0],p[1]])}return a}function qn(r,u,h,l){let a=0;for(let p=r;p<u;p++)if(!h[p]&&!l[p]||(a=l[p]?0:a+1,a>=5))return!0;return!1}function Kn(r,u,h,l,a){let p=we(r),_=(T,M)=>{if(T<0||M>p.length)return!1;let E=0;for(let s=T;s<M;s++)p[s]||E++;return E>=12},k=[];for(let T of ke(u,a)){if(h.some(d=>d[0]<=T[1]&&T[0]<=d[1]))continue;let M=0;for(let d=T[0];d<=T[1];d++)r[d]&&M++;if(M<.5*(T[1]-T[0]+1))continue;let E=-1,s=-1;for(let d=T[0];d<=T[1];d++)p[d]&&(E<0&&(E=d),s=d+1);if(E<0||(s-E)*a<150||!_(E-15,E)||!_(s,s+15))continue;let o=_n(gn(jt(p.slice(T[0],T[1]+1),0),T[0],r,u));k.push([l+(T[0]+o[0])*a,l+(T[0]+o[1]+1)*a])}return k}function mn(r,u){if(r===null)return u||[];if(u===null)return r;let h=[];for(let l of r)for(let a of u){let p=Math.max(l[0],a[0]),_=Math.min(l[1],a[1]);_-p<60||h.push([Math.abs(l[0]-a[0])<=90?a[0]:p,Math.abs(l[1]-a[1])<=90?a[1]:_])}return h}function yn(r,u){let h=[];for(let l of r){let a=l[0]+8,p=(u||[]).find(_=>_[1]>a);p&&(a=Math.max(a,p[0])),a<l[1]&&h.push([a,l[1]])}return h}function Yn(r,u,h){let l=Math.floor(u*.22),a=Math.floor(h*.22),p=l-1,_=a-1,k=p*_,T=[[0,0],[u-l,0],[0,h-a],[u-l,h-a]],M=T.map(()=>new Uint8Array(k>0?r*k:0)),E=new Array(r).fill(!1),s=-1;function o(S,L){if(!(k<=0||S<0||S>=r||L.length<u*h)){for(let O=0;O<T.length;O++){let C=T[O][0],U=T[O][1],D=M[O],z=S*k;for(let N=0;N<_;N++){let $=(U+N)*u+C;for(let B=0;B<p;B++){let H=L[$];D[z++]=Math.min(255,Math.abs(L[$+1]-H)+Math.abs(L[$+u]-H)),$++}}}E[S]=!0}}function d(S,L,O){let C=M[S],U=new Uint8Array(k);for(let $=0;$<k;$++){O.fill(0);for(let Q of L)O[C[Q*k+$]]++;let B=0,H=0;for(;B+O[H]<=L.length>>1;)B+=O[H++];U[$]=H}let D=Math.max(1,Array.from(U).sort(($,B)=>$-B)[Math.floor(k*.92)]),z=[],N=0;for(let $=0;$<k;$++)U[$]>=D&&(z.push($),N+=U[$]);return z.length===0?null:{corner:S,median:U,mask:z,strength:N/z.length,whole:N}}function g(S,L,O,C){let U=null;for(let D=S;D<L;D++){let z=d(D,O,C);z!==null&&(U===null||z.strength>U.strength)&&(U=z)}return U}function f(S,L){let O=M[S.corner],C=new Float64Array(r),U=[];for(let D of L){let z=D*k,N=0;for(let $ of S.mask)N+=Math.min(O[z+$],S.median[$]);C[D]=N/S.whole,U.push(C[D])}return U.sort((D,z)=>D-z),S.score=C,S.usual=U[U.length>>1],S}function x(){let S=[];for(let N=0;N<r;N++)E[N]&&S.push(N);if(k<=0||S.length<30)return null;let L=new Int32Array(256),O=N=>N!==null&&N.strength>=25?N:null,C=N=>N!==null&&N.strength>=30?N:null,U=g(2,M.length,S,L),D=s<0?O(g(0,2,S,L)):s<2?d(s,S,L):null,z=D!==null?D:s<0?O(U):d(s,S,L);return z===null?null:(s=z.corner,f(z,S),z.lower=D!==null&&C(U)!==null?f(U,S):null,z)}function b(S){let L=T[S.corner][0],O=T[S.corner][1];return{width:u,points:S.mask.map(C=>(O+Math.floor(C/p))*u+L+C%p),pattern:S.mask.map(C=>S.median[C]),whole:S.whole,usual:S.usual,strength:S.strength,lower:S.lower?b(S.lower):null,channel:S.corner<2}}function w(){let S=x();return S===null?null:b(S)}function A(){let S=x();return S===null?null:ee(S.score,S.usual,E)}function R(){let S=x();if(S===null)return null;let L=ee(S.score,S.usual,E),O=S.lower,C=b(S);return{channel:C.channel,strong:Tn(C),each:E.map((U,D)=>U?[S.score[D]/S.usual,O?O.score[D]/O.usual:null,L[D]]:null)}}return{add:o,logo:w,gone:A,pictures:R,breaks:(S,L)=>{let O=x();if(O===null)return null;let C=O.lower?ee(O.lower.score,O.lower.usual,E):null;return fn(ee(O.score,O.usual,E),S,L,C)}}}function Xn(r){return r.lower?Object.assign({},r,{lower:null}):r}function Jn(r,u,h){let l=0;for(let a of u)Ee(r,a)>=.5*r.usual&&l++;return l>=h*u.length}function Ee(r,u){let h=0;for(let l=0;l<r.points.length;l++){let a=r.points[l],p=u[a];h+=Math.min(Math.abs(u[a+1]-p)+Math.abs(u[a+r.width]-p),r.pattern[l])}return h/r.whole}function ot(r){let u=String(r).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let h of u){let l;try{l=atob(h)}catch{continue}if(l.length<20||l.charCodeAt(0)!==252)continue;let a=p=>{if(p<0||p>=l.length)throw new RangeError("short");return l.charCodeAt(p)};try{if(a(13)===5&&!(a(18)&128))return(a(19)&128)!==0;for(let p=16;p+4<=l.length;p++){if(l.substr(p,4)!=="CUEI"||a(p-2)!==2)continue;let _=p+8;if(a(_)&128)continue;_++;let k=a(_);_++,k&128||(_+=1+6*a(_)),k&64&&(_+=5),_+=2+a(_+1);let T=a(_);if([34,48,50,52,54].indexOf(T)>=0)return!0;if([35,49,51,53,55].indexOf(T)>=0)return!1}}catch{return null}return null}return null}function wt(r){let u=[];if(r.some(h=>h.signalled))for(let h of r)for(let l of h.marks){if(!l.opens)continue;let a=null;if(l.duration!==null)a=l.at+l.duration;else{let p=h.marks.filter(_=>_.at>l.at).map(_=>_.at);a=p.length>0?Math.min.apply(null,p):h.end}a!==null&&a>l.at&&u.push([l.at,a])}else{let h=l=>l.end-l.start;for(let l=1;l+1<r.length;l++){let a=r[l-1],p=r[l],_=r[l+1];if(a.end===null||p.end===null||_.end===null)continue;h(p)<10&&h(a)>=60&&h(a)<=420&&h(_)>=60&&h(_)<=420&&u.push([a.start,_.end])}if(u.length>0)for(let l=1;l+1<r.length;l++){let a=r[l-1],p=r[l],_=r[l+1];if(a.end===null||p.end===null)continue;h(p)>=60&&h(p)<=420&&h(a)>420&&(_.end===null||h(_)>420)&&u.push([p.start,p.end])}}return V(u,10)}function V(r,u){let h=[];for(let l of r.slice().sort((a,p)=>a[0]-p[0])){let a=h[h.length-1];a&&l[0]-a[1]<=u?a[1]=Math.max(a[1],l[1]):h.push([l[0],l[1]])}return h}let yt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},ne=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},yt),ut=10,rt=20,ie=10,kt=.05,pt=.01,zt=.1,se=.2,Nt=6,ft=90,re=60,bt=100,vt=3,Gt=.25,Te=.7,xt=5,Vt=40,ze=2,oe=24,ae=3,_t=2,Et=.4,J=16,Pe=4,Ae=15,le=5,Ge=3,Ve=.02,at=.1,nt=32,gt=90,ce=6,bn=4,Tt=2,Ce=12,$t=360,Pt=90,We=60,Ot=2,Lt=5,He=.5,St=.09,Dt=.05,Ut=1,Wt=10,Ht=90,de=2,lt=4,he=180,ue=20,pe=24,qt=4,fe=3,Kt=.5,At=60,Yt=20,qe=27,Ke=65536,Ye=1e4;function Xe(r,u){return String.fromCharCode(r[u+4],r[u+5],r[u+6],r[u+7])}function vn(r){let u=new DataView(r.buffer,r.byteOffset,r.byteLength),h=0;for(;r.length-h>=8;){let l=u.getUint32(h);if(l<8||h+l>Ke)return null;if(Xe(r,h)==="moof")return h+l;h+=l}return null}function Je(r,u,h,l){let a=[],p=h;for(;l-p>=8;){let _=u.getUint32(p);if(_<8||_>l-p)break;a.push({type:Xe(r,p),from:p+8,to:p+_}),p+=_}return a}function Ft(r){let u=vn(r);if(u===null||u>r.length)return null;let h=new DataView(r.buffer,r.byteOffset,r.byteLength),l=Je(r,h,0,u).pop();if(!l||l.type!=="moof")return null;let a=Je(r,h,l.from,l.to).filter(k=>k.type==="traf")[0];if(!a)return null;let p=[],_=-1;for(let k of Je(r,h,a.from,a.to)){if(k.type!=="tfhd"&&k.type!=="trun")continue;let T=k.from;if(k.to-T<8)return null;let M=h.getUint32(T)&16777215;if(k.type==="tfhd"){let E=T+8;if(M&1&&(E+=8),M&2&&(E+=4),M&8&&(E+=4),M&16){if(E+4>k.to)return null;_=h.getUint32(E)}}else{let E=h.getUint32(T+4),s=((M&256?1:0)+(M&512?1:0)+(M&1024?1:0)+(M&2048?1:0))*4,o=T+8+(M&1?4:0)+(M&4?4:0);if(E>Ye-p.length||o+E*s>k.to||!(M&512)&&_<0)return null;for(let d=0;d<E;d++)p.push(M&512?h.getUint32(o+(M&256?4:0)):_),o+=s}}return p}function Xt(r,u,h,l){let a=[],p=0,_=0;for(let k=0;k<r.length;k++){let T=r[k];if(T>=0&&T<l.tiny){p++,_+=T;continue}p>=ut&&p<=rt&&_<=l.mean*p&&T>l.key&&a.push(u+k*h),p=0,_=0}return a}function Ie(r,u,h){let l=0,a=0;for(let T=r.length-1;T>=0&&r[T]<h.tiny;T--)l++,a+=r[T];let p=0,_=0;for(let T=1;T<r.length&&r[T]<h.tiny;T++)p++,_+=r[T];let k=r[0]<h.key/ie&&p<ut&&r[1+p]>h.key;return{tail:l,tailBytes:a,head:k?p:-1,headBytes:_,frame:u}}function Qe(r,u,h,l){if(r.tail<1||u.head<0)return null;let a=r.tail+1+u.head;return a<ut||a>rt||r.tailBytes+u.headBytes>l.mean*(a-1)?null:h+(1+u.head)*u.frame}function Jt(r,u){let h={time:r.time,end:r.time+r.duration,height:r.height,ends:[],edges:null};if(u===null)return h;let l=r.duration/u.length;return l>=pt&&l<=zt&&(h.ends=Xt(u,r.time,l,yt[r.height]),h.edges=Ie(u,l,yt[r.height])),h}function W(r,u){let h=[];for(let a of r)h.push(...a.ends);if(!u)return h;let l=r.slice().sort((a,p)=>a.height-p.height||a.time-p.time);for(let a=1;a<l.length;a++){let p=l[a-1],_=l[a];if(p.height!==_.height||Math.abs(_.time-p.end)>kt||p.edges===null||_.edges===null)continue;let k=Qe(p.edges,_.edges,_.time,yt[_.height]);k!==null&&h.push(k)}return h}function tt(r){let u=[];for(let l of r.slice().sort((a,p)=>a-p)){let a=u[u.length-1];a&&l-a[a.length-1]<=se||(a&&l-a[a.length-1]<=re?a.push(l):u.push([l]))}let h=[];for(let l=0;l<u.length;l++){let a=u[l],p=u[l+1],_=h[h.length-1];_&&!(_.length>=vt&&a[0]-_[_.length-1]<=bt)&&(_=null),_&&a.length>=vt?_.push(...a):_&&p&&p.length>=vt&&p[0]-a[a.length-1]<=bt?(_.push(...a,...p),l++):h.push(a)}return h.filter(l=>l.length>=Nt&&l[l.length-1]-l[0]>=ft).map(l=>Object.assign([l[1],l[l.length-2]],{first:l[0]}))}function Qt(r,u){let h=u.filter(l=>l[0]<r[1]&&l[1]>r[1])[0];return h?[r[0],h[1]]:r}function Qn(r,u){let h=u.filter(l=>l.first!==void 0&&l[0]<r[1]&&l[1]>r[0]).map(l=>l.first);return h.length>0?Math.max(r[0],Math.min.apply(null,h)):r[0]}function Zn(r,u){return u.filter(h=>h[0]<r[1]&&h[1]>r[1]).reduce((h,l)=>Math.max(h,l[1]),r[1])}function Me(r,u,h){let l=h>0?u:u-xt+1;if(l<0||l+xt>r.length)return null;let a=r.slice(l,l+xt);if(a.some(_=>_[1]===null))return null;let p=_=>_[2]===null||h>0&&_[2]<.5?_[1]:(_[1]+_[2])/2;return p(r[u])>=.5&&a.map(p).sort((_,k)=>_-k)[xt>>1]>=Te}let Ct=r=>r[2]===null?r[1]:Math.max(r[1],r[2]);function _e(r,u){let h=u.filter(M=>M[1]!==null&&M[0]>=r[0]&&M[0]<=r[1]),l=h.filter(M=>M[3]).map(M=>M[0]-r[0]).concat([1/0])[0],a=null;for(let M=u.findIndex(E=>E[0]>=r[0])-1;M>=0;M--){let E=Me(u,M,-1);if(E===null)break;if(E){a=u[M+1][0];break}}let p=null,_=u.findIndex(M=>M[0]>r[0]),k=u.findIndex(M=>M[0]>r[1]),T=k>0?Me(u,k,1):null;for(;T===!1;)T=Me(u,++k,1);if(T){let M=o=>o>_&&u[o][1]!==null&&Ct(u[o])>=Et,E=1,s=-1;for(;;){if(M(k-1)){k--;continue}let o=0;for(let g=2;g<=_t+2&&o===0;g++)k-g<=_||u.slice(k-g,k).some(f=>f[1]===null)||(Ct(u[k-g])>=(g>_t+1?Te:.5)||g<=_t+1&&M(k-g)&&M(k-g-1)&&u[k][0]-u[k-g-1][0]<=J)&&(o=g);if(o!==0){k-=o;continue}let d=E-- >0?xn(u,k,_):k;if(d===k)break;s=k,k=d}s>=0&&u[k-1][1]===null&&(k=s),u[k-1][1]!==null&&(p=u[k-1][0])}return{from:a,to:p,gone:h.filter(M=>M[3]).length/Math.max(1,h.length),seen:h.length,away:l}}function xn(r,u,h){let l=a=>r[a][1]!==null&&r[a+1][1]!==null&&r[a][3]&&r[a+1][3]&&Math.abs(r[a][1]-r[a+1][1])<=Ve&&r[a+1][0]-r[a][0]<=le;for(let a=u-1;a>=Math.max(u-1-Ge,h+1);a--){if(r[a][1]===null)return u;let p=a;for(;p-1>h&&l(p-1);)p--;let _=a-p+1;if(_>Ae||p-1===h&&l(h))return u;if(_>=Pe&&r[p][1]>=at)return r[p-1][1]!==null?p:u}return u}function Sn(r){let u=[];for(let h of r.slice().sort((l,a)=>l-a))(u.length===0||h-u[u.length-1]>se)&&u.push(h);return u}function Re(r){for(let u of[1,2]){let h=r-u*He,l=Math.round(h/Lt),a=h-l*Lt;if(l>=u&&l*Lt<=u*nt&&a>=-St&&a<=Dt)return!0}return!1}function ti(r,u,h,l){let a=r[u][0],p=r[h][0],_=-1;for(;_+1<l.length&&l[_+1]<=a+Ut;)_++;let k=l.findIndex(E=>E>p+Wt);if(_<0||k<0||!l.some(E=>E>a+Wt&&E<p+Ut))return!1;for(let E=_+1;E<=k;E++)if(!Re(l[E]-l[E-1]))return!1;let T=null,M=p;for(let E=h+1;E<r.length&&r[E][1]!==null&&r[E][3];E++)T===null&&(T=r[E][0]),M=r[E][0];return T!==null&&M-p>=We&&l.filter(E=>E>T+Wt&&E<=M+Ut).length>=Ot}function Ne(r,u,h,l){let a=r.filter(E=>E[0]>=u&&E[0]<=h),p=Sn(l),_=0,k=null,T=null,M=()=>{k!==null&&a[T][0]-a[k][0]>_&&!ti(a,k,T,p)&&(_=a[T][0]-a[k][0]),k=null};return a.forEach((E,s)=>{E[1]!==null&&(E[3]?M():(k===null&&(k=s),T=s))}),M(),_}function ei(r,u,h,l){let a=E=>{let s=h.filter(d=>d[0]>=E&&d[1]!==null),o=0;for(;o<s.length&&Ct(s[o])>=Et;)o++;return o>0?s[o-1][0]+l:E};if(u.from===null)return a(r[0]);let p=h.filter(E=>E[0]<=r.first),_=p.some((E,s)=>s>=ce-1&&r.first-E[0]<=gt&&p.slice(s+1-ce,s+1).filter(o=>Ct(o)>=.5).length>=bn),k=h[p.length],T=k!==void 0&&Ct(k)>=Et,M=p.length;for(;_&&!T&&M>0&&p[M-1][1]!==null&&Ct(p[M-1])<Et;)M--;return M<p.length&&Ne(p,u.from,p[M][0],[])<=nt?a(Math.max(u.from,p[M][0])):a(Math.max(u.from,Re(r[0]-r.first)?r.first:r[0]))}function ni(r,u,h,l,a,p){if(u.from===null)return h;let _=u.from,k=1;for(let T of l.filter(M=>M[0]>=u.from&&M[0]<=r.first))k=Ct(T)>=Et?k+1:0,k>=Tt&&(T[0]-_<=Ce||(k-1)*a>nt)&&(_=T[0]+a);return r.first-_>p?h:Math.min(h,_)}function ii(r,u,h,l,a,p,_){let k=[];for(let T of r){let M=p&&h!==null?_e(T,h):null,E=M===null?null:a?ei(T,M,h,l):T[0],s=M===null?null:Le(M,l,a);if(M!==null&&nn(M)&&s!==null&&s>E){let o=s-E>1200?Math.min(s,T[1]):s;if(o>E&&Ne(h,E,s,[])<=nt){let d=ni(T,M,E,h,l,_?$t:Pt),g=r.some(f=>f[1]>=d-re&&f[1]<=E)||u.some(f=>f[1]>=d&&f[1]<=E)||Ne(h.map(f=>[f[0],f[1],f[2],Ct(f)<Te]),d,E,[])>nt;k.push(Object.assign([T[0],T[1]],{first:T.first,from:E,to:o,offered:g?E:d}))}}else{if(M!==null&&nn(M)&&s!==null)continue;u.some(o=>o[0]<=T[0]&&T[1]<=o[1])&&k.push(T)}}return k}function Ze(r,u,h,l,a=[]){if(!l)return r;let p=_e(r,u),_=Le(p,h,!1);if(_===null)return r;let k=()=>_>r[0]&&Ne(u,r[0],_,a)<=nt,T=Object.assign([r[0],_],{first:r.first,placed:!0});return nn(p)?k()?T:null:tn(r,p,u,_,a)&&k()?T:r}function tn(r,u,h,l,a){if(u.gone<Gt)return!1;let p=h.filter(E=>E[0]>=r[0]&&E[0]<=l),_=p.findIndex(E=>E[1]!==null&&E[3]);if(_<1)return!1;let k=Sn(a),T=k.findIndex(E=>Math.abs(E-r.first)<=se),M=k.findIndex(E=>E>p[_-1][0]+Wt);if(T<0||M-T<ae)return!1;for(let E=T+1;E<=M;E++)if(!Re(k[E]-k[E-1]))return!1;return!0}function $e(r,u,h,l){let a=[],p=null,_=0,k=!1;for(let s=0;s<u.length;s++){let o=u[s];o[1]!==null&&o[3]?(p===null?(p=[o[0],o[0]],k=s>0&&u[s-1][1]!==null&&!u[s-1][3]):p[1]=o[0],_=0):p!==null&&++_>de&&(k&&a.push(p),p=null,_=0)}p!==null&&k&&a.push(p);let T=r.slice().sort((s,o)=>s-o),M=(s,o)=>o.some(d=>s.first<d[1]&&s[1]>d.first),E=[];for(let s of a){if(s[1]-s[0]<Ht||s[1]-s[0]>1200)continue;let o=[];for(let g of T)g<=s[0]-h||g>s[1]+ue||(o.length===0||g-o[o.length-1]>se)&&o.push(g);if(o.length<lt||o.some((g,f)=>f>0&&g-o[f-1]>he))continue;let d=Object.assign([o[1],o[o.length-2]],{first:o[0]});!M(d,l)&&!M(d,E)&&E.push(d)}return E}function Oe(r,u,h,l,a){let p=a?$e(u,h,l,r).map(_=>Ze(_,h,l,!0,u)).filter(_=>_!==null&&_.placed):[];return r.map(_=>Ze(_,h,l,a,u)).filter(_=>_!==null).concat(p)}function wn(r,u){if(!/(?:<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt[ \t\r\n]*>|<(?:[A-Za-z][A-Za-z0-9_.-]*:)?tt(?:[ \t\r\n][^<>]*)?\/>)[ \t\r\n]*$/.test(r)||r.indexOf("<![CDATA[")!==-1)return null;let h=[],l=/<(?:[A-Za-z][A-Za-z0-9_.-]*:)?p((?:[ \t\r\n][^<>]*)?)>/g,a=/<\/(?:[A-Za-z][A-Za-z0-9_.-]*:)?p[ \t\r\n]*>/g,p;for(;(p=l.exec(r))!==null;){if(p[1].slice(-1)==="/")continue;a.lastIndex=l.lastIndex;let _=a.exec(r);if(_===null)return null;let k=r.slice(l.lastIndex,_.index).replace(/<[^<>]*>/g," ").replace(/\s+/g," ").trim();if(k!==""){let T=/[ \t\r\n]begin="([0-9]{1,9}):([0-9]{1,2}):([0-9]{1,2}(?:\.[0-9]{1,9})?)"/.exec(p[1]);if(T===null)return null;h.push([u+Number(T[1])*3600+Number(T[2])*60+Number(T[3]),k])}l.lastIndex=a.lastIndex}return h}function en(r,u){let h=u,l=[];for(let a of r)if(!(a.time+a.duration<=h)){if(!Array.isArray(a.cues)||!(a.duration>0)||!(a.time<=h+Kt)||a.cues.some(p=>!(p[0]>=a.time-Kt&&p[0]<=a.time+a.duration+Kt)))break;for(let p of a.cues)l.push(p);h=a.time+a.duration}return l.sort((a,p)=>a[0]-p[0]||a[1].length-p[1].length),{until:h,each:l}}function kn(r){for(let u=1;u<r.length;u++){let h=r[u-1],l=r[u];if(h[1].length>=qt&&l[1].length>h[1].length&&l[1].indexOf(h[1])===0&&l[0]-h[0]<=fe)return h[0]}return null}function si(r,u,h,l){if(!h)return null;let a=_e(Object.assign([r,r],{first:r}),u).to;if(a===null)return null;let p=a;if(l!==null){let _=en(l===void 0?[]:l,r);if(!(_.until>=a+fe))return null;let k=kn(_.each.filter(T=>T[0]>=r));if(k!==null&&k<a&&(p=k),En(r,p-pe,u,_.each))return null}return p-pe>r?p-pe:null}function En(r,u,h,l){let a=Math.min(u,r+At);if(a-r<Yt)return!1;let p=new Set(l.filter(T=>T[0]>=r&&T[0]<a).map(T=>T[0]+" "+T[1])).size,_=h.filter(T=>T[1]!==null&&T[0]>r&&T[0]<=a),k=_.filter(T=>T[1]>=Et).length;return p*60>=qe*(a-r)&&_.length>0&&k*5>=_.length*2}function nn(r){return r.seen>0&&r.gone>=Gt&&r.away<=oe}function Le(r,u,h){return r.to===null?null:r.to-(h?0:ze*u)}function Tn(r){return r.channel&&r.strength>=Vt}function Pn(r,u){let h=[],l=[];for(let a of r.concat([[1/0,null,null,!1]])){if(a[1]!==null&&a[3]){l.push(a[0]);continue}l.length>=u&&h.push([l[0],l[l.length-1]]),l=[]}return h}return{runs:jt,captionBreaks:un,gone:ee,solid:we,logoBreaks:fn,combine:mn,begun:yn,track:Yn,score:Ee,alone:Xn,seenIn:Jn,opens:ot,markedBreaks:wt,merge:V,moofEnd:vn,frameSizes:Ft,separatorEnds:Xt,segmentBlacks:Jt,blackEnds:W,separatedBreaks:tt,reachSeparated:Qt,offeredFrom:Qn,askedEnd:Zn,placed:_e,recordingSeparated:ii,livePlaced:Ze,awaySeparated:$e,liveSeparated:Oe,tail:si,cues:wn,captions:en,typed:kn,away:Pn,BLACKS:yt,PLAYED:ne,SEP_WIDE_GAP_S:bt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function Vi(m){let et=j.LOGO_MAX_S+160,dt=et+120,st=3,Pi=2e4,jn=1e6,Ai=400,zn=4096,Mt=Math.min.apply(null,Object.keys(j.BLACKS).map(Number)),Gn=6,Vn=2,Rt=480,jt=20,un=8,ee=20,we=64,ke=5,Wn=1,Hn=8,pn=60,fn=4,_n=3e4,gn=4e3,qn=60,Kn=j.LOGO_MAX_S,mn=150,yn=1e4,Yn=5*60*1e3,Xn=10,Jn=2,Ee=2e4,ot=240,wt=135,V=0,yt=null,ne=!1,ut=null,rt=null,ie=[],kt=[],pt="none",zt=null,se=null,Nt=!1,ft=!1,re=[],bt=new Map,vt=new Map,Gt=[],Te=0,xt=new Map,Vt=[],ze=0,oe="none",ae=[],_t=null,Et=[],J=null,Pe="none",Ae=-1/0,le=0,Ge=new Map,Ve=null,at=new Map,nt=new Map,gt=new Map,ce=0,bn=0,Tt=null,Ce=!1,$t=null,Pt=!1,We=!1,Ot="none",Lt=[],He=0,St=new Map,Dt=new Map,Ut=[],Wt=[],Ht=0,de="",lt=!1,he=[],ue=[],pe=-1/0,qt=[],fe=0,Kt=new Map,At=[],Yt=null,qe=0,Ke=[],Ye=0;function Xe(s){let o=String(s).indexOf("?");return o<0?String(s):String(s).slice(0,o)}function vn(s,o){try{let d=s&&s.contentId,g=!!m.isLive(),f=d?Xe(d):null;ut=d||null;let x=o&&o.live_thumbnails_url;rt=g&&typeof x=="string"&&x.indexOf("https://")===0?x.replace(/\/+$/,""):null;let b=o&&o.tail_thumbnails_url;ft=rt===null&&g&&typeof b=="string"&&b.indexOf("https://")===0,ft&&(rt=b.replace(/\/+$/,"")),Pt=g&&!!(o&&o.separated_breaks===!0),We=!!(o&&o.edge_joined===!0);let w=!g&&!!(o&&o.recording)&&f!==null;if(se=w?Je(o.sheets):null,Nt=(w||Pt)&&o.placed_breaks===!0,f!==null&&f===yt&&g===ne){w&&/^error/.test(pt)&&(zt={url:ut,name:yt,mine:V});return}V++,yt=f,ne=g,Tt=null,Ce=m.show(!1),ie=[],kt=[],pt=w?"waiting":"none",Vt=[],ze=0,oe="none",ae=[],_t=null,Et=[],re=[],bt=new Map,vt=new Map,Gt=[],J=null,Pe="none",Ae=-1/0,le=0,Ve=null,at=new Map,nt=new Map,gt=new Map,Ot=Pt?"waiting":"none",Lt=[],He=0,St=new Map,Dt=new Map,Ut=[],Wt=[],Ht=0,de="",lt=!1,he=[],ue=[],pe=-1/0,qt=[],fe=0,Kt=new Map,At=[],Yt=null,qe=0,Ke=[],Ye=0,zt=w?{url:ut,name:yt,mine:V}:null,Te=0}catch{pt="error"}}function Je(s){if(!s||typeof s!="object")return null;let{interval:o,first:d,last:g,across:f,urls:x}=s,b=w=>Number.isInteger(w)&&w>=0;return!(typeof o=="number"&&o>0&&o<=600)||!b(d)||!b(g)||d>g||!Number.isInteger(f)||f<1||f>100||!Array.isArray(x)||x.length===0||x.length>mn||!x.every(w=>typeof w=="string"&&w.indexOf("https://")===0)?null:{interval:o,first:d,last:g,across:f,urls:x.slice()}}function Ft(s,o,d){let g=new Array(s.length),f=0,x=async()=>{for(;f<s.length;){let w=f++;g[w]=await d(s[w],w)}},b=[];for(let w=0;w<Math.min(o,s.length);w++)b.push(x());return Promise.all(b).then(()=>g)}async function Xt(s,o){let d=new AbortController,g=setTimeout(()=>d.abort(),Ee);try{let f=await fetch(s,{credentials:"omit",signal:d.signal});if(!f.ok)throw new Error("http "+f.status);if(o===void 0)return await f.text();let x=f.body.getReader(),b=new TextDecoder,w="",A=0;for(;;){let{done:R,value:S}=await x.read();if(R)return w+b.decode();if(A+=S.length,A>o)return d.abort(),null;w+=b.decode(S,{stream:!0})}}finally{clearTimeout(g)}}function Ie(s,o,d){return new Promise(g=>{let f=new Image,x=setTimeout(()=>{f.onload=null,f.onerror=null,g(null)},Ee);f.crossOrigin="anonymous",f.onload=()=>{clearTimeout(x);try{$t===null&&($t=document.createElement("canvas")),($t.width!==o||$t.height!==d)&&($t.width=o,$t.height=d);let b=$t.getContext("2d",{willReadFrequently:!0});b.drawImage(f,0,0,o,d),g(b.getImageData(0,0,o,d).data)}catch{g(null)}},f.onerror=()=>{clearTimeout(x),g(null)},f.src=s})}function Qe(s,o,d){let g=new Uint8Array(ot*wt),f=0;for(let x=0;x<wt;x++){let b=(x*o+d)*4;for(let w=0;w<ot;w++)g[f++]=s[b]*77+s[b+1]*150+s[b+2]*29>>8,b+=4}return g}function Jt(s){let o=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(s||"");return o?Number(o[1]||0)*3600+Number(o[2]||0)*60+Number(o[3]||0):NaN}function W(s,o){let d=[];for(let g=s.firstElementChild;g;g=g.nextElementSibling)g.localName===o&&d.push(g);return d}function tt(s,o){let d=W(s,"BaseURL")[0];return d&&d.textContent?new URL(d.textContent.trim(),o).href:o}function Qt(s,o,d,g){let f=g||W(s,"Representation")[0];if(!f)return[];let x=W(s,"SegmentTemplate")[0]||W(f,"SegmentTemplate")[0],b=x&&x.getAttribute("media");if(!b)return[];let w=Number(x.getAttribute("timescale")||1),A=Number(x.getAttribute("presentationTimeOffset")||0);if(/\$(?:Time|Number)%0\d{3,}d\$/.test(b))return[];let R=(N,$,B)=>N.replace(new RegExp("\\$"+$+"(?:%0(\\d{1,2})d)?\\$","g"),(H,Q)=>Q?String(B).padStart(Number(Q),"0"):String(B)),S=(N,$)=>new URL(R(R(b.split("$RepresentationID$").join(f.getAttribute("id")),"Time",N),"Number",$),o).href,L=[],O=W(x,"SegmentTimeline")[0];if(O){let N=0,$=Number(x.getAttribute("startNumber")||1),B=W(O,"S");for(let H=0;H<B.length;H++){let Q=B[H];Q.getAttribute("t")!==null&&(N=Number(Q.getAttribute("t")));let ct=Number(Q.getAttribute("d")),ge=Number(Q.getAttribute("r")||0);if(!(ct>0))return[];if(ge<0){let sn=H+1<B.length?B[H+1].getAttribute("t"):null,Zi=sn!==null?Number(sn):d*w+A;ge=Math.ceil((Zi-N)/ct)-1}if(!(ge>=0))return[];for(let sn=0;sn<=ge;sn++)if(L.push({time:(N-A)/w,duration:ct/w,url:S(N,$)}),N+=ct,$++,L.length>yn)return[]}return L}let C=Number(x.getAttribute("duration"))/w,U=Number(x.getAttribute("startNumber")||1);if(!(C>0))return[];let D=0;x.getAttribute("eptDelta")!==null?D=Number(x.getAttribute("eptDelta"))/w:D=(U-1)*C-A/w,D<0&&-D<C||(D=0);let z=x.getAttribute("endNumber")!==null?Number(x.getAttribute("endNumber")):U+Math.ceil((d-D)/C)-1;if(!(z>=U)||z-U+1>yn)return[];for(let N=U;N<=z;N++)L.push({time:(N-U)*C+D,duration:C,url:S("",N)});return L}function Qn(s){for(let o of W(s,"AdaptationSet")){if(o.getAttribute("contentType")!=="video"&&!/^video\//.test(o.getAttribute("mimeType")||""))continue;let d=W(o,"Representation")[0],g=W(o,"SegmentTemplate")[0]||d&&W(d,"SegmentTemplate")[0];if(!g)continue;let f=Number(g.getAttribute("presentationTimeOffset")||0)/Number(g.getAttribute("timescale")||1);return f>0&&isFinite(f)?f:0}return 0}async function Zn(s,o){if(s.length===0)return null;let d=/<p\b[^<>]*>/g,g=0,f=await Ft(s,4,async x=>{if(o!==V||g*20>s.length)return!0;try{let b=await Xt(x.url,jn).catch(()=>Xt(x.url,jn));if(b===null)throw new Error("too long");for(d.lastIndex=0;d.exec(b)!==null;){let w=b.indexOf("</p>",d.lastIndex);if(w<0)break;if(b.slice(d.lastIndex,w).replace(/<[^<>]*>/g,"").trim()!=="")return!0;d.lastIndex=w+4}return!1}catch{return g++,!0}});if(o!==V)throw new Error("superseded");if(g*20>f.length)throw new Error("captions unread");return j.captionBreaks(f,s[0].time,s[0].duration)}async function Me(s,o,d,g,f,x,b){if(s.length===0||s.length>mn||d!==1||!(o>0))return null;let w=o,A=s[0].duration/w,R=j.track(s.length*w,ot,wt),S=async $=>(await Ft($,1,async H=>{if(f!==V)return!1;let Q=await Ie(s[H].url,o*ot,wt);if(Q===null&&f===V&&(Q=await Ie(s[H].url,o*ot,wt)),Q===null)return!1;for(let ct=0;ct<w;ct++)x(H*w+ct)&&R.add(H*w+ct,Qe(Q,o*ot,ct*ot));return!0})).every(H=>H),L=s.map(($,B)=>B).filter($=>Array.from({length:w},(B,H)=>$*w+H).some(x));if(!await S(b?L:L.filter($=>$%2===0)))throw new Error("thumbnails unread");let O=R.gone();if(O===null)return null;let C=$=>{if($<0||$>=s.length)return!1;for(let B=$*w;B<($+1)*w;B++)if(O[B])return!0;return!1};if(!b&&!await S(L.filter($=>$%2===1&&(C($-1)||C($+1)))))throw new Error("thumbnails unread");let U=R.pictures();if(U===null)return null;let D=[];U.each.forEach(($,B)=>{let H=s[0].time+B*A;H>=0&&H<=g&&D.push($===null?[H,null,null,!1]:[H,$[0],$[1],$[2]])});let z=Math.max(0,A-4);return{breaks:(R.breaks(s[0].time,A)||[]).map($=>[$[0],$[1]-z]).filter($=>$[1]>$[0]),pictures:D,step:A,strong:U.strong,channel:U.channel}}async function Ct(s,o,d){if(xt.has(o)){let g=xt.get(o);ie=g.begun,kt=g.blacks===null?[]:xn(g),pt="known",g.blacks===null&&await _e(g,d);return}pt="searching";try{let g=new DOMParser().parseFromString(await Xt(s),"application/xml").documentElement,f=g?W(g,"Period"):[],x=g?Jt(g.getAttribute("mediaPresentationDuration")):NaN;if(g&&(g.getAttribute("type")==="dynamic"||!(x>0)))throw new Error("not whole yet");if(!g||f.length!==1){d===V&&(pt="not a recording");return}let b=tt(f[0],tt(g,s)),w=null,A=null,R=!1;for(let D of W(f[0],"AdaptationSet")){let z=W(D,"Representation")[0],N=D.getAttribute("mimeType")||z&&z.getAttribute("mimeType")||"",$=D.getAttribute("contentType")||N.split("/")[0];if($==="text"&&w===null)w=await Zn(Qt(D,b,x),d);else if($==="image"&&!R){R=!0;let B=W(D,"EssentialProperty").concat(z?W(z,"EssentialProperty"):[]).filter(Q=>/thumbnail_tile$/.test(Q.getAttribute("schemeIdUri")||""))[0],H=/^(\d+)x(\d+)$/.exec(B&&B.getAttribute("value")||"");H&&(A=await Me(Qt(D,b,x),Number(H[1]),Number(H[2]),x,d,()=>!0,Nt))}if(d!==V)return}let S=R?null:se;if(S!==null){let D=Qn(f[0]),z=S.urls.map((N,$)=>({time:$*S.across*S.interval-D,duration:S.across*S.interval,url:N}));if(A=await Me(z,S.across,1,x,d,N=>N>=S.first&&N<=S.last,!0),d!==V)return}let L=A===null?null:A.breaks,O=j.combine(w,L).filter(D=>D[0]>0&&D[1]<x),C=A!==null&&A.step>4?j.begun(O,w):O,U={breaks:O,begun:C,blacks:null,pictures:A&&A.pictures,step:A&&A.step,strong:!!A&&A.strong,channel:!!A&&A.channel,period:f[0],base:b,total:x};if(xt.set(o,U),xt.size>20&&xt.delete(xt.keys().next().value),d!==V)return;ie=C,pt="found "+O.length+" (captions "+(w===null?"none":w.length)+", logo "+(L===null?"none":L.length)+(S!==null?" from sheets":"")+")",await _e(U,d)}catch(g){d===V&&(pt="error: "+String(g&&g.message).slice(0,40),setTimeout(()=>{d===V&&/^error/.test(pt)&&(zt={url:s,name:o,mine:d})},Yn*2**Math.min(Te++,12)))}}async function _e(s,o){let d=s.breaks.concat(Nt&&s.pictures!==null?j.away(s.pictures,Jn):[]);if(d.length===0){s.blacks=[];return}let g=await Sn(s.period,s.base,s.total,d,o);g!==null&&(s.blacks=g,o===V&&(kt=xn(s),Ot+=", breaks "+kt.length+" (placed "+kt.filter(f=>f.to!==void 0).length+")"))}function xn(s){return j.recordingSeparated(s.blacks,s.breaks,s.pictures,s.step,s.strong,Nt,s.channel)}async function Sn(s,o,d,g,f){let x=[];$e(s).forEach((C,U)=>{for(let D of Qt(C.set,tt(C.rep,tt(C.set,o)),d,C.rep))x.push({time:D.time,duration:D.duration,url:D.url,height:U})});let b=new Map,w=j.SEP_WIDE_GAP_S,A=g.map(C=>[Math.max(0,C[0]-w),Math.min(d,C[1]+w)]),R=()=>j.blackEnds(Array.from(b.values()).filter(C=>typeof C!="string"),We);for(;;){let C=[];x.forEach((D,z)=>{!b.has(z)&&(!lt||D.height===Mt)&&A.some(N=>D.time+D.duration>N[0]&&D.time<N[1])&&C.push(z)});for(let D=0;D<st&&C.length>0;D++){let z=await Ft(C,lt?Vn:Gn,$=>f===V?wn(x[$]):"stopped");if(f!==V)return null;let N=await en(C.map($=>x[$]),z);if(f!==V)return null;if(N){lt=!0,C=C.filter($=>x[$].height===Mt),D=-1;continue}C.forEach(($,B)=>b.set($,z[B])),C=C.filter(($,B)=>typeof z[B]=="string")}let U=Re(A,R(),0,d);if(U.every((D,z)=>D[0]===A[z][0]&&D[1]===A[z][1]))break;A=U}let S=Array.from(b.entries()).filter(([C])=>!lt||x[C].height===Mt);if(S.length===0)return null;let L=S.filter(([,C])=>typeof C=="string").length,O=R();return Ot="segments "+S.length+(lt?" whole "+Mt+"p":"")+", blacks "+O.length+(L>0?", failed "+L:""),L*Xn>S.length?null:j.separatedBreaks(O)}function Re(s,o,d,g){let f=j.SEP_WIDE_GAP_S,x=b=>o.some(w=>w>b-f&&w<b+f);return s.map(b=>[b[0]>d&&x(b[0])?Math.max(d,b[0]-f):b[0],b[1]<g&&x(b[1])?Math.min(g,b[1]+f):b[1]])}function ti(s,o,d,g,f){let x=j.SEP_WIDE_GAP_S,b=s.slice();g?b.push([d-Rt,d+x]):o===null&&!f&&b.push([d-Rt,d+Rt]);for(let A of o||[])b.some(R=>A>=R[0]&&A<=R[1])||b.push([A-x,A+x]);b.sort((A,R)=>A[0]-R[0]);let w=[];for(let A of b){let R=w[w.length-1];R&&A[0]<=R[1]?R[1]=Math.max(R[1],A[1]):w.push([A[0],A[1]])}return w.filter(A=>A[1]>=d-2*Rt)}async function Ne(s){try{let o=new DOMParser().parseFromString(await Xt(ut),"application/xml").documentElement;if(!o||s!==V)return;let d=Date.parse(o.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(d)){oe="no start time";return}let g=W(o,"Period"),f=g.map(w=>Jt(w.getAttribute("start"))),x=null,b=g.map((w,A)=>{let R=isFinite(f[A])?d+f[A]:x!==null?x:d,S=Jt(w.getAttribute("duration")),L=isFinite(S)?R+S:A+1<f.length&&isFinite(f[A+1])?d+f[A+1]:null,O=W(w,"EventStream").filter(U=>(U.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),C=[];for(let U of O){let D=Number(U.getAttribute("timescale")||1),z=Number(U.getAttribute("presentationTimeOffset")||0);for(let N of W(U,"Event")){let $=j.opens(new XMLSerializer().serializeToString(N));if($===null)continue;let B=Number(N.getAttribute("duration")||0)/D;C.push({at:R+(Number(N.getAttribute("presentationTime")||0)-z)/D,duration:B>0?B:null,opens:$})}}return x=L,{start:R,end:L,marks:C,signalled:O.length>0}});Vt=j.markedBreaks(b),oe="periods "+g.length+", breaks "+Vt.length,ft&&(re=ei(o,d)),Pt&&(Lt=ii(o,d),Kt=Ze(o,d,Lt),He=Date.now()/1e3,qt=qt.filter(w=>{let A=Kt.get(w.name);return A&&En(A,w.sizes),!A}))}catch(o){s===V&&(oe="error: "+String(o&&o.message).slice(0,40))}}function ei(s,o){let d=[],g=Date.now()/1e3,f=tt(s,ut);for(let x of W(s,"Period")){let b=o+(Jt(x.getAttribute("start"))||0),w=W(x,"AdaptationSet").filter(C=>C.getAttribute("contentType")==="text"),A=w.filter(C=>W(C,"Role").some(U=>U.getAttribute("value")==="caption"))[0]||w[w.length-1],R=A&&W(A,"Representation")[0],S=R&&(W(A,"SegmentTemplate")[0]||W(R,"SegmentTemplate")[0]);if(!S||!W(S,"SegmentTimeline")[0])continue;let L=b-Number(S.getAttribute("presentationTimeOffset")||0)/Number(S.getAttribute("timescale")||1),O=tt(R,tt(A,tt(x,f)));for(let C of Qt(A,O,g-b,R)){let U=b+C.time;d.push({time:U,duration:C.duration,url:C.url,origin:L,key:Math.round(U*100)})}}return d}async function ni(s,o,d){let g=re.filter(b=>b.time<o&&b.time+b.duration>s).slice(0,Ai),f=g.filter(b=>!bt.has(b.key)&&(vt.get(b.key)||0)<st);if(await Ft(f,4,async b=>{if(d===V)try{let w=await Xt(b.url,Pi);if(d!==V)return;let A=w===null?null:j.cues(w,b.origin);if(A===null)throw new Error("not a caption segment");bt.set(b.key,A),vt.delete(b.key)}catch{d===V&&vt.set(b.key,(vt.get(b.key)||0)+1)}}),d!==V)return[];let x=(s-dt)*100;for(let b of Array.from(bt.keys()))b<x&&bt.delete(b);for(let b of Array.from(vt.keys()))b<x&&vt.delete(b);return g.map(b=>({time:b.time,duration:b.duration,cues:bt.has(b.key)?bt.get(b.key):null}))}function ii(s,o){let d=[],g=Date.now()/1e3,f=tt(s,ut);for(let x of W(s,"Period")){let b=o+(Jt(x.getAttribute("start"))||0);$e(x).forEach((w,A)=>{let R=W(w.set,"SegmentTemplate")[0]||W(w.rep,"SegmentTemplate")[0];if(!R||!W(R,"SegmentTimeline")[0])return;let S=tt(w.rep,tt(w.set,tt(x,f)));for(let L of Qt(w.set,S,g-b,w.rep)){let O=b+L.time;d.push({time:O,duration:L.duration,url:L.url,height:A,key:A+" "+O})}})}return d}function Ze(s,o,d){let g=new Map(d.map(b=>[tn(b.url),b])),f=Date.now()/1e3,x=tt(s,ut);for(let b of W(s,"Period")){let w=o+(Jt(b.getAttribute("start"))||0),A=new Set(Array.from($e(b).values()).map(R=>R.rep));for(let R of W(b,"AdaptationSet"))if(!(R.getAttribute("contentType")!=="video"&&!/^video\//.test(R.getAttribute("mimeType")||"")))for(let S of W(R,"Representation")){let L=Number(S.getAttribute("height")||R.getAttribute("height"));if(!j.PLAYED[L]||A.has(S))continue;let O=W(R,"SegmentTemplate")[0]||W(S,"SegmentTemplate")[0];if(!O||!W(O,"SegmentTimeline")[0])continue;let C=tt(S,tt(R,tt(b,x)));for(let U of Qt(R,C,f-w,S))g.set(tn(U.url),{time:w+U.time,duration:U.duration,height:L})}}return g}function tn(s){let o=Xe(s);return o.slice(o.lastIndexOf("/")+1)}function $e(s){let o=new Map;for(let d of W(s,"AdaptationSet"))if(!(d.getAttribute("contentType")!=="video"&&!/^video\//.test(d.getAttribute("mimeType")||"")))for(let g of W(d,"Representation")){let f=Number(g.getAttribute("bandwidth")),x=Number(g.getAttribute("height")||d.getAttribute("height"));if(!(f>0)||!j.BLACKS[x])continue;let b=o.get(x);(!b||f<Number(b.rep.getAttribute("bandwidth")))&&o.set(x,{set:d,rep:g})}return o}async function Oe(s,o){let d=new AbortController,g=setTimeout(()=>d.abort(),Ee);try{let f={credentials:"omit",signal:d.signal};o!==null&&(f.headers={Range:"bytes=0-"+(o-1)});let x=await fetch(s,f);if(!x.ok)return"http "+x.status;let b=new Uint8Array(await x.arrayBuffer());return o!==null&&b.length>o?b.subarray(0,o):b}catch(f){return String(f&&f.name||"error")}finally{clearTimeout(g)}}async function wn(s){let o=await Oe(s.url,lt?null:zn);if(typeof o=="string")return o;let d=j.moofEnd(o);if(d===null)return"no header";if(d>o.length&&(o=await Oe(s.url,d)),typeof o=="string")return o;let g=j.frameSizes(o);return g===null||g.length===0?"no frames":j.segmentBlacks(s,g)}async function en(s,o){if(lt||s.length===0||!o.every(x=>x==="TypeError"))return!1;let d=s.filter(x=>x.height===Mt).pop(),g=d?await Oe(d.url,null):"none",f=typeof g=="string"?g:await Oe(d.url,zn);return typeof g!="string"&&f==="TypeError"}function kn(s){if(s===void 0)return!1;let o=s.times-st;return o<0||o<fn&&Date.now()/1e3-s.at>=pn*2**o}function si(s,o){try{if(!Pt||!o)return;let d=j.frameSizes(o instanceof Uint8Array?o:new Uint8Array(o));if(d===null||d.length===0)return;let g=tn(s),f=Kt.get(g);f?En(f,d):(qt.push({name:g,sizes:d}),qt.length>we&&qt.shift())}catch{}}function En(s,o){for(let f of j.separatorEnds(o,s.time,s.duration/o.length,j.PLAYED[s.height]))he.push(f);let d=[];for(let f of ue.concat([[s.time,s.time+s.duration]]).sort((x,b)=>x[0]-b[0])){let x=d[d.length-1];x&&f[0]<=x[1]+.1?x[1]=Math.max(x[1],f[1]):d.push([f[0],f[1]])}pe=s.time,fe++;let g=pe-2*Rt;he=he.filter(f=>f>=g),ue=d.filter(f=>f[1]>=g).map(f=>[Math.max(f[0],g),f[1]])}async function nn(s,o,d,g,f){let x=s-Rt,w=Lt.reduce((N,$)=>Math.max(N,$.time+$.duration),-1/0)+(Date.now()/1e3-He)-Hn,A=Math.min(o-Wn,w,s+Rt),R=d,S=Yt===null||s<Yt-ke||s>Yt+(R-qe)+ke,L=ue.some(N=>N[0]<=s&&N[1]>=s+jt),O=g.some(N=>N[0]<=s-un&&N[1]>=s-un),C=S&&(Yt===null||!(L&&O));Yt=s,qe=R,C&&(Ye=R),At=ti(At,L?he:null,s,C,R-Ye<ee);let U=()=>j.blackEnds(Array.from(St.values()),We),D=new Set;for(;;){let N=Lt.filter(B=>(!lt||B.height===Mt)&&B.time+B.duration>x&&B.time<A&&!D.has(B.key)&&At.some(H=>B.time+B.duration>H[0]&&B.time<H[1])&&(!St.has(B.key)||kn(Dt.get(B.key))));if(N.forEach(B=>D.add(B.key)),N.length>0){let B=await Ft(N,lt?Vn:Gn,wn);if(f!==V)return;let H=await en(N,B);if(f!==V)return;if(H){lt=!0,Ht+=N.length,de="TypeError",Ot="segments "+St.size+", whole "+Mt+"p next, failed "+Ht+" ("+de+")";return}N.forEach((Q,ct)=>{let ge=typeof B[ct]=="string";ge?(Dt.set(Q.key,{times:(Dt.has(Q.key)?Dt.get(Q.key).times:0)+1,at:Date.now()/1e3}),Ht++,de=B[ct]):Dt.delete(Q.key),St.set(Q.key,ge?j.segmentBlacks(Q,null):B[ct])})}let $=Re(At,U(),x,A);if($.every((B,H)=>B[0]===At[H][0]&&B[1]===At[H][1]))break;At=$}for(let N of Array.from(St.keys()))St.get(N).time>=s-2*Rt||(St.delete(N),Dt.delete(N));let z=U();Ut=j.separatedBreaks(z),Wt=z,Ot="segments "+St.size+(lt?" whole "+Mt+"p":"")+", blacks "+z.length+", breaks "+Ut.length+(Ht>0?", failed "+Ht+" ("+de+")":"")+(fe>0?", played "+fe:"")}async function Le(s,o,d){let g=[];for(let w=s;w<=o;w+=4)(!at.has(w)||gt.has(w)&&gt.get(w)<st)&&g.push(w);if(g.length===0)return;let f=J,x=rt,b=await Ft(g,4,async w=>{if(d!==V)return null;let A=await Ie(x+"/"+w,ot,wt);if(A===null)return null;let R=Qe(A,ot,0);return[j.score(f,R),f.lower?j.score(f.lower,R):null]});d!==V||f!==J||g.forEach((w,A)=>{b[A]===null?gt.set(w,(gt.get(w)||0)+1):gt.delete(w),at.set(w,b[A]===null?f.usual:b[A][0]),f.lower&&nt.set(w,b[A]===null?f.lower.usual:b[A][1])})}async function Tn(s,o){let d=rt;return(await Ft(s,4,async g=>{if(o!==V)return null;let f=await Ie(d+"/"+g,ot,wt);return f===null?null:Qe(f,ot,0)})).filter(g=>g!==null)}function Pn(s){if(s.length===0)return null;let o=j.track(s.length,ot,wt);return s.forEach((d,g)=>o.add(g,d)),o.logo()}async function r(s,o,d){let g=[];for(let w=s-1200;w<=Math.min(o,s+1200);w+=28)g.push(w);let f=await Tn(g,d);if(d!==V)return;if(f.length===0){u(s);return}let x=Pn(f);x!==null&&x.channel&&Ge.set(rt,j.alone(x));let b=null;if(x===null){let w=Ge.get(rt);if(w&&j.seenIn(w,f,.4))b=w;else if(Ve!==rt){let A=await h(s,d);if(d!==V)return;A!==null&&(Ge.set(rt,A),j.seenIn(A,f,.4)&&(b=A))}}Ae=s,J=b||x,at=new Map,nt=new Map,gt=new Map,Pe=J===null?"none in "+f.length+" pictures":"strength "+Math.round(J.strength)+(J.lower?", lower one "+Math.round(J.lower.strength):"")+(b!==null?", kept":""),J===null?u(s):le=0}function u(s){Ae=s-900+Math.min(900,120*2**le),120*2**le<900&&le++}async function h(s,o){let d=null;for(let g=0;g<3;g++){let f=s-1200-g*2*1200,x=[];for(let A=f-2*1200;A<f;A+=28)x.push(A);let b=await Tn(x,o);if(o!==V)return null;if(b.length===0){if(g===0)return null;break}let w=Pn(b);if(w!==null&&w.channel){d=j.alone(w);break}}return Ve=rt,d}function l(s){let o=s;for(;at.has(o-4);)o-=4;let d=[],g=[];for(let x=o;at.has(x);x+=4)d.push(at.get(x)),J.lower&&g.push(nt.has(x)?nt.get(x):J.lower.usual);let f=d.map(()=>!0);return{first:o,gone:j.gone(d,J.usual,f),lowerGone:J.lower?j.gone(g,J.lower.usual,f):null}}async function a(s,o,d,g=!0){let f=Math.floor(s/4)*4,x=Math.floor((o-12)/4)*4;if(f>x)return;let b=Math.abs(f-Ae),w=ae.some(R=>R[0]<=f&&f<=R[1])&&b<=900+j.LOGO_MAX_S;if(b>900&&!w&&await r(f,x,d),J===null||d!==V)return;await Le(f-64,Math.min(x,f+88),d);for(let R=0;R<4;R++){if(d!==V||!at.has(f))return;let S=l(f),L=S.gone.length,O=S.first+L*4,C=j.runs(j.solid(S.gone),j.BRIDGE).concat(S.lowerGone?j.runs(j.solid(S.lowerGone),j.BRIDGE):[]),U=C.some(N=>N[1]+j.AROUND>=L&&(L-N[0])*4<=et),D=(f-S.first)/4,z=C.some(N=>N[0]<j.AROUND&&N[1]>=D&&(N[1]+1)*4<=et);if(U&&O<=x)await Le(O,Math.min(x,O+120),d);else if(g&&z&&S.first>f-et)await Le(S.first-120,S.first-4,d);else break}if(d!==V||J===null||!at.has(f))return;let A=l(f);if(ae=ft?[]:j.logoBreaks(A.gone,A.first,4,A.lowerGone),Nt||ft){let R=A.gone.map((S,L)=>{let O=A.first+L*4;if(gt.has(O))return[O,null,null,!1];let C=J.lower&&nt.has(O)?nt.get(O)/J.lower.usual:null;return[O,at.get(O)/J.usual,C,S]});if(ft){let S=J.channel&&R.length>0?await ni(R[0][0],R[R.length-1][0],d):[];if(d!==V)return;Gt=S}_t={channel:J.channel,each:R}}for(let R of Array.from(at.keys()))R<f-dt&&at.delete(R);for(let R of Array.from(nt.keys()))R<f-dt&&nt.delete(R);for(let R of Array.from(gt.keys()))R<f-dt&&gt.delete(R)}function p(s){let o=Vt.filter(d=>d[0]<=s+qn).pop();return o&&s<o[1]+Kn?o[1]:null}function _(){let s=m.liveRange(),o=m.currentTime();if(!s||typeof o!="number"||!isFinite(o)||!isFinite(s.end))return null;let d=m.absoluteTime(o),g=m.absoluteTime(s.end),f=Date.now()/1e3;return typeof d!="number"||typeof g!="number"||!(d>f-86400&&d<f+600)||!(g>=d)?null:{at:d,end:g,wall:f}}async function k(s){if(ce!==s){ce=s;try{let o=_(),d=Ke;if(Ke=ue,o===null)return;let g=o.end-o.at>60;if((g||Pt)&&Date.now()-ze>=_n&&ut&&(ze=Date.now(),await Ne(s)),!g)return;if(Pt&&s===V&&await nn(o.at,o.end,o.wall,d,s),rt!==null&&s===V){let f=ft?p(o.at):o.at;f!==null&&await a(f,o.end,s,!ft)}}catch(o){Pe="error: "+String(o&&o.message).slice(0,40)}finally{ce===s&&(ce=0)}}}function T(){let s=null;try{let o=m.state();if(yt!==null&&(o==="playing"||o==="paused")){let d=m.currentTime();if(zt!==null&&o==="playing"){let f=zt;zt=null,f.mine===V&&Ct(f.url,f.name,f.mine)}let g=f=>[f[0],f[1]-32];if(ne){if(!m.joining()){let f=_();if(f!==null){let x=C=>f.at>=C[0]&&f.at<C[1]-1&&C[1]<=f.end-2,b=Nt&&_t!==null?j.liveSeparated(Ut,Wt,_t.each,4,_t.channel):Ut;Et=b.filter(C=>C.placed).map(C=>[Math.round(C[0]),Math.round(C[1])]);let w=b.filter(C=>C.placed),A=ae.map(C=>[j.offeredFrom(C,b),j.reachSeparated(g(C),w)[1]]),R=b.filter(x)[0],S=A.filter(C=>C[1]<=f.end-2),L=C=>{let U=ft&&_t!==null?j.tail(C[1],_t.each,_t.channel,Gt):null;return U===null?C:j.reachSeparated([C[0],U],Vt)},O=Vt.map(L).filter(x)[0]||R&&[R[0],R.placed?R[1]:j.askedEnd(R,S)]||A.filter(x)[0];if(O){let C=m.mediaTime(O[1]);typeof C=="number"&&isFinite(C)&&C>d&&(s=C)}}Date.now()-bn>=gn&&(bn=Date.now(),k(V))}}else{let f=S=>d>=S[0]&&d<S[1]-1,x=kt.map(S=>S.to===void 0?S:Object.assign([S.offered,S.to],{first:S.first,placed:!0})),b=S=>[S[0],x.filter(L=>L.placed&&L[0]<S[1]&&L[1]>S[0]).reduce((L,O)=>Math.min(L,O[1]),S[1])],w=x.filter(f)[0],A=ie.map(S=>b([j.offeredFrom(S,x),j.reachSeparated(g(S),x.filter(L=>L.placed))[1]])),R=w?[w[0],w.placed?w[1]:j.askedEnd(w,A)]:A.filter(f)[0];R&&(s=R[1])}}}catch{s=null}Tt=s,Ce=m.show(Tt!==null)}function M(){if(Tt===null||!Ce)return!1;let s=Tt;return Tt=null,Ce=m.show(!1),m.seek(s),!0}function E(){let s={live:ne,offered:Tt!==null,skip_to:Tt};if(ne){s.marked=oe,s.logo=rt===null?"no pictures":Pe,s.found=ae.length,Pt&&(s.separators=Ot),Nt&&(s.placed=Et),ft&&(s.captions="segments "+re.length+", read "+Gt.filter(o=>o.cues!==null).length+" of "+Gt.length);try{let o=_();s.clock=o===null?"none":Math.round(Date.now()/1e3-o.end)+" s behind at the live point"}catch{s.clock="error"}}else s.recording=pt,s.breaks=ie.map(o=>[Math.round(o[0]),Math.round(o[1])]),s.separators=Ot,s.separated=kt.map(o=>[Math.round(o[0]),Math.round(o[1])]),s.placed=kt.filter(o=>o.to!==void 0).map(o=>[Math.round(o.from),Math.round(o.to)]);return s}return{load:vn,tick:T,skip:M,report:E,played:si}}var hs=new Set([16,33]),us=new Set([23,24,35,112]),Dn=15;function vi(m){return Math.max(0,m.getCurrentLiveLatency()-m.getTargetLiveDelay())||0}var Ln=class{constructor({mediaId:t,shown:e,list:n,reload:i,waiting:c,giveUp:y}){Object.assign(this,{mediaId:t,shown:e,list:n,_reload:i,_waiting:c,_giveUp:y}),this.start=void 0,this.paused=!1,this._tries=0,this._held=0,this._onPlay=()=>this.paused=!1,this._onPause=()=>{this._begun&&this._video.readyState>0&&(this.paused=!0)},this._onSeeking=()=>{!this._ready||!this._video.readyState||(this._notePlace(),this._still=0)}}watch(t,e){this.drop(),Object.assign(this,{_player:t,_video:e}),this._failure=null,this._gaveUp=!1,this._ready=!1,this._begun=!1,this._bringing=!1,this._last=null,this._still=0,e.addEventListener("play",this._onPlay),e.addEventListener("pause",this._onPause),e.addEventListener("seeking",this._onSeeking),this.resume()}drop(){this.hold(),this._video?.removeEventListener("play",this._onPlay),this._video?.removeEventListener("pause",this._onPause),this._video?.removeEventListener("seeking",this._onSeeking)}hold(){clearInterval(this._interval),clearTimeout(this._timer),this._interval=this._timer=null}resume(){this.hold(),!(!this._video||this._gaveUp)&&(this._interval=setInterval(()=>this._look(),1e3))}failed(t){let{code:e,message:n}=t||{};hs.has(e)||(this._failure=n||"Erreur de lecture",this._outlived=0,us.has(e)&&this._stop())}_look(){let{currentTime:t,paused:e,readyState:n,seeking:i,ended:c}=this._video;if(c)return;this._ready||=n>1;let y=n>1&&t!==this._last;(y||n>1&&e)&&this._notePlace(),y&&!e&&!i&&t>this._last&&this._last!==null&&(this._begun=!0,this._held++,this._failure&&++this._outlived>90&&(this._failure=null),this._bringing&&!this._asking&&this._goesOn()),this._still=y?0:this._still+1,this._last=t;let v=e?this._bringing||n<(this._begun?1:2):this._still>=3;this._failure&&v&&!this._timer&&!this._asking&&this._bringBack()}_notePlace(){let t=this._player;if(!t.isDynamic())this.start=t.time();else if(vi(t)<=Dn)this.start=NaN;else{let e=t.timeAsUTC();Number.isFinite(e)&&(this.start=`posix:${e}`)}}_goesOn(){clearTimeout(this._timer),this._timer=null,this._bringing=!1,this._waiting(!1)}_bringBack(){if(this._held>60&&(this._tries=0),this._held=0,this._tries>=5){this._stop();return}let t=this._tries?2e3<<this._tries-1:0;this._tries++,this._bringing=!0,console.warn(`[Molotov Panel] Playback failed, try ${this._tries} in ${t} ms:`,this._failure),this._waiting(!0),this._timer=setTimeout(async()=>{this._timer=null,this._asking=!0;try{await this._reload()&&(this._failure=null)}catch(e){this._failure=e.message||this._failure}this._asking=!1},t)}get failing(){return!!this._failure}_stop(){this.hold(),this._gaveUp=!0,this._giveUp(this._failure)}};var Wi="molotov_tracks",Hi={description:"audiodescription",caption:"malentendants"},Un={};function qi(m){return(m.roles||[]).find(t=>t in Hi)}function xi(m,t){Un={...Ki(),[m]:t?{lang:t.lang,role:qi(t)??t.roles?.[0]}:{off:!0}};try{localStorage.setItem(Wi,JSON.stringify(Un))}catch{}}function Fn(m){return Ki()[m]}function Ki(){try{return JSON.parse(localStorage.getItem(Wi))||Un}catch{return Un}}function Si(m){let t=qi(m);return t?` (${Hi[t]})`:""}var Be=class{constructor(){this.next=null,this._forget()}_forget(){this.left=null,this.refused=!1,this._isTaken=!1,this._from=null,this._at=null}tick(t,e,n,i){if(!t)return this.left=null,!1;let c=e>=t.at;if((!c||t.media_id!==this.next?.media_id)&&this._forget(),this.next=t,!c)return!1;(this._from===null||Math.abs(e-this._at)>5)&&(this._from=e),this._at=e;let y=Math.min(this._from+t.wait,(n||1/0)-2.5),v=!this.refused&&!this._isTaken;return this.left=v?Math.max(i?1:0,Math.ceil(y-e)):null,this._isTaken||=this.left===0,this.left===0}refuse(){this.refused=!0,this.left=null}};var Qi="0.1.22";function ps(){let m=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(m),e=/wv|WebView/i.test(m)||window.navigator.standalone===!0;return t||e}var fs={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function Yi(m){if(!m)return"Inconnu";let t=m.toLowerCase();return fs[t]||m.toUpperCase()}function ki(m){let t=m.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let c=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(c)}catch{return null}}var Ei=({isToCome:m,isResume:t})=>!m&&!t;function Xi(m,t){return m?.some(Ei)&&!t.some(Ei)?m:t}function Bn(m){return ki(m)?.url}function _s(m,t){let e=m.map(({title:P})=>{let[,F,K]=/^(?:S(\d+) ?)?(?:E(\d+))?/.exec(P),G=P.replace(/^S\d+ E\d+ (S\d+ E\d+ - )?/,"");return{season:F,number:Number(K),name:G}}),n=0;for(let P=1;P<e.length;P++)e[P].season===e[P-1].season&&(n+=Math.sign(e[P].number-e[P-1].number)||0);let i=e[t],c=P=>P&&P.season===i.season&&P.number===i.number&&P.name===i.name,y=n>0?1:-1,v=t+y;for(;c(e[v]);)v+=y;return y<0||v<e.length&&e[v].season===i.season?v:e.findIndex(P=>Number(P.season)===Number(i.season)+1)}var je={live:!1,start:0,end:0,at:0,past:!1},gs=10,ms=1e4,ys=5*6e4;function wi(m){let[t,e,,n]=m.split(":");return t==="program"&&n*1e3<=Date.now()?`live:${e}`:m}function Ji(m,t,e){let n=v=>t.find(([P,F])=>P<=v&&v<F),[i,c,y]=n(m)||n(m+60)||[0,0];return{live:!0,start:i,end:c,title:y,at:m,past:e}}var Ti=class extends Se{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_continue:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_nextRecovery:{type:Object},_playerLoading:{type:Boolean},_localBar:{type:Object},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_openMenu:{type:String},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_record:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_castPaused:{type:Boolean},_castVolume:{type:Number},_castMuted:{type:Boolean},_castTime:{type:Number},_castDuration:{type:Number},_castIsLive:{type:Boolean},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_selectedEntityId:{type:String}}}static get styles(){return zi`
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
      .up-next {
        position: absolute;
        right: 16px;
        bottom: 104px;
        z-index: 1;
        max-width: min(360px, calc(100% - 32px));
        box-sizing: border-box;
        padding: 12px 16px;
        border-radius: 8px;
        background: rgba(0, 0, 0, 0.85);
        color: white;
      }

      .up-next-label {
        font-size: 12px;
        opacity: 0.8;
      }

      .up-next-title {
        margin: 4px 0;
        font-weight: 500;
      }

      .up-next-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }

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
        z-index: 2;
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
        min-width: 0;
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

      /* Over the foot of the picture, which stays in line with the others */
      .continue-card img + .progress-line {
        margin: -15px 6px 6px;
        z-index: 1;
        background: rgba(255, 255, 255, 0.5);
      }

      .continue-card span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .progress-line {
        height: 3px;
        margin-top: 4px;
        border-radius: 2px;
        background: var(--divider-color);
        overflow: hidden;
      }

      .progress-line div {
        height: 100%;
        background: var(--primary-color);
      }

      /* These rows take the bar's own colour under the pointer */
      .replay-item:hover .progress-line div,
      .episode-item:hover .progress-line div {
        background: var(--accent-color);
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

      .episode-item.to-come,
      .episode-item.to-come:hover {
        background: var(--card-background-color);
        color: var(--primary-text-color);
        cursor: default;
      }

      .episodes-heading {
        margin-top: 6px;
        font-size: 13px;
        font-weight: 500;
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
        min-height: min(320px, 80vh); /* room for the next episode's card */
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._boundRenewChannels=this._renewChannels.bind(this),this._channels=[],this._channelsAt=0,this._continue=[],this._loading=!0,this._error=null,this._playing=!1,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._pageWatch=null,this._recovery=null,this._nextRecovery=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._localBar=je,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._localPrograms=[],this._localTitle=null,this._localNext=null,this._upNext=new Be,this._openMenu=null,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._record=null,this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=ps(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castPaused=!1,this._castVolume=.5,this._castMuted=!1,this._castTime=0,this._castAsked=null,this._castDuration=0,this._castIsLive=!1,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._asked=null,this._castLists=new Map,this._castRefused=new Map,this._castEnded=null,this._stopped=[],this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${Qi}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick),document.addEventListener("visibilitychange",this._boundRenewChannels),this._renewInterval=setInterval(this._boundRenewChannels,3e4),this._castPlaying&&this._startCastProgressUpdate()}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}))}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),document.removeEventListener("visibilitychange",this._boundRenewChannels),clearInterval(this._renewInterval),this._endPageWatch()}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._openMenu=null)}updated(t){if(t.has("hass")&&this.hass){this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels());let e=this.hass.connected&&t.get("hass")?.connected===!1;e&&this._pageWatch&&this._watchPage(),e&&(this._channelsAt=0),this._syncWithEntity()}this._renewChannels()}async _fetchChannels(t){return((await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"}))?.children||[]).map(n=>this._parseChannel(n))}_setChannels(t){let e=new Map(this._channels.map(c=>[c.id,c.mediaContentId]));this._channels=t;let n=t.filter(({id:c,mediaContentId:y})=>e.has(c)&&e.get(c)!==y),i={...this._channelPrograms};for(let{id:c}of n)delete i[c];this._channelPrograms=i,n.filter(({id:c})=>this._expandedChannels[c]).forEach(c=>this._fetchChannelPrograms(c))}async _renewChannels(){if(Date.now()-this._channelsAt<ys)return;let t=this._getEntityId(),e=this.isConnected&&document.visibilityState==="visible"&&this._activeTab==="live"&&!this._showingSearch&&!this._isPlayerShown();if(!(!t||!e)){this._channelsAt=Date.now(),this._loadContinue();try{let n=await this._fetchChannels(t);if(n.length===0||t!==this._getEntityId())return;this._setChannels(n),this._loading=!1,this._error&&(this._error=null,await this._fetchCastTargets(t,n[0].mediaContentId))}catch(n){console.warn("[Molotov Panel] Failed to renew the channels:",n)}}}async _loadChannels(){this._channelsAt=Date.now(),this._loadContinue(),this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this._fetchChannels(t);if(t!==this._getEntityId())return;this._setChannels(e),console.log(`[Molotov Panel] Loaded ${e.length} channels`),e.length>0&&await this._fetchCastTargets(t,e[0].mediaContentId),this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _loadContinue(){let t=this._getEntityId();if(t)try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"continue_watching",media_content_type:"directory"});if(t!==this._getEntityId())return;this._continue=(e?.children||[]).map(n=>this._parseItem(n)).filter(n=>!n.isDead)}catch(e){console.warn("[Molotov Panel] Failed to load what to continue:",e)}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(c=>c.media_content_id.startsWith("cast:")).map(c=>({mediaContentId:c.media_content_id,title:c.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="live"&&this._loadContinue(),t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let c=ki(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:c?.desc||null,progress:c?.progress,isFolder:!!c?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let c of e.children){if(!c.media_content_id.startsWith("tonight_program:"))continue;let y=c.media_content_id.split(":");if(y.length<6)continue;let v=y[1],P=decodeURIComponent(y[2]),F=decodeURIComponent(y[3]),K=parseInt(y[4])*1e3,G=parseInt(y[5])*1e3,Y=y.length>6?decodeURIComponent(y.slice(6).join(":")):"",q=c.title;q.startsWith("\u{1F534} ")&&(q=q.substring(3));let X=q.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);X&&(q=X[1]);let Z={mediaContentId:c.media_content_id,title:q,thumbnail:c.thumbnail,start:K,end:G,description:Y};n.has(v)||n.set(v,{id:v,name:P,thumbnail:F,programs:[]}),n.get(v).programs.push(Z)}let i=Array.from(n.values());for(let c of i)c.programs.sort((y,v)=>y.start-v.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}let i=this._fetchRecordingEpisodes(e);if(!this._recordingEpisodes[n]?.length&&(await i,!this.isConnected&&this._isLocalPlayback()))return;let c=this._recordingEpisodes[n]||[];if(c.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(c.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(c[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}_playRecordingDirectly(t){let e=t.mediaContentId.replace(/^recording:/,"");return this._choose(`replay:${e}`,{name:"",currentProgram:{title:t.title}})}async _fetchRecordingEpisodes(t){let e=t.mediaContentId,n=!this._recordingEpisodes[e]?.length;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[e]:n};let i=await this._readEpisodes(t,"recording"),c=Xi(this._recordingEpisodes[e],i);this._recordingEpisodes={...this._recordingEpisodes,[e]:c},this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[e]:!1}}async _readEpisodes(t,e){let n=this._getEntityId();if(!n)return[];try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:n,media_content_id:t.mediaContentId,media_content_type:e});return this._parseEpisodeChildren(i?.children||[])}catch(i){return console.error("[Molotov Panel] Failed to fetch episodes:",i),[]}}_playRecordingEpisode(t,e){return this._chooseEpisode(t,e,this._recordingEpisodes)}_buildPlayMediaId(t,e){if(e==="local")return`play_local:${this._sessionId}:${t}`;let n=e.split(":");return n.length>=2?`${n[0]}:${n[1]}:${t}`:t}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>/^(episode|recording|airing):/.test(e.media_content_id)).map(e=>this._parseItem(e))}_parseItem(t){let e=ki(t.media_content_id),n=t.media_content_id.startsWith("airing:"),i=!!e?.resume;return{mediaContentId:t.media_content_id,title:n?e?.title:t.title,thumbnail:t.thumbnail,isToCome:n,isResume:i,isSeries:t.media_content_id.startsWith("program_episodes:"),isDead:!t.can_play&&!t.can_expand,description:(i?e.title:e?.desc)||null,progress:e?.progress}}async _choose(t,e,n=null,i=this._selectedTarget){let c=this._getEntityId();if(!c){console.error("[Molotov Panel] No entity found");return}this._tellPlace();let y=i==="local",v=y?this._makeRecovery(c,t,{shown:e,list:n}):{};y?(this._recovery?.hold(),this._asked=this._nextRecovery=v,this._localPlaybackInitiated=!0,this._showLocalPlayer(),this._watchPage()):(this._lastCast=v,this._castLists.set(t,n),this._castLoading=!0);try{await this.hass.callService("media_player","play_media",{entity_id:c,media_content_id:this._buildPlayMediaId(t,i),media_content_type:"video"});let P=[this._recovery,...this._stopped].some(F=>this._isFor(F,t));this._nextRecovery===v&&P&&this._startAgain()}catch(P){console.error("[Molotov Panel] Play failed:",P),this._nextRecovery===v&&(this._nextRecovery=null,this._recovery?.resume(),this.shadowRoot.querySelector("video")?.ended&&(this._playerError=P.message||"Erreur de lecture"),this._playing||this._endPageWatch()),this._lastCast===v&&!this._castPlaying&&this._resetCast()}finally{this._lastCast===v&&(this._castLoading=!1)}}_makeRecovery(t,e,{shown:n,list:i}={}){return new Ln({mediaId:e,shown:n,list:i,reload:()=>this._playAgain(t,e),waiting:c=>{this._playerLoading=c,c&&(this._showPlayOverlay=!1)},giveUp:c=>{this._playerError=c,this._playerLoading=!1,this._showPlayOverlay=!1}})}async _playAgain(t,e){let n=this._streamData;return await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`play_local:${this._sessionId}:${wi(e)}`,media_content_type:"video"},void 0,!1),this._nextRecovery?!1:(this._streamData===n&&this._startAgain(),!0)}_isFor(t,e){return!!t&&[t.mediaId,wi(t.mediaId)].includes(e)}_startAgain(){this._stopped=[],this._currentStreamUrl=null,this._syncWithEntity()}_watchPage(){this._endPageWatch();let{connection:t}=this.hass;this._pageWatch=t.subscribeMessage(()=>{},{type:"molotov_tv/page",session_id:this._sessionId},{resubscribe:!1}).then(e=>{let{socket:n}=t;return()=>t.socket===n&&e()}),this._pageWatch.catch(e=>{console.warn("[Molotov Panel] This page is not watched:",e)})}_endPageWatch(){this._pageWatch?.then(t=>t()).catch(()=>{}),this._pageWatch=null}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),c=null;if(i)try{let q=i,X=i.length%4;X&&(q+="=".repeat(4-X)),c=decodeURIComponent(escape(atob(q.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let y=n.split(":"),v,P,F;y[0]==="program"?(v=y[1],P=y[2]?parseInt(y[2])*1e3:null,F=y[3]?parseInt(y[3])*1e3:null):y[0]==="live"&&(v=y[1]);let K=t.title.split(" - "),G=K[0],Y=K.slice(1).join(" - ")||"Direct";return{id:v,name:G,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:Y,description:c,start:P,end:F},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._localPlaybackInitiated&&e&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState(),this._castLists.clear(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._continue=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._record=null,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let c=i.children.filter(y=>/^(episode|replay|program_episodes|root)(:|$)/.test(y.media_content_id)).map(y=>({...this._parseItem(y),channelName:t.name}));this._channelPrograms={...this._channelPrograms,[n]:c}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}async _toggleRecord(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||this._record?.id===e){this._record=null;return}let i={id:e,choices:null};this._record=i;let c=[],y="Aucun enregistrement n'est propos\xE9 pour ce programme";try{c=((await this.hass.callWS({type:"media_player/browse_media",entity_id:n,media_content_id:e,media_content_type:"program"}))?.children||[]).filter(P=>/^record(_action)?:/.test(P.media_content_id))}catch(v){console.error("[Molotov Panel] Failed to fetch what can be recorded:",v),y="Les choix d'enregistrement n'ont pas pu \xEAtre charg\xE9s"}this._record===i&&(this._record={...i,choices:c,nothing:y})}async _recordChoice(t,e){t.stopPropagation();let n=this._getEntityId();if(n){this._record=null;try{await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:e.media_content_id,media_content_type:e.media_content_type})}catch(i){console.error("[Molotov Panel] Recording failed:",i);return}n===this._getEntityId()&&(this._recordings=[],this._activeTab==="recordings"&&this._loadRecordings()),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`C'est demand\xE9 : ${e.title}`},bubbles:!0,composed:!0}))}}_renderRecordButton(t){return I`
      <button
        class="replay-btn ${this._record?.id===t?"expanded":""}"
        title="Enregistrer"
        aria-label="Enregistrer"
        @click=${e=>this._toggleRecord(e,t)}
        @keydown=${e=>e.stopPropagation()}
      >
        <ha-icon icon="mdi:record-rec"></ha-icon>
      </button>
    `}_renderRecordChoices(t){if(this._record?.id!==t)return"";let{choices:e,nothing:n}=this._record;return e===null?I`<div class="record-choices">Chargement...</div>`:I`
      <div class="record-choices">
        ${e.length>0?e.map(i=>I`
                <button class="replay-btn" @click=${c=>this._recordChoice(c,i)}>${i.title}</button>
              `):n}
      </div>
    `}_playReplay(t){return this._choose(t.mediaContentId,{name:t.channelName,currentProgram:{title:t.title}})}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${t}`,media_content_type:"search"});if(n!==this._searchToken)return;this._searchResults=(i?.children||[]).filter(c=>/^(search_result|program_episodes|live|root)(:|$)/.test(c.media_content_id)).map(c=>this._parseItem(c)),console.log(`[Molotov Panel] Found ${this._searchResults.length} results for "${t}"`)}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}_playResult(t){if(!t.mediaContentId.startsWith("live:"))return this._playEpisode(t,t.title);let e=t.mediaContentId.split(":")[1],n=this._channels.find(i=>i.id===e);return this._playChannel({name:n?.name??t.title,mediaContentId:t.mediaContentId})}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},await this._fetchResultEpisodes(e)}async _fetchResultEpisodes(t){let e=t.mediaContentId,n=!this._resultEpisodes[e]?.length;this._loadingEpisodes={...this._loadingEpisodes,[e]:n};let i=await this._readEpisodes(t,"search_result"),c=Xi(this._resultEpisodes[e],i);this._resultEpisodes={...this._resultEpisodes,[e]:c},this._loadingEpisodes={...this._loadingEpisodes,[e]:!1}}_chooseEpisode(t,e,n){let i=P=>P.mediaContentId===t.mediaContentId,y=(Object.values(n).find(P=>P.some(i))??[t]).filter(Ei),v=y.findIndex(i);if(t.isResume){let P=Bn(t.mediaContentId);v=y.findIndex(F=>Bn(F.mediaContentId)===P),v<0&&([y,v]=[[{...t,title:t.description}],0])}return this._playFrom({episodes:y,index:v,parentTitle:e},this._selectedTarget)}_playFrom(t,e){let{title:n,mediaContentId:i}=t.episodes[t.index],c={name:"",currentProgram:{title:n||t.parentTitle}};return this._choose(i,c,t,e)}_playNext(t,e,n){let i=t?.episodes??[],c=-1;if(e){let y=Bn(e.media_id);c=i.findIndex(({mediaContentId:v})=>Bn(v)===y)}else t&&(c=_s(i,t.index));if(i[c])this._playFrom({...t,index:c},n);else if(e)this._choose(e.media_id,{name:"",currentProgram:{title:e.title}},null,n);else return!1;return!0}_playEpisode(t,e){return this._chooseEpisode(t,e,this._resultEpisodes)}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];i||(this._stopped=[]);let c=this._stopped.some(q=>this._isFor(q,i.media_id));if(i?.url&&this._localPlaybackInitiated&&!c){this._localPrograms=i.programs||[],this._localNext=i.next||null;let q=i.url,X=i.drm,Z=this._isFor(this._nextRecovery,i.media_id),it=this._isFor(this._recovery,i.media_id);if(!this._playing||this._currentStreamUrl!==q||Z&&!it){if(this._currentStreamUrl=q,this._streamData={url:q,drm:X,start:i.start,breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,edge_joined:i.edge_joined,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._stopped=[],Z||!it){this._recovery?.drop(),this._localTitle=i.title,this._upNext=new Be;let et=this._isFor(this._asked,i.media_id);this._recovery=et?this._asked:this._makeRecovery(t,i.media_id),Z&&(this._nextRecovery=null),this._pageWatch||this._watchPage(),this._localMinimized=!1}this._showPlayOverlay=!1,this._playerError=null,this._playerLoading=!0,this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);let{cast_finished:y,cast_finished_on:v,cast_finished_next:P}=e.attributes,F=y?`${v} ${y}`:null,K=F&&F!==this._castEnded;this._castEnded=F;let G=this._castRefused.get(v)===y;K&&this._castRefused.delete(v);let Y=K&&!G&&this._castLists.has(y)&&this._playNext(this._castLists.get(y),P,`cast_next:${encodeURIComponent(v)}`);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let q=e.attributes.active_casts,X=e.attributes.cast_target;this._activeCasts=q,this._focusedCastHost=X||null;let Z=X?q[X]?.skip_to:null;this._castSkipTo=typeof Z=="number"?Z:null,(!this._castPlaying||this._castTarget!==X)&&(this._castMinimized=this._isMobile||!this._castPlaying&&this._castMinimized,this._castPlaying=!0,this._castTarget=X,this._castAsked=null,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",X,"total casts:",Object.keys(q).length));let it=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,et=it!==this._castPositionUpdatedAt;et&&it===null&&(this._castAsked=null),this._castPositionUpdatedAt=it,this._castBasePosition=e.attributes.media_position||0,this._castDuration=e.attributes.media_duration||0,this._castVolume=e.attributes.volume_level??.5,this._castMuted=e.attributes.is_volume_muted||!1,this._castPaused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._castIsLive=e.attributes.is_live||!1,et&&this._updateCastProgress()}else this._castPlaying&&(this._castPlaying=!1,Y||this._resetCast())}_resetCast(){this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()}_playChannel(t){return this._choose(wi(t.mediaContentId),t)}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}if(!(!window.dashjs&&(await this._loadDashJs(),!this.isConnected||!this._streamData))){this._stopTellingPlace(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._localBar=je,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e;let n=this._recovery,i=n.start??this._streamData.start??NaN,c=n.paused;this._toldPlace=i||0,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3},lastMediaSettingsCachingInfo:{enabled:!1},saveLastMediaSettingsForCurrentStreamingSession:!1}});let y=this._streamData.drm;y&&y.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:y.license_url,httpRequestHeaders:y.headers||{}}})),e.initialize(t,this._streamData.url,!c,i),n.watch(e,t),this._nextRecovery&&n.hold(),this._adSkip=Vi(this._adSkipEnv(t,e)),this._askForTracks(e),e.on(window.dashjs.MediaPlayer.events.ERROR,({error:v})=>{console.error("[Molotov Panel] Player error:",v),this._player===e&&n.failed(v)}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e),this._updateTracks(),this._localMinimized||this._startProgressUpdate(),c&&(this._playerLoading=!1),!(this._player!==e||this._placeInterval)&&(this._placeInterval=setInterval(()=>{t.paused||this._tellPlace()},ms))}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,v=>{this._player===e&&this._adSkip&&v.request&&v.request.mediaType==="video"&&v.response&&this._adSkip.played(v.request.url,v.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this._tellPlace(),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_SEEKED,()=>this._tellPlace()),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,n.failing||(this._playerError=null),this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,v=>{v?.isLast===!1||this._recovery!==n||(console.log("[Molotov Panel] Playback ended"),n.watch(e,t),!this._nextRecovery&&!this._upNext.refused&&this._playNext(n.list,this._localNext,"local"))}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&this._playerLoading&&!c&&!n.failing&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let c=n();return c===null?null:c+(i-t.currentTime)},mediaTime:i=>{let c=n();return c===null?null:t.currentTime+(i-c)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_tellPlace(){let t=this._player;if(!this._placeInterval||t.isDynamic())return;let[e,n]=[t.time(),t.duration()];!Number.isFinite(e)||!Number.isFinite(n)||e!==this._toldPlace&&this.hass.connection.sendMessagePromise({type:"molotov_tv/place",session_id:this._sessionId,stream:t.getSource(),position:Math.max(0,e),duration:n}).then(()=>{this._player===t&&(this._toldPlace=e)}).catch(i=>console.warn("[Molotov Panel] Place not saved:",i))}_stopTellingPlace(){clearInterval(this._placeInterval),this._placeInterval=null}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_readLocalBar(){let t=this._player;return t.isDynamic()?Ji(t.timeAsUTC(),this._localPrograms,vi(t)>Dn):{...je,end:t.duration(),at:t.time()}}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!t||!this._player)return;this._localBar=this._readLocalBar(),this._localTitle=this._localBar.title||this._localTitle,this._paused=t.paused,this._adSkip&&this._adSkip.tick();let{at:e,end:n}=this._localBar;!(this._nextRecovery||this._playerLoading)&&this._upNext.tick(this._localNext,e,n,this._paused)&&this._playLocalNext(),this.requestUpdate()}_playLocalNext(){this._playNext(this._recovery?.list,this._localNext,"local")}_renderUpNext(t,e,n,i,c){return I`
      <div class="up-next">
        <div class="up-next-label">Épisode suivant</div>
        <div class="up-next-title">${t.title}</div>
        ${e?I`<div class="up-next-label">${e}</div>`:""}
        <div class="up-next-buttons">
          <button @click=${n}>Lire maintenant</button>
          ${i?I`<button class="secondary" @click=${i}>${c}</button>`:""}
        </div>
      </div>
    `}_renderLocalNext(){let{next:t,left:e}=this._upNext;if(e===null||this._nextRecovery||this._playerError)return"";let n=()=>{this._upNext.refuse(),this.requestUpdate()};return this._renderUpNext(t,`Commence dans ${e} s`,()=>this._playLocalNext(),n,"Regarder le g\xE9n\xE9rique")}_renderCastNext(){let t=this._castTarget,e=this._activeCasts[t]?.next;if(!e||this._castTime<e.at||this._castLoading||this._castRefused.get(t)===e.after)return"";let n=this._castLists.get(e.after),i=()=>this._playNext(n,e,`cast:${encodeURIComponent(t)}`);if(!this._castLists.has(e.after))return this._renderUpNext(e,"",i);let c=()=>{this._castRefused.set(t,e.after),this.requestUpdate()};return this._renderUpNext(e,"Commence \xE0 la fin du g\xE9n\xE9rique",i,c,"Ne pas encha\xEEner")}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._castPaused){let e=Date.now()/1e3,n=Math.max(0,e-this._castPositionUpdatedAt);this._castTime=this._castBasePosition+n}else this._castTime=this._castBasePosition||0;let t=this._activeCasts[this._castTarget]?.next;t&&this._castPositionUpdatedAt&&this._castTime<t.at-gs&&this._castRefused.delete(this._castTarget),this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((c,y)=>({index:y,lang:c.lang,label:Yi(c.lang)+Si(c)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(c=>c.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((c,y)=>({index:y,lang:c.lang,label:Yi(c.lang)+Si(c)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let c=this._player.getCurrentTrackFor("text");c&&(this._selectedTextIndex=n.findIndex(y=>y.index===c.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_askForTracks(t){let e=Fn("text");t.setInitialMediaSettingsFor("audio",Fn("audio")||{lang:"fr"}),e&&!e.off&&t.setInitialMediaSettingsFor("text",e),t.updateSettings({streaming:{text:{defaultEnabled:!e?.off}}})}_enforceAudioLanguage(t){let e=t.getTracksFor("audio");if(!e||e.length===0)return;let i=t.getCurrentTrackFor("audio")?.lang||"";if(i!==Fn("audio")?.lang&&i!=="fr"&&i!=="fra"&&i!=="fre"){let c=e.find(y=>y.lang==="fr"||y.lang==="fra"||y.lang==="fre");!c&&(i==="en"||i==="eng"||i==="qaa")&&(c=e.find(y=>y.lang!=="en"&&y.lang!=="eng"&&y.lang!=="qaa")),c&&(console.log("[Molotov Panel] Switching audio to:",c.lang),t.setCurrentTrack(c))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._stopTellingPlace(),this._recovery?.drop(),this._recovery=this._nextRecovery=null,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._localBar=je,this._localNext=null,this._upNext=new Be,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&(this._tellPlace(),this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._stopped.push(this._recovery,this._asked),this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._endPageWatch()}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_showLocalPlayer(){this._localMinimized=!1,this._player&&!this._updateInterval&&this._startProgressUpdate()}_expandCurrentPlayback(){this._playing&&this._streamData?this._showLocalPlayer():this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this._player;if(!e)return;let n=(e.duration()||1/0)-1;e.seek(Math.max(0,Math.min(n,e.time()+t)))}_localSeekTo(t){this._player&&this._localSeek(t-this._readLocalBar().at)}_localSeekBeginning(){(this._localBar.start||!this._localBar.live)&&this._localSeekTo(this._localBar.start)}_localSeekLive(){this._player?.seekToOriginalLive(),this._player?.play()}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t,xi("audio",e[t]),this._askForTracks(this._player)),this._openMenu=null}_selectTextTrack(t){this._player&&(this._player.setTextTrack(t),this._selectedTextIndex=t,xi("text",this._player.getTracksFor("text")[t]),this._askForTracks(this._player),this._openMenu=null)}_renderTrackMenu(t,e,n,i){let c=i.find(v=>v.selected);return I`
      <div class="track-menu-container">
        <button class="icon-btn" @click=${v=>{v.stopPropagation(),this._openMenu=this._openMenu===t?null:t}}>
          <ha-icon icon=${e}></ha-icon>
          <span style="font-size: 11px; margin-left: 2px;">${c?c.label:n}</span>
        </button>
        ${this._openMenu===t?I`
              <div class="track-menu">
                ${i.map(v=>I`
                    <div class="track-menu-item ${v.selected?"selected":""}" @click=${v.choose}>
                      ${v.label}
                    </div>
                  `)}
              </div>
            `:""}
      </div>
    `}_renderCastTracks(){let{tracks:t=[]}=this._activeCasts[this._castTarget]||{},e=c=>t.filter(y=>y.type===c).map(({name:y,active:v})=>({label:y.replace(/^[^:]* : /,""),selected:v,choose:()=>this._selectCastTrack(y)})),[n,i]=[e("AUDIO"),e("TEXT")];return I`
      ${n.length>1?this._renderTrackMenu("cast-audio","mdi:volume-source","Audio",n):""}
      ${i.length>0?this._renderTrackMenu("cast-text","mdi:subtitles","Sous-titres",i):""}
    `}async _selectCastTrack(t){this._openMenu=null;let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","select_sound_mode",{entity_id:e,sound_mode:t})}catch(n){console.error("[Molotov Panel] Track selection failed:",n)}}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_castBar(){if(!this._castIsLive)return{...je,end:this._castDuration,at:this._castTime};let{clock:t,programs:e}=this._activeCasts[this._castTarget]||{};if(!t)return{...je,live:!0};let n=t+this._castTime;return Ji(n,e,Date.now()/1e3-n>Dn)}_renderProgress({live:t,start:e,end:n,at:i,past:c},y,v){let P=Y=>t?this._formatClockTime(Y*1e3):this._formatTime(Y),F=n-e,K=F>0?Math.min(100,Math.max(0,(i-e)/F*100)):0,G=Y=>{let q=Y.currentTarget.getBoundingClientRect();F>0&&y(e+(Y.clientX-q.left)/q.width*F)};return I`
      <span>${P(i)}</span>
      <div class="progress-bar" @click=${G}>
        <div class="progress-filled" style="width: ${K}%"></div>
      </div>
      <span>${P(n)}</span>
      ${c?I`<button class="icon-btn live-btn" @click=${v}>
            <ha-icon icon="mdi:broadcast"></ha-icon>
            <span>Revenir au direct</span>
          </button>`:t?I`<span class="live-badge">LIVE</span>`:""}
    `}_isPlayerShown(){return!!(this._playing&&this._streamData&&!this._localMinimized)||this._castPlaying&&!this._castMinimized}render(){let t=this._playing&&this._streamData,e=this._castPlaying&&!this._castMinimized;return I`
      ${t?I`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${e?this._renderCastPlayer():""}
      ${this._isPlayerShown()?"":this._renderChannelList()}
    `}_renderChannelList(){return I`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?I`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>I`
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
              ${this._isMobile?"":I`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>I`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?I`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return I`
      <div class="content">
        ${this._loading?I`<div class="loading">Chargement des chaines...</div>`:this._error?I`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:I`
              ${this._renderContinue()}
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderWatched(t){return t>0?I`<div class="progress-line"><div style="width: ${Math.min(t,100)}%"></div></div>`:""}_renderContinue(){return this._continue.length===0?"":I`
      <h2 class="continue-title">Continuer à regarder</h2>
      <div class="continue-row">
        ${this._continue.map(t=>I`
            <div
              class="continue-card"
              role="button"
              tabindex="0"
              title=${t.title}
              @click=${()=>this._playReplay(t)}
              @keydown=${e=>this._activateOnKey(e,()=>this._playReplay(t))}
            >
              ${t.thumbnail?I`<img src=${t.thumbnail} alt="" loading="lazy" @load=${e=>e.target.style.visibility=""} @error=${e=>e.target.style.visibility="hidden"} />`:""}
              ${this._renderWatched(t.progress)}
              <span>${t.title}</span>
            </div>
          `)}
      </div>
    `}_renderRecordings(){return I`
      <div class="content">
        ${this._loadingRecordings?I`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?I`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:I`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return I`
      <div class="content">
        ${this._loadingTonight?I`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?I`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:I`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return I`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),c=Date.now(),y=t.start<=c&&t.end>c,v=t.end<=c,P=this._tonightToProgramId(t.mediaContentId);return I`
      <div
        class="tonight-program ${y?"live":""} ${v?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${F=>this._activateOnKey(F,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?I`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${F=>F.target.style.display=""} @error=${F=>F.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${y?I`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?I`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
        ${v?"":this._renderRecordButton(P)}
      </div>
      ${this._renderRecordChoices(P)}
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}_playTonightProgram(t,e){let n=this._tonightToProgramId(t.mediaContentId);return this._choose(n,{id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:n,currentProgram:{title:t.title}})}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],c=this._loadingRecordingEpisodes[e],y=this._recordingEpisodes[e]!==void 0,v=!t.isFolder||y&&i.length<=1;return I`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${P=>this._toggleRecordingExpand(P,t)}
          @keydown=${P=>this._activateOnKey(P,()=>this._toggleRecordingExpand(P,t))}
        >
          ${v?I`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:I`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?I`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"}
              />`:I`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?I`<div class="recording-subtitle">${t.description}</div>`:""}
            ${this._renderWatched(t.progress)}
          </div>
        </div>
        ${n?this._renderEpisodes(i,c,P=>this._playRecordingEpisode(P,t.title)):""}
      </div>
    `}_renderEpisodes(t,e,n){return I`
      <div class="episodes-list">
        ${e?I`<div class="episodes-loading">Chargement des episodes...</div>`:t.length>0?t.map((i,c)=>[i.isToCome&&!t[c-1]?.isToCome?I`<div class="episodes-heading">À venir</div>`:"",this._renderEpisode(i,n)]):I`<div class="episodes-empty">Aucun episode disponible</div>`}
      </div>
    `}_renderEpisode(t,e){let n=I`
      ${t.thumbnail?I`<img class="episode-thumb" src=${t.thumbnail} loading="lazy" @load=${i=>i.target.style.display=""} @error=${i=>i.target.style.display="none"} />`:""}
      <div class="episode-info">
        <div class="episode-title">${t.title}</div>
        ${t.description?I`<div class="episode-desc">${t.description}</div>`:""}
        ${this._renderWatched(t.progress)}
      </div>
    `;return t.isToCome?I`
        <div class="episode-item to-come">${n} ${this._renderRecordButton(t.mediaContentId)}</div>
        ${this._renderRecordChoices(t.mediaContentId)}
      `:I`
      <div
        class="episode-item"
        role="button"
        tabindex="0"
        @click=${()=>e(t)}
        @keydown=${i=>this._activateOnKey(i,()=>e(t))}
      >
        ${t.isResume?I`<ha-icon icon="mdi:play"></ha-icon>`:""} ${n}
      </div>
    `}_renderSearchResults(){return I`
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
        ${this._searching?I`<div class="loading">Recherche...</div>`:this._searchResults.length>0?I`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:I`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],c=this._loadingEpisodes[e],y=P=>t.isSeries?this._toggleResultExpand(P,t):this._playResult(t),v=I`
      ${t.thumbnail?I`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"} />`:""}
      <div class="search-result-info">
        <div class="search-result-title">${t.title}</div>
        ${t.description?I`<div class="search-result-subtitle">${t.description}</div>`:""}
        ${this._renderWatched(t.progress)}
      </div>
    `;return t.isDead?I`<div class="search-result-row"><div class="search-result-main dead">${v}</div></div>`:I`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${y}
          @keydown=${P=>this._activateOnKey(P,()=>y(P))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon=${t.isSeries?"mdi:chevron-right":"mdi:play-circle-outline"}
          ></ha-icon>
          ${v}
        </div>
        ${n?this._renderEpisodes(i,c,P=>this._playEpisode(P,t.title)):""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",c=n&&i?`${n} - ${i}`:"",y=this._expandedChannels[t.id],v=this._channelPrograms[t.id]||[],P=this._loadingPrograms[t.id];return I`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${t.thumbnail||""}
            alt=${t.name}
            loading="lazy"
            @load=${F=>F.target.style.display=""} @error=${F=>F.target.style.display="none"}
            @click=${()=>this._playChannel(t)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${()=>this._playChannel(t)}
            @keydown=${F=>this._activateOnKey(F,()=>this._playChannel(t))}
          >
            <div class="channel-name">${t.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${e?.title||"Direct"}
                ${c?I`<span class="program-time">(${c})</span>`:""}
              </div>
              ${e?.description?I`<div class="program-next">${e.description}</div>`:""}
              ${c?this._renderWatched((Date.now()-e.start)*100/(e.end-e.start)):""}
            </div>
          </div>
          <div class="channel-actions">
            ${e?.end>Date.now()?this._renderRecordButton(t.mediaContentId):""}
            <button
              class="replay-btn ${y?"expanded":""}"
              @click=${F=>this._toggleChannelExpand(F,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${this._renderRecordChoices(t.mediaContentId)}
        ${y?I`
              <div class="replay-list">
                ${P?I`<div class="replay-loading">Chargement...</div>`:v.length>0?v.map(F=>this._renderReplayItem(F)):I`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderReplayItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=y=>t.isSeries?this._toggleResultExpand(y,t):this._playReplay(t),c=I`
      ${t.thumbnail?I`<img class="replay-thumb" src=${t.thumbnail} loading="lazy" @load=${y=>y.target.style.display=""} @error=${y=>y.target.style.display="none"} />`:""}
      <div class="replay-item-info">
        <span class="replay-item-title">${t.title}</span>
        ${t.description?I`<span class="replay-item-desc">${t.description}</span>`:""}
        ${this._renderWatched(t.progress)}
      </div>
    `;return t.isDead?I`<div class="replay-item dead">${c}</div>`:I`
      <div
        class="replay-item"
        role="button"
        tabindex="0"
        @click=${i}
        @keydown=${y=>this._activateOnKey(y,()=>i(y))}
      >
        ${t.isSeries?I`<ha-icon
              class="expand-icon ${n?"expanded":""}"
              icon="mdi:chevron-right"
            ></ha-icon>`:""}
        ${c}
      </div>
      ${n?this._renderEpisodes(this._resultEpisodes[e]||[],this._loadingEpisodes[e],y=>this._playEpisode(y,t.title)):""}
    `}_renderMiniCastBar(){return I`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._castIsLive?I`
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
    `}_renderPlayer(){let t=this._recovery?.shown,e=this._audioTracks.map(({index:i,label:c})=>({label:c,selected:i===this._selectedAudioIndex,choose:()=>this._selectAudioTrack(i)})),n=[{index:-1,label:"Off"},...this._textTracks].map(({index:i,label:c})=>({label:c,selected:i===this._selectedTextIndex,choose:()=>this._selectTextTrack(i)}));return I`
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

            ${this._playerLoading?I`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError&&!this._nextRecovery?I`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?I`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            ${this._renderLocalNext()}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._renderProgress(this._localBar,i=>this._localSeekTo(i),()=>this._localSeekLive())}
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
                  ${this._adOffer?I`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${e.length>1?this._renderTrackMenu("audio","mdi:volume-source","Audio",e):""}
                  ${n.length>1?this._renderTrackMenu("text","mdi:subtitles","Off",n):""}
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
            ${t?.name||(this._localBar.live?"En direct":"")}
          </div>
          <div class="now-playing-program">
            ${this._localTitle||t?.currentProgram?.title||""}
          </div>
        </div>
      </div>
    `}_renderCastPlayer(){return I`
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

            ${this._renderCastNext()}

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
                  ${this._castSkipTo!==null?I`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":I`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,c=n.title||e,y=n.state==="playing";return I`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${v=>this._activateOnKey(v,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${y?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${c}</span>
              <span class="chip-stop" @click=${v=>this._stopSpecificCast(v,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castAsked=null,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(c){console.error("[Molotov Panel] Focus cast failed:",c)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let c=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:c}),await new Promise(y=>setTimeout(y,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(y){console.error("[Molotov Panel] Stop specific cast failed:",y)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._resetCast()}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._castPaused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSeek(t){await this._castMove(t,"media_seek",{seek_position:t})}async _castMove(t,e,n){let i=this._getEntityId();if(i){this._castAsked=t;try{await this.hass.callService("media_player",e,{entity_id:i,...n})}catch(c){console.error("[Molotov Panel] Cast seek failed:",c)}this._castAsked===t&&(this._castAsked=null)}}async _castSeekTo(t){await this._castSeek(Math.max(0,this._castTime+t-this._castBar().at))}async _castSeekBeginning(){let{live:t,start:e}=this._castBar();(e||!t)&&await this._castSeekTo(e)}async _castSeekLive(){let t=this._castTime+Date.now()/1e3-this._castBar().at;await this._castMove(t,"media_seek",{seek_position:t+3600})}async _castSkip(t){let e=Math.max(0,(this._castAsked??this._castTime)+t);t===30&&this._castAsked===null?await this._castMove(e,"media_next_track"):await this._castSeek(e)}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._castVolume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(!t)return;let e=!this._castMuted;try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:e}),this._castMuted=e}catch(n){console.error("[Molotov Panel] Mute toggle failed:",n)}}};customElements.define("molotov-panel",Ti);console.log(`[Molotov Panel] Registered - v${Qi}`);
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
