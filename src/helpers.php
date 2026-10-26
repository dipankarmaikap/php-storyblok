<?php

/**
 * Simulates fetching users with a configurable delay
 *
 * @param int $delaySeconds Delay in seconds before returning (default: 5)
 * @param int $count Number of users to return (default: 5)
 * @return array<string> Array of user names
 */
function getUsers(int $delaySeconds = 5, int $count = 5): array
{
    // Simulate network/database delay
    sleep($delaySeconds);

    $users = [
        'Alice Johnson',
        'Bob Smith',
        'Charlie Brown',
        'Diana Prince',
        'Edward Norton',
        'Fiona Apple',
        'George Miller',
        'Hannah Montana',
        'Ivan Petrov',
        'Julia Roberts',
    ];

    // Return requested number of users
    return array_slice($users, 0, $count);
}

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

/**
 * Serves the file at $filePath and exits, if it exists.
 * Call with the requested path still relative, e.g. the /public mount point.
 */
function serveStaticFileIfExists(string $filePath): void
{
    if (!is_file($filePath)) {
        return;
    }

    $mimeTypes = ['css' => 'text/css', 'js' => 'application/javascript', 'html' => 'text/html'];
    $ext = pathinfo($filePath, PATHINFO_EXTENSION);
    if (isset($mimeTypes[$ext])) {
        header('Content-Type: ' . $mimeTypes[$ext]);
    }
    readfile($filePath);
    exit;
}

