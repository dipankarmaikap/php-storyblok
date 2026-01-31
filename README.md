# PHP Storyblok

Simple PHP project using [storyblok/php-content-api-client](https://github.com/storyblok/php-content-api-client) to fetch content from Storyblok CMS.

## Structure

```
├── index.php          # Main entry point with catch-all route
├── middleware.php     # Simple middleware with next() pattern
├── composer.json      # Dependencies
└── public/
    ├── index.html     # Hello World HTML
    └── app.js         # Hello World JS
```

## Setup

1. Install dependencies: `composer install`
2. Set your Storyblok token in `index.php`
3. Run: `php -S localhost:8000`
4. You can also run https like `local-ssl-proxy --source 8443 --target 8000` (You have to have `local-ssl-proxy` installed globally)

## Usage

- Visit `http://localhost:8000/any-slug` to fetch Storyblok content as JSON
- Static files are in `/public`

Replace placeholders and add your Storyblok API key as needed.
