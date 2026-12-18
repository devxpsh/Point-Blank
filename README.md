# Point Blank ⚡

A lightweight Chrome Extension and Userscript to automatically fill your USN and Date of Birth dropdowns on the SIT academic management system ([sims.sit.ac.in/parents/index.php](https://sims.sit.ac.in/parents/index.php)).

---

## Features

- **Automated Login Details**: Auto-populates your USN (`1SI...`) and selects Day, Month, and Year from the dropdowns on page load.
- **Form Synchronization**: Handles portal-specific date formats and dispatches change events so the portal accepts credentials seamlessly.
- **Unblocks Dev Tools & Right-Click**: Removes the portal's restriction on right-click context menus and inspection shortcuts (`F12`, `Ctrl+Shift+I`).
- **Privacy-First**: Credentials are saved strictly inside your local browser storage (`chrome.storage.sync`). No telemetry, no external servers.

---

## Installation

### Option 1: Chrome Extension

1. Clone or download this repo:
   ```bash
   git clone https://github.com/devxpsh/Point-Blank.git
   ```
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** (top-left) and select this repository folder.
5. Click the extension icon in your toolbar, enter your **USN** and **DOB**, and save.
6. Open [sims.sit.ac.in/parents/index.php](https://sims.sit.ac.in/parents/index.php) — credentials will fill automatically.

### Option 2: Tampermonkey Userscript

If you use a userscript manager like Tampermonkey or Violentmonkey:
1. Open [`sit_sims_autofill.user.js`](sit_sims_autofill.user.js).
2. Install the script in Tampermonkey.
3. Configure your USN & DOB at the top of the script (or enter them when prompted on first visit).

---

## Author

**Piyush Kumar**  
GitHub: [@devxpsh](https://github.com/devxpsh)

## License

[MIT](LICENSE)
