/* ========================================
   Weird Orbit Dhikr Counter — App Logic
   ======================================== */

(function () {
  'use strict';

  // --- Storage Keys ---
  const STORAGE_COUNT   = 'dhikr_count';
  const STORAGE_HISTORY = 'dhikr_history';

  // --- State ---
  let count   = 0;
  let history = [];

  // --- DOM References ---
  const countEl       = document.getElementById('count-number');
  const historyListEl = document.getElementById('history-list');
  const historyEmptyEl = document.getElementById('history-empty');
  const btnCounter    = document.getElementById('btn-counter');
  const btnReset      = document.getElementById('btn-reset');
  const modalOverlay  = document.getElementById('modal-overlay');
  const modalCount    = document.getElementById('modal-count');
  const modalCancel   = document.getElementById('modal-cancel');
  const modalConfirm  = document.getElementById('modal-confirm');

  // ========================================
  // Persistence
  // ========================================

  function loadState() {
    try {
      const savedCount = localStorage.getItem(STORAGE_COUNT);
      if (savedCount !== null) {
        count = parseInt(savedCount, 10) || 0;
      }
      const savedHistory = localStorage.getItem(STORAGE_HISTORY);
      if (savedHistory) {
        history = JSON.parse(savedHistory);
      }
    } catch (e) {
      console.warn('Failed to load state:', e);
    }
  }

  function saveCount() {
    try {
      localStorage.setItem(STORAGE_COUNT, count.toString());
    } catch (e) {
      console.warn('Failed to save count:', e);
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history));
    } catch (e) {
      console.warn('Failed to save history:', e);
    }
  }

  // ========================================
  // Rendering
  // ========================================

  function renderCount() {
    countEl.textContent = count.toString();
  }

  function renderHistory() {
    if (history.length === 0) {
      historyListEl.innerHTML = '';
      historyEmptyEl.hidden = false;
      return;
    }

    historyEmptyEl.hidden = true;
    historyListEl.innerHTML = history
      .slice()
      .reverse()
      .map(function (entry) {
        return '<li class="history-item">' +
          '<span class="history-item__count">' + entry.count + ' Zikir</span>' +
          '<span class="history-item__dot"></span>' +
          '<span>' + entry.date + '</span>' +
          '</li>';
      })
      .join('');
  }

  // ========================================
  // Haptic Feedback
  // ========================================

  function vibrate(ms) {
    if (navigator.vibrate) {
      navigator.vibrate(ms || 30);
    }
  }

  // ========================================
  // Counter Logic
  // ========================================

  function increment() {
    count++;
    saveCount();
    renderCount();
    vibrate(30);

    // Visual bump animation
    countEl.classList.add('bump');
    setTimeout(function () {
      countEl.classList.remove('bump');
    }, 100);

    // Ripple on button
    var ripple = document.createElement('span');
    ripple.className = 'ripple';
    btnCounter.appendChild(ripple);
    setTimeout(function () {
      ripple.remove();
    }, 450);
  }

  // ========================================
  // Reset Logic (with custom modal)
  // ========================================

  function showResetModal() {
    if (count === 0) {
      // Nothing to save
      return;
    }
    modalCount.textContent = count.toString();
    modalOverlay.hidden = false;
    vibrate(20);
  }

  function hideResetModal() {
    modalOverlay.hidden = true;
  }

  function confirmReset() {
    // Get current date in YYYY/MM/DD format
    var now = new Date();
    var y = now.getFullYear();
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    var dateStr = y + '/' + m + '/' + d;

    // Save session to history
    history.push({
      count: count,
      date: dateStr
    });
    saveHistory();

    // Reset counter
    count = 0;
    saveCount();

    // Update UI
    renderCount();
    renderHistory();
    hideResetModal();
    vibrate(50);
  }

  // ========================================
  // Event Listeners
  // ========================================

  btnCounter.addEventListener('click', increment);
  btnCounter.addEventListener('touchstart', function (e) {
    // Prevent double-firing on mobile
    e.preventDefault();
    increment();
  }, { passive: false });

  btnReset.addEventListener('click', showResetModal);

  modalCancel.addEventListener('click', hideResetModal);
  modalConfirm.addEventListener('click', confirmReset);

  // Close modal on overlay click
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) {
      hideResetModal();
    }
  });

  // Keyboard: Escape to close modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modalOverlay.hidden) {
      hideResetModal();
    }
  });

  // ========================================
  // Init
  // ========================================

  function init() {
    loadState();
    renderCount();
    renderHistory();

    // Register Service Worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(function (err) {
        console.warn('SW registration failed:', err);
      });
    }
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
