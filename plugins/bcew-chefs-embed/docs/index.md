# CHEFS Embed - User Guides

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

