# BCEW Plugin - User Guides

The BCEW Plugin provides reusable WordPress features for site navigation, accessibility, and content presentation.

## In-Page Navigation

Provides an automatic table of contents for Pages by collecting all H2 headings and presenting numbered jump links.

![In-Page Navigation example](./images/IN_PAGE_VIEW.png)

### When it appears

- Only on Page post type.
- Only if at least one H2 exists.
- Enabled per page via a toggle in the editor sidebar.

![In-page Navigation HOWTO](./images/IN_PAGE_NAV_ENABLE.gif)

### In-Page Navigation behavior

- Renders an aside containing numbered links to each section.
- Shows the optional page excerpt at the top, if set.
- Highlights the active section while scrolling (mobile emphasis).
- Smooth scroll on link click.

### Editor usage

1. Edit a Page.
2. Open the “In-page Navigation” panel in the document settings.
3. Toggle “Enable in-page navigation” on.
4. Update the Page.

![In-page Navigation HOWTO](./images/IN_PAGE_NAVIGATION_DEMO.gif)

### Responsive behavior

- Desktop (>768px): Expanded list always visible.
- Mobile (≤768px): Sticky bar; toggle button collapses/expands; current section emphasized; background lightens after scroll.

![In-page Navigation mobile view](./images/NAV_MOBILE_VIEW.gif)

### Excerpt

If the Page has an excerpt, it is shown at the top of the navigation for context.


## Notification Banner

Use this tool to enable a Notification Banner at the top of each page of your website. You can choose the text shown in the banner, as well as its background color. HTML markup is also valid if you want to control the format of the text.

The tool lives in:

- WordPress Admin → Design System → Notification Banner

Click Save Settings to apply changes, and see a preview below the Banner Preview label.

![Notification Banner HOWTO](./images/NOTIFICATION_BANNER_HOWTO.gif)

<!-- markdownlint-disable MD033 -->
### How the banner tool works

- Enable/Disable the banner using the radio buttons.
- The Banner Content textbox can accept plain text or HTML Markup, such as:
    - <strong>strong (bold)</strong>
    - <em>emphasis (italics)</em>
    - <u>underline (use with caution; can confuse links)</u>
    - <s>Strikethrough</s>
    - <mark>Highlighted text</mark>
    - <pre>preformatted text (preserves spaces and line breaks)</pre>
- Other specialized text markup: `<abbr>`, `<code>`, `<kbd>`, `<var>`, `<sup>`, and `<sub>`.
- List item markup: `<ul>`, `<ol>`, `<li>`, `<dl>`, `<dt>`, and `<dd>`.
- Quotations and citations: `<blockquote>`, `<q>`, and `<cite>`.
- Headings: `<H1>` through `<H6>`.
- Choose the background banner color using the color-coded background status colors:
     <span style="background-color:#f8bb47; color:black; padding: 3px">Warning</span>,
     <span style="background-color:#ce3e39; color:white; padding: 3px">Danger</span>,
     <span style="background-color:#42814a; color:white; padding: 3px">Success</span>, or
     <span style="background-color:#053662; color:white; padding: 3px">Info</span>.
- To hide the banner, simply click 'Disable' beside 'Enable Banner'.

### Notification Banner testing

1. Save Settings.
2. Verify the banner preview matches expectations.
3. Navigate to your homepage and hard-refresh your browser.
4. Verify the text and background color of the banner are correct.

![Show Notification Banner](./images/SHOW_NOTIFICATION_BANNER.gif)



## BreadCrumb Block

The BreadCrumb Block outputs a trail representing the current view (for example, Home / Parent / Child). It is especially useful for large sites with nested pages.

### When to use

Place the block near the top of templates or in a Header/Content template part to improve navigation clarity and orientation.

![Using Breadcrumbs](./images/BREADCRUMB_USAGE_DEMO.gif)

### Editing experience

In the Site Editor or content editor, the block shows the static example Home / Parent / Child. The current context and hierarchy appear only on the front end. The block has no breadcrumb-specific settings.

![Add a Breadcrumb Block](./images/ADD_BREADCRUMB_BLOCK.gif)

### Front-end behavior

For singular hierarchical content, the trail contains Home, intermediate ancestors, and the current item as plain text. For non-hierarchical singular content, the posts index, search results, archives, and 404 pages, it shows Home followed by the current context. Home and ancestors are links; the current item is not linked. The breadcrumb is not displayed on the front page.

### Usage examples

#### Add to a template

1. Appearance > Editor.
2. Open the relevant template or create a Template Part such as Header.
3. Insert “BreadCrumb” block below site header.
4. Save and view the template on the front end.

#### Quick demo hierarchy

Create three Pages:

- Grandparent (top level)
- Parent (set Parent to Grandparent)
- Child (set Parent to Parent)

View the Child page with the block placed in the Page template.

![Page Hierarchy](./images/PAGE_HIERARCHY.png)

### Accessibility

- Uses a navigation landmark with an accessible label.
- Each ancestor is a link; the current item is plain text.
- Keep link text concise; page title changes automatically propagate.


## Content Security Policy

There are no options to control which sources your WordPress site can load for scripts, styles, images, fonts, media, XHR/WebSocket connections, and frames. Tight CSP rules improve security and reduce the risk of cross-site scripting (XSS).

## Navigation Block

Add a site navigation menu to pages and posts. This block extends the WordPress core Navigation block with improved styling, submenu handling, and a mobile overlay menu.

Find it in:

- Block Inserter (+) → Design System → Navigation

After inserting the block, select a WordPress Menu in the block settings.

![Add the Navigation Block](./images/ADD_NAVIGATION_BLOCK.gif)

### Navigation Block behavior

- Uses your existing WordPress Menus:
    - Create or edit menus in WordPress Admin → Appearance → Menus.
    - In the block settings, choose which Menu to display.
- Enhanced styling for top-level items, nested submenus, editor preview, and mobile menu toggle.
- Responsive behavior:
    - Desktop: inline menu.
    - Mobile: optional full-screen overlay with a toggle.
    - Overlay behavior is controlled by Overlay Mode and the Mobile Breakpoint.

![Mobile navigation overlay](./images/MOBILE_OVERLAY_NAV_MENU.gif)

### Key settings

- Overlay Mode:
    - Always Overlay: Always show as an overlay with a toggle.
    - Mobile Overlay: Switch to overlay below the Mobile Breakpoint.
    - Never Overlay: Always show as a standard inline menu.
- Mobile Breakpoint:
    - Width at which Mobile Overlay activates (for Mobile Overlay mode).
    - Default: 768px.
    - Adjustable in the block settings.
- Visibility:
    - Show on Desktop: Visible at widths ≥ Mobile Breakpoint.
    - Show on Mobile: Visible at widths < Mobile Breakpoint.
    - If both are disabled, the menu still renders as a safety fallback to avoid hiding site navigation entirely.

![Navigation Block Settings](./images/NAV_BLOCK_SETTINGS.png)

### Submenus

- Desktop: Open on hover; close when the pointer leaves the submenu area.
- Mobile: Open/close via the arrow toggle next to the parent item.
- Nested submenus are positioned to remain within the viewport.
- Behavior mirrors the core Navigation block for keyboard and screen-reader support.

### Usage tips

- Keep mobile labels concise to prevent wrapping in the overlay.
- Manage structure in Appearance → Menus; items are not added in the block editor.
- Test across breakpoints to confirm overlay and visibility match expectations.

### Navigation Block testing

1. Add the Navigation block to a page or post.
2. In the settings panel, select a WordPress Menu.
3. Configure Overlay Mode, Mobile Breakpoint, and Visibility.
4. View the page and resize:
   - Above the breakpoint: confirm desktop menu and hover submenus.
   - Below the breakpoint: confirm mobile toggle, overlay, and tap-to-open submenus.
5. Confirm the current page is highlighted in the menu.

![Navigation Block HOWTO](./images/SHOW_NAVIGATION_BLOCK.gif)

### Navigation Block troubleshooting

- No menu appears:
    - Ensure a Menu is selected in the block settings.
    - Verify the selected Menu has items in Appearance → Menus.
- Overlay toggle not visible on mobile:
    - Set Overlay Mode to Mobile Overlay or Always Overlay.
    - Ensure Show on Mobile is enabled and the breakpoint is appropriate.
- Can’t hide the menu entirely: both visibility toggles off still render the block as a safety fallback.
