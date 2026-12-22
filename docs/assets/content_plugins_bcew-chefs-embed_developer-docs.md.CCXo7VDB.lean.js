import{St as e,at as t,it as n,n as r,st as i,vt as a}from"./chunks/framework.JjkPW88F.js";var o=JSON.parse(`{"title":"CHEFS Embed - Developer","description":"","frontmatter":{},"headers":[],"relativePath":"content/plugins/bcew-chefs-embed/developer-docs.md","filePath":"content/plugins/bcew-chefs-embed/developer-docs.md"}`),s={name:`content/plugins/bcew-chefs-embed/developer-docs.md`};function c(r,o,s,c,l,u){let d=e(`MermaidDiagram`);return a(),n(`div`,null,[o[0]||=t("",12),i(d,{code:`sequenceDiagram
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
`}),o[1]||=t("",10)])}var l=r(s,[[`render`,c]]);export{o as __pageData,l as default};