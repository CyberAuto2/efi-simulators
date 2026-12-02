# Pro Dash Layout Builder

| | |
|---|---|
| Builder version | 4.1 (Dec 2 2026) |
| Built from firmware | 6.0.269 (update-prodash-6.0.269.bin) |
| Live page | https://philstubbs.github.io/efi-simulators/prodash-layout-builder/ |

## What it does
Make your own Pro Dash screens with a mouse: move, resize and add gauges, labels and switches, pick channels, colors and backgrounds (or upload your own picture), then download the layout files and load them into the dash from a USB stick. help.html explains how to load them.

## Files in this folder
- `index.html`: the builder page.
- `help.html`: how to load the layout into the dash (the builder links to it).
- `images/` and `content/`: pictures and files the page loads. Keep them next to `index.html`.
- `README.md`: this file.

## Notes for the website
- Search engines: this copy isn't listed on its own (`noindex, indexifembedded`); Google counts it as part of the website page that shows it in a frame.
- Outside loads: Google Fonts only.
- Settings people change are saved only in their own browser.

## Changes
### 4.1 (Dec 2 2026)
- With the 6.86" dash picked, the bezel now shows the dash's built-in row of 18 rectangular LEDs above the screen, as on the
  real 553-112: warning LEDs A and B, two indicator LEDs, the 10 shift lights, two indicator LEDs, then warning LEDs C and D.
  Hover over an LED to see what it is.
  - The shift lights follow the Shift Light settings (Dash setup → Shift Light) and the simulated RPM. The green LEDs
    fill from Min to Warning, the yellow from Warning to Alarm and the red from Alarm to Max; at Max the bar flashes if a
    flash mode is picked. Inverted, Outside in, Drag mode and brightness work.
  - Warning LEDs A-D light in their warning/alarm colors from their own settings. The dash's factory settings use them for
    the left turn input (A), battery voltage (B), coolant temperature (C) and the right turn input (D).
  - The four indicator LEDs (turn signals, high beam etc.) stay unlit: the dash configuration we have has no settings for them.
  - The lighting is our reading of the settings; Holley's exact behaviour isn't documented in what we have.
- The 12.3" dash has no built-in LEDs (it uses the separate 553-107 shift light), so nothing changes there.

### 4.0 (Dec 1 2026)
- Same builder as zip V4 (Nov 30 2026). It's now published from GitHub, with the version shown in the toolbar and on the help page.
- The help page names the Pro Dash firmware it was built from: 6.0.269.

### V1-V3 (Oct 30 - Nov 2026)
- Zips sent before version numbering. V1 was the first web package (Oct 30 2026).
