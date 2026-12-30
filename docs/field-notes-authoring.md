# Current homepage: simple profile

The current `drafts/index.html` uses the `personal` theme and a `Profile` block. The earlier Field Notes implementation remains available but is no longer used on the homepage.

Create a two-column table named **Profile**. The first content row contains the H1 (David Strong) and introductory paragraphs in the first cell, and an optional portrait in the second cell. Each later row contains an H2 in the first cell and a short description in the second cell. Add or remove topic rows as needed.

Use the `personal` theme in page metadata. Keep the homepage concise; detailed articles and project descriptions belong on separate pages once they exist. The current draft uses anchor IDs `about`, `projects`, `writing`, and `sports` for navigation.

The local draft points nav and footer metadata at `/drafts/nav` and `/drafts/footer`. On the authored homepage, use `/nav` and `/footer`, and replace `/drafts/` navigation URLs with `/`.

The public site still requires the authored Google Drive content to be updated and previewed, and code to be deployed through a feature branch and reviewed PR.

---

## Earlier Field Notes design reference

# Field Notes authoring

The homepage source is `drafts/index.html`. Each direct child of `<main>` is a section. Its block uses ordinary AEM table rows and cells. In Google Docs, make a table with the block name as the first, merged row, then add the rows listed below. Headings, emphasis, paragraphs, links, and images remain authored content. Do not copy decorated DOM or mockup HTML into Drive.

Set page metadata `Theme` to `field-notes`. This removes the default section gutters for this layout. Keep one H1 per page; H2 identifies a section and H3 identifies an article or project. Italicize the words to display in the contrasting serif font.

| Block table heading | Content rows after the heading |
| --- | --- |
| Field Notes (intro) | Row 1: eyebrow / H1. Row 2: portrait / caption / optional badge. Row 3: reflective statement / introduction. Use line breaks in the H1; the last line receives the warm accent. |
| Field Notes (values) | One row with a cell per value. Values wrap on narrow screens. |
| Field Notes (journal) | Row 1: eyebrow + H2 / optional section description. Subsequent rows: one article per row, containing eyebrow, H3, description, and optional link or sample label. First article is featured; any number of additional articles is supported. |
| Field Notes (sports) | Row 1: one cell with eyebrow, H2, description, and optional links. Row 2: photo (or an explicit placeholder) / caption and resource notes. |
| Field Notes (projects) | Row 1: eyebrow + H2. Subsequent rows: project eyebrow + H3 / project description and optional link. Numbering is automatic. |
| Field Notes (about) | One row: eyebrow + H2 / biography and optional résumé link. |
| Field Notes (closing) | One row: H2 / italic sign-off. |

Optional cells may be omitted. Extra article/project rows are retained. Images need meaningful alt text and intrinsic dimensions. The intro portrait loads eagerly; other block images load lazily. Replace the coaching placeholder with an authored image when available. Add actual article and résumé links only after those destinations exist.

## Navigation and anchors

The local homepage uses `#about`, `#projects`, `#writing`, and `#sports` on its H2 headings. Ensure the same heading IDs exist in the authored preview, and point navigation to the matching paths and anchors. If Drive generates different IDs from heading text, adjust nav links to those generated IDs (or author equivalent anchor targets). Navigation is loaded from `/nav` and footer content from `/footer` by default.

The local draft overrides `nav` and `footer` metadata to `/drafts/nav` and `/drafts/footer`. Do not transfer these two local overrides to the production homepage. Use the default authored fragments or production metadata paths. The draft nav's `/drafts/` links should become `/` links in Drive.

## Publish the design

1. Create or update the homepage, navigation, and footer in the configured Google Drive folder using the block structures above. Preview them through AEM.
2. Push code to a feature branch and verify the authored page on that branch’s AEM preview. Run lint and a PageSpeed check there before opening a PR.
3. Include the working feature-preview page URL in the PR. Have a human review and merge it; publish content through the normal AEM authoring workflow.

The implementation has not modified Drive content or published the site. `content/`, `package.json`, and `package-lock.json` contained pre-existing local changes and were preserved.

## About page and navigation logo

`drafts/about.html` uses the same `personal` theme and a `Profile (biography)` block. Its rows follow the Profile structure above. The biography variant keeps the portrait square for longer text. Use H2 for the résumé section and H3 for its subsections; the résumé anchor is `resume`.

The navigation brand is an authored image link using `/icons/ds-monogram.svg`, with alt text “David Strong — home”. Keep the image linked to the homepage. About now links to `/drafts/about` locally; use `/about` in the authored production navigation. The rest of the navigation still points to homepage anchors.

The résumé was populated from David_Strong_Resume.docx and David_Strong_Anthropic_Final_Resume_Draft.pages supplied by David. The Pages version provides earlier employment dates and education absent from the Word draft. Selected Adobe accomplishments appear in both. Earlier achievements are grouped because the source does not attribute each to a specific employer. No degree subject or graduation year was supplied; neither is inferred. Personal contact details are omitted from the web page.


## Separate bio and Work pages

The current About page (`drafts/about.html`) is a single text-only Profile block with an H1 and three Lorem Ipsum paragraphs awaiting a personal biography. Résumé content is now in `drafts/work.html`, including the sourced employment history, accomplishments, and education. Work uses the same `personal` theme and Profile block. A text-only introduction automatically spans the content width.

Navigation points About to `/drafts/about` and Work to `/drafts/work` locally. Use `/about` and `/work` in production authoring. Homepage links also distinguish the biography from experience and résumé. Earlier About-page descriptions above refer to the previous combined layout.


## Writing page

`drafts/writing.html` uses the `personal` theme and a Profile block: the first row is the H1 and introduction; each later row has a category in the first cell and an H2 article title, short description, and placeholder status in the second. Article placeholders are not links until actual articles exist. Navigation and the homepage link to `/drafts/writing` locally; use `/writing` in production.


## Paused sections

Writing and Coaching are temporarily commented out in `drafts/index.html` and `drafts/nav.plain.html` until content is ready. To restore them, remove the corresponding HTML comment delimiters. The Writing page, thumbnails, and styling are preserved.


## About paused; Professional Experience label

About is also temporarily commented out in the navigation and homepage link; its page remains preserved. Work is now labeled **Professional Experience** in navigation, the homepage section/link, and the destination page heading/title. The existing `/drafts/work` URL is retained. The homepage introduction and portrait remain visible.
