<?php
/** @var array $blok */ 
use App\Helpers\StoryblokEditable;

$editableAttrs = StoryblokEditable::getAttributes($blok);
?>

<style>
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 2rem 0; }
</style>
<section class="grid" <?=$editableAttrs?>>
    <?php foreach ($blok['columns'] ?? [] as $childBlok): ?>
        <?=StoryblokComponent($childBlok)?>
    <?php endforeach; ?>
</section>
