# Editorial News Suite

**A SharePoint newsroom with the clarity of a publication and the controls of a modern product.** Five editorial views, native theme adaptation, a slide-over reader, and real SharePoint news data in one SPFx package.

## Showcase gallery

The live SharePoint page below includes all three pitch editions and all five reading layouts. Every screenshot is linked directly in this README so the full-size capture is easy to open.

### Three editorial editions

Each edition pairs a distinct communications audience with a curated set of stories and original vector cover art. Choose an edition in the web part properties, then switch layouts on the page.

<table>
<tr>
<td width="33%"><img src="assets/showcase/product-design-hero.webp" alt="A designer sketches an app flow in a notebook beside a keyboard" width="100%"><strong>Product Design</strong><br>Apple-inspired studio concept: product craft, customer research, accessibility, and design systems.</td>
<td width="33%"><img src="assets/showcase/cloud-engineering-hero.webp" alt="A close view of server racks and network hardware" width="100%"><strong>Cloud Engineering</strong><br>Microsoft-inspired newsroom concept: platform reliability, engineering strategy, field impact, and operations.</td>
<td width="33%"><img src="assets/showcase/people-operations-hero.webp" alt="Colleagues collaborate around a desktop computer in an office" width="100%"><strong>People Operations</strong><br>Google-inspired employee experience concept: onboarding, growth, benefits, and employee voice.</td>
</tr>
</table>

These are fictional, unaffiliated concepts. People, organizations, stories, and engagement figures are sample data. Every story image is a real stock photograph used illustratively; the photographs do not depict the fictional organizations or endorse them. Photographer credits, source links, license details, and crop notes are in [the asset credits](assets/showcase/ATTRIBUTION.md).

Use the [showcase review bar](docs/showcase-quality.md) before a customer presentation. It covers story credibility, responsive behavior, all five views, keyboard access, theme variants, and screenshot framing.

## Live showcase

The published SharePoint validation page is available at [Editorial News Suite](https://workswithagents.sharepoint.com/sites/spfx-validation-lab/SitePages/Page%285%29.aspx). It runs the deployed SPFx package with Cloud Engineering as the live default. The captures below show all three pitch editions and the five layouts from the live web part.

| Product Design · Broadsheet | Cloud Engineering · Broadsheet | People Operations · Broadsheet |
| --- | --- | --- |
| <img src="docs/showcase/screenshots/product-design-broadsheet.png" alt="Product Design Broadsheet with a photographed prototype review story" width="100%"> | <img src="docs/showcase/screenshots/cloud-engineering-broadsheet.png" alt="Cloud Engineering Broadsheet with a photographed platform engineering story" width="100%"> | <img src="docs/showcase/screenshots/people-operations-broadsheet.png" alt="People Operations Broadsheet with a photographed new teammate welcome story" width="100%"> |

The interface labels fallback stories as fictional. Story photographs are illustrative stock images, not documentary photos of the fictional teams.

### All five editorial layouts

| Broadsheet | Editorial Grid | Magazine Split |
| --- | --- | --- |
| [<img src="docs/showcase/screenshots/cloud-engineering-broadsheet.png" alt="Cloud Engineering Broadsheet: lead story, secondary rail, and supporting stories" width="100%">](docs/showcase/screenshots/cloud-engineering-broadsheet.png) | [<img src="docs/showcase/screenshots/cloud-engineering-grid.png" alt="Cloud Engineering Editorial Grid view" width="100%">](docs/showcase/screenshots/cloud-engineering-grid.png) | [<img src="docs/showcase/screenshots/cloud-engineering-magazine.png" alt="Cloud Engineering Magazine Split view" width="100%">](docs/showcase/screenshots/cloud-engineering-magazine.png) |

| Compact Brief | Spotlight |
| --- | --- |
| [<img src="docs/showcase/screenshots/cloud-engineering-brief.png" alt="Cloud Engineering Compact Brief view" width="100%">](docs/showcase/screenshots/cloud-engineering-brief.png) | [<img src="docs/showcase/screenshots/cloud-engineering-spotlight.png" alt="Cloud Engineering Spotlight view" width="100%">](docs/showcase/screenshots/cloud-engineering-spotlight.png) |

### Mobile layout

[Open the full-length mobile capture](docs/showcase/screenshots/cloud-engineering-mobile.png) · All six fictional stories stack into one readable column at a 390px viewport.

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
npm ci
npm run release
```

The production package is written to `sharepoint/solution/spfx-editorial-news-suite.sppkg`. Download the same package from [GitHub Releases](https://github.com/vystartasv/sharepoint-news3/releases/latest), install it through your SharePoint App Catalog, then add **Editorial News Hub** to a modern page. Releases are created when a `v*` tag is pushed; maintainers can also run the **Release** workflow for an existing tag. To preview the pitch content, set **Data Source Mode** to **Showcase** and choose an edition.

For local debugging, replace `{tenantDomain}` in `config/serve.json` with your development tenant and make sure the configured modern page exists. Then run `npm run start -- --serve-config=default`; use `newsTicker` or `newsCuration` to debug the matching extension. SPFx Online Workbench has retired, so the configs target modern pages. See [Microsoft's current debugging guide](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/debug-modern-pages).

## License

MIT — see [LICENSE](./LICENSE).
