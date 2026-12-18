# Chrome Web Store Listing — SIT SIMS Autofill

> Last Updated: 2026-12-18

## Store Listing

**Extension Name** [REQUIRED]
SIT SIMS Autofill

**Short Description** [REQUIRED]
Automatically autofills USN and Date of Birth dropdowns on the Siddaganga Institute of Technology (SIT) SIMS academics portal.

**Detailed Description** [REQUIRED]
SIT SIMS Autofill eliminates the repetitive hassle of entering your University Seat Number (USN) and selecting Day, Month, and Year dropdowns every time you log in to the SIT SIMS academics portal (sims.sit.ac.in).

Key Features:
- Instantly populates your USN on the student/parent login page.
- Selects your exact Day, Month, and Year from the Date of Birth dropdowns automatically.
- Safely synchronizes with the portal's internal login verification.
- Re-enables the right-click context menu and keyboard inspection shortcuts previously disabled by the portal.
- Includes an optional auto-submit toggle for instant one-click access.
- 100% private and offline: your credentials remain strictly inside your personal browser storage and are never transmitted to any third-party server.

How to Use:
1. Click the extension icon in your toolbar after installation.
2. Enter your USN (e.g. 1SI24CI041) and select your Date of Birth.
3. Click "Save Credentials".
4. Visit sims.sit.ac.in/parents/index.php — your credentials will be ready and filled automatically!

Privacy Note:
All stored credentials remain strictly in your browser's private sync storage (chrome.storage.sync). This extension contains no tracking, no analytics, and does not communicate with any external servers.

**Category** [REQUIRED]
Productivity

**Single Purpose** [REQUIRED]
Autofills USN and Date of Birth dropdowns on the SIT academics portal login page.

**Primary Language** [REQUIRED]
English

---

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 or 640×400 | ⬜ To capture | Screenshot of the portal login page with fields autofilled |
| Screenshot 2 [RECOMMENDED] | 1280×800 or 640×400 | ⬜ To capture | Screenshot of the extension popup settings |
| Small Promo Tile [RECOMMENDED] | 440×280 | ⬜ Optional | Promo banner |

---

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `storage` | permissions | Required to store the user's USN, Date of Birth, and autofill preferences securely in the browser's local sync storage. |
| `*://sims.sit.ac.in/*` | host_permissions | Required to detect the login form elements on the SIT SIMS portal (sims.sit.ac.in) and populate the saved credentials into the USN input and Date of Birth dropdowns. |

---

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** Yes (Stored locally only)

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
|-----------|-----------|------------------------|---------|---------------------------|
| Authentication info (USN & DOB) | Yes | No | Strictly used to fill the login form fields on sims.sit.ac.in upon user request | No |
| Personally identifiable info | No | No | N/A | No |
| Health info | No | No | N/A | No |
| Financial info | No | No | N/A | No |
| Web history | No | No | N/A | No |
| User activity | No | No | N/A | No |

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

---

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
`https://github.com/devxpsh/Point-Blank/blob/main/PRIVACY.md`

---

## Developer Info

**Publisher Name**: Piyush Kumar  
**Developer Profile**: https://github.com/devxpsh  
**Contact Email**: devxpiyush@gmail.com  
**Support URL**: https://github.com/devxpsh/Point-Blank/issues  
**Homepage**: https://github.com/devxpsh/Point-Blank  

---

## Distribution

**Visibility**: Public (or Unlisted if you want it accessible only via direct link)  
**Regions**: All regions (or India)

---

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.0 | 2026-12-18 | Initial release with USN and DOB autofill for SIT SIMS portal | Ready for Submission |
