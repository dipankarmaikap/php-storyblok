<?php

namespace App\Helpers;

use Storyblok\Api\Domain\Type\Editable;

class StoryblokEditable
{
    /**
     * Generate editable attributes for Storyblok visual editor
     */
    public static function getAttributes(array $blok): string
    {
        if (!isset($blok['_editable'])) {
            return '';
        }

        try {
            $editable = new Editable($blok['_editable']);
        } catch (\InvalidArgumentException $e) {
            // Malformed/missing _editable comment, e.g. outside the visual editor
            return '';
        }

        $dataBlokC = htmlspecialchars(json_encode($editable->toArray()), ENT_QUOTES, 'UTF-8');
        $dataBlokUid = htmlspecialchars("{$editable->id->value}-{$editable->uuid->value}", ENT_QUOTES, 'UTF-8');

        return "data-blok-c=\"{$dataBlokC}\" data-blok-uid=\"{$dataBlokUid}\"";
    }
}
