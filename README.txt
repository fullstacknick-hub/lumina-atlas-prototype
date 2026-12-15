LUMINA ATLAS · Interactive prototype (all 100 screens) · v2.6.0
==============================================================

HOW TO OPEN
  Double-click index.html. It opens in your browser with the phone on
  the left and the contents, demo controls and design rationale on the right.
  Keep the "img" folder next to index.html. An internet connection is
  only needed for the web fonts (Instrument Serif, Geist, Geist Mono).

WHAT'S IN THIS FOLDER
  index.html     The complete prototype: 100 screens, shared state, motion.
  img/           Photographs as WebP (l = 800 px, s = 400 px).
  screenshots/   One PNG per screen, named by spec number (P01 to P92,
                 captured at v2.4.1; P93 to P100 are not captured yet).
  CLAUDE.md      Project overview, conventions and update log. Start here.
  source/        Editable source. Run "python3 build.py" from a folder that
                 has the same layout as the original project to rebuild.
                 Without Python, run "source\build.ps1" in PowerShell: it
                 rebuilds index.html in place, reusing its photo table.

EVENT MOTION
  Every interaction re-renders the phone from state. A small diff layer
  (fxDiff in source/index.src.html) compares each update with the previous
  frame and animates the change: toggles and chips replay their transitions,
  new rows rise in, changed text fades in, closed sheets and menus slide out,
  taps leave a ripple.

  source/motion.css and source/motion.js add the second layer:
  - Photos open from their card into the journal and return to it.
  - Lists glide when rows come or go; removed rows fade where they stood.
  - Charts morph between ranges, numbers roll, AI text arrives word by word.
  - Drag from the left edge to go back; pull a sheet down to close it.
  - Tap the viewfinder to move focus. Blocked forms shake their field.
  - Going back returns to where you were on the page.
  - Theme and accent changes open outward from the tap.

WORLD ATLAS
  The globe button in Memory Atlas and Footprints opens a map of the real
  world. Drag to move, pinch, scroll or use + and - to zoom, and tap a
  country to choose it. To choose from a list, pull the tab on the right
  edge inward (or tap it), then open a continent or search. "Set as my
  country" also sets Country & region in Settings. It works offline.

LANGUAGES
  20 languages: English, Chinese (Simplified and Traditional), Hindi,
  Spanish, Arabic, French, Bengali, Portuguese, Russian, Urdu, Indonesian,
  German, Japanese, Swahili, Turkish, Vietnamese, Korean, Persian, Italian.
  Change it in Settings > App language, or under Demo controls. Menus,
  titles, explanations, messages, dates and country names are translated.
  Journal entries, posts and other sample writing stay as written, and
  some small technical labels are still in English.
  Arabic, Urdu and Persian read right to left.

MAPS
  All city maps show one fictional city, drawn on the spot, so they work offline.
  In Memory Atlas and Footprints: drag to move, use + and - (or pinch,
  Ctrl + scroll, double-click) to zoom, and the corner button to see every
  place. Markers that sit close together gather under one with a count; tap
  it to zoom in. The dotted trail is the likely way between photos, worked
  out from their places. The solid line on a run is its recorded route.
  With "Hide 300 m around home" on, home appears only as a shaded circle.

MOTION SETTING
  Motion plays by default, even when the system asks for reduced motion (a
  note beside the demo controls then says so). Choose Motion > Reduced under
  Demo controls to turn it off. The choice is remembered.

ONLINE COPY
  https://claude.ai/artifact/AgqXt9UifNg8K64CWs58po

PHOTO CREDITS
  Photographs are from Unsplash, chosen through Lorem Picsum and used
  under the Unsplash License. Each photographer is named, with a link,
  in the "Photo credits" section at the bottom of index.html.

MAP DATA
  Country outlines: Natural Earth 1:50m (public domain), through the
  world-atlas package.

SAMPLE DATA
  Health figures, workouts, community posts, access logs and model
  settings are sample data. No camera, sensor, model or server is connected.
