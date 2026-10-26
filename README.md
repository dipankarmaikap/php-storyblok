# PHP Storyblok

Simple PHP project using [storyblok/php-content-api-client](https://github.com/storyblok/php-content-api-client) to fetch and render content from Storyblok CMS, with [Plates](https://platesphp.com/) templates and Storyblok's Visual Editor (live preview + click-to-edit) support.

## Structure

```
├── index.php                          # Catch-all route: fetches the story, renders layout + components
├── composer.json                      # PHP dependencies (storyblok/php-content-api-client, league/plates)
├── package.json                       # JS dependencies + build scripts (bun)
├── src/
│   ├── Storyblok.php                  # StoryblokComponent() dispatcher + template engine bootstrap
│   ├── Preview.php                    # Parses the Visual Editor's preview POST payload
│   ├── StaticFiles.php                # Serves files from /public with the right content type
│   ├── DemoData.php                   # Sample server-side data (getUsers)
│   ├── Helpers/
│   │   └── StoryblokEditable.php      # Renders data-blok-c / data-blok-uid attrs for the Visual Editor
│   ├── app.ts                         # Live-preview entry point, wires up onStoryblokEditorEvent
│   └── storyblok-live-preview.ts      # Fetches re-rendered HTML and morphs it into the DOM
├── templates/
│   ├── layout.php                     # Base HTML layout (header/footer, server data script, app.js)
│   ├── 404.php                        # Not-found page
│   └── components/                    # One Plates template per Storyblok component
│       ├── page.php
│       ├── grid.php
│       └── feature.php
└── public/                            # Static files served as-is (built app.js lands here)
```

## Setup

1. Install PHP dependencies: `composer install`
2. Install JS dependencies: `bun install`
3. Set your Storyblok token as an environment variable: `export STORYBLOK_TOKEN=your_token` (see [Updating the Storyblok access token](#updating-the-storyblok-access-token))
4. Run: `STORYBLOK_TOKEN=your_token php -S localhost:8000`

## Usage

### Running the JS (live-preview script)

The live-preview client (`src/app.ts` + `src/storyblok-live-preview.ts`) is bundled with [bun](https://bun.sh) into `public/app.js`, which `templates/layout.php` loads via `<script src="/app.js">`.

- One-off build: `bun run build`
- Rebuild on every change while developing: `bun run watch`

Run one of these alongside `php -S localhost:8000` whenever you edit the `.ts` files, otherwise `public/app.js` stays stale.

### Running local dev over HTTPS

Storyblok's Visual Editor requires the preview URL to be served over HTTPS. The built-in PHP server only does HTTP, so proxy it with [`local-ssl-proxy`](https://www.npmjs.com/package/local-ssl-proxy):

1. Install it globally once: `npm install -g local-ssl-proxy`
2. Start the PHP server: `php -S localhost:8000`
3. In another terminal, start the proxy: `local-ssl-proxy --source 8443 --target 8000`
4. Use `https://localhost:8443` as the preview URL in your Storyblok space settings

### Updating the Storyblok access token

The token is read from the `STORYBLOK_TOKEN` environment variable in `index.php`:

```php
$client = new StoryblokClient(
    baseUri: 'https://api.storyblok.com',
    token: $storyblokToken,
);
```

Set it before starting the server, e.g. `STORYBLOK_TOKEN=your_token php -S localhost:8000`, or export it in your shell/`.env`. Get the token from Settings → Access Tokens in your Storyblok space — use the **preview** token for draft content, or a **public** token for published-only content.

### Rendering

- Visit `http://localhost:8000/any-slug` to render the matching Storyblok story through `templates/layout.php`
- Static files are served from `/public`
- `index.php` fetches the story by slug via `StoriesApi` and renders it inside `templates/layout.php`.
- `StoryblokComponent($blok)` (in `src/Storyblok.php`) looks up `templates/components/{blok.component}.php` and renders it, recursively, for nested bloks (e.g. `page` renders its `body`, `grid` renders its `columns`).
- Each component template reads `$blok` and outputs `StoryblokEditable::getAttributes($blok)` on its root element so the Visual Editor can highlight and select it.

### Visual Editor / live preview

- `index.php` detects Storyblok's preview POST payload (`getStoryblokPreviewData()` in `src/Preview.php`) and renders the posted draft content instead of fetching from the API.
- `src/app.ts` listens for editor events and triggers `src/storyblok-live-preview.ts`, which re-fetches the current page as HTML and morphs it into the DOM for instant updates without a full reload.
