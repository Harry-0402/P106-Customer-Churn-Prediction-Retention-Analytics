import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import FilterModal from './FilterModal';

export default function Layout({
  activePage,
  onNavigate,
  filters,
  onFilterChange,
  onClearFilters,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen || filterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, filterOpen]);

  const hasActiveFilters =
    filters.supplyPlan !== 'All' ||
    filters.riskTier !== 'All' ||
    filters.tenureRange !== 'All';

  return (
    <div className="rx-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        supplyPlan={filters.supplyPlan}
        onSupplyPlanChange={(val) => onFilterChange('supplyPlan', val)}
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
              <span className="rx-brand-sub">Churn Analytics</span>
            </div>
          </a>

          <div className="rx-mobile-header-actions">
            <button
              type="button"
              className="rx-mobile-icon-btn"
              aria-label="Open Filter Setup"
              onClick={() => setFilterOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              {hasActiveFilters && <span className="rx-filter-dot" />}
            </button>

            <button
              type="button"
              className="rx-mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        <main className="rx-content">{children}</main>
      </div>

      <FilterModal
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onChange={onFilterChange}
        onClear={onClearFilters}
      />
    </div>
  );
}
