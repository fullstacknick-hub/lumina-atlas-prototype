# Lumina Atlas: project overview

Read this first; open source files only for the part you are changing.

**What it is:** a clickable phone prototype of a photo-journal app, shown beside its contents list and design rationale. 99 screens (P01–P99), one self-contained HTML page, plain JS/CSS, no framework, no packages. All data is sample data.

## Rules
1. **Never edit `index.html`.** It is generated. Edit `source/`, then build.
2. **Don't read `index.html` (355 KB) or all of `source/index.src.html` (150 KB).** Use the map below and `grep`.
3. **After every change to the project, update this file in the same turn:** add a line to the Update log, and correct any section the change made wrong. Keep it short.
4. User-facing notes go in `README.txt`; update it when features or opening steps change.

## Build and run
- Build (PowerShell): `powershell -NoProfile -ExecutionPolicy Bypass -File source/build.ps1`
  Reuses the photo table in the existing `index.html`, so changes to `ph.json` / `lqip.json` need `build.py`.
- `build.py` and `resp.py` (photo resizing) expect the original `site/` folder layout and will not run here as is.
- This computer has no Node or Python. There are no automated tests; check in the browser.
- Open: double-click `index.html`, or run `.claude/serve.ps1` (port 4173, config `lumina-atlas` in `.claude/launch.json`).

## File map (`source/`)
| File | Holds |
|---|---|
| `index.src.html` | Page shell, base CSS, sample data, core engine, and the screens listed under it below |
| `screens.css` | Styles for the other screens |
| `map.js` | The city behind every map (P03, P04, P46, P53): geography, streets, routing, painting, pan and zoom |
| `screens1.js` | P04–P14; also extra state (`XDEF`, `X`) and header helpers `H`, `TH` |
| `screens2.js` | P17, P19–P23, P25–P35 |
| `screens3.js` | P38–P67, P70–P75 (Pro: health, fitness, places, notes) |
| `screens4.js` | P77, P78, P80–P82, P85–P92 (account, settings) |
| `screens5.js` | P93–P99 (threads, postcard, issue, light index, sealed notes, marks) |
| `actions.js` | Actions and input handlers for P04–P99 |
| `motion.css`, `motion.js` | Second motion layer: photo zoom, gliding lists, chart morph, drags, theme reveal |
| `icons.js` | Icon paths (`P`), drawn with `ic('name')` |
| `ph.json`, `lqip.json` | Photo credits; tiny blur placeholders |

In `index.src.html`: P01–P03, P15, P16, P18, P24, P36, P37, P68, P69, P76, P79, P83, P84. (It also has an old `signin` that `screens4.js` overrides.)

The build inserts the other files at `/*SCREENS*/`, `/*ACTIONS*/`, `/*MOTION*/`, `/*SCREENSCSS*/`, `/*MOTIONCSS*/`, `/*ICONS*/`, `/*PHOTOS*/`. Everything shares one script scope.

Other folders: `img/l` and `img/s` (800 / 400 px WebP, 22 photos each), `screenshots/` (P01–P92 at v2.4.1, not current).

## How it works
- **Screen:** `V['screen-id']=()=>htmlString`. Ids, P-numbers and names are in `SECTIONS`.
- **Action:** `data-a="name:arg"` on an element calls `A.name(arg)`.
- **State:** `S` (main, defaults in `DEF`) and `X` (per-feature, stored in `S.x`, defaults in `XDEF`). Saved to localStorage key `lumina-atlas-v2` by `save()`.
- **Update:** change state, then `rr()` (save + render). `render()` rebuilds the phone; `render(true)` means navigation.
- **Navigation:** `go(id)`, `back()`, `tab(id)` on `S.stack`. `jumpTo(id)` serves the contents list; its `parents`/`extra` tables set what Back leads to.
- **Modes:** `S.mode` is `life` or `pro`. `proOnly` / `lifeOnly` list screens that belong to one.
- **Helpers:** `ic` icon, `im`/`pf` photo, `pv` source label, `tg` switch, `backbar` header, `toast`, `esc` (always escape user text).
- **Add a screen:** add to `SECTIONS`, define `V[...]`, add actions to `A`, set parents in `jumpTo`, add to `hasBar` if it shows the tab bar.

## Map (`map.js`)
- One fictional city in metres (x east, y south), generated once from `CITY_SEED` on first use. Every map is a window onto it, so never draw a separate map.
- Geography is the knot curves at the top (`riverY`, `coastX`, `MER`, `PAR`); blocks, small streets and buildings are split from those. Changing the order of random calls reshuffles the town.
- Places: add to `PLACE`, map a journal location to it in `LOCP` (exact) or `LOCQ` (pattern). `SPOTS` uses the same keys in `p`.
- Views: `mapBox()` (pan/zoom: `atlas`, `footprints`), `miniMap()`, `runMap()`. `mapMount()` paints after each render; `MV` keeps each view's position for the session.
- Markers give `data-x`/`data-y` in metres; `mapPins()` positions and gathers them.
- Dotted trail = inferred route, solid line = recorded GPS. Keep that difference. Home shows as a 300 m circle while `S.priv.home` is on.

## Motion
- `render()` → `fxDiff()` compares old and new DOM and animates the difference, so most state changes animate with no extra code.
- Order inside `render()` matters for speed: write stagger indexes (`stagger()`) before the first layout, then do all measuring, then the other writes. Reading a size after a write forces an extra layout pass.
- `clsOf()` returns a cached array; never modify it.
- Classes starting `fx-` and `mx-` are ignored by the diff. Guard any new scripted animation with `RM()` (true when motion is reduced).
- Plays by default even if the system asks for less, because Windows animation effects are off on the owner's computer and they want to see it. Motion > Reduced turns it off (`data-motion` on `<html>`, localStorage key `lumina-motion`).

## Design rules
- Type: Instrument Serif (titles), Geist (interface), Geist Mono (data).
- Colours come from CSS variables on `.ph`; the accent is `--acc`. Support light and dark.
- Three source marks, never mixed: `dv` device (round dot), `us` written by you (diamond), `ai` AI suggestion (dashed, star). AI content waits for the user's confirmation.

## Known gaps
- Google Fonts is the only online dependency (loads without blocking).
- The online copy linked in `README.txt` is older than this version.
- Swipe gestures were tested with simulated input, not on a real phone.

## Update log (newest first)
- **2026-12-14** Realistic map: new `map.js` replaces the four hand-drawn map sketches with one generated city (streets, buildings, river, coast, parks), with pan, zoom, gathered pins, street-following trail and a 6.42 km run route. Removed `PINS`, `ATSEG`, `segSt`.
- **2026-12-14** Faster rendering with identical output: fewer forced layouts in `render`, `afterRender`, `fxPlay` and `fxApply`; class parsing cached; contents list only updated when the screen or open section changes.
- **2026-12-14** Added this overview.
- **2026-12-14** Motion plays by default instead of following the system setting.
- **2026-12-14** Faster photos: fonts no longer block the page, all photos preload, shorter blur-in, loaded photos draw immediately, preview server caches images.
- **2026-12-14** Added `motion.css` / `motion.js`, the Motion switch, scroll position kept on Back; contents list updates in place.
- **2026-12-14** v2.5.0: P93–P99 (`screens5.js`), atlas playback, quiet days.
- **2026-12-14** First commit (`233da5e`): prototype with event motion.
