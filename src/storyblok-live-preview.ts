import type { LivePreviewStory } from "@storyblok/live-preview";
import { createLivePreviewHandler } from "@storyblok/live-preview";

const SERVER_DATA_ELEMENT_ID = "__STORYBLOK_SERVERDATA__";
const DISABLE_LIVE_PREVIEW_META = "storyblok-live-preview";

// Events
export const LIVE_PREVIEW_EVENTS = {
  UPDATING: "storyblok-live-preview-updating",
  UPDATED: "storyblok-live-preview-updated",
} as const;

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

function isPlainObject(v: unknown): v is Record<string, unknown> {
  if (v === null || typeof v !== "object" || Array.isArray(v)) {
    return false;
  }
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}

/**
 * Fetches rendered HTML from the server with the updated story data
 */
async function fetchRenderedHTML(
  story: LivePreviewStory,
  signal: AbortSignal,
): Promise<HTMLElement> {
  const serverData = extractServerData(document.body);
  const payload = {
    story: { ...story, is_storyblok_preview: true },
    ...(isPlainObject(serverData) && { serverData }),
  };

  const response = await fetch(location.href, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(
      `Failed to fetch updated HTML: ${response.status} ${response.statusText}`,
    );
  }

  const html = await response.text();
  return new DOMParser().parseFromString(html, "text/html").body;
}

/**
 * Isolated live-preview handler: fetches rendered HTML for each `input`
 * event and morphs it into the current DOM (via `@storyblok/live-preview`).
 * `change`/`published` reload the page directly via `onStoryblokEditorEvent`
 * in app.ts, so this handler is only ever driven with action `input`.
 */
export const livePreviewHandler = createLivePreviewHandler({
  currentRoot: () => document.body,
  update: ({ story, signal }) => fetchRenderedHTML(story, signal),
  // Without this, morphdom replaces an element's attributes with whatever
  // the freshly-rendered node has, dropping `data-blok-c`/`data-blok-uid`
  // when the re-rendered HTML doesn't carry them for that node.
  morph: { preserveElementAttributes: true },
  onBeforeUpdate: (story) => {
    if (isLivePreviewDisabled()) {
      return false;
    }
    return !dispatchEvent(LIVE_PREVIEW_EVENTS.UPDATING, { story }, true)
      .defaultPrevented;
  },
  onUpdated: (story) => {
    dispatchEvent(LIVE_PREVIEW_EVENTS.UPDATED, { story });
  },
});
