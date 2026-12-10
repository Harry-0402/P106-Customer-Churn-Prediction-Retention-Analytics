/* ===================================================================
   RetainX® - Greeting & Navigation Prefetch Manager
   =================================================================== */

const UserProfile = {
  getGreeting: function () {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning!';
    if (hour < 17) return 'Good Afternoon!';
    return 'Good Evening!';
  },

  render: function () {
    const greeting = this.getGreeting();
    document.querySelectorAll('.welcome-greeting-text').forEach((el) => {
      el.innerText = greeting;
    });
  },

  prefetchNavLinks: function () {
    const prefetched = new Set();
    const prefetch = (href) => {
      if (!href || prefetched.has(href) || href.startsWith('#')) return;
      prefetched.add(href);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = href;
      document.head.appendChild(link);
    };

    document.querySelectorAll('.sidebar-nav a.nav-item-link').forEach((a) => {
      const href = a.getAttribute('href');
      a.addEventListener('mouseenter', () => prefetch(href), { once: true, passive: true });
      a.addEventListener('touchstart', () => prefetch(href), { once: true, passive: true });
    });
  },

  initMobileNav: function () {
    const appShell = document.querySelector('.app-shell');
    const sidebar = document.querySelector('.sidebar');
    if (!appShell || !sidebar || document.querySelector('.mobile-topbar')) return;

    const topbar = document.createElement('header');
    topbar.className = 'mobile-topbar';
    topbar.innerHTML = `
      <a href="index.html" class="brand-wrapper">
        <div class="brand-symbol">SR</div>
        <span class="brand-text-title">SnackRush</span>
      </a>
      <button type="button" class="mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    `;

    const backdrop = document.createElement('div');
    backdrop.className = 'mobile-sidebar-backdrop';

    appShell.insertBefore(topbar, appShell.firstChild);
    appShell.appendChild(backdrop);

    const menuBtn = topbar.querySelector('.mobile-menu-btn');
    const closeDrawer = () => {
      sidebar.classList.remove('mobile-open');
      backdrop.classList.remove('active');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    const openDrawer = () => {
      sidebar.classList.add('mobile-open');
      backdrop.classList.add('active');
      menuBtn.setAttribute('aria-expanded', 'true');
    };

    menuBtn.addEventListener('click', () => {
      if (sidebar.classList.contains('mobile-open')) closeDrawer();
      else openDrawer();
    });
    backdrop.addEventListener('click', closeDrawer);
    sidebar.querySelectorAll('a.nav-item-link').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  },

  init: function () {
    this.render();
    this.prefetchNavLinks();
    this.initMobileNav();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  UserProfile.init();
});
