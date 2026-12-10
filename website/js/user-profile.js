/* ===================================================================
   RetainX® - User Profile Manager
   Extracts user name from Google email and populates the header
   =================================================================== */

const UserProfile = {
  defaultEmail: 'harish.chavan@gmail.com',

  // Extract human-readable name from Google email address
  extractName: function (email) {
    if (!email || !email.includes('@')) {
      return 'Harish Chavan';
    }
    const username = email.split('@')[0];
    // Remove numbers and split by dots, hyphens, underscores, pluses
    const cleanWords = username
      .replace(/[0-9]/g, '')
      .split(/[._\-+]/)
      .filter(w => w.trim().length > 0);

    if (cleanWords.length === 0) {
      return 'Harish Chavan';
    }

    // Capitalize each word (e.g. harish -> Harish, chavan -> Chavan)
    return cleanWords
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ');
  },

  // Calculate 2-letter initials for the avatar circle
  getInitials: function (name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  },

  // Get user's first name
  getFirstName: function (name) {
    if (!name) return 'Harish';
    return name.trim().split(/\s+/)[0];
  },

  // Dynamic time-based greeting matching Image 1
  getGreeting: function () {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning,';
    if (hour < 17) return 'Good Afternoon,';
    return 'Good Evening,';
  },

  getEmail: function () {
    return localStorage.getItem('retainx_user_email') || this.defaultEmail;
  },

  setEmail: function (email) {
    if (email && email.includes('@')) {
      localStorage.setItem('retainx_user_email', email.trim());
      this.render();
    }
  },

  render: function () {
    const email = this.getEmail();
    const name = this.extractName(email);
    const firstName = this.getFirstName(name);
    const initials = this.getInitials(name);
    const greeting = this.getGreeting();

    const nameEls = document.querySelectorAll('.header-user-name');
    nameEls.forEach(el => el.innerText = name);

    const avatarEls = document.querySelectorAll('.header-avatar-initials');
    avatarEls.forEach(el => el.innerText = initials);

    const emailEls = document.querySelectorAll('.sidebar-user-email');
    emailEls.forEach(el => el.innerText = email);

    // Image 1 Welcome Card dynamically reflects user and time of day
    const greetingEls = document.querySelectorAll('.welcome-greeting-text');
    greetingEls.forEach(el => el.innerText = greeting);

    const firstNameEls = document.querySelectorAll('.welcome-user-firstname');
    firstNameEls.forEach(el => el.innerText = firstName + '!');
  },

  promptChangeEmail: function () {
    const current = this.getEmail();
    const newEmail = prompt('Enter your Google email to display your name:', current);
    if (newEmail !== null && newEmail.trim().length > 0) {
      this.setEmail(newEmail);
    }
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
