import React from 'react';
import HeroBanner from '../components/HeroBanner';
import TickerCard from '../components/TickerCard';
import ChartPanel from '../components/ChartPanel';

const TIMELINE_MILESTONES = [
  {
    year: '2021',
    phase: 'Starting Phase — Market Entry & Foundation',
    badge: 'Founding Year',
    desc: 'SnackRush commenced operations with a compact manufacturing facility and an introductory product catalog consisting of chips, namkeen, and popcorn.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Nascent', pill: 'rx-pill-neutral', text: 'Low, gradual order volumes; baseline demand patterns were still emerging across local stores.' },
      { title: 'Customers & Churn', tag: 'Elevated Churn', pill: 'rx-pill-rose', focus: true, text: 'Small customer base; lower initial loyalty as trial consumers experimented without commitment.' },
      { title: 'Workforce & Operations', tag: 'Startup Team', pill: 'rx-pill-neutral', text: 'Lean operational crew navigating startup ambiguity; foundational mixing and packing lines.' },
    ],
  },
  {
    year: '2022',
    phase: 'Expansion Phase — Geographic Footprint',
    badge: 'Network Growth',
    desc: 'Expanded sales footprint into adjacent regional cities and retail chains, onboarding regional stockists and convenience stores.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Accelerating', pill: 'rx-pill-emerald', text: 'Sales grew steadily; repeat wholesale orders established predictable replenishment rhythms.' },
      { title: 'Customers & Churn', tag: 'Stabilizing', pill: 'rx-pill-amber', focus: true, text: 'Customer base scaled significantly; retailer churn began leveling off as brand recognition grew.' },
      { title: 'Workforce & Operations', tag: 'Hiring Scale', pill: 'rx-pill-neutral', text: 'Expanded field sales and distribution crews to handle inventory dispatches.' },
    ],
  },
  {
    year: '2023',
    phase: 'Growth Phase — Omnichannel Distribution',
    badge: 'Volume Surge',
    desc: 'Achieved rapid growth by penetrating supermarkets, institutional buyers, quick-commerce platforms, and recurring D2C snack subscriptions.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Rapid Growth', pill: 'rx-pill-emerald', text: 'Highest order volume velocity to date; seasonal festival spikes and high distributor re-order rates.' },
      { title: 'Customers & Churn', tag: 'Switching Risk', pill: 'rx-pill-amber', focus: true, text: 'Large influx of new subscribers; competitor counter-promotions began triggering early switching.' },
      { title: 'Workforce & Operations', tag: 'Capacity Strain', pill: 'rx-pill-rose', text: 'Significant headcount increase; fast expansion introduced operational workload pressures.' },
    ],
  },
  {
    year: '2024',
    phase: 'New Product Phase — Healthy Seeds Mix Launch',
    badge: 'Key Analytical Event',
    highlight: true,
    yearBg: 'var(--brand-primary)',
    desc: 'Strategically entered the wellness snacking market by launching Healthy Seeds Mix across four flavours: Classic Salted, Peri-Peri, Tangy Masala, and Mint & Herbs.',
    lenses: [
      { title: 'Sales & Demand', tag: 'New Demand Curve', pill: 'rx-pill-emerald', text: 'Healthy Seeds Mix created immediate demand uplift and premium price-point velocity.' },
      { title: 'Customers & Churn', tag: 'Cross-Selling Boost', pill: 'rx-pill-emerald', focus: true, text: 'Attracted health-conscious subscribers; existing customers cross-purchased the new line.' },
      { title: 'Workforce & Operations', tag: 'Specialized Roles', pill: 'rx-pill-neutral', text: 'Recruited dedicated teams for clean roasting, airtight packaging, and food-grade QA.' },
    ],
  },
  {
    year: '2025',
    phase: 'Challenging Phase — Input Cost Pressure & Churn Surge',
    badge: 'Critical Inflection',
    yearBg: 'var(--risk-high)',
    desc: 'Macroeconomic headwinds, surging raw-material prices, and regional price competition slowed growth rates and tested retailer loyalty.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Growth Deceleration', pill: 'rx-pill-amber', text: 'Sales continued growing at a slower pace; certain premium SKUs saw inventory accumulation.' },
      { title: 'Customers & Churn', tag: 'Peak Attrition (26.5%)', pill: 'rx-pill-rose', focus: true, text: 'Month-to-month retailers switched to competitors. Churn reached 26.54%, threatening ₹1,39,130/mo.' },
      { title: 'Workforce & Operations', tag: 'Attrition Risk', pill: 'rx-pill-rose', text: 'Margin pressures elevated turnover, highlighting the need for analytics.' },
    ],
  },
  {
    year: '2026',
    phase: 'Stabilisation Phase — Data-Driven Intelligence & RetainX®',
    badge: 'Active Horizon',
    highlight: true,
    yearBg: 'var(--risk-low)',
    desc: 'Transformed decision-making from reactive intuition to predictive machine learning analytics. Deploying RetainX® stabilized customer relationships.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Optimized Inventory', pill: 'rx-pill-emerald', text: 'Time-series forecasting aligns production batching with retail replenishment.' },
      { title: 'Customers & Churn', tag: '80.2% Detection Recall', pill: 'rx-pill-emerald', focus: true, text: 'RetainX® flags high-risk accounts early, protecting ₹4,17,392 in annual revenue.' },
      { title: 'Workforce & Operations', tag: 'Workforce Stability', pill: 'rx-pill-emerald', text: 'Optimized shift scheduling and proactive retention planning reduce turnover.' },
    ],
  },
];

const FLAVOURS = [
  { name: 'Classic Salted', sub: 'Himalayan Rock Salt', tag: 'Original Blend', pill: 'rx-pill-emerald', width: 78, color: 'var(--brand-primary)', metric: '38.4% Repeat Orders', desc: 'Slow-roasted pumpkin, sunflower, watermelon & flax seeds seasoned with unrefined Himalayan pink salt.' },
  { name: 'Peri-Peri Spice', sub: "African Bird's Eye Chili", tag: 'Bestseller', pill: 'rx-pill-rose', width: 94, color: 'var(--risk-high)', metric: '#1 Retail Velocity', desc: 'Bold chili blend with smoked paprika, garlic & citrus tang crafted as a clean alternative to fried chips.' },
  { name: 'Tangy Masala', sub: 'Authentic Desi Chaat', tag: 'Regional Choice', pill: 'rx-pill-amber', width: 86, color: 'var(--risk-med)', metric: 'High Re-order Depth', desc: 'Street-style chaat seasoning blending dry mango (amchur), black salt & roasted cumin.' },
  { name: 'Mint & Herbs', sub: 'Mediterranean Blend', tag: 'Premium Line', pill: 'rx-pill-emerald', width: 74, color: 'var(--risk-low)', metric: '+42% MoM Growth', desc: 'Refreshing spearmint, oregano & wild thyme infused with cold-pressed olive oil.' },
];

export default function CompanyPage({ onNavigate }) {
  return (
    <>
      <HeroBanner
        title="Company Profile & Strategic Journey"
        subtitle="The evolution of SnackRush from a regional snack manufacturer to an Indian FMCG enterprise, and how RetainX® safeguards sustainable growth."
        right={
          <button type="button" className="rx-btn rx-btn-primary" onClick={() => onNavigate('dashboard')}>
            View Live Dashboard
          </button>
        }
      />

      <div className="rx-grid-4">
        <TickerCard label="Founding Year" badge="Heritage" value="2021" valueColor="var(--brand-primary)" subtext="5 Years of market presence" />
        <TickerCard label="Active Account Pool" badge="Network" value="7,043" valueColor="var(--risk-low)" subtext="Retailers & subscribers audited" />
        <TickerCard label="2024 Flagship Launch" badge="Innovation" value="4 Flavours" valueColor="var(--text-primary)" subtext="Healthy Seeds Mix product line" />
        <TickerCard label="Annual Revenue Protected" badge="Net ROI" value="₹4,17,392" valueColor="var(--brand-primary)" subtext="Safeguarded via RetainX® models" />
      </div>

      <ChartPanel title="1. Executive Background & Strategic Context" badge="Indian FMCG Sector" badgeVariant="emerald">
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <p style={{ margin: 0 }}>
            <strong>SnackRush</strong> is an Indian Fast-Moving Consumer Goods (FMCG) enterprise established in <strong>2021</strong>, specializing in modern packaged snacks and nutritious ready-to-eat foods across Tier-1 and Tier-2 Indian cities.
          </p>
          <p style={{ margin: 0 }}>
            As SnackRush scaled, losing retail distribution partners and subscription accounts directly put over <strong>₹1,39,130 in monthly subscription revenue at risk</strong> during peak market friction.
          </p>
          <p style={{ margin: 0 }}>
            To address this challenge, SnackRush commissioned the <strong>RetainX® Customer Retention &amp; Churn Analytics Platform</strong>, continuously monitoring <strong>7,043 commercial subscriber and retail accounts</strong>.
          </p>
        </div>
      </ChartPanel>

      <ChartPanel title="2. Year-by-Year Strategic Evolution (2021 – 2026)" badge="Strategic Timeline">
        <div className="rx-timeline">
          {TIMELINE_MILESTONES.map((m) => (
            <div key={m.year} className={`rx-milestone${m.highlight ? ' highlight' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                  <span className="rx-year-badge" style={m.yearBg ? { background: m.yearBg } : undefined}>{m.year}</span>
                  <strong style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>{m.phase}</strong>
                </div>
                <span className="rx-pill rx-pill-neutral">{m.badge}</span>
              </div>
              <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>{m.desc}</p>
              <div className="rx-lens-grid">
                {m.lenses.map((l) => (
                  <div key={l.title} className={`rx-lens-box${l.focus ? ' focus' : ''}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
                      <strong style={{ fontSize: '0.76rem', color: 'var(--text-primary)' }}>{l.title}</strong>
                      <span className={`rx-pill ${l.pill}`} style={{ fontSize: '0.64rem', padding: '0.12rem 0.45rem' }}>{l.tag}</span>
                    </div>
                    <div>{l.text}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ChartPanel>

      <ChartPanel
        title="3. SnackRush Packaged Foods Catalog"
        subtitle="Healthy Seeds Mix innovation (2024) and heritage snack lines (2021)"
        badge="4 Categories • 12+ SKUs"
      >
        <div className="rx-grid-2" style={{ marginBottom: '1.25rem' }}>
          {FLAVOURS.map((f) => (
            <div key={f.name} className="rx-cohort-box" style={{ gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>{f.name}</strong>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{f.sub}</div>
                </div>
                <span className={`rx-pill ${f.pill}`}>{f.tag}</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{f.desc}</p>
              <div>
                <div className="rx-meter" style={{ height: '6px', marginBottom: '0.45rem' }}>
                  <div className="rx-meter-seg" style={{ width: `${f.width}%`, backgroundColor: f.color }} />
                </div>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: f.color }}>{f.metric}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="rx-grid-3">
          <div className="rx-ticker-card">
            <div className="rx-kpi-top">
              <strong style={{ fontSize: '0.9rem' }}>Classic Potato Chips</strong>
              <span className="rx-pill rx-pill-neutral">Chips</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0.5rem 0 0' }}>
              Kettle-cooked in cold-pressed oil. Flavours: Classic Salted, Cream &amp; Onion, Masala Punch (30g / 80g).
            </p>
          </div>
          <div className="rx-ticker-card">
            <div className="rx-kpi-top">
              <strong style={{ fontSize: '0.9rem' }}>Traditional Namkeen</strong>
              <span className="rx-pill rx-pill-neutral">Namkeen</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0.5rem 0 0' }}>
              Heritage recipes with moth dal &amp; gram flour. Flavours: Bikaneri Bhujia, Khatta Meetha, Moong Dal (150g / 400g).
            </p>
          </div>
          <div className="rx-ticker-card">
            <div className="rx-kpi-top">
              <strong style={{ fontSize: '0.9rem' }}>Gourmet Popcorn</strong>
              <span className="rx-pill rx-pill-neutral">Popcorn</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: '0.5rem 0 0' }}>
              Hot-air popped non-GMO corn. Flavours: Golden Butter, French Cheddar, Salted Caramel (60g / 100g).
            </p>
          </div>
        </div>
      </ChartPanel>
    </>
  );
}
