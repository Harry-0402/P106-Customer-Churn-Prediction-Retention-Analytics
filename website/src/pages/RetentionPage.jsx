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
          <button type="button" className="rx-btn rx-btn-primary" onClick={() => onNavigate('prediction')}>
            Test Account Risk
          </button>
        }
      />

      <div className="rx-grid-4">
        <TickerCard label="Critical Risk Pool" badge=">65%" value="1,284" valueColor="var(--risk-high)" subtext="Immediate retention targets" />
        <TickerCard label="MRR At Risk" badge="Monthly" value="₹1,39,130" valueColor="var(--risk-med)" subtext="Exposed subscription revenue" />
        <TickerCard label="Target 25% Save" badge="Yield" value="₹34,782/mo" valueColor="var(--risk-low)" subtext="Monthly recurring savings" />
        <TickerCard label="Projected Annual ROI" badge="Net Value" value="₹4,17,392" valueColor="var(--brand-primary)" subtext="Net annual revenue preserved" />
      </div>

      {/* 3 Retention Playbooks */}
      <div className="rx-grid-3">
        <div className="rx-card" style={{ borderTop: '3px solid var(--risk-high)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="rx-pill rx-pill-rose">High Risk (&gt;65%)</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--risk-high)' }}>Priority 1</span>
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 0.4rem' }}>Take Action Now</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: '0 0 0.85rem' }}>
            Focus on monthly buyers with high bills in their first 12 months.
          </p>
          <ul style={{ paddingLeft: '1.15rem', margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <li><strong>20% Wholesale Discount:</strong> On migrating to a 1-year annual supply contract.</li>
            <li><strong>6 Months Complimentary:</strong> Trade Merchandiser Support &amp; 100% Expiry Cover.</li>
            <li><strong>₹200 Invoice Credit:</strong> For migrating from manual electronic checks to automated auto-pay.</li>
          </ul>
        </div>

        <div className="rx-card" style={{ borderTop: '3px solid var(--risk-med)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="rx-pill rx-pill-amber">Medium Risk (35–65%)</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--risk-med)' }}>Priority 2</span>
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 0.4rem' }}>Check-In Before Renewal</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: '0 0 0.85rem' }}>
            Reach out to customers whose 1-year plan is ending soon or who are ordering less.
          </p>
          <ul style={{ paddingLeft: '1.15rem', margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <li><strong>Early-Bird Renewal:</strong> 15% discount for renewing annual supply contract 60 days early.</li>
            <li><strong>CSAT Pulse Survey:</strong> Dedicated Key Account Manager satisfaction &amp; inventory check.</li>
            <li><strong>Seeds Mix Sampling Kit:</strong> Free 4-flavour tasting display boxes.</li>
          </ul>
        </div>

        <div className="rx-card" style={{ borderTop: '3px solid var(--risk-low)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span className="rx-pill rx-pill-emerald">Low Risk (&lt;35%)</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--risk-low)' }}>Priority 3</span>
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, margin: '0 0 0.4rem' }}>Reward Loyal Partners</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: '0 0 0.85rem' }}>
            Keep long-term 2-year partners happy with perks and easy automatic billing.
          </p>
          <ul style={{ paddingLeft: '1.15rem', margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <li><strong>VIP Partner Perks:</strong> Annual partnership recognition gift &amp; priority allotment.</li>
            <li><strong>Cross-Sell Bundling:</strong> Co-branded retail display racks &amp; promotional margin bundles.</li>
            <li><strong>Referral Program:</strong> ₹500 wholesale credit for introducing new retail stockists.</li>
          </ul>
        </div>
      </div>

      {/* Campaign Matrix */}
      <ChartPanel
        title="Action Plans by Customer Risk"
        subtitle="Step-by-step outreach matched to each customer's risk level, supply plan, and reason for leaving"
        right={
          <button type="button" className="rx-btn rx-btn-outline" onClick={() => onNavigate('customers')}>
            Browse All 7,043 Customers →
          </button>
        }
      >
        <div className="rx-table-wrap">
          <table className="rx-table">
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
                  <strong style={{ color: 'var(--brand-forest)' }}>Contract Migration Sprint</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>High Risk Month-to-Month</div>
                </td>
                <td>
                  <span className="rx-pill rx-pill-rose" style={{ marginBottom: '0.25rem' }}>Tenure &lt; 12 mos</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Month-to-month + Bill &gt; ₹70</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>20% Monthly Rate Discount</strong> upon switching to a 1-year contract lock + free 6 months Technical Support.
                </td>
                <td><span className="rx-pill rx-pill-neutral">SMS &amp; Email + In-App Push</span></td>
                <td>
                  <strong style={{ color: 'var(--risk-low)' }}>32.4% Save Rate</strong>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>416 accounts saved/yr</div>
                </td>
                <td><span className="rx-pill rx-pill-emerald">Active</span></td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: 'var(--brand-forest)' }}>Trade Merchandising &amp; Expiry Cover</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Healthy Seeds Mix Stock Protection</div>
                </td>
                <td>
                  <span className="rx-pill rx-pill-amber" style={{ marginBottom: '0.25rem' }}>Healthy Seeds Mix</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>No Merchandiser &amp; No Return Cover</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Complimentary 6-Month Trade Merchandising Bundle:</strong> Bi-weekly visits, display racks, and 100% credit cover.
                </td>
                <td><span className="rx-pill rx-pill-neutral">KAM Field Visit &amp; Sample Kit</span></td>
                <td>
                  <strong style={{ color: 'var(--risk-low)' }}>28.6% Save Rate</strong>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>367 accounts saved/yr</div>
                </td>
                <td><span className="rx-pill rx-pill-emerald">Active</span></td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: 'var(--brand-forest)' }}>Auto-Pay Modernization Sprint</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Payment Friction Reduction</div>
                </td>
                <td>
                  <span className="rx-pill rx-pill-rose" style={{ marginBottom: '0.25rem' }}>Electronic Check</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Manual check payers with &gt;45% risk</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>₹200 One-Time Invoice Credit</strong> applied upon linking automated UPI / Net Banking auto-pay.
                </td>
                <td><span className="rx-pill rx-pill-neutral">Billing Portal Modal &amp; SMS</span></td>
                <td>
                  <strong style={{ color: 'var(--risk-low)' }}>24.1% Save Rate</strong>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>309 accounts saved/yr</div>
                </td>
                <td><span className="rx-pill rx-pill-emerald">Active</span></td>
              </tr>
              <tr>
                <td>
                  <strong style={{ color: 'var(--brand-forest)' }}>VIP Loyalty &amp; Renewal Lock-In</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>High-Value Account Protection</div>
                </td>
                <td>
                  <span className="rx-pill rx-pill-emerald" style={{ marginBottom: '0.25rem' }}>Tenure &gt; 24 mos</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>1-Yr or 2-Yr Contract expiring in &lt;60d</div>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <strong>Exclusive Loyalty Price Guarantee</strong> for 24 months + priority fulfillment &amp; tasting dispensers.
                </td>
                <td><span className="rx-pill rx-pill-neutral">Dedicated Account Manager</span></td>
                <td>
                  <strong style={{ color: 'var(--risk-low)' }}>41.8% Save Rate</strong>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>536 accounts saved/yr</div>
                </td>
                <td><span className="rx-pill rx-pill-emerald">Active</span></td>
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
      >
        <div className="rx-split-panel">
          <div className="rx-cohort-box" style={{ gap: '1.1rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.82rem', fontWeight: 700 }}>
                <label htmlFor="simTargetPool">High-Risk Target Pool</label>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }}>{targetPool.toLocaleString('en-IN')} accounts</span>
              </div>
              <input id="simTargetPool" type="range" className="rx-range" min="100" max="1284" step="10" value={targetPool} onChange={(e) => setTargetPool(parseInt(e.target.value, 10))} />
              <div className="rx-ticks"><span>100 accounts</span><span>1,284 max</span></div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.82rem', fontWeight: 700 }}>
                <label htmlFor="simSaveRate">Estimated Campaign Save Rate</label>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--risk-low)' }}>{saveRatePct}%</span>
              </div>
              <input id="simSaveRate" type="range" className="rx-range" min="5" max="50" step="1" value={saveRatePct} onChange={(e) => setSaveRatePct(parseInt(e.target.value, 10))} />
              <div className="rx-ticks"><span>5% Conservative</span><span>50% Optimistic</span></div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.82rem', fontWeight: 700 }}>
                <label htmlFor="simCostPerCust">Intervention Cost Per Customer</label>
                <span style={{ fontFamily: 'var(--font-mono)' }}>₹{costPerCust.toLocaleString('en-IN')}</span>
              </div>
              <input id="simCostPerCust" type="range" className="rx-range" min="100" max="1500" step="50" value={costPerCust} onChange={(e) => setCostPerCust(parseInt(e.target.value, 10))} />
              <div className="rx-ticks"><span>₹100 (SMS)</span><span>₹1,500 (VIP Gift)</span></div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem', fontSize: '0.82rem', fontWeight: 700 }}>
                <label htmlFor="simMonthlyCharge">Average Monthly Fee</label>
                <span style={{ fontFamily: 'var(--font-mono)' }}>₹{monthlyCharge.toFixed(2)}</span>
              </div>
              <input id="simMonthlyCharge" type="range" className="rx-range" min="30" max="120" step="1" value={monthlyCharge} onChange={(e) => setMonthlyCharge(parseFloat(e.target.value))} />
              <div className="rx-ticks"><span>₹30/mo</span><span>₹120/mo</span></div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="rx-grid-2">
              <TickerCard label="Subscribers Rescued" badge="Volume" value={savedCount.toLocaleString('en-IN')} valueColor="var(--risk-low)" subtext="Retained active accounts" />
              <TickerCard label="Campaign Budget" badge="Cost" value={`₹${totalCost.toLocaleString('en-IN')}`} valueColor="var(--risk-high)" subtext="Total outreach investment" />
              <TickerCard label="Gross Revenue Saved" badge="12 Months" value={`₹${annualGrossRevenue.toLocaleString('en-IN')}`} valueColor="var(--brand-primary)" subtext="Annual recurring saved" />
              <TickerCard label="Net ROI Ratio" badge="Multiple" value={`${roiMultiple}x`} valueColor="var(--risk-low)" subtext="Return on capital spent" />
            </div>

            <div className="rx-tip-banner" style={{ flexDirection: 'column', gap: '0.6rem', padding: '1.1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%' }}>
                <span style={{ fontWeight: 700 }}>Net Annual Economic Value Preserved</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.35rem', fontWeight: 800, color: netProfit >= 0 ? 'var(--risk-low)' : 'var(--risk-high)' }}>
                  {netProfit >= 0 ? `₹${netProfit.toLocaleString('en-IN')}` : `-₹${Math.abs(netProfit).toLocaleString('en-IN')}`}
                </span>
              </div>
              <div style={{ fontSize: '0.78rem' }}>
                Every ₹1 spent on targeted retention yields <strong>₹{roiMultiple}</strong> in net preserved revenue after covering campaign costs.
              </div>
              <div className="rx-meter" style={{ height: '8px', marginBottom: 0 }}>
                <div className="rx-meter-seg" style={{ width: `${costPct}%`, backgroundColor: 'var(--risk-high)' }} />
                <div className="rx-meter-seg" style={{ width: `${profitPct}%`, backgroundColor: 'var(--risk-low)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                <span>Cost: ₹{totalCost.toLocaleString('en-IN')}</span>
                <span>Net Profit: ₹{(netProfit > 0 ? netProfit : 0).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </ChartPanel>
    </>
  );
}
