import React, { useState } from 'react';
import Sidebar, { NAV_ITEMS } from './Sidebar';

const MOBILE_PRIMARY_IDS = ['dashboard', 'analytics', 'prediction', 'customers'];

export default function Layout({ activePage, onNavigate, supplyPlan, onSupplyPlanChange, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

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
