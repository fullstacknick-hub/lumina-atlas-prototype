LUMINA ATLAS · Interactive prototype (all 115 screens) · v3.1.0
==============================================================

HOW TO OPEN
  Double-click index.html. It opens in your browser with the phone on
  the left and the contents, demo controls and design rationale on the right.
  Keep the "img" folder next to index.html. An internet connection is
  only needed for the web fonts (Instrument Serif and Geist). Without one,
  the page uses fonts already on your computer.

WHAT'S IN THIS FOLDER
  index.html     The complete prototype: 115 screens, shared state, motion.
  img/           Photographs as WebP (l = 1600 px, s = 800 px).
  screenshots/   One PNG per screen, named by spec number (P01 to P92,
                 captured at v2.4.1; P93 to P115 are not captured yet).
  CLAUDE.md      Project overview, conventions and update log. Start here.
  source/        Editable source. Run "python3 build.py" from a folder that
                 has the same layout as the original project to rebuild.
                 Without Python, run "source\build.ps1" in PowerShell: it
                 rebuilds index.html in place.

NEW IN 3.1
  Colour         Back to the colours of 2.8.1: off-white, sand grey, ink and
                 one orange. The photographs bring the rest.
  Layout         The cards of 2.8.1 are back, with the large type of 3.0. Each
                 key page has one large thing on it: a figure, a drawing or a
                 photograph.
  Threads        Your stories hang as prints on a thread. It is dotted while
                 it is a guess and solid once you say yes.
  Light index    A month of entries laid across a single day.
  Suggestions    What Lumina suggests is grey italic. Keep it, and ink runs
                 over the words.
  Movement       Photos develop as a page arrives and slide in their frames
                 as you scroll. Large figures sink behind the charts.
  Languages      Every menu, message and label is now in Chinese and Japanese.

NEW IN 3.0
  Large type     Small text is gone from every screen: no subtitles, hints,
                 footnotes, tags or badges. What is left is set larger.
  Icons          All redrawn by one hand: an outline and one finer detail.
                 The icon you choose draws itself.
  Charts         Smoother lines and cleaner bars. Run a finger along a chart
                 to read each day. The Light index shows the hours of daylight.
  Depth          On a journal page the photo sinks as you scroll.
  Languages      Most of the interface is now in Chinese and Japanese.

NEW IN 2.9
  Three voices   The type tells you who is speaking, and P99 explains it.
                 This replaces the Device, You and GPS tags. (Changed in 3.1.)
  Camera button  A plain round button with a soft pulse.
  Editing        Edit works in place on P18 and is saved.
  Charts         Heart rate, sleep, pace and fitness are lines with a labelled
                 axis. Steps stay as bars that start at zero.
  Without WebGL  The Agent's orb and the mood lights are drawn another way.

NEW IN 2.8.1
  Send a photo   Open a journal and tap the paper plane on its photo (also in
                 Light gallery and a post's options). Drag the print onto
                 someone, flick it at them, or tap them. Place is left out
                 unless you add it. It is a demo: nothing is sent.
  Agent orb      Drawn with Paper Shaders (open source, Apache 2.0).
  AI labels      The amber tags and glowing icons are gone. What AI wrote is
                 said in plain words.

NEW IN 2.8
  Sanctuary      A quiet place for how you feel, on the Lifestyle home page
                 and in Settings. Drag a light to show your mood, name it,
                 add one line. The Mood Diary keeps one light per day.
                 Breathe with the Tide lasts two minutes. Let It Go washes
                 your words away and never saves them. Optional tide, rain
                 and wind sound is made in the browser. Moods stay out of
                 reports, posts, exports and the Agent. It is not medical care.
  Agent          Now a full-screen page with Today, Talk and Memory. The
                 cross at the top left closes it.
  Sharing        The cover folds in the middle of the screen, clear of the
                 Dynamic Island. Choices rise from the bottom.
  Centre buttons A camera lens in Lifestyle, the Agent's orb in Pro.
  Pictures       Every photo at twice the size, real portraits, and stored
                 items shown as photos, maps, notes and sound.
  Motion         Spring-based movement; pages open out of the button you tap.

NEW IN 2.7
  Reports        Weekly (P09) and monthly (P103). Click any title, keyword,
                 summary or highlight to change it; it saves as you type.
                 "Make the cover" opens the Cover Studio: 10 frames, a choice
                 of photo, Save image, and Publish.
  Agent          Lumen, the glowing button in Pro. It counts things in your
                 notes and shows the entries it used. No AI model is
                 connected. The shield (top right) opens what it may read.
  Vault          Settings > Private vault. Six-digit passcode, encrypted in
                 this browser. It cannot be recovered. Use made-up details.
  Community      Your own posts, Daily Picks, place hidden by default.
                 Other networks in the share sheet are a demo: nothing is sent.
  Workouts       Tap a photo on a route to go there. Fitness app connections
                 are simulated.
  Accounts       Settings, body metrics, posts, Agent memory and vault are
                 separate per account. Sample journals are shared.
  Save image works when the page runs from the preview server; some browsers
  block it when index.html is opened by double-click.

EVENT MOTION
  Every interaction re-renders the phone from state. A small diff layer
  (fxDiff in source/index.src.html) compares each update with the previous
  frame and animates the change: toggles and chips replay their transitions,
  new rows rise in, changed text fades in, closed sheets and menus slide out,
  taps leave a ripple.

  source/motion.css and source/motion.js add the second layer:
  - Photos open from their card into the journal and return to it.
  - Lists glide when rows come or go; removed rows fade where they stood.
  - Charts morph between ranges, and AI text arrives word by word.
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
  Chinese and Japanese are complete, apart from sample writing. The other
  languages show English for most text added since 2.7.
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

AGENT ORB
  Powered by Paper Shaders, https://shaders.paper.design
  Copyright 2026 Paper, Apache License 2.0. The licence is in
  source/paper-shaders.LICENSE.txt.

MAP DATA
  Country outlines: Natural Earth 1:50m (public domain), through the
  world-atlas package.

SAMPLE DATA
  Health figures, workouts, community posts, access logs and model
  settings are sample data. No camera, sensor, model or server is connected.
