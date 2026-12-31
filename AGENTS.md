# Project instructions

This repository is migrating from AEM Edge Delivery Services to a standalone website on GitHub Pages at the owner's request. The production website source is now `site/`. The earlier EDS instructions apply only to the retained legacy implementation, not to new website development.

## Current site

- Plain HTML and CSS, no framework, build step, runtime CMS, or JavaScript requirement.
- Home: `site/index.html`; Professional Experience: `site/work/index.html`.
- Shared stylesheet and media: `site/assets/`.
- Deploy only `site/` through `.github/workflows/main.yaml`.
- Keep the simple navy and cream design, prominent name, portrait, DS monogram, and expanding navy footer.
- About, Writing, and Coaching remain unpublished until requested.

## Working practices

- Run `npm run dev` for a local static server on port 3002.
- Use relative page and asset links; support both `/davidjstrong/` and custom-domain hosting.
- Header and footer are authored in each HTML page; keep shared markup consistent.
- Use semantic HTML, accessible link labels, alt text, and one H1 per page.
- Use mobile-first CSS and check desktop, narrow mobile, and tall-screen layouts.
- Run `npm ci` and `npm run lint` before committing. Check internal links and assets.
- Use feature branches and pull requests. Include local preview instructions and screenshots when useful. The old AEM preview requirement does not apply to the static site.
- Merge or change live DNS only with the user's authorization.
- Never modify `scripts/aem.js`. Retain legacy files outside `site/` for reference unless cleanup is requested.
- Do not put secrets or unpublished personal documents in the deployed folder.
