<?php

namespace App\Helpers;

class StoryblokEditable
{
    /**
     * Generate editable attributes for Storyblok visual editor
     */
    public static function getAttributes(array $blok): string
    {
        if (!is_array($blok) || !isset($blok['_editable'])) {
            return '';
        }

        try {
            $editable = $blok['_editable'];
            $json = preg_replace('/^<!--#storyblok#/', '', $editable);
            $json = preg_replace('/-->$/', '', $json);
            $options = json_decode($json, true);

            if ($options && isset($options['id'], $options['uid'])) {
                $dataBlokC = htmlspecialchars(json_encode($options), ENT_QUOTES, 'UTF-8');
                $dataBlokUid = htmlspecialchars("{$options['id']}-{$options['uid']}", ENT_QUOTES, 'UTF-8');
                
                return "data-blok-c=\"{$dataBlokC}\" data-blok-uid=\"{$dataBlokUid}\"";
            }
        } catch (\Exception $e) {
            // Silently fail
        }

        return '';
    }
}
