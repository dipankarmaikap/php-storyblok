<?php
/**
 * Get templates directory path
 */
function getTemplatesPath(): string {
    return dirname(__DIR__) . '/templates/components/';
}

/**
 * Render a single component
 */
function renderComponent(array $blok): string {
    $component = $blok['component'] ?? '';
    $templatePath = getTemplatesPath() . $component . '.php';
    
    if (!$component || !file_exists($templatePath)) {
        return '';
    }
    
    ob_start();
    include $templatePath;
    return ob_get_clean();
}

/**
 * Render multiple components
 */
function renderComponents(array $bloks): string {
    $output = '';
    foreach ($bloks as $blok) {
        $output .= renderComponent($blok);
    }
    return $output;
}

/**
 * Render fallback message for missing components
 */
function renderFallback(string $componentType, array $blok): string {
    $propsJson = htmlspecialchars(json_encode($blok, JSON_PRETTY_PRINT));
    
    return <<<HTML
    <div style="
        padding: 1.5rem;
        margin: 1rem 0;
        background: linear-gradient(135deg, #fff3cd 0%, #ffe69c 100%);
        border: 2px dashed #ffc107;
        border-radius: 8px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    ">
        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
            <span style="font-size: 1.5rem;">⚠️</span>
            <strong style="font-size: 1.1rem; color: #856404;">Component Not Found</strong>
        </div>
        <p style="margin: 0.5rem 0; color: #856404;">
            Create a component file at:
        </p>
        <code style="
            display: block;
            padding: 0.75rem 1rem;
            background: rgba(0,0,0,0.1);
            border-radius: 4px;
            font-size: 0.9rem;
            color: #664d03;
            margin: 0.5rem 0;
        ">/templates/components/<strong>{$componentType}</strong>.php</code>
        <details style="margin-top: 1rem;">
            <summary style="cursor: pointer; color: #856404; font-weight: 500;">View component data</summary>
            <pre style="
                margin-top: 0.5rem;
                padding: 1rem;
                background: rgba(0,0,0,0.05);
                border-radius: 4px;
                overflow-x: auto;
                font-size: 0.8rem;
            ">{$propsJson}</pre>
        </details>
    </div>
HTML;
}
