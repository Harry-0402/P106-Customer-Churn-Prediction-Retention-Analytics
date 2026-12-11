import React, { useEffect } from 'react';

export default function FilterModal({ open, onClose, filters, onChange, onClear }) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="rx-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Filter Setup">
      <div className="rx-modal-card rx-filter-modal" onClick={(e) => e.stopPropagation()}>
        <div className="rx-modal-header">
          <div className="rx-modal-title-wrap">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
            <h2 className="rx-modal-title">Filter Setup</h2>
          </div>
          <button type="button" className="rx-modal-close" onClick={onClose} aria-label="Close filter setup">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="rx-filter-fields">
          <div className="rx-filter-field">
            <label htmlFor="modalSupplyPlan">Supply Plan</label>
            <select
              id="modalSupplyPlan"
              className="rx-input"
              value={filters.supplyPlan}
              onChange={(e) => onChange('supplyPlan', e.target.value)}
            >
              <option value="All">All Plans (7,043)</option>
              <option value="Month-to-month">Monthly Plan (3,875)</option>
              <option value="One year">1-Year Plan (1,473)</option>
              <option value="Two year">2-Year Plan (1,695)</option>
            </select>
          </div>

          <div className="rx-filter-field">
            <label htmlFor="modalRiskTier">Risk Tier</label>
            <select
              id="modalRiskTier"
              className="rx-input"
              value={filters.riskTier}
              onChange={(e) => onChange('riskTier', e.target.value)}
            >
              <option value="All">All Risk Tiers</option>
              <option value="High">High Risk (&gt;65%)</option>
              <option value="Medium">Medium Risk (35–65%)</option>
              <option value="Low">Low Risk (&lt;35%)</option>
            </select>
          </div>

          <div className="rx-filter-field">
            <label htmlFor="modalTenureRange">Tenure Window</label>
            <select
              id="modalTenureRange"
              className="rx-input"
              value={filters.tenureRange}
              onChange={(e) => onChange('tenureRange', e.target.value)}
            >
              <option value="All">All Tenures (0–72 mos)</option>
              <option value="0-12">0–12 Months (First Year)</option>
              <option value="13-24">13–24 Months</option>
              <option value="25-48">25–48 Months</option>
              <option value="49-72">49–72 Months (Loyal)</option>
            </select>
          </div>
        </div>

        <div className="rx-modal-footer">
          <button type="button" className="rx-btn-clear" onClick={onClear}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Clear All</span>
          </button>
          <button type="button" className="rx-context-btn-dark" style={{ flex: 1 }} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
