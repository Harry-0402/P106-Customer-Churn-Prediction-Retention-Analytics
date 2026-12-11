import React, { useState } from 'react';
import Sidebar from './Sidebar';

export default function Layout({ activePage, onNavigate, supplyPlan, onSupplyPlanChange, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="rx-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        supplyPlan={supplyPlan}
        onSupplyPlanChange={onSupplyPlanChange}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="rx-main-wrap">
        <header className="rx-mobile-header">
          <a
            href="#dashboard"
            className="rx-mobile-brand"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigate('dashboard');
            }}
          >
            <div className="rx-brand-mark">SR</div>
            <div className="rx-brand-text">
              <span className="rx-brand-name">SnackRush</span>
              <span className="rx-brand-sub">RetainX® Analytics</span>
            </div>
          </a>

          <button
            type="button"
            className="rx-mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </header>

        <main className="rx-content">{children}</main>
      </div>
    </div>
  );
}
