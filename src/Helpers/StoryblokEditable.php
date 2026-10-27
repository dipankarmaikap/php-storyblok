<?php

namespace App\Helpers;

class StoryblokEditable
{
    /**
     * Generate editable attributes for Storyblok visual editor.
     *
     * Parses the `_editable` comment ourselves instead of via
     * `Storyblok\Api\Domain\Type\Editable`: that class requires a `space` key,
     * but the Visual Editor bridge's own `_editable` comments (sent on every
     * live-preview `input` event) only carry `name`/`uid`/`id` and have no
     * `space` field, so it would throw and silently drop the attributes on
     * every live-edit re-render. This matches `storyblokEditable()` in
     * `@storyblok/live-preview`/`@storyblok/preview-bridge`, which only
     * requires `id`/`uid` and passes the rest through as-is.
     */
    public static function getAttributes(array $blok): string
    {
        $editable = $blok['_editable'] ?? null;

        if (!is_string($editable) || !str_starts_with($editable, '<!--#storyblok#') || !str_ends_with($editable, '-->')) {
            return '';
        }

        $json = substr($editable, strlen('<!--#storyblok#'), -3);
        $options = json_decode($json, true);

        if (!is_array($options) || !isset($options['id'], $options['uid'])) {
            return '';
        }

        $dataBlokC = htmlspecialchars(json_encode($options), ENT_QUOTES, 'UTF-8');
        $dataBlokUid = htmlspecialchars("{$options['id']}-{$options['uid']}", ENT_QUOTES, 'UTF-8');

        return "data-blok-c=\"{$dataBlokC}\" data-blok-uid=\"{$dataBlokUid}\"";
    }
}
