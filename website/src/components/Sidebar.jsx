import React, { useEffect } from 'react';
import ContractFilter from './ContractFilter';

export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    shortLabel: 'Home',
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
    shortLabel: 'Company',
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
    shortLabel: 'Drivers',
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
    shortLabel: 'Simulator',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    id: 'retention',
    label: 'Retention Playbook',
    shortLabel: 'Playbook',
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
    shortLabel: 'Customers',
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
    shortLabel: 'Docs',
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

export default function Sidebar({ activePage, onNavigate, supplyPlan, onSupplyPlanChange, mobileOpen, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSelect = (id) => {
    onClose();
    onNavigate(id);
  };

  return (
    <>
      <aside className={`rx-sidebar${mobileOpen ? ' open' : ''}`} aria-label="Main navigation">
        <div className="rx-sidebar-header">
          <a
            href="#dashboard"
            className="rx-brand"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('dashboard');
            }}
          >
            <div className="rx-brand-mark">SR</div>
            <div className="rx-brand-text">
              <span className="rx-brand-name">SnackRush</span>
              <span className="rx-brand-sub">Churn Analytics</span>
            </div>
          </a>
          <button
            type="button"
            className="rx-sidebar-close"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <ul className="rx-nav-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={`rx-nav-btn${activePage === item.id ? ' active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: '0.85rem' }}>
          <ContractFilter value={supplyPlan} onChange={onSupplyPlanChange} />
        </div>

        <div className="rx-sidebar-footer">
          <div className="rx-sidebar-footer-label">Random Forest Champion</div>
          <p className="rx-sidebar-footer-desc">
            Trained on 7,043 customer accounts with <strong>80.2% churn recall</strong>.
          </p>
          <button
            type="button"
            className="rx-sidebar-cta"
            onClick={() => handleSelect('prediction')}
          >
            <span>Open Risk Simulator</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </button>
        </div>
      </aside>

      <div
        className={`rx-backdrop${mobileOpen ? ' open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
    </>
  );
}
