var Sn=typeof window<"u"&&window.customElements!=null&&window.customElements.polyfillWrapFlushCallback!==void 0;var pe=(m,t,e=null)=>{for(;t!==e;){let n=t.nextSibling;m.removeChild(t),t=n}};var St=`{{lit-${String(Math.random()).slice(2)}}}`,kn=`<!--${St}-->`,Wn=new RegExp(`${St}|${kn}`),Ee="$lit$",fe=class{constructor(t,e){this.parts=[],this.element=e;let n=[],i=[],l=document.createTreeWalker(e.content,133,null,!1),d=0,v=-1,P=0,{strings:B,values:{length:et}}=t;for(;P<et;){let z=l.nextNode();if(z===null){l.currentNode=i.pop();continue}if(v++,z.nodeType===1){if(z.hasAttributes()){let ct=z.attributes,{length:lt}=ct,ht=0;for(let pt=0;pt<lt;pt++)Kn(ct[pt].name,Ee)&&ht++;for(;ht-- >0;){let pt=B[P],Gt=Je.exec(pt)[2],bt=Gt.toLowerCase()+Ee,vt=z.getAttribute(bt);z.removeAttribute(bt);let ft=vt.split(Wn);this.parts.push({type:"attribute",index:v,name:Gt,strings:ft}),P+=ft.length-1}}z.tagName==="TEMPLATE"&&(i.push(z),l.currentNode=z.content)}else if(z.nodeType===3){let ct=z.data;if(ct.indexOf(St)>=0){let lt=z.parentNode,ht=ct.split(Wn),pt=ht.length-1;for(let Gt=0;Gt<pt;Gt++){let bt,vt=ht[Gt];if(vt==="")bt=Ut();else{let ft=Je.exec(vt);ft!==null&&Kn(ft[2],Ee)&&(vt=vt.slice(0,ft.index)+ft[1]+ft[2].slice(0,-Ee.length)+ft[3]),bt=document.createTextNode(vt)}lt.insertBefore(bt,z),this.parts.push({type:"node",index:++v})}ht[pt]===""?(lt.insertBefore(Ut(),z),n.push(z)):z.data=ht[pt],P+=pt}}else if(z.nodeType===8)if(z.data===St){let ct=z.parentNode;(z.previousSibling===null||v===d)&&(v++,ct.insertBefore(Ut(),z)),d=v,this.parts.push({type:"node",index:v}),z.nextSibling===null?z.data="":(n.push(z),v--),P++}else{let ct=-1;for(;(ct=z.data.indexOf(St,ct+1))!==-1;)this.parts.push({type:"node",index:-1}),P++}}for(let z of n)z.parentNode.removeChild(z)}},Kn=(m,t)=>{let e=m.length-t.length;return e>=0&&m.slice(e)===t},Oe=m=>m.index!==-1,Ut=()=>document.createComment(""),Je=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/;var En=133;function Pn(m,t){let{element:{content:e},parts:n}=m,i=document.createTreeWalker(e,En,null,!1),l=Le(n),d=n[l],v=-1,P=0,B=[],et=null;for(;i.nextNode();){v++;let z=i.currentNode;for(z.previousSibling===et&&(et=null),t.has(z)&&(B.push(z),et===null&&(et=z)),et!==null&&P++;d!==void 0&&d.index===v;)d.index=et!==null?-1:d.index-P,l=Le(n,l),d=n[l]}B.forEach(z=>z.parentNode.removeChild(z))}var Ei=m=>{let t=m.nodeType===11?0:1,e=document.createTreeWalker(m,En,null,!1);for(;e.nextNode();)t++;return t},Le=(m,t=-1)=>{for(let e=t+1;e<m.length;e++){let n=m[e];if(Oe(n))return e}return-1};function Yn(m,t,e=null){let{element:{content:n},parts:i}=m;if(e==null){n.appendChild(t);return}let l=document.createTreeWalker(n,En,null,!1),d=Le(i),v=0,P=-1;for(;l.nextNode();)for(P++,l.currentNode===e&&(v=Ei(t),e.parentNode.insertBefore(t,e));d!==-1&&i[d].index===P;){if(v>0){for(;d!==-1;)i[d].index+=v,d=Le(i,d);return}d=Le(i,d)}}var Pi=new WeakMap;var _e=m=>typeof m=="function"&&Pi.has(m);var yt={},Ze={};var ne=class{constructor(t,e,n){this.__parts=[],this.template=t,this.processor=e,this.options=n}update(t){let e=0;for(let n of this.__parts)n!==void 0&&n.setValue(t[e]),e++;for(let n of this.__parts)n!==void 0&&n.commit()}_clone(){let t=Sn?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),e=[],n=this.template.parts,i=document.createTreeWalker(t,133,null,!1),l=0,d=0,v,P=i.nextNode();for(;l<n.length;){if(v=n[l],!Oe(v)){this.__parts.push(void 0),l++;continue}for(;d<v.index;)d++,P.nodeName==="TEMPLATE"&&(e.push(P),i.currentNode=P.content),(P=i.nextNode())===null&&(i.currentNode=e.pop(),P=i.nextNode());if(v.type==="node"){let B=this.processor.handleTextExpression(this.options);B.insertAfterNode(P.previousSibling),this.__parts.push(B)}else this.__parts.push(...this.processor.handleAttributeExpressions(P,v.name,v.strings,this.options));l++}return Sn&&(document.adoptNode(t),customElements.upgrade(t)),t}};var Xn=window.trustedTypes&&trustedTypes.createPolicy("lit-html",{createHTML:m=>m}),Ai=` ${St} `,qt=class{constructor(t,e,n,i){this.strings=t,this.values=e,this.type=n,this.processor=i}getHTML(){let t=this.strings.length-1,e="",n=!1;for(let i=0;i<t;i++){let l=this.strings[i],d=l.lastIndexOf("<!--");n=(d>-1||n)&&l.indexOf("-->",d+1)===-1;let v=Je.exec(l);v===null?e+=l+(n?Ai:kn):e+=l.substr(0,v.index)+v[1]+v[2]+Ee+v[3]+St}return e+=this.strings[t],e}getTemplateElement(){let t=document.createElement("template"),e=this.getHTML();return Xn!==void 0&&(e=Xn.createHTML(e)),t.innerHTML=e,t}};var nn=m=>m===null||!(typeof m=="object"||typeof m=="function"),tn=m=>Array.isArray(m)||!!(m&&m[Symbol.iterator]),Pe=class{constructor(t,e,n){this.dirty=!0,this.element=t,this.name=e,this.strings=n,this.parts=[];for(let i=0;i<n.length-1;i++)this.parts[i]=this._createPart()}_createPart(){return new Ue(this)}_getValue(){let t=this.strings,e=t.length-1,n=this.parts;if(e===1&&t[0]===""&&t[1]===""){let l=n[0].value;if(typeof l=="symbol")return String(l);if(typeof l=="string"||!tn(l))return l}let i="";for(let l=0;l<e;l++){i+=t[l];let d=n[l];if(d!==void 0){let v=d.value;if(nn(v)||!tn(v))i+=typeof v=="string"?v:String(v);else for(let P of v)i+=typeof P=="string"?P:String(P)}}return i+=t[e],i}commit(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}},Ue=class{constructor(t){this.value=void 0,this.committer=t}setValue(t){t!==yt&&(!nn(t)||t!==this.value)&&(this.value=t,_e(t)||(this.committer.dirty=!0))}commit(){for(;_e(this.value);){let t=this.value;this.value=yt,t(this)}this.value!==yt&&this.committer.commit()}},ge=class m{constructor(t){this.value=void 0,this.__pendingValue=void 0,this.options=t}appendInto(t){this.startNode=t.appendChild(Ut()),this.endNode=t.appendChild(Ut())}insertAfterNode(t){this.startNode=t,this.endNode=t.nextSibling}appendIntoPart(t){t.__insert(this.startNode=Ut()),t.__insert(this.endNode=Ut())}insertAfterPart(t){t.__insert(this.startNode=Ut()),this.endNode=t.endNode,t.endNode=this.startNode}setValue(t){this.__pendingValue=t}commit(){if(this.startNode.parentNode===null)return;for(;_e(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=yt,e(this)}let t=this.__pendingValue;t!==yt&&(nn(t)?t!==this.value&&this.__commitText(t):t instanceof qt?this.__commitTemplateResult(t):t instanceof Node?this.__commitNode(t):tn(t)?this.__commitIterable(t):t===Ze?(this.value=Ze,this.clear()):this.__commitText(t))}__insert(t){this.endNode.parentNode.insertBefore(t,this.endNode)}__commitNode(t){this.value!==t&&(this.clear(),this.__insert(t),this.value=t)}__commitText(t){let e=this.startNode.nextSibling;t=t??"";let n=typeof t=="string"?t:String(t);e===this.endNode.previousSibling&&e.nodeType===3?e.data=n:this.__commitNode(document.createTextNode(n)),this.value=t}__commitTemplateResult(t){let e=this.options.templateFactory(t);if(this.value instanceof ne&&this.value.template===e)this.value.update(t.values);else{let n=new ne(e,t.processor,this.options),i=n._clone();n.update(t.values),this.__commitNode(i),this.value=n}}__commitIterable(t){Array.isArray(this.value)||(this.value=[],this.clear());let e=this.value,n=0,i;for(let l of t)i=e[n],i===void 0&&(i=new m(this.options),e.push(i),n===0?i.appendIntoPart(this):i.insertAfterPart(e[n-1])),i.setValue(l),i.commit(),n++;n<e.length&&(e.length=n,this.clear(i&&i.endNode))}clear(t=this.startNode){pe(this.startNode.parentNode,t.nextSibling,this.endNode)}},De=class{constructor(t,e,n){if(this.value=void 0,this.__pendingValue=void 0,n.length!==2||n[0]!==""||n[1]!=="")throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=e,this.strings=n}setValue(t){this.__pendingValue=t}commit(){for(;_e(this.__pendingValue);){let e=this.__pendingValue;this.__pendingValue=yt,e(this)}if(this.__pendingValue===yt)return;let t=!!this.__pendingValue;this.value!==t&&(t?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name),this.value=t),this.__pendingValue=yt}},Fe=class extends Pe{constructor(t,e,n){super(t,e,n),this.single=n.length===2&&n[0]===""&&n[1]===""}_createPart(){return new en(this)}_getValue(){return this.single?this.parts[0].value:super._getValue()}commit(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}},en=class extends Ue{},Qn=!1;(()=>{try{let m={get capture(){return Qn=!0,!1}};window.addEventListener("test",m,m),window.removeEventListener("test",m,m)}catch{}})();var Be=class{constructor(t,e,n){this.value=void 0,this.__pendingValue=void 0,this.element=t,this.eventName=e,this.eventContext=n,this.__boundHandleEvent=i=>this.handleEvent(i)}setValue(t){this.__pendingValue=t}commit(){for(;_e(this.__pendingValue);){let l=this.__pendingValue;this.__pendingValue=yt,l(this)}if(this.__pendingValue===yt)return;let t=this.__pendingValue,e=this.value,n=t==null||e!=null&&(t.capture!==e.capture||t.once!==e.once||t.passive!==e.passive),i=t!=null&&(e==null||n);n&&this.element.removeEventListener(this.eventName,this.__boundHandleEvent,this.__options),i&&(this.__options=Ci(t),this.element.addEventListener(this.eventName,this.__boundHandleEvent,this.__options)),this.value=t,this.__pendingValue=yt}handleEvent(t){typeof this.value=="function"?this.value.call(this.eventContext||this.element,t):this.value.handleEvent(t)}},Ci=m=>m&&(Qn?{capture:m.capture,passive:m.passive,once:m.once}:m.capture);function Tn(m){let t=me.get(m.type);t===void 0&&(t={stringsArray:new WeakMap,keyString:new Map},me.set(m.type,t));let e=t.stringsArray.get(m.strings);if(e!==void 0)return e;let n=m.strings.join(St);return e=t.keyString.get(n),e===void 0&&(e=new fe(m,m.getTemplateElement()),t.keyString.set(n,e)),t.stringsArray.set(m.strings,e),e}var me=new Map;var ie=new WeakMap,An=(m,t,e)=>{let n=ie.get(t);n===void 0&&(pe(t,t.firstChild),ie.set(t,n=new ge(Object.assign({templateFactory:Tn},e))),n.appendInto(t)),n.setValue(m),n.commit()};var sn=class{handleAttributeExpressions(t,e,n,i){let l=e[0];return l==="."?new Fe(t,e.slice(1),n).parts:l==="@"?[new Be(t,e.slice(1),i.eventContext)]:l==="?"?[new De(t,e.slice(1),n)]:new Pe(t,e,n).parts}handleTextExpression(t){return new ge(t)}},Cn=new sn;typeof window<"u"&&(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.4.1");var S=(m,...t)=>new qt(m,t,"html",Cn);var Zn=(m,t)=>`${m}--${t}`,rn=!0;typeof window.ShadyCSS>"u"?rn=!1:typeof window.ShadyCSS.prepareTemplateDom>"u"&&(console.warn("Incompatible ShadyCSS version detected. Please update to at least @webcomponents/webcomponentsjs@2.0.2 and @webcomponents/shadycss@1.3.1."),rn=!1);var Mi=m=>t=>{let e=Zn(t.type,m),n=me.get(e);n===void 0&&(n={stringsArray:new WeakMap,keyString:new Map},me.set(e,n));let i=n.stringsArray.get(t.strings);if(i!==void 0)return i;let l=t.strings.join(St);if(i=n.keyString.get(l),i===void 0){let d=t.getTemplateElement();rn&&window.ShadyCSS.prepareTemplateDom(d,m),i=new fe(t,d),n.keyString.set(l,i)}return n.stringsArray.set(t.strings,i),i},Ri=["html","svg"],$i=m=>{Ri.forEach(t=>{let e=me.get(Zn(t,m));e!==void 0&&e.keyString.forEach(n=>{let{element:{content:i}}=n,l=new Set;Array.from(i.querySelectorAll("style")).forEach(d=>{l.add(d)}),Pn(n,l)})})},ti=new Set,Ni=(m,t,e)=>{ti.add(m);let n=e?e.element:document.createElement("template"),i=t.querySelectorAll("style"),{length:l}=i;if(l===0){window.ShadyCSS.prepareTemplateStyles(n,m);return}let d=document.createElement("style");for(let B=0;B<l;B++){let et=i[B];et.parentNode.removeChild(et),d.textContent+=et.textContent}$i(m);let v=n.content;e?Yn(e,d,v.firstChild):v.insertBefore(d,v.firstChild),window.ShadyCSS.prepareTemplateStyles(n,m);let P=v.querySelector("style");if(window.ShadyCSS.nativeShadow&&P!==null)t.insertBefore(P.cloneNode(!0),t.firstChild);else if(e){v.insertBefore(d,v.firstChild);let B=new Set;B.add(d),Pn(e,B)}},ei=(m,t,e)=>{if(!e||typeof e!="object"||!e.scopeName)throw new Error("The `scopeName` option is required.");let n=e.scopeName,i=ie.has(t),l=rn&&t.nodeType===11&&!!t.host,d=l&&!ti.has(n),v=d?document.createDocumentFragment():t;if(An(m,v,Object.assign({templateFactory:Mi(n)},e)),d){let P=ie.get(v);ie.delete(v);let B=P.value instanceof ne?P.value.template:void 0;Ni(n,v,B),pe(t,t.firstChild),t.appendChild(v),ie.set(t,P)}!i&&l&&window.ShadyCSS.styleElement(t.host)};var ni;window.JSCompiler_renameProperty=(m,t)=>m;var On={toAttribute(m,t){switch(t){case Boolean:return m?"":null;case Object:case Array:return m==null?m:JSON.stringify(m)}return m},fromAttribute(m,t){switch(t){case Boolean:return m!==null;case Number:return m===null?null:Number(m);case Object:case Array:return JSON.parse(m)}return m}},ii=(m,t)=>t!==m&&(t===t||m===m),In={attribute:!0,type:String,converter:On,reflect:!1,hasChanged:ii},Mn=1,Rn=4,$n=8,Nn=16,Ln="finalized",Te=class extends HTMLElement{constructor(){super(),this.initialize()}static get observedAttributes(){this.finalize();let t=[];return this._classProperties.forEach((e,n)=>{let i=this._attributeNameForProperty(n,e);i!==void 0&&(this._attributeToPropertyMap.set(i,n),t.push(i))}),t}static _ensureClassProperties(){if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;let t=Object.getPrototypeOf(this)._classProperties;t!==void 0&&t.forEach((e,n)=>this._classProperties.set(n,e))}}static createProperty(t,e=In){if(this._ensureClassProperties(),this._classProperties.set(t,e),e.noAccessor||this.prototype.hasOwnProperty(t))return;let n=typeof t=="symbol"?Symbol():`__${t}`,i=this.getPropertyDescriptor(t,n,e);i!==void 0&&Object.defineProperty(this.prototype,t,i)}static getPropertyDescriptor(t,e,n){return{get(){return this[e]},set(i){let l=this[t];this[e]=i,this.requestUpdateInternal(t,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this._classProperties&&this._classProperties.get(t)||In}static finalize(){let t=Object.getPrototypeOf(this);if(t.hasOwnProperty(Ln)||t.finalize(),this[Ln]=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){let e=this.properties,n=[...Object.getOwnPropertyNames(e),...typeof Object.getOwnPropertySymbols=="function"?Object.getOwnPropertySymbols(e):[]];for(let i of n)this.createProperty(i,e[i])}}static _attributeNameForProperty(t,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}static _valueHasChanged(t,e,n=ii){return n(t,e)}static _propertyValueFromAttribute(t,e){let n=e.type,i=e.converter||On,l=typeof i=="function"?i:i.fromAttribute;return l?l(t,n):t}static _propertyValueToAttribute(t,e){if(e.reflect===void 0)return;let n=e.type,i=e.converter;return(i&&i.toAttribute||On.toAttribute)(t,n)}initialize(){this._updateState=0,this._updatePromise=new Promise(t=>this._enableUpdatingResolver=t),this._changedProperties=new Map,this._saveInstanceProperties(),this.requestUpdateInternal()}_saveInstanceProperties(){this.constructor._classProperties.forEach((t,e)=>{if(this.hasOwnProperty(e)){let n=this[e];delete this[e],this._instanceProperties||(this._instanceProperties=new Map),this._instanceProperties.set(e,n)}})}_applyInstanceProperties(){this._instanceProperties.forEach((t,e)=>this[e]=t),this._instanceProperties=void 0}connectedCallback(){this.enableUpdating()}enableUpdating(){this._enableUpdatingResolver!==void 0&&(this._enableUpdatingResolver(),this._enableUpdatingResolver=void 0)}disconnectedCallback(){}attributeChangedCallback(t,e,n){e!==n&&this._attributeToProperty(t,n)}_propertyToAttribute(t,e,n=In){let i=this.constructor,l=i._attributeNameForProperty(t,n);if(l!==void 0){let d=i._propertyValueToAttribute(e,n);if(d===void 0)return;this._updateState=this._updateState|$n,d==null?this.removeAttribute(l):this.setAttribute(l,d),this._updateState=this._updateState&~$n}}_attributeToProperty(t,e){if(this._updateState&$n)return;let n=this.constructor,i=n._attributeToPropertyMap.get(t);if(i!==void 0){let l=n.getPropertyOptions(i);this._updateState=this._updateState|Nn,this[i]=n._propertyValueFromAttribute(e,l),this._updateState=this._updateState&~Nn}}requestUpdateInternal(t,e,n){let i=!0;if(t!==void 0){let l=this.constructor;n=n||l.getPropertyOptions(t),l._valueHasChanged(this[t],e,n.hasChanged)?(this._changedProperties.has(t)||this._changedProperties.set(t,e),n.reflect===!0&&!(this._updateState&Nn)&&(this._reflectingProperties===void 0&&(this._reflectingProperties=new Map),this._reflectingProperties.set(t,n))):i=!1}!this._hasRequestedUpdate&&i&&(this._updatePromise=this._enqueueUpdate())}requestUpdate(t,e){return this.requestUpdateInternal(t,e),this.updateComplete}async _enqueueUpdate(){this._updateState=this._updateState|Rn;try{await this._updatePromise}catch{}let t=this.performUpdate();return t!=null&&await t,!this._hasRequestedUpdate}get _hasRequestedUpdate(){return this._updateState&Rn}get hasUpdated(){return this._updateState&Mn}performUpdate(){if(!this._hasRequestedUpdate)return;this._instanceProperties&&this._applyInstanceProperties();let t=!1,e=this._changedProperties;try{t=this.shouldUpdate(e),t?this.update(e):this._markUpdated()}catch(n){throw t=!1,this._markUpdated(),n}t&&(this._updateState&Mn||(this._updateState=this._updateState|Mn,this.firstUpdated(e)),this.updated(e))}_markUpdated(){this._changedProperties=new Map,this._updateState=this._updateState&~Rn}get updateComplete(){return this._getUpdateComplete()}_getUpdateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._updatePromise}shouldUpdate(t){return!0}update(t){this._reflectingProperties!==void 0&&this._reflectingProperties.size>0&&(this._reflectingProperties.forEach((e,n)=>this._propertyToAttribute(n,this[n],e)),this._reflectingProperties=void 0),this._markUpdated()}updated(t){}firstUpdated(t){}};ni=Ln;Te[ni]=!0;var si=Element.prototype,Ns=si.msMatchesSelector||si.webkitMatchesSelector;var on=window.ShadowRoot&&(window.ShadyCSS===void 0||window.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Un=Symbol(),je=class{constructor(t,e){if(e!==Un)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}get styleSheet(){return this._styleSheet===void 0&&(on?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}toString(){return this.cssText}},ri=m=>new je(String(m),Un),Oi=m=>{if(m instanceof je)return m.cssText;if(typeof m=="number")return m;throw new Error(`Value passed to 'css' function must be a 'css' function result: ${m}. Use 'unsafeCSS' to pass non-literal values, but
            take care to ensure page security.`)},oi=(m,...t)=>{let e=t.reduce((n,i,l)=>n+Oi(i)+m[l+1],m[0]);return new je(e,Un)};(window.litElementVersions||(window.litElementVersions=[])).push("2.5.1");var ai={},ye=class extends Te{static getStyles(){return this.styles}static _getUniqueStyles(){if(this.hasOwnProperty(JSCompiler_renameProperty("_styles",this)))return;let t=this.getStyles();if(Array.isArray(t)){let e=(l,d)=>l.reduceRight((v,P)=>Array.isArray(P)?e(P,v):(v.add(P),v),d),n=e(t,new Set),i=[];n.forEach(l=>i.unshift(l)),this._styles=i}else this._styles=t===void 0?[]:[t];this._styles=this._styles.map(e=>{if(e instanceof CSSStyleSheet&&!on){let n=Array.prototype.slice.call(e.cssRules).reduce((i,l)=>i+l.cssText,"");return ri(n)}return e})}initialize(){super.initialize(),this.constructor._getUniqueStyles(),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}createRenderRoot(){return this.attachShadow(this.constructor.shadowRootOptions)}adoptStyles(){let t=this.constructor._styles;t.length!==0&&(window.ShadyCSS!==void 0&&!window.ShadyCSS.nativeShadow?window.ShadyCSS.ScopingShim.prepareAdoptedCssText(t.map(e=>e.cssText),this.localName):on?this.renderRoot.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet):this._needsShimAdoptedStyleSheets=!0)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&window.ShadyCSS!==void 0&&window.ShadyCSS.styleElement(this)}update(t){let e=this.render();super.update(t),e!==ai&&this.constructor.render(e,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(n=>{let i=document.createElement("style");i.textContent=n.cssText,this.renderRoot.appendChild(i)}))}render(){return ai}};ye.finalized=!0;ye.render=ei;ye.shadowRootOptions={mode:"open"};var U=(()=>{function Vt(s,f){let p=[],o=0;for(;o<s.length;){if(!s[o]){o++;continue}let h=o,_=o+1;for(;_<s.length&&_-h<=f+1;)s[_]&&(h=_),_++;p.push([o,h]),o=h+1}return p}function un(s,f,p){let o=0;for(let x of s)x&&o++;if(!(p>0)||o*2<s.length)return null;let h=Vt(s,3).filter(x=>(x[1]-x[0]+1)*p>=60),_=[];for(let x=0;x+1<h.length;x++){let E=h[x],M=h[x+1],$=f+(E[1]+1)*p,C=f+M[0]*p,N=0;for(let G=E[1]+1;G<M[0];G++)s[G]&&N++;C-$>=150&&C-$<=800&&N*2<M[0]-E[1]-1&&_.push([$,C])}return _}function Ht(s,f,p){let o=new Array(s.length).fill(!1);for(let h=0;h<s.length;h++){if(!p[h])continue;let _=[];for(let x=Math.max(0,h-2);x<=Math.min(s.length-1,h+2);x++)p[x]&&_.push(s[x]);_.sort((x,E)=>x-E),o[h]=_[_.length>>1]<.5*f}return o}function be(s){let f=new Array(s.length).fill(!1);for(let p of Vt(s,0))if(p[1]-p[0]+1>=5)for(let o=p[0];o<=p[1];o++)f[o]=!0;return f}function Ae(s,f,p,o,h){let _=be(s),x=(N,G)=>{if(N<0||G>_.length)return!1;let Y=0;for(let Zt=N;Zt<G;Zt++)_[Zt]||Y++;return Y>=8},E=N=>{let G=(N[1]+1-N[0])*f;return x(N[0]-15,N[0])&&x(N[1]+1,N[1]+1+15)&&G>=150&&G<=1200},M=Vt(_,7);if(!p||!o)return M.filter(E);let $=h?M.filter(N=>N[1]-N[0]+1>=10):M,C=[];for(let N of pn($,p,o,f)){let G=$.filter(Y=>Y[0]>=N[0]&&Y[1]<=N[1]);if(E(N)&&(!h||G.length===1||G.some(E)))C.push(N);else for(let Y of G)E(Y)&&C.push([Y[0],Y[1]])}return C}function pn(s,f,p,o){let h=[];for(let _ of s){let x=h[h.length-1];x&&(_[1]+1-x[0])*o<=1200&&fn(x[1]+1,_[0],f,p)?x[1]=_[1]:h.push([_[0],_[1]])}return h}function fn(s,f,p,o){let h=0;for(let _=s;_<f;_++)(p[_]||o[_])&&h++;return f-s<=29&&h>=f-s-7&&ze(p,s,f)<=10&&ze(o,s,f)<=12}function ze(s,f,p){let o=0,h=0;for(let _=f;_<p;_++)o=s[_]?o+1:0,h=Math.max(h,o);return h}function qe(s,f,p,o){let h=s,_=o?s.map((C,N)=>!C&&o[N]):null,x=o?s.map((C,N)=>C&&!o[N]):null,E=Ae(h,p,x,_,!0);if(o){h=new Array(s.length).fill(!1);let C=new Array(s.length).fill(!1);for(let N of E)for(let G=N[0];G<=N[1];G++)h[G]=s[G]&&o[G],C[G]=s[G]&&!o[G];E=Ae(h,p,C,_)}let M=be(h),$=o?We(s,o,E,f,p):[];return E.map(C=>{let N=Vt(M.slice(C[0],C[1]+1),0),G=Ge(o?Ve(N,C[0],s,o):N);return[f+(C[0]+G[0])*p,f+(C[0]+G[1]+1)*p]}).concat($)}function Ge(s){let f=0,p=s.length-1;for(;p>f&&s[p][1]-s[p][0]+1<10;)p--;for(;f<p&&s[f][1]-s[f][0]+1<10;)f++;return[s[f][0],s[p][1]]}function Ve(s,f,p,o){let h=[];for(let _ of s){let x=h[h.length-1];x&&!He(f+x[1]+1,f+_[0],p,o)?x[1]=_[1]:h.push([_[0],_[1]])}return h}function He(s,f,p,o){let h=0;for(let _=s;_<f;_++)if(!p[_]&&!o[_]||(h=o[_]?0:h+1,h>=5))return!0;return!1}function We(s,f,p,o,h){let _=be(s),x=(M,$)=>{if(M<0||$>_.length)return!1;let C=0;for(let N=M;N<$;N++)_[N]||C++;return C>=12},E=[];for(let M of Ae(f,h)){if(p.some(Y=>Y[0]<=M[1]&&M[0]<=Y[1]))continue;let $=0;for(let Y=M[0];Y<=M[1];Y++)s[Y]&&$++;if($<.5*(M[1]-M[0]+1))continue;let C=-1,N=-1;for(let Y=M[0];Y<=M[1];Y++)_[Y]&&(C<0&&(C=Y),N=Y+1);if(C<0||(N-C)*h<150||!x(C-15,C)||!x(N,N+15))continue;let G=Ge(Ve(Vt(_.slice(M[0],M[1]+1),0),M[0],s,f));E.push([o+(M[0]+G[0])*h,o+(M[0]+G[1]+1)*h])}return E}function _n(s,f){if(s===null)return f||[];if(f===null)return s;let p=[];for(let o of s)for(let h of f){let _=Math.max(o[0],h[0]),x=Math.min(o[1],h[1]);x-_<60||p.push([Math.abs(o[0]-h[0])<=90?h[0]:_,Math.abs(o[1]-h[1])<=90?h[1]:x])}return p}function gn(s,f,p){let o=Math.floor(f*.22),h=Math.floor(p*.22),_=o-1,x=h-1,E=_*x,M=[[0,0],[f-o,0],[0,p-h],[f-o,p-h]],$=M.map(()=>new Uint8Array(E>0?s*E:0)),C=new Array(s).fill(!1),N=-1;function G(I,J){if(!(E<=0||I<0||I>=s||J.length<f*p)){for(let K=0;K<M.length;K++){let st=M[K][0],Z=M[K][1],ot=$[K],it=I*E;for(let tt=0;tt<x;tt++){let rt=(Z+tt)*f+st;for(let Lt=0;Lt<_;Lt++){let ee=J[rt];ot[it++]=Math.min(255,Math.abs(J[rt+1]-ee)+Math.abs(J[rt+f]-ee)),rt++}}}C[I]=!0}}function Y(I,J,K){let st=$[I],Z=new Uint8Array(E);for(let rt=0;rt<E;rt++){K.fill(0);for(let yn of J)K[st[yn*E+rt]]++;let Lt=0,ee=0;for(;Lt+K[ee]<=J.length>>1;)Lt+=K[ee++];Z[rt]=ee}let ot=Math.max(1,Array.from(Z).sort((rt,Lt)=>rt-Lt)[Math.floor(E*.92)]),it=[],tt=0;for(let rt=0;rt<E;rt++)Z[rt]>=ot&&(it.push(rt),tt+=Z[rt]);return it.length===0?null:{corner:I,median:Z,mask:it,strength:tt/it.length,whole:tt}}function Zt(I,J,K,st){let Z=null;for(let ot=I;ot<J;ot++){let it=Y(ot,K,st);it!==null&&(Z===null||it.strength>Z.strength)&&(Z=it)}return Z}function jt(I,J){let K=$[I.corner],st=new Float64Array(s),Z=[];for(let ot of J){let it=ot*E,tt=0;for(let rt of I.mask)tt+=Math.min(K[it+rt],I.median[rt]);st[ot]=tt/I.whole,Z.push(st[ot])}return Z.sort((ot,it)=>ot-it),I.score=st,I.usual=Z[Z.length>>1],I}function zt(){let I=[];for(let tt=0;tt<s;tt++)C[tt]&&I.push(tt);if(E<=0||I.length<30)return null;let J=new Int32Array(256),K=tt=>tt!==null&&tt.strength>=25?tt:null,st=tt=>tt!==null&&tt.strength>=30?tt:null,Z=Zt(2,$.length,I,J),ot=N<0?K(Zt(0,2,I,J)):N<2?Y(N,I,J):null,it=ot!==null?ot:N<0?K(Z):Y(N,I,J);return it===null?null:(N=it.corner,jt(it,I),it.lower=ot!==null&&st(Z)!==null?jt(Z,I):null,it)}function te(I){let J=M[I.corner][0],K=M[I.corner][1];return{width:f,points:I.mask.map(st=>(K+Math.floor(st/_))*f+J+st%_),pattern:I.mask.map(st=>I.median[st]),whole:I.whole,usual:I.usual,strength:I.strength,lower:I.lower?te(I.lower):null,channel:I.corner<2}}function $e(){let I=zt();return I===null?null:te(I)}function he(){let I=zt();return I===null?null:Ht(I.score,I.usual,C)}function W(){let I=zt();if(I===null)return null;let J=Ht(I.score,I.usual,C),K=I.lower;return{strong:Jt(te(I)),each:C.map((st,Z)=>st?[I.score[Z]/I.usual,K?K.score[Z]/K.usual:null,J[Z]]:null)}}return{add:G,logo:$e,gone:he,pictures:W,breaks:(I,J)=>{let K=zt();if(K===null)return null;let st=K.lower?Ht(K.lower.score,K.lower.usual,C):null;return qe(Ht(K.score,K.usual,C),I,J,st)}}}function mn(s){return s.lower?Object.assign({},s,{lower:null}):s}function Ce(s,f,p){let o=0;for(let h of f)ut(s,h)>=.5*s.usual&&o++;return o>=p*f.length}function ut(s,f){let p=0;for(let o=0;o<s.points.length;o++){let h=s.points[o],_=f[h];p+=Math.min(Math.abs(f[h+1]-_)+Math.abs(f[h+s.width]-_),s.pattern[o])}return p/s.whole}function It(s){let f=String(s).match(/[A-Za-z0-9+\/]{16,}={0,2}/g)||[];for(let p of f){let o;try{o=atob(p)}catch{continue}if(o.length<20||o.charCodeAt(0)!==252)continue;let h=_=>{if(_<0||_>=o.length)throw new RangeError("short");return o.charCodeAt(_)};try{if(h(13)===5&&!(h(18)&128))return(h(19)&128)!==0;for(let _=16;_+4<=o.length;_++){if(o.substr(_,4)!=="CUEI"||h(_-2)!==2)continue;let x=_+8;if(h(x)&128)continue;x++;let E=h(x);x++,E&128||(x+=1+6*h(x)),E&64&&(x+=5),x+=2+h(x+1);let M=h(x);if([34,48,50,52,54].indexOf(M)>=0)return!0;if([35,49,51,53,55].indexOf(M)>=0)return!1}}catch{return null}return null}return null}function H(s){let f=[];if(s.some(p=>p.signalled))for(let p of s)for(let o of p.marks){if(!o.opens)continue;let h=null;if(o.duration!==null)h=o.at+o.duration;else{let _=p.marks.filter(x=>x.at>o.at).map(x=>x.at);h=_.length>0?Math.min.apply(null,_):p.end}h!==null&&h>o.at&&f.push([o.at,h])}else{let p=o=>o.end-o.start;for(let o=1;o+1<s.length;o++){let h=s[o-1],_=s[o],x=s[o+1];if(h.end===null||_.end===null||x.end===null)continue;p(_)<10&&p(h)>=60&&p(h)<=420&&p(x)>=60&&p(x)<=420&&f.push([h.start,x.end])}if(f.length>0)for(let o=1;o+1<s.length;o++){let h=s[o-1],_=s[o],x=s[o+1];if(h.end===null||_.end===null)continue;p(_)>=60&&p(_)<=420&&p(h)>420&&(x.end===null||p(x)>420)&&f.push([_.start,_.end])}}return Wt(f,10)}function Wt(s,f){let p=[];for(let o of s.slice().sort((h,_)=>h[0]-_[0])){let h=p[p.length-1];h&&o[0]-h[1]<=f?h[1]=Math.max(h[1],o[1]):p.push([o[0],o[1]])}return p}let Kt={270:{tiny:120,mean:40,key:4e3},540:{tiny:172,mean:86,key:8e3},1080:{tiny:430,mean:172,key:12e3}},Bt=Object.assign({432:{tiny:190,mean:76,key:6e3},720:{tiny:270,mean:135,key:12e3}},Kt),_t=10,se=20,Mt=.2,xt=6,Yt=90,Ke=60,kt=100,Et=3,Ye=.25,Xt=.7,Pt=5,Ie=40,re=2,oe=24,Rt=2,Me=.4,nt=32,ae=24,ve=65536,le=1e4;function xe(s,f){return String.fromCharCode(s[f+4],s[f+5],s[f+6],s[f+7])}function we(s){let f=new DataView(s.buffer,s.byteOffset,s.byteLength),p=0;for(;s.length-p>=8;){let o=f.getUint32(p);if(o<8||p+o>ve)return null;if(xe(s,p)==="moof")return p+o;p+=o}return null}function dt(s,f,p,o){let h=[],_=p;for(;o-_>=8;){let x=f.getUint32(_);if(x<8||x>o-_)break;h.push({type:xe(s,_),from:_+8,to:_+x}),_+=x}return h}function Tt(s){let f=we(s);if(f===null||f>s.length)return null;let p=new DataView(s.buffer,s.byteOffset,s.byteLength),o=dt(s,p,0,f).pop();if(!o||o.type!=="moof")return null;let h=dt(s,p,o.from,o.to).filter(E=>E.type==="traf")[0];if(!h)return null;let _=[],x=-1;for(let E of dt(s,p,h.from,h.to)){if(E.type!=="tfhd"&&E.type!=="trun")continue;let M=E.from;if(E.to-M<8)return null;let $=p.getUint32(M)&16777215;if(E.type==="tfhd"){let C=M+8;if($&1&&(C+=8),$&2&&(C+=4),$&8&&(C+=4),$&16){if(C+4>E.to)return null;x=p.getUint32(C)}}else{let C=p.getUint32(M+4),N=(($&256?1:0)+($&512?1:0)+($&1024?1:0)+($&2048?1:0))*4,G=M+8+($&1?4:0)+($&4?4:0);if(C>le||G+C*N>E.to||!($&512)&&x<0)return null;for(let Y=0;Y<C;Y++)_.push($&512?p.getUint32(G+($&256?4:0)):x),G+=N}}return _}function wt(s,f,p,o){let h=[],_=0,x=0;for(let E=0;E<s.length;E++){let M=s[E];if(M>=0&&M<o.tiny){_++,x+=M;continue}_>=_t&&_<=se&&x<=o.mean*_&&M>o.key&&h.push(f+E*p),_=0,x=0}return h}function Se(s){let f=[];for(let o of s.slice().sort((h,_)=>h-_)){let h=f[f.length-1];h&&o-h[h.length-1]<=Mt||(h&&o-h[h.length-1]<=Ke?h.push(o):f.push([o]))}let p=[];for(let o=0;o<f.length;o++){let h=f[o],_=f[o+1],x=p[p.length-1];x&&!(x.length>=Et&&h[0]-x[x.length-1]<=kt)&&(x=null),x&&h.length>=Et?x.push(...h):x&&_&&_.length>=Et&&_[0]-h[h.length-1]<=kt?(x.push(...h,..._),o++):p.push(h)}return p.filter(o=>o.length>=xt&&o[o.length-1]-o[0]>=Yt).map(o=>Object.assign([o[1],o[o.length-2]],{first:o[0]}))}function Xe(s,f){let p=f.filter(o=>o[0]<s[1]&&o[1]>s[1])[0];return p?[s[0],p[1]]:s}function $t(s,f){let p=f.filter(o=>o.first!==void 0&&o[0]<s[1]&&o[1]>s[0]).map(o=>o.first);return p.length>0?Math.max(s[0],Math.min.apply(null,p)):s[0]}function ke(s,f){return f.filter(p=>p[0]<s[1]&&p[1]>s[1]).reduce((p,o)=>Math.max(p,o[1]),s[1])}function At(s,f,p){let o=p>0?f:f-Pt+1;if(o<0||o+Pt>s.length)return null;let h=s.slice(o,o+Pt);if(h.some(x=>x[1]===null))return null;let _=x=>x[2]===null||p>0&&x[2]<.5?x[1]:(x[1]+x[2])/2;return _(s[f])>=.5&&h.map(_).sort((x,E)=>x-E)[Pt>>1]>=Xt}function mt(s,f){let p=f.filter($=>$[1]!==null&&$[0]>=s[0]&&$[0]<=s[1]),o=p.filter($=>$[3]).map($=>$[0]-s[0]).concat([1/0])[0],h=null;for(let $=f.findIndex(C=>C[0]>=s[0])-1;$>=0;$--){let C=At(f,$,-1);if(C===null)break;if(C){h=f[$+1][0];break}}let _=null,x=f.findIndex($=>$[0]>s[0]),E=f.findIndex($=>$[0]>s[1]),M=E>0?At(f,E,1):null;for(;M===!1;)M=At(f,++E,1);if(M){let $=C=>C[2]===null?C[1]:Math.max(C[1],C[2]);for(;;){if(E-1>x&&f[E-1][1]!==null&&$(f[E-1])>=Me){E--;continue}let C=0;for(let N=2;N<=Rt+1&&C===0;N++)E-N>x&&f.slice(E-N,E).every(G=>G[1]!==null)&&$(f[E-N])>=.5&&(C=N);if(C===0)break;E-=C}f[E-1][1]!==null&&(_=f[E-1][0])}return{from:h,to:_,gone:p.filter($=>$[3]).length/Math.max(1,p.length),seen:p.length,away:o}}function Nt(s,f,p){let o=null,h=0;for(let _ of s)_[0]<f||_[0]>p||_[1]===null||(_[3]?o=null:(o===null&&(o=_[0]),h=Math.max(h,_[0]-o)));return h}function ce(s,f,p,o,h,_){let x=[];for(let E of s){let M=_&&p!==null?mt(E,p):null,$=M===null?null:h&&M.from!==null?M.from:E[0],C=M===null?null:Qt(M,o,h);M!==null&&Ot(M)&&C!==null&&C>$?Nt(p,$,C)<=nt&&x.push(Object.assign([E[0],E[1]],{first:E.first,from:$,to:C})):f.some(N=>N[0]<=E[0]&&E[1]<=N[1])&&x.push(E)}return x}function Re(s,f,p,o){if(!o)return s;let h=mt(s,f),_=Qt(h,p,!1);return _===null||!Ot(h)||_<=s[0]?s:Nt(f,s[0],_)<=nt?Object.assign([s[0],_],{first:s.first,placed:!0}):null}function Ct(s,f,p){if(!p)return null;let o=mt(Object.assign([s,s],{first:s}),f).to;return o!==null&&o-ae>s?o-ae:null}function Ot(s){return s.seen>0&&s.gone>=Ye&&s.away<=oe}function Qt(s,f,p){return s.to===null?null:s.to-(p?0:re*f)}function Jt(s){return s.channel&&s.strength>=Ie}function de(s,f){let p=[],o=[];for(let h of s.concat([[1/0,null,null,!1]])){if(h[1]!==null&&h[3]){o.push(h[0]);continue}o.length>=f&&p.push([o[0],o[o.length-1]]),o=[]}return p}return{runs:Vt,captionBreaks:un,gone:Ht,solid:be,logoBreaks:qe,combine:_n,track:gn,score:ut,alone:mn,seenIn:Ce,opens:It,markedBreaks:H,merge:Wt,moofEnd:we,frameSizes:Tt,separatorEnds:wt,separatedBreaks:Se,reachSeparated:Xe,offeredFrom:$t,askedEnd:ke,placed:mt,recordingSeparated:ce,livePlaced:Re,tail:Ct,away:de,BLACKS:Kt,PLAYED:Bt,SEP_WIDE_GAP_S:kt,BRIDGE:7,AROUND:15,LOGO_MAX_S:1200}})();function li(m){let bt=U.LOGO_MAX_S+160,vt=bt+120,ft=3,ln=4096,Dt=Math.min.apply(null,Object.keys(U.BLACKS).map(Number)),cn=6,dn=2,Ft=480,Fn=20,hn=8,Vt=20,un=64,Ht=5,be=1,Ae=8,pn=60,fn=4,ze=3e4,qe=4e3,Ge=60,Ve=U.LOGO_MAX_S,He=150,We=1e4,_n=5*60*1e3,gn=10,mn=2,Ce=2e4,ut=240,It=135,H=0,Wt=null,Kt=!1,Bt=null,_t=null,se=[],Mt=[],xt="none",Yt=null,Ke=null,kt=!1,Et=!1,Ye=0,Xt=new Map,Pt=[],Ie=0,re="none",oe=[],Rt=null,Me=[],nt=null,ae="none",ve=-1/0,le=0,xe=new Map,we=null,dt=new Map,Tt=new Map,wt=new Map,Se=0,Xe=0,$t=null,ke=!1,At=null,mt=!1,Nt="none",ce=[],Re=0,Ct=new Map,Ot=new Map,Qt=[],Jt=0,de="",s=!1,f=[],p=[],o=-1/0,h=[],_=0,x=new Map,E=[],M=null,$=0,C=[],N=0;function G(r){let a=String(r).indexOf("?");return a<0?String(r):String(r).slice(0,a)}function Y(r,a){try{let u=r&&r.contentId,g=!!m.isLive(),c=u?G(u):null;Bt=u||null;let y=a&&a.live_thumbnails_url;_t=g&&typeof y=="string"&&y.indexOf("https://")===0?y.replace(/\/+$/,""):null;let w=a&&a.tail_thumbnails_url;Et=_t===null&&g&&typeof w=="string"&&w.indexOf("https://")===0,Et&&(_t=w.replace(/\/+$/,"")),mt=g&&!!(a&&a.separated_breaks===!0);let b=!g&&!!(a&&a.recording)&&c!==null;if(Ke=b?Zt(a.sheets):null,kt=(b||mt)&&a.placed_breaks===!0,c!==null&&c===Wt&&g===Kt){b&&/^error/.test(xt)&&(Yt={url:Bt,name:Wt,mine:H});return}H++,Wt=c,Kt=g,$t=null,ke=m.show(!1),se=[],Mt=[],xt=b?"waiting":"none",Pt=[],Ie=0,re="none",oe=[],Rt=null,Me=[],nt=null,ae="none",ve=-1/0,le=0,we=null,dt=new Map,Tt=new Map,wt=new Map,Nt=mt?"waiting":"none",ce=[],Re=0,Ct=new Map,Ot=new Map,Qt=[],Jt=0,de="",s=!1,f=[],p=[],o=-1/0,h=[],_=0,x=new Map,E=[],M=null,$=0,C=[],N=0,Yt=b?{url:Bt,name:Wt,mine:H}:null,Ye=0}catch{xt="error"}}function Zt(r){if(!r||typeof r!="object")return null;let{interval:a,first:u,last:g,across:c,urls:y}=r,w=b=>Number.isInteger(b)&&b>=0;return!(typeof a=="number"&&a>0&&a<=600)||!w(u)||!w(g)||u>g||!Number.isInteger(c)||c<1||c>100||!Array.isArray(y)||y.length===0||y.length>He||!y.every(b=>typeof b=="string"&&b.indexOf("https://")===0)?null:{interval:a,first:u,last:g,across:c,urls:y.slice()}}function jt(r,a,u){let g=new Array(r.length),c=0,y=async()=>{for(;c<r.length;){let b=c++;g[b]=await u(r[b],b)}},w=[];for(let b=0;b<Math.min(a,r.length);b++)w.push(y());return Promise.all(w).then(()=>g)}async function zt(r){let a=new AbortController,u=setTimeout(()=>a.abort(),Ce);try{let g=await fetch(r,{credentials:"omit",signal:a.signal});if(!g.ok)throw new Error("http "+g.status);return await g.text()}finally{clearTimeout(u)}}function te(r,a,u){return new Promise(g=>{let c=new Image,y=setTimeout(()=>{c.onload=null,c.onerror=null,g(null)},Ce);c.crossOrigin="anonymous",c.onload=()=>{clearTimeout(y);try{At===null&&(At=document.createElement("canvas")),(At.width!==a||At.height!==u)&&(At.width=a,At.height=u);let w=At.getContext("2d",{willReadFrequently:!0});w.drawImage(c,0,0,a,u),g(w.getImageData(0,0,a,u).data)}catch{g(null)}},c.onerror=()=>{clearTimeout(y),g(null)},c.src=r})}function $e(r,a,u){let g=new Uint8Array(ut*It),c=0;for(let y=0;y<It;y++){let w=(y*a+u)*4;for(let b=0;b<ut;b++)g[c++]=r[w]*77+r[w+1]*150+r[w+2]*29>>8,w+=4}return g}function he(r){let a=/^PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?$/.exec(r||"");return a?Number(a[1]||0)*3600+Number(a[2]||0)*60+Number(a[3]||0):NaN}function W(r,a){let u=[];for(let g=r.firstElementChild;g;g=g.nextElementSibling)g.localName===a&&u.push(g);return u}function I(r,a){let u=W(r,"BaseURL")[0];return u&&u.textContent?new URL(u.textContent.trim(),a).href:a}function J(r,a,u,g){let c=g||W(r,"Representation")[0];if(!c)return[];let y=W(r,"SegmentTemplate")[0]||W(c,"SegmentTemplate")[0],w=y&&y.getAttribute("media");if(!w)return[];let b=Number(y.getAttribute("timescale")||1),k=Number(y.getAttribute("presentationTimeOffset")||0),A=(O,L,D)=>O.replace(new RegExp("\\$"+L+"(?:%0(\\d+)d)?\\$","g"),(X,at)=>at?String(D).padStart(Number(at),"0"):String(D)),R=(O,L)=>new URL(A(A(w.split("$RepresentationID$").join(c.getAttribute("id")),"Time",O),"Number",L),a).href,j=[],V=W(y,"SegmentTimeline")[0];if(V){let O=0,L=Number(y.getAttribute("startNumber")||1),D=W(V,"S");for(let X=0;X<D.length;X++){let at=D[X];at.getAttribute("t")!==null&&(O=Number(at.getAttribute("t")));let gt=Number(at.getAttribute("d")),ue=Number(at.getAttribute("r")||0);if(!(gt>0))return[];if(ue<0){let Ne=X+1<D.length?D[X+1].getAttribute("t"):null,ki=Ne!==null?Number(Ne):u*b+k;ue=Math.ceil((ki-O)/gt)-1}if(!(ue>=0))return[];for(let Ne=0;Ne<=ue;Ne++)if(j.push({time:(O-k)/b,duration:gt/b,url:R(O,L)}),O+=gt,L++,j.length>We)return[]}return j}let T=Number(y.getAttribute("duration"))/b,F=Number(y.getAttribute("startNumber")||1);if(!(T>0))return[];let q=0;y.getAttribute("eptDelta")!==null?q=Number(y.getAttribute("eptDelta"))/b:q=(F-1)*T-k/b,q<0&&-q<T||(q=0);let Q=y.getAttribute("endNumber")!==null?Number(y.getAttribute("endNumber")):F+Math.ceil((u-q)/T)-1;if(!(Q>=F)||Q-F+1>We)return[];for(let O=F;O<=Q;O++)j.push({time:(O-F)*T+q,duration:T,url:R("",O)});return j}function K(r){for(let a of W(r,"AdaptationSet")){if(a.getAttribute("contentType")!=="video"&&!/^video\//.test(a.getAttribute("mimeType")||""))continue;let u=W(a,"Representation")[0],g=W(a,"SegmentTemplate")[0]||u&&W(u,"SegmentTemplate")[0];if(!g)continue;let c=Number(g.getAttribute("presentationTimeOffset")||0)/Number(g.getAttribute("timescale")||1);return c>0&&isFinite(c)?c:0}return 0}async function st(r,a){if(r.length===0)return null;let u=/<p\b[^>]*>([\s\S]*?)<\/p>/g,g=0,c=await jt(r,4,async y=>{if(a!==H)return!0;try{let w=await zt(y.url).catch(()=>zt(y.url)),b;for(u.lastIndex=0;(b=u.exec(w))!==null;)if(b[1].replace(/<[^>]+>/g,"").trim()!=="")return!0;return!1}catch{return g++,!0}});if(a!==H)throw new Error("superseded");if(g*20>c.length)throw new Error("captions unread");return U.captionBreaks(c,r[0].time,r[0].duration)}async function Z(r,a,u,g,c,y,w){if(r.length===0||r.length>He||u!==1||!(a>0))return null;let b=a,k=r[0].duration/b,A=U.track(r.length*b,ut,It),R=async L=>(await jt(L,1,async X=>{if(c!==H)return!1;let at=await te(r[X].url,a*ut,It);if(at===null&&c===H&&(at=await te(r[X].url,a*ut,It)),at===null)return!1;for(let gt=0;gt<b;gt++)y(X*b+gt)&&A.add(X*b+gt,$e(at,a*ut,gt*ut));return!0})).every(X=>X),j=r.map((L,D)=>D).filter(L=>Array.from({length:b},(D,X)=>L*b+X).some(y));if(!await R(w?j:j.filter(L=>L%2===0)))throw new Error("thumbnails unread");let V=A.gone();if(V===null)return null;let T=L=>{if(L<0||L>=r.length)return!1;for(let D=L*b;D<(L+1)*b;D++)if(V[D])return!0;return!1};if(!w&&!await R(j.filter(L=>L%2===1&&(T(L-1)||T(L+1)))))throw new Error("thumbnails unread");let F=A.pictures();if(F===null)return null;let q=[];F.each.forEach((L,D)=>{let X=r[0].time+D*k;X>=0&&X<=g&&q.push(L===null?[X,null,null,!1]:[X,L[0],L[1],L[2]])});let Q=Math.max(0,k-4);return{breaks:(A.breaks(r[0].time,k)||[]).map(L=>[L[0],L[1]-Q]).filter(L=>L[1]>L[0]),pictures:q,step:k,strong:F.strong}}async function ot(r,a,u){if(Xt.has(a)){let g=Xt.get(a);se=g.breaks,Mt=g.blacks===null?[]:tt(g),xt="known",g.blacks===null&&await it(g,u);return}xt="searching";try{let g=new DOMParser().parseFromString(await zt(r),"application/xml").documentElement,c=g?W(g,"Period"):[],y=g?he(g.getAttribute("mediaPresentationDuration")):NaN;if(g&&(g.getAttribute("type")==="dynamic"||!(y>0)))throw new Error("not whole yet");if(!g||c.length!==1){u===H&&(xt="not a recording");return}let w=I(c[0],I(g,r)),b=null,k=null,A=!1;for(let F of W(c[0],"AdaptationSet")){let q=W(F,"Representation")[0],Q=F.getAttribute("mimeType")||q&&q.getAttribute("mimeType")||"",O=F.getAttribute("contentType")||Q.split("/")[0];if(O==="text"&&b===null)b=await st(J(F,w,y),u);else if(O==="image"&&!A){A=!0;let L=W(F,"EssentialProperty").concat(q?W(q,"EssentialProperty"):[]).filter(X=>/thumbnail_tile$/.test(X.getAttribute("schemeIdUri")||""))[0],D=/^(\d+)x(\d+)$/.exec(L&&L.getAttribute("value")||"");D&&(k=await Z(J(F,w,y),Number(D[1]),Number(D[2]),y,u,()=>!0,kt))}if(u!==H)return}let R=A?null:Ke;if(R!==null){let F=K(c[0]),q=R.urls.map((Q,O)=>({time:O*R.across*R.interval-F,duration:R.across*R.interval,url:Q}));if(k=await Z(q,R.across,1,y,u,Q=>Q>=R.first&&Q<=R.last,!0),u!==H)return}let j=k===null?null:k.breaks,V=U.combine(b,j).filter(F=>F[0]>0&&F[1]<y),T={breaks:V,blacks:null,pictures:k&&k.pictures,step:k&&k.step,strong:!!k&&k.strong,period:c[0],base:w,total:y};if(Xt.set(a,T),Xt.size>20&&Xt.delete(Xt.keys().next().value),u!==H)return;se=V,xt="found "+V.length+" (captions "+(b===null?"none":b.length)+", logo "+(j===null?"none":j.length)+(R!==null?" from sheets":"")+")",await it(T,u)}catch(g){u===H&&(xt="error: "+String(g&&g.message).slice(0,40),setTimeout(()=>{u===H&&/^error/.test(xt)&&(Yt={url:r,name:a,mine:u})},_n*2**Math.min(Ye++,12)))}}async function it(r,a){let u=r.breaks.concat(kt&&r.pictures!==null?U.away(r.pictures,mn):[]);if(u.length===0){r.blacks=[];return}let g=await rt(r.period,r.base,r.total,u,a);g!==null&&(r.blacks=g,a===H&&(Mt=tt(r),Nt+=", breaks "+Mt.length+" (placed "+Mt.filter(c=>c.to!==void 0).length+")"))}function tt(r){return U.recordingSeparated(r.blacks,r.breaks,r.pictures,r.step,r.strong,kt)}async function rt(r,a,u,g,c){let y=[];vn(r).forEach((T,F)=>{for(let q of J(T.set,I(T.rep,I(T.set,a)),u,T.rep))y.push({time:q.time,duration:q.duration,url:q.url,height:F})});let w=new Map,b=U.SEP_WIDE_GAP_S,k=g.map(T=>[Math.max(0,T[0]-b),Math.min(u,T[1]+b)]),A=()=>{let T=[];return w.forEach(F=>{typeof F!="string"&&T.push(...F)}),T};for(;;){let T=[];y.forEach((q,Q)=>{!w.has(Q)&&(!s||q.height===Dt)&&k.some(O=>q.time+q.duration>O[0]&&q.time<O[1])&&T.push(Q)});for(let q=0;q<ft&&T.length>0;q++){let Q=await jt(T,s?dn:cn,L=>c===H?Bn(y[L]):"stopped");if(c!==H)return null;let O=await jn(T.map(L=>y[L]),Q);if(c!==H)return null;if(O){s=!0,T=T.filter(L=>y[L].height===Dt),q=-1;continue}T.forEach((L,D)=>w.set(L,Q[D])),T=T.filter((L,D)=>typeof Q[D]=="string")}let F=Lt(k,A(),0,u);if(F.every((q,Q)=>q[0]===k[Q][0]&&q[1]===k[Q][1]))break;k=F}let R=Array.from(w.entries()).filter(([T])=>!s||y[T].height===Dt);if(R.length===0)return null;let j=R.filter(([,T])=>typeof T=="string").length,V=A();return Nt="segments "+R.length+(s?" whole "+Dt+"p":"")+", blacks "+V.length+(j>0?", failed "+j:""),j*gn>R.length?null:U.separatedBreaks(V)}function Lt(r,a,u,g){let c=U.SEP_WIDE_GAP_S,y=w=>a.some(b=>b>w-c&&b<w+c);return r.map(w=>[w[0]>u&&y(w[0])?Math.max(u,w[0]-c):w[0],w[1]<g&&y(w[1])?Math.min(g,w[1]+c):w[1]])}function ee(r,a,u,g,c){let y=U.SEP_WIDE_GAP_S,w=r.slice();g?w.push([u-Ft,u+y]):a===null&&!c&&w.push([u-Ft,u+Ft]);for(let k of a||[])w.some(A=>k>=A[0]&&k<=A[1])||w.push([k-y,k+y]);w.sort((k,A)=>k[0]-A[0]);let b=[];for(let k of w){let A=b[b.length-1];A&&k[0]<=A[1]?A[1]=Math.max(A[1],k[1]):b.push([k[0],k[1]])}return b.filter(k=>k[1]>=u-2*Ft)}async function yn(r){try{let a=new DOMParser().parseFromString(await zt(Bt),"application/xml").documentElement;if(!a||r!==H)return;let u=Date.parse(a.getAttribute("availabilityStartTime")||"")/1e3;if(!isFinite(u)){re="no start time";return}let g=W(a,"Period"),c=g.map(b=>he(b.getAttribute("start"))),y=null,w=g.map((b,k)=>{let A=isFinite(c[k])?u+c[k]:y!==null?y:u,R=he(b.getAttribute("duration")),j=isFinite(R)?A+R:k+1<c.length&&isFinite(c[k+1])?u+c[k+1]:null,V=W(b,"EventStream").filter(F=>(F.getAttribute("schemeIdUri")||"").indexOf("urn:scte:scte35")===0),T=[];for(let F of V){let q=Number(F.getAttribute("timescale")||1),Q=Number(F.getAttribute("presentationTimeOffset")||0);for(let O of W(F,"Event")){let L=U.opens(new XMLSerializer().serializeToString(O));if(L===null)continue;let D=Number(O.getAttribute("duration")||0)/q;T.push({at:A+(Number(O.getAttribute("presentationTime")||0)-Q)/q,duration:D>0?D:null,opens:L})}}return y=j,{start:A,end:j,marks:T,signalled:V.length>0}});Pt=U.markedBreaks(w),re="periods "+g.length+", breaks "+Pt.length,mt&&(ce=hi(a,u),x=ui(a,u,ce),Re=Date.now()/1e3,h=h.filter(b=>{let k=x.get(b.name);return k&&zn(k,b.sizes),!k}))}catch(a){r===H&&(re="error: "+String(a&&a.message).slice(0,40))}}function hi(r,a){let u=[],g=Date.now()/1e3,c=I(r,Bt);for(let y of W(r,"Period")){let w=a+(he(y.getAttribute("start"))||0);vn(y).forEach((b,k)=>{let A=W(b.set,"SegmentTemplate")[0]||W(b.rep,"SegmentTemplate")[0];if(!A||!W(A,"SegmentTimeline")[0])return;let R=I(b.rep,I(b.set,I(y,c)));for(let j of J(b.set,R,g-w,b.rep)){let V=w+j.time;u.push({time:V,duration:j.duration,url:j.url,height:k,key:k+" "+V})}})}return u}function ui(r,a,u){let g=new Map(u.map(w=>[bn(w.url),w])),c=Date.now()/1e3,y=I(r,Bt);for(let w of W(r,"Period")){let b=a+(he(w.getAttribute("start"))||0),k=new Set(Array.from(vn(w).values()).map(A=>A.rep));for(let A of W(w,"AdaptationSet"))if(!(A.getAttribute("contentType")!=="video"&&!/^video\//.test(A.getAttribute("mimeType")||"")))for(let R of W(A,"Representation")){let j=Number(R.getAttribute("height")||A.getAttribute("height"));if(!U.PLAYED[j]||k.has(R))continue;let V=W(A,"SegmentTemplate")[0]||W(R,"SegmentTemplate")[0];if(!V||!W(V,"SegmentTimeline")[0])continue;let T=I(R,I(A,I(w,y)));for(let F of J(A,T,c-b,R))g.set(bn(F.url),{time:b+F.time,duration:F.duration,height:j})}}return g}function bn(r){let a=G(r);return a.slice(a.lastIndexOf("/")+1)}function vn(r){let a=new Map;for(let u of W(r,"AdaptationSet"))if(!(u.getAttribute("contentType")!=="video"&&!/^video\//.test(u.getAttribute("mimeType")||"")))for(let g of W(u,"Representation")){let c=Number(g.getAttribute("bandwidth")),y=Number(g.getAttribute("height")||u.getAttribute("height"));if(!(c>0)||!U.BLACKS[y])continue;let w=a.get(y);(!w||c<Number(w.rep.getAttribute("bandwidth")))&&a.set(y,{set:u,rep:g})}return a}async function Qe(r,a){let u=new AbortController,g=setTimeout(()=>u.abort(),Ce);try{let c={credentials:"omit",signal:u.signal};a!==null&&(c.headers={Range:"bytes=0-"+(a-1)});let y=await fetch(r,c);if(!y.ok)return"http "+y.status;let w=new Uint8Array(await y.arrayBuffer());return a!==null&&w.length>a?w.subarray(0,a):w}catch(c){return String(c&&c.name||"error")}finally{clearTimeout(g)}}async function Bn(r){let a=await Qe(r.url,s?null:ln);if(typeof a=="string")return a;let u=U.moofEnd(a);if(u===null)return"no header";if(u>a.length&&(a=await Qe(r.url,u)),typeof a=="string")return a;let g=U.frameSizes(a);return g===null||g.length===0?"no frames":U.separatorEnds(g,r.time,r.duration/g.length,U.BLACKS[r.height])}async function jn(r,a){if(s||r.length===0||!a.every(y=>y==="TypeError"))return!1;let u=r.filter(y=>y.height===Dt).pop(),g=u?await Qe(u.url,null):"none",c=typeof g=="string"?g:await Qe(u.url,ln);return typeof g!="string"&&c==="TypeError"}function pi(r){if(r===void 0)return!1;let a=r.times-ft;return a<0||a<fn&&Date.now()/1e3-r.at>=pn*2**a}function fi(r,a){try{if(!mt||!a)return;let u=U.frameSizes(a instanceof Uint8Array?a:new Uint8Array(a));if(u===null||u.length===0)return;let g=bn(r),c=x.get(g);c?zn(c,u):(h.push({name:g,sizes:u}),h.length>un&&h.shift())}catch{}}function zn(r,a){for(let c of U.separatorEnds(a,r.time,r.duration/a.length,U.PLAYED[r.height]))f.push(c);let u=[];for(let c of p.concat([[r.time,r.time+r.duration]]).sort((y,w)=>y[0]-w[0])){let y=u[u.length-1];y&&c[0]<=y[1]+.1?y[1]=Math.max(y[1],c[1]):u.push([c[0],c[1]])}o=r.time,_++;let g=o-2*Ft;f=f.filter(c=>c>=g),p=u.filter(c=>c[1]>=g).map(c=>[Math.max(c[0],g),c[1]])}async function _i(r,a,u,g,c){let y=r-Ft,b=ce.reduce((O,L)=>Math.max(O,L.time+L.duration),-1/0)+(Date.now()/1e3-Re)-Ae,k=Math.min(a-be,b,r+Ft),A=u,R=M===null||r<M-Ht||r>M+(A-$)+Ht,j=p.some(O=>O[0]<=r&&O[1]>=r+Fn),V=g.some(O=>O[0]<=r-hn&&O[1]>=r-hn),T=R&&(M===null||!(j&&V));M=r,$=A,T&&(N=A),E=ee(E,j?f:null,r,T,A-N<Vt);let F=()=>{let O=[];for(let L of Ct.values())for(let D of L.ends)O.push(D);return O},q=new Set;for(;;){let O=ce.filter(D=>(!s||D.height===Dt)&&D.time+D.duration>y&&D.time<k&&!q.has(D.key)&&E.some(X=>D.time+D.duration>X[0]&&D.time<X[1])&&(!Ct.has(D.key)||pi(Ot.get(D.key))));if(O.forEach(D=>q.add(D.key)),O.length>0){let D=await jt(O,s?dn:cn,Bn);if(c!==H)return;let X=await jn(O,D);if(c!==H)return;if(X){s=!0,Jt+=O.length,de="TypeError",Nt="segments "+Ct.size+", whole "+Dt+"p next, failed "+Jt+" ("+de+")";return}O.forEach((at,gt)=>{let ue=typeof D[gt]=="string";ue?(Ot.set(at.key,{times:(Ot.has(at.key)?Ot.get(at.key).times:0)+1,at:Date.now()/1e3}),Jt++,de=D[gt]):Ot.delete(at.key),Ct.set(at.key,{time:at.time,ends:ue?[]:D[gt]})})}let L=Lt(E,F(),y,k);if(L.every((D,X)=>D[0]===E[X][0]&&D[1]===E[X][1]))break;E=L}for(let O of Array.from(Ct.keys()))Ct.get(O).time>=r-2*Ft||(Ct.delete(O),Ot.delete(O));let Q=F();Qt=U.separatedBreaks(Q),Nt="segments "+Ct.size+(s?" whole "+Dt+"p":"")+", blacks "+Q.length+", breaks "+Qt.length+(Jt>0?", failed "+Jt+" ("+de+")":"")+(_>0?", played "+_:"")}async function xn(r,a,u){let g=[];for(let b=r;b<=a;b+=4)(!dt.has(b)||wt.has(b)&&wt.get(b)<ft)&&g.push(b);if(g.length===0)return;let c=nt,y=_t,w=await jt(g,4,async b=>{if(u!==H)return null;let k=await te(y+"/"+b,ut,It);if(k===null)return null;let A=$e(k,ut,0);return[U.score(c,A),c.lower?U.score(c.lower,A):null]});u!==H||c!==nt||g.forEach((b,k)=>{w[k]===null?wt.set(b,(wt.get(b)||0)+1):wt.delete(b),dt.set(b,w[k]===null?c.usual:w[k][0]),c.lower&&Tt.set(b,w[k]===null?c.lower.usual:w[k][1])})}async function qn(r,a){let u=_t;return(await jt(r,4,async g=>{if(a!==H)return null;let c=await te(u+"/"+g,ut,It);return c===null?null:$e(c,ut,0)})).filter(g=>g!==null)}function Gn(r){if(r.length===0)return null;let a=U.track(r.length,ut,It);return r.forEach((u,g)=>a.add(g,u)),a.logo()}async function gi(r,a,u){let g=[];for(let b=r-1200;b<=Math.min(a,r+1200);b+=28)g.push(b);let c=await qn(g,u);if(u!==H)return;if(c.length===0){Vn(r);return}let y=Gn(c);y!==null&&y.channel&&xe.set(_t,U.alone(y));let w=null;if(y===null){let b=xe.get(_t);if(b&&U.seenIn(b,c,.4))w=b;else if(we!==_t){let k=await mi(r,u);if(u!==H)return;k!==null&&(xe.set(_t,k),U.seenIn(k,c,.4)&&(w=k))}}ve=r,nt=w||y,dt=new Map,Tt=new Map,wt=new Map,ae=nt===null?"none in "+c.length+" pictures":"strength "+Math.round(nt.strength)+(nt.lower?", lower one "+Math.round(nt.lower.strength):"")+(w!==null?", kept":""),nt===null?Vn(r):le=0}function Vn(r){ve=r-900+Math.min(900,120*2**le),120*2**le<900&&le++}async function mi(r,a){let u=null;for(let g=0;g<3;g++){let c=r-1200-g*2*1200,y=[];for(let k=c-2*1200;k<c;k+=28)y.push(k);let w=await qn(y,a);if(a!==H)return null;if(w.length===0){if(g===0)return null;break}let b=Gn(w);if(b!==null&&b.channel){u=U.alone(b);break}}return we=_t,u}function Hn(r){let a=r;for(;dt.has(a-4);)a-=4;let u=[],g=[];for(let y=a;dt.has(y);y+=4)u.push(dt.get(y)),nt.lower&&g.push(Tt.has(y)?Tt.get(y):nt.lower.usual);let c=u.map(()=>!0);return{first:a,gone:U.gone(u,nt.usual,c),lowerGone:nt.lower?U.gone(g,nt.lower.usual,c):null}}async function yi(r,a,u,g=!0){let c=Math.floor(r/4)*4,y=Math.floor((a-12)/4)*4;if(c>y)return;let w=Math.abs(c-ve),b=oe.some(A=>A[0]<=c&&c<=A[1])&&w<=900+U.LOGO_MAX_S;if(w>900&&!b&&await gi(c,y,u),nt===null||u!==H)return;await xn(c-64,Math.min(y,c+88),u);for(let A=0;A<4;A++){if(u!==H||!dt.has(c))return;let R=Hn(c),j=R.gone.length,V=R.first+j*4,T=U.runs(U.solid(R.gone),U.BRIDGE).concat(R.lowerGone?U.runs(U.solid(R.lowerGone),U.BRIDGE):[]),F=T.some(O=>O[1]+U.AROUND>=j&&(j-O[0])*4<=bt),q=(c-R.first)/4,Q=T.some(O=>O[0]<U.AROUND&&O[1]>=q&&(O[1]+1)*4<=bt);if(F&&V<=y)await xn(V,Math.min(y,V+120),u);else if(g&&Q&&R.first>c-bt)await xn(R.first-120,R.first-4,u);else break}if(u!==H||nt===null||!dt.has(c))return;let k=Hn(c);if(oe=Et?[]:U.logoBreaks(k.gone,k.first,4,k.lowerGone),kt||Et){let A=k.gone.map((R,j)=>{let V=k.first+j*4;if(wt.has(V))return[V,null,null,!1];let T=nt.lower&&Tt.has(V)?Tt.get(V)/nt.lower.usual:null;return[V,dt.get(V)/nt.usual,T,R]});Rt={channel:nt.channel,each:A}}for(let A of Array.from(dt.keys()))A<c-vt&&dt.delete(A);for(let A of Array.from(Tt.keys()))A<c-vt&&Tt.delete(A);for(let A of Array.from(wt.keys()))A<c-vt&&wt.delete(A)}function bi(r){let a=Pt.filter(u=>u[0]<=r+Ge).pop();return a&&r<a[1]+Ve?a[1]:null}function wn(){let r=m.liveRange(),a=m.currentTime();if(!r||typeof a!="number"||!isFinite(a)||!isFinite(r.end))return null;let u=m.absoluteTime(a),g=m.absoluteTime(r.end),c=Date.now()/1e3;return typeof u!="number"||typeof g!="number"||!(u>c-86400&&u<c+600)||!(g>=u)?null:{at:u,end:g,wall:c}}async function vi(r){if(Se!==r){Se=r;try{let a=wn(),u=C;if(C=p,a===null)return;let g=a.end-a.at>60;if((g||mt)&&Date.now()-Ie>=ze&&Bt&&(Ie=Date.now(),await yn(r)),!g)return;if(mt&&r===H&&await _i(a.at,a.end,a.wall,u,r),_t!==null&&r===H){let c=Et?bi(a.at):a.at;c!==null&&await yi(c,a.end,r,!Et)}}catch(a){ae="error: "+String(a&&a.message).slice(0,40)}finally{Se===r&&(Se=0)}}}function xi(){let r=null;try{let a=m.state();if(Wt!==null&&(a==="playing"||a==="paused")){let u=m.currentTime();if(Yt!==null&&a==="playing"){let c=Yt;Yt=null,c.mine===H&&ot(c.url,c.name,c.mine)}let g=c=>[c[0],c[1]-32];if(Kt){if(!m.joining()){let c=wn();if(c!==null){let y=T=>c.at>=T[0]&&c.at<T[1]-1&&T[1]<=c.end-2,w=kt&&Rt!==null?Qt.map(T=>U.livePlaced(T,Rt.each,4,Rt.channel)).filter(T=>T!==null):Qt;Me=w.filter(T=>T.placed).map(T=>[Math.round(T[0]),Math.round(T[1])]);let b=w.filter(T=>T.placed),k=oe.map(T=>[U.offeredFrom(T,w),U.reachSeparated(g(T),b)[1]]),A=w.filter(y)[0],R=k.filter(T=>T[1]<=c.end-2),j=T=>{let F=Et&&Rt!==null?U.tail(T[1],Rt.each,Rt.channel):null;return F===null?T:U.reachSeparated([T[0],F],Pt)},V=Pt.map(j).filter(y)[0]||A&&[A[0],A.placed?A[1]:U.askedEnd(A,R)]||k.filter(y)[0];if(V){let T=m.mediaTime(V[1]);typeof T=="number"&&isFinite(T)&&T>u&&(r=T)}}Date.now()-Xe>=qe&&(Xe=Date.now(),vi(H))}}else{let c=R=>u>=R[0]&&u<R[1]-1,y=Mt.map(R=>R.to===void 0?R:Object.assign([R.from,R.to],{first:R.first,placed:!0})),w=R=>[R[0],y.filter(j=>j.placed&&j[0]<R[1]&&j[1]>R[0]).reduce((j,V)=>Math.min(j,V[1]),R[1])],b=y.filter(c)[0],k=se.map(R=>w([U.offeredFrom(R,y),U.reachSeparated(g(R),y.filter(j=>j.placed))[1]])),A=b?[b[0],b.placed?b[1]:U.askedEnd(b,k)]:k.filter(c)[0];A&&(r=A[1])}}}catch{r=null}$t=r,ke=m.show($t!==null)}function wi(){if($t===null||!ke)return!1;let r=$t;return $t=null,ke=m.show(!1),m.seek(r),!0}function Si(){let r={live:Kt,offered:$t!==null,skip_to:$t};if(Kt){r.marked=re,r.logo=_t===null?"no pictures":ae,r.found=oe.length,mt&&(r.separators=Nt),kt&&(r.placed=Me);try{let a=wn();r.clock=a===null?"none":Math.round(Date.now()/1e3-a.end)+" s behind at the live point"}catch{r.clock="error"}}else r.recording=xt,r.breaks=se.map(a=>[Math.round(a[0]),Math.round(a[1])]),r.separators=Nt,r.separated=Mt.map(a=>[Math.round(a[0]),Math.round(a[1])]),r.placed=Mt.filter(a=>a.to!==void 0).map(a=>[Math.round(a.from),Math.round(a.to)]);return r}return{load:Y,tick:xi,skip:wi,report:Si,played:fi}}var di="0.1.22";function Li(){let m=navigator.userAgent||"",t=/Android|iPhone|iPad|iPod|Mobile/i.test(m),e=/wv|WebView/i.test(m)||window.navigator.standalone===!0;return t||e}var Ui={fr:"Francais",fra:"Francais",fre:"Francais",en:"English",eng:"English",de:"Deutsch",deu:"Deutsch",ger:"Deutsch",es:"Espanol",spa:"Espanol",it:"Italiano",ita:"Italiano",pt:"Portugues",por:"Portugues",qaa:"Original",und:"Indefini",mul:"Multiple"};function ci(m){if(!m)return"Inconnu";let t=m.toLowerCase();return Ui[t]||m.toUpperCase()}function an(m){let t=m.split(":");if(t.length<2)return null;let e=t.slice(1).join(":");try{let n=e,i=e.length%4;i&&(n+="=".repeat(4-i));let l=atob(n.replace(/-/g,"+").replace(/_/g,"/"));return JSON.parse(l)}catch{return null}}var Dn=class extends ye{static get properties(){return{hass:{type:Object},narrow:{type:Boolean},panel:{type:Object},_channels:{type:Array},_loading:{type:Boolean},_error:{type:String},_playing:{type:Boolean},_selectedChannel:{type:Object},_streamData:{type:Object},_isFullscreen:{type:Boolean},_playerError:{type:String},_playerLoading:{type:Boolean},_currentTime:{type:Number},_duration:{type:Number},_volume:{type:Number},_muted:{type:Boolean},_paused:{type:Boolean},_audioTracks:{type:Array},_textTracks:{type:Array},_selectedAudioIndex:{type:Number},_selectedTextIndex:{type:Number},_isLive:{type:Boolean},_programStart:{type:Number},_programEnd:{type:Number},_showAudioMenu:{type:Boolean},_showTextMenu:{type:Boolean},_expandedChannels:{type:Object},_channelPrograms:{type:Object},_loadingPrograms:{type:Object},_searchQuery:{type:String},_searchResults:{type:Array},_searching:{type:Boolean},_showingSearch:{type:Boolean},_expandedResults:{type:Object},_resultEpisodes:{type:Object},_loadingEpisodes:{type:Object},_castTargets:{type:Array},_selectedTarget:{type:String},_activeTab:{type:String},_recordings:{type:Array},_loadingRecordings:{type:Boolean},_expandedRecordings:{type:Object},_recordingEpisodes:{type:Object},_loadingRecordingEpisodes:{type:Object},_castPlaying:{type:Boolean},_castTarget:{type:String},_castTitle:{type:String},_activeCasts:{type:Object},_focusedCastHost:{type:String},_localPlaybackInitiated:{type:Boolean},_localMinimized:{type:Boolean},_castMinimized:{type:Boolean},_castLoading:{type:Boolean},_tonightChannels:{type:Array},_loadingTonight:{type:Boolean},_episodePlaylist:{type:Array},_episodeIndex:{type:Number},_selectedEntityId:{type:String}}}static get styles(){return oi`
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
    `}constructor(){super(),this._boundOnFullscreenChange=this._onFullscreenChange.bind(this),this._boundOnDocumentClick=this._onDocumentClick.bind(this),this._channels=[],this._loading=!0,this._error=null,this._playing=!1,this._selectedChannel=null,this._streamData=null,this._isFullscreen=!1,this._playerError=null,this._playerLoading=!1,this._player=null,this._entityUnsubscribe=null,this._showPlayOverlay=!1,this._adSkip=null,this._adOffer=!1,this._castSkipTo=null,this._currentTime=0,this._duration=0,this._volume=.5,this._muted=!1,this._paused=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._liveDelay=0,this._showAudioMenu=!1,this._showTextMenu=!1,this._updateInterval=null,this._expandedChannels={},this._channelPrograms={},this._loadingPrograms={},this._searchQuery="",this._searchResults=[],this._searching=!1,this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._searchToken=0,this._castTargets=[],this._isMobile=Li(),this._selectedTarget=this._isMobile?"":"local",this._activeTab="live",this._recordings=[],this._loadingRecordings=!1,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castProgressInterval=null,this._castBasePosition=0,this._castPositionUpdatedAt=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._castMinimized=!1,this._castLoading=!1,this._tonightChannels=[],this._loadingTonight=!1,this._episodePlaylist=[],this._episodeIndex=-1,this._episodeParentTitle="",this._episodeIsRecording=!1,this._sessionId=this._generateSessionId(),this._selectedEntityId=localStorage.getItem("molotov_selected_entity")||""}_generateSessionId(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():"molotov-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}connectedCallback(){super.connectedCallback(),console.log(`[Molotov Panel] Connected - v${di}`),this._hasLoadedChannels=!1,document.addEventListener("fullscreenchange",this._boundOnFullscreenChange),document.addEventListener("click",this._boundOnDocumentClick)}disconnectedCallback(){if(super.disconnectedCallback(),this._playing){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"})}this._cleanupPlayer(),this._stopCastProgressUpdate(),document.removeEventListener("fullscreenchange",this._boundOnFullscreenChange),document.removeEventListener("click",this._boundOnDocumentClick),this._entityUnsubscribe&&(this._entityUnsubscribe(),this._entityUnsubscribe=null)}_onDocumentClick(t){t.composedPath().some(e=>e.classList?.contains("track-menu-container"))||(this._showAudioMenu=!1,this._showTextMenu=!1,this.requestUpdate())}updated(t){t.has("hass")&&this.hass&&(this._hasLoadedChannels||(this._hasLoadedChannels=!0,this._loadChannels()),this._syncWithEntity())}async _loadChannels(){this._loading=!0,this._error=null;try{let t=this._getEntityId();if(!t)throw new Error("Entite Molotov TV introuvable");console.log(`[Molotov Panel] Loading channels for ${t}`);let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"now_playing",media_content_type:"directory"});e&&e.children?(this._channels=e.children.map(n=>this._parseChannel(n)),console.log(`[Molotov Panel] Loaded ${this._channels.length} channels`),this._channels.length>0&&await this._fetchCastTargets(t,this._channels[0].mediaContentId)):this._channels=[],this._loading=!1}catch(t){console.error("[Molotov Panel] Failed to load channels:",t),this._error=t.message||"Erreur lors du chargement des chaines",this._loading=!1}}async _fetchCastTargets(t,e){try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:e,media_content_type:"program"});if(n&&n.children){let i=n.children.filter(l=>l.media_content_id.startsWith("cast:")).map(l=>({mediaContentId:l.media_content_id,title:l.title}));this._castTargets=i,this._isMobile&&i.length>0&&(!this._selectedTarget||this._selectedTarget==="local")&&(this._selectedTarget=i[0].mediaContentId),console.log(`[Molotov Panel] Found ${i.length} cast targets`)}}catch(n){console.error("[Molotov Panel] Failed to fetch cast targets:",n),this._castTargets=[]}}_handleTargetChange(t){let e=t.target.value;this._isMobile&&e==="local"||(this._selectedTarget=e,console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`))}_switchTab(t){this._activeTab=t,t==="recordings"&&this._recordings.length===0&&this._loadRecordings(),t==="tonight"&&this._tonightChannels.length===0&&this._loadTonight(),this.requestUpdate()}async _loadRecordings(){let t=this._getEntityId();if(!t)return;this._loadingRecordings=!0,this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this.requestUpdate();try{let n=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"recordings",media_content_type:"directory"});n&&n.children?(this._recordings=n.children.map(i=>{let l=an(i.media_content_id);return{mediaContentId:i.media_content_id,title:i.title,thumbnail:i.thumbnail,description:l?.desc||null,isFolder:!!l?.folder}}),console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`)):this._recordings=[]}catch(n){console.error("[Molotov Panel] Failed to load recordings:",n),this._recordings=[]}this._loadingRecordings=!1,this.requestUpdate();let e=this._recordings.filter(n=>n.isFolder);e.length>0&&(await Promise.all(e.map(n=>this._fetchRecordingEpisodes(n))),this.requestUpdate())}async _loadTonight(){let t=this._getEntityId();if(t){this._loadingTonight=!0,this.requestUpdate();try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:t,media_content_id:"tonight_epg",media_content_type:"directory"});if(e&&e.children&&e.children.length>0){let n=new Map;for(let l of e.children){if(!l.media_content_id.startsWith("tonight_program:"))continue;let d=l.media_content_id.split(":");if(d.length<6)continue;let v=d[1],P=decodeURIComponent(d[2]),B=decodeURIComponent(d[3]),et=parseInt(d[4])*1e3,z=parseInt(d[5])*1e3,ct=d.length>6?decodeURIComponent(d.slice(6).join(":")):"",lt=l.title;lt.startsWith("\u{1F534} ")&&(lt=lt.substring(3));let ht=lt.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);ht&&(lt=ht[1]);let pt={mediaContentId:l.media_content_id,title:lt,thumbnail:l.thumbnail,start:et,end:z,description:ct};n.has(v)||n.set(v,{id:v,name:P,thumbnail:B,programs:[]}),n.get(v).programs.push(pt)}let i=Array.from(n.values());for(let l of i)l.programs.sort((d,v)=>d.start-v.start);this._tonightChannels=i,console.log(`[Molotov Panel] Loaded tonight EPG for ${i.length} channels`)}else this._tonightChannels=[]}catch(e){console.error("[Molotov Panel] Failed to load tonight EPG:",e),this._tonightChannels=[]}this._loadingTonight=!1,this.requestUpdate()}}async _toggleRecordingExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedRecordings[n]){this._expandedRecordings={...this._expandedRecordings,[n]:!1},this.requestUpdate();return}if(!e.isFolder){await this._playRecordingDirectly(e);return}this._recordingEpisodes[n]||await this._fetchRecordingEpisodes(e);let i=this._recordingEpisodes[n]||[];if(i.length===0){console.log("[Molotov Panel] No episodes found, playing recording directly"),await this._playRecordingDirectly(e);return}if(i.length===1){console.log("[Molotov Panel] Only 1 episode found, playing it directly"),await this._playRecordingEpisode(i[0],e.title);return}this._expandedRecordings={...this._expandedRecordings,[n]:!0},this.requestUpdate()}async _playRecordingDirectly(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:"",currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=t.mediaContentId;n.startsWith("recording:")&&(n=n.substring(10));let i=this._buildPlayMediaId(`replay:${n}`);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:i,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play recording failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}async _fetchRecordingEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"recording"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._recordingEpisodes={...this._recordingEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for recording "${t.title}"`)}else this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch recording episodes:",i),this._recordingEpisodes={...this._recordingEpisodes,[n]:[]}}this._loadingRecordingEpisodes={...this._loadingRecordingEpisodes,[n]:!1},this.requestUpdate()}async _playRecordingEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._recordingEpisodes,!0),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play recording episode failed:",i),this._playerError=i.message||"Erreur de lecture",this._castLoading=!1}}}_buildPlayMediaId(t){if(this._selectedTarget==="local")return`play_local:${this._sessionId}:${t}`;let e=this._selectedTarget.split(":");if(e.length>=2){let n=e[1],i=e.length>=3&&e[2]!=="native"&&e[2]!=="custom"?"":e[2];return i?`cast:${n}:${i}:${t}`:`cast:${n}:${t}`}return`play_local:${t}`}_isLocalPlayback(){return this._selectedTarget==="local"}_parseEpisodeChildren(t){return t.filter(e=>e.media_content_id.startsWith("episode:")||e.media_content_id.startsWith("replay:")||e.media_content_id.startsWith("recording:")||e.can_play).map(e=>{let n=an(e.media_content_id);return{mediaContentId:e.media_content_id,title:e.title,thumbnail:e.thumbnail,description:n?.desc||null}})}_initPlaybackFlags(){this._isLocalPlayback()?(this._localPlaybackInitiated=!0,this._localMinimized=!1):this._castLoading=!0}_parseChannel(t){let e=t.media_content_id,[n,i]=e.split("|"),l=null;if(i)try{let lt=i,ht=i.length%4;ht&&(lt+="=".repeat(4-ht)),l=decodeURIComponent(escape(atob(lt.replace(/-/g,"+").replace(/_/g,"/"))))}catch{}let d=n.split(":"),v,P,B;d[0]==="program"?(v=d[1],P=d[2]?parseInt(d[2])*1e3:null,B=d[3]?parseInt(d[3])*1e3:null):d[0]==="live"&&(v=d[1]);let et=t.title.split(" - "),z=et[0],ct=et.slice(1).join(" - ")||"Direct";return{id:v,name:z,thumbnail:t.thumbnail,mediaContentId:n,currentProgram:{title:ct,description:l,start:P,end:B},nextProgram:null}}_getMolotovEntities(){return!this.hass||!this.hass.states?[]:Object.keys(this.hass.states).filter(t=>t.startsWith("media_player.molotov")).sort()}_getEntityId(){let t=this._getMolotovEntities();return t.length===0?null:t.length===1?t[0]:this._selectedEntityId&&t.includes(this._selectedEntityId)?this._selectedEntityId:t[0]}_handleEntityChange(t){let e=this._getEntityId();this._playing&&e&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState(),this._selectedEntityId=t.target.value,localStorage.setItem("molotov_selected_entity",this._selectedEntityId),this._hasLoadedChannels=!1,this._channels=[],this._recordings=[],this._tonightChannels=[],this._channelPrograms={},this._expandedChannels={},this._loadingPrograms={},this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this._expandedRecordings={},this._recordingEpisodes={},this._loadingRecordingEpisodes={},this._loadChannels()}async _toggleChannelExpand(t,e){t.stopPropagation();let n=e.id;if(this._expandedChannels[n]){this._expandedChannels={...this._expandedChannels,[n]:!1},this.requestUpdate();return}this._expandedChannels={...this._expandedChannels,[n]:!0},this._channelPrograms[n]||await this._fetchChannelPrograms(e),this.requestUpdate()}async _fetchChannelPrograms(t){let e=this._getEntityId();if(!e)return;let n=t.id;this._loadingPrograms={...this._loadingPrograms,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`channel:${n}`,media_content_type:"channel"});if(i&&i.children){let l=i.children.filter(d=>d.media_content_id.startsWith("replay:")).map(d=>this._parseReplayItem(d,t));this._channelPrograms={...this._channelPrograms,[n]:l}}}catch(i){console.error("[Molotov Panel] Failed to fetch channel replays:",i),this._channelPrograms={...this._channelPrograms,[n]:[]}}this._loadingPrograms={...this._loadingPrograms,[n]:!1},this.requestUpdate()}_parseReplayItem(t,e){let n=an(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,channelName:e.name,description:n?.desc||null}}async _playReplay(t){let e=this._getEntityId();if(e){this._episodePlaylist=[],this._episodeIndex=-1,this._selectedChannel={name:t.channelName,currentProgram:{title:t.title,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play replay failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}}_handleSearchInput(t){this._searchQuery=t.target.value}_handleSearchKeydown(t){t.key==="Enter"&&this._performSearch()}async _performSearch(){let t=this._searchQuery.trim();if(!t)return;let e=this._getEntityId();if(!e)return;let n=++this._searchToken;this._searching=!0,this._showingSearch=!0,this._searchResults=[],this._expandedResults={},this._resultEpisodes={},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:`search:${encodeURIComponent(t)}`,media_content_type:"search"});if(n!==this._searchToken)return;if(i&&i.children){let l=i.children.filter(v=>v.media_content_id.startsWith("search_result:")).map(v=>this._parseSearchResult(v)),d=await this._filterResultsWithEpisodes(l,e,n);if(n!==this._searchToken)return;this._searchResults=d,console.log(`[Molotov Panel] Found ${this._searchResults.length} results with episodes for "${t}"`)}else this._searchResults=[]}catch(i){if(n!==this._searchToken)return;console.error("[Molotov Panel] Search failed:",i),this._searchResults=[]}n===this._searchToken&&(this._searching=!1,this.requestUpdate())}async _filterResultsWithEpisodes(t,e,n){let i=t.map(async d=>{try{let v=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:d.mediaContentId,media_content_type:"search_result"});if(v&&v.children){let P=this._parseEpisodeChildren(v.children);if(P.length>0)return(n===void 0||n===this._searchToken)&&(this._resultEpisodes={...this._resultEpisodes,[d.mediaContentId]:P}),d}return null}catch(v){return console.error(`[Molotov Panel] Failed to check episodes for "${d.title}":`,v),null}});return(await Promise.all(i)).filter(d=>d!==null)}_parseSearchResult(t){let e=an(t.media_content_id);return{mediaContentId:t.media_content_id,title:t.title,thumbnail:t.thumbnail,mediaClass:t.media_class,description:e?.desc||null}}_clearSearch(){this._searchToken++,this._searchQuery="",this._searchResults=[],this._showingSearch=!1,this._expandedResults={},this._resultEpisodes={},this._loadingEpisodes={},this.requestUpdate()}async _toggleResultExpand(t,e){t.stopPropagation();let n=e.mediaContentId;if(this._expandedResults[n]){this._expandedResults={...this._expandedResults,[n]:!1},this.requestUpdate();return}this._expandedResults={...this._expandedResults,[n]:!0},this._resultEpisodes[n]||await this._fetchResultEpisodes(e),this.requestUpdate()}async _fetchResultEpisodes(t){let e=this._getEntityId();if(!e)return;let n=t.mediaContentId;this._loadingEpisodes={...this._loadingEpisodes,[n]:!0},this.requestUpdate();try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:e,media_content_id:n,media_content_type:"search_result"});if(i&&i.children){let l=this._parseEpisodeChildren(i.children);this._resultEpisodes={...this._resultEpisodes,[n]:l},console.log(`[Molotov Panel] Found ${l.length} episodes for "${t.title}"`)}else this._resultEpisodes={...this._resultEpisodes,[n]:[]}}catch(i){console.error("[Molotov Panel] Failed to fetch episodes:",i),this._resultEpisodes={...this._resultEpisodes,[n]:[]}}this._loadingEpisodes={...this._loadingEpisodes,[n]:!1},this.requestUpdate()}_setEpisodePlaylist(t,e,n,i){for(let l of Object.values(n)){let d=l.findIndex(v=>v.mediaContentId===t.mediaContentId);if(d!==-1){this._episodePlaylist=l,this._episodeIndex=d,this._episodeParentTitle=e,this._episodeIsRecording=i;return}}this._episodePlaylist=[],this._episodeIndex=-1}async _playEpisode(t,e){let n=this._getEntityId();if(n){this._setEpisodePlaylist(t,e,this._resultEpisodes,!1),this._selectedChannel={name:"",currentProgram:{title:t.title||e,start:null,end:null}},this._playerError=null,this._isLive=!1,this._programStart=null,this._programEnd=null,this._liveDelay=0,this._initPlaybackFlags();try{let i=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:i,media_content_type:"video"})}catch(i){console.error("[Molotov Panel] Play episode failed:",i),this._playerError=i.message||"Erreur de lecture"}}}_syncWithEntity(){let t=this._getEntityId();if(!t||!this.hass?.states?.[t])return;let e=this.hass.states[t],i=(e.attributes.local_streams||{})[this._sessionId];if(i&&i.url&&this._localPlaybackInitiated){let l=i.url,d=i.drm,v=i.selected_track;if(!this._playing||this._currentStreamUrl!==l){this._currentStreamUrl=l,this._streamData={url:l,drm:d,selectedTrack:v,title:e.attributes.media_title||"En direct",breakSearch:{live_thumbnails_url:i.live_thumbnails_url,tail_thumbnails_url:i.tail_thumbnails_url,recording:i.recording,separated_breaks:i.separated_breaks,placed_breaks:i.placed_breaks,sheets:i.sheets}},this._playing=!0,this._localMinimized=!1,this._playerError=null,this._playerLoading=!0;let P=this._selectedChannel;P?.currentProgram?.start&&P?.currentProgram?.end?(this._isLive=!0,this._programStart=P.currentProgram.start,this._programEnd=P.currentProgram.end):(this._isLive=!0,this._programStart=null,this._programEnd=null),this.updateComplete.then(()=>this._initDashPlayer())}}else this._playing&&(this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1);if(e.attributes.active_casts&&Object.keys(e.attributes.active_casts).length>0){let l=e.attributes.active_casts,d=e.attributes.cast_target;this._activeCasts=l,this._focusedCastHost=d||null;let v=d?l[d]?.skip_to:null;this._castSkipTo=typeof v=="number"?v:null,(!this._castPlaying||this._castTarget!==d)&&(this._castPlaying=!0,this._castMinimized=this._isMobile,this._castLoading=!1,this._castTarget=d,this._castTitle=e.attributes.media_title||"En cours de lecture",this._startCastProgressUpdate(),console.log("[Molotov Panel] Cast playback detected:",d,"total casts:",Object.keys(l).length)),this._castPositionUpdatedAt=e.attributes.media_position_updated_at?new Date(e.attributes.media_position_updated_at).getTime()/1e3:null,this._castBasePosition=e.attributes.media_position||0,this._duration=e.attributes.media_duration||0,this._volume=e.attributes.volume_level??.5,this._muted=e.attributes.is_volume_muted||!1,this._paused=e.state==="paused",this._castTitle=e.attributes.media_title||this._castTitle,this._isLive=e.attributes.is_live||!1}else this._castPlaying&&(this._onPlaybackEnded()||(this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._castMinimized=!1,this._castLoading=!1,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate()))}async _playChannel(t){let e=this._getEntityId();if(!e){console.error("[Molotov Panel] No entity found");return}this._selectedChannel=t,this._playerError=null,this._episodePlaylist=[],this._episodeIndex=-1,this._initPlaybackFlags(),this._isLocalPlayback()&&t.currentProgram?.start&&t.currentProgram?.end&&(this._programStart=t.currentProgram.start,this._programEnd=t.currentProgram.end,this._isLive=!0);try{let n=this._buildPlayMediaId(t.mediaContentId);await this.hass.callService("media_player","play_media",{entity_id:e,media_content_id:n,media_content_type:"video"})}catch(n){console.error("[Molotov Panel] Play failed:",n),this._playerError=n.message||"Erreur de lecture",this._castLoading=!1}}async _initDashPlayer(){if(!this._streamData)return;let t=this.shadowRoot.querySelector("video");if(!t){console.error("[Molotov Panel] Video element not found");return}window.dashjs||await this._loadDashJs(),this._player&&(this._player.reset(),this._player=null),this._adSkip=null,this._adOffer=!1,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null);try{let e=window.dashjs.MediaPlayer().create();this._player=e,e.updateSettings({debug:{logLevel:window.dashjs.Debug.LOG_LEVEL_WARNING},streaming:{buffer:{stableBufferTime:6,bufferTimeAtTopQuality:30,bufferTimeAtTopQualityLongForm:60},delay:{liveDelay:3}}});let n=this._streamData.drm;n&&n.type==="widevine"&&(console.log("[Molotov Panel] Configuring Widevine DRM"),e.setProtectionData({"com.widevine.alpha":{serverURL:n.license_url,httpRequestHeaders:n.headers||{}}})),e.initialize(t,this._streamData.url,!0),this._adSkip=li(this._adSkipEnv(t,e));let i=this._streamData.selectedTrack,l="fr";i?.track_audio&&(l=i.track_audio),e.setInitialMediaSettingsFor("audio",{lang:l}),i?.track_text&&e.setInitialMediaSettingsFor("text",{lang:i.track_text}),e.on(window.dashjs.MediaPlayer.events.ERROR,d=>{let v=d.error?.message||d.error||"Erreur de lecture";console.error("[Molotov Panel] Player error:",v),this._playerError=v,this._playerLoading=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED,()=>{console.log("[Molotov Panel] Stream initialized"),this._player===e&&this._adSkip&&this._adSkip.load({contentId:this._streamData.url},this._streamData.breakSearch),this._enforceAudioLanguage(e,i),this._updateTracks(),this._startProgressUpdate()}),e.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED,d=>{this._player===e&&this._adSkip&&d.request&&d.request.mediaType==="video"&&d.response&&this._adSkip.played(d.request.url,d.response)}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED,()=>{console.log("[Molotov Panel] Playback started"),this._showPlayOverlay=!1,this._playerLoading=!1,this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED,()=>{this._paused=!0,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING,()=>{this._paused=!1,this.requestUpdate()}),e.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED,()=>{console.log("[Molotov Panel] Playback ended"),this._onPlaybackEnded()}),t.volume=this._volume,t.muted=this._muted,this._autoplayCheckTimeout=setTimeout(()=>{this._autoplayCheckTimeout=null,t.paused&&!t.currentTime&&(console.log("[Molotov Panel] Autoplay blocked"),this._showPlayOverlay=!0,this.requestUpdate())},1500)}catch(e){console.error("[Molotov Panel] Failed to init player:",e),this._playerError=e.message}}_adSkipEnv(t,e){let n=()=>{try{let i=e.timeAsUTC();return typeof i=="number"&&isFinite(i)?i:null}catch{return null}};return{isLive:()=>{try{return e.isDynamic()}catch{return!1}},joining:()=>this._playerLoading,state:()=>t.paused?"paused":t.readyState>=2?"playing":"other",currentTime:()=>t.currentTime,liveRange:()=>t.seekable&&t.seekable.length?{start:t.seekable.start(0),end:t.seekable.end(t.seekable.length-1)}:null,absoluteTime:i=>{let l=n();return l===null?null:l+(i-t.currentTime)},mediaTime:i=>{let l=n();return l===null?null:t.currentTime+(i-l)},show:i=>(this._adOffer!==i&&(this._adOffer=i,this.requestUpdate()),i),seek:i=>{t.currentTime=i}}}_startProgressUpdate(){this._updateInterval&&clearInterval(this._updateInterval),this._updateInterval=setInterval(()=>{this._updateProgress()},1e3)}_updateProgress(){let t=this.shadowRoot?.querySelector("video");if(!(!t||!this._player)){if(this._currentTime=t.currentTime,this._duration=t.duration||0,this._paused=t.paused,this._adSkip&&this._adSkip.tick(),this._isLive&&t.seekable&&t.seekable.length>0){let e=t.seekable.end(t.seekable.length-1);this._liveDelay=Math.max(0,(e-t.currentTime)*1e3)}this.requestUpdate()}}_startCastProgressUpdate(){this._stopCastProgressUpdate(),this._castProgressInterval=setInterval(()=>{this._updateCastProgress()},1e3)}_stopCastProgressUpdate(){this._castProgressInterval&&(clearInterval(this._castProgressInterval),this._castProgressInterval=null)}_updateCastProgress(){if(!this._castPlaying){this._stopCastProgressUpdate();return}if(this._castBasePosition!=null&&this._castPositionUpdatedAt&&!this._paused){let t=Date.now()/1e3,e=Math.max(0,t-this._castPositionUpdatedAt);this._currentTime=this._castBasePosition+e}else this._currentTime=this._castBasePosition||0;this.requestUpdate()}_updateTracks(){if(!this._player)return;let t=this._player.getTracksFor("audio")||[];this._audioTracks=t.map((l,d)=>({index:d,lang:l.lang,label:ci(l.lang)}));let e=this._player.getCurrentTrackFor("audio");e&&(this._selectedAudioIndex=t.findIndex(l=>l.index===e.index));let n=this._player.getTracksFor("text")||[];if(this._textTracks=n.map((l,d)=>({index:d,lang:l.lang,label:ci(l.lang)})),!this._player.isTextEnabled())this._selectedTextIndex=-1;else{let l=this._player.getCurrentTrackFor("text");l&&(this._selectedTextIndex=n.findIndex(d=>d.index===l.index))}console.log("[Molotov Panel] Audio tracks:",this._audioTracks),console.log("[Molotov Panel] Text tracks:",this._textTracks),this.requestUpdate()}_enforceAudioLanguage(t,e){let n=t.getTracksFor("audio");if(!n||n.length===0)return;let l=t.getCurrentTrackFor("audio")?.lang||"",d="fr";if(e?.track_audio&&(d=e.track_audio),l!==d&&l!=="fra"&&l!=="fre"){let v=n.find(P=>P.lang===d||P.lang==="fra"||P.lang==="fre");!v&&(l==="en"||l==="eng"||l==="qaa")&&(v=n.find(P=>P.lang!=="en"&&P.lang!=="eng"&&P.lang!=="qaa")),v&&(console.log("[Molotov Panel] Switching audio to:",v.lang),t.setCurrentTrack(v))}}_loadDashJs(){return new Promise((t,e)=>{if(window.dashjs){t();return}let n=document.createElement("script");n.src="https://cdn.dashjs.org/v4.7.4/dash.all.min.js",n.crossOrigin="anonymous",n.onload=()=>{console.log("[Molotov Panel] dash.js loaded"),t()},n.onerror=()=>{e(new Error("Failed to load dash.js"))},document.head.appendChild(n)})}_cleanupPlayer(){if(this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null),this._autoplayCheckTimeout&&(clearTimeout(this._autoplayCheckTimeout),this._autoplayCheckTimeout=null),this._player){try{this._player.reset()}catch{}this._player=null}this._adSkip=null,this._adOffer=!1,this._audioTracks=[],this._textTracks=[],this._selectedAudioIndex=-1,this._selectedTextIndex=-1,this._playerLoading=!1}_stopPlayback(){let t=this._getEntityId();t&&this.hass&&this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:`stop_local:${this._sessionId}`,media_content_type:"video"}),this._resetLocalPlaybackState()}_resetLocalPlaybackState(){this._cleanupPlayer(),this._playing=!1,this._streamData=null,this._selectedChannel=null,this._currentStreamUrl=null,this._localPlaybackInitiated=!1,this._localMinimized=!1,this._episodePlaylist=[],this._episodeIndex=-1}_onPlaybackEnded(){if(this._episodePlaylist.length===0||this._episodeIndex<0)return!1;let t=this._episodeIndex+1;if(t>=this._episodePlaylist.length)return this._episodePlaylist=[],this._episodeIndex=-1,!1;let e=this._episodePlaylist[t];return this._episodeIndex=t,console.log(`[Molotov Panel] Auto-playing next episode: ${e.title}`),this._episodeIsRecording?this._playRecordingEpisode(e,this._episodeParentTitle):this._playEpisode(e,this._episodeParentTitle),!0}_goBackFromPlayer(){this._localMinimized=!0,this._updateInterval&&(clearInterval(this._updateInterval),this._updateInterval=null)}_goBackFromCast(){this._castMinimized=!0}_expandCurrentPlayback(){this._playing&&this._streamData?(this._localMinimized=!1,this._updateInterval||this._startProgressUpdate()):this._castPlaying&&(this._castMinimized=!1)}_togglePlayPause(){let t=this.shadowRoot.querySelector("video");t&&(t.paused?t.play():t.pause())}_localSeek(t){let e=this.shadowRoot.querySelector("video");if(!e)return;if(t===null){e.currentTime=0;return}let n=e.currentTime+t;e.currentTime=Math.max(0,Math.min(e.duration||1/0,n))}_localSeekBeginning(){this._localSeek(null)}_localSkipBack30(){this._localSeek(-30)}_localSkipBack10(){this._localSeek(-10)}_localSkipForward30(){this._localSeek(30)}_localSkipAd(){this._adSkip&&this._adSkip.skip()}_handleProgressClick(t){let n=t.currentTarget.getBoundingClientRect(),i=(t.clientX-n.left)/n.width;if(this._isLive&&this._programStart&&this._programEnd){if(this._player?.getDVRSeekOffset?.(0)!==void 0){let d=this._player.duration(),v=i*d;this._player.seek(v)}}else if(this._duration){let l=this.shadowRoot.querySelector("video");l&&(l.currentTime=i*this._duration)}}_handleVolumeChange(t){let e=parseFloat(t.target.value);this._volume=e;let n=this.shadowRoot.querySelector("video");n&&(n.volume=e,n.muted=e===0,this._muted=e===0)}_toggleMute(){let t=this.shadowRoot.querySelector("video");t&&(this._muted=!this._muted,t.muted=this._muted,this.requestUpdate())}_selectAudioTrack(t){if(!this._player||t<0||t>=this._audioTracks.length)return;let e=this._player.getTracksFor("audio");e&&e[t]&&(this._player.setCurrentTrack(e[t]),this._selectedAudioIndex=t),this._showAudioMenu=!1,this.requestUpdate()}_selectTextTrack(t){if(this._player){if(t===-1)this._player.enableText(!1),this._selectedTextIndex=-1;else if(t>=0&&t<this._textTracks.length){let e=this._player.getTracksFor("text");e&&e[t]&&(this._player.enableText(!0),this._player.setCurrentTrack(e[t]),this._selectedTextIndex=t)}this._showTextMenu=!1,this.requestUpdate()}}_toggleAudioMenu(t){t.stopPropagation(),this._showAudioMenu=!this._showAudioMenu,this._showTextMenu=!1,this.requestUpdate()}_toggleTextMenu(t){t.stopPropagation(),this._showTextMenu=!this._showTextMenu,this._showAudioMenu=!1,this.requestUpdate()}_toggleFullscreen(){let t=this.shadowRoot.querySelector(".video-wrapper");t&&(document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(e=>{console.error("[Molotov Panel] Fullscreen error:",e)}))}_onFullscreenChange(){this._isFullscreen=!!document.fullscreenElement,this.requestUpdate()}_handlePlayOverlayClick(){let t=this.shadowRoot.querySelector("video");t&&(t.muted=!1,t.play().catch(e=>console.error("[Molotov Panel] Manual play error:",e)),this._showPlayOverlay=!1,this.requestUpdate())}_formatTime(t){if(!t||!isFinite(t))return"00:00";let e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}:${n.toString().padStart(2,"0")}:${i.toString().padStart(2,"0")}`:`${n}:${i.toString().padStart(2,"0")}`}_formatClockTime(t){return t?new Date(t).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}):""}_getProgressPercent(){if(this._isLive&&this._programStart&&this._programEnd){let t=Date.now()-(this._liveDelay||0),e=this._programEnd-this._programStart;if(e<=0)return 100;let n=t-this._programStart;return Math.min(100,Math.max(0,n/e*100))}else if(this._duration>0&&isFinite(this._duration))return this._currentTime/this._duration*100;return 0}render(){let t=this._playing&&this._streamData,e=t&&!this._localMinimized,n=this._castPlaying&&!this._castMinimized,i=!e&&!n;return S`
      ${t?S`
        <div style="${this._localMinimized?"position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;":"height:100%;"}">
          ${this._renderPlayer()}
        </div>
      `:""}
      ${n?this._renderCastPlayer():""}
      ${i?this._renderChannelList():""}
    `}_renderChannelList(){return S`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length>1?S`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(t=>S`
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
              ${this._isMobile?"":S`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(t=>S`
                  <option value=${t.mediaContentId}>${t.title}</option>
                `)}
            </select>
          </div>
        </div>

        ${this._castLoading?S`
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
    `}_handleRefresh(){this._activeTab==="live"?this._loadChannels():this._activeTab==="tonight"?this._loadTonight():this._loadRecordings()}_renderChannels(){return S`
      <div class="content">
        ${this._loading?S`<div class="loading">Chargement des chaines...</div>`:this._error?S`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `:S`
              <div class="channel-list">
                ${this._channels.map(t=>this._renderChannelItem(t))}
              </div>
            `}
      </div>
    `}_renderRecordings(){return S`
      <div class="content">
        ${this._loadingRecordings?S`<div class="loading">Chargement des enregistrements...</div>`:this._recordings.length>0?S`
              <div class="channel-list">
                ${this._recordings.map(t=>this._renderRecordingItem(t))}
              </div>
            `:S`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `}_renderTonight(){return S`
      <div class="content">
        ${this._loadingTonight?S`<div class="loading">Chargement du programme de ce soir...</div>`:this._tonightChannels.length>0?S`
              <div class="tonight-list">
                ${this._tonightChannels.map(t=>this._renderTonightChannel(t))}
              </div>
            `:S`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `}_renderTonightChannel(t){return S`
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
    `}_renderTonightProgram(t,e){let n=this._formatClockTime(t.start),i=this._formatClockTime(t.end),l=Date.now(),d=t.start<=l&&t.end>l,v=t.end<=l;return S`
      <div
        class="tonight-program ${d?"live":""} ${v?"past":""}"
        role="button"
        tabindex="0"
        @click=${()=>this._playTonightProgram(t,e)}
        @keydown=${P=>this._activateOnKey(P,()=>this._playTonightProgram(t,e))}
      >
        ${t.thumbnail?S`<img class="tonight-program-thumb" src=${t.thumbnail} loading="lazy" @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"} />`:""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${n} - ${i}
            ${d?S`<span class="live-indicator">EN DIRECT</span>`:""}
          </div>
          <div class="tonight-program-title">${t.title}</div>
          ${t.description?S`<div class="tonight-program-description">${t.description}</div>`:""}
        </div>
      </div>
    `}_activateOnKey(t,e){(t.key==="Enter"||t.key===" "||t.key==="Spacebar")&&(t.preventDefault(),e())}_tonightToProgramId(t){let e=t.split(":");return e[0]!=="tonight_program"||e.length<6?t:`program:${e[1]}:${e[4]}:${e[5]}`}async _playTonightProgram(t,e){let n=this._getEntityId();if(!n)return;this._episodePlaylist=[],this._episodeIndex=-1;let i=this._tonightToProgramId(t.mediaContentId);this._selectedChannel={id:e.id,name:e.name,thumbnail:e.thumbnail,mediaContentId:i,currentProgram:{title:t.title,start:t.start,end:t.end}},this._playerError=null;let l=Date.now();this._isLive=t.start<=l&&t.end>l,this._isLive?(this._programStart=t.start,this._programEnd=t.end):(this._programStart=null,this._programEnd=null),this._initPlaybackFlags();try{let d=this._buildPlayMediaId(i);await this.hass.callService("media_player","play_media",{entity_id:n,media_content_id:d,media_content_type:"video"})}catch(d){console.error("[Molotov Panel] Play tonight program failed:",d),this._playerError=d.message||"Erreur de lecture",this._castLoading=!1}}_renderRecordingItem(t){let e=t.mediaContentId,n=this._expandedRecordings[e],i=this._recordingEpisodes[e]||[],l=this._loadingRecordingEpisodes[e],d=this._recordingEpisodes[e]!==void 0,v=!t.isFolder||d&&i.length<=1;return S`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${P=>this._toggleRecordingExpand(P,t)}
          @keydown=${P=>this._activateOnKey(P,()=>this._toggleRecordingExpand(P,t))}
        >
          ${v?S`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`:S`<ha-icon
                class="expand-icon ${n?"expanded":""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${t.thumbnail?S`<img
                class="recording-thumb"
                src=${t.thumbnail}
                loading="lazy"
                @load=${P=>P.target.style.display=""} @error=${P=>P.target.style.display="none"}
              />`:S`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${t.title}</div>
            ${t.description?S`<div class="recording-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?S`
              <div class="episodes-list">
                ${l?S`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(P=>S`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playRecordingEpisode(P,t.title)}
                          @keydown=${B=>this._activateOnKey(B,()=>this._playRecordingEpisode(P,t.title))}
                        >
                          ${P.thumbnail?S`<img class="episode-thumb" src=${P.thumbnail} loading="lazy" @load=${B=>B.target.style.display=""} @error=${B=>B.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${P.title}</div>
                            ${P.description?S`<div class="episode-desc">${P.description}</div>`:""}
                          </div>
                        </div>
                      `):S`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderSearchResults(){return S`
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
        ${this._searching?S`<div class="loading">Recherche...</div>`:this._searchResults.length>0?S`
              <div class="channel-list">
                ${this._searchResults.map(t=>this._renderSearchResultItem(t))}
              </div>
            `:S`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `}_renderSearchResultItem(t){let e=t.mediaContentId,n=this._expandedResults[e],i=this._resultEpisodes[e]||[],l=this._loadingEpisodes[e];return S`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${d=>this._toggleResultExpand(d,t)}
          @keydown=${d=>this._activateOnKey(d,()=>this._toggleResultExpand(d,t))}
        >
          <ha-icon
            class="expand-icon ${n?"expanded":""}"
            icon="mdi:chevron-right"
          ></ha-icon>
          ${t.thumbnail?S`<img class="search-result-thumb" src=${t.thumbnail} loading="lazy" @load=${d=>d.target.style.display=""} @error=${d=>d.target.style.display="none"} />`:""}
          <div class="search-result-info">
            <div class="search-result-title">${t.title}</div>
            ${t.description?S`<div class="search-result-subtitle">${t.description}</div>`:""}
          </div>
        </div>
        ${n?S`
              <div class="episodes-list">
                ${l?S`<div class="episodes-loading">Chargement des episodes...</div>`:i.length>0?i.map(d=>S`
                        <div
                          class="episode-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playEpisode(d,t.title)}
                          @keydown=${v=>this._activateOnKey(v,()=>this._playEpisode(d,t.title))}
                        >
                          ${d.thumbnail?S`<img class="episode-thumb" src=${d.thumbnail} loading="lazy" @load=${v=>v.target.style.display=""} @error=${v=>v.target.style.display="none"} />`:""}
                          <div class="episode-info">
                            <div class="episode-title">${d.title}</div>
                            ${d.description?S`<div class="episode-desc">${d.description}</div>`:""}
                          </div>
                        </div>
                      `):S`<div class="episodes-empty">Aucun episode disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderChannelItem(t){let e=t.currentProgram,n=e?.start?this._formatClockTime(e.start):"",i=e?.end?this._formatClockTime(e.end):"",l=n&&i?`${n} - ${i}`:"",d=this._expandedChannels[t.id],v=this._channelPrograms[t.id]||[],P=this._loadingPrograms[t.id];return S`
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
                ${l?S`<span class="program-time">(${l})</span>`:""}
              </div>
              ${e?.description?S`<div class="program-next">${e.description}</div>`:""}
            </div>
          </div>
          <div class="channel-actions">
            <button
              class="replay-btn ${d?"expanded":""}"
              @click=${B=>this._toggleChannelExpand(B,t)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${d?S`
              <div class="replay-list">
                ${P?S`<div class="replay-loading">Chargement...</div>`:v.length>0?v.map(B=>S`
                        <div
                          class="replay-item"
                          role="button"
                          tabindex="0"
                          @click=${()=>this._playReplay(B)}
                          @keydown=${et=>this._activateOnKey(et,()=>this._playReplay(B))}
                        >
                          ${B.thumbnail?S`<img class="replay-thumb" src=${B.thumbnail} loading="lazy" @load=${et=>et.target.style.display=""} @error=${et=>et.target.style.display="none"} />`:""}
                          <div class="replay-item-info">
                            <span class="replay-item-title">${B.title}</span>
                            ${B.description?S`<span class="replay-item-desc">${B.description}</span>`:""}
                          </div>
                        </div>
                      `):S`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `:""}
      </div>
    `}_renderMiniCastBar(){return S`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle||"Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._isLive?S`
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
    `}_renderPlayer(){let t=this._getProgressPercent(),e=this._selectedAudioIndex>=0&&this._audioTracks[this._selectedAudioIndex]?this._audioTracks[this._selectedAudioIndex].label:"Audio",n=this._selectedTextIndex>=0&&this._textTracks[this._selectedTextIndex]?this._textTracks[this._selectedTextIndex].label:"Off";return S`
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

            ${this._playerLoading?S`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`:""}

            ${this._playerError?S`<div class="player-error">${this._playerError}</div>`:""}

            ${this._showPlayOverlay?S`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `:""}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused?"":"autohide"}">
              <div class="progress-container">
                ${this._isLive&&this._programStart?S`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:S`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleProgressClick}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?S`<span>${this._formatClockTime(this._programEnd)}</span>`:S`<span>${this._formatTime(this._duration)}</span>`}
                ${this._isLive?S`<span class="live-badge">LIVE</span>`:""}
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
                  ${this._adOffer?S`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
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
                  ${this._audioTracks.length>1?S`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleAudioMenu}>
                            <ha-icon icon="mdi:volume-source"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${e}</span>
                          </button>
                          ${this._showAudioMenu?S`
                                <div class="track-menu">
                                  ${this._audioTracks.map(i=>S`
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

                  ${this._textTracks.length>0?S`
                        <div class="track-menu-container">
                          <button class="icon-btn" @click=${this._toggleTextMenu}>
                            <ha-icon icon="mdi:subtitles"></ha-icon>
                            <span style="font-size: 11px; margin-left: 2px;">${n}</span>
                          </button>
                          ${this._showTextMenu?S`
                                <div class="track-menu">
                                  <div
                                    class="track-menu-item ${this._selectedTextIndex===-1?"selected":""}"
                                    @click=${()=>this._selectTextTrack(-1)}
                                  >
                                    Off
                                  </div>
                                  ${this._textTracks.map(i=>S`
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
    `}_renderCastPlayer(){let t=this._getProgressPercent();return S`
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
                ${this._isLive&&this._programStart?S`<span>${this._formatClockTime(Date.now()-(this._liveDelay||0))}</span>`:S`<span>${this._formatTime(this._currentTime)}</span>`}
                <div class="progress-bar" @click=${this._handleCastSeek}>
                  <div class="progress-filled" style="width: ${t}%"></div>
                </div>
                ${this._isLive&&this._programEnd?S`<span>${this._formatClockTime(this._programEnd)}</span>`:S`<span>${this._formatTime(this._duration)}</span>`}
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
                  ${this._castSkipTo!==null?S`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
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
    `}_renderMultiCastBar(){let t=Object.entries(this._activeCasts||{});return t.length<=1?"":S`
      <div class="multi-cast-bar">
        ${t.map(([e,n])=>{let i=e===this._focusedCastHost,l=n.title||e,d=n.state==="playing";return S`
            <div
              class="cast-chip ${i?"focused":""}"
              role="button"
              tabindex="0"
              @click=${()=>this._focusCast(e)}
              @keydown=${v=>this._activateOnKey(v,()=>this._focusCast(e))}
            >
              <span class="chip-icon">
                <ha-icon icon=${d?"mdi:cast-connected":"mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${l}</span>
              <span class="chip-stop" @click=${v=>this._stopSpecificCast(v,e)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `})}
      </div>
    `}async _focusCast(t){let e=this._getEntityId();if(!e)return;let n=this._activeCasts[t];if(!n)return;let i=t;try{await this.hass.callService("media_player","select_source",{entity_id:e,source:i}),this._focusedCastHost=t,this._castTarget=t,this._castTitle=n.title||"En cours de lecture",console.log("[Molotov Panel] Focused cast:",t)}catch(l){console.error("[Molotov Panel] Focus cast failed:",l)}}async _stopSpecificCast(t,e){t.stopPropagation();let n=this._getEntityId();if(!n||!this._activeCasts[e])return;let l=e;try{await this.hass.callService("media_player","select_source",{entity_id:n,source:l}),await new Promise(d=>setTimeout(d,200)),await this.hass.callService("media_player","media_stop",{entity_id:n}),console.log("[Molotov Panel] Stopped cast:",e)}catch(d){console.error("[Molotov Panel] Stop specific cast failed:",d)}}async _stopCastPlayback(){let t=this._getEntityId();if(t){try{await this.hass.callService("media_player","media_stop",{entity_id:t})}catch(e){console.error("[Molotov Panel] Stop cast failed:",e)}this._castPlaying=!1,this._castTarget=null,this._castTitle=null,this._activeCasts={},this._focusedCastHost=null,this._castSkipTo=null,this._stopCastProgressUpdate(),this._castMinimized=!1,this._castLoading=!1,this._episodePlaylist=[],this._episodeIndex=-1}}async _toggleCastPlayPause(){let t=this._getEntityId();if(t)try{this._paused?await this.hass.callService("media_player","media_play",{entity_id:t}):await this.hass.callService("media_player","media_pause",{entity_id:t})}catch(e){console.error("[Molotov Panel] Play/pause cast failed:",e)}}async _castSkipForward(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","media_next_track",{entity_id:t})}catch(e){console.error("[Molotov Panel] Skip forward failed:",e)}}_setCastPosition(t){this._currentTime=t,this._castBasePosition=t,this._castPositionUpdatedAt=Date.now()/1e3}async _castSeek(t){let e=this._getEntityId();if(e)try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:t}),this._setCastPosition(t)}catch(n){console.error("[Molotov Panel] Cast seek failed:",n)}}async _castSeekBeginning(){await this._castSeek(0)}async _castSkipBack30(){await this._castSeek(Math.max(0,this._currentTime-30))}async _castSkipBack10(){await this._castSeek(Math.max(0,this._currentTime-10))}async _castSkipAd(){this._castSkipTo!==null&&await this._castSeek(this._castSkipTo)}async _handleCastSeek(t){let e=this._getEntityId();if(!e||!this._duration)return;let i=t.currentTarget.getBoundingClientRect(),d=(t.clientX-i.left)/i.width*this._duration;try{await this.hass.callService("media_player","media_seek",{entity_id:e,seek_position:d}),this._setCastPosition(d)}catch(v){console.error("[Molotov Panel] Seek failed:",v)}}async _handleCastVolumeChange(t){let e=this._getEntityId();if(!e)return;let n=parseFloat(t.target.value);this._volume=n;try{await this.hass.callService("media_player","volume_set",{entity_id:e,volume_level:n})}catch(i){console.error("[Molotov Panel] Volume change failed:",i)}}async _toggleCastMute(){let t=this._getEntityId();if(t)try{await this.hass.callService("media_player","volume_mute",{entity_id:t,is_volume_muted:!this._muted}),this._muted=!this._muted}catch(e){console.error("[Molotov Panel] Mute toggle failed:",e)}}};customElements.define("molotov-panel",Dn);console.log(`[Molotov Panel] Registered - v${di}`);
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
