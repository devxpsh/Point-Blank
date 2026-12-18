# Contributing to Point Blank (SIT SIMS Autofill)

Thank you for considering contributing to Point Blank! We welcome bug reports, feature requests, and pull requests from students and developers.

## Development Workflow

1. **Fork & Clone** the repository:
   ```bash
   git clone https://github.com/devxpsh/Point-Blank.git
   cd Point-Blank
   ```

2. **Load the Unpacked Extension** in Chrome:
   - Navigate to `chrome://extensions`
   - Enable **Developer mode**
   - Click **Load unpacked** and select the repository root

3. **Making Changes**:
   - `content.js`: Handles DOM queries, event bubbling, and portal input mutation.
   - `popup.html` / `popup.js`: Manages user credentials in `chrome.storage.sync`.
   - `sit_sims_autofill.user.js`: Synchronize corresponding logic for the userscript counterpart.

4. **Code Standards**:
   - Adhere to Manifest V3 guidelines.
   - Never use `eval()` or inline event handlers in extension HTML.
   - Scope DOM modifications and avoid mutating portal elements outside the authentication card.
   - Always dispatch proper synthetic events (`Event('change', { bubbles: true })` and `Event('input', { bubbles: true })`) when populating `<select>` or `<input>` nodes.

5. **Submitting a Pull Request**:
   - Use conventional commit messages (`feat: ...`, `fix: ...`, `docs: ...`).
   - Open a PR against the `main` branch with a clear description of the tested behavior.
