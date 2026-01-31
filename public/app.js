// node_modules/@storyblok/preview-bridge/dist/esm/utils/dom.js
var o = (t, e) => {
  for (;t && t.nodeType === 1; ) {
    if (t.hasAttribute(e))
      return t;
    t = t.parentNode;
  }
  return null;
};
var r = (t) => {
  const e = o(t, "data-blok-c");
  if (!e)
    return null;
  const n = e.getAttribute("data-blok-c");
  return JSON.parse(n);
};
var c = (t, e) => t.contains(e);
var u = (t) => document.querySelector(`[data-blok-uid="${t}"]`);
var i = (t) => {
  const e = t.getBoundingClientRect();
  return e.top < 0 && e.top + e.height >= 0 || e.top >= 0 && e.top <= (window.innerHeight || document.documentElement.clientHeight);
};

// node_modules/@storyblok/preview-bridge/dist/esm/utils/getComments.js
var a = (o2) => {
  let e = {};
  try {
    const n = o2.replace(/\\/g, "");
    e = JSON.parse(n);
  } catch {
    console.error("Error parsing json", o2);
  }
  return e;
};
var i2 = (o2) => {
  const e = [], n = () => NodeFilter.FILTER_ACCEPT, s = document.createNodeIterator(o2, NodeFilter.SHOW_COMMENT, n, false);
  let t = {};
  for (;t = s.nextNode(); )
    if (t.nodeValue.indexOf("#storyblok#") > -1) {
      const c2 = t.nodeValue.replace("#storyblok#", ""), l = t.nextElementSibling || t.nextSibling, r2 = a(c2);
      r2 && e.push({ options: r2, el: l });
    }
  return e;
};

// node_modules/@storyblok/preview-bridge/dist/esm/utils/getParamFromUrl.js
var s = (e) => {
  let t = "";
  return location.search.substr(1).split("&").forEach((r2) => {
    const o2 = r2.split("=");
    o2[0] === e && (t = decodeURIComponent(o2[1]));
  }), t;
};

// node_modules/@storyblok/preview-bridge/dist/esm/utils/humanize.js
var n = (e, a2, i3) => typeof e != "string" ? "" : e.toString().replace(/([A-Z])/g, " $1").trim().toLowerCase().replace(/[_-]/g, " ").replace(/(?:^|\s)\S/g, function(r2, t) {
  return r2.toUpperCase();
});
var s2 = (e) => e && e.display_name ? e.display_name : n(e.name);

// node_modules/@storyblok/preview-bridge/dist/esm/utils/createSvg.js
var n2 = (t) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  e.setAttribute("viewBox", t.viewBox), e.setAttribute("class", t.svgClass);
  const s3 = document.createElementNS(e.namespaceURI, "path");
  return s3.setAttribute("d", t.path), s3.setAttribute("fill", t.pathFill), s3.setAttribute("transform", t.pathTransform ? t.pathTransform : "translate(0 0)"), e.appendChild(s3), e;
};

// node_modules/@storyblok/preview-bridge/dist/esm/bridge-private.js
var f = (l) => l;
var y = f;
var m = y`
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
`;
var n3 = { OUTLINE: "storyblok--outlined", STYLESHEET: "storyblok-bridge-stylesheet", HINT: "storyblok__hint", HIGHLIGHTER: "storyblok__highlight", OVERLAY: "storyblok__overlay", COMPONENT_BASE: "storyblok__overlay-menu", ACTIONS_MENU: "storyblok__actions-menu", BREADCRUMBS_MENU: "storyblok__breadcrumbs-menu" };

class v {
  constructor(e) {
    this.appVersion = "v1", this.inEditor = true, this.initialized = false, this.currentUid = null, this.storyId = "", this.componentNames = {}, this.outlineOnMoveInterval = null, this.calcInterval = null, this.canAddBlocks = false, this.canMoveForward = false, this.canMoveBackward = false, this.canDeleteBlocks = false, this.navigationBreadcrumbs = [], this.focusState = false, this.actionsEnabled = false, this.hinter = null, this.highlighter = null, this.overlay = null, this.componentBase = null, this.componentLabel = null, this.breadcrumbsButtonMenu = null, this.breadcrumbsMenu = null, this.actionsMenu = null, this.actionsMenuButton = null, this.actionsMenuItems = null, this.events = { input: [], change: [], published: [], unpublished: [], viewLiveVersion: [], enterEditmode: [], enterComponent: [], hoverComponent: [], highlightComponent: [], customEvent: [], pingBack: [], sessionReceived: [], editedBlok: [], deselectBlok: [], addedBlock: [], deletedBlock: [], movedBlock: [], duplicatedBlock: [] };
    const t = { customParent: null, resolveRelations: null, resolveLinks: null, preventClicks: false, initOnlyOnce: true, fallbackLang: null };
    this.config = { ...t, ...e }, this.init();
  }
  get isInIframe() {
    return window.top !== window.self;
  }
  get csProtocol() {
    let e = location.protocol.replace(":", "");
    return e !== "http" && e !== "https" && (e = "https"), e;
  }
  get targetOrigin() {
    return this.config.customParent ? this.config.customParent : s("_storyblok_env") === "stage" ? `${this.csProtocol}://app-beta.storyblok.com` : `${this.csProtocol}://app.storyblok.com`;
  }
  get lastBreadcrumbItem() {
    return this.navigationBreadcrumbs[this.navigationBreadcrumbs.length - 1] || {};
  }
  isInEditor() {
    return this.inEditor;
  }
  init() {
    if (document.body === null) {
      console.error("Body tag not found. Please install the Storyblok bridge script inside the body tag");
      return;
    }
    this.config.initOnlyOnce && document.querySelectorAll(`.${n3.HINT}`).length > 0 || this.isInIframe && (this.resetAllEvents(), this.addMessageListener(), this.outlineOnMove(), this.buildBridgeStyles(), this.on("enterEditmode", this.enterEditmode), this.isInIframe && this.sendDataToEditor({ action: "initialized", config: this.config }), this.initialized = true);
  }
  keyPress(e, t) {
    (t.key === "z" && t.metaKey || t.key === "z" && t.ctrlKey) && (t.preventDefault(), t.stopImmediatePropagation(), e.sendDataToEditor({ action: "undo" })), (t.key === "y" && t.metaKey || t.key === "y" && t.ctrlKey) && (t.preventDefault(), t.stopImmediatePropagation(), e.sendDataToEditor({ action: "redo" }));
  }
  sendDataToEditor(e) {
    window.parent.postMessage(e, this.targetOrigin);
  }
  buildBridgeStyles() {
    document.getElementById(n3.STYLESHEET) ? (this.hinter = document.querySelector(`.${n3.HINT}`), this.highlighter = document.querySelector(`.${n3.HIGHLIGHTER}`), this.overlay = document.querySelector(`.${n3.OVERLAY}`), this.componentBase = document.querySelector(`.${n3.COMPONENT_BASE}`), this.breadcrumbsButtonMenu = document.querySelector(`.${n3.COMPONENT_BASE}-btn-parent`), this.breadcrumbsMenu = document.querySelector(`.${n3.BREADCRUMBS_MENU}`), this.actionsMenuButton = document.querySelector(`.${n3.COMPONENT_BASE}-btn-action`), this.actionsMenu = document.querySelector(`.${n3.ACTIONS_MENU}`), this.componentLabel = document.querySelector(`.${n3.COMPONENT_BASE} > .${n3.COMPONENT_BASE}-label`), this.createActionsMenuItems()) : (this.createBridgeStylesheet(), this.createHinter(), this.createHighlighter(), this.createOverlay(), this.createComponentContext());
  }
  createBridgeStylesheet() {
    const e = document.createElement("style");
    e.setAttribute("type", "text/css"), e.id = n3.STYLESHEET, "textContent" in e ? e.textContent = m : e.styleSheet.cssText = m, document.getElementsByTagName("head")[0].appendChild(e);
  }
  createHinter() {
    this.hinter = document.createElement("div"), this.hinter.className = n3.HINT, this.hideElement(this.hinter), document.body.appendChild(this.hinter);
  }
  createHighlighter() {
    this.highlighter = document.createElement("div"), this.highlighter.style.opacity = 0, this.hideElement(this.highlighter), document.body.appendChild(this.highlighter);
  }
  createOverlay() {
    this.overlay = document.createElement("div"), this.overlay.setAttribute("class", n3.OVERLAY), this.overlay.setAttribute("id", n3.OVERLAY), this.hideElement(this.overlay), document.body.appendChild(this.overlay);
  }
  calculateElementPosition(e, t) {
    if (!t) {
      this.hideElement(e);
      return;
    }
    const o2 = u(t);
    if (o2) {
      const { left: i3, top: s3 } = this.getElementOffset(o2);
      s3 <= 30 ? this.overlay.classList.add(`${n3.OVERLAY}--bottom`) : this.overlay.classList.remove(`${n3.OVERLAY}--bottom`), e.style.top = `${s3}px`, e.style.left = `${i3}px`, e.style.width = `${o2.offsetWidth}px`, e.style.height = `${o2.offsetHeight}px`, e.style.minHeight = "5px";
    } else
      this.hideElement(e);
  }
  getElementOffset(e) {
    const t = e.getBoundingClientRect(), o2 = window.pageXOffset || document.documentElement.scrollLeft, i3 = window.pageYOffset || document.documentElement.scrollTop;
    return { top: t.top + i3, left: t.left + o2 };
  }
  resetAllEvents() {
    for (const e in this.events)
      this.events[e] = [];
  }
  addMessageListener() {
    window.addEventListener && addEventListener("message", this.receiveMessageFromApp.bind(this), false);
  }
  receiveMessageFromApp(e) {
    e && e.data && e.data.action && this.emit(e.data.action, e.data);
  }
  emit(e, ...t) {
    const o2 = this.events[e];
    if (!(!e || !o2 || !o2.length))
      for (let i3 = 0;i3 < o2.length; i3++)
        o2[i3].apply(this, t);
  }
  outlineOnMoveHandler() {
    document.body.classList.add(n3.OUTLINE);
    const e = () => {
      document.body.classList.remove(n3.OUTLINE), this.hinter && (this.hinter.style.opacity = 0);
    };
    this.outlineOnMoveInterval && clearTimeout(this.outlineOnMoveInterval), this.outlineOnMoveInterval = setTimeout(e, 800);
  }
  outlineOnMove() {
    document.addEventListener("mousemove", this.outlineOnMoveHandler.bind(this), false);
  }
  on(e, t) {
    if (e.constructor === Array) {
      for (const o2 of e)
        this.subscribeEvent(o2, t);
      return;
    }
    this.subscribeEvent(e, t);
  }
  subscribeEvent(e, t) {
    e === "input" && (this.actionsEnabled = true), this.events[e].indexOf(t) === -1 && this.events[e].push(t);
  }
  pingEditor(e) {
    this.isInIframe ? this.sendDataToEditor({ action: "ping" }) : (this.inEditor = false, e(this)), this.on("pingBack", this.handlePingBack(e));
  }
  handlePingBack(e) {
    return () => {
      this.inEditor = true, e(this);
    };
  }
  handleEditedBlok(e) {
    this.navigationBreadcrumbs = e.breadcrumbs, this.canAddBlocks = e.canAddBlocks || false, this.canMoveForward = e.canMoveForward || false, this.canMoveBackward = e.canMoveBackward || false, this.canDeleteBlocks = e.canDeleteBlocks || false, this.updateComponentBase(e.blok);
  }
  handleAddMoveBlok(e) {
    const t = u(`${this.storyId}-${e.blockId}`);
    t && this.handleOpenBlok(t);
  }
  handleDeselectBlock() {
    document.querySelectorAll("[data-blok-focused]").forEach((e) => e.removeAttribute("data-blok-focused")), this.hideElement(this.overlay);
  }
  handleDuplicatedBlok(e) {
    this.handleDeselectBlock(), setTimeout(() => {
      const t = u(`${this.storyId}-${e.blockId}`);
      this.handleOpenBlok(t);
    }, 500);
  }
  handleWindowClick(e) {
    this.config.preventClicks && (e.preventDefault(), e.stopPropagation()), this.handleOpenBlok(e.target, e);
  }
  handleOpenBlok(e, t) {
    const o2 = r(e);
    if (o2) {
      t && o2.uid !== this.currentUid && (t.preventDefault(), t.stopPropagation()), this.currentUid = o2.uid, this.storyId = o2.id, this.openBlok(o2);
      return;
    }
    t && this.toggleFocusElement(e, true);
  }
  enterEditmode(e) {
    const t = i2(document.body);
    e && e.appVersion && (this.appVersion = e.appVersion), e && e.componentNames && (this.componentNames = e.componentNames);
    for (let o2 = 0;o2 < t.length; o2++) {
      const i3 = t[o2].el, s3 = t[o2].options;
      !i3 || i3.nodeType !== Node.ELEMENT_NODE || (s3.name = this.componentNames[s3.name] || s3.name, i3.setAttribute("data-blok-c", JSON.stringify(s3)), i3.setAttribute("data-blok-uid", `${s3.id}-${s3.uid}`), i3.offsetHeight < 5 && (i3.style["min-height"] = "5px"), i3.classList.add("storyblok__outline"));
    }
    if (this.on("addedBlock", this.handleAddMoveBlok), this.on("duplicatedBlock", this.handleDuplicatedBlok), this.on("movedBlock", this.handleAddMoveBlok), this.on("enterComponent", this.enterComponent), this.on("highlightComponent", this.highlightComponent), this.on("hoverComponent", this.hoverComponent), this.on("editedBlok", this.handleEditedBlok), this.on("deselectBlok", this.handleDeselectBlock), e && e.blockId && this.config.setActiveBlock) {
      const o2 = u(`${e.storyId}-${e.blockId}`);
      this.handleOpenBlok(o2);
    }
    window.addEventListener("click", this.handleWindowClick.bind(this)), this.calcInterval !== null && window.clearInterval(this.calcInterval), this.calcInterval = window.setInterval(() => {
      this.calculateElementPosition(this.overlay, `${this.storyId}-${this.currentUid}`);
    }, 300);
  }
  highlightComponent(e) {
    this.highlighter.innerHTML = "", e.componentIds.length > 0 ? (this.highlighter.style.display = "block", this.highlighter.style.opacity = 1) : (this.highlighter.style.display = "none", this.highlighter.style.opacity = 0);
    for (let t = 0;t < e.componentIds.length; t++) {
      const o2 = `${e.storyId}-${e.componentIds[t]}`, i3 = u(o2);
      if (i3) {
        const s3 = document.createElement("div");
        s3.setAttribute("class", n3.HIGHLIGHTER), this.highlighter.appendChild(s3), this.calculateElementPosition(s3, o2), e.componentId === e.componentIds[t] && !i(i3) && typeof i3.scrollIntoView < "u" && i3.scrollIntoView();
      }
    }
  }
  hoverComponent(e) {
    this.calculateElementPosition(this.hinter, `${e.storyId}-${e.componentId}`), this.hinter.style.opacity = 1, this.hinter.style.display = "block";
  }
  toggleFocusElement(e, t = false) {
    if (!c(this.overlay, e)) {
      if (this.handleDeselectBlock(), !t && this.storyId === s("_storyblok")) {
        e.setAttribute("data-blok-focused", true), this.showFocusedElement(this.overlay), this.focusState = false;
        return;
      }
      this.focusState || this.sendDataToEditor({ action: "noFocus" });
    }
  }
  showFocusedElement(e) {
    if (!this.currentUid) {
      this.hideElement(e);
      return;
    }
    this.showElement(e), this.calculateElementPosition(e, `${this.storyId}-${this.currentUid}`);
  }
  handleBlokActions(e) {
    this.sendDataToEditor({ action: e, blok: this.lastBreadcrumbItem }), e === "addBlockBefore" || e === "addBlockAfter" || e === "copy" ? this.hideElement(this.actionsMenu) : this.hideElement(this.overlay), (e === "moveForward" || e === "moveBackward") && (this.focusState = true);
  }
  hideElement(e) {
    e.style.display = "none";
  }
  showElement(e) {
    e.style.display = "block";
  }
  toggleElement(e) {
    if (e.style.display === "block") {
      this.hideElement(e);
      return;
    }
    this.showElement(e);
  }
  enterComponent(e) {
    const t = u(`${e.storyId}-${e.componentId}`), o2 = r(t);
    o2 && (this.hinter.style.opacity = 0, this.hinter.style.display = "none", this.currentUid = o2.uid, this.storyId = o2.id, this.scrollIntoView(t), this.handleEditedBlok(e));
  }
  scrollIntoView(e) {
    e && !i(e) && typeof e.scrollIntoView < "u" && setTimeout(() => {
      e.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }
  openBlok(e) {
    this.sendDataToEditor({ action: "edit", dataC: e, config: this.config });
  }
  createComponentContext() {
    this.createComponentBase(), this.createActionsMenu(), this.createActionsMenuItems(), this.createBreadcrumbsMenu(), this.createActionsMenuButton(), this.createBreadcrumbsMenuButton(), this.createComponentLabel(), this.createComponentButtonLabel();
  }
  createComponentBase() {
    this.componentBase = document.createElement("div"), this.componentBase.setAttribute("class", n3.COMPONENT_BASE), this.componentBase.setAttribute("id", n3.COMPONENT_BASE), this.overlay.append(this.componentBase);
  }
  createComponentLabel() {
    this.componentLabel = document.createElement("span"), this.componentLabel.setAttribute("class", `${n3.COMPONENT_BASE}-label`), this.componentBase.prepend(this.componentLabel);
  }
  createComponentButtonLabel() {
    const e = document.createElement("span");
    e.setAttribute("class", `${n3.COMPONENT_BASE}-label`), this.breadcrumbsButtonMenu.appendChild(e);
  }
  updateComponentLabel(e) {
    document.querySelectorAll(`.${n3.COMPONENT_BASE}-label`).forEach((o2) => o2.innerText = this.componentNames[e.name] || s2(e));
  }
  updateComponentBase(e) {
    this.hideElement(this.actionsMenu), this.hideElement(this.breadcrumbsMenu), this.overlay.classList.add(`${n3.OVERLAY}--clicked`), setTimeout(() => {
      this.overlay.classList.remove(`${n3.OVERLAY}--clicked`);
    }, 400), this.navigationBreadcrumbs.length > 1 ? (this.updateBreadcrumbsMenu(this.navigationBreadcrumbs), this.actionsEnabled ? this.updateActionsMenu() : (this.componentBase.setAttribute("class", `${n3.COMPONENT_BASE} ${n3.COMPONENT_BASE}--simple`), this.hideElement(this.actionsMenuButton)), this.hideElement(this.componentLabel)) : (this.hideElement(this.breadcrumbsButtonMenu), this.hideElement(this.actionsMenuButton), this.showElement(this.componentLabel)), this.updateComponentLabel(e);
    const t = u(`${this.storyId}-${e.uid}`);
    t && this.toggleFocusElement(t);
  }
  createBreadcrumbsMenuButton() {
    this.breadcrumbsButtonMenu = document.createElement("button"), this.breadcrumbsButtonMenu.setAttribute("class", `${n3.COMPONENT_BASE}-btn ${n3.COMPONENT_BASE}-btn-parent`), this.breadcrumbsButtonMenu.prepend(n2({ viewBox: "0 0 24 24", svgClass: `${n3.COMPONENT_BASE}-svg`, path: "M13.73 14.284l-2.197-2.216 2.197-2.217a1.051 1.051 0 000-1.477 1.03 1.03 0 00-1.465 0l-2.93 2.955a1.043 1.043 0 00-.287.554l-.014.123v.123c.014.247.115.489.301.677l2.93 2.956a1.03 1.03 0 001.465 0 1.051 1.051 0 000-1.478z", pathFill: "#ffffff" })), this.breadcrumbsButtonMenu.addEventListener("click", () => {
      this.toggleElement(this.breadcrumbsMenu), this.hideElement(this.actionsMenu);
    }), this.componentBase.prepend(this.breadcrumbsButtonMenu);
  }
  createBreadcrumbsMenu() {
    this.breadcrumbsMenu = document.createElement("div"), this.breadcrumbsMenu.setAttribute("class", n3.BREADCRUMBS_MENU), this.breadcrumbsMenu.setAttribute("id", n3.BREADCRUMBS_MENU), this.componentBase.append(this.breadcrumbsMenu);
  }
  updateBreadcrumbsMenu(e) {
    this.breadcrumbsMenu.innerHTML = "";
    const t = [];
    for (let o2 = 0;o2 < e.length; o2++) {
      t[o2] = document.createElement("button"), t[o2].innerHTML = s2({ display_name: this.componentNames[e[o2].component], name: e[o2].component });
      const i3 = e[o2];
      t[o2].addEventListener("click", (s3) => {
        s3.stopPropagation(), this.currentUid = i3._uid, this.openBlok({ id: this.storyId, uid: i3._uid, name: i3.component });
      }), t[o2].classList.add(`${n3.BREADCRUMBS_MENU}__menu-item`), e[o2]._uid === this.currentUid && (t[o2].classList.add(`${n3.BREADCRUMBS_MENU}__menu-item--selected`), t[o2].setAttribute("disabled", true)), this.breadcrumbsMenu.appendChild(t[o2]), this.breadcrumbsButtonMenu.style.display = "flex";
    }
  }
  createActionsMenuButton() {
    this.actionsMenuButton = document.createElement("button"), this.actionsMenuButton.setAttribute("class", `${n3.COMPONENT_BASE}-btn ${n3.COMPONENT_BASE}-btn-action`), this.actionsMenuButton.prepend(n2({ viewBox: "0 0 24 24", svgClass: `${n3.COMPONENT_BASE}-svg`, path: "M7.5 11a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm10 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-5 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3z", pathFill: "#ffffff" })), this.actionsMenuButton.addEventListener("click", () => {
      this.toggleElement(this.actionsMenu), this.breadcrumbsMenu && this.hideElement(this.breadcrumbsMenu);
    }), this.componentBase.append(this.actionsMenuButton);
  }
  createActionsMenuItems() {
    this.actionsMenuItems = [{ eventFunction: () => this.handleBlokActions.bind(this, "addBlockBefore"), innerHTML: "Add Block Before", order: 0, show: () => this.canAddBlocks }, { eventFunction: () => this.handleBlokActions.bind(this, "addBlockAfter"), innerHTML: "Add Block After", order: 1, show: () => this.canAddBlocks }, { eventFunction: () => this.handleBlokActions.bind(this, "duplicateBlock"), innerHTML: "Duplicate", order: 2, show: () => this.canAddBlocks }, { eventFunction: () => this.handleBlokActions.bind(this, "copy"), innerHTML: "Copy", order: 3, show: () => this.appVersion === "v2" }, { separator: true, order: 4, show: () => this.canAddBlocks && this.canMoveForward || !!(this.canMoveBackward && this.lastBreadcrumbItem._parentindex) }, { eventFunction: () => this.handleBlokActions.bind(this, "moveForward"), innerHTML: "Move Forward", order: 5, show: () => this.canMoveForward }, { eventFunction: () => this.handleBlokActions.bind(this, "moveBackward"), innerHTML: "Move Backward", order: 6, show: () => this.canMoveBackward && this.lastBreadcrumbItem._parentindex }, { separator: true, order: 7, show: () => this.canAddBlocks && this.canDeleteBlocks }, { eventFunction: () => this.handleBlokActions.bind(this, "deleteBlock"), className: `${n3.ACTIONS_MENU}__menu-item--delete`, innerHTML: "Delete", order: 8, show: () => this.canDeleteBlocks }];
  }
  createActionsMenu() {
    this.actionsMenu = document.createElement("div"), this.actionsMenu.setAttribute("class", n3.ACTIONS_MENU), this.actionsMenu.setAttribute("id", n3.ACTIONS_MENU), this.componentBase.append(this.actionsMenu);
  }
  updateActionsMenu() {
    this.actionsMenu.innerHTML = "";
    const e = `${n3.ACTIONS_MENU}__menu-item`, t = "button", o2 = "click";
    this.actionsMenuItems.sort((i3, s3) => i3.order > s3.order ? 1 : s3.order > i3.order ? -1 : 0).forEach((i3) => {
      if (i3.separator && i3.show()) {
        this.actionsMenu.appendChild(document.createElement("hr"));
        return;
      }
      const s3 = document.createElement(i3.element ? i3.element : t);
      s3.classList.add(e), i3.className && s3.classList.add(i3.className), s3.innerHTML = i3.innerHTML, i3.eventFunction && s3.addEventListener(i3.event ? i3.event : o2, i3.eventFunction()), i3.show() && this.actionsMenu.appendChild(s3);
    }), this.actionsMenuButton.style.display = "flex";
  }
}

// node_modules/@storyblok/preview-bridge/dist/esm/bridge.js
var d = Object.defineProperty;
var s3 = (o2, t, i3) => (t in o2) ? d(o2, t, { enumerable: true, configurable: true, writable: true, value: i3 }) : o2[t] = i3;
var n4 = (o2, t, i3) => s3(o2, typeof t != "symbol" ? t + "" : t, i3);

class g {
  constructor(t) {
    n4(this, "isInEditor");
    n4(this, "enterEditmode");
    n4(this, "pingEditor");
    n4(this, "on");
    const i3 = new v(t);
    this.isInEditor = () => i3.isInEditor(), this.enterEditmode = (r2) => {
      i3.enterEditmode(r2);
    }, this.pingEditor = (r2) => {
      i3.pingEditor(r2);
    }, this.on = (r2, e) => {
      i3.on(r2, e);
    };
  }
}

// node_modules/@storyblok/preview-bridge/dist/esm/node_modules/.pnpm/pure-parse@0.0.0-beta.8/node_modules/pure-parse/dist/parsers/types.js
var e = (a2) => ({ tag: "success", value: a2 });
var t = (a2) => ({ tag: "failure", error: a2, path: [] });
var s4 = (a2, r2) => ({ tag: "failure", error: a2.error, path: [r2, ...a2.path] });

// node_modules/@storyblok/preview-bridge/dist/esm/node_modules/.pnpm/pure-parse@0.0.0-beta.8/node_modules/pure-parse/dist/guards/primitives.js
var e2 = (t2) => typeof t2 > "u";
var s5 = (t2) => typeof t2 == "string";
var i3 = (t2) => typeof t2 == "object" && t2 !== null;

// node_modules/@storyblok/preview-bridge/dist/esm/node_modules/.pnpm/pure-parse@0.0.0-beta.8/node_modules/pure-parse/dist/internals/optionalSymbol.js
var t2 = Symbol("propertyAbsent");
var o2 = Symbol("omitProperty");

// node_modules/@storyblok/preview-bridge/dist/esm/node_modules/.pnpm/pure-parse@0.0.0-beta.8/node_modules/pure-parse/dist/parsers/object.js
var g2 = "Not an object";
var j = (r2) => s4(t("Property is missing"), { tag: "object", key: r2 });
var O = (r2) => {
  const i4 = Object.entries(r2);
  return (o3) => {
    if (!i3(o3))
      return t(g2);
    const s6 = {};
    for (let a2 = 0;a2 < i4.length; a2++) {
      const [e3, c2] = i4[a2], n5 = o3[e3];
      if (n5 === undefined && !o3.hasOwnProperty(e3)) {
        const t3 = c2(t2);
        if (t3.tag === "failure" || t3.value === t2)
          return j(e3);
        t3.value !== o2 && (s6[e3] = t3.value);
      } else {
        const t3 = c2(n5);
        if (t3.tag === "failure")
          return s4(t3, { tag: "object", key: e3 });
        s6[e3] = t3.value;
      }
    }
    return e(s6);
  };
};

// node_modules/@storyblok/preview-bridge/dist/esm/node_modules/.pnpm/pure-parse@0.0.0-beta.8/node_modules/pure-parse/dist/parsers/primitives.js
var d2 = (s6) => e2(s6) ? e(s6) : t("Not undefined");
var f2 = (s6) => s5(s6) ? e(s6) : t("Not a string");

// node_modules/@storyblok/preview-bridge/dist/esm/node_modules/.pnpm/pure-parse@0.0.0-beta.8/node_modules/pure-parse/dist/parsers/oneOf.js
var a2 = (...o3) => (r2) => {
  for (const e3 of o3) {
    const s6 = e3(r2);
    if (s6.tag === "success")
      return e(s6.value);
  }
  return t("No parser in the union matched");
};

// node_modules/@storyblok/preview-bridge/dist/esm/node_modules/.pnpm/pure-parse@0.0.0-beta.8/node_modules/pure-parse/dist/parsers/optional.js
var u2 = (o3) => a2(i4, d2, o3);
var i4 = (o3) => o3 === t2 ? e(o2) : t("not optional");

// node_modules/@storyblok/preview-bridge/dist/esm/editable/parsing.js
var f3 = O({ name: f2, space: u2(f2), uid: f2, id: f2 });

// node_modules/morphdom/dist/morphdom-esm.js
var DOCUMENT_FRAGMENT_NODE = 11;
function morphAttrs(fromNode, toNode) {
  var toNodeAttrs = toNode.attributes;
  var attr;
  var attrName;
  var attrNamespaceURI;
  var attrValue;
  var fromValue;
  if (toNode.nodeType === DOCUMENT_FRAGMENT_NODE || fromNode.nodeType === DOCUMENT_FRAGMENT_NODE) {
    return;
  }
  for (var i5 = toNodeAttrs.length - 1;i5 >= 0; i5--) {
    attr = toNodeAttrs[i5];
    attrName = attr.name;
    attrNamespaceURI = attr.namespaceURI;
    attrValue = attr.value;
    if (attrNamespaceURI) {
      attrName = attr.localName || attrName;
      fromValue = fromNode.getAttributeNS(attrNamespaceURI, attrName);
      if (fromValue !== attrValue) {
        if (attr.prefix === "xmlns") {
          attrName = attr.name;
        }
        fromNode.setAttributeNS(attrNamespaceURI, attrName, attrValue);
      }
    } else {
      fromValue = fromNode.getAttribute(attrName);
      if (fromValue !== attrValue) {
        fromNode.setAttribute(attrName, attrValue);
      }
    }
  }
  var fromNodeAttrs = fromNode.attributes;
  for (var d3 = fromNodeAttrs.length - 1;d3 >= 0; d3--) {
    attr = fromNodeAttrs[d3];
    attrName = attr.name;
    attrNamespaceURI = attr.namespaceURI;
    if (attrNamespaceURI) {
      attrName = attr.localName || attrName;
      if (!toNode.hasAttributeNS(attrNamespaceURI, attrName)) {
        fromNode.removeAttributeNS(attrNamespaceURI, attrName);
      }
    } else {
      if (!toNode.hasAttribute(attrName)) {
        fromNode.removeAttribute(attrName);
      }
    }
  }
}
var range;
var NS_XHTML = "http://www.w3.org/1999/xhtml";
var doc = typeof document === "undefined" ? undefined : document;
var HAS_TEMPLATE_SUPPORT = !!doc && "content" in doc.createElement("template");
var HAS_RANGE_SUPPORT = !!doc && doc.createRange && "createContextualFragment" in doc.createRange();
function createFragmentFromTemplate(str) {
  var template = doc.createElement("template");
  template.innerHTML = str;
  return template.content.childNodes[0];
}
function createFragmentFromRange(str) {
  if (!range) {
    range = doc.createRange();
    range.selectNode(doc.body);
  }
  var fragment = range.createContextualFragment(str);
  return fragment.childNodes[0];
}
function createFragmentFromWrap(str) {
  var fragment = doc.createElement("body");
  fragment.innerHTML = str;
  return fragment.childNodes[0];
}
function toElement(str) {
  str = str.trim();
  if (HAS_TEMPLATE_SUPPORT) {
    return createFragmentFromTemplate(str);
  } else if (HAS_RANGE_SUPPORT) {
    return createFragmentFromRange(str);
  }
  return createFragmentFromWrap(str);
}
function compareNodeNames(fromEl, toEl) {
  var fromNodeName = fromEl.nodeName;
  var toNodeName = toEl.nodeName;
  var fromCodeStart, toCodeStart;
  if (fromNodeName === toNodeName) {
    return true;
  }
  fromCodeStart = fromNodeName.charCodeAt(0);
  toCodeStart = toNodeName.charCodeAt(0);
  if (fromCodeStart <= 90 && toCodeStart >= 97) {
    return fromNodeName === toNodeName.toUpperCase();
  } else if (toCodeStart <= 90 && fromCodeStart >= 97) {
    return toNodeName === fromNodeName.toUpperCase();
  } else {
    return false;
  }
}
function createElementNS(name, namespaceURI) {
  return !namespaceURI || namespaceURI === NS_XHTML ? doc.createElement(name) : doc.createElementNS(namespaceURI, name);
}
function moveChildren(fromEl, toEl) {
  var curChild = fromEl.firstChild;
  while (curChild) {
    var nextChild = curChild.nextSibling;
    toEl.appendChild(curChild);
    curChild = nextChild;
  }
  return toEl;
}
function syncBooleanAttrProp(fromEl, toEl, name) {
  if (fromEl[name] !== toEl[name]) {
    fromEl[name] = toEl[name];
    if (fromEl[name]) {
      fromEl.setAttribute(name, "");
    } else {
      fromEl.removeAttribute(name);
    }
  }
}
var specialElHandlers = {
  OPTION: function(fromEl, toEl) {
    var parentNode = fromEl.parentNode;
    if (parentNode) {
      var parentName = parentNode.nodeName.toUpperCase();
      if (parentName === "OPTGROUP") {
        parentNode = parentNode.parentNode;
        parentName = parentNode && parentNode.nodeName.toUpperCase();
      }
      if (parentName === "SELECT" && !parentNode.hasAttribute("multiple")) {
        if (fromEl.hasAttribute("selected") && !toEl.selected) {
          fromEl.setAttribute("selected", "selected");
          fromEl.removeAttribute("selected");
        }
        parentNode.selectedIndex = -1;
      }
    }
    syncBooleanAttrProp(fromEl, toEl, "selected");
  },
  INPUT: function(fromEl, toEl) {
    syncBooleanAttrProp(fromEl, toEl, "checked");
    syncBooleanAttrProp(fromEl, toEl, "disabled");
    if (fromEl.value !== toEl.value) {
      fromEl.value = toEl.value;
    }
    if (!toEl.hasAttribute("value")) {
      fromEl.removeAttribute("value");
    }
  },
  TEXTAREA: function(fromEl, toEl) {
    var newValue = toEl.value;
    if (fromEl.value !== newValue) {
      fromEl.value = newValue;
    }
    var firstChild = fromEl.firstChild;
    if (firstChild) {
      var oldValue = firstChild.nodeValue;
      if (oldValue == newValue || !newValue && oldValue == fromEl.placeholder) {
        return;
      }
      firstChild.nodeValue = newValue;
    }
  },
  SELECT: function(fromEl, toEl) {
    if (!toEl.hasAttribute("multiple")) {
      var selectedIndex = -1;
      var i5 = 0;
      var curChild = fromEl.firstChild;
      var optgroup;
      var nodeName;
      while (curChild) {
        nodeName = curChild.nodeName && curChild.nodeName.toUpperCase();
        if (nodeName === "OPTGROUP") {
          optgroup = curChild;
          curChild = optgroup.firstChild;
          if (!curChild) {
            curChild = optgroup.nextSibling;
            optgroup = null;
          }
        } else {
          if (nodeName === "OPTION") {
            if (curChild.hasAttribute("selected")) {
              selectedIndex = i5;
              break;
            }
            i5++;
          }
          curChild = curChild.nextSibling;
          if (!curChild && optgroup) {
            curChild = optgroup.nextSibling;
            optgroup = null;
          }
        }
      }
      fromEl.selectedIndex = selectedIndex;
    }
  }
};
var ELEMENT_NODE = 1;
var DOCUMENT_FRAGMENT_NODE$1 = 11;
var TEXT_NODE = 3;
var COMMENT_NODE = 8;
function noop() {}
function defaultGetNodeKey(node) {
  if (node) {
    return node.getAttribute && node.getAttribute("id") || node.id;
  }
}
function morphdomFactory(morphAttrs2) {
  return function morphdom(fromNode, toNode, options) {
    if (!options) {
      options = {};
    }
    if (typeof toNode === "string") {
      if (fromNode.nodeName === "#document" || fromNode.nodeName === "HTML") {
        var toNodeHtml = toNode;
        toNode = doc.createElement("html");
        toNode.innerHTML = toNodeHtml;
      } else if (fromNode.nodeName === "BODY") {
        var toNodeBody = toNode;
        toNode = doc.createElement("html");
        toNode.innerHTML = toNodeBody;
        var bodyElement = toNode.querySelector("body");
        if (bodyElement) {
          toNode = bodyElement;
        }
      } else {
        toNode = toElement(toNode);
      }
    } else if (toNode.nodeType === DOCUMENT_FRAGMENT_NODE$1) {
      toNode = toNode.firstElementChild;
    }
    var getNodeKey = options.getNodeKey || defaultGetNodeKey;
    var onBeforeNodeAdded = options.onBeforeNodeAdded || noop;
    var onNodeAdded = options.onNodeAdded || noop;
    var onBeforeElUpdated = options.onBeforeElUpdated || noop;
    var onElUpdated = options.onElUpdated || noop;
    var onBeforeNodeDiscarded = options.onBeforeNodeDiscarded || noop;
    var onNodeDiscarded = options.onNodeDiscarded || noop;
    var onBeforeElChildrenUpdated = options.onBeforeElChildrenUpdated || noop;
    var skipFromChildren = options.skipFromChildren || noop;
    var addChild = options.addChild || function(parent, child) {
      return parent.appendChild(child);
    };
    var childrenOnly = options.childrenOnly === true;
    var fromNodesLookup = Object.create(null);
    var keyedRemovalList = [];
    function addKeyedRemoval(key) {
      keyedRemovalList.push(key);
    }
    function walkDiscardedChildNodes(node, skipKeyedNodes) {
      if (node.nodeType === ELEMENT_NODE) {
        var curChild = node.firstChild;
        while (curChild) {
          var key = undefined;
          if (skipKeyedNodes && (key = getNodeKey(curChild))) {
            addKeyedRemoval(key);
          } else {
            onNodeDiscarded(curChild);
            if (curChild.firstChild) {
              walkDiscardedChildNodes(curChild, skipKeyedNodes);
            }
          }
          curChild = curChild.nextSibling;
        }
      }
    }
    function removeNode(node, parentNode, skipKeyedNodes) {
      if (onBeforeNodeDiscarded(node) === false) {
        return;
      }
      if (parentNode) {
        parentNode.removeChild(node);
      }
      onNodeDiscarded(node);
      walkDiscardedChildNodes(node, skipKeyedNodes);
    }
    function indexTree(node) {
      if (node.nodeType === ELEMENT_NODE || node.nodeType === DOCUMENT_FRAGMENT_NODE$1) {
        var curChild = node.firstChild;
        while (curChild) {
          var key = getNodeKey(curChild);
          if (key) {
            fromNodesLookup[key] = curChild;
          }
          indexTree(curChild);
          curChild = curChild.nextSibling;
        }
      }
    }
    indexTree(fromNode);
    function handleNodeAdded(el) {
      onNodeAdded(el);
      var curChild = el.firstChild;
      while (curChild) {
        var nextSibling = curChild.nextSibling;
        var key = getNodeKey(curChild);
        if (key) {
          var unmatchedFromEl = fromNodesLookup[key];
          if (unmatchedFromEl && compareNodeNames(curChild, unmatchedFromEl)) {
            curChild.parentNode.replaceChild(unmatchedFromEl, curChild);
            morphEl(unmatchedFromEl, curChild);
          } else {
            handleNodeAdded(curChild);
          }
        } else {
          handleNodeAdded(curChild);
        }
        curChild = nextSibling;
      }
    }
    function cleanupFromEl(fromEl, curFromNodeChild, curFromNodeKey) {
      while (curFromNodeChild) {
        var fromNextSibling = curFromNodeChild.nextSibling;
        if (curFromNodeKey = getNodeKey(curFromNodeChild)) {
          addKeyedRemoval(curFromNodeKey);
        } else {
          removeNode(curFromNodeChild, fromEl, true);
        }
        curFromNodeChild = fromNextSibling;
      }
    }
    function morphEl(fromEl, toEl, childrenOnly2) {
      var toElKey = getNodeKey(toEl);
      if (toElKey) {
        delete fromNodesLookup[toElKey];
      }
      if (!childrenOnly2) {
        var beforeUpdateResult = onBeforeElUpdated(fromEl, toEl);
        if (beforeUpdateResult === false) {
          return;
        } else if (beforeUpdateResult instanceof HTMLElement) {
          fromEl = beforeUpdateResult;
          indexTree(fromEl);
        }
        morphAttrs2(fromEl, toEl);
        onElUpdated(fromEl);
        if (onBeforeElChildrenUpdated(fromEl, toEl) === false) {
          return;
        }
      }
      if (fromEl.nodeName !== "TEXTAREA") {
        morphChildren(fromEl, toEl);
      } else {
        specialElHandlers.TEXTAREA(fromEl, toEl);
      }
    }
    function morphChildren(fromEl, toEl) {
      var skipFrom = skipFromChildren(fromEl, toEl);
      var curToNodeChild = toEl.firstChild;
      var curFromNodeChild = fromEl.firstChild;
      var curToNodeKey;
      var curFromNodeKey;
      var fromNextSibling;
      var toNextSibling;
      var matchingFromEl;
      outer:
        while (curToNodeChild) {
          toNextSibling = curToNodeChild.nextSibling;
          curToNodeKey = getNodeKey(curToNodeChild);
          while (!skipFrom && curFromNodeChild) {
            fromNextSibling = curFromNodeChild.nextSibling;
            if (curToNodeChild.isSameNode && curToNodeChild.isSameNode(curFromNodeChild)) {
              curToNodeChild = toNextSibling;
              curFromNodeChild = fromNextSibling;
              continue outer;
            }
            curFromNodeKey = getNodeKey(curFromNodeChild);
            var curFromNodeType = curFromNodeChild.nodeType;
            var isCompatible = undefined;
            if (curFromNodeType === curToNodeChild.nodeType) {
              if (curFromNodeType === ELEMENT_NODE) {
                if (curToNodeKey) {
                  if (curToNodeKey !== curFromNodeKey) {
                    if (matchingFromEl = fromNodesLookup[curToNodeKey]) {
                      if (fromNextSibling === matchingFromEl) {
                        isCompatible = false;
                      } else {
                        fromEl.insertBefore(matchingFromEl, curFromNodeChild);
                        if (curFromNodeKey) {
                          addKeyedRemoval(curFromNodeKey);
                        } else {
                          removeNode(curFromNodeChild, fromEl, true);
                        }
                        curFromNodeChild = matchingFromEl;
                        curFromNodeKey = getNodeKey(curFromNodeChild);
                      }
                    } else {
                      isCompatible = false;
                    }
                  }
                } else if (curFromNodeKey) {
                  isCompatible = false;
                }
                isCompatible = isCompatible !== false && compareNodeNames(curFromNodeChild, curToNodeChild);
                if (isCompatible) {
                  morphEl(curFromNodeChild, curToNodeChild);
                }
              } else if (curFromNodeType === TEXT_NODE || curFromNodeType == COMMENT_NODE) {
                isCompatible = true;
                if (curFromNodeChild.nodeValue !== curToNodeChild.nodeValue) {
                  curFromNodeChild.nodeValue = curToNodeChild.nodeValue;
                }
              }
            }
            if (isCompatible) {
              curToNodeChild = toNextSibling;
              curFromNodeChild = fromNextSibling;
              continue outer;
            }
            if (curFromNodeKey) {
              addKeyedRemoval(curFromNodeKey);
            } else {
              removeNode(curFromNodeChild, fromEl, true);
            }
            curFromNodeChild = fromNextSibling;
          }
          if (curToNodeKey && (matchingFromEl = fromNodesLookup[curToNodeKey]) && compareNodeNames(matchingFromEl, curToNodeChild)) {
            if (!skipFrom) {
              addChild(fromEl, matchingFromEl);
            }
            morphEl(matchingFromEl, curToNodeChild);
          } else {
            var onBeforeNodeAddedResult = onBeforeNodeAdded(curToNodeChild);
            if (onBeforeNodeAddedResult !== false) {
              if (onBeforeNodeAddedResult) {
                curToNodeChild = onBeforeNodeAddedResult;
              }
              if (curToNodeChild.actualize) {
                curToNodeChild = curToNodeChild.actualize(fromEl.ownerDocument || doc);
              }
              addChild(fromEl, curToNodeChild);
              handleNodeAdded(curToNodeChild);
            }
          }
          curToNodeChild = toNextSibling;
          curFromNodeChild = fromNextSibling;
        }
      cleanupFromEl(fromEl, curFromNodeChild, curFromNodeKey);
      var specialElHandler = specialElHandlers[fromEl.nodeName];
      if (specialElHandler) {
        specialElHandler(fromEl, toEl);
      }
    }
    var morphedNode = fromNode;
    var morphedNodeType = morphedNode.nodeType;
    var toNodeType = toNode.nodeType;
    if (!childrenOnly) {
      if (morphedNodeType === ELEMENT_NODE) {
        if (toNodeType === ELEMENT_NODE) {
          if (!compareNodeNames(fromNode, toNode)) {
            onNodeDiscarded(fromNode);
            morphedNode = moveChildren(fromNode, createElementNS(toNode.nodeName, toNode.namespaceURI));
          }
        } else {
          morphedNode = toNode;
        }
      } else if (morphedNodeType === TEXT_NODE || morphedNodeType === COMMENT_NODE) {
        if (toNodeType === morphedNodeType) {
          if (morphedNode.nodeValue !== toNode.nodeValue) {
            morphedNode.nodeValue = toNode.nodeValue;
          }
          return morphedNode;
        } else {
          morphedNode = toNode;
        }
      }
    }
    if (morphedNode === toNode) {
      onNodeDiscarded(fromNode);
    } else {
      if (toNode.isSameNode && toNode.isSameNode(morphedNode)) {
        return;
      }
      morphEl(morphedNode, toNode, childrenOnly);
      if (keyedRemovalList) {
        for (var i5 = 0, len = keyedRemovalList.length;i5 < len; i5++) {
          var elToRemove = fromNodesLookup[keyedRemovalList[i5]];
          if (elToRemove) {
            removeNode(elToRemove, elToRemove.parentNode, false);
          }
        }
      }
    }
    if (!childrenOnly && morphedNode !== fromNode && fromNode.parentNode) {
      if (morphedNode.actualize) {
        morphedNode = morphedNode.actualize(fromNode.ownerDocument || doc);
      }
      fromNode.parentNode.replaceChild(morphedNode, fromNode);
    }
    return morphedNode;
  };
}
var morphdom = morphdomFactory(morphAttrs);
var morphdom_esm_default = morphdom;

// src/storyblok-live-preview.ts
var DEBOUNCE_DELAY_MS = 500;
var SERVER_DATA_ELEMENT_ID = "__STORYBLOK_SERVERDATA__";
var STORYBLOK_FOCUSED_ATTRIBUTE = "data-blok-focused";
var STORYBLOK_UID_ATTRIBUTE = "data-blok-uid";
var PRESERVE_STATE_ATTRIBUTE = "data-preserve-state";
var DISABLE_LIVE_PREVIEW_META = "storyblok-live-preview";
var LIVE_PREVIEW_EVENTS = {
  UPDATING: "storyblok-live-preview-updating",
  UPDATED: "storyblok-live-preview-updated"
};
var debounceTimeout;
var abortController = null;
function isBrowser() {
  return typeof window !== "undefined" && typeof document !== "undefined";
}
function assertBrowserContext(fnName) {
  if (!isBrowser()) {
    throw new Error(`[storyblok-live-preview] "${fnName}" can only be called in browser context.`);
  }
}
async function applyStoryChanges(story) {
  assertBrowserContext("applyStoryChanges");
  if (isLivePreviewDisabled()) {
    return;
  }
  cancelPendingUpdates();
  debounceTimeout = setTimeout(async () => {
    try {
      await performDOMUpdate(story);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }
      console.error("Failed to update live preview:", error);
    }
  }, DEBOUNCE_DELAY_MS);
}
function cancelPendingUpdates() {
  if (abortController) {
    abortController.abort();
  }
  if (debounceTimeout) {
    clearTimeout(debounceTimeout);
  }
}
function isLivePreviewDisabled() {
  const metaTag = document.querySelector(`meta[name="${DISABLE_LIVE_PREVIEW_META}"]`);
  return metaTag?.content === "disabled" || metaTag?.content === "false";
}
async function performDOMUpdate(story) {
  const updatingEvent = dispatchEvent(LIVE_PREVIEW_EVENTS.UPDATING, { story }, true);
  if (updatingEvent.defaultPrevented) {
    return;
  }
  const currentBody = document.body;
  const serverData = extractServerData(currentBody);
  const newBody = await fetchRenderedHTML(story, serverData);
  if (newBody.outerHTML === currentBody.outerHTML) {
    dispatchEvent(LIVE_PREVIEW_EVENTS.UPDATED, { story });
    return;
  }
  const focusedElement = document.querySelector(`[${STORYBLOK_FOCUSED_ATTRIBUTE}="true"]`);
  morphTargetElement(currentBody, newBody, focusedElement);
  dispatchEvent(LIVE_PREVIEW_EVENTS.UPDATED, { story });
}
function morphTargetElement(currentBody, newBody, focusedElement) {
  if (focusedElement) {
    const focusedUid = focusedElement.getAttribute(STORYBLOK_UID_ATTRIBUTE);
    const newFocusedElement = newBody.querySelector(`[${STORYBLOK_UID_ATTRIBUTE}="${focusedUid}"]`);
    if (newFocusedElement) {
      newFocusedElement.setAttribute(STORYBLOK_FOCUSED_ATTRIBUTE, "true");
      morphElement(focusedElement, newFocusedElement);
      return;
    }
  }
  morphElement(currentBody, newBody);
}
function morphElement(fromNode, toNode) {
  morphdom_esm_default(fromNode, toNode, {
    getNodeKey,
    onBeforeElUpdated: (fromEl, toEl) => {
      if (fromEl.hasAttribute(PRESERVE_STATE_ATTRIBUTE)) {
        return false;
      }
      preserveElementState(fromEl, toEl);
      return true;
    }
  });
}
function getNodeKey(node) {
  if (node.nodeType === Node.ELEMENT_NODE) {
    return node.getAttribute(STORYBLOK_UID_ATTRIBUTE) ?? undefined;
  }
  return;
}
function preserveElementState(fromEl, toEl) {
  const fromUid = fromEl.getAttribute(STORYBLOK_UID_ATTRIBUTE);
  const toUid = toEl.getAttribute(STORYBLOK_UID_ATTRIBUTE);
  if (fromUid !== toUid) {
    return;
  }
  for (const attr of Array.from(fromEl.attributes)) {
    if (attr.name === STORYBLOK_UID_ATTRIBUTE) {
      continue;
    }
    const newValue = toEl.getAttribute(attr.name);
    if (!toEl.hasAttribute(attr.name) || newValue !== attr.value) {
      toEl.setAttribute(attr.name, attr.value);
    }
  }
}
async function fetchRenderedHTML(story, serverData) {
  abortController = new AbortController;
  const payload = {
    story: { ...story, is_storyblok_preview: true },
    ...isPlainObject(serverData) && { serverData }
  };
  const response = await fetch(location.href, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
    signal: abortController.signal
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch updated HTML: ${response.status} ${response.statusText}`);
  }
  const html = await response.text();
  const doc2 = new DOMParser().parseFromString(html, "text/html");
  return doc2.body;
}
function extractServerData(body) {
  const element = body.querySelector(`#${SERVER_DATA_ELEMENT_ID}`);
  if (!element?.textContent) {
    return null;
  }
  try {
    return JSON.parse(element.textContent);
  } catch (error) {
    console.error("Failed to parse server data:", error);
    return null;
  }
}
function dispatchEvent(name, detail, cancelable = false) {
  const event = new CustomEvent(name, { detail, cancelable });
  document.dispatchEvent(event);
  return event;
}
function isPlainObject(v3) {
  if (v3 === null || typeof v3 !== "object" || Array.isArray(v3)) {
    return false;
  }
  const proto = Object.getPrototypeOf(v3);
  return proto === Object.prototype || proto === null;
}

// src/app.ts
console.log("App loaded from bun!");
var storyblokBridge = new g;
storyblokBridge.on(["published", "change", "input"], (event) => {
  if (event.action === "input") {
    applyStoryChanges(event.story);
  } else {
    window.location.reload();
  }
});
