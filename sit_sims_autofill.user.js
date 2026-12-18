// ==UserScript==
// @name         SIT SIMS Portal USN & DOB Autofill
// @namespace    https://github.com/devxpsh/Point-Blank
// @version      1.0.0
// @description  Autofills USN and Date of Birth dropdowns on SIT academics portal (sims.sit.ac.in)
// @author       devxpsh
// @match        *://sims.sit.ac.in/*
// @match        https://sims.sit.ac.in/parents/index.php
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  // ==========================================
  // CONFIGURATION: Enter your details here,
  // or leave blank to be prompted on first run!
  // ==========================================
  let CONFIG = {
    USN: "1SI24CI041",    // e.g. "1SI24CI041"
    DAY: "15",            // Day (1-31)
    MONTH: "08",          // Month (01-12)
    YEAR: "2005",         // Year (e.g. "2005")
    AUTO_SUBMIT: false,   // Set to true if you want to automatically click Login
  };

  // Re-enable right click & F12 inspection
  window.addEventListener('contextmenu', e => e.stopImmediatePropagation(), true);
  window.addEventListener('keydown', e => {
    if (e.key === "F12" || ((e.ctrlKey || e.metaKey) && (e.key === "U" || e.shiftKey && (e.key === "I" || e.key === "C")))) {
      e.stopImmediatePropagation();
    }
  }, true);
  if (document.body) {
    document.body.style.userSelect = "auto";
  }

  // Load from localStorage if available
  const saved = localStorage.getItem('sit_autofill_config');
  if (saved) {
    try {
      CONFIG = { ...CONFIG, ...JSON.parse(saved) };
    } catch (e) {}
  }

  function selectOption(elem, val) {
    if (!elem || !val) return;
    const targetStr = String(val).trim();
    const targetNum = parseInt(targetStr, 10);

    for (let i = 0; i < elem.options.length; i++) {
      const opt = elem.options[i];
      const optVal = opt.value.trim();
      const optText = opt.text.trim();
      const optNum = parseInt(optVal, 10);

      if (optVal === targetStr || optText.toLowerCase() === targetStr.toLowerCase() || (!isNaN(targetNum) && optNum === targetNum)) {
        elem.selectedIndex = i;
        elem.dispatchEvent(new Event('change', { bubbles: true }));
        elem.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      }
    }
  }

  function autofill() {
    const username = document.getElementById('username') || document.querySelector('input[name="username"]') || document.getElementById('myInput');
    const dd = document.getElementById('dd') || document.querySelector('select[name="dd"]');
    const mm = document.getElementById('mm') || document.querySelector('select[name="mm"]');
    const yyyy = document.getElementById('yyyy') || document.querySelector('select[name="yyyy"]');
    const passwd = document.getElementById('passwd') || document.querySelector('input[name="passwd"]');
    const submitBtn = document.querySelector('input[type="submit"].cn-login-btn') || document.querySelector('input[type="submit"][value="Login"]');

    if (!username && !dd) return;

    if (!CONFIG.USN || !CONFIG.DAY || !CONFIG.MONTH || !CONFIG.YEAR) {
      const promptUSN = prompt('Enter your USN (e.g. 1SI24CI041):', CONFIG.USN || '');
      if (!promptUSN) return;
      const promptDOB = prompt('Enter your Date of Birth (YYYY-MM-DD):', `${CONFIG.YEAR || '2005'}-${CONFIG.MONTH || '01'}-${CONFIG.DAY || '01'}`);
      if (!promptDOB) return;

      const [y, m, d] = promptDOB.split('-');
      CONFIG.USN = promptUSN.trim().toUpperCase();
      CONFIG.YEAR = y.trim();
      CONFIG.MONTH = m.trim();
      CONFIG.DAY = d.trim();
      localStorage.setItem('sit_autofill_config', JSON.stringify(CONFIG));
    }

    if (username) {
      username.value = CONFIG.USN.toUpperCase();
      username.dispatchEvent(new Event('input', { bubbles: true }));
      username.dispatchEvent(new Event('change', { bubbles: true }));
    }

    if (dd) selectOption(dd, CONFIG.DAY);
    if (mm) selectOption(mm, CONFIG.MONTH);
    if (yyyy) selectOption(yyyy, CONFIG.YEAR);

    const pad = n => String(n).padStart(2, '0');
    if (passwd) {
      passwd.value = `${CONFIG.YEAR}-${pad(CONFIG.MONTH)}-${pad(CONFIG.DAY)}`;
    }

    if (typeof window.putdate === 'function') {
      try { window.putdate(); } catch (e) {}
    }

    console.log('[SIT SIMS Autofill] Credentials filled successfully for:', CONFIG.USN);

    if (CONFIG.AUTO_SUBMIT && submitBtn) {
      setTimeout(() => submitBtn.click(), 400);
    }
  }

  // Run on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autofill);
  } else {
    autofill();
  }
})();
