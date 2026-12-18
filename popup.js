/**
 * SIT SIMS Autofill - Popup Script
 */

document.addEventListener('DOMContentLoaded', async () => {
  const usnInput = document.getElementById('usn');
  const daySelect = document.getElementById('dob-day');
  const monthSelect = document.getElementById('dob-month');
  const yearSelect = document.getElementById('dob-year');
  const autoFillCheckbox = document.getElementById('auto-fill');
  const restoreControlsCheckbox = document.getElementById('restore-controls');
  const autoSubmitCheckbox = document.getElementById('auto-submit');
  const statusEl = document.getElementById('status');
  const form = document.getElementById('settings-form');
  const fillBtn = document.getElementById('fill-btn');

  // Populate Days: 01 to 31
  for (let d = 1; d <= 31; d++) {
    const opt = document.createElement('option');
    const val = String(d).padStart(2, '0');
    opt.value = val;
    opt.textContent = val;
    daySelect.appendChild(opt);
  }

  // Populate Years: current year down to 1980
  const currentYear = new Date().getFullYear();
  for (let y = currentYear; y >= 1980; y--) {
    const opt = document.createElement('option');
    opt.value = String(y);
    opt.textContent = String(y);
    yearSelect.appendChild(opt);
  }

  // Show status banner
  function showStatus(text, type = 'success') {
    statusEl.textContent = text;
    statusEl.className = `status-msg visible ${type}`;
    setTimeout(() => {
      statusEl.className = 'status-msg';
    }, 2500);
  }

  // Load existing configuration
  try {
    const data = await chrome.storage.sync.get({
      usn: '',
      dobDay: '',
      dobMonth: '',
      dobYear: '',
      autoFill: true,
      restoreControls: true,
      autoSubmit: false
    });

    if (data.usn) usnInput.value = data.usn;
    if (data.dobDay) daySelect.value = String(data.dobDay).padStart(2, '0');
    if (data.dobMonth) monthSelect.value = String(data.dobMonth).padStart(2, '0');
    if (data.dobYear) yearSelect.value = String(data.dobYear);

    autoFillCheckbox.checked = data.autoFill;
    restoreControlsCheckbox.checked = data.restoreControls;
    autoSubmitCheckbox.checked = data.autoSubmit;
  } catch (err) {
    console.error('Failed to load settings:', err);
  }

  // Save Settings
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const usn = usnInput.value.trim().toUpperCase();
    const dobDay = daySelect.value;
    const dobMonth = monthSelect.value;
    const dobYear = yearSelect.value;
    const autoFill = autoFillCheckbox.checked;
    const restoreControls = restoreControlsCheckbox.checked;
    const autoSubmit = autoSubmitCheckbox.checked;

    if (!usn || !dobDay || !dobMonth || !dobYear) {
      showStatus('Please fill in USN and complete DOB.', 'error');
      return;
    }

    try {
      await chrome.storage.sync.set({
        usn,
        dobDay,
        dobMonth,
        dobYear,
        autoFill,
        restoreControls,
        autoSubmit
      });

      showStatus('Credentials saved successfully!', 'success');

      // Trigger fill on active tab if it's the portal
      await triggerFillOnActiveTab();
    } catch (err) {
      console.error('Failed to save:', err);
      showStatus('Error saving settings.', 'error');
    }
  });

  // Manual "Fill Active Tab" button
  fillBtn.addEventListener('click', async () => {
    await triggerFillOnActiveTab(true);
  });

  // Open Portal link
  const openPortalLink = document.getElementById('open-portal');
  if (openPortalLink) {
    openPortalLink.addEventListener('click', (e) => {
      e.preventDefault();
      chrome.tabs.create({ url: 'https://sims.sit.ac.in/parents/index.php' });
    });
  }

  async function triggerFillOnActiveTab(showFeedback = false) {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.url && tab.url.includes('sims.sit.ac.in')) {
        await chrome.tabs.sendMessage(tab.id, { action: 'fill' });
        if (showFeedback) showStatus('Filled on page!', 'success');
      } else if (showFeedback) {
        showStatus('Not on sims.sit.ac.in tab.', 'error');
      }
    } catch (err) {
      // Content script may not be loaded if tab hasn't refreshed yet
      if (showFeedback) showStatus('Refresh the SIMS tab once.', 'error');
    }
  }
});
