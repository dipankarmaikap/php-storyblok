var $t=Object.defineProperty;var Vt=(e)=>e;function Ht(e,t){this[e]=Vt.bind(null,t)}var zt=(e,t)=>{for(var i in t)$t(e,i,{get:t[i],enumerable:!0,configurable:!0,set:Ht.bind(t,i)})};var b=(e,t,i)=>()=>{if(e)try{t=e(e=0)}catch(n){i=[n]}if(i)throw i[0];return t};var mi=(e)=>!!e&&e.nodeType===Node.ELEMENT_NODE,fi=(e,t)=>{let i=e;for(;mi(i);){if(i.hasAttribute(t))return i;i=i.parentNode}return null},R=(e)=>{let t=fi(e,"data-blok-c");if(!t)return null;let i=t.getAttribute("data-blok-c");return i===null?null:JSON.parse(i)},je=(e,t)=>e.contains(t),x=(e)=>document.querySelector(`[data-blok-uid="${e}"]`),be=(e)=>{let t=e.getBoundingClientRect();return t.top<0&&t.top+t.height>=0||t.top>=0&&t.top<=(window.innerHeight||document.documentElement.clientHeight)};var ve=()=>{};var D="data-blok-f",Ye="data-blok-c",qe=({storyId:e,blokUid:t,field:i})=>`${e}:${t}:${i}`;var ye=()=>{};var Ke=(e)=>{if(!(e instanceof Element))return null;let t=e.closest(`[${D}], [${Ye}]`);if(!t)return null;let i=t.getAttribute(D);if(!i)return null;let n=null;try{n=R(t)}catch{return null}return!(n!=null&&n.id)||!(n!=null&&n.uid)?null:{element:t,blok:n,field:i,key:qe({storyId:n.id,blokUid:n.uid,field:i})}};var We=b(()=>{ve();ye()});var Ge;var Je=b(()=>{Ge={FIELD_OVERLAY:"storyblok__field-overlay"}});class ge{constructor(e){V(this,"resolvedField"),V(this,"fieldSchemas"),V(this,"fieldValue"),V(this,"_originalChildNodes"),V(this,"onCommitCb"),this.resolvedField=null,this.fieldSchemas=null,this.onCommitCb=e,this.fieldValue=void 0,this._originalChildNodes=null}resetResolvedField(){this.resolvedField=null}onResolvedField(e){this.resolvedField=e}onFieldSchemas(e){this.fieldSchemas=e}onClick(e){this.resolvedField=Ke(e)}onEditedBlok(e){var t,i,n;if(!this.fieldSchemas||!Object.keys(this.fieldSchemas).length||!((t=this.resolvedField)!=null&&t.field)||!((i=this.resolvedField)!=null&&i.blok))return!1;let{field:o,blok:r}=this.resolvedField,{blok:s}=e,a=(n=this.fieldSchemas[r.name])==null?void 0:n[o];return s.uid!==r.uid||s.id!==r.id||!((a==null?void 0:a.type)==="text"||(a==null?void 0:a.type)==="textarea")?!1:a!=null&&a.editable?"editable":"readonly"}onFieldValueChange(e){let t=e.target;(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement)&&(this.fieldValue=t.value)}activateTextEditing(){var e,t;if(!this.resolvedField)return null;let{field:i,blok:n,element:o}=this.resolvedField;if(!this.fieldSchemas)return null;let r=(e=this.fieldSchemas[n.name])==null?void 0:e[i],s=(r==null?void 0:r.type)==="text",a=(r==null?void 0:r.type)==="textarea";if(s||a){let h=((t=o.textContent)==null?void 0:t.trim())??"",v=getComputedStyle(o),u=a?document.createElement("textarea"):document.createElement("input");u.setAttribute("class",`${Ge.FIELD_OVERLAY}-input`),u.value=h,u.style.fontFamily=v.fontFamily,u.style.fontSize=v.fontSize,u.style.fontWeight=v.fontWeight,u.style.color=v.color,u.style.lineHeight=v.lineHeight,u.style.letterSpacing=v.letterSpacing,u.style.textAlign=v.textAlign,u.style.width="100%",u.style.height=v.height,a&&(u.style.whiteSpace="pre-wrap",u.style.overflowWrap="break-word",u.style.overflowY="auto"),u.addEventListener("change",this.onFieldValueChange.bind(this)),u.addEventListener("input",this.onFieldValueChange.bind(this));let w=Array.from(o.childNodes);return this._originalChildNodes=w,o.textContent="",o.appendChild(u),u.focus(),u}return null}removeEditElement(){if(!this.resolvedField)return;let{element:e}=this.resolvedField,t=e.querySelector("input, textarea");t&&(t.remove(),this.fieldValue!==void 0?(e.textContent=this.fieldValue,this.onCommitCb(this.fieldValue)):e.append(...this._originalChildNodes??[]),this._originalChildNodes=null,this.fieldValue=void 0)}cancelFieldEdit(){this.fieldValue=void 0,this.removeEditElement()}destroy(){this.removeEditElement(),this.resolvedField=null,this.fieldSchemas=null,this.onCommitCb=()=>{},this.fieldValue=void 0}}var pi,bi=(e,t,i)=>(t in e)?pi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i,V=(e,t,i)=>bi(e,typeof t!="symbol"?t+"":t,i);var Xe=b(()=>{We();Je();pi=Object.defineProperty});var vi=(e)=>{let t={};try{let i=e.replace(/\\/g,"");t=JSON.parse(i)}catch{console.error("Error parsing json",e)}return t},Qe=(e)=>{let t=[],i=()=>NodeFilter.FILTER_ACCEPT,n=document.createNodeIterator(e,NodeFilter.SHOW_COMMENT,i),o=null;for(;o=n.nextNode();)if(o.nodeValue&&o.nodeValue.indexOf("#storyblok#")>-1){let r=o.nodeValue.replace("#storyblok#",""),s=o,a=s.nextElementSibling||s.nextSibling,h=vi(r);h&&t.push({options:h,el:a})}return t};var Ze=()=>{};var et=(e)=>{let t="";return location.search.substr(1).split("&").forEach((i)=>{let n=i.split("=");n[0]===e&&(t=decodeURIComponent(n[1]))}),t};var tt=()=>{};var yi=(e,t,i)=>typeof e!="string"?"":e.toString().replace(/([A-Z])/g," $1").trim().toLowerCase().replace(/[_-]/g," ").replace(/(?:^|\s)\S/g,function(n,o){return n.toUpperCase()}),Ee=(e)=>e&&e.display_name?e.display_name:yi(e.name);var it=()=>{};var ne=(e)=>{let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("viewBox",e.viewBox),t.setAttribute("class",e.svgClass);let i=document.createElementNS(t.namespaceURI,"path");return i.setAttribute("d",e.path),i.setAttribute("fill",e.pathFill),i.setAttribute("transform",e.pathTransform?e.pathTransform:"translate(0 0)"),t.appendChild(i),t};var nt=()=>{};class ke{constructor(e){H(this,"fieldOverlay"),H(this,"fieldOverlayLabel"),H(this,"fieldOverlayEditBtn"),H(this,"_fieldOverlayText"),H(this,"_boundEditBtnClick"),this.appVersion="v1",this.inEditor=!0,this.initialized=!1,this.currentUid=null,this.storyId="",this.componentNames={},this.outlineOnMoveInterval=null,this.calcInterval=null,this.canAddBlocks=!1,this.canMoveForward=!1,this.canMoveBackward=!1,this.canDeleteBlocks=!1,this.navigationBreadcrumbs=[],this.focusState=!1,this.actionsEnabled=!1,this.hinter=null,this.highlighter=null,this.overlay=null,this.componentBase=null,this.componentLabel=null,this.breadcrumbsButtonMenu=null,this.breadcrumbsMenu=null,this.actionsMenu=null,this.actionsMenuButton=null,this.actionsMenuItems=null,this.fieldOverlay=null,this.fieldOverlayLabel=null,this.fieldOverlayEditBtn=null,this._fieldOverlayText=null,this._boundEditBtnClick=null,this._decoratedElements=[],this._onMessage=null,this._onMouseMove=null,this._onWindowClick=null,this.inlineEditing=new ge(this.onCommit.bind(this)),this.events={input:[],change:[],published:[],unpublished:[],viewLiveVersion:[],enterEditmode:[],enterComponent:[],hoverComponent:[],highlightComponent:[],customEvent:[],pingBack:[],sessionReceived:[],editedBlok:[],deselectBlok:[],addedBlock:[],deletedBlock:[],movedBlock:[],duplicatedBlock:[]};let t={customParent:null,resolveRelations:null,resolveLinks:null,preventClicks:!1,initOnlyOnce:!0,fallbackLang:null};this.config={...t,...e},this.init()}get isInIframe(){return window.top!==window.self}get csProtocol(){let e=location.protocol.replace(":","");return e!=="http"&&e!=="https"&&(e="https"),e}get targetOrigin(){return this.config.customParent?this.config.customParent:et("_storyblok_env")==="stage"?`${this.csProtocol}://app-beta.storyblok.com`:`${this.csProtocol}://app.storyblok.com`}get lastBreadcrumbItem(){return this.navigationBreadcrumbs[this.navigationBreadcrumbs.length-1]||{}}isInEditor(){return this.inEditor}init(){if(document.body===null){console.error("Body tag not found. Please install the Storyblok bridge script inside the body tag");return}this.config.initOnlyOnce&&document.querySelectorAll(`.${l.HINT}`).length>0||this.isInIframe&&(this.resetAllEvents(),this.addMessageListener(),this.outlineOnMove(),this.buildBridgeStyles(),this.on("enterEditmode",this.enterEditmode),this.isInIframe&&this.sendDataToEditor({action:"initialized",config:this.config}),this.initialized=!0,oe+=1)}sendDataToEditor(e){window.parent.postMessage(e,this.targetOrigin)}buildBridgeStyles(){document.getElementById(l.STYLESHEET)?(this.hinter=document.querySelector(`.${l.HINT}`),this.highlighter=document.querySelector(`.${l.HIGHLIGHTER}`),this.overlay=document.querySelector(`.${l.OVERLAY}`),this.componentBase=document.querySelector(`.${l.COMPONENT_BASE}`),this.breadcrumbsButtonMenu=document.querySelector(`.${l.COMPONENT_BASE}-btn-parent`),this.breadcrumbsMenu=document.querySelector(`.${l.BREADCRUMBS_MENU}`),this.actionsMenuButton=document.querySelector(`.${l.COMPONENT_BASE}-btn-action`),this.actionsMenu=document.querySelector(`.${l.ACTIONS_MENU}`),this.componentLabel=document.querySelector(`.${l.COMPONENT_BASE} > .${l.COMPONENT_BASE}-label`),this.createActionsMenuItems()):(this.createBridgeStylesheet(),this.createHinter(),this.createHighlighter(),this.createOverlay(),this.createComponentContext())}createBridgeStylesheet(){let e=document.createElement("style");e.setAttribute("type","text/css"),e.id=l.STYLESHEET,"textContent"in e?e.textContent=ot:e.styleSheet.cssText=ot,document.getElementsByTagName("head")[0].appendChild(e)}createHinter(){this.hinter=document.createElement("div"),this.hinter.className=l.HINT,this.hideElement(this.hinter),document.body.appendChild(this.hinter)}createHighlighter(){this.highlighter=document.createElement("div"),this.highlighter.style.opacity=0,this.hideElement(this.highlighter),document.body.appendChild(this.highlighter)}createOverlay(){this.overlay=document.createElement("div"),this.overlay.setAttribute("class",l.OVERLAY),this.overlay.setAttribute("id",l.OVERLAY),this.hideElement(this.overlay),document.body.appendChild(this.overlay)}createFieldOverlay(){this.fieldOverlay=document.createElement("div"),this.fieldOverlay.setAttribute("class",l.FIELD_OVERLAY),this.fieldOverlay.setAttribute("id",l.FIELD_OVERLAY),this.fieldOverlayLabel=document.createElement("span"),this.fieldOverlayLabel.setAttribute("class",`${l.FIELD_OVERLAY}-label`);let e=ne({viewBox:"0 0 24 24",svgClass:`${l.FIELD_OVERLAY}-icon`,path:"M6.66602 8.66663V6.66663H17.3327V8.66663M9.99935 17.3333H13.9993M11.9993 6.66663V17.3333",pathFill:"none"});e.setAttribute("width","20"),e.setAttribute("height","20");let t=e.querySelector("path");t&&(t.setAttribute("stroke","var(--accent-content-green_cyan, #13523B)"),t.setAttribute("stroke-width","1.5"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round")),this.fieldOverlayLabel.appendChild(e),this._fieldOverlayText=document.createTextNode(""),this.fieldOverlayLabel.appendChild(this._fieldOverlayText),this.fieldOverlayEditBtn=document.createElement("button"),this.fieldOverlayEditBtn.setAttribute("class",`${l.FIELD_OVERLAY}-edit`),this.fieldOverlayEditBtn.textContent="Edit",this._boundEditBtnClick=this.onFieldOverlayEditBtnClick.bind(this),this.fieldOverlayEditBtn.addEventListener("click",this._boundEditBtnClick);let i=document.createElement("div");i.setAttribute("class",`${l.FIELD_OVERLAY}-bar`),i.appendChild(this.fieldOverlayLabel),i.appendChild(this.fieldOverlayEditBtn),this.fieldOverlay.appendChild(i),this.hideElement(this.fieldOverlay),document.body.appendChild(this.fieldOverlay)}setFieldOverlayEditBtnVisibility(e){this.fieldOverlayEditBtn&&(this.fieldOverlayEditBtn.style.display=e?"flex":"none")}onCommit(e){let t=this.inlineEditing.resolvedField;!this.initialized||!t||this.sendDataToEditor({action:"fieldChange",fieldData:{blok:t.blok,fieldName:t.field,updatedText:e}})}onFieldOverlayEditBtnClick(e){var t;if(e==null||e.stopPropagation(),!this.inlineEditing.fieldSchemas||!this.inlineEditing.resolvedField)return null;let{field:i,element:n,blok:o}=this.inlineEditing.resolvedField,r=(t=this.inlineEditing.fieldSchemas[o.name])==null?void 0:t[i];if(!(r!=null&&r.editable))return;let s=this.inlineEditing.activateTextEditing();s!==null&&(s.addEventListener("blur",()=>{s.isConnected&&(this.inlineEditing.removeEditElement(),this.showFieldOverlay(i,n))}),s.addEventListener("keydown",(a)=>{a instanceof KeyboardEvent&&a.key==="Escape"&&(this.inlineEditing.cancelFieldEdit(),this.showFieldOverlay(i,n))}),requestAnimationFrame(()=>{this.initialized&&(this.showFieldOverlay(i,n),this.setFieldOverlayEditBtnVisibility(!0))}))}showFieldOverlay(e,t){var i,n;if(!this.fieldOverlay||!this.fieldOverlayEditBtn)return;this._fieldOverlayText&&(this._fieldOverlayText.nodeValue=e);let{top:o,left:r,width:s,height:a}=this.getElementOffset(t);this.fieldOverlay.style.top=`${o}px`,this.fieldOverlay.style.left=`${r}px`,this.fieldOverlay.style.width=`${s}px`,this.fieldOverlay.style.height=`${a}px`,this.fieldOverlay.style.minHeight="5px";let h=(i=this.inlineEditing.resolvedField)==null?void 0:i.blok;if(this.inlineEditing.fieldSchemas&&h){let v=(n=this.inlineEditing.fieldSchemas[h.name])==null?void 0:n[e];this.fieldOverlayEditBtn.disabled=!(v!=null&&v.editable)}this.showElement(this.fieldOverlay)}calculateElementPosition(e,t){if(!t)return this.hideElement(e),!1;let i=x(t);if(i){let{left:n,top:o,width:r,height:s}=this.getElementOffset(i);if(e===this.overlay){let a=i.getBoundingClientRect().top;e.classList.toggle(`${l.OVERLAY}--bottom`,a<=30)}return e.style.top=`${o}px`,e.style.left=`${n}px`,e.style.width=`${r}px`,e.style.height=`${s}px`,e.style.minHeight="5px",!0}return this.hideElement(e),!1}getElementOffset(e){let t=e.getBoundingClientRect(),i=window.pageXOffset||document.documentElement.scrollLeft,n=window.pageYOffset||document.documentElement.scrollTop;return{top:t.top+n,left:t.left+i,width:t.width,height:t.height}}resetAllEvents(){for(let e in this.events)this.events[e]=[]}addMessageListener(){window.addEventListener&&(this._onMessage&&window.removeEventListener("message",this._onMessage),this._onMessage=this.receiveMessageFromApp.bind(this),window.addEventListener("message",this._onMessage))}receiveMessageFromApp(e){e&&e.data&&e.data.action&&this.emit(e.data.action,e.data)}emit(e,...t){let i=this.events[e];if(!(!e||!i||!i.length))for(let n=0;n<i.length;n++)i[n].apply(this,t)}outlineOnMoveHandler(){document.body.classList.add(l.OUTLINE);let e=()=>{document.body.classList.remove(l.OUTLINE),this.hinter&&(this.hinter.style.opacity=0)};this.outlineOnMoveInterval&&clearTimeout(this.outlineOnMoveInterval),this.outlineOnMoveInterval=setTimeout(e,800)}outlineOnMove(){this._onMouseMove&&document.removeEventListener("mousemove",this._onMouseMove),this._onMouseMove=this.outlineOnMoveHandler.bind(this),document.addEventListener("mousemove",this._onMouseMove)}on(e,t){if(Array.isArray(e)){for(let i of e)this.subscribeEvent(i,t);return}this.subscribeEvent(e,t)}subscribeEvent(e,t){e==="input"&&(this.actionsEnabled=!0),this.events[e].indexOf(t)===-1&&this.events[e].push(t)}off(e,t){if(Array.isArray(e)){for(let i of e)this.unsubscribeEvent(i,t);return}this.unsubscribeEvent(e,t)}unsubscribeEvent(e,t){let i=this.events[e],n=i.indexOf(t);n!==-1&&(i.splice(n,1),e==="input"&&i.length===0&&(this.actionsEnabled=!1))}pingEditor(e){this.isInIframe?this.sendDataToEditor({action:"ping"}):(this.inEditor=!1,e(this)),this.on("pingBack",this.handlePingBack(e))}handlePingBack(e){return()=>{this.inEditor=!0,e(this)}}handleEditedBlok(e){var t;if(!this.initialized)return;this.navigationBreadcrumbs=e.breadcrumbs,this.canAddBlocks=e.canAddBlocks||!1,this.canMoveForward=e.canMoveForward||!1,this.canMoveBackward=e.canMoveBackward||!1,this.canDeleteBlocks=e.canDeleteBlocks||!1,this.updateComponentBase(e.blok);let i=this.inlineEditing.onEditedBlok(e);if(i===!1){let n=(t=this.inlineEditing.resolvedField)==null?void 0:t.blok,o=!!n&&(n.uid!==e.blok.uid||n.id!==e.blok.id);this.fieldOverlay&&!o&&this.hideElement(this.fieldOverlay)}else this.setFieldOverlayEditBtnVisibility(i==="editable")}handleAddMoveBlok(e){if(!this.initialized)return;let t=x(`${this.storyId}-${e.blockId}`);t&&this.handleOpenBlok(t)}handleDeselectBlock(){this.initialized&&(document.querySelectorAll("[data-blok-focused]").forEach((e)=>e.removeAttribute("data-blok-focused")),this.hideElement(this.overlay),this.fieldOverlay&&this.hideElement(this.fieldOverlay),this.inlineEditing.resetResolvedField(),this.setFieldOverlayEditBtnVisibility(!1))}handleDuplicatedBlok(e){this.initialized&&(this.handleDeselectBlock(),setTimeout(()=>{if(!this.initialized)return;let t=x(`${this.storyId}-${e.blockId}`);t&&this.handleOpenBlok(t)},500))}handleWindowClick(e){if(this.initialized){if(this.config.preventClicks&&(e.preventDefault(),e.stopPropagation()),this.inlineEditing.fieldSchemas!==null){this.inlineEditing.onClick(e.target);let{resolvedField:t}=this.inlineEditing;t!=null&&t.field&&t.element?this.showFieldOverlay(t.field,t.element):this.fieldOverlay&&this.hideElement(this.fieldOverlay)}else this.fieldOverlay&&this.hideElement(this.fieldOverlay);this.handleOpenBlok(e.target,e)}}handleOpenBlok(e,t){let i=R(e);if(i){t&&i.uid!==this.currentUid&&(t.preventDefault(),t.stopPropagation()),this.currentUid=i.uid,this.storyId=i.id,this.openBlok(i);return}t&&this.toggleFocusElement(e,!0)}enterEditmode(e){var t,i,n;let o=Qe(document.body);if(e&&"fieldSchemas"in e&&(this.inlineEditing.onFieldSchemas(e.fieldSchemas??null),this.fieldOverlay===null)){let r=document.querySelector(`.${l.FIELD_OVERLAY}`);if(r){this.fieldOverlay=r,this.fieldOverlayLabel=document.querySelector(`.${l.FIELD_OVERLAY}-label`),this.fieldOverlayEditBtn=document.querySelector(`.${l.FIELD_OVERLAY}-edit`),this._boundEditBtnClick&&((t=this.fieldOverlayEditBtn)==null||t.removeEventListener("click",this._boundEditBtnClick)),this._boundEditBtnClick=this.onFieldOverlayEditBtnClick.bind(this),(i=this.fieldOverlayEditBtn)==null||i.addEventListener("click",this._boundEditBtnClick);let s=(n=this.fieldOverlayLabel)==null?void 0:n.lastChild;this._fieldOverlayText=(s==null?void 0:s.nodeType)===Node.TEXT_NODE?s:null}else this.createFieldOverlay()}e&&e.appVersion&&(this.appVersion=e.appVersion),e&&e.componentNames&&(this.componentNames=e.componentNames),this._decoratedElements=[];for(let r=0;r<o.length;r++){let s=o[r].el,a=o[r].options;if(!s||s.nodeType!==Node.ELEMENT_NODE)continue;a.name=this.componentNames[a.name]||a.name,s.setAttribute("data-blok-c",JSON.stringify(a)),s.setAttribute("data-blok-uid",`${a.id}-${a.uid}`);let h=null;s.offsetHeight<5&&(h=s.style.getPropertyValue("min-height"),s.style["min-height"]="5px"),s.classList.add("storyblok__outline"),this._decoratedElements.push({el:s,previousMinHeight:h})}if(this.on("addedBlock",this.handleAddMoveBlok),this.on("duplicatedBlock",this.handleDuplicatedBlok),this.on("movedBlock",this.handleAddMoveBlok),this.on("enterComponent",this.enterComponent),this.on("highlightComponent",this.highlightComponent),this.on("hoverComponent",this.hoverComponent),this.on("editedBlok",this.handleEditedBlok),this.on("deselectBlok",this.handleDeselectBlock),e&&e.blockId&&this.config.setActiveBlock){let r=x(`${e.storyId}-${e.blockId}`);this.handleOpenBlok(r)}this._onWindowClick||(this._onWindowClick=this.handleWindowClick.bind(this)),window.addEventListener("click",this._onWindowClick),this.calcInterval!==null&&window.clearInterval(this.calcInterval),this.calcInterval=window.setInterval(()=>{var r;if(this.calculateElementPosition(this.overlay,`${this.storyId}-${this.currentUid}`),this.inlineEditing.fieldSchemas!==null){let{resolvedField:s}=this.inlineEditing;s!=null&&s.field&&((r=s.element)!=null&&r.isConnected)?this.showFieldOverlay(s.field,s.element):this.fieldOverlay&&this.hideElement(this.fieldOverlay)}},300)}highlightComponent(e){if(!this.initialized||!this.highlighter)return;this.highlighter.innerHTML="";let t=!1;for(let i=0;i<e.componentIds.length;i++){let n=`${e.storyId}-${e.componentIds[i]}`,o=x(n);if(o){let r=document.createElement("div");r.setAttribute("class",l.HIGHLIGHTER),this.highlighter.appendChild(r),this.calculateElementPosition(r,n),t=!0,e.componentId===e.componentIds[i]&&!be(o)&&typeof o.scrollIntoView<"u"&&o.scrollIntoView()}}this.highlighter.style.display=t?"block":"none",this.highlighter.style.opacity=t?1:0}hoverComponent(e){!this.initialized||!this.calculateElementPosition(this.hinter,`${e.storyId}-${e.componentId}`)||(this.hinter.style.opacity=1,this.hinter.style.display="block")}toggleFocusElement(e,t=!1){if(je(this.overlay,e))return;let i=this.inlineEditing.resolvedField;if(this.handleDeselectBlock(),i&&(e!=null&&e.contains(i.element))&&this.inlineEditing.fieldSchemas!==null&&(this.inlineEditing.onResolvedField(i),this.showFieldOverlay(i.field,i.element)),!t){e.setAttribute("data-blok-focused",!0),this.showFocusedElement(this.overlay),this.focusState=!1;return}this.focusState||this.sendDataToEditor({action:"noFocus"})}showFocusedElement(e){if(!this.currentUid){this.hideElement(e);return}this.showElement(e),this.calculateElementPosition(e,`${this.storyId}-${this.currentUid}`)}handleBlokActions(e){this.sendDataToEditor({action:e,blok:this.lastBreadcrumbItem}),e==="addBlockBefore"||e==="addBlockAfter"||e==="copy"?this.hideElement(this.actionsMenu):this.hideElement(this.overlay),(e==="moveForward"||e==="moveBackward")&&(this.focusState=!0)}hideElement(e){e.style.display="none"}showElement(e){e.style.display="block"}toggleElement(e){if(e.style.display==="block"){this.hideElement(e);return}this.showElement(e)}enterComponent(e){if(!this.initialized)return;let t=x(`${e.storyId}-${e.componentId}`),i=R(t);i&&(this.hinter.style.opacity=0,this.hinter.style.display="none",this.currentUid=i.uid,this.storyId=i.id,this.scrollIntoView(t),this.handleEditedBlok(e))}scrollIntoView(e){e&&!be(e)&&typeof e.scrollIntoView<"u"&&setTimeout(()=>{this.initialized&&e.scrollIntoView({behavior:"smooth",block:"start"})},100)}openBlok(e){this.sendDataToEditor({action:"edit",dataC:e,config:this.config})}createComponentContext(){this.createComponentBase(),this.createActionsMenu(),this.createActionsMenuItems(),this.createBreadcrumbsMenu(),this.createActionsMenuButton(),this.createBreadcrumbsMenuButton(),this.createComponentLabel(),this.createComponentButtonLabel()}createComponentBase(){this.componentBase=document.createElement("div"),this.componentBase.setAttribute("class",l.COMPONENT_BASE),this.componentBase.setAttribute("id",l.COMPONENT_BASE),this.overlay.append(this.componentBase)}createComponentLabel(){this.componentLabel=document.createElement("span"),this.componentLabel.setAttribute("class",`${l.COMPONENT_BASE}-label`),this.componentBase.prepend(this.componentLabel)}createComponentButtonLabel(){let e=document.createElement("span");e.setAttribute("class",`${l.COMPONENT_BASE}-label`),this.breadcrumbsButtonMenu.appendChild(e)}updateComponentLabel(e){document.querySelectorAll(`.${l.COMPONENT_BASE}-label`).forEach((t)=>t.innerText=this.componentNames[e.name]||Ee(e))}updateComponentBase(e){this.hideElement(this.actionsMenu),this.hideElement(this.breadcrumbsMenu),this.overlay.classList.add(`${l.OVERLAY}--clicked`),setTimeout(()=>{this.initialized&&this.overlay.classList.remove(`${l.OVERLAY}--clicked`)},400),this.navigationBreadcrumbs.length>1?(this.updateBreadcrumbsMenu(this.navigationBreadcrumbs),this.actionsEnabled?this.updateActionsMenu():(this.componentBase.setAttribute("class",`${l.COMPONENT_BASE} ${l.COMPONENT_BASE}--simple`),this.hideElement(this.actionsMenuButton)),this.hideElement(this.componentLabel)):(this.hideElement(this.breadcrumbsButtonMenu),this.hideElement(this.actionsMenuButton),this.showElement(this.componentLabel)),this.updateComponentLabel(e);let t=x(`${this.storyId}-${e.uid}`);t&&this.toggleFocusElement(t)}createBreadcrumbsMenuButton(){this.breadcrumbsButtonMenu=document.createElement("button"),this.breadcrumbsButtonMenu.setAttribute("class",`${l.COMPONENT_BASE}-btn ${l.COMPONENT_BASE}-btn-parent`),this.breadcrumbsButtonMenu.prepend(ne({viewBox:"0 0 24 24",svgClass:`${l.COMPONENT_BASE}-svg`,path:"M13.73 14.284l-2.197-2.216 2.197-2.217a1.051 1.051 0 000-1.477 1.03 1.03 0 00-1.465 0l-2.93 2.955a1.043 1.043 0 00-.287.554l-.014.123v.123c.014.247.115.489.301.677l2.93 2.956a1.03 1.03 0 001.465 0 1.051 1.051 0 000-1.478z",pathFill:"#ffffff"})),this.breadcrumbsButtonMenu.addEventListener("click",()=>{this.toggleElement(this.breadcrumbsMenu),this.hideElement(this.actionsMenu)}),this.componentBase.prepend(this.breadcrumbsButtonMenu)}createBreadcrumbsMenu(){this.breadcrumbsMenu=document.createElement("div"),this.breadcrumbsMenu.setAttribute("class",l.BREADCRUMBS_MENU),this.breadcrumbsMenu.setAttribute("id",l.BREADCRUMBS_MENU),this.componentBase.append(this.breadcrumbsMenu)}updateBreadcrumbsMenu(e){this.breadcrumbsMenu.innerHTML="";let t=[];for(let i=0;i<e.length;i++){t[i]=document.createElement("button"),t[i].innerHTML=Ee({display_name:this.componentNames[e[i].component],name:e[i].component});let n=e[i];t[i].addEventListener("click",(o)=>{o.stopPropagation(),this.currentUid=n._uid,this.openBlok({id:this.storyId,uid:n._uid,name:n.component})}),t[i].classList.add(`${l.BREADCRUMBS_MENU}__menu-item`),e[i]._uid===this.currentUid&&(t[i].classList.add(`${l.BREADCRUMBS_MENU}__menu-item--selected`),t[i].setAttribute("disabled",!0)),this.breadcrumbsMenu.appendChild(t[i]),this.breadcrumbsButtonMenu.style.display="flex"}}createActionsMenuButton(){this.actionsMenuButton=document.createElement("button"),this.actionsMenuButton.setAttribute("class",`${l.COMPONENT_BASE}-btn ${l.COMPONENT_BASE}-btn-action`),this.actionsMenuButton.setAttribute("aria-label","Block actions"),this.actionsMenuButton.prepend(ne({viewBox:"0 0 24 24",svgClass:`${l.COMPONENT_BASE}-svg`,path:"M7.5 11a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm10 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-5 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3z",pathFill:"#ffffff"})),this.actionsMenuButton.addEventListener("click",()=>{this.toggleElement(this.actionsMenu),this.breadcrumbsMenu&&this.hideElement(this.breadcrumbsMenu)}),this.componentBase.append(this.actionsMenuButton)}createActionsMenuItems(){this.actionsMenuItems=[{eventFunction:()=>this.handleBlokActions.bind(this,"addBlockBefore"),innerHTML:"Add Block Before",order:0,show:()=>this.canAddBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"addBlockAfter"),innerHTML:"Add Block After",order:1,show:()=>this.canAddBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"duplicateBlock"),innerHTML:"Duplicate",order:2,show:()=>this.canAddBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"copy"),innerHTML:"Copy",order:3,show:()=>this.appVersion==="v2"},{separator:!0,order:4,show:()=>this.canAddBlocks&&this.canMoveForward||!!(this.canMoveBackward&&this.lastBreadcrumbItem._parentindex)},{eventFunction:()=>this.handleBlokActions.bind(this,"moveForward"),innerHTML:"Move Forward",order:5,show:()=>this.canMoveForward},{eventFunction:()=>this.handleBlokActions.bind(this,"moveBackward"),innerHTML:"Move Backward",order:6,show:()=>this.canMoveBackward&&this.lastBreadcrumbItem._parentindex},{separator:!0,order:7,show:()=>this.canAddBlocks&&this.canDeleteBlocks},{eventFunction:()=>this.handleBlokActions.bind(this,"deleteBlock"),className:`${l.ACTIONS_MENU}__menu-item--delete`,innerHTML:"Delete",order:8,show:()=>this.canDeleteBlocks}]}createActionsMenu(){this.actionsMenu=document.createElement("div"),this.actionsMenu.setAttribute("class",l.ACTIONS_MENU),this.actionsMenu.setAttribute("id",l.ACTIONS_MENU),this.componentBase.append(this.actionsMenu)}updateActionsMenu(){this.actionsMenu.innerHTML="";let e=`${l.ACTIONS_MENU}__menu-item`,t="button",i="click";this.actionsMenuItems.sort((n,o)=>n.order>o.order?1:o.order>n.order?-1:0).forEach((n)=>{if(n.separator&&n.show()){this.actionsMenu.appendChild(document.createElement("hr"));return}let o=document.createElement(n.element?n.element:t);o.classList.add(e),n.className&&o.classList.add(n.className),o.innerHTML=n.innerHTML,n.eventFunction&&o.addEventListener(n.event?n.event:i,n.eventFunction()),n.show()&&this.actionsMenu.appendChild(o)}),this.actionsMenuButton.style.display="flex"}destroy(){if(this._onMessage&&(window.removeEventListener("message",this._onMessage),this._onMessage=null),this._onMouseMove&&(document.removeEventListener("mousemove",this._onMouseMove),this._onMouseMove=null),this._onWindowClick&&(window.removeEventListener("click",this._onWindowClick),this._onWindowClick=null),this.outlineOnMoveInterval&&(clearTimeout(this.outlineOnMoveInterval),this.outlineOnMoveInterval=null),this.calcInterval!==null&&(clearInterval(this.calcInterval),this.calcInterval=null),this.initialized&&(oe=Math.max(0,oe-1)),this.initialized&&oe===0){document&&document.body&&document.body.classList.remove(l.OUTLINE);try{document.querySelectorAll("[data-blok-focused]").forEach((t)=>t.removeAttribute("data-blok-focused"))}catch(t){console.error(t)}this._decoratedElements.forEach(({el:t,previousMinHeight:i})=>{t.removeAttribute("data-blok-c"),t.removeAttribute("data-blok-uid"),t.classList.remove("storyblok__outline"),i!==null&&(i===""?t.style.removeProperty("min-height"):t.style.setProperty("min-height",i),t.getAttribute("style")===""&&t.removeAttribute("style"))});let e=(t)=>{t&&t.parentNode&&t.parentNode.removeChild(t)};e(this.overlay),e(this.fieldOverlay),e(this.hinter),e(this.highlighter),this.fieldOverlayEditBtn&&this._boundEditBtnClick&&this.fieldOverlayEditBtn.removeEventListener("click",this._boundEditBtnClick),this.fieldOverlay=null,this.fieldOverlayLabel=null,this.fieldOverlayEditBtn=null,this._fieldOverlayText=null,this._boundEditBtnClick=null,e(document.getElementById(l.STYLESHEET))}this._decoratedElements=[],this.resetAllEvents(),this.inlineEditing.destroy(),this.hinter=null,this.highlighter=null,this.overlay=null,this.componentBase=null,this.componentLabel=null,this.breadcrumbsButtonMenu=null,this.breadcrumbsMenu=null,this.actionsMenu=null,this.actionsMenuButton=null,this.actionsMenuItems=null,this.currentUid=null,this.storyId="",this.navigationBreadcrumbs=[],this.canAddBlocks=!1,this.canMoveForward=!1,this.canMoveBackward=!1,this.canDeleteBlocks=!1,this.focusState=!1,this.actionsEnabled=!1,this.initialized=!1}}var gi,Ei=(e,t,i)=>(t in e)?gi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i,H=(e,t,i)=>Ei(e,typeof t!="symbol"?t+"":t,i),ki=(e)=>e,_i,ot,l,oe=0;var rt=b(()=>{Xe();ve();Ze();tt();it();nt();gi=Object.defineProperty,_i=ki,ot=_i`
  @keyframes smoke {
    from {
      background-color: rgba(89, 197, 198, 0);
    }
    to {
      background-color: rgba(89, 197, 198, 0.5);
    }
  }

  .storyblok--outlined .storyblok__outline,
  .storyblok--outlined [data-blok-c] {
    outline: 1px dashed rgba(182, 186, 191, 0.5);
  }

  .storyblok--outlined .storyblok__outline[data-blok-focused='true'],
  .storyblok--outlined [data-blok-c][data-blok-focused='true'] {
    outline: 0;
  }

  .storyblok__hint {
    box-sizing: border-box;
    outline: 1px solid #05807f;
    pointer-events: none;
    position: absolute;
    transition: opacity 0.2s ease;
    z-index: 16777272;
  }

  .storyblok__highlight {
    background: rgba(89, 197, 198, 0.2);
    outline: 1px solid #05807f;
    pointer-events: none;
    position: absolute;
    transition: opacity 0.2s ease;
    z-index: 16777270;
  }

  .storyblok__overlay {
    box-shadow: 0 0 8px 2px rgba(34, 42, 69, 0.07);
    box-sizing: border-box;
    outline: 1px solid #05807f;
    pointer-events: none;
    position: absolute;
    z-index: 16777273;
  }

  .storyblok__field-overlay {
    border: 1px solid var(--border-brand_primary, #05807f);
    box-sizing: border-box;
    pointer-events: none;
    position: absolute;
    z-index: 16777274;
  }

  .storyblok__field-overlay-input {
    background: #c1ddfb;
    border: none;
    box-sizing: border-box;
    display: block;
    height: 100%;
    margin: 0;
    outline: none;
    padding: 0;
    resize: none;
    width: 100%;
  }

  .storyblok__field-overlay-bar {
    display: flex;
    gap: 5px;
    left: -1px;
    position: absolute;
    top: -25px;
  }

  .storyblok__field-overlay-label {
    align-items: center;
    background: var(--accent-background-green_cyan, #d7f4e3);
    border-radius: var(--radius-sm, 6px);
    color: var(--accent-content-green_cyan, #13523b);
    display: flex;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    gap: 5px;
    letter-spacing: 0;
    line-height: 140%;
    opacity: 1;
    padding: 2px 6px;
    text-transform: capitalize;
    white-space: nowrap;
  }

  .storyblok__field-overlay-edit {
    align-items: center;
    background: #f7f8fa;
    border: 1px solid #dfe3e8;
    border-radius: var(--radius-sm, 6px);
    color: inherit;
    cursor: pointer;
    display: none;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    font-size: 14px;
    font-weight: 500;
    line-height: 140%;
    padding: 2px 8px;
    pointer-events: auto;
    white-space: nowrap;
  }

  .storyblok__field-overlay-edit:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  .storyblok__overlay-menu {
    background-color: #05807f;
    border-radius: 5px;
    display: inline-flex;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    height: 30px;
    left: -1px;
    pointer-events: auto;
    position: absolute;
    top: -40px;
  }

  .storyblok__overlay-menu--simple .storyblok__overlay-menu-btn {
    border-bottom-right-radius: 5px;
    border-top-right-radius: 5px;
  }

  .storyblok__overlay-menu-label {
    color: #fff;
    font-size: 14px;
    line-height: 30px;
    margin-right: 20px;
    max-width: 200px;
    overflow-x: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .storyblok__overlay-menu-label:first-child {
    margin-left: 20px;
  }

  .storyblok__overlay-menu-btn {
    align-items: center;
    background-color: transparent;
    border: 0;
    display: flex;
    justify-content: center;
    outline: none;
    padding: 0;
  }

  .storyblok__overlay-menu-btn:hover {
    background-color: #0d5454;
  }

  .storyblok__overlay-menu-btn-action {
    border-bottom-right-radius: 5px;
    border-left: 1px solid #fff;
    border-top-right-radius: 5px;
    height: inherit;
    margin: auto;
    margin-right: 0;
  }

  .storyblok__overlay-menu-btn-parent {
    border-bottom-left-radius: 5px;
    border-top-left-radius: 5px;
    cursor: pointer;
    margin: 0;
    width: auto;
  }

  .storyblok__overlay-menu-svg {
    box-sizing: border-box;
    cursor: pointer;
    height: 24px;
    margin: 0 3px;
    width: 24px;
  }

  .storyblok__overlay--bottom .storyblok__overlay-menu {
    bottom: -40px;
    top: auto;
  }

  .storyblok__overlay--clicked {
    animation-duration: 0.2s;
    animation-iteration-count: 1;
    animation-name: smoke;
  }

  .storyblok__actions-menu,
  .storyblok__breadcrumbs-menu {
    background-color: #fff;
    border: 1px solid #dfe3e8;
    border-radius: 5px;
    box-shadow: 0 2px 17px 3px rgba(34, 42, 69, 0.07);
    box-sizing: content-box;
    display: none;
    height: fit-content;
    min-width: 156px;
    overflow: hidden;
    padding: 11px 0;
    position: absolute;
    top: 25px;
    z-index: 2;
  }

  .storyblok__actions-menu hr,
  .storyblok__breadcrumbs-menu hr {
    background-color: #dfe3e8;
    border: 0;
    height: 1px;
    margin: 11px 0 11px 20px;
  }

  .storyblok__actions-menu__menu-item,
  .storyblok__breadcrumbs-menu__menu-item {
    align-items: center;
    appearance: none;
    background: #fff;
    border: 0;
    color: #1b243f;
    cursor: pointer;
    display: flex;
    font-family:
      -apple-system, blinkmacsystemfont, 'Segoe UI', roboto, helvetica, arial,
      sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
    font-size: 14px;
    padding: 8px 20px;
    text-align: left;
    width: 100%;
  }

  .storyblok__actions-menu__menu-item--delete,
  .storyblok__breadcrumbs-menu__menu-item--delete {
    color: #c11c14;
    margin-bottom: 0;
  }

  .storyblok__actions-menu__menu-item--selected,
  .storyblok__breadcrumbs-menu__menu-item--selected {
    color: #05807f;
    cursor: default;
    margin-bottom: 0;
  }

  .storyblok__actions-menu__menu-item--selected:hover,
  .storyblok__breadcrumbs-menu__menu-item--selected:hover {
    background: transparent;
  }

  .storyblok__actions-menu__menu-item:hover,
  .storyblok__breadcrumbs-menu__menu-item:hover {
    background: #eff1f3;
  }

  .storyblok__actions-menu__menu-item:focus,
  .storyblok__breadcrumbs-menu__menu-item:focus {
    outline: none;
  }

  .storyblok__actions-menu {
    left: calc(100% - 20px);
  }

  .storyblok__breadcrumbs-menu {
    left: -10px;
  }
`,l={OUTLINE:"storyblok--outlined",STYLESHEET:"storyblok-bridge-stylesheet",HINT:"storyblok__hint",HIGHLIGHTER:"storyblok__highlight",OVERLAY:"storyblok__overlay",COMPONENT_BASE:"storyblok__overlay-menu",ACTIONS_MENU:"storyblok__actions-menu",BREADCRUMBS_MENU:"storyblok__breadcrumbs-menu",FIELD_OVERLAY:"storyblok__field-overlay"}});class _e{constructor(e){N(this,"isInEditor"),N(this,"enterEditmode"),N(this,"pingEditor"),N(this,"on"),N(this,"off"),N(this,"destroy");let t=new ke(e);this.isInEditor=()=>t.isInEditor(),this.enterEditmode=(i)=>{t.enterEditmode(i)},this.pingEditor=(i)=>{t.pingEditor(i)},this.on=(i,n)=>{t.on(i,n)},this.off=(i,n)=>{t.off(i,n)},this.destroy=()=>{t.destroy()}}}var Bi,Oi=(e,t,i)=>(t in e)?Bi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i,N=(e,t,i)=>Oi(e,typeof t!="symbol"?t+"":t,i);var st=b(()=>{rt();Bi=Object.defineProperty});var k=(e)=>({tag:"success",value:e}),g=(e)=>({tag:"failure",error:e,path:[]}),Be=(e,t)=>({tag:"failure",error:e.error,path:[t,...e.path]});var F=()=>{};var lt=(e)=>typeof e>"u",z=(e)=>typeof e=="string",at=(e)=>typeof e=="object"&&e!==null;var re=()=>{};var j,se;var Oe=b(()=>{j=Symbol("propertyAbsent"),se=Symbol("omitProperty")});var wi="Not an object",Ai=(e)=>Be(g("Property is missing"),{tag:"object",key:e}),dt=(e)=>{let t=Object.entries(e);return(i)=>{if(!at(i))return g(wi);let n={};for(let o=0;o<t.length;o++){let[r,s]=t[o],a=i[r];if(a===void 0&&!i.hasOwnProperty(r)){let h=s(j);if(h.tag==="failure"||h.value===j)return Ai(r);h.value!==se&&(n[r]=h.value)}else{let h=s(a);if(h.tag==="failure")return Be(h,{tag:"object",key:r});n[r]=h.value}}return k(n)}};var ct=b(()=>{F();re();Oe()});var ut=(e)=>lt(e)?k(e):g("Not undefined"),Y=(e)=>z(e)?k(e):g("Not a string");var we=b(()=>{F();re()});var ht=(...e)=>(t)=>{for(let i of e){let n=i(t);if(n.tag==="success")return k(n.value)}return g("No parser in the union matched")};var mt=b(()=>{F()});var ft=(e)=>ht(Si,ut,e),Si=(e)=>e===j?k(se):g("not optional");var pt=b(()=>{F();we();mt();Oe()});var Mi,xi=(e)=>{if(!z(e))return g("Invalid JSON: expected a string");try{return k(JSON.parse(e))}catch{return g("Invalid JSON")}},bt=(e)=>{var t;if(!z(e))return g("Invalid _editable format: a string is expected");let i=(t=e.match(/^<!--#storyblok#(.*?)-->/))==null?void 0:t[1];if(!i)return g('Invalid `_editable` format: a JSON is expected between "<!--#storyblok#" and "-->"');let n=xi(i);if(n.tag==="failure")return g("Invalid JSON");let o=Mi(n.value);return o.tag==="failure"?o:k(o.value)};var vt=b(()=>{F();ct();we();pt();re();Mi=dt({name:Y,space:ft(Y),uid:Y,id:Y})});var yt=(e)=>{let t=bt(e._editable);return t.tag==="success"?{"data-blok-c":JSON.stringify(t.value),"data-blok-uid":`${t.value.id}-${t.value.uid}`}:{}};var gt=b(()=>{vt()});var Et=(e)=>typeof e=="string"&&e?{[D]:e}:{};var kt=b(()=>{ye()});var _t={};zt(_t,{default:()=>_e,editableAttributes:()=>yt,editableField:()=>Et});var Bt=b(()=>{st();gt();kt()});var Ne=11;function jt(e,t){var i=t.attributes,n,o,r,s,a;if(t.nodeType===Ne||e.nodeType===Ne)return;for(var h=i.length-1;h>=0;h--)if(n=i[h],o=n.name,r=n.namespaceURI,s=n.value,r){if(o=n.localName||o,a=e.getAttributeNS(r,o),a!==s){if(n.prefix==="xmlns")o=n.name;e.setAttributeNS(r,o,s)}}else if(a=e.getAttribute(o),a!==s)e.setAttribute(o,s);var v=e.attributes;for(var u=v.length-1;u>=0;u--)if(n=v[u],o=n.name,r=n.namespaceURI,r){if(o=n.localName||o,!t.hasAttributeNS(r,o))e.removeAttributeNS(r,o)}else if(!t.hasAttribute(o))e.removeAttribute(o)}var ee,Yt="http://www.w3.org/1999/xhtml",E=typeof document>"u"?void 0:document,qt=!!E&&"content"in E.createElement("template"),Kt=!!E&&E.createRange&&"createContextualFragment"in E.createRange();function Wt(e){var t=E.createElement("template");return t.innerHTML=e,t.content.childNodes[0]}function Gt(e){if(!ee)ee=E.createRange(),ee.selectNode(E.body);var t=ee.createContextualFragment(e);return t.childNodes[0]}function Jt(e){var t=E.createElement("body");return t.innerHTML=e,t.childNodes[0]}function Xt(e){if(e=e.trim(),qt)return Wt(e);else if(Kt)return Gt(e);return Jt(e)}function te(e,t){var i=e.nodeName,n=t.nodeName,o,r;if(i===n)return!0;if(o=i.charCodeAt(0),r=n.charCodeAt(0),o<=90&&r>=97)return i===n.toUpperCase();else if(r<=90&&o>=97)return n===i.toUpperCase();else return!1}function Qt(e,t){return!t||t===Yt?E.createElement(e):E.createElementNS(t,e)}function Zt(e,t){var i=e.firstChild;while(i){var n=i.nextSibling;t.appendChild(i),i=n}return t}function fe(e,t,i){if(e[i]!==t[i])if(e[i]=t[i],e[i])e.setAttribute(i,"");else e.removeAttribute(i)}var Fe={OPTION:function(e,t){var i=e.parentNode;if(i){var n=i.nodeName.toUpperCase();if(n==="OPTGROUP")i=i.parentNode,n=i&&i.nodeName.toUpperCase();if(n==="SELECT"&&!i.hasAttribute("multiple")){if(e.hasAttribute("selected")&&!t.selected)e.setAttribute("selected","selected"),e.removeAttribute("selected");i.selectedIndex=-1}}fe(e,t,"selected")},INPUT:function(e,t){if(fe(e,t,"checked"),fe(e,t,"disabled"),e.value!==t.value)e.value=t.value;if(!t.hasAttribute("value"))e.removeAttribute("value")},TEXTAREA:function(e,t){var i=t.value;if(e.value!==i)e.value=i;var n=e.firstChild;if(n){var o=n.nodeValue;if(o==i||!i&&o==e.placeholder)return;n.nodeValue=i}},SELECT:function(e,t){if(!t.hasAttribute("multiple")){var i=-1,n=0,o=e.firstChild,r,s;while(o)if(s=o.nodeName&&o.nodeName.toUpperCase(),s==="OPTGROUP"){if(r=o,o=r.firstChild,!o)o=r.nextSibling,r=null}else{if(s==="OPTION"){if(o.hasAttribute("selected")){i=n;break}n++}if(o=o.nextSibling,!o&&r)o=r.nextSibling,r=null}e.selectedIndex=i}}},P=1,Pe=11,Ue=3,Re=8;function M(){}function ei(e){if(e)return e.getAttribute&&e.getAttribute("id")||e.id}function ti(e){return function(i,n,o){if(!o)o={};if(typeof n==="string")if(i.nodeName==="#document"||i.nodeName==="HTML"){var r=n;n=E.createElement("html"),n.innerHTML=r}else if(i.nodeName==="BODY"){var s=n;n=E.createElement("html"),n.innerHTML=s;var a=n.querySelector("body");if(a)n=a}else n=Xt(n);else if(n.nodeType===Pe)n=n.firstElementChild;var h=o.getNodeKey||ei,v=o.onBeforeNodeAdded||M,u=o.onNodeAdded||M,w=o.onBeforeElUpdated||M,B=o.onElUpdated||M,T=o.onBeforeNodeDiscarded||M,q=o.onNodeDiscarded||M,Ft=o.onBeforeElChildrenUpdated||M,Pt=o.skipFromChildren||M,Te=o.addChild||function(d,c){return d.appendChild(c)},ae=o.childrenOnly===!0,C=Object.create(null),K=[];function W(d){K.push(d)}function Ce(d,c){if(d.nodeType===P){var p=d.firstChild;while(p){var m=void 0;if(c&&(m=h(p)))W(m);else if(q(p),p.firstChild)Ce(p,c);p=p.nextSibling}}}function G(d,c,p){if(T(d)===!1)return;if(c)c.removeChild(d);q(d),Ce(d,p)}function de(d){if(d.nodeType===P||d.nodeType===Pe){var c=d.firstChild;while(c){var p=h(c);if(p)C[p]=c;de(c),c=c.nextSibling}}}de(i);function ce(d){u(d);var c=d.firstChild;while(c){var p=c.nextSibling,m=h(c);if(m){var f=C[m];if(f&&te(c,f))c.parentNode.replaceChild(f,c),J(f,c);else ce(c)}else ce(c);c=p}}function Ut(d,c,p){while(c){var m=c.nextSibling;if(p=h(c))W(p);else G(c,d,!0);c=m}}function J(d,c,p){var m=h(c);if(m)delete C[m];if(!p){var f=w(d,c);if(f===!1)return;else if(f instanceof HTMLElement)d=f,de(d);if(e(d,c),B(d),Ft(d,c)===!1)return}if(d.nodeName!=="TEXTAREA")Rt(d,c);else Fe.TEXTAREA(d,c)}function Rt(d,c){var p=Pt(d,c),m=c.firstChild,f=d.firstChild,L,O,I,Q,A;e:while(m){Q=m.nextSibling,L=h(m);while(!p&&f){if(I=f.nextSibling,m.isSameNode&&m.isSameNode(f)){m=Q,f=I;continue e}O=h(f);var Z=f.nodeType,S=void 0;if(Z===m.nodeType){if(Z===P){if(L){if(L!==O)if(A=C[L])if(I===A)S=!1;else{if(d.insertBefore(A,f),O)W(O);else G(f,d,!0);f=A,O=h(f)}else S=!1}else if(O)S=!1;if(S=S!==!1&&te(f,m),S)J(f,m)}else if(Z===Ue||Z==Re){if(S=!0,f.nodeValue!==m.nodeValue)f.nodeValue=m.nodeValue}}if(S){m=Q,f=I;continue e}if(O)W(O);else G(f,d,!0);f=I}if(L&&(A=C[L])&&te(A,m)){if(!p)Te(d,A);J(A,m)}else{var me=v(m);if(me!==!1){if(me)m=me;if(m.actualize)m=m.actualize(d.ownerDocument||E);Te(d,m),ce(m)}}m=Q,f=I}Ut(d,f,O);var Ie=Fe[d.nodeName];if(Ie)Ie(d,c)}var y=i,X=y.nodeType,Le=n.nodeType;if(!ae){if(X===P)if(Le===P){if(!te(i,n))q(i),y=Zt(i,Qt(n.nodeName,n.namespaceURI))}else y=n;else if(X===Ue||X===Re)if(Le===X){if(y.nodeValue!==n.nodeValue)y.nodeValue=n.nodeValue;return y}else y=n}if(y===n)q(i);else{if(n.isSameNode&&n.isSameNode(y))return;if(J(y,n,ae),K)for(var ue=0,Dt=K.length;ue<Dt;ue++){var he=C[K[ue]];if(he)G(he,he.parentNode,!1)}}if(!ae&&y!==i&&i.parentNode){if(y.actualize)y=y.actualize(i.ownerDocument||E);i.parentNode.replaceChild(y,i)}return y}}var ii=ti(jt),De=ii;var ni="data-blok-uid",oi="data-blok-focused",ri="data-preserve-state",Ve=1;function He(e,t,i={}){let{keyAttribute:n=ni,focusedAttribute:o=oi,preserveStateAttribute:r=ri,preserveElementAttributes:s=!1,onBeforeElUpdated:a}=i,h=i.focusedElement===void 0?e.querySelector(`[${o}="true"]`):i.focusedElement;if(h&&e.contains(h)){let v=h.getAttribute(n),u=v?t.querySelector(`[${n}="${ci(v)}"]`):null;if(u)return u.setAttribute(o,"true"),$e(h,u,{keyAttribute:n,preserveStateAttribute:r,preserveElementAttributes:s,onBeforeElUpdated:a}),{scope:"focused"}}return $e(e,t,{keyAttribute:n,preserveStateAttribute:r,preserveElementAttributes:s,onBeforeElUpdated:a}),{scope:"root"}}function $e(e,t,i){if(e.isEqualNode(t))return;De(e,t,{getNodeKey:(n)=>{if(n.nodeType!==Ve)return;let o=n;return o.getAttribute(i.keyAttribute)||o.id||void 0},onBeforeElUpdated:(n,o)=>{if(n.hasAttribute(i.preserveStateAttribute))return!1;if(li(n,o),i.preserveElementAttributes)di(n,o,i.keyAttribute);return i.onBeforeElUpdated?.(n,o)??!0},onNodeAdded:si})}function si(e){if(e.nodeType!==Ve||e.nodeName!=="SCRIPT")return;let t=e,i=(t.ownerDocument??document).createElement("script");for(let n of Array.from(t.attributes))i.setAttribute(n.name,n.value);i.textContent=t.textContent,t.replaceWith(i)}function li(e,t){if(e.nodeName!==t.nodeName)return;switch(e.nodeName){case"INPUT":{let i=e,n=t;if(i.value!==i.defaultValue)n.value=i.value;if(i.checked!==i.defaultChecked)n.checked=i.checked;return}case"TEXTAREA":{let i=e;if(i.value!==i.defaultValue)t.value=i.value;return}case"SELECT":{let i=e,n=Array.from(i.options).find((o)=>o.defaultSelected)?.value??i.options[0]?.value;if(i.value!==n)t.value=i.value;return}case"OPTION":{let i=e;if(i.selected!==i.defaultSelected)t.selected=i.selected;return}default:return}}var ai=new Set(["value","checked","selected"]);function di(e,t,i){if(e.getAttribute(i)!==t.getAttribute(i))return;Array.from(e.attributes).forEach((n)=>{if(n.name===i||ai.has(n.name))return;if(!t.hasAttribute(n.name)||t.getAttribute(n.name)!==n.value)t.setAttribute(n.name,n.value)})}function ci(e){return e.replace(/["\\]/g,(t)=>`\\${t}`)}function ze(e){console.error("[Storyblok] Live preview update failed:",e)}function ui(){window.location.reload()}function pe(e){let t=e.debounceMs??500,i=e.onError??ze,n=e.onReload??ui,o,r=null,s=!0,a=()=>{if(r?.abort(),o)clearTimeout(o),o=void 0};return{handle:async(u)=>{if(!s||!u)return;if(u.action==="change"||u.action==="published"){a();try{n(u.action)}catch(B){if(u.story)i(B,u.story);else ze(B)}return}if(u.action!=="input"||!u.story)return;a();let w=u.story;o=setTimeout(async()=>{let B=new AbortController;r=B;try{if(e.onBeforeUpdate?.(w)===!1)return;let T=await e.update({story:w,signal:B.signal});if(!s||B.signal.aborted||r!==B)return;He(e.currentRoot(),T,e.morph),e.onUpdated?.(w)}catch(T){if(B.signal.aborted||T instanceof Error&&T.name==="AbortError")return;i(T,w)}},t)},dispose:()=>{if(!s)return;s=!1,a()}}}function U(){return typeof window<"u"}var hi=["_storyblok","_storyblok_c","_storyblok_tk[space_id]"];function ie(e,t={}){let i=e.searchParams;if(!hi.every((n)=>i.has(n)))return!1;if(t.spaceId&&i.get("_storyblok_tk[space_id]")!==t.spaceId)return!1;return!0}var le;function Ot(){if(!le)le=Promise.resolve().then(() => (Bt(),_t)).catch((e)=>{throw le=void 0,e});return le}function wt(){if(!U())return Promise.resolve();return Ot().then(()=>{return})}async function At(e){if(!U())throw Error("Cannot load Storyblok bridge: window is undefined (server-side environment)");let{default:t}=await Ot(),i=(o,r)=>console.warn(`[Storyblok] \`window.${o}\` is deprecated and will be removed in a future version. Use \`${r}\` from \`@storyblok/live-preview\` instead.`),n=(o)=>{if(!ie(new URL(window.location.href))){console.warn("[Storyblok] You are not in Draft Mode or in the Visual Editor.");return}o()};if(!("StoryblokBridge"in window))Object.defineProperty(window,"StoryblokBridge",{get(){return i("StoryblokBridge","loadStoryblokBridge"),t},set(o){Object.defineProperty(window,"StoryblokBridge",{value:o,writable:!0,configurable:!0})},configurable:!0});if(!("storyblokRegisterEvent"in window))Object.defineProperty(window,"storyblokRegisterEvent",{get(){return i("storyblokRegisterEvent","onStoryblokEditorEvent"),n},set(o){Object.defineProperty(window,"storyblokRegisterEvent",{value:o,writable:!0,configurable:!0})},configurable:!0});return new t(e)}var _,Ti=["customParent","resolveLinks","preventClicks","fallbackLang"];function St(e){return e===void 0||e===null}function Ci(e){try{return new URL(e),!0}catch{return!1}}function Ae(e,t,i){if(e.warnedKeys.has(t))return;e.warnedKeys.add(t),console.warn(i)}function xt(e){if(typeof e==="string")return e.split(",").map((t)=>t.trim()).filter(Boolean);return Array.isArray(e)?e.filter((t)=>typeof t==="string"):[]}function Se(e){let t={},i=new Set,n=[...e.subscriberOptions.values()];for(let o of n)for(let r of xt(o.resolveRelations))i.add(r);if(i.size>0)t.resolveRelations=[...i];for(let o of n){if(o.initOnlyOnce!==void 0&&o.initOnlyOnce!==!1)Ae(e,"initOnlyOnce",'[Storyblok] Live preview option "initOnlyOnce" ignored; shared bridges always use false.');let r=o.preventClicks;if(r===!0)t.preventClicks=!0;else if(r===!1&&t.preventClicks===void 0)t.preventClicks=!1}for(let o of["customParent","resolveLinks","fallbackLang"])for(let r of n){let s=r[o];if(St(s))continue;if(o==="customParent"&&typeof s==="string"&&!Ci(s)){Ae(e,"customParent:invalid",`[Storyblok] Live preview option "customParent" ignored: "${s}" is not an absolute URL.`);continue}if(St(t[o]))t[o]=s;else if(t[o]!==s)Ae(e,o,`[Storyblok] Conflicting live preview option "${o}" ignored; using the first value.`)}return t}function Mt(e){return new Set(xt(e?.resolveRelations))}function Me(e,t){for(let o of Ti)if((e?.[o]??null)!==(t?.[o]??null))return!1;let i=Mt(e),n=Mt(t);if(i.size!==n.size)return!1;for(let o of i)if(!n.has(o))return!1;return!0}function Tt(e){if(e.subscribers.size>0)return;if(_===e)_=void 0;e.bridge?.destroy(),e.bridge=void 0,e.appliedOptions=void 0}function Li(e){if(e.subscribers.size===0){Tt(e);return}Ct(e).catch((t)=>{if(e.subscribers.size===0)return;console.error("[Storyblok] Live preview bridge rebuild after cleanup failed:",t)})}function Ii(e,t){t.on(["input","change","published"],(i)=>{if(!i)return;if(i.action==="input"&&i.story){let n=i.story;for(let o of e.subscribers.values())try{o(n)}catch(r){console.error("[Storyblok] Live preview subscriber threw:",r)}return}if((i.action==="change"||i.action==="published")&&e.subscribers.size>0)window.location.reload()})}async function Ni(e){for(;;){if(_!==e||e.subscribers.size===0)throw Error("[Storyblok] Live preview subscription was removed before the bridge loaded");if(e.bridge&&Me(Se(e),e.appliedOptions))break;if(await wt(),_!==e||e.subscribers.size===0)throw Error("[Storyblok] Live preview subscription was removed while the bridge loaded");let t=Se(e);if(e.bridge&&Me(t,e.appliedOptions))continue;e.bridge?.destroy(),e.bridge=void 0,e.appliedOptions=void 0;let i=await At({...t,initOnlyOnce:!1});if(_!==e||e.subscribers.size===0)throw i.destroy(),Error("[Storyblok] Live preview subscription was removed while the bridge loaded");Ii(e,i),e.bridge=i,e.appliedOptions=t}if(!e.bridge)throw Error("[Storyblok] Live preview bridge was not created");return e.reconciling=!1,e.bridge}function Ct(e){if(e.bridgePromise&&(e.reconciling||Me(Se(e),e.appliedOptions)))return e.bridgePromise;e.reconciling=!0;let t=Ni(e);return e.bridgePromise=t,t.then(()=>{if(e.bridgePromise===t)e.reconciling=!1},()=>{if(e.bridgePromise!==t)return;if(e.reconciling=!1,e.bridge)e.bridgePromise=Promise.resolve(e.bridge);else if(e.subscribers.size===0){if(_===e)_=void 0}else e.bridgePromise=void 0}),t}function Fi(){if(_)return _;return _={subscribers:new Map,subscriberOptions:new Map,reconciling:!1,warnedKeys:new Set},_}async function xe(e,t){if(!U()||!ie(new URL(window.location.href)))return()=>{};let i=Fi(),n=Symbol();i.subscriberOptions.set(n,t??{});let o=(r)=>e(r);i.subscribers.set(n,o);try{await Ct(i)}catch(r){throw i.subscribers.delete(n),i.subscriberOptions.delete(n),Tt(i),r}return()=>{if(!i.subscribers.delete(n))return;i.subscriberOptions.delete(n),Li(i)}}var Pi="__STORYBLOK_SERVERDATA__",Ui="storyblok-live-preview",Lt={UPDATING:"storyblok-live-preview-updating",UPDATED:"storyblok-live-preview-updated"};function Ri(){let e=document.querySelector(`meta[name="${Ui}"]`);return e?.content==="disabled"||e?.content==="false"}function It(e,t,i=!1){let n=new CustomEvent(e,{detail:t,cancelable:i});return document.dispatchEvent(n),n}function Di(e){let t=e.querySelector(`#${Pi}`);if(!t?.textContent)return null;try{return JSON.parse(t.textContent)}catch(i){return console.error("Failed to parse server data:",i),null}}function $i(e){if(e===null||typeof e!=="object"||Array.isArray(e))return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null}async function Vi(e,t){let i=Di(document.body),n={story:{...e,is_storyblok_preview:!0},...$i(i)&&{serverData:i}},o=await fetch(location.href,{method:"POST",body:JSON.stringify(n),headers:{"Content-Type":"application/json"},signal:t});if(!o.ok)throw Error(`Failed to fetch updated HTML: ${o.status} ${o.statusText}`);let r=await o.text();return new DOMParser().parseFromString(r,"text/html").body}var Nt=pe({currentRoot:()=>document.body,update:({story:e,signal:t})=>Vi(e,t),morph:{preserveElementAttributes:!0},onBeforeUpdate:(e)=>{if(Ri())return!1;return!It(Lt.UPDATING,{story:e},!0).defaultPrevented},onUpdated:(e)=>{It(Lt.UPDATED,{story:e})}});console.log("App loaded from bun!");xe((e)=>{Nt.handle({action:"input",story:e})});
