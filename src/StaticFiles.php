<?php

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
