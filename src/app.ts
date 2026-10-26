import { onStoryblokEditorEvent } from "@storyblok/live-preview";
import { livePreviewHandler } from "./storyblok-live-preview";

console.log("App loaded from bun!");

onStoryblokEditorEvent((story) => {
  livePreviewHandler.handle({ action: "input", story });
});
