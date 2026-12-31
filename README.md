# David Strong

A standalone personal website for GitHub Pages, authored directly in HTML and CSS. The deployed site has no AEM, Edge Delivery Services, Google Docs, JavaScript, or runtime dependencies.

## Website source

- `site/index.html`: homepage introduction and Professional Experience link.
- `site/work/index.html`: biography of professional experience, résumé, and education.
- `site/assets/site.css`: shared design, responsive layout, navigation, and expanding navy footer.
- `site/assets/`: portrait, DS monogram, and locally hosted DM Sans font with its license.
- `site/404.html`: standalone error page.

All page content, navigation, and footer links are ordinary HTML. About, Writing, and Coaching remain unpublished.

## Local development

Run `npm run dev` or `python3 -m http.server 3002 --directory site`, then open http://localhost:3002/. No installation or build is needed to serve the site. Open `/work/` for Professional Experience. The navigation stays visible on mobile because there is currently only one item.

For validation, use `npm ci`, `npm run lint`, and `npm run check:site`. The static check verifies HTML structure, internal links, anchors, and local assets.

## Authoring

Edit text directly in the relevant HTML file. Keep one H1 per page. Preserve the existing classes when changing content so the layout stays consistent. Add résumé entries as `.profile-topic` rows, following the existing entries.

Header and footer markup is present in both HTML pages. Update both when changing shared links. Use relative paths so the same files work at the GitHub project URL and at a custom domain. Resize and optimize images before adding them; GitHub Pages does not optimize media automatically.

## GitHub Pages deployment

1. Review and merge the migration pull request into `main`.
2. In repository **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
3. The `Validate and deploy static site` workflow uploads only `site/`, without a build step. If the initial run occurred before enabling Pages, rerun it from the Actions tab.
4. Verify Home and Professional Experience at https://dstrong23.github.io/davidjstrong/.
5. Configure the custom domain only after the deployment works.

The workflow validates each pushed branch and supports manual runs. Only `main` deploys, after lint and static-site checks pass; pull request branches never deploy to production.

## Custom domain: davidjstrong.com

In repository **Settings → Pages**, add `davidjstrong.com` as the custom domain before changing DNS. GitHub Actions deployments use the Pages setting; a `CNAME` file alone does not configure the domain.

At the DNS provider, point the apex (`@`) A records to GitHub Pages:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

For `www`, use a CNAME pointing to `dstrong23.github.io` (without the repository path). Preserve email-related DNS records. Remove conflicting website records only after reviewing the current setup. Once DNS and certificate provisioning complete, enable **Enforce HTTPS** in Pages settings. GitHub redirects the alternate `www` hostname to the configured apex domain when both are configured correctly.

See [GitHub's Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Previous implementation

The root `blocks/`, `scripts/`, `styles/`, `drafts/`, `docs/google-docs-content/`, AEM configuration, and other boilerplate files are retained as reference for the previous EDS implementation. None are included in the Pages deployment. The old Google Docs authoring guides describe that previous implementation, not the current static content workflow. Existing Google Docs are preserved; they are no longer a content source for the standalone site.

The migration does not change DNS, publish AEM content, or disconnect the AEM GitHub app. Once GitHub Pages is live, the unused AEM integration can be disconnected in repository/app settings separately.
