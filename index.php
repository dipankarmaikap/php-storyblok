<?php
declare(strict_types=1);

require_once __DIR__ . '/vendor/autoload.php';
require_once __DIR__ . '/storyblok.php';
require_once __DIR__ . '/src/helpers.php';

use Storyblok\Api\StoriesApi;
use Storyblok\Api\StoryblokClient;
use League\Plates\Engine;

// Initialize Plates template engine
$templates = new Engine(__DIR__ . '/templates');
Storyblok::init($templates);

// Handle Storyblok preview POST requests
$storyblokPreviewData = getStoryblokPreviewData();

// Get the requested path (catch-all)
$path = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');

// Serve static files from public folder
serveStaticFileIfExists(__DIR__ . '/public/' . $path);

if ($path === '') {
    $path = 'home';
}

// Storyblok client
$client = new StoryblokClient(
    baseUri: 'https://api.storyblok.com',
    token: 'rx5HiK86JpbzHIY9KuQJnAtt',
);
$stories = new StoriesApi($client, version: 'draft');

// Fetch content from Storyblok
try {
    $story = $storyblokPreviewData['story'] ?? $stories->bySlug($path)->story;

    $users = $storyblokPreviewData['serverData']['users'] ?? getUsers(5, 5);

    Storyblok::setServerData(['users' => $users]);
    echo $templates->render('layout', [
        'title' => $story['name'] ?? 'Page',
        'content' => StoryblokComponent($story['content']),
        'users' => $users,
    ]);
    
} catch (Exception $e) {
    http_response_code(404);
    echo $templates->render('404', ['message' => 'Page not found: ' . $path]);
}
