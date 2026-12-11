import React from 'react';

export default function BusinessContextCard({ onNavigate }) {
  return (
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

        <div className="rx-context-actions">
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
      </div>

      <div className="rx-grid-2">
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
  );
}
