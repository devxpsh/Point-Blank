# Point Blank ⚡

> Effortless, zero-friction authentication for the Siddaganga Institute of Technology (SIT) SIMS portal.

[![Manifest V3](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-blue.svg)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![Userscript](https://img.shields.io/badge/Userscript-Tampermonkey%20%7C%20Violentmonkey-green.svg)](sit_sims_autofill.user.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Zero Telemetry](https://img.shields.io/badge/Privacy-Zero%20Telemetry-success.svg)](PRIVACY.md)

---

## Overview

Logging into the SIT academic management system (`sims.sit.ac.in/parents/index.php`) requires students and parents to enter a 10-character University Seat Number (USN) and individually select Day, Month, and Year from three separate dropdown menus on every visit.

**Point Blank** eliminates this friction. It offers a lightweight, privacy-focused browser extension and standalone userscript that detects the portal's DOM and instantly auto-fills and verifies your credentials upon page load.

---

## Key Features

- ⚡ **Instant Credential Autofill**: Pre-populates the USN input (`#username`) and correctly maps Day (`#dd`), Month (`#mm`), and Year (`#yyyy`) dropdown selections.
- 🔧 **Portal Synchronization**: Safely synchronizes the portal's internal password hash input (`#passwd` format `YYYY-MM-DD`) and dispatches bubbling DOM events (`change`, `input`) to ensure backend form validation passes cleanly.
- 🔓 **Inspection & Context Menu Restoration**: Bypasses the portal's restrictive JavaScript anti-inspection listeners (`contextmenu`, `F12`, `Ctrl+Shift+I`) to restore native browser controls and text selection.
- 🛡️ **Zero Telemetry / Privacy-First**: 100% client-side execution. Credentials are saved locally via `chrome.storage.sync`. No remote servers, analytics, trackers, or external API dependencies.
- 🎯 **Optional Auto-Submit**: Toggle automatic form submission for true zero-click access.

---

## Architecture & How It Works

Contineo-based portals like SIMS employ several client-side peculiarities that standard browser password autofills fail to handle:

1. **Non-Standard Option Formatting**: Day values in `#dd` contain trailing whitespace (e.g. `<option value="01 ">01</option>`). Point Blank uses a matching algorithm that evaluates trimmed strings, integer equivalencies, and inner text to select the target node deterministically.
2. **Hidden Field State Management**: SIMS calculates a concatenated date string in `#passwd` during dropdown `onchange` events. Point Blank synthesizes trusted DOM mutation events and writes directly to the DOM shadow state.
3. **Capture-Phase Event Interception**: Portal event handlers blocking right-click and keyboard navigation are intercepted at the window capture phase (`useCapture = true`) via `e.stopImmediatePropagation()`.

---

## Installation

### Method A: Chrome Extension (Recommended)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/devxpsh/Point-Blank.git
   ```
2. Open Google Chrome (or any Chromium browser like Brave, Edge, Arc).
3. Navigate to `chrome://extensions` in the address bar.
4. Toggle on **Developer mode** in the top-right corner.
5. Click **Load unpacked** (top-left) and select the cloned `Point-Blank` folder.
6. Click the Point Blank icon in your browser toolbar, enter your USN (`1SI...`) and Date of Birth, and click **Save Credentials**.
7. Navigate to [`sims.sit.ac.in/parents/index.php`](https://sims.sit.ac.in/parents/index.php) — credentials will populate instantly.

### Method B: Standalone Userscript

If you already use a script manager (Tampermonkey, Violentmonkey, or Greasemonkey):

1. Install [Tampermonkey](https://www.tampermonkey.net/) if you haven't already.
2. Click to open [`sit_sims_autofill.user.js`](sit_sims_autofill.user.js).
3. Copy the script or install it via Tampermonkey's dashboard.
4. Enter your USN and DOB in the configuration block (or enter them on first prompt).

---

## Security & Privacy Model

Point Blank is designed under strict minimal-privilege constraints:

- **Manifest Permissions**: Only requires `storage` (to persist preferences) and host access restricted strictly to `*://sims.sit.ac.in/*`.
- **No Remote Network Access**: The extension does not declare `webRequest`, `cookies`, or any external outbound URLs.
- For complete disclosures, see [PRIVACY.md](PRIVACY.md).

---

## Chrome Web Store Publishing

Store listing assets, metadata, category designations, and permission justifications are documented in [CHROMEWEBSTORE.md](CHROMEWEBSTORE.md).

To build the submission archive:
```bash
zip -r sit-sims-autofill.zip manifest.json content.js content.css popup.html popup.js popup.css icons/
```

---

## Author

**Piyush Kumar**
- GitHub: [@devxpsh](https://github.com/devxpsh)
- Email: [devxpiyush@gmail.com](mailto:devxpiyush@gmail.com)

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
