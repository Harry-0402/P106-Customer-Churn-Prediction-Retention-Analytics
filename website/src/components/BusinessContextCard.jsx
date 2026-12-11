import React, { useState, useEffect } from 'react';

export default function BusinessContextCard({ onNavigate }) {
  const [briefOpen, setBriefOpen] = useState(false);

  useEffect(() => {
    if (!briefOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setBriefOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [briefOpen]);

  const handleAction = (page) => {
    setBriefOpen(false);
    onNavigate(page);
  };

  return (
    <>
      {/* Desktop Full Section + Mobile Compact Trigger */}
      <section className="rx-context-banner" aria-label="Business Problem and Purpose">
        <div className="rx-context-top">
          <div className="rx-context-label-group">
            <span className="rx-context-pill">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <line x1="21.17" y1="8" x2="12" y2="8" />
              </svg>
              <span>BUSINESS PROBLEM &amp; PURPOSE</span>
            </span>
            <span className="rx-context-kicker">SnackRush Customer Retention Reality Check</span>
          </div>

          <div className="rx-context-actions rx-desktop-only">
            <button
              type="button"
              className="rx-context-btn-dark"
              onClick={() => onNavigate('analytics')}
            >
              Explore Churn Drivers
            </button>
            <button
              type="button"
              className="rx-context-btn-light"
              onClick={() => onNavigate('company')}
            >
              Company Profile
            </button>
          </div>

          <button
            type="button"
            className="rx-context-icon-btn rx-mobile-only"
            onClick={() => setBriefOpen(true)}
            aria-label="Read Business Problem and Purpose Brief"
            title="Read Brief"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          </button>
        </div>

        <div className="rx-grid-2 rx-desktop-only-grid">
          <div className="rx-context-box">
            <h3>The Business Problem</h3>
            <p>
              Across <strong>7,043 retail and subscription accounts</strong>, <strong>26.54% (1,869 customers)</strong> have stopped ordering—putting <strong>₹1,39,130 in monthly recurring revenue</strong> at risk. Attrition is heavily concentrated in <strong>month-to-month plans (42.71% churn)</strong>, <strong>first-year accounts (47.44% drop-off)</strong>, and <strong>manual e-check payers (45.29%)</strong>. Without early detection, SnackRush loses high-value partners before commercial teams can intervene.
            </p>
          </div>

          <div className="rx-context-box">
            <h3>Why This Dashboard Exists</h3>
            <p>
              Think of SnackRush Analytics as an early-warning retention radar. Powered by a <strong>Random Forest model (80.2% churn recall)</strong>, it helps leaders look past headline sales to spot which accounts are likely to leave, uncover the root drivers behind each risk score, and deploy targeted retention playbooks—protecting up to <strong>₹4,17,392/yr</strong> in recurring revenue.
            </p>
          </div>
        </div>
      </section>

      {/* Mobile Frosted-Glass Brief Modal */}
      {briefOpen && (
        <div
          className="rx-modal-backdrop"
          onClick={() => setBriefOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Business Problem and Purpose Brief"
        >
          <div className="rx-modal-card rx-brief-modal" onClick={(e) => e.stopPropagation()}>
            <div className="rx-modal-header">
              <div className="rx-modal-title-wrap">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--brand-primary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="4" />
                  <line x1="21.17" y1="8" x2="12" y2="8" />
                </svg>
                <h2 className="rx-modal-title">Business Problem &amp; Purpose</h2>
              </div>
              <button
                type="button"
                className="rx-modal-close"
                onClick={() => setBriefOpen(false)}
                aria-label="Close brief"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="rx-brief-stack">
              <div className="rx-context-box">
                <h3>The Business Problem</h3>
                <p>
                  Across <strong>7,043 retail and subscription accounts</strong>, <strong>26.54% (1,869 customers)</strong> have stopped ordering—putting <strong>₹1,39,130 in monthly recurring revenue</strong> at risk. Attrition is heavily concentrated in <strong>month-to-month plans (42.71% churn)</strong>, <strong>first-year accounts (47.44% drop-off)</strong>, and <strong>manual e-check payers (45.29%)</strong>. Without early detection, SnackRush loses high-value partners before commercial teams can intervene.
                </p>
              </div>

              <div className="rx-context-box">
                <h3>Why This Dashboard Exists</h3>
                <p>
                  Think of SnackRush Analytics as an early-warning retention radar. Powered by a <strong>Random Forest model (80.2% churn recall)</strong>, it helps leaders look past headline sales to spot which accounts are likely to leave, uncover the root drivers behind each risk score, and deploy targeted retention playbooks—protecting up to <strong>₹4,17,392/yr</strong> in recurring revenue.
                </p>
              </div>
            </div>

            <div className="rx-modal-footer" style={{ flexWrap: 'wrap' }}>
              <button type="button" className="rx-context-btn-dark" onClick={() => handleAction('analytics')}>
                Explore Churn Drivers
              </button>
              <button type="button" className="rx-context-btn-light" onClick={() => handleAction('company')}>
                Company Profile
              </button>
              <button type="button" className="rx-context-btn-dark" onClick={() => setBriefOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
