# Content for Google Docs

These files contain the current page copy, rather than authoring instructions. About, Writing, and Coaching are excluded.

| Markdown file | Google Doc name | Page path |
| --- | --- | --- |
| index.md | index | / |
| work.md | work | /work |
| nav.md | nav | /nav |
| footer.md | footer | /footer |

Use these files as the source for updating your Google Docs. The Markdown preserves headings, paragraphs, lists, links, image references, and metadata. Relative links point to production paths, not local `/drafts/` URLs.

## Preserve the Profile block

Markdown page copy alone does not encode the two-column Profile block. When updating existing authored Docs, keep the Profile table and replace its cell contents. For new Docs, build the table using the matching guide:

- [Homepage structure](../homepage-authoring.md)
- [Professional Experience structure](../professional-experience-authoring.md)

On the homepage, the name and two introductory paragraphs belong in the left cell of the first content row; the portrait belongs in the right cell. The Professional Experience heading and its description/link form the second content row.

On Professional Experience, the H1 and introductory paragraphs belong in the merged first content row; each section or employer and its details occupy the following two-column rows. Keep the Metadata table outside the Profile table. Set Theme to personal.

Insert actual images where the Markdown references them; a typed Markdown image reference is not an authored image. The source portrait is `images/david-strong-avatar.jpg`, and the logo is `icons/ds-monogram.svg`. Preserve their alt text and the logo’s link to `/`.

For nav, keep the logo in its own section and Professional Experience in a bulleted list in the second section. The `---` line marks the section separation. Footer is a single paragraph.

These files have not been uploaded to Google Drive or published.
