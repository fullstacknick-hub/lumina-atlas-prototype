LUMINA ATLAS · Interactive prototype (all 92 screens) · v2.4.1
==============================================================

HOW TO OPEN
  Double-click index.html. It opens in your browser with the phone on
  the left and the contents, demo controls and design rationale on the right.
  Keep the "img" folder next to index.html. An internet connection is
  only needed for the web fonts (Instrument Serif, Geist, Geist Mono).

WHAT'S IN THIS FOLDER
  index.html     The complete prototype: 92 screens, shared state, motion.
  img/           Photographs as WebP (l = 800 px, s = 400 px).
  screenshots/   One PNG per screen, named by spec number (P01 to P92).
  source/        Editable source. Run "python3 build.py" from a folder that
                 has the same layout as the original project to rebuild.
                 Without Python, run "source\build.ps1" in PowerShell: it
                 rebuilds index.html in place, reusing its photo table.

EVENT MOTION
  Every interaction re-renders the phone from state. A small diff layer
  (fxDiff in source/index.src.html) compares each update with the previous
  frame and animates the change: toggles and chips replay their transitions,
  new rows rise in, changed text fades in, closed sheets and menus slide out,
  taps leave a ripple, and theme/accent changes cross-fade. All of it is
  switched off under "reduce motion".

ONLINE COPY
  https://claude.ai/artifact/AgqXt9UifNg8K64CWs58po

PHOTO CREDITS
  Photographs are from Unsplash, chosen through Lorem Picsum and used
  under the Unsplash License. Each photographer is named, with a link,
  in the "Photo credits" section at the bottom of index.html.

SAMPLE DATA
  Health figures, workouts, community posts, access logs and model
  settings are sample data. No camera, sensor, model or server is connected.
