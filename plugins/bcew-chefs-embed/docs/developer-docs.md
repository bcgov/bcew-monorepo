# CHEFS Embed - Developer

Embed BC Government Common Hosted Form Service (CHEFS) forms into WordPress pages and posts.

## User Guides

See [CHEFS Plugin User Guides](https://bcgov.github.io/bcew-monorepo/docs/content/plugins/bcew-chefs-embed/)


## Development

For all development setup, and configurations that is not specific to this plugin please see [developer documentation](https://bcgov.github.io/bcew-monorepo/docs/developer)


## Block architecture


### chefs-form/block.json

<<< @../plugins/bcew-chefs-embed/src/chefs-form/block.json{json}


The editor accepts a Form ID or a CHEFS share URL and stores the normalized Form ID. The confirmation message is plain text.

## Data flow

The block saves the CHEFS viewer element and its public Form ID in the post
content. The browser loads the versioned viewer script with a Subresource
Integrity (SRI) hash pinned in the plugin, and the viewer then loads the
published Public form.

```mermaid
sequenceDiagram
    actor Editor as User with edit_posts
    actor Visitor as Public visitor
    participant WP as WordPress block
    participant Viewer as CHEFS viewer script
    participant CHEFS as CHEFS

    Editor->>WP: Enter Form ID or share URL
    WP-->>Editor: Show read-only viewer preview
    Editor->>WP: Save normalized Form ID and confirmation

    Visitor->>WP: Request public page over HTTPS
    WP-->>Visitor: Saved viewer element with Form ID
    Visitor->>Viewer: Load versioned viewer script with pinned integrity hash
    Note over Visitor,Viewer: Browser blocks the script if the hash does not match
    Viewer->>CHEFS: Load published Public form
    CHEFS-->>Viewer: Form
    Viewer-->>Visitor: Display form and submission result
```

## Editor flow

1. `src/chefs-form/edit.js` accepts a Form ID or share URL, extracts the `f` value when present, and normalizes a valid UUID to lowercase.
2. The normalized Form ID is saved as the `formId` block attribute. Invalid input is reported without replacing a previously saved Form ID.
3. The optional plain-text confirmation is saved as `confirmationMessage`.
4. `src/chefs-form/components/chefs-form-preview.js` loads the CHEFS viewer in read-only mode for the editor preview.
5. `src/chefs-form/utils/ensure-chefs-form-viewer.js` loads the versioned viewer script once for the configured CHEFS base URL, with Subresource Integrity (SRI). 


## Frontend flow

`src/chefs-form/save.js` saves the block wrapper and, when a Form ID is set, a `chefs-form-viewer` element with the Form ID and CHEFS base URL. It also saves the optional confirmation message on the wrapper.

`src/chefs-form/view.js` runs in the browser after the page loads. For each block, it:

1. Loads the viewer script with SRI if the custom element is not already defined. If the script fails or does not match its hash, the block shows a load error.
2. Calls the viewer's `load()` method when available.
3. On `formio:submitDone`, replaces the viewer with the configured confirmation, or a generic success message when no custom confirmation is set.
4. On `formio:error` or a viewer load failure, displays an accessible error and keeps the viewer available when possible.



## Resources

- [Subresource Integrity (SRI)](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity)
- [CHEFS Web Component](https://developer.gov.bc.ca/docs/default/component/chefs-techdocs/Capabilities/Integrations/Embedding-Webcomponent/)
- [Web Component Releases](https://github.com/bcgov/common-hosted-form-service/tree/main/app/embed/releases)

### Testing SRI Integrity

```bash
# Example 
echo "sha384-$(curl -fsSL "https://submit.digital.gov.bc.ca/app/embed/1.1.0/chefs-form-viewer.min.js" | openssl dgst -sha384 -binary | openssl base64 -A)"
# Returns sha384-+6FmjrHF3mEyXMMxnTTRobn8DMijGxjPqqAnUsJ5hxfcUCXLmHYPE53T76mYHYc1 as indicated in https://submit.digital.gov.bc.ca/app/embed/1.1.0/integrity.json
```
