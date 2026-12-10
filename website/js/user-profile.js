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

  init: function () {
    this.render();
    this.prefetchNavLinks();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  UserProfile.init();
});
