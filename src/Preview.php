<?php

/**
 * Reads the Storyblok Visual Editor's preview POST payload, if this request is one.
 *
 * @return array{story: array<string, mixed>, serverData?: array<string, mixed>}|null
 */
function getStoryblokPreviewData(): ?array
{
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        return null;
    }

    if (!isset($_GET['_storyblok']) || !isset($_GET['_storyblok_c'])) {
        return null;
    }

    try {
        $requestBody = json_decode(file_get_contents('php://input'), true);
    } catch (Exception $e) {
        error_log('Error reading request body: ' . $e->getMessage());
        return null;
    }

    if (!$requestBody || empty($requestBody['story']['is_storyblok_preview'])) {
        return null;
    }

    return $requestBody;
}
