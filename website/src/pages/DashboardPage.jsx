import React, { useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import ContractFilter from '../components/ContractFilter';
import KpiCard from '../components/KpiCard';
import TickerCard from '../components/TickerCard';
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
    setTimeout(() => setIsRefreshing(false), 850);
    setTenureMonth(3);
  };

  return (
    <>
      <HeroBanner
        title={<span className="welcome-greeting-text">{getGreeting()}</span>}
        subtitle="Real-time overview of customer churn, revenue at risk, and account retention insights."
        right={<ContractFilter value={category} onChange={setCategory} />}
      />

      {/* 4-Card KPI Metric Grid */}
      <div className="staking-asset-grid">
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

        {/* Card 4: Featured Glowing Hero Card */}
        <div className="featured-hero-card">
          <div>
            <div className="featured-top-brand">
              <span className="featured-brand-name">RetainX Platform</span>
              <span className="featured-tag-pill">Active</span>
            </div>

            <div className="featured-headline">Retention Opportunity</div>

            <div className="featured-subtext">
              Spot at-risk customers early and save up to <strong>₹4,17,392/yr</strong> in recurring sales.
            </div>
          </div>

          <div className="featured-btn-group">
            <a
              href="#prediction"
              className="btn-gradient-featured"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('prediction');
              }}
            >
              <span>Predict Customer Risk</span>
            </a>
            <a
              href="#retention"
              className="btn-glass-secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('retention');
              }}
            >
              <span>Retention Plans</span>
            </a>
          </div>
        </div>
      </div>

      {/* Middle Section: Deep Dive (Contract Risk Breakdown) */}
      <div className="deep-dive-card">
        <div className="deep-dive-header">
          <div className="deep-dive-title-wrap">
            <div className="deep-dive-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <span>Supply Plan Breakdown</span>
            </div>
            <span className="deep-dive-subtitle">Compare drop-off rates across supply plans, customer age, and payment methods</span>
          </div>
          <div className="deep-dive-tools">
            <button
              className={`tool-icon-btn${isRefreshing ? ' rotating' : ''}`}
              onClick={handleRefresh}
              title="Refresh Data"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
                <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                <path d="M16 16h5v5" />
              </svg>
            </button>
            <button
              className="tool-icon-btn"
              onClick={exportContractRiskCSV}
              title="Download Contract Breakdown CSV"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" x2="12" y1="15" y2="3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="deep-dive-split">
          {/* Left: Cohort Summary */}
          <div className="cohort-summary-panel">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {d.recordsLabel}
                </span>
                <span className={`cohort-risk-pill ${d.cohortRiskPillClass}`}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'currentColor' }} />
                  <span>{d.cohortRiskPillText}</span>
                </span>
              </div>

              <div className="cohort-title-row">
                <div className="cohort-name">{d.cohortTitle}</div>
                <a
                  href="#analytics"
                  className="asset-arrow-btn"
                  title="See Full Breakdown"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('analytics');
                  }}
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              </div>

              <div className="cohort-count-sub">{d.cohortSub}</div>

              <div className="big-cohort-number">
                {d.cohortRate} <span className="big-cohort-unit">Drop-Off Rate</span>
              </div>

              <div className="cohort-meter-wrap">
                <div className="cohort-meter-header">
                  <span style={{ color: 'var(--accent-emerald)' }}>{d.cohortMeterLeft}</span>
                  <span style={{ color: 'var(--accent-rose)' }}>{d.cohortMeterRight}</span>
                </div>
                <div className="cohort-meter-bar">
                  <div className="cohort-meter-fill-retained" style={{ width: `${d.cohortRetainedPct}%` }} />
                  <div className="cohort-meter-fill-lost" style={{ width: `${d.cohortLostPct}%` }} />
                </div>
              </div>
            </div>

            <div className="cohort-action-buttons">
              <a
                href="#retention"
                className="btn-glowing-action"
                style={{ padding: '0.52rem 1.15rem' }}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('retention');
                }}
              >
                <span>View Retention Offers</span>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a
                href="#prediction"
                className="btn-outline-action"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('prediction');
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                <span>Check Customer Risk</span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Lifecycle Tenure Widget */}
          <div className="period-selector-card">
            <div>
              <div className="period-card-top">
                <div className="period-card-title">Churn Risk by Customer Tenure</div>
                <span className="period-tag-pill">{tenureInfo.tag}</span>
              </div>

              <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.45, marginBottom: '0.85rem' }}>
                Drag the tenure slider to evaluate how customer attrition evolves over the 72-month account lifecycle:
              </div>

              <div className="tenure-slider-wrap">
                <input
                  type="range"
                  className="custom-tenure-slider"
                  min="1"
                  max="60"
                  value={tenureMonth}
                  onChange={(e) => setTenureMonth(parseInt(e.target.value, 10))}
                />

                <div className="tenure-scale-ticks">
                  <span>Month 1 (48%)</span>
                  <span>Month 12 (30%)</span>
                  <span>Month 24 (21%)</span>
                  <span>Month 60 (6%)</span>
                </div>
              </div>

              <div className="tenure-calc-box">
                <span className="tenure-calc-label">
                  Estimated Churn Risk at Month <strong style={{ color: 'var(--color-tertiary)' }}>{tenureMonth}</strong>:
                </span>
                <strong className="tenure-calc-val" style={{ color: tenureInfo.color }}>
                  {tenureInfo.riskNum.toFixed(1)}% {tenureInfo.status}
                </strong>
              </div>
            </div>

            <div className="tenure-tip-box">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ flexShrink: 0 }}>
                <circle cx="12" cy="12" r="10" />
                <line x1="12" x2="12" y1="8" y2="12" />
                <line x1="12" x2="12.01" y1="16" y2="16" />
              </svg>
              <span>{tenureInfo.tip}</span>
            </div>
          </div>
        </div>

        {/* Bottom Stat Ticker Row */}
        <div className="stat-ticker-row">
          <TickerCard
            label="First-Year Churn"
            badge={d.bot1Badge}
            value={d.bot1Val}
            valueColor={d.bot1Color}
            subtext={d.bot1Sub}
            iconVariant="rose"
            active={inspectedKpi === 1}
            onClick={() => setInspectedKpi(1)}
            title="Click to inspect First-Year Churn metrics"
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            }
          />
          <TickerCard
            label="Payment Method Risk"
            badge={d.bot2Badge}
            value={d.bot2Val}
            valueColor={d.bot2Color}
            subtext={d.bot2Sub}
            iconVariant="amber"
            active={inspectedKpi === 2}
            onClick={() => setInspectedKpi(2)}
            title="Click to inspect Payment Method risk"
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect width="20" height="14" x="2" y="5" rx="2" />
                <line x1="2" x2="22" y1="10" y2="10" />
              </svg>
            }
          />
          <TickerCard
            label="Customers Stayed"
            badge={d.bot3Badge}
            value={d.bot3Val}
            valueColor={d.bot3Color}
            subtext={d.bot3Sub}
            iconVariant="emerald"
            active={inspectedKpi === 3}
            onClick={() => setInspectedKpi(3)}
            title="Click to inspect Retained Accounts"
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            }
          />
          <TickerCard
            label="Prediction Accuracy"
            badge={d.bot4Badge}
            value={d.bot4Val}
            valueColor={d.bot4Color}
            subtext={d.bot4Sub}
            iconVariant="primary"
            active={inspectedKpi === 4}
            onClick={() => setInspectedKpi(4)}
            title="Click to inspect Model Discrimination"
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            }
          />
        </div>
      </div>
    </>
  );
}
