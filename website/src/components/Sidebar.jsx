import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="9" x="3" y="3" rx="1" />
        <rect width="7" height="5" x="14" y="3" rx="1" />
        <rect width="7" height="9" x="14" y="12" rx="1" />
        <rect width="7" height="5" x="3" y="16" rx="1" />
      </svg>
    ),
  },
  {
    id: 'company',
    label: 'Company Profile',
    badge: 'FMCG',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M3 7v14" />
        <path d="M21 7v14" />
        <path d="M9 21V11h6v10" />
        <path d="M7 3h10a2 2 0 0 1 2 2v2H5V5a2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
  {
    id: 'analytics',
    label: 'Churn Drivers',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </svg>
    ),
  },
  {
    id: 'prediction',
    label: 'Risk Simulator',
    badge: 'ML',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    id: 'retention',
    label: 'Retention Playbook',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'customers',
    label: 'Customer Explorer',
    badge: 'Live',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'about',
    label: 'Documentation',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" x2="8" y1="13" y2="13" />
        <line x1="16" x2="8" y1="17" y2="17" />
      </svg>
    ),
  },
];

export default function Sidebar({ activePage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (e, pageId) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <>
      <header className="mobile-topbar">
        <a href="#dashboard" className="brand-wrapper" onClick={(e) => handleNavClick(e, 'dashboard')}>
          <div className="brand-symbol">SR</div>
          <span className="brand-text-title">SnackRush</span>
        </a>
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </header>

      <aside className={`sidebar${mobileOpen ? ' mobile-open' : ''}`}>
        <a href="#dashboard" className="brand-wrapper" onClick={(e) => handleNavClick(e, 'dashboard')}>
          <div className="brand-symbol">SR</div>
          <span className="brand-text-title">SnackRush</span>
        </a>

        <ul className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-item-link${activePage === item.id ? ' active' : ''}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && <span className="badge-tag-mini">{item.badge}</span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="sidebar-bottom-card">
          <div className="sidebar-bottom-title">Prediction Model</div>
          <div className="sidebar-bottom-desc">
            Trained on 7,043 customer records. Delivers <strong>80.2% Churn Detection</strong>.
          </div>
          <a
            href="#prediction"
            className="btn-glowing-action"
            style={{ width: '100%', justifyContent: 'center', fontSize: '0.74rem', padding: '0.4rem 0.65rem' }}
            onClick={(e) => handleNavClick(e, 'prediction')}
          >
            <span>Predict Churn</span>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>
        </div>
      </aside>

      <div
        className={`mobile-sidebar-backdrop${mobileOpen ? ' active' : ''}`}
        onClick={() => setMobileOpen(false)}
      />
    </>
  );
}
