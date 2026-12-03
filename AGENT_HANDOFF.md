# Agent Execution Runbook — Build, Deploy, Stage & Screenshot

## 1. Build `.sppkg` (SPFx 1.24.2 / Heft)
1. Ensure Node.js 22 LTS, 24 LTS, or 26 LTS is active (`node -v`).
2. Install dependencies and build production package:
   ```bash
   npm install
   npm run release
   ```
   Verify output artifact exists at:
   `sharepoint/solution/spfx-editorial-news-suite.sppkg`

## 2. Authenticate & Deploy to Tenant
1. Check existing auth context in `.playwright-auth/` / `workswithagents` or CLI for Microsoft 365 (`@pnp/cli-microsoft365`).
2. Upload & deploy `.sppkg` to the Tenant App Catalog (via `m365 spo app add` + `m365 spo app deploy --skipFeatureDeployment` or via `agent-browser` MCP navigating to `/_layouts/15/tenantAppCatalog.aspx`):
   ```bash
   m365 spo app add --filePath ./sharepoint/solution/spfx-editorial-news-suite.sppkg --overwrite
   m365 spo app deploy --name spfx-editorial-news-suite.sppkg --skipFeatureDeployment
   ```

## 3. Stage on Real SharePoint Page & Capture Screenshots
1. Open target SharePoint Online communication/team site via `agent-browser` MCP using saved `.playwright-auth/` session.
2. Create or edit a modern page (`/SitePages/Editorial-News-Showcase.aspx`), click `+` to add **Editorial News Hub** web part.
3. Verify **Showcase Edition** renders immediately (or switch `sourceMode` to `mock` / `auto` in the property pane so all 7 curated editorial articles + vector cover illustrations display cleanly).
4. Publish the page and capture full-resolution screenshots of:
   - **Broadsheet** layout (default hero + side rail + sub-grid)
   - **Editorial Grid** layout (via toolbar switcher)
   - **Magazine Split** & **Spotlight Carousel** layouts
   - **Slide-Over Reader Drawer** open on a featured story
   - **Dark / Alternate Section Background** proving native SharePoint `ThemeProvider` adaptation

## 4. Publish Open-Source Repository
1. Ensure `LICENSE` (MIT) and `README.md` are committed.
2. Create public GitHub repo (e.g., `vystartasv/spfx-editorial-news-suite` or next numbered repo) and push `main`.
