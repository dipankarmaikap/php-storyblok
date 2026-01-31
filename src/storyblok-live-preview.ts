import type { ISbStoryData } from "@storyblok/js";
import morphdom from "morphdom";

// Constants
const DEBOUNCE_DELAY_MS = 500;
const SERVER_DATA_ELEMENT_ID = "__STORYBLOK_SERVERDATA__";
const STORYBLOK_FOCUSED_ATTRIBUTE = "data-blok-focused";
const STORYBLOK_UID_ATTRIBUTE = "data-blok-uid";
const PRESERVE_STATE_ATTRIBUTE = "data-preserve-state";
const DISABLE_LIVE_PREVIEW_META = "storyblok-live-preview";

// Events
export const LIVE_PREVIEW_EVENTS = {
  UPDATING: "storyblok-live-preview-updating",
  UPDATED: "storyblok-live-preview-updated",
} as const;

// State
let debounceTimeout: ReturnType<typeof setTimeout>;
let abortController: AbortController | null = null;

/**
 * Checks if code is running in a browser environment
 */
function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

/**
 * Throws an error if called outside of browser context
 */
function assertBrowserContext(fnName: string): void {
  if (!isBrowser()) {
    throw new Error(
      `[storyblok-live-preview] "${fnName}" can only be called in browser context.`,
    );
  }
}

/**
 * Applies story changes to the DOM by fetching new HTML from the server
 * and efficiently morphing the current DOM to match.
 *
 * @param story - The Storyblok story data from the Visual Editor
 * @example
 * ```ts
 * import { applyStoryChanges } from "@storyblok/live-preview";
 *
 * storyblokBridge.on("input", (event) => {
 *   applyStoryChanges(event.story);
 * });
 * ```
 */
export async function applyStoryChanges(story: ISbStoryData): Promise<void> {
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

/**
 * Cancels any pending live preview updates
 */
export function cancelPendingUpdates(): void {
  if (abortController) {
    abortController.abort();
  }
  if (debounceTimeout) {
    clearTimeout(debounceTimeout);
  }
}

/**
 * Checks if live preview is disabled via meta tag
 */
function isLivePreviewDisabled(): boolean {
  const metaTag = document.querySelector<HTMLMetaElement>(
    `meta[name="${DISABLE_LIVE_PREVIEW_META}"]`,
  );
  return metaTag?.content === "disabled" || metaTag?.content === "false";
}

/**
 * Performs the live preview update by fetching new HTML and morphing the DOM
 */
async function performDOMUpdate(story: ISbStoryData): Promise<void> {
  const updatingEvent = dispatchEvent(
    LIVE_PREVIEW_EVENTS.UPDATING,
    { story },
    true,
  );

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

  const focusedElement = document.querySelector(
    `[${STORYBLOK_FOCUSED_ATTRIBUTE}="true"]`,
  );

  morphTargetElement(currentBody, newBody, focusedElement);
  dispatchEvent(LIVE_PREVIEW_EVENTS.UPDATED, { story });
}

/**
 * Morphs the DOM, targeting either the focused element or full body
 */
function morphTargetElement(
  currentBody: HTMLElement,
  newBody: HTMLElement,
  focusedElement: Element | null,
): void {
  if (focusedElement) {
    const focusedUid = focusedElement.getAttribute(STORYBLOK_UID_ATTRIBUTE);
    const newFocusedElement = newBody.querySelector(
      `[${STORYBLOK_UID_ATTRIBUTE}="${focusedUid}"]`,
    );

    if (newFocusedElement) {
      newFocusedElement.setAttribute(STORYBLOK_FOCUSED_ATTRIBUTE, "true");
      morphElement(focusedElement, newFocusedElement);
      return;
    }
  }

  morphElement(currentBody, newBody);
}

/**
 * Morphs a DOM element using morphdom with state preservation
 */
function morphElement(fromNode: Node, toNode: Node): void {
  morphdom(fromNode, toNode, {
    getNodeKey,
    onBeforeElUpdated: (fromEl, toEl) => {
      if (fromEl.hasAttribute(PRESERVE_STATE_ATTRIBUTE)) {
        return false;
      }
      preserveElementState(fromEl, toEl);
      return true;
    },
  });
}

/**
 * Returns a unique key for element matching based on data-blok-uid
 */
function getNodeKey(node: Node): string | undefined {
  if (node.nodeType === Node.ELEMENT_NODE) {
    return (node as Element).getAttribute(STORYBLOK_UID_ATTRIBUTE) ?? undefined;
  }
  return undefined;
}

/**
 * Preserves interactive state attributes between elements with matching UIDs
 */
function preserveElementState(fromEl: Element, toEl: Element): void {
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

/**
 * Fetches rendered HTML from the server with the updated story data
 */
async function fetchRenderedHTML(
  story: ISbStoryData,
  serverData?: unknown,
): Promise<HTMLElement> {
  abortController = new AbortController();

  const payload = {
    story: { ...story, is_storyblok_preview: true },
    ...(isPlainObject(serverData) && { serverData }),
  };

  const response = await fetch(location.href, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
    signal: abortController.signal,
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch updated HTML: ${response.status} ${response.statusText}`,
    );
  }

  const html = await response.text();
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body;
}

/**
 * Extracts server data from the hidden script element
 */
function extractServerData(body: HTMLElement): unknown | null {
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

/**
 * Dispatches a custom Storyblok event
 */
function dispatchEvent<T>(
  name: string,
  detail?: T,
  cancelable = false,
): CustomEvent<T> {
  const event = new CustomEvent<T>(name, { detail, cancelable });
  document.dispatchEvent(event);
  return event;
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (v === null || typeof v !== "object" || Array.isArray(v)) {
    return false;
  }
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}
