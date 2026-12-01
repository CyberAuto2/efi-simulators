# EFI Simulators

Clickable simulators of Holley EFI displays and the Pro Dash Layout Builder, provided as reference material.
Each folder is one page on the website. GitHub Pages serves this repository, and the website shows each page in a frame,
so a change pushed here shows on the website within a minute or two.

| Page | Version | Built from firmware | Live page |
|---|---|---|---|
| [Sniper 2 EFI handheld (3.5")](sniper2-handheld/) | 1.3 | 2.0.350, dated Dec 9 2024 (tslcd35st_sniper_fw_02_00_0350.fwu) | https://philstubbs.github.io/efi-simulators/sniper2-handheld/ |
| [Terminator X handheld (3.5")](terminator-x-handheld/) | 1.0 | 3.0.104, dated Apr 4 2025 (TermX.3.0.104.fwu) | https://philstubbs.github.io/efi-simulators/terminator-x-handheld/ |
| [5" touchscreen dash (553-200)](5in-dash/) | 1.3 | 02.02.057 (tslcd50_02_02_0570.fwu) | https://philstubbs.github.io/efi-simulators/5in-dash/ |
| [12.3" Pro Dash (553-111)](pro-dash-553-111/) | 1.0 | 6.0.269 (update-prodash-6.0.269.bin) | https://philstubbs.github.io/efi-simulators/pro-dash-553-111/ |
| [Pro Dash Layout Builder](prodash-layout-builder/) | 4.0 | 6.0.269 (update-prodash-6.0.269.bin) | https://philstubbs.github.io/efi-simulators/prodash-layout-builder/ |

Each folder's README.md has its version, notes and full change history. Releases are tagged `<folder>-v<version>`.

## Putting a page on the website
Add a Custom HTML block to the WordPress page with:

```html
<iframe src="https://philstubbs.github.io/efi-simulators/<folder>/" style="width:100%;height:900px;border:0" allow="fullscreen"></iframe>
```

All values and live data are simulated; nothing connects to a real ECU. Visitors' settings and files stay in their own browser.
