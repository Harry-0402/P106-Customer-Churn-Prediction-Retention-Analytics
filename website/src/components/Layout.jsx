import React, { useState } from 'react';
import Sidebar, { NAV_ITEMS } from './Sidebar';

const MOBILE_PRIMARY_IDS = ['dashboard', 'analytics', 'prediction', 'customers'];

export default function Layout({ activePage, onNavigate, supplyPlan, onSupplyPlanChange, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];
  const mobilePrimaryItems = MOBILE_PRIMARY_IDS.map((id) => NAV_ITEMS.find((n) => n.id === id)).filter(Boolean);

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
        <header className="rx-topbar">
          <div className="rx-topbar-left">
            <button
              type="button"
              className="rx-mobile-menu-btn"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div>
              <div className="rx-topbar-crumb">RetainX® OS</div>
              <div className="rx-topbar-title">{currentNav.label}</div>
            </div>
          </div>

          <div className="rx-topbar-right">
            <div className="rx-status-chip">
              <span className="rx-status-dot" />
              <span>7,043 Accounts · RF 80.2% Recall</span>
            </div>
            {activePage !== 'prediction' && (
              <button
                type="button"
                className="rx-btn rx-btn-primary"
                onClick={() => onNavigate('prediction')}
              >
                Predict Risk
              </button>
            )}
          </div>
        </header>

        <main className="rx-content">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="rx-mobile-bottom-nav" aria-label="Mobile quick navigation">
        {mobilePrimaryItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`rx-mobile-tab${activePage === item.id ? ' active' : ''}`}
            onClick={() => {
              setMobileOpen(false);
              onNavigate(item.id);
            }}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </button>
        ))}
        <button
          type="button"
          className={`rx-mobile-tab${!MOBILE_PRIMARY_IDS.includes(activePage) || mobileOpen ? ' active' : ''}`}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
          </svg>
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
