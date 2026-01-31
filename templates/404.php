<?php $this->layout('layout', ['title' => '404 - Not Found']) ?>

<style>
    .error-page { text-align: center; padding: 4rem 0; }
    .error-code { font-size: 6rem; color: #0066cc; margin-bottom: 1rem; }
    .error-message { font-size: 1.5rem; color: #666; margin-bottom: 2rem; }
    .btn { display: inline-block; padding: 0.75rem 1.5rem; background: #0066cc; color: #fff; text-decoration: none; border-radius: 4px; }
    .btn:hover { background: #0052a3; }
</style>

<div class="error-page">
    <h1 class="error-code">404</h1>
    <p class="error-message"><?=$this->e($message ?? 'Page not found')?></p>
    <a href="/" class="btn">Go Home</a>
</div>
