import React from 'react';
import HeroBanner from '../components/HeroBanner';
import TickerCard from '../components/TickerCard';
import ChartPanel from '../components/ChartPanel';

const TIMELINE_MILESTONES = [
  {
    year: '2021',
    phase: 'Starting Phase — Market Entry & Foundation',
    badge: 'Founding Year',
    desc: 'SnackRush commenced operations with a compact manufacturing facility and an introductory product catalog consisting of chips, namkeen, and popcorn. The initial focus centered on establishing basic supply lines and local retail presence.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Nascent', tagClass: 'badge-neon-purple', text: 'Low, gradual order volumes; baseline demand patterns were still emerging and unpredictable across local stores.' },
      { title: 'Customers & Churn (Our Focus)', tag: 'Elevated Churn', tagClass: 'badge-neon-rose', focus: true, text: 'Small customer base; lower initial loyalty as trial consumers and new retailers experimented without long-term commitment.' },
      { title: 'Workforce & Operations', tag: 'Startup Team', tagClass: 'badge-neon-purple', text: 'Lean operational crew navigating startup ambiguity; foundational processes established across mixing and packing.' },
    ],
  },
  {
    year: '2022',
    phase: 'Expansion Phase — Geographic Footprint',
    badge: 'Network Growth',
    desc: 'The enterprise expanded its sales footprint into adjacent regional cities and retail chains, onboarding regional stockists and independent convenience stores.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Accelerating', tagClass: 'badge-neon-emerald', text: 'Sales grew steadily; repeat wholesale orders established predictable replenishment rhythms across expanded routes.' },
      { title: 'Customers & Churn (Our Focus)', tag: 'Stabilizing', tagClass: 'badge-neon-amber', focus: true, text: 'Customer base scaled significantly; retailer churn began leveling off as brand recognition strengthened in regional markets.' },
      { title: 'Workforce & Operations', tag: 'Hiring Scale', tagClass: 'badge-neon-purple', text: 'Expanded field sales and distribution crews to handle inventory dispatches and retailer relationship management.' },
    ],
  },
  {
    year: '2023',
    phase: 'Growth Phase — Omnichannel Distribution',
    badge: 'Volume Surge',
    desc: 'SnackRush achieved rapid growth by penetrating supermarkets, institutional buyers, quick-commerce platforms, and recurring Direct-to-Consumer snack subscriptions.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Rapid Growth', tagClass: 'badge-neon-emerald', text: 'Highest order volume velocity to date; seasonal festival spikes and high distributor re-order rates across product tiers.' },
      { title: 'Customers & Churn (Our Focus)', tag: 'Switching Risk', tagClass: 'badge-neon-amber', focus: true, text: 'Large influx of new subscribers and retail accounts; competitor counter-promotions began triggering early customer switching.' },
      { title: 'Workforce & Operations', tag: 'Capacity Strain', tagClass: 'badge-neon-rose', text: 'Significant headcount increase; fast expansion introduced operational workload pressures across logistics and packing lines.' },
    ],
  },
  {
    year: '2024',
    phase: 'New Product Phase — Healthy Seeds Mix Launch',
    badge: 'Key Analytical Event',
    badgeFmcg: true,
    cardStyle: { border: '2px solid var(--color-primary)', background: 'linear-gradient(180deg, #ffffff 0%, #f7fbf8 100%)' },
    yearStyle: { background: 'var(--color-primary)' },
    desc: (
      <>
        <strong>Major Product Diversification:</strong> SnackRush strategically entered the high-growth wellness snacking market by launching its landmark <strong>Healthy Seeds Mix</strong> across four distinct flavours: <em>Classic Salted, Peri-Peri, Tangy Masala, and Mint &amp; Herbs</em>. This created a lucrative second demand stream alongside heritage snacks.
      </>
    ),
    lenses: [
      { title: 'Sales & Demand', tag: 'New Demand Curve', tagClass: 'badge-neon-emerald', text: 'Healthy Seeds Mix created immediate demand uplift, producing new seasonal buying trends and premium price-point velocity.' },
      { title: 'Customers & Churn (Our Focus)', tag: 'Cross-Selling Boost', tagClass: 'badge-neon-emerald', focus: true, text: 'Attracted health-conscious subscribers and upscale supermarket partners; existing customers cross-purchased the new product line.' },
      { title: 'Workforce & Operations', tag: 'Specialized Roles', tagClass: 'badge-neon-purple', text: 'Recruited dedicated teams for clean roasting, specialized airtight packaging, and food-grade quality certification.' },
    ],
  },
  {
    year: '2025',
    phase: 'Challenging Phase — Input Cost Pressure & Churn Surge',
    badge: 'Critical Inflection',
    badgeStyle: { color: 'var(--accent-rose)', borderColor: '#fecdd3', background: '#fff1f2' },
    yearStyle: { background: 'var(--accent-rose)' },
    desc: 'Macroeconomic headwinds, surging raw-material prices (edible oils and premium seeds), and fierce regional price competition slowed growth rates, putting intense pressure on operating margins and testing retailer loyalty.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Growth Deceleration', tagClass: 'badge-neon-amber', text: 'Sales continued growing but at a noticeably slower pace; certain premium SKUs experienced inventory accumulation.' },
      { title: 'Customers & Churn (Our Focus)', tag: 'Peak Attrition (26.5%)', tagClass: 'badge-neon-rose', focus: true, text: 'Price-sensitive accounts and month-to-month retailers switched to competitors. Churn reached 26.54%, threatening ₹1,39,130 in monthly subscription billing.' },
      { title: 'Workforce & Operations', tag: 'Attrition Risk', tagClass: 'badge-neon-rose', text: 'Margin pressures and organizational restructuring elevated employee turnover, highlighting the need for workforce analytics.' },
    ],
  },
  {
    year: '2026',
    phase: 'Stabilisation Phase — Data-Driven Intelligence & RetainX®',
    badge: 'Active Horizon',
    badgeFmcg: true,
    badgeStyle: { background: '#ecfdf5', color: '#065f46', borderColor: '#a7f3d0' },
    cardStyle: { border: '2px solid var(--accent-emerald)', background: '#ffffff' },
    yearStyle: { background: 'var(--accent-emerald)' },
    desc: 'SnackRush transformed its decision-making by transitioning from reactive intuition to predictive machine learning analytics. Deploying RetainX® stabilized customer relationships and restored operating profitability.',
    lenses: [
      { title: 'Sales & Demand', tag: 'Optimized Inventory', tagClass: 'badge-neon-emerald', text: 'Time-series forecasting models accurately align production batching with retail replenishment, preventing overstocking and wastage.' },
      { title: 'Customers & Churn (Our Focus)', tag: '80.2% Detection Recall', tagClass: 'badge-neon-emerald', focus: true, text: 'RetainX® flags high-risk accounts before cancellation. Prescribed playbooks and contract incentives protect ₹4,17,392 in annual revenue.' },
      { title: 'Workforce & Operations', tag: 'Workforce Stability', tagClass: 'badge-neon-emerald', text: 'Optimized shift scheduling and proactive human resources retention planning reduce unnecessary manufacturing turnover.' },
    ],
  },
];

export default function CompanyPage({ onNavigate }) {
  return (
    <>
      <HeroBanner
        title="Company Profile & Strategic Journey"
        subtitle="The evolution of SnackRush from a regional snack manufacturer to an Indian FMCG enterprise, and how data-driven customer churn analytics safeguards sustainable growth."
        right={
          <a
            href="#dashboard"
            className="welcome-cta-btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('dashboard');
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="7" height="9" x="3" y="3" rx="1" />
              <rect width="7" height="5" x="14" y="3" rx="1" />
              <rect width="7" height="9" x="14" y="12" rx="1" />
              <rect width="7" height="5" x="3" y="16" rx="1" />
            </svg>
            <span>View Live Dashboard</span>
          </a>
        }
      />

      <div className="stat-ticker-row" style={{ marginBottom: '2rem', borderTop: 'none', paddingTop: 0 }}>
        <TickerCard label="Founding Year" badge="Heritage" value="2021" valueColor="var(--color-primary)" subtext="5 Years of market presence" />
        <TickerCard label="Active Account Pool" badge="Network" value="7,043" valueColor="var(--accent-emerald)" subtext="Retailers & subscribers audited" />
        <TickerCard label="2024 Flagship Launch" badge="Innovation" value="4 Flavours" valueColor="var(--color-tertiary)" subtext="Healthy Seeds Mix product line" />
        <TickerCard label="Annual Revenue Protected" badge="Net ROI" value="₹4,17,392" valueColor="var(--color-primary)" subtext="Safeguarded via RetainX® models" />
      </div>

      <ChartPanel
        title="1. Executive Background & Strategic Context"
        badge="Indian FMCG Sector"
        badgeVariant="emerald"
        style={{ marginBottom: '2rem' }}
      >
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0 }}>
            <strong>SnackRush</strong> is an Indian Fast-Moving Consumer Goods (FMCG) enterprise established in <strong>2021</strong>, specializing in modern packaged snacks and nutritious ready-to-eat foods. Founded with a modest production facility and an initial catalog centered on traditional favorites—including potato chips, gourmet namkeen, and crunchy popcorn—the enterprise steadily expanded its manufacturing infrastructure, retailer network, and geographic reach across Tier-1 and Tier-2 Indian cities.
          </p>
          <p style={{ margin: 0 }}>
            As SnackRush grew, managing commercial relationships became progressively complex. While the company's manufacturing and distribution footprint scaled, customer purchasing behavior grew increasingly competitive and price-sensitive. Losing retail distribution partners and subscription accounts (customer churn) directly causes substantial recurring revenue loss—putting over <strong>₹1,39,130 in monthly subscription revenue at risk</strong> during peak market friction.
          </p>
          <p style={{ margin: 0 }}>
            To address this challenge, SnackRush commissioned the <strong>RetainX® Customer Retention &amp; Churn Analytics Platform</strong>. This system continuously monitors <strong>7,043 commercial subscriber and retail accounts</strong>, applying machine learning algorithms to predict churn probability, identify attrition drivers, and trigger timely commercial retention playbooks before accounts discontinue orders.
          </p>
        </div>
      </ChartPanel>

      <ChartPanel
        title="2. Year-by-Year Strategic Evolution (2021 – 2026)"
        badge="Strategic Timeline"
        badgeVariant="purple"
        style={{ marginBottom: '2rem' }}
      >
        <div className="timeline-track">
          {TIMELINE_MILESTONES.map((m) => (
            <div key={m.year} className="timeline-milestone-card" style={m.cardStyle}>
              <div className="timeline-milestone-header">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span className="timeline-year-badge" style={m.yearStyle}>{m.year}</span>
                  <span className="timeline-phase-title">{m.phase}</span>
                </div>
                <span className={m.badgeFmcg ? 'company-hero-badge-fmcg' : 'asset-card-badge'} style={m.badgeStyle}>
                  {m.badge}
                </span>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.55, margin: '0 0 0.85rem 0' }}>
                {m.desc}
              </p>
              <div className="timeline-lens-grid">
                {m.lenses.map((lens) => (
                  <div key={lens.title} className={`timeline-lens-box${lens.focus ? ' churn-focus' : ''}`}>
                    <div className="lens-title-row">
                      <span className="lens-title">{lens.title}</span>
                      <span className={`badge-neon ${lens.tagClass}`} style={{ fontSize: '0.65rem' }}>{lens.tag}</span>
                    </div>
                    <div className="lens-content">{lens.text}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ChartPanel>

      <ChartPanel
        title="3. SnackRush Packaged Foods Catalog & Product Architecture"
        subtitle="Portfolio breakdown spanning heritage everyday snack lines (2021) and the flagship Healthy Seeds Mix innovation (2024)"
        badge="4 Product Categories • 12+ SKUs"
        badgeVariant="purple"
        style={{ marginBottom: '2rem' }}
      >
        <div className="product-hero-callout">
          <div className="product-hero-callout-text">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <span className="company-hero-badge-fmcg">Flagship Innovation (2024 Launch)</span>
              <span className="badge-neon badge-neon-emerald">Superfood Snacking</span>
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--color-tertiary)', marginBottom: '0.2rem' }}>
              Healthy Seeds Mix — Roasted Super-Seeds Collection
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Strategically launched in 2024 to capture India's rapid shift toward clean, wholesome snacking. 100% slow-roasted pumpkin, sunflower, watermelon, and flax seeds seasoned with natural ingredients and zero artificial preservatives.
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
            <span className="asset-card-badge" style={{ background: '#ffffff', padding: '0.35rem 0.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              High Plant Protein
            </span>
            <span className="asset-card-badge" style={{ background: '#ffffff', padding: '0.35rem 0.75rem', fontWeight: 700, color: 'var(--color-primary)' }}>
              Zero Trans-Fats
            </span>
          </div>
        </div>

        <div className="product-showcase-grid" style={{ marginBottom: '2rem' }}>
          {/* Classic Salted */}
          <div className="flavour-card-pro">
            <div>
              <div className="flavour-header-row">
                <div className="flavour-header-left">
                  <div className="flavour-icon-box green">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <div className="flavour-title-block">
                    <h4>Classic Salted</h4>
                    <span>Himalayan Rock Salt</span>
                  </div>
                </div>
                <span className="flavour-badge-tag green">● Original Blend</span>
              </div>
              <p className="flavour-desc-pro" style={{ marginTop: '0.85rem' }}>
                Slow-roasted <strong>pumpkin, sunflower, watermelon &amp; flax seeds</strong> seasoned with unrefined Himalayan pink salt for wholesome daily snacking.
              </p>
              <div className="flavour-tags-row" style={{ marginTop: '0.75rem' }}>
                <span className="flavour-chip">Zinc &amp; Magnesium Rich</span>
                <span className="flavour-chip">Daily Fitness Snacking</span>
              </div>
            </div>
            <div className="flavour-meter-wrap">
              <div className="flavour-meter-bar"><div className="flavour-meter-fill green" style={{ width: '78%' }} /></div>
              <div className="flavour-footer-metrics">
                <span className="flavour-metric-val" style={{ color: 'var(--color-primary)' }}>38.4% Repeat Orders</span>
                <span className="flavour-metric-sub">Top Retention Anchor</span>
              </div>
            </div>
          </div>

          {/* Peri-Peri */}
          <div className="flavour-card-pro">
            <div>
              <div className="flavour-header-row">
                <div className="flavour-header-left">
                  <div className="flavour-icon-box rose">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
                    </svg>
                  </div>
                  <div className="flavour-title-block">
                    <h4>Peri-Peri Spice</h4>
                    <span>African Bird's Eye Chili</span>
                  </div>
                </div>
                <span className="flavour-badge-tag rose">● Bestseller</span>
              </div>
              <p className="flavour-desc-pro" style={{ marginTop: '0.85rem' }}>
                Bold, fiery chili blend with <strong>smoked paprika, garlic &amp; citrus tang</strong> crafted as a clean, protein-packed alternative to fried chips.
              </p>
              <div className="flavour-tags-row" style={{ marginTop: '0.75rem' }}>
                <span className="flavour-chip">High Plant Protein</span>
                <span className="flavour-chip">Millennial Favorite</span>
              </div>
            </div>
            <div className="flavour-meter-wrap">
              <div className="flavour-meter-bar"><div className="flavour-meter-fill rose" style={{ width: '94%' }} /></div>
              <div className="flavour-footer-metrics">
                <span className="flavour-metric-val" style={{ color: 'var(--accent-rose)' }}>#1 Retail Velocity</span>
                <span className="flavour-metric-sub">Modern Trade Leader</span>
              </div>
            </div>
          </div>

          {/* Tangy Masala */}
          <div className="flavour-card-pro">
            <div>
              <div className="flavour-header-row">
                <div className="flavour-header-left">
                  <div className="flavour-icon-box amber">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <div className="flavour-title-block">
                    <h4>Tangy Masala</h4>
                    <span>Authentic Desi Chaat</span>
                  </div>
                </div>
                <span className="flavour-badge-tag amber">● Regional Choice</span>
              </div>
              <p className="flavour-desc-pro" style={{ marginTop: '0.85rem' }}>
                Traditional street-style chaat seasoning blending <strong>dry mango (amchur), black salt &amp; roasted cumin</strong> across toasted seed kernels.
              </p>
              <div className="flavour-tags-row" style={{ marginTop: '0.75rem' }}>
                <span className="flavour-chip">Zero Deep Frying</span>
                <span className="flavour-chip">Family Snack Pack</span>
              </div>
            </div>
            <div className="flavour-meter-wrap">
              <div className="flavour-meter-bar"><div className="flavour-meter-fill amber" style={{ width: '86%' }} /></div>
              <div className="flavour-footer-metrics">
                <span className="flavour-metric-val" style={{ color: 'var(--accent-amber)' }}>High Re-order Depth</span>
                <span className="flavour-metric-sub">Kirana Network Anchor</span>
              </div>
            </div>
          </div>

          {/* Mint & Herbs */}
          <div className="flavour-card-pro">
            <div>
              <div className="flavour-header-row">
                <div className="flavour-header-left">
                  <div className="flavour-icon-box emerald">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                    </svg>
                  </div>
                  <div className="flavour-title-block">
                    <h4>Mint &amp; Herbs</h4>
                    <span>Mediterranean Blend</span>
                  </div>
                </div>
                <span className="flavour-badge-tag emerald">● Premium Line</span>
              </div>
              <p className="flavour-desc-pro" style={{ marginTop: '0.85rem' }}>
                Refreshing <strong>spearmint, oregano &amp; wild thyme</strong> infused with cold-pressed olive oil for a calming afternoon executive desk bite.
              </p>
              <div className="flavour-tags-row" style={{ marginTop: '0.75rem' }}>
                <span className="flavour-chip">Low Glycemic Index</span>
                <span className="flavour-chip">Corporate Pantry</span>
              </div>
            </div>
            <div className="flavour-meter-wrap">
              <div className="flavour-meter-bar"><div className="flavour-meter-fill emerald" style={{ width: '74%' }} /></div>
              <div className="flavour-footer-metrics">
                <span className="flavour-metric-val" style={{ color: '#065f46' }}>+42% MoM Growth</span>
                <span className="flavour-metric-sub">B2B Corporate Choice</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ paddingTop: '1.5rem', borderTop: '1.5px solid rgba(6, 35, 18, 0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--color-tertiary)' }}>
                Heritage Packaged Snack Lines (Established 2021)
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                Core everyday high-volume snack categories that founded the SnackRush brand footprint
              </div>
            </div>
            <span className="asset-card-badge">Foundation Catalog</span>
          </div>

          <div className="heritage-grid">
            <div className="heritage-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-tertiary)' }}>Classic Potato Chips</div>
                <span className="asset-card-badge">Chips</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Golden thinly-sliced farm-fresh potatoes kettle-cooked in cold-pressed oil with nitrogen-flushed protective packaging.
              </div>
              <div style={{ fontSize: '0.75rem', color: '#475569', background: '#f8fafc', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: '1px solid #e2e8f0' }}>
                <strong>Flavours:</strong> Classic Salted, Cream &amp; Onion, Masala Punch<br />
                <strong>Pack Sizes:</strong> 30g Individual &amp; 80g Family Bag
              </div>
            </div>

            <div className="heritage-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-tertiary)' }}>Traditional Namkeen</div>
                <span className="asset-card-badge">Namkeen</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Authentic heritage recipes prepared with moth dal, gram flour, roasted peanuts, and fragrant spice infusions.
              </div>
              <div style={{ fontSize: '0.75rem', color: '#475569', background: '#f8fafc', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: '1px solid #e2e8f0' }}>
                <strong>Flavours:</strong> Bikaneri Bhujia, Khatta Meetha, Moong Dal<br />
                <strong>Pack Sizes:</strong> 150g Pouch &amp; 400g Sharing Tub
              </div>
            </div>

            <div className="heritage-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-tertiary)' }}>Gourmet Popcorn</div>
                <span className="asset-card-badge">Popcorn</span>
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Non-GMO mushroom corn kernels hot-air popped and coated in rich dairy butter and artisanal gourmet glazes.
              </div>
              <div style={{ fontSize: '0.75rem', color: '#475569', background: '#f8fafc', padding: '0.5rem 0.65rem', borderRadius: 'var(--radius-sm)', border: '1px solid #e2e8f0' }}>
                <strong>Flavours:</strong> Golden Butter, French Cheddar, Salted Caramel<br />
                <strong>Pack Sizes:</strong> 60g Ready-to-Eat Pouch &amp; 100g Tub
              </div>
            </div>
          </div>
        </div>
      </ChartPanel>
    </>
  );
}
