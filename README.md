# After 3:15
Run `npm install` then `npm run dev -- --open`. SvelteKit prototype; dependencies require internet. No API keys. Seven scroll scenes, three charts. Original storyboard frames are rasterized from the supplied PDF. Cam is fictional. Redbridge is a provisional illustrative borough (not evidence of a closure).

Data: supplied `s251_childrens_young_peoples_services_la_regional_national.csv`, financial years 2015/16–2024/25, lines 3.5.1 and 3.5.2, published per-capita net current spend and nominal net current expenditure. London = Inner and Outer London, excluding City of London. Missing numeric values retained as null (Wandsworth 2024/25 excluded in source). England totals use National rows. Universal share = universal/(universal+targeted). No inflation adjustment. Tile map is schematic, not actual boundaries; replace with official borough GeoJSON when available. Bubble sizes use nominal net totals with a minimum visible radius. No causal inference about closures or outcomes. The source covers broader youth services, not just after-school clubs.

Build not tested in this environment (npm dependencies unavailable). The map and bubble chart use native SVG rather than D3 to minimise dependencies. Existing storyboard artwork contains embedded text; narrative copy is separate and can be edited in +page.svelte.

## Notebook edition
Uses Rough.js SVG rendering for tile marks, bubble marks, axes and funding lines. Stable seeds prevent random flicker. Original blue storyboard illustrations are retained as pasted-in notebook panels. Paper and handwriting styling use CSS and local system font fallbacks; no remote fonts. Data and seven scenes are unchanged. Map remains schematic. npm build not verified.

## Blue notebook edition
TitlePage, Clock, StoryScene and three chart components live in src/lib/components. Shared styling is in notebook.css, story copy in scenes.js, and Rough.js drawing action in utils/sketch.js. The page coordinates borough selection. Data and schematic map are unchanged. Run npm install then npm run dev -- --open. Build not verified in this environment.
