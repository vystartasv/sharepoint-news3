# Editorial News Suite

**A SharePoint newsroom with the clarity of a publication and the controls of a modern product.** Five editorial views, native theme adaptation, a slide-over reader, and real SharePoint news data in one SPFx package.

## Three editorial editions

Each edition pairs a distinct communications audience with a curated set of stories and original vector cover art. Choose an edition in the web part properties, then switch layouts on the page.

<table>
<tr>
<td width="33%"><img src="docs/showcase/productDesign.svg" alt="Abstract Product Design editorial cover" width="100%"><strong>Product Design</strong><br>Apple-inspired studio concept: product craft, customer research, accessibility, and design systems.</td>
<td width="33%"><img src="docs/showcase/cloudEngineering.svg" alt="Abstract Cloud Engineering editorial cover" width="100%"><strong>Cloud Engineering</strong><br>Microsoft-inspired newsroom concept: platform reliability, engineering strategy, field impact, and operations.</td>
<td width="33%"><img src="docs/showcase/peopleOperations.svg" alt="Abstract People Operations editorial cover" width="100%"><strong>People Operations</strong><br>Google-inspired employee experience concept: onboarding, growth, benefits, and employee voice.</td>
</tr>
</table>

These are fictional, unaffiliated concepts. People, organizations, stories, and engagement figures are sample data; the artwork is original vector illustration. No company logos are used.

Use the [showcase review bar](docs/showcase-quality.md) before a customer presentation. It covers story credibility, responsive behavior, all five views, keyboard access, theme variants, and screenshot framing.

## Live showcase

The published SharePoint validation page is available at [Editorial News Suite](https://workswithagents.sharepoint.com/sites/spfx-validation-lab/SitePages/Page%285%29.aspx). It runs the deployed SPFx package with the Cloud Engineering edition. The screenshots below are captured from the live web part; the same controls switch between layouts.

<p align="center"><img src="docs/showcase/screenshots/cloud-engineering-broadsheet.png" alt="Cloud Engineering Broadsheet view with a featured story, secondary rail, and topic filters" width="100%"></p>

| Grid | Magazine | Brief | Spotlight |
| --- | --- | --- | --- |
| <img src="docs/showcase/screenshots/cloud-engineering-grid.png" alt="Cloud Engineering editorial grid view" width="100%"> | <img src="docs/showcase/screenshots/cloud-engineering-magazine.png" alt="Cloud Engineering magazine split view" width="100%"> | <img src="docs/showcase/screenshots/cloud-engineering-brief.png" alt="Cloud Engineering compact brief view" width="100%"> | <img src="docs/showcase/screenshots/cloud-engineering-spotlight.png" alt="Cloud Engineering spotlight view" width="100%"> |

## Five ways to read the newsroom

| View | Best for |
| --- | --- |
| **Broadsheet** | A lead story, secondary rail, and quick scan of the rest of the issue |
| **Editorial Grid** | Browsing several topics and story summaries at once |
| **Magazine Split** | Reading feature stories with room for context |
| **Compact Brief** | Scanning an executive digest in a small space |
| **Spotlight** | Presenting one priority story at a time |

Readers can search, filter by category, change the view, and open a story in the slide-over reader. The web part follows the active SharePoint theme, including dark and section-background variants.

## SharePoint data

The **Auto** source checks published news in the site's `Site Pages` library, then the configured custom list. If neither has stories, it shows the selected fictional showcase edition. **Site Pages**, **Custom List**, and **Showcase** can also be selected directly in the property pane.

The custom-list reader expects the editorial fields supported by `NewsDataService`; this package does not create the list or its columns. The curation command set is most useful on a custom list where the `EditorialFeatured` field is present.

## Build

Requires Node.js 22.14+, 24.12+, or 26 LTS.

```bash
npm install
npm run release
```

The production package is written to `sharepoint/solution/spfx-editorial-news-suite.sppkg`. Install it through your SharePoint App Catalog, then add **Editorial News Hub** to a modern page. To preview the pitch content, set **Data Source Mode** to **Showcase** and choose an edition.

For local debugging, replace `{tenantDomain}` in `config/serve.json` with your development tenant and make sure the configured modern page exists. Then run `npm run start -- --serve-config=default`; use `newsTicker` or `newsCuration` to debug the matching extension. SPFx Online Workbench has retired, so the configs target modern pages. See [Microsoft's current debugging guide](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/debug-modern-pages).

## License

MIT — see [LICENSE](./LICENSE).
