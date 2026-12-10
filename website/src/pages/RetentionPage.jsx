import React, { useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import TickerCard from '../components/TickerCard';
import ChartPanel from '../components/ChartPanel';

export default function RetentionPage({ onNavigate }) {
  const [targetPool, setTargetPool] = useState(1284);
  const [saveRatePct, setSaveRatePct] = useState(25);
  const [costPerCust, setCostPerCust] = useState(450);
  const [monthlyCharge, setMonthlyCharge] = useState(65);

  const savedCount = Math.round(targetPool * (saveRatePct / 100));
  const totalCost = targetPool * costPerCust;
  const annualGrossRevenue = Math.round(savedCount * monthlyCharge * 12);
  const netProfit = annualGrossRevenue - totalCost;
  const roiMultiple = totalCost > 0 ? (annualGrossRevenue / totalCost).toFixed(2) : '0';

  const totalBar = Math.max(totalCost + Math.max(0, netProfit), 1);
  const costPct = Math.min(100, Math.max(5, Math.round((totalCost / totalBar) * 100)));
  const profitPct = 100 - costPct;

  return (
    <>
      <HeroBanner
        title="Customer Retention Action Plans"
        subtitle="Practical actions to keep at-risk customers ordering, paired with expected yearly revenue saved."
        right={
          <a
            href="#prediction"
            className="welcome-cta-btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('prediction');
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span>Test Account Risk</span>
          </a>
        }
      />

      <div className="stat-ticker-row" style={{ marginBottom: '2rem', borderTop: 'none', paddingTop: 0 }}>
        <TickerCard label="Critical Risk Pool" badge=">65%" value="1,284" valueColor="var(--accent-rose)" subtext="Immediate retention targets" />
        <TickerCard label="MRR At Risk" badge="Monthly" value="₹1,39,130" valueColor="var(--accent-amber)" subtext="Exposed subscription revenue" />
        <TickerCard label="Target 25% Save" badge="Yield" value="₹34,782/mo" valueColor="var(--accent-emerald)" subtext="Monthly recurring savings" />
        <TickerCard label="Projected Annual ROI" badge="Net Value" value="₹4,17,392" valueColor="var(--color-primary)" subtext="Net annual revenue preserved" />
      </div>

      {/* 3 Retention Playbooks */}
      <div className="responsive-grid-3">
        <div className="chart-panel-card" style={{ borderTop: '2px solid var(--accent-rose)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="badge-neon badge-neon-rose">High Risk (&gt;65%)</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-rose)' }}>Priority 1</span>
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Take Action Now</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
            Focus on monthly buyers with high bills in their first 12 months.
          </div>
          <ul style={{ paddingLeft: '1.15rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <li><strong>20% Wholesale Discount:</strong> On migrating to a 1-year annual supply contract.</li>
            <li><strong>6 Months Complimentary:</strong> Trade Merchandiser Support &amp; 100% Expiry Cover.</li>
            <li><strong>₹200 Invoice Credit:</strong> For migrating from manual electronic checks to automated auto-pay.</li>
          </ul>
        </div>

        <div className="chart-panel-card" style={{ borderTop: '2px solid var(--accent-amber)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="badge-neon badge-neon-amber">Medium Risk (35-65%)</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-amber)' }}>Priority 2</span>
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Check-In Before Renewal</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
            Reach out to customers whose 1-year plan is ending soon or who are ordering less.
          </div>
          <ul style={{ paddingLeft: '1.15rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <li><strong>Early-Bird Renewal:</strong> 15% discount for renewing annual supply contract 60 days early.</li>
            <li><strong>CSAT Pulse Survey:</strong> Dedicated Key Account Manager satisfaction &amp; inventory check.</li>
            <li><strong>Seeds Mix Sampling Kit:</strong> Free 4-flavour tasting display boxes (Classic Salted, Peri-Peri, Tangy Masala, Mint &amp; Herbs).</li>
          </ul>
        </div>

        <div className="chart-panel-card" style={{ borderTop: '2px solid var(--accent-emerald)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="badge-neon badge-neon-emerald">Low Risk (&lt;35%)</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>Priority 3</span>
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Reward Loyal Partners</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
            Keep long-term 2-year partners happy with perks and easy automatic billing.
          </div>
          <ul style={{ paddingLeft: '1.15rem', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <li><strong>VIP Partner Perks:</strong> Annual partnership recognition gift &amp; priority production allotment.</li>
            <li><strong>Cross-Sell Bundling:</strong> Co-branded retail display racks &amp; promotional margin bundles.</li>
            <li><strong>Referral Program:</strong> ₹500 wholesale credit for introducing new retail stockists.</li>
          </ul>
        </div>
      </div>

      {/* Campaign Matrix */}
      <ChartPanel
        title="Action Plans by Customer Risk"
        subtitle="Step-by-step outreach matched to each customer's risk level, supply plan, and reason for leaving"
        style={{ marginBottom: '2rem' }}
        right={
          <a
            href="#customers"
            className="welcome-cta-btn"
            style={{ padding: '0.45rem 0.95rem', fontSize: '0.78rem' }}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('customers');
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '14px', height: '14px' }}>
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Browse All 7,043 Customers</span>
          </a>
        }
      >
        <div className="modern-table-container">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Plan Name</th>
                <th>Who It's For</th>
                <th>Offer &amp; Incentive</th>
                <th>How to Reach Them</th>
                <th>Average Save Rate</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>Contract Migration Sprint</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>High Risk Month-to-Month</div>
                </td>
                <td>
                  <span className="badge-neon badge-neon-rose" style={{ marginBottom: '0.25rem', display: 'inline-block' }}>Tenure &lt; 12 mos</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Month-to-month + Bill &gt; ₹70</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>20% Monthly Rate Discount</strong> upon switching to a 1-year contract lock + free 6 months Technical Support.
                </td>
                <td><span className="badge-neon badge-neon-purple">SMS &amp; Email + In-App Push</span></td>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>32.4% Save Rate</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>416 accounts saved/yr</div>
                </td>
                <td>
                  <span className="asset-status-pill green">
                    <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><circle cx="3" cy="3" r="3" /></svg>
                    Active
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>Trade Merchandising &amp; Expiry Cover</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Healthy Seeds Mix Stock Protection</div>
                </td>
                <td>
                  <span className="badge-neon badge-neon-amber" style={{ marginBottom: '0.25rem', display: 'inline-block' }}>Healthy Seeds Mix</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>No Dedicated Merchandiser &amp; No Return Cover</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Complimentary 6-Month Trade Merchandising Bundle:</strong> Bi-weekly field visits, branded counter display racks, and 100% credit note cover for unsold/damaged stock.
                </td>
                <td><span className="badge-neon badge-neon-purple">KAM Field Visit &amp; Sample Kit</span></td>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>28.6% Save Rate</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>367 accounts saved/yr</div>
                </td>
                <td>
                  <span className="asset-status-pill green">
                    <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><circle cx="3" cy="3" r="3" /></svg>
                    Active
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>Auto-Pay Modernization Sprint</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Payment Friction Reduction</div>
                </td>
                <td>
                  <span className="badge-neon badge-neon-rose" style={{ marginBottom: '0.25rem', display: 'inline-block' }}>Electronic Check</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Manual check payers with &gt;45% churn risk</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>₹200 One-Time Invoice Credit</strong> applied directly to next cycle upon linking automated UPI / Net Banking auto-pay.
                </td>
                <td><span className="badge-neon badge-neon-purple">Billing Portal Modal &amp; SMS</span></td>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>24.1% Save Rate</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>309 accounts saved/yr</div>
                </td>
                <td>
                  <span className="asset-status-pill green">
                    <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><circle cx="3" cy="3" r="3" /></svg>
                    Active
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--color-primary)' }}>VIP Loyalty &amp; Renewal Lock-In</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>High-Value Account Protection</div>
                </td>
                <td>
                  <span className="badge-neon badge-neon-emerald" style={{ marginBottom: '0.25rem', display: 'inline-block' }}>Tenure &gt; 24 mos</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>1-Year or 2-Year Contract expiring in &lt;60 days</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  <strong>Exclusive Loyalty Price Guarantee</strong> for 24 months + priority wholesale order fulfillment and complimentary Seeds Mix tasting dispensers.
                </td>
                <td><span className="badge-neon badge-neon-purple">Dedicated Account Manager</span></td>
                <td>
                  <div style={{ fontWeight: 700, color: 'var(--accent-emerald)' }}>41.8% Save Rate</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b' }}>536 accounts saved/yr</div>
                </td>
                <td>
                  <span className="asset-status-pill green">
                    <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><circle cx="3" cy="3" r="3" /></svg>
                    Active
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </ChartPanel>

      {/* ROI Simulator */}
      <ChartPanel
        title="Retention Budget & Savings Calculator"
        subtitle="Adjust your budget and expected save rate to estimate how much yearly revenue you can protect"
        badge="Financial Model"
        badgeVariant="purple"
        style={{ marginBottom: '2rem' }}
      >
        <div className="responsive-grid-calc">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', background: '#ffffff', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1.5px solid rgba(6, 35, 18, 0.08)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label htmlFor="simTargetPool" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>High-Risk Target Pool</label>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-primary)', fontFamily: 'monospace' }}>
                  {targetPool.toLocaleString('en-IN')} accounts
                </span>
              </div>
              <input
                type="range"
                id="simTargetPool"
                className="dark-range-slider"
                min="100"
                max="1284"
                step="10"
                value={targetPool}
                onChange={(e) => setTargetPool(parseInt(e.target.value, 10))}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                <span>100 accounts</span>
                <span>Max Pool (1,284)</span>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label htmlFor="simSaveRate" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>Estimated Campaign Save Rate</label>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'monospace' }}>{saveRatePct}%</span>
              </div>
              <input
                type="range"
                id="simSaveRate"
                className="dark-range-slider"
                min="5"
                max="50"
                step="1"
                value={saveRatePct}
                onChange={(e) => setSaveRatePct(parseInt(e.target.value, 10))}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                <span>Conservative (5%)</span>
                <span>Optimistic (50%)</span>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label htmlFor="simCostPerCust" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>Intervention Cost Per Customer</label>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-tertiary)', fontFamily: 'monospace' }}>
                  ₹{costPerCust.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                id="simCostPerCust"
                className="dark-range-slider"
                min="100"
                max="1500"
                step="50"
                value={costPerCust}
                onChange={(e) => setCostPerCust(parseInt(e.target.value, 10))}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                <span>₹100 (Digital/SMS)</span>
                <span>₹1,500 (Executive Gift)</span>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label htmlFor="simMonthlyCharge" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>Average Monthly Fee</label>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-tertiary)', fontFamily: 'monospace' }}>
                  ₹{monthlyCharge.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                id="simMonthlyCharge"
                className="dark-range-slider"
                min="30"
                max="120"
                step="1"
                value={monthlyCharge}
                onChange={(e) => setMonthlyCharge(parseFloat(e.target.value))}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                <span>₹30/mo</span>
                <span>₹120/mo</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="responsive-grid-2">
              <TickerCard
                label="Subscribers Rescued"
                badge="Volume"
                value={savedCount.toLocaleString('en-IN')}
                valueColor="var(--accent-emerald)"
                subtext="Retained active accounts"
                style={{ background: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1.5px solid rgba(6, 35, 18, 0.08)' }}
                valueStyle={{ fontSize: '1.75rem' }}
              />
              <TickerCard
                label="Campaign Budget"
                badge="Cost"
                value={`₹${totalCost.toLocaleString('en-IN')}`}
                valueColor="var(--accent-rose)"
                subtext="Total outreach investment"
                style={{ background: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1.5px solid rgba(6, 35, 18, 0.08)' }}
                valueStyle={{ fontSize: '1.75rem' }}
              />
              <TickerCard
                label="Gross Revenue Saved"
                badge="12 Months"
                value={`₹${annualGrossRevenue.toLocaleString('en-IN')}`}
                valueColor="var(--color-primary)"
                subtext="Annual recurring billing saved"
                style={{ background: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1.5px solid rgba(6, 35, 18, 0.08)' }}
                valueStyle={{ fontSize: '1.75rem' }}
              />
              <TickerCard
                label="Net ROI Ratio"
                badge="Multiple"
                value={`${roiMultiple}x`}
                valueColor="var(--accent-emerald)"
                subtext="Net return on capital spent"
                style={{ background: '#ffffff', padding: '1.15rem', borderRadius: 'var(--radius-md)', border: '1.5px solid rgba(6, 35, 18, 0.08)' }}
                valueStyle={{ fontSize: '1.75rem' }}
              />
            </div>

            <div style={{ background: '#f0fdf4', border: '1.5px solid #bbf7d0', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#166534' }}>Net Annual Economic Value Preserved:</span>
                <span style={{ fontSize: '1.45rem', fontWeight: 800, color: netProfit >= 0 ? '#15803d' : '#dc2626', fontFamily: 'monospace' }}>
                  {netProfit >= 0 ? `₹${netProfit.toLocaleString('en-IN')}` : `-₹${Math.abs(netProfit).toLocaleString('en-IN')}`}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem', color: '#166534', lineHeight: 1.5, marginBottom: '0.85rem' }}>
                Every ₹1 spent on targeted retention yields <strong>₹{roiMultiple}</strong> in net preserved revenue after covering all campaign incentive costs.
              </div>
              <div style={{ background: '#dcfce7', borderRadius: 'var(--radius-pill)', height: '10px', overflow: 'hidden', display: 'flex' }}>
                <div style={{ background: 'var(--accent-rose)', width: `${costPct}%`, height: '100%', transition: 'width 0.25s ease' }} title="Intervention Cost" />
                <div style={{ background: 'var(--accent-emerald)', width: `${profitPct}%`, height: '100%', transition: 'width 0.25s ease' }} title="Net Saved Value" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginTop: '0.35rem', color: '#475569' }}>
                <span>■ Campaign Cost: ₹{totalCost.toLocaleString('en-IN')}</span>
                <span>■ Net Profit: ₹{(netProfit > 0 ? netProfit : 0).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </ChartPanel>

      {/* Directory Callout Banner */}
      <div className="directory-callout-card">
        <div className="directory-callout-left">
          <div className="directory-callout-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="directory-callout-text">
            <h3 className="directory-callout-title">Looking For Individual Customer Accounts?</h3>
            <p className="directory-callout-desc">
              Browse, search, sort, and paginate through the complete directory of 7,043 subscriber records with calculated risk scores, billing profiles, and tailored retention playbooks.
            </p>
          </div>
        </div>
        <div className="directory-callout-right">
          <a
            href="#customers"
            className="directory-callout-btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('customers');
            }}
          >
            <span>Open Customer Directory</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '15px', height: '15px' }}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}
