import StoryblokBridge, {
  type ChangeBridgeEvent,
  type InputBridgeEvent,
  type PublishedBridgeEvent,
} from "@storyblok/preview-bridge";
import { applyStoryChanges } from "./storyblok-live-preview";
import type { ISbStoryData } from "@storyblok/js";

console.log("App loaded from bun!");
const storyblokBridge = new StoryblokBridge();

storyblokBridge.on(
  ["published", "change", "input"],
  (event: InputBridgeEvent | ChangeBridgeEvent | PublishedBridgeEvent) => {
    if (event.action === "input") {
      applyStoryChanges(event.story as ISbStoryData);
    } else {
      window.location.reload();
    }
  },
);
