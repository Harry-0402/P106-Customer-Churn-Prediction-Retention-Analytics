import React, { useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import ContractFilter from '../components/ContractFilter';
import KpiCard from '../components/KpiCard';
import TickerCard from '../components/TickerCard';
import ChartPanel from '../components/ChartPanel';
import { SEGMENT_DATA, getGreeting, getTenureRisk, exportContractRiskCSV } from '../data/dashboardData';

export default function DashboardPage({ onNavigate }) {
  const [category, setCategory] = useState('All');
  const [tenureMonth, setTenureMonth] = useState(3);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [inspectedKpi, setInspectedKpi] = useState(null);

  const d = SEGMENT_DATA[category] || SEGMENT_DATA.All;
  const tenureInfo = getTenureRisk(tenureMonth, category);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 750);
    setTenureMonth(3);
  };

  return (
    <>
      <HeroBanner
        title={getGreeting()}
        subtitle="Real-time overview of customer churn, revenue at risk, and account retention insights."
        right={<ContractFilter value={category} onChange={setCategory} />}
      />

      {/* 4-Card KPI Metric Grid */}
      <div className="rx-grid-4">
        <KpiCard
          title="Overall Churn Rate"
          badge={d.kpi1Badge}
          value={d.kpi1Val}
          pill={d.kpi1Pill}
          pillVariant="rose"
          subdesc={d.kpi1Sub}
          meterTitle="73.5% Retained | 26.5% Churned"
          meterSegments={[
            { variant: 'green', width: d.kpi1RetainedPct },
            { variant: 'rose', width: d.kpi1ChurnPct },
          ]}
          footerText={d.kpi1Footer}
          footerLinkLabel="Drilldown"
          onFooterClick={() => onNavigate('analytics')}
        />

        <KpiCard
          title="Revenue at Risk"
          badge={d.kpi2Badge}
          value={d.kpi2Val}
          pill={d.kpi2Pill}
          pillVariant="amber"
          subdesc={d.kpi2Sub}
          meterTitle="25% Recoverable (₹34,782) | 75% Critical (₹1,04,348)"
          meterSegments={[
            { variant: 'emerald', width: 25 },
            { variant: 'amber', width: 75 },
          ]}
          footerText="₹34,782/mo Target Save"
          footerLinkLabel="View Plans"
          onFooterClick={() => onNavigate('retention')}
        />

        <KpiCard
          title="First-Year Churn"
          badge={d.kpi3Badge}
          value={d.kpi3Val}
          pill={d.kpi3Pill}
          pillVariant="rose"
          subdesc={d.kpi3Sub}
          meterTitle="47.44% Drop in Months 0–12"
          meterSegments={[
            { variant: 'rose', width: 47.4 },
            { variant: 'green', width: 52.6 },
          ]}
          footerText={d.kpi3Footer}
          footerLinkLabel="Cohort"
          onFooterClick={() => onNavigate('analytics')}
        />

        <div className="rx-hero-kpi-card">
          <div>
            <div className="rx-hero-kpi-top">
              <span className="rx-hero-kpi-brand">RetainX Platform</span>
              <span className="rx-pill rx-pill-emerald">Active</span>
            </div>
            <h2 className="rx-hero-kpi-title">Retention Opportunity</h2>
            <p className="rx-hero-kpi-desc">
              Spot at-risk customers early and save up to <strong>₹4,17,392/yr</strong> in recurring sales.
            </p>
          </div>

          <div className="rx-hero-kpi-actions">
            <button type="button" className="rx-btn rx-btn-mint" onClick={() => onNavigate('prediction')}>
              Predict Customer Risk
            </button>
            <button type="button" className="rx-btn rx-btn-ghost-dark" onClick={() => onNavigate('retention')}>
              Retention Plans
            </button>
          </div>
        </div>
      </div>

      {/* Supply Plan Breakdown */}
      <ChartPanel
        title="Supply Plan Breakdown"
        subtitle="Compare drop-off rates across supply plans, customer age, and payment methods"
        right={
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className={`rx-icon-btn${isRefreshing ? ' spinning' : ''}`}
              onClick={handleRefresh}
              title="Refresh Data"
              aria-label="Refresh Data"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>
            </button>
            <button
              type="button"
              className="rx-icon-btn"
              onClick={exportContractRiskCSV}
              title="Download Contract Breakdown CSV"
              aria-label="Download Contract Breakdown CSV"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
            </button>
          </div>
        }
      >
        <div className="rx-split-panel">
          {/* Left: Cohort Summary */}
          <div className="rx-cohort-box">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {d.recordsLabel}
                </span>
                <span className={`rx-pill rx-pill-${d.cohortRiskPillClass}`}>{d.cohortRiskPillText}</span>
              </div>

              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.55rem' }}>
                {d.cohortTitle}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>{d.cohortSub}</div>

              <div className="rx-big-stat">
                {d.cohortRate}
                <span className="rx-big-stat-unit">Drop-Off Rate</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                <span style={{ color: 'var(--risk-low)' }}>{d.cohortMeterLeft}</span>
                <span style={{ color: 'var(--risk-high)' }}>{d.cohortMeterRight}</span>
              </div>
              <div className="rx-meter" style={{ height: '10px', marginBottom: 0 }}>
                <div className="rx-meter-seg" style={{ width: `${d.cohortRetainedPct}%`, backgroundColor: 'var(--brand-primary)' }} />
                <div className="rx-meter-seg" style={{ width: `${d.cohortLostPct}%`, backgroundColor: 'var(--risk-high)' }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <button type="button" className="rx-btn rx-btn-primary" onClick={() => onNavigate('retention')}>
                View Retention Offers →
              </button>
              <button type="button" className="rx-btn rx-btn-outline" onClick={() => onNavigate('prediction')}>
                Check Customer Risk
              </button>
            </div>
          </div>

          {/* Right: Interactive Lifecycle Tenure Widget */}
          <div className="rx-cohort-box">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                  Churn Risk by Customer Tenure
                </span>
                <span className="rx-pill rx-pill-neutral">{tenureInfo.tag}</span>
              </div>

              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0 0 1rem' }}>
                Drag the tenure slider to evaluate how customer attrition evolves over the 72-month account lifecycle.
              </p>

              <input
                type="range"
                className="rx-range"
                min="1"
                max="60"
                value={tenureMonth}
                onChange={(e) => setTenureMonth(parseInt(e.target.value, 10))}
                aria-label="Customer tenure in months"
              />
              <div className="rx-ticks">
                <span>Month 1 (48%)</span>
                <span>Month 12 (30%)</span>
                <span>Month 24 (21%)</span>
                <span>Month 60 (6%)</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.1rem', padding: '0.75rem 0.9rem', background: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-hairline)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  Estimated Churn Risk at Month <strong>{tenureMonth}</strong>
                </span>
                <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: tenureInfo.color }}>
                  {tenureInfo.riskNum.toFixed(1)}% {tenureInfo.status}
                </strong>
              </div>
            </div>

            <div className="rx-tip-banner">
              <span>{tenureInfo.tip}</span>
            </div>
          </div>
        </div>

        {/* Bottom 4 Ticker Cards */}
        <div className="rx-grid-4" style={{ marginTop: '1.25rem' }}>
          <TickerCard
            label="First-Year Churn"
            badge={d.bot1Badge}
            value={d.bot1Val}
            valueColor={d.bot1Color}
            subtext={d.bot1Sub}
            active={inspectedKpi === 1}
            onClick={() => setInspectedKpi(1)}
          />
          <TickerCard
            label="Payment Method Risk"
            badge={d.bot2Badge}
            value={d.bot2Val}
            valueColor={d.bot2Color}
            subtext={d.bot2Sub}
            active={inspectedKpi === 2}
            onClick={() => setInspectedKpi(2)}
          />
          <TickerCard
            label="Customers Stayed"
            badge={d.bot3Badge}
            value={d.bot3Val}
            valueColor={d.bot3Color}
            subtext={d.bot3Sub}
            active={inspectedKpi === 3}
            onClick={() => setInspectedKpi(3)}
          />
          <TickerCard
            label="Prediction Accuracy"
            badge={d.bot4Badge}
            value={d.bot4Val}
            valueColor={d.bot4Color}
            subtext={d.bot4Sub}
            active={inspectedKpi === 4}
            onClick={() => setInspectedKpi(4)}
          />
        </div>
      </ChartPanel>
    </>
  );
}
