# 12.3" Pro Dash (553-111) simulator

| | |
|---|---|
| Simulator version | 1.0 (Dec 1 2026) |
| Built from firmware | 6.0.269 (update-prodash-6.0.269.bin) |
| Live page | https://philstubbs.github.io/efi-simulators/pro-dash-553-111/ |

## Note shown under the simulator
Simulator version 1.0 (Dec 1 2026). Holley 12.3" Pro Dash (553-111) simulator. Built from Holley Pro Dash firmware 6.0.269 (file update-prodash-6.0.269.bin; the dash's About page shows it as "SW version 6.0 build 269"), which supplies the default layouts, gauge settings, channels, backgrounds and switch art; menus, dialogs and the customize workflow follow Holley's 553-111 user manual. Gauge drawing, live data and anything Holley doesn't document are approximations. Your changes are saved in this browser. "USB" in the simulator means your computer: exports download a real layout file and imports read one. Tap the dash for the buttons; swipe left or right to change layouts, or swipe down for the main menu.

## Files in this folder
- `index.html`: the simulator page.
- `images/` and `content/`: pictures and files the page loads. Keep them next to `index.html`.
- `README.md`: this file.

## Notes for the website
- Search engines: this copy isn't listed on its own (`noindex, indexifembedded`); Google counts it as part of the website page that shows it in a frame.
- Outside loads: Google Fonts only.
- Settings people change are saved only in their own browser.

## Changes
### Not released yet
- The source (`src\app.html`) now has the 6.86" LED strip code from Layout Builder 4.1. It stays hidden on this 12.3" simulator, so the published page was left at 1.0.

### 1.0 (Nov 30 2026)
- First version on the website. The caption names the firmware it was built from: 6.0.269 (SW version 6.0 build 269).
