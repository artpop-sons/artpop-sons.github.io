/* ==========================================================================
   ARTPOP & SONS — Shared Mobile Navigation Toggle Controller
   ========================================================================== */
(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  if (!header) return;

  const toggle = header.querySelector('.nav-toggle');
  const nav = header.querySelector('.site-nav');
  if (!toggle || !nav) return;

  const desktopQuery = window.matchMedia('(min-width: 769px)');
  const LABEL_OPEN = 'メニューを開く';
  const LABEL_CLOSE = 'メニューを閉じる';

  function isOpen() {
    return header.classList.contains('is-nav-open');
  }

  function setOpen(open) {
    header.classList.toggle('is-nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? LABEL_CLOSE : LABEL_OPEN);
  }

  function closeNav(restoreFocus) {
    if (!isOpen()) return;
    setOpen(false);
    if (restoreFocus) {
      toggle.focus();
    }
  }

  // Toggle button click
  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!isOpen());
  });

  // Auto-close when tapping any link inside the menu
  nav.addEventListener('click', function (e) {
    const link = e.target.closest('a');
    if (link) {
      closeNav(false);
    }
  });

  // Close when clicking/tapping outside the header
  document.addEventListener('click', function (e) {
    if (isOpen() && !header.contains(e.target)) {
      closeNav(false);
    }
  });

  // Close on Escape key and return focus to toggle button
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) {
      closeNav(true);
    }
  });

  // Reset state when resizing back to desktop width
  function handleViewportChange(e) {
    if (e.matches) {
      closeNav(false);
    }
  }

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleViewportChange);
  } else if (typeof desktopQuery.addListener === 'function') {
    desktopQuery.addListener(handleViewportChange);
  }
})();
