# Terminator X handheld (3.5") simulator

| | |
|---|---|
| Simulator version | 1.0 (Nov 30 2026) |
| Built from firmware | 3.0.104, dated Apr 4 2025 (TermX.3.0.104.fwu) |
| Live page | https://simulators.efisystempro.com/terminator-x-handheld/ |

## Note shown under the simulator
Simulator version 1.0 (Nov 30 2026). Terminator X 3.5" handheld simulator (TSLCD35-ST). Built from Holley handheld firmware 3.0.104, dated Apr 4 2025 (file TermX.3.0.104.fwu). Menu text comes from the firmware. Screen artwork comes from Holley's handheld screen captures (manuals 199R11761 and 199R11031); the Terminator X uses the same screen kit as the Sniper with its own header. All values and live data are simulated. Tap a full-screen gauge dash to leave it.

## Files in this folder
- `index.html`: the EFI System Pro header with the simulator below it. Add `?embed=1` to leave out the header (only works inside efisystempro.com pages).
- `app.html`: the simulator itself. It only runs inside `index.html`.
- `README.md`: this file.

## Notes for the website
- Search engines: this copy isn't listed on its own (`noindex, indexifembedded`); Google counts it as part of the website page that shows it in a frame.
- Outside loads: none.
- Settings people change are saved only in their own browser.

## Changes
### 1.0 (Nov 30 2026)
- First version on the website.
- Includes the shift tables (1-2, 2-3, 3-4 up; 2-1, 3-2, 4-3 down).
- The caption names the firmware it was built from: 3.0.104, Apr 4 2025.
