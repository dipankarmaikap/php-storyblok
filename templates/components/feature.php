<?php
/**
 * Feature Component
 * Renders a feature card
 */
use App\Helpers\StoryblokEditable;

$editableAttrs = StoryblokEditable::getAttributes($blok);
?>
<style>
    .feature { background: #fff; border: 1px solid #eee; border-radius: 8px; padding: 2rem; text-align: center; transition: box-shadow 0.3s; }
    .feature:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    .feature-icon { font-size: 2.5rem; margin-bottom: 1rem; }
    .feature-name { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem; }
    .feature-description { color: #666; }
</style>

<div class="feature" <?=$editableAttrs?>>
    <div class="feature-icon"><?=$this->e($blok['icon'] ?? '⭐')?></div>
    <h3 class="feature-name"><?=$this->e($blok['name'] ?? 'Feature')?></h3>
    <?php if (!empty($blok['description'])): ?>
        <p class="feature-description"><?=$this->e($blok['description'])?></p>
    <?php endif; ?>
</div>
