<?php
declare(strict_types=1);

require_once __DIR__ . '/vendor/autoload.php';
require_once __DIR__ . '/storyblok.php';
require_once __DIR__ . '/src/helpers.php';

use Storyblok\Api\StoryblokClient;
use League\Plates\Engine;

// Initialize Plates template engine
$templates = new Engine(__DIR__ . '/templates');
Storyblok::init($templates);

// Handle Storyblok preview POST requests
$storyblokPreviewData = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $isStoryblokRequest = isset($_GET['_storyblok']) && isset($_GET['_storyblok_c']);
    
    if ($isStoryblokRequest) {
        try {
            $requestBody = json_decode(file_get_contents('php://input'), true);
            if ($requestBody && !empty($requestBody['story']['is_storyblok_preview'])) {
                $storyblokPreviewData = $requestBody;
            }
        } catch (Exception $e) {
            error_log('Error reading request body: ' . $e->getMessage());
        }
    }
}

// Get the requested path (catch-all)
$path = trim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');

// Serve static files from public folder
$publicFile = __DIR__ . '/public/' . $path;
if ($path && file_exists($publicFile) && is_file($publicFile)) {
    $mimeTypes = ['css' => 'text/css', 'js' => 'application/javascript', 'html' => 'text/html'];
    $ext = pathinfo($publicFile, PATHINFO_EXTENSION);
    if (isset($mimeTypes[$ext])) {
        header('Content-Type: ' . $mimeTypes[$ext]);
    }
    readfile($publicFile);
    exit;
}

if ($path === '') {
    $path = 'home';
}

// Storyblok client
$client = new StoryblokClient(
    baseUri: 'https://api.storyblok.com',
    token: 'rx5HiK86JpbzHIY9KuQJnAtt',
);

// Fetch content from Storyblok
try {
    $story = $storyblokPreviewData['story'] ?? (function () use ($client, $path) {
        $response = $client->request('GET', "/v2/cdn/stories/{$path}?version=draft");
        $data = json_decode($response->getContent(), true);
        return $data['story'] ?? null;
    })();

    $users = $storyblokPreviewData['serverData']['users'] ?? getUsers(5, 5);

    Storyblok::setServerData(['users' => $users]);
    if (!$story) {
        throw new Exception('Story not found');
    }
    echo $templates->render('layout', [
        'title' => $story['name'] ?? 'Page',
        'content' => StoryblokComponent($story['content']),
        'users' => $users,
    ]);
    
} catch (Exception $e) {
    http_response_code(404);
    echo $templates->render('404', ['message' => 'Page not found: ' . $path]);
}
