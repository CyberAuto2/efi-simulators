# Sniper 2 EFI handheld (3.5") simulator

| | |
|---|---|
| Simulator version | 1.3 (Dec 1 2026) |
| Built from firmware | 2.0.350, dated Dec 9 2024 (tslcd35st_sniper_fw_02_00_0350.fwu) |
| Live page | https://simulators.efisystempro.com/sniper2-handheld/ |

## Note shown under the simulator
Simulator version 1.3 (Dec 1 2026). Sniper EFI 3.5" handheld simulator (TSLCD35-ST). Built from Holley handheld firmware 2.0.350, dated Dec 9 2024 (file tslcd35st_sniper_fw_02_00_0350.fwu). Menu text comes from the firmware. Screen artwork, layout and colors come from the screen captures in the Holley manual (199R11031). All values and live data are simulated. Tap a full-screen gauge dash to leave it.

## Files in this folder
- `index.html`: the EFI System Pro header with the simulator below it. Add `?embed=1` to leave out the header (only works inside efisystempro.com pages).
- `app.html`: the simulator itself. It only runs inside `index.html`.
- `README.md`: this file.

## Notes for the website
- Search engines: this copy isn't listed on its own (`noindex, indexifembedded`); Google counts it as part of the website page that shows it in a frame.
- Outside loads: none.
- Includes the transmission (.stc) editor. It runs only in the visitor's browser; files are never uploaded.
- Settings people change are saved only in their own browser.

## Changes
### 1.3 (Dec 1 2026)
- Transmission editor: selecting several cells now works. Drag across a row, Shift+click, Shift+arrow keys, click a row
  name (or Ctrl+A in a cell, or "Select whole row") to select the whole row. Interpolate and Smooth then work on the selection.
- The tool buttons no longer lose the selection or a number that was still being typed.
- A line above the buttons says how many cells are selected.

### 1.2 (Nov 30 2026)
- The transmission editor is now laid out like the Terminator X PC software, so it's easier to use:
  - Section buttons across the top (Setup, Shifts, TCC, Line Pressure, Outputs) and a page list on the left.
  - One page at a time. Shifts and Line Pressure have a "Current Gear" picker, a graph and the numbers underneath.
  - Drag points on the graph, or type in the table. Buttons: +1, −1, +5 %, −5 %, Set to, Interpolate, Smooth;
    "Shift later / sooner" for a whole gear change; "Firmer / Softer" for line pressure.
  - The shift graph shows the WOT shift speed as a dashed line.
  - Every page has a plain-language explanation.
  - Problems are flagged with red dots on the tab and page that has them.
  - If the tire size or rear gear changes, one button rescales the shift and lockup tables to match.

### 1.1 (Nov 30 2026)
- New: transmission (.stc) editor. Open a config the handheld saved with File → STC Configs → Download from STC,
  edit it with mouse and keyboard, and save a new .stc to upload back.
  - Settings covered: shifts, WOT shifts, TCC, slew rate, line pressure, temperature modifier, speed calculation, fans.
  - Checks: the handheld's 2 MPH upshift/downshift rule, value ranges and fan temperatures.
  - An unchanged save is identical to the original file.
- Transmission menus rebuilt to match the Sniper Transmission Controller manual: Setup (General, Gear Ratios, Speed
  Calculation, Table Config), Shifts, WOT Shifts, TCC (Activation, De-activation, Lock/Unlock, Slew Rate), Line Pressure, Outputs.
- Shift, lockup and line pressure tables now have 16 cells over 0-100 % TPS, like the real controller. Defaults are from the manual.

### 1.0 (Nov 30 2026)
- First version on the website (in the first simulators zip).
- Includes the shift tables (1-2, 2-3, 3-4 up; 2-1, 3-2, 4-3 down).
- The caption names the firmware it was built from: 2.0.350, Dec 9 2024.
