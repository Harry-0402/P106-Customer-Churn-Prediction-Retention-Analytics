import React, { useState, useMemo } from 'react';
import HeroBanner from '../components/HeroBanner';
import ChartPanel from '../components/ChartPanel';

const PRESETS = {
  high_risk: {
    tenure: 3,
    monthly: 92.5,
    contract: 'Month-to-month',
    internet: 'Healthy Seeds Mix',
    tech_support: 'No',
    online_security: 'No',
    payment: 'Electronic check',
  },
  medium_risk: {
    tenure: 18,
    monthly: 65.0,
    contract: 'One year',
    internet: 'Chips & Namkeen',
    tech_support: 'No',
    online_security: 'Yes',
    payment: 'Credit card (auto)',
  },
  low_risk: {
    tenure: 54,
    monthly: 105.0,
    contract: 'Two year',
    internet: 'Healthy Seeds Mix',
    tech_support: 'Yes',
    online_security: 'Yes',
    payment: 'Credit card (auto)',
  },
};

function calculateRisk(data) {
  let logit = -1.2;

  if (data.tenure <= 6) logit += 1.45;
  else if (data.tenure <= 12) logit += 0.95;
  else if (data.tenure <= 24) logit += 0.35;
  else if (data.tenure <= 48) logit -= 0.55;
  else logit -= 1.3;

  if (data.contract === 'Month-to-month') logit += 1.35;
  else if (data.contract === 'One year') logit -= 0.4;
  else if (data.contract === 'Two year') logit -= 1.45;

  if (data.monthly > 85) logit += 0.55;
  else if (data.monthly > 65) logit += 0.25;
  else if (data.monthly < 35) logit -= 0.35;

  if (data.internet === 'Healthy Seeds Mix' || data.internet === 'Fiber optic') logit += 0.45;
  else if (data.internet === 'Popcorn & Snacks' || data.internet === 'No Internet') logit -= 0.75;

  if (data.tech_support === 'No') logit += 0.35;
  else logit -= 0.35;

  if (data.online_security === 'No') logit += 0.25;
  else logit -= 0.25;

  if (data.payment === 'Electronic check') logit += 0.5;
  else if (data.payment.includes('auto')) logit -= 0.3;

  const prob = 1 / (1 + Math.exp(-logit));
  const clampedProb = Math.min(Math.max(prob, 0.02), 0.98);

  let riskTier = 'Low';
  let badgeClass = 'badge-neon badge-neon-emerald';
  let barColor = '#14532d';

  if (clampedProb >= 0.65) {
    riskTier = 'High';
    badgeClass = 'badge-neon badge-neon-rose';
    barColor = '#dc2626';
  } else if (clampedProb >= 0.35) {
    riskTier = 'Medium';
    badgeClass = 'badge-neon badge-neon-amber';
    barColor = '#d97706';
  }

  const drivers = [];
  if (data.contract === 'Month-to-month') {
    drivers.push('Month-to-month plan with no lock-in (highest chance of stopping orders)');
  }
  if (data.tenure <= 12) {
    drivers.push(`Newer customer (${data.tenure} months) — still in the risky first 12 months`);
  } else {
    drivers.push(`Long-term customer (${data.tenure} months of steady orders)`);
  }
  if ((data.internet === 'Healthy Seeds Mix' || data.internet === 'Fiber optic') && data.tech_support === 'No') {
    drivers.push('Orders Healthy Seeds Mix without a dedicated store support rep');
  }
  if (data.payment === 'Electronic check') {
    drivers.push('Pays by manual electronic check (slower and leads to more drop-offs)');
  }
  if (data.monthly > 80) {
    drivers.push(
      `High monthly order value (₹${data.monthly.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}/mo) without a bulk discount`
    );
  }

  let recommendation = '';
  if (riskTier === 'High') {
    recommendation =
      'Act Now: Have an account manager visit the store, offer 20% off to switch to a 1-year supply plan, and include 6 months of free merchandising support and tasting kits.';
  } else if (riskTier === 'Medium') {
    recommendation =
      'Check In Early: Reach out before their 1-year plan ends, send a free 4-flavour Seeds Mix tasting box, and offer 100% expired-stock return protection.';
  } else {
    recommendation =
      'Keep Growing: Keep automatic deliveries running smoothly, offer VIP partner pricing, and provide branded store display racks.';
  }

  return {
    percentage: Math.round(clampedProb * 100),
    riskTier,
    badgeClass,
    barColor,
    drivers,
    recommendation,
  };
}

export default function PredictionPage() {
  const [formData, setFormData] = useState(PRESETS.high_risk);

  const result = useMemo(() => calculateRisk(formData), [formData]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <HeroBanner
        title="Customer Risk Calculator"
        subtitle="Test different customer details in real time to see how likely they are to leave and what action can keep them."
        right={
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-neutral-secondary"
              style={{ fontSize: '0.78rem', padding: '0.45rem 0.85rem' }}
              onClick={() => setFormData(PRESETS.high_risk)}
            >
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#dc2626', marginRight: '4px' }} />
              <span>High Risk (Sarah - Kirana Store)</span>
            </button>
            <button
              type="button"
              className="btn-neutral-secondary"
              style={{ fontSize: '0.78rem', padding: '0.45rem 0.85rem' }}
              onClick={() => setFormData(PRESETS.medium_risk)}
            >
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#d97706', marginRight: '4px' }} />
              <span>Medium Risk (Elena - Supermarket)</span>
            </button>
            <button
              type="button"
              className="btn-neutral-secondary"
              style={{ fontSize: '0.78rem', padding: '0.45rem 0.85rem' }}
              onClick={() => setFormData(PRESETS.low_risk)}
            >
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: '#15803d', marginRight: '4px' }} />
              <span>Low Risk (Robert - Distributor)</span>
            </button>
          </div>
        }
      />

      <div className="charts-grid-2">
        <ChartPanel
          title="Customer Details"
          subtitle="Store profile, supply plan, product line, and support"
          badge="Input Parameters"
          badgeVariant="purple"
        >
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              <span>Account Relationship Tenure (Age)</span>
              <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{formData.tenure} mos</span>
            </div>
            <input
              type="range"
              className="dark-range-slider"
              min="1"
              max="72"
              value={formData.tenure}
              onChange={(e) => updateField('tenure', parseInt(e.target.value, 10))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              <span>1 Month (New Retailer)</span>
              <span>36 Months</span>
              <span>72 Months (Core Partner)</span>
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              <span>Monthly Wholesale Order Value</span>
              <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
                ₹{formData.monthly.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <input
              type="range"
              className="dark-range-slider"
              min="18"
              max="120"
              step="0.5"
              value={formData.monthly}
              onChange={(e) => updateField('monthly', parseFloat(e.target.value))}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              <span>₹18.00 (Basic Re-orders)</span>
              <span>₹65.00</span>
              <span>₹120.00 (High-Volume Tier)</span>
            </div>
          </div>

          <div style={{ marginBottom: '1.15rem' }}>
            <label htmlFor="simContract" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
              Contract Supply Agreement
            </label>
            <select
              id="simContract"
              className="form-input-dark"
              value={formData.contract}
              onChange={(e) => updateField('contract', e.target.value)}
            >
              <option value="Month-to-month">Month-to-month (Rolling Orders - High Flexibility)</option>
              <option value="One year">One year (Annual Supply Contract)</option>
              <option value="Two year">Two year (Multi-Year Distribution Partner)</option>
            </select>
          </div>

          <div style={{ marginBottom: '1.15rem' }}>
            <label htmlFor="simInternet" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
              Primary Product Category
            </label>
            <select
              id="simInternet"
              className="form-input-dark"
              value={formData.internet}
              onChange={(e) => updateField('internet', e.target.value)}
            >
              <option value="Healthy Seeds Mix">Healthy Seeds Mix (Premium Line)</option>
              <option value="Chips & Namkeen">Chips &amp; Namkeen (Traditional Line)</option>
              <option value="Popcorn & Snacks">Popcorn &amp; Basic Snacks (Standard Tier)</option>
            </select>
          </div>

          <div className="responsive-grid-2" style={{ marginBottom: '1.15rem' }}>
            <div>
              <label htmlFor="simTechSupport" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                Trade Merchandiser Support
              </label>
              <select
                id="simTechSupport"
                className="form-input-dark"
                value={formData.tech_support}
                onChange={(e) => updateField('tech_support', e.target.value)}
              >
                <option value="No">No Dedicated Merchandiser</option>
                <option value="Yes">Active KAM &amp; Merchandiser</option>
              </select>
            </div>
            <div>
              <label htmlFor="simOnlineSecurity" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                Stock Return &amp; Expiry Cover
              </label>
              <select
                id="simOnlineSecurity"
                className="form-input-dark"
                value={formData.online_security}
                onChange={(e) => updateField('online_security', e.target.value)}
              >
                <option value="No">No Return Cover (100% Retailer Risk)</option>
                <option value="Yes">100% Expiry &amp; Return Cover</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="simPayment" style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
              Settlement &amp; Payment Mechanism
            </label>
            <select
              id="simPayment"
              className="form-input-dark"
              value={formData.payment}
              onChange={(e) => updateField('payment', e.target.value)}
            >
              <option value="Electronic check">Electronic check (Manual Invoice Clearing)</option>
              <option value="Mailed check">Mailed check (Delayed Post)</option>
              <option value="Bank transfer (auto)">Bank transfer (NEFT / RTGS Autopay)</option>
              <option value="Credit card (auto)">Corporate Card (Automated Billing)</option>
            </select>
          </div>
        </ChartPanel>

        <ChartPanel
          style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          title="Risk Prediction"
          subtitle="Estimated chance of leaving"
          right={<span className={`badge ${result.badgeClass}`}>{result.riskTier} Risk</span>}
        >
          <div>
            <div style={{ textAlign: 'center', padding: '1.5rem 0 1rem' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 700 }}>
                Chance of Leaving
              </div>
              <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--color-tertiary)', lineHeight: 1.1, margin: '0.4rem 0' }}>
                {result.percentage}%
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                Likelihood of stopping orders in the next 30 days
              </div>
            </div>

            <div style={{ margin: '1.5rem 0' }}>
              <div style={{ width: '100%', height: '12px', background: '#e2ece5', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                <div style={{ width: `${result.percentage}%`, height: '100%', backgroundColor: result.barColor, transition: 'all 0.4s ease' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                <span>0% Safe</span>
                <span>35% Medium Risk</span>
                <span>65% High Risk</span>
                <span>100%</span>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Primary Risk Drivers:
              </div>
              <ul style={{ paddingLeft: '1.25rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {result.drivers.map((driver, idx) => (
                  <li key={idx} style={{ marginBottom: '0.4rem' }}>
                    {driver}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ background: 'var(--gradient-glow-card)', border: '1px solid var(--color-primary)', borderRadius: 'var(--radius-md)', padding: '1.25rem', color: '#ffffff' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-secondary)', marginBottom: '0.35rem' }}>
              <svg className="btn-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>Recommended Action to Keep Customer:</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#e2ece5', lineHeight: 1.5, margin: 0 }}>
              {result.recommendation}
            </p>
          </div>
        </ChartPanel>
      </div>
    </>
  );
}
