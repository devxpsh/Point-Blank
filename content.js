/**
 * SIT SIMS Autofill - Content Script
 * Runs on sims.sit.ac.in pages
 */

(function () {
  'use strict';

  // Helper: show brief notification toast
  function showToast(message, isSuccess = true) {
    let toast = document.getElementById('sit-autofill-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'sit-autofill-toast';
      toast.className = 'sit-autofill-toast';
      document.body.appendChild(toast);
    }
    toast.style.borderLeftColor = isSuccess ? '#10b981' : '#f59e0b';
    toast.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${isSuccess ? '#10b981' : '#f59e0b'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        ${isSuccess 
          ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
          : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'
        }
      </svg>
      <span>${message}</span>
    `;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }

  // Restore context menu and text selection blocked by the portal
  function restoreUserControls() {
    window.addEventListener('contextmenu', (e) => {
      e.stopImmediatePropagation();
    }, true);

    window.addEventListener('keydown', (e) => {
      if (
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U' || (e.shiftKey && (e.key === 'i' || e.key === 'I' || e.key === 'c' || e.key === 'C'))))
      ) {
        e.stopImmediatePropagation();
      }
    }, true);

    if (document.body) {
      document.body.style.userSelect = 'auto';
      document.body.style.webkitUserSelect = 'auto';
    }
  }

  // Robust dropdown option selector
  function selectDropdown(selectElem, targetVal) {
    if (!selectElem || !targetVal) return false;

    const targetStr = String(targetVal).trim();
    const targetNum = parseInt(targetStr, 10);

    for (let i = 0; i < selectElem.options.length; i++) {
      const opt = selectElem.options[i];
      const optVal = opt.value.trim();
      const optText = opt.text.trim();
      const optNum = parseInt(optVal, 10);

      // Match either raw trimmed value, integer value, or visible text
      if (
        optVal === targetStr ||
        optText.toLowerCase() === targetStr.toLowerCase() ||
        (!isNaN(targetNum) && !isNaN(optNum) && optNum === targetNum)
      ) {
        selectElem.selectedIndex = i;
        selectElem.dispatchEvent(new Event('change', { bubbles: true }));
        selectElem.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      }
    }
    return false;
  }

  // Locate the portal elements
  function getElements() {
    const usernameInput =
      document.getElementById('username') ||
      document.querySelector('input[name="username"]') ||
      document.getElementById('myInput');

    const daySelect =
      document.getElementById('dd') ||
      document.querySelector('select[name="dd"]') ||
      document.querySelector('select.inputselectday');

    const monthSelect =
      document.getElementById('mm') ||
      document.querySelector('select[name="mm"]') ||
      document.querySelector('select.inputselectmon');

    const yearSelect =
      document.getElementById('yyyy') ||
      document.querySelector('select[name="yyyy"]') ||
      document.querySelector('select.inputselectyear');

    const passwdInput =
      document.getElementById('passwd') ||
      document.querySelector('input[name="passwd"]');

    const form =
      document.getElementById('login-form') ||
      document.getElementById('form-login') ||
      document.querySelector('form[name="login"]') ||
      (usernameInput ? usernameInput.closest('form') : null);

    const submitBtn =
      document.querySelector('input[type="submit"].cn-login-btn') ||
      document.querySelector('input[type="submit"][value="Login"]') ||
      (form ? form.querySelector('button[type="submit"], input[type="submit"]') : null);

    return { usernameInput, daySelect, monthSelect, yearSelect, passwdInput, form, submitBtn };
  }

  // Perform autofill with given or stored settings
  async function performAutofill(manualTrigger = false) {
    const storage = await chrome.storage.sync.get({
      usn: '',
      dobDay: '',
      dobMonth: '',
      dobYear: '',
      autoFill: true,
      autoSubmit: false,
      restoreControls: true
    });

    if (storage.restoreControls) {
      restoreUserControls();
    }

    if (!manualTrigger && !storage.autoFill) {
      return;
    }

    const { usernameInput, daySelect, monthSelect, yearSelect, passwdInput, form, submitBtn } = getElements();

    if (!usernameInput && !daySelect) {
      // Not on a login form page
      return;
    }

    if (!storage.usn || !storage.dobDay || !storage.dobMonth || !storage.dobYear) {
      if (manualTrigger) {
        showToast('Please open the extension icon and save your USN & DOB first.', false);
      } else {
        injectQuickFillPrompt();
      }
      return;
    }

    // 1. Fill USN
    if (usernameInput) {
      usernameInput.value = storage.usn.toUpperCase().trim();
      usernameInput.dispatchEvent(new Event('input', { bubbles: true }));
      usernameInput.dispatchEvent(new Event('change', { bubbles: true }));
      usernameInput.classList.add('sit-autofill-highlight');
      setTimeout(() => usernameInput.classList.remove('sit-autofill-highlight'), 1200);
    }

    // 2. Select Day
    if (daySelect) {
      selectDropdown(daySelect, storage.dobDay);
      daySelect.classList.add('sit-autofill-highlight');
      setTimeout(() => daySelect.classList.remove('sit-autofill-highlight'), 1200);
    }

    // 3. Select Month
    if (monthSelect) {
      selectDropdown(monthSelect, storage.dobMonth);
      monthSelect.classList.add('sit-autofill-highlight');
      setTimeout(() => monthSelect.classList.remove('sit-autofill-highlight'), 1200);
    }

    // 4. Select Year
    if (yearSelect) {
      selectDropdown(yearSelect, storage.dobYear);
      yearSelect.classList.add('sit-autofill-highlight');
      setTimeout(() => yearSelect.classList.remove('sit-autofill-highlight'), 1200);
    }

    // 5. Update hidden passwd field as portal expects: YYYY-MM-DD
    const pad = (n) => String(n).padStart(2, '0');
    const dayStr = pad(storage.dobDay);
    const monStr = pad(storage.dobMonth);
    const yearStr = String(storage.dobYear).trim();

    if (passwdInput) {
      passwdInput.value = `${yearStr}-${monStr}-${dayStr}`;
    }

    // Invoke portal's putdate() if present in page window
    if (typeof window.putdate === 'function') {
      try {
        window.putdate();
      } catch (err) {
        // ignore
      }
    }

    showToast(`Autofilled credentials for ${storage.usn.toUpperCase()}!`, true);

    // Optional Auto-submit (if user enabled it)
    if (storage.autoSubmit && submitBtn) {
      setTimeout(() => {
        submitBtn.click();
      }, 500);
    }
  }

  // Inject a small "Setup Autofill" or "Quick Fill" button next to form
  function injectQuickFillPrompt() {
    if (document.getElementById('sit-quick-fill-btn')) return;

    const { usernameInput } = getElements();
    if (!usernameInput) return;

    const container = usernameInput.closest('.cn-form-box') || usernameInput.parentElement;
    if (!container) return;

    const button = document.createElement('button');
    button.id = 'sit-quick-fill-btn';
    button.type = 'button';
    button.className = 'sit-quick-fill-btn';
    button.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
      SIT Autofill
    `;

    button.addEventListener('click', (e) => {
      e.preventDefault();
      performAutofill(true);
    });

    container.appendChild(button);
  }

  // Listen for manual fill triggers from popup
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'fill') {
      performAutofill(true);
      sendResponse({ status: 'ok' });
    }
  });

  // Initial trigger after DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => performAutofill(false));
  } else {
    performAutofill(false);
  }
})();
