<?php

 /** @var array $blok */ 
 use App\Helpers\StoryblokEditable;

$editableAttrs = StoryblokEditable::getAttributes($blok);
 ?>
<main <?=$editableAttrs?>>
    <?php foreach ($blok['body'] ?? [] as $childBlok): ?>
        <?=StoryblokComponent($childBlok)?>
    <?php endforeach; ?>
</main>
