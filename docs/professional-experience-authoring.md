# Professional Experience: content authoring guide

This guide matches the current local page in `drafts/work.html`.

## Document and page metadata

Create a Google Doc named **work** in the content folder configured by `fstab.yaml`. Its site path should be **/work**. Verify that path in AEM preview.

At the end of the document, outside the Profile table, add a two-column **Metadata** table. Merge its first row and type `Metadata`, then add:

| Property | Value |
| --- | --- |
| Title | Professional Experience — David Strong |
| Description | David Strong’s professional experience, engineering leadership, selected accomplishments, and education. |
| Theme | personal |

Do not copy the draft’s `nav` and `footer` metadata values (`/drafts/nav` and `/drafts/footer`). Omit these properties to use `/nav` and `/footer` automatically. The document title and metadata title are separate from the visible Heading 1.

## Build the AEM block in Google Docs

Create an actual table in the Google Doc; these Markdown instructions are not an import file. The table has two columns. Merge the two cells of its first row and type `Profile` in that merged cell. This names the block; it is not a page heading. Every content row described below belongs inside that same table.

Use the Google Docs paragraph styles **Heading 1**, **Heading 2**, and **Heading 3** where indicated. Keep paragraphs as separate paragraphs within the same cell. Use actual bulleted lists and hyperlinks. Do not type the bold formatting labels from this guide into the document. Keep one Heading 1 per page. Do not include the local HTML document shell, scripts, CSS, or `/drafts/` paths.

## Table layout

The Profile table has **12 total rows**, including its merged block-name row. Merge the two cells of the first content row too: the introduction is text-only. Keep two separate cells in every later row: a section label or employer and dates on the left, and details on the right.

The displayed page name is Professional Experience; the URL remains `/work`. No portrait is needed here.

## Exact content by row

The row numbers below count content rows only; they exclude the merged `Profile` block-name row.

### Content row 1

**Merged cell**

**Heading 1:** Professional Experience

I’m a software engineering leader with more than 20 years of experience building teams and web platforms. At Adobe, I lead engineering for experiences across adobe.com, working with teams behind Acrobat, Photoshop, Express, Firefly, and Creative Cloud.

My work brings together engineering leadership, platform strategy, and developer experience. I enjoy helping teams take ownership of their work, develop their skills, and find practical ways to use AI.

### Content row 2

**Left cell**

**Heading 2:** Résumé

**Right cell**

Engineering leadership, web platforms, and developer experience.

[LinkedIn profile](https://www.linkedin.com/in/djstrong/)

### Content row 3

**Left cell**

**Heading 3:** Adobe

2021–present

**Right cell**

**Heading 3:** Senior Manager, Software Development

Lead engineering for the Unity platform, supporting shared experiences across Acrobat, Photoshop, Express, Firefly, and Creative Cloud.

- Founded and scaled the Unity Platform Engineering organization, establishing its technical direction, delivery practices, and team structure.
- Led engineering delivery of the AI Resume Builder, bringing Acrobat and Express into a single customer workflow.
- Delivered Unity experiences that increased Photoshop mobile web orders by 140%.
- Reduced platform errors by 76% and page weight by 40%, alongside improvements to performance, reliability, and automated testing.
- Mentored engineers and emerging leaders, introduced AI-assisted development practices, and organized adobe.com’s first AI hackathon.

### Content row 4

**Left cell**

**Heading 3:** Adobe

2019–2021

**Right cell**

**Heading 3:** Web Development Manager

Established the North American Creative Cloud engineering team. Led AWS migrations, accessibility improvements, and web platform modernization across acquired brands including Marketo, Magento, and Workfront.

### Content row 5

**Left cell**

**Heading 3:** Marketo

Nov. 2018–Jan. 2019

**Right cell**

**Heading 3:** Web Development Manager

### Content row 6

**Left cell**

**Heading 3:** Essex Property Trust

Apr. 2014–Aug. 2018

**Right cell**

**Heading 3:** Senior Manager, IT Web Development

### Content row 7

**Left cell**

**Heading 3:** BRE Properties

Oct. 2006–Apr. 2014

**Right cell**

**Heading 3:** Director, Web Services

### Content row 8

**Left cell**

**Heading 3:** Safeway

Aug. 2003–Oct. 2006

**Right cell**

**Heading 3:** Web Systems Administrator

### Content row 9

**Left cell**

**Heading 3:** Earlier leadership

**Right cell**

Across earlier roles, built teams supporting customer and employee platforms, managed a $2 million annual engineering budget and vendor partnerships, and led Agile, DevOps, cloud, and digital modernization programs.

### Content row 10

**Left cell**

**Heading 3:** Areas of focus

**Right cell**

Engineering leadership · Organizational design · Platform engineering · Developer experience · AI-assisted development · Web performance · Cloud modernization

### Content row 11

**Left cell**

**Heading 3:** Education

**Right cell**

Bachelor of Arts / California State University, Sacramento

## Résumé-specific details

Keep the employment dates and accomplishments as written. Earlier leadership achievements are grouped because the supplied résumés did not assign each one to a particular employer. No degree subject or graduation year was supplied; do not invent either. The source résumés’ personal contact details are not part of this page.

If linking directly to the résumé section, inspect the rendered Heading 2 anchor in AEM preview: the local draft explicitly uses `resume`, but authored heading IDs may differ. Use the actual generated ID rather than assuming `/work#resume`.

## Shared navigation and footer

Author these as separate documents in the same mounted content folder:

- **nav** → `/nav`: first section contains the DS logo, linked to `/`, with alt text **David Strong — home**. Use the existing `/icons/ds-monogram.svg` asset (insert it as an image; the logo SVG is in the code repository). Second section contains a one-item bulleted list: **Professional Experience**, linked to `/work`. Separate the two sections using an AEM section break: a paragraph containing only `---` outside any table.
- **footer** → `/footer`: three paragraphs: **David Strong**, **LinkedIn** linked to `https://www.linkedin.com/in/djstrong/`, and **davidjstrong.com** linked to `https://davidjstrong.com/`. Keep these outside any table; the footer lays them out responsively.

About, Writing, and Coaching are currently hidden. Do not add their navigation links or homepage rows yet. The navy background and cream text come from the code; do not manually color the authored content.

## Preview and verify

Preview this document and the `nav` and `footer` documents with AEM. View the page with the feature-branch code containing the Profile block and personal theme. Check the heading hierarchy, paragraph spacing, logo link, and Professional Experience link before publishing. The local implementation has not updated Drive or published content.
