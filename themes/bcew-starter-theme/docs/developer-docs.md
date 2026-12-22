# BCEW Starter Theme - Developer Documentation

## Overview

`bcew-starter-theme` is a WordPress block theme. Its block templates and
template parts define the page structure, `theme.json` supplies editor
settings and design-system styles, and a small PHP setup class enqueues the
compiled assets and registers a dynamic query-item block.

The theme is configured for WordPress 6.7.2 and PHP 7.4 in its local
`wp-env` setup. It relies on the BCEW plugin for the Design System breadcrumb
block and on the BC Sans and BC Government design-token packages for styles.

## Theme structure

- `templates/` contains the front-page, page, post, archive, search, index,
  404, and custom page templates.
- `parts/` contains reusable header, footer, navigation, hero, pagination,
  query-loop, and query-item layouts.
- `patterns/` contains PHP-registered patterns for the BC Government logo,
  breadcrumb, and copyright, as well as an example content pattern.
- `theme.json` defines the **Pages Secondary** and **Pages Wide** custom
  templates, header and footer template parts, design tokens, content widths,
  and supported editor controls.
- `src/Setup.php` enqueues `dist/index.css` in the editor and on the front end
  and registers the `dist/query-template` block.
- `src/index.js` imports BC Sans and the theme SCSS. `src/styles/index.scss`
  imports the prefixed BC Government design-token variables.
- `assets/images/` contains theme image assets, including the Government of
  B.C. logo used by the logo pattern.
- `dist/` contains generated build output. Edit source files, not generated
  files in `dist/`.

## Template and content behavior

- `templates/front-page.html` composes the header, `hero-image` part, front-page
  content, and footer. The hero Cover block is content-only locked; its
  structure and styling are intended to remain consistent while its content
  is edited.
- `templates/page.html` renders the page title in a primary-colour banner.
  `templates/secondary.html` and `templates/wide-page.html` implement the two
  selectable custom page layouts.
- `templates/singular.html` renders a post title, date, category, and content.
- `templates/index.html`, `templates/archive.html`, and
  `templates/search.html` use the shared query-loop part. The query loop is
  configured for five posts per page and includes pagination.
- `parts/query-template.html` renders a linked title, date, category, and
  excerpt. `parts/query-template-page.html` is the page-specific variant.
- `templates/404.html` provides the not-found message and links back to home
  and search.

The query loop uses the theme’s `bcew-starter-theme/query-template` dynamic
block. Its render callback selects `parts/query-template-{post_type}.html`
when a matching template part exists, then falls back to
`parts/query-template.html`. The default loop is for posts; the page variant
is used when the block receives a page post-type context. Keep the query-item
block inside the query loop so it receives the post context.

## Shared regions and integrations

The header is composed from `parts/top-header-row.html`,
`parts/navigation.html`, and `parts/breadcrumb.html`. The top row places the
logo pattern and search block; the navigation part contains the primary
Navigation block. The breadcrumb PHP pattern renders the
`design-system-wordpress-plugin/breadcrumb` block only when
`bcew-plugin/bcew-plugin.php` is active. The theme can therefore render
without a breadcrumb, but the breadcrumb requires that plugin.

The footer composes the territorial acknowledgement, logo, help text, “More
info” navigation, and copyright pattern. The copyright pattern calculates the
current year using the WordPress site timezone. The logo pattern resolves
`assets/images/bcid_h_rgb_pos.png` with `get_template_directory_uri()` and
links it to the site home page.


## Validation

The theme’s screenshot suite uses the shared stylebook Playwright tests:

```sh
pnpm nx run bcew-starter-theme:test-screenshot
```

This target starts the configured test environment and uses the repository’s
Playwright Docker service. Startup follows the `.wp-env.json` reset behavior;
do not run it against an environment containing data you need to keep.

## Extending the theme

- Change template structure in `templates/` and reusable site regions in
  `parts/`. Keep custom template names and titles in `theme.json` consistent
  with their matching files.
- Change global block settings, spacing presets, typography, and colors in
  `theme.json`. Prefer the supplied BC Government design tokens over literal
  brand values.
- Change compiled styles in `src/styles/index.scss` and JavaScript entry points
  under `src/`, then rebuild. Do not edit `dist/` directly.
- Change PHP setup or the query-template rendering behavior in `src/Setup.php`
  or `src/query-template/render.php`. PHP classes are autoloaded through
  Composer as configured in `composer.json`.
- Keep PHP-rendered patterns in `patterns/` when they need runtime values such
  as the site URL or current year. Escape dynamic values before output.
- If changing the header breadcrumb, retain the plugin check unless the theme
  is also being changed to provide that block itself.
