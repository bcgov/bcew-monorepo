# CHEFS Embed Plugin

The plugin provides the `bcew-chefs-embed/chefs-form` gutenberg block (`/chefs`). It stores the CHEFS Form ID and optional confirmation message in the block content. Authors can enter either the Form ID or its share URL; the block saves only the normalized Form ID.

## Before you Begin


Access to the CHEFS service <https://submit.digital.gov.bc.ca/>, and manage your form

A Form ID from your form, which can be accessed by clicking on the blue share button (top right)

### Form Requirements (Manage Form)

- Form Settings - Form Access to be set to `Public (anonymous)`
- Web Component - Allowed origins need to be set to both your staging/test and production url, this is the main domain only

```text
# Works
https://test.vanity.blog.gov.bc.ca

# Doesn't Work
https://test.vanity.blog.gov.bc.ca/mysite
```

- Form Design History - Form must be published



## Add a CHEFS form block to a page or post

1. Open the page or post in the block editor, by searching for `Chefs` or typing `/chefs`.
2. In the block sidebar, enter the CHEFS Form ID or share URL. The block saves the normalized Form ID and displays a read-only preview.
3. Optionally enter a plain text confirmation message which is shown after a successful submission. If it is empty, the block shows a generic success message of `Your form has been submitted successfully`
4. Publish or update the page.



Plugin block reference for blocks provided by `bcew-chefs-embed`.

## Blocks

The CHEFS Form block embeds a published, public BC Government CHEFS form. In the editor, authors enter a Form ID or share URL and can preview the form. The block saves the normalized Form ID and loads the CHEFS form viewer web component on the published page.

### Why this block is different from a typical WordPress custom block

- It depends on the external CHEFS service and its form viewer web component.
- The saved block markup contains the viewer element, Form ID, and CHEFS base URL; the browser loads the versioned viewer script at runtime.


## Local Development environment

Run all of the following commands from the monorepo root:

- To start your local WordPress development environment
 
    ```shell
    pnpm install
    npx nx run bcew-chefs-embed:wp-env-start
    ```

- To Build assets if blocks do not appear in the inserter: `npx nx run bcew-chefs-embed:build`
- To Stop the local environment: `npx nx run bcew-chefs-embed:wp-env-stop`
- To Reset the local WordPress instance: `npx nx run bcew-chefs-embed:wp-env-clean`


## Where to learn more

### User Docs

Admin-focused setup and content authoring guidance is available in [User Docs](./user-docs).

### Developer Docs

A work-in-progress developer guide is available in [Developer Docs](./developer-docs).
