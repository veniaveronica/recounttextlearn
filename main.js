/* =========================================================
   RecountLearn — main.js
   Shared logic used across all pages
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  highlightActiveNav();
  initNavbarCollapseOnClick();
});

/**
 * Highlights the nav link matching the current page (data-page on <body>)
 */
function highlightActiveNav() {
  const currentPage = document.body.getAttribute('data-page');
  document.querySelectorAll('.navlearn .nav-link[data-nav]').forEach(link => {
    if (link.getAttribute('data-nav') === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
}

/**
 * Closes the mobile navbar collapse automatically after a link is tapped
 */
function initNavbarCollapseOnClick() {
  const navCollapse = document.getElementById('mainNav');
  if (!navCollapse) return;
  navCollapse.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });
}


/**
 * Small helper: scroll a material section into view when sidebar link clicked
 */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 95;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}
