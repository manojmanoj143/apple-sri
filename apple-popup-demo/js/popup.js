// popup.js
(function () {
  const popup = document.getElementById('applePopup');
  const showBtn = document.getElementById('showBtn');
  const closeBtn = popup.querySelector('.close-btn');

  // default duration (ms)
  const DURATION = 3000;
  let hideTimeout = null;

  function showPopup(duration = DURATION) {
    // ensure visible
    popup.classList.remove('hidden');
    // slight delay to allow reflow then add show
    requestAnimationFrame(() => {
      popup.classList.add('show');
      popup.setAttribute('aria-hidden', 'false');
    });

    // clear existing timeout
    if (hideTimeout) clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      hidePopup();
    }, duration);
  }

  function hidePopup() {
    popup.classList.remove('show');
    popup.setAttribute('aria-hidden', 'true');
    // after transition, optionally hide from layout
    setTimeout(() => {
      popup.classList.add('hidden');
    }, 320); // should be >= CSS transition duration
  }

  // Demo button
  if (showBtn) {
    showBtn.addEventListener('click', () => showPopup());
  }

  // close button
  closeBtn.addEventListener('click', () => {
    if (hideTimeout) clearTimeout(hideTimeout);
    hidePopup();
  });

  // Auto-show on page load once (comment out if not wanted)
  window.addEventListener('load', () => {
    // show after small delay so it feels like 'from task manager'
    setTimeout(() => showPopup(), 500);
  });

  // Expose to global so your app can trigger: window.showApplePopup(durationMs)
  window.showApplePopup = showPopup;
  window.hideApplePopup = hidePopup;
})();
