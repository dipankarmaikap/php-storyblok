<?php
declare(strict_types=1);

use League\Plates\Engine;

/**
 * Storyblok Component Renderer
 */
class Storyblok
{
    private static ?Engine $templates = null;
    private static array $serverData = [];

    public static function init(Engine $templates): void
    {
        self::$templates = $templates;
                // Register the serverData function for templates
        $templates->registerFunction('serverDataScript', function () {
            return self::renderServerDataScript();
        });
    }

    public static function getTemplates(): Engine
    {
        if (self::$templates === null) {
            throw new RuntimeException('Storyblok not initialized. Call Storyblok::init() first.');
        }
        return self::$templates;
    }

    /**
     * Get current server data
     */
    public static function getServerData(): array
    {
        return self::$serverData;
    }
    public static function setServerData(array $data): void
    {
        self::$serverData = $data;
    }

    public static function renderServerDataScript(): string
    {
        if (empty(self::$serverData)) {
            return '';
        }

        $json = json_encode(
            self::$serverData,
            JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT
        );

        return '<script id="__STORYBLOK_SERVERDATA__" type="application/json">' . $json . '</script>';
    }
}

/**
 * Render a Storyblok component - like <StoryblokComponent blok={blok} />
 */
function StoryblokComponent(array $blok): string
{
    $component = $blok['component'] ?? null;
    
    if (!$component) {
        return '';
    }

    $templates = Storyblok::getTemplates();
    $templatePath = 'components/' . $component;
    
    if (!$templates->exists($templatePath)) {
        return "<!-- Component '{$component}' not found -->";
    }

    return $templates->render($templatePath, ['blok' => $blok]);
}
