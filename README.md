# David Strong

Personal website built with AEM Edge Delivery Services. The active site contains a concise homepage and a Professional Experience page, using a warm neutral background, navy navigation and footer, a DS monogram, and an illustrated portrait. About, Writing, and Coaching are preserved as local drafts but hidden from navigation and the homepage.

## Local development

```sh
npm ci
aem up --no-open --forward-browser-logs --html-folder drafts
```

Open http://localhost:3000/drafts/ for the self-contained draft homepage and http://localhost:3000/drafts/work for Professional Experience. An existing local `content/` folder can override CMS content at root URLs; use the `/drafts/` URLs for these examples.

To test real Google Docs content, run `aem up` from a checkout without a local `content/` folder. It uses local code with content previewed through AEM.

```sh
npm run lint
```

## Authoring

Google Drive is configured in `fstab.yaml`. The homepage, `work`, `nav`, and `footer` documents have been updated with native AEM-authorable content. Both page documents use a Profile table and `Theme: personal` metadata. Code changes and content preview/publishing are separate operations.

- [Homepage authoring guide](docs/homepage-authoring.md)
- [Professional Experience authoring guide](docs/professional-experience-authoring.md)
- [Content-only Markdown](docs/google-docs-content/README.md)
- [Design history and block variants](docs/field-notes-authoring.md)

The résumé uses supplied career details. The hidden About and Writing drafts retain placeholder copy. Generated sample thumbnails are documented in [writing-thumbnails.md](docs/writing-thumbnails.md).

## Environments

- Preview: https://main--davidjstrong--dstrong23.aem.page/
- Live: https://main--davidjstrong--dstrong23.aem.live/

The AEM core library in `scripts/aem.js` is unchanged. There is no application framework or build step. Fonts and draft images are served locally, and font redistribution licenses are included in `fonts/`.
