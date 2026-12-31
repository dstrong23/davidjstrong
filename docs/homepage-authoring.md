# Homepage: content authoring guide

This guide matches the current local page in `drafts/index.html`.

## Document and page metadata

Create a Google Doc named **index** in the content folder configured by `fstab.yaml`. Its site path should be **/**. Verify that path in AEM preview.

At the end of the document, outside the Profile table, add a two-column **Metadata** table. Merge its first row and type `Metadata`, then add:

| Property | Value |
| --- | --- |
| Title | David Strong |
| Description | David Strong is a software engineering leader at Adobe and a coach. Notes on technology, leadership, and helping people grow. |
| Theme | personal |

Do not copy the draft’s `nav` and `footer` metadata values (`/drafts/nav` and `/drafts/footer`). Omit these properties to use `/nav` and `/footer` automatically. The document title and metadata title are separate from the visible Heading 1.

## Build the AEM block in Google Docs

Create an actual table in the Google Doc; these Markdown instructions are not an import file. The table has two columns. Merge the two cells of its first row and type `Profile` in that merged cell. This names the block; it is not a page heading. Every content row described below belongs inside that same table.

Use the Google Docs paragraph styles **Heading 1**, **Heading 2**, and **Heading 3** where indicated. Keep paragraphs as separate paragraphs within the same cell. Use actual bulleted lists and hyperlinks. Do not type the bold formatting labels from this guide into the document. Keep one Heading 1 per page. Do not include the local HTML document shell, scripts, CSS, or `/drafts/` paths.

## Table layout

The Profile table has **three total rows**: the merged block-name row, an introduction row with two cells, and a Professional Experience row with two cells. Keep the introduction and portrait in the same row; the code matches their desktop heights and stacks them on mobile.

## Exact content by row

The row numbers below count content rows only; they exclude the merged `Profile` block-name row.

### Content row 1

**Left cell**

**Heading 1:** David Strong

I’m a software engineering leader at Adobe, where I manage web development for adobe.com and explore how AI can improve the way we work.

Outside work, I coach football, baseball, and softball. I enjoy teaching, learning something new, and helping people reach their goals.

**Right cell**

Insert the portrait image from `images/david-strong-avatar.jpg` as an inline image. Set its alt text to **Illustrated portrait of David Strong**. Do not type an image URL as body text.

### Content row 2

**Left cell**

**Heading 2:** Professional Experience

**Right cell**

Engineering leadership, web development, and AI. I’m also working on personal AI projects for baseball and softball.

[View professional experience](/work)

## Homepage-specific details

The Professional Experience link must point to `/work` on the authored site, not `/drafts/work`. Insert the actual portrait asset (512 × 512 source); the block provides its crop and display size. Do not add the paused About link or Writing/Coaching content rows. HTML comments in the local draft are implementation notes, not content to author.

## Shared navigation and footer

Author these as separate documents in the same mounted content folder:

- **nav** → `/nav`: first section contains the DS logo, linked to `/`, with alt text **David Strong — home**. Use the existing `/icons/ds-monogram.svg` asset (insert it as an image; the logo SVG is in the code repository). Second section contains a one-item bulleted list: **Professional Experience**, linked to `/work`. Separate the two sections using an AEM section break: a paragraph containing only `---` outside any table.
- **footer** → `/footer`: three paragraphs: **David Strong**, **LinkedIn** linked to `https://www.linkedin.com/in/djstrong/`, and **davidjstrong.com** linked to `https://davidjstrong.com/`. Keep these outside any table; the footer lays them out responsively.

About, Writing, and Coaching are currently hidden. Do not add their navigation links or homepage rows yet. The navy background and cream text come from the code; do not manually color the authored content.

## Preview and verify

Preview this document and the `nav` and `footer` documents with AEM. View the page with the feature-branch code containing the Profile block and personal theme. Check the heading hierarchy, paragraph spacing, logo link, and Professional Experience link before publishing. The local implementation has not updated Drive or published content.
