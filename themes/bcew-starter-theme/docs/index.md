# BCEW Starter Theme - User Guides

The BCEW Starter Theme is a WordPress block theme for building BC Government
websites. It provides page layouts, site navigation, a search control, and
Government of B.C. design-system styling. Site content is managed in the
WordPress editor; the theme supplies the layouts and shared site regions.

## Editing the home page

The front page template displays the site header, a hero area, the page content,
and the footer. The hero is a Cover block with a content-only template lock to
preserve its layout.

1. In the WordPress dashboard, open **Pages** and edit the page assigned as the
   site’s front page.
2. Edit the hero heading; the theme marks this as required editorial content.
3. Add or update the short description (the placeholder recommends fewer than
   160 characters) and the call-to-action button if needed.
4. Edit the page content below the hero and save or publish the page.

If the expected page is not being used as the front page, check the site’s
**Settings > Reading** configuration.

## Choosing a page layout

When editing a page, use the **Template** setting in the page settings sidebar
to select a layout:

- **Default template** displays the page title in a full-width banner above the
  page content.
- **Pages Secondary** displays the title, a separator, and the page content in
  a constrained layout.
- **Pages Wide** displays the page content without the default title banner,
  for pages that need a wider layout.

The front page uses its own template. Changing a page’s template does not
change the theme’s shared header or footer.

## Managing navigation and shared site regions

Open **Appearance > Editor** to update the site’s Navigation blocks and
template parts. The header includes the Government of B.C. logo, a Search
block, the primary navigation, and a breadcrumb region. The footer includes a
territorial acknowledgement, contact/help text, a “More info” navigation area,
and a copyright line.

The copyright year updates automatically. The Government of B.C. logo image
and some default footer text and links come from the theme; ask a developer to
change those theme defaults rather than replacing them with an unrelated
identity.

Breadcrumbs are supplied by the BCEW plugin. If the breadcrumb region is empty,
ask your site administrator to confirm that the **BCEW plugin** is active.

## Posts, archives, and search

Create and edit news or other articles under **Posts**. The posts index is
headed “News.” The theme’s listing layout shows up to five posts per page with
a linked title, publication date, category, and excerpt, followed by
pagination. Archive and search pages use the same listing layout, with a
heading describing the current archive or search.

Use descriptive post titles, excerpts, and categories so readers can understand
search and archive results. The theme’s search control is in the site header.

## Writing accessible content

- Use headings in a logical order and do not choose a heading level just for its
  appearance.
- Write descriptive link text and provide meaningful alternative text for
  informative images.
- Keep page titles and calls to action concise and specific.

For source structure, local development, and theme extension guidance, see the
[developer documentation](./developer-docs.md).
