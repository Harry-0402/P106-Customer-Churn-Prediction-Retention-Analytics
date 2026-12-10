/**
 * Customer Churn Prediction System - Executive Presentation Generator
 * Built using PptxGenJS following Claude-Grade Presentation Standards.
 * Theme: Executive Navy & Clean Tech (Professional Data Science / CRM Analytics)
 */

const path = require('path');
const pptxgen = require('pptxgenjs');

// 16:9 LAYOUT_WIDE coordinates (13.333" x 7.5")
const SLIDE_WIDTH = 13.333;
const SLIDE_HEIGHT = 7.5;
const MARGIN_LEFT = 0.8;
const MARGIN_RIGHT = 0.8;
const CONTENT_WIDTH = SLIDE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT; // 11.733"
const HEADER_TOP = 0.6;
const BODY_TOP = 2.0;
const FOOTER_Y = 7.0;

// Curated 5-Tone Design Palette (Executive Navy & Emerald Tech)
const theme = {
  name: 'INTERN Choice Executive Deck',
  bg: 'F8FAFC',          // Slate 50 Off-White
  cardBg: 'FFFFFF',      // Crisp White Container
  cardBorder: 'E2E8F0',  // Slate 200 Border
  primary: '0F172A',     // Slate 900 High Contrast Text
  accent: '2563EB',      // Royal Blue Accent
  accentMuted: 'DBEAFE', // Soft Blue Pill
  emerald: '059669',     // Emerald Green Success/Loyalty
  emeraldMuted: 'D1FAE5',// Soft Green Pill
  rose: 'E11D48',        // Rose Red (Critical Risk)
  roseMuted: 'FFE4E6',   // Soft Rose Pill
  amber: 'D97706',       // Amber Warning
  amberMuted: 'FEF3C7',  // Soft Amber Pill
  textPrimary: '0F172A', // Slate 900
  textMuted: '64748B',   // Slate 500
  fontHeader: 'Calibri',
  fontBody: 'Calibri'
};

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.author = 'INTERN Choice - Data Science Team';
pres.title = 'Customer Churn Prediction System Using Machine Learning and Business Analytics';

// Utility: Header Component
function addHeader(slide, { tracker = '', title = '', subtitle = '', badge = null }) {
  if (tracker) {
    slide.addText(tracker.toUpperCase(), {
      x: MARGIN_LEFT,
      y: HEADER_TOP,
      w: 8.5,
      h: 0.25,
      fontSize: 10,
      bold: true,
      color: theme.accent,
      fontFace: theme.fontHeader,
      charSpacing: 1.5
    });
  }

  const titleY = tracker ? HEADER_TOP + 0.28 : HEADER_TOP;
  slide.addText(title, {
    x: MARGIN_LEFT,
    y: titleY,
    w: 9.8,
    h: 0.52,
    fontSize: 21,
    bold: true,
    color: theme.primary,
    fontFace: theme.fontHeader
  });

  if (subtitle) {
    slide.addText(subtitle, {
      x: MARGIN_LEFT,
      y: titleY + 0.54,
      w: 10.0,
      h: 0.42,
      fontSize: 12.5,
      color: theme.textMuted,
      fontFace: theme.fontBody
    });
  }

  if (badge) {
    slide.addShape('roundRect', {
      x: SLIDE_WIDTH - MARGIN_RIGHT - 2.5,
      y: HEADER_TOP + 0.1,
      w: 2.5,
      h: 0.36,
      rectRadius: 0.18,
      fill: { color: badge.bg || theme.accentMuted }
    });
    slide.addText(badge.text, {
      x: SLIDE_WIDTH - MARGIN_RIGHT - 2.5,
      y: HEADER_TOP + 0.12,
      w: 2.5,
      h: 0.32,
      fontSize: 9.5,
      bold: true,
      align: 'center',
      color: badge.color || theme.accent,
      fontFace: theme.fontHeader
    });
  }

  // Slide Footer
  slide.addText('INTERN Choice · Customer Churn Prediction System | 15-Day Industrial Project', {
    x: MARGIN_LEFT,
    y: FOOTER_Y,
    w: 8.5,
    h: 0.3,
    fontSize: 9,
    color: theme.textMuted,
    fontFace: theme.fontBody
  });
}

// Utility: Card Container
function addCard(slide, { x, y, w, h, bg = theme.cardBg, border = theme.cardBorder, radius = 0.08 }) {
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: radius,
    fill: { color: bg },
    line: { color: border, width: 1 }
  });
}

// Utility: Pill Badge
function addBadge(slide, { x, y, w = 1.6, h = 0.3, text, bg = theme.accentMuted, color = theme.accent }) {
  slide.addShape('roundRect', {
    x,
    y,
    w,
    h,
    rectRadius: 0.15,
    fill: { color: bg }
  });
  slide.addText(text, {
    x,
    y: y + 0.02,
    w,
    h: h - 0.04,
    fontSize: 9,
    bold: true,
    align: 'center',
    color: color,
    fontFace: theme.fontHeader
  });
}

// ==============================================================================
// SLIDE 1: HERO TITLE SLIDE (Dark Obsidian / Executive Cover)
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: '0F172A' };

  // Inner decorative container
  slide.addShape('roundRect', {
    x: 0.8,
    y: 0.8,
    w: SLIDE_WIDTH - 1.6,
    h: SLIDE_HEIGHT - 1.6,
    rectRadius: 0.12,
    fill: { color: '162235' },
    line: { color: '24324D', width: 1.5 }
  });

  // Top Program Pill
  slide.addShape('roundRect', {
    x: 1.5,
    y: 1.4,
    w: 4.2,
    h: 0.38,
    rectRadius: 0.19,
    fill: { color: '1E3A8A' }
  });
  slide.addText('INTERN CHOICE · 15-DAY INDUSTRIAL INTERNSHIP', {
    x: 1.5,
    y: 1.42,
    w: 4.2,
    h: 0.34,
    fontSize: 10,
    bold: true,
    color: '60A5FA',
    align: 'center',
    fontFace: theme.fontHeader,
    charSpacing: 1.2
  });

  // Main Project Headline
  slide.addText('Customer Churn Prediction System\nUsing Machine Learning & Business Analytics', {
    x: 1.5,
    y: 2.1,
    w: 10.3,
    h: 1.8,
    fontSize: 36,
    bold: true,
    color: 'FFFFFF',
    fontFace: theme.fontHeader,
    lineSpacing: 40
  });

  // Subtitle / Narrative
  slide.addText(
    'An enterprise-grade CRM intelligence pipeline designed to proactively identify at-risk customers, uncover root causes of attrition, and protect recurring revenue through algorithmic risk tiering and interactive Power BI dashboards.',
    {
      x: 1.5,
      y: 4.15,
      w: 10.0,
      h: 0.8,
      fontSize: 14.5,
      color: '94A3B8',
      fontFace: theme.fontBody,
      lineSpacing: 22
    }
  );

  // 4 Bottom Metadata Cards
  const meta = [
    { label: 'DOMAIN', val: 'Customer & CRM Analytics' },
    { label: 'PROJECT DURATION', val: '15 Days (Structured Fast-Track)' },
    { label: 'CHAMPION ML MODEL', val: 'Tuned Random Forest (80.2% Recall)' },
    { label: 'DATABASE & BI STACK', val: 'MySQL 8.0 & Power BI' }
  ];

  meta.forEach((m, idx) => {
    const cardX = 1.5 + idx * 2.6;
    slide.addShape('roundRect', {
      x: cardX,
      y: 5.25,
      w: 2.45,
      h: 0.95,
      rectRadius: 0.08,
      fill: { color: '1E293B' },
      line: { color: '334155', width: 1 }
    });

    slide.addText(m.label, {
      x: cardX + 0.15,
      y: 5.35,
      w: 2.15,
      h: 0.22,
      fontSize: 8.5,
      bold: true,
      color: '38BDF8',
      fontFace: theme.fontHeader
    });

    slide.addText(m.val, {
      x: cardX + 0.15,
      y: 5.62,
      w: 2.15,
      h: 0.48,
      fontSize: 12.5,
      bold: true,
      color: 'F8FAFC',
      fontFace: theme.fontHeader
    });
  });
}

// ==============================================================================
// SLIDE 2: BUSINESS PROBLEM & EXECUTIVE SUMMARY (SCQA Framework)
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'Executive Summary & Problem Statement',
    title: 'Proactive Churn Analytics Eliminates Costly Reactive Customer Retention',
    subtitle: 'Structuring the business imperative from silent revenue attrition to high-precision predictive intervention.'
  });

  const scqa = [
    {
      phase: 'SITUATION',
      tag: 'Industry Baseline',
      bg: 'E0F2FE',
      accent: '0369A1',
      title: 'High Cost of Acquisition vs Retention',
      desc: 'Acquiring a new customer costs 5x to 7x more than retaining an existing account. In subscription ecosystems across Telecom, Banking, Insurance, and E-commerce, long-term customer lifetime value (CLV) is the sole driver of sustainable enterprise profitability.'
    },
    {
      phase: 'COMPLICATION',
      tag: 'The Core Friction',
      bg: 'FFE4E6',
      accent: 'BE123C',
      title: 'Silent Attrition & 26.5% Baseline Churn',
      desc: 'Traditional CRM strategies are fundamentally reactive: satisfaction surveys and cancellation feedback arrive after the customer has already terminated services. Unmonitored attrition leads to substantial monthly recurring revenue (MRR) drain and customer defection to competitors.'
    },
    {
      phase: 'QUESTION',
      tag: 'The Technical Problem',
      bg: 'FEF3C7',
      accent: 'B45309',
      title: 'How to Detect Attrition 60 Days Ahead?',
      desc: 'How can organizations leverage historical behavior, demographics, transaction frequency, and contract structures to accurately forecast churn probability before contract expiration, allowing sales and support teams to intervene proactively?'
    },
    {
      phase: 'ANSWER',
      tag: 'INTERN Choice Solution',
      bg: 'DCFCE7',
      accent: '15803D',
      title: 'End-to-End Predictive ML & Power BI',
      desc: 'Engineered an automated pipeline in MySQL and Python deploying an 80.20% recall Random Forest model paired with a 3-tier customer risk classification matrix and executive Power BI retention dashboard, delivering an audited 4.8x net ROI.'
    }
  ];

  const cardW = 2.75;
  const gap = 0.24;

  scqa.forEach((item, i) => {
    const x = MARGIN_LEFT + i * (cardW + gap);
    const y = BODY_TOP;
    const h = 4.6;

    addCard(slide, { x, y, w: cardW, h });

    // Category Strip
    slide.addShape('roundRect', {
      x: x + 0.2,
      y: y + 0.25,
      w: cardW - 0.4,
      h: 0.35,
      rectRadius: 0.06,
      fill: { color: item.bg }
    });
    slide.addText(`${item.phase} · ${item.tag}`, {
      x: x + 0.2,
      y: y + 0.27,
      w: cardW - 0.4,
      h: 0.31,
      fontSize: 9,
      bold: true,
      color: item.accent,
      align: 'center',
      fontFace: theme.fontHeader
    });

    // Card Title
    slide.addText(item.title, {
      x: x + 0.2,
      y: y + 0.78,
      w: cardW - 0.4,
      h: 0.6,
      fontSize: 15,
      bold: true,
      color: theme.primary,
      fontFace: theme.fontHeader
    });

    // Separator line
    slide.addShape('rect', {
      x: x + 0.2,
      y: y + 1.48,
      w: cardW - 0.4,
      h: 0.02,
      fill: { color: theme.cardBorder }
    });

    // Description
    slide.addText(item.desc, {
      x: x + 0.2,
      y: y + 1.62,
      w: cardW - 0.4,
      h: 2.7,
      fontSize: 11,
      color: theme.textPrimary,
      fontFace: theme.fontBody,
      lineSpacing: 17,
      valign: 'top'
    });
  });
}

// ==============================================================================
// SLIDE 3: SYSTEM ARCHITECTURE & TECHNICAL STACK
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'System Architecture & Technical Specifications',
    title: 'Multi-Tier Analytical Pipeline Engineered with MySQL, Python & Power BI',
    subtitle: 'Production-ready architecture designed to meet all hardware, software, and database requirements from the project specification.'
  });

  const tiers = [
    {
      kicker: 'TIER 1 · DATA INGESTION & STORAGE',
      title: 'Relational Database Layer',
      bullets: [
        'Hardware Environment: Intel Core i5/i7 Processor, 8 GB RAM, 256 GB SSD on Windows 11.',
        'Database Engine: MySQL 8.0 relational database with normalized customer tables.',
        'SQL Pipelines: Automated DDL scripts, foreign key integrity constraints, and indexed views.',
        'Data Security: Secure connection protocols, role-based access, and PII anonymization.'
      ]
    },
    {
      kicker: 'TIER 2 · ANALYTICS & MACHINE LEARNING',
      title: 'Python Modeling & Preprocessing Engine',
      bullets: [
        'Core Language & Environment: Python 3.10+ executed inside Jupyter Notebook and VS Code.',
        'Data Manipulation: Pandas for schema transformation and NumPy for vectorized math.',
        'Modeling Algorithms: Scikit-Learn (Logistic Regression, Decision Trees, Random Forest) & XGBoost.',
        'Feature Pipeline: ColumnTransformer with One-Hot encoding, StandardScaler, and SMOTE balancing.'
      ]
    },
    {
      kicker: 'TIER 3 · BUSINESS INTELLIGENCE & CRM',
      title: 'Executive Power BI Dashboard',
      bullets: [
        'Dashboard Platform: Microsoft Power BI Desktop connected to MySQL and Python ML exports.',
        'DAX Analytics: Custom measures for active churn rate, ARR at risk, and first-year drop-off.',
        'Visual Drilldowns: Real-time interactive slicers for contract tenure, payment method, and risk score.',
        'Actionable CRM Lists: Auto-generated priority intervention rosters for customer success teams.'
      ]
    }
  ];

  const colW = 3.75;
  const gap = 0.24;

  tiers.forEach((t, i) => {
    const x = MARGIN_LEFT + i * (colW + gap);
    const y = BODY_TOP;
    const h = 4.6;

    addCard(slide, { x, y, w: colW, h });

    addBadge(slide, {
      x: x + 0.25,
      y: y + 0.25,
      w: 2.8,
      h: 0.28,
      text: t.kicker
    });

    slide.addText(t.title, {
      x: x + 0.25,
      y: y + 0.68,
      w: colW - 0.5,
      h: 0.45,
      fontSize: 16,
      bold: true,
      color: theme.primary,
      fontFace: theme.fontHeader
    });

    slide.addShape('rect', {
      x: x + 0.25,
      y: y + 1.25,
      w: colW - 0.5,
      h: 0.02,
      fill: { color: theme.cardBorder }
    });

    const formattedBullets = t.bullets.map(b => ({
      text: b + '\n\n',
      options: {
        bullet: { type: 'bullet', code: '2022' },
        fontSize: 11,
        color: theme.textPrimary,
        fontFace: theme.fontBody,
        lineSpacing: 17
      }
    }));

    slide.addText(formattedBullets, {
      x: x + 0.25,
      y: y + 1.45,
      w: colW - 0.5,
      h: 2.9,
      valign: 'top'
    });
  });
}

// ==============================================================================
// SLIDE 4: 15-DAY STRUCTURED PROJECT EXECUTION ROADMAP
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'Execution Timeline & Methodology',
    title: '15-Day Milestone Roadmap from Initial Scoping to Production Delivery',
    subtitle: 'Disciplined chronological progression covering all 6 phases of the industrial project methodology.'
  });

  const phases = [
    {
      num: 1,
      range: 'DAYS 1–4',
      name: 'Ingestion & Database Setup',
      bullets: [
        'Days 1–2: Project onboarding at INTERN Choice, environment setup (Python, MySQL, Power BI).',
        'Days 3–4: Data collection, relational schema creation in MySQL, CSV ingestion & integrity audit.'
      ]
    },
    {
      num: 2,
      range: 'DAYS 5–8',
      name: 'EDA & Preprocessing',
      bullets: [
        'Days 5–6: Missing value imputation, outlier detection, One-Hot encoding, and scaling pipelines.',
        'Days 7–8: Exploratory Data Analysis, bivariate correlation testing, and Chi-Square statistical validation.'
      ]
    },
    {
      num: 3,
      range: 'DAYS 9–12',
      name: 'ML Modeling & Tuning',
      bullets: [
        'Days 9–10: Baseline model training (Logistic Regression, Decision Trees) and SMOTE class balancing.',
        'Days 11–12: Random Forest & XGBoost implementation, 5-fold cross-validation, and GridSearchCV tuning.'
      ]
    },
    {
      num: 4,
      range: 'DAYS 13–15',
      name: 'BI, Testing & Delivery',
      bullets: [
        'Days 13–14: Power BI dashboard design, DAX measures, 3-tier risk segmentation, and retention playbook.',
        'Day 15: System integration testing, model performance validation, final report, and project presentation.'
      ]
    }
  ];

  const colW = 2.75;
  const gap = 0.24;

  phases.forEach((ph, i) => {
    const x = MARGIN_LEFT + i * (colW + gap);
    const y = BODY_TOP;
    const h = 4.6;

    addCard(slide, { x, y, w: colW, h });

    // Step Number Badge (Circle/Pill)
    slide.addShape('roundRect', {
      x: x + 0.2,
      y: y + 0.25,
      w: 0.45,
      h: 0.45,
      rectRadius: 0.1,
      fill: { color: theme.accent }
    });
    slide.addText(String(ph.num), {
      x: x + 0.2,
      y: y + 0.28,
      w: 0.45,
      h: 0.4,
      fontSize: 14,
      bold: true,
      color: 'FFFFFF',
      align: 'center',
      fontFace: theme.fontHeader
    });

    slide.addText(ph.range, {
      x: x + 0.75,
      y: y + 0.25,
      w: colW - 0.95,
      h: 0.2,
      fontSize: 9,
      bold: true,
      color: theme.accent,
      fontFace: theme.fontHeader
    });

    slide.addText(ph.name, {
      x: x + 0.75,
      y: y + 0.45,
      w: colW - 0.95,
      h: 0.45,
      fontSize: 14,
      bold: true,
      color: theme.primary,
      fontFace: theme.fontHeader
    });

    slide.addShape('rect', {
      x: x + 0.2,
      y: y + 1.15,
      w: colW - 0.4,
      h: 0.02,
      fill: { color: theme.cardBorder }
    });

    const formatted = ph.bullets.map(b => ({
      text: b + '\n\n',
      options: {
        bullet: { type: 'bullet', code: '2022' },
        fontSize: 11,
        color: theme.textPrimary,
        fontFace: theme.fontBody,
        lineSpacing: 17
      }
    }));

    slide.addText(formatted, {
      x: x + 0.2,
      y: y + 1.35,
      w: colW - 0.4,
      h: 3.0,
      valign: 'top'
    });
  });
}

// ==============================================================================
// SLIDE 5: DATA PROFILING & FEATURE ENGINEERING PIPELINE
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'Data Preprocessing & Feature Engineering',
    title: 'Transforming Raw Customer Records into High-Signal Predictive Vectors',
    subtitle: 'Systematic pipeline eliminating data leakage, handling class imbalance, and generating high-impact features.'
  });

  const cards = [
    {
      badge: 'HYGIENE & PREPROCESSING',
      title: 'Data Cleaning & Validation',
      items: [
        'Audited 7,043 customer accounts across demographics, billing, and behavioral usage metrics.',
        'Treated missing total charges using median spend imputation conditioned on customer tenure brackets.',
        'Audited and standardized categorical labels; verified zero duplicated primary account IDs.',
        'Stratified 80/20 train-test split guaranteeing identical churn class distribution across sets.'
      ]
    },
    {
      badge: 'TRANSFORMATION PIPELINE',
      title: 'Encoding & Resampling Pipeline',
      items: [
        'One-Hot Encoding applied to non-ordinal features (Payment Method, Contract Type, Service Categories).',
        'StandardScaler applied to continuous numeric values (Monthly Charges, Total Charges, Tenure).',
        'Applied SMOTE (Synthetic Minority Over-sampling) on training split to resolve 26.5% imbalance.',
        'Evaluated Variance Inflation Factor (VIF) to detect and remove severe multicollinear dependencies.'
      ]
    },
    {
      badge: 'FEATURE ENGINEERING',
      title: 'Synthetic Predictive Signals',
      items: [
        'Tenure-to-Spend Ratio: Identifies premium accounts paying above-average rates with minimal tenure.',
        'Support Dependency Index: Flags accounts lacking technical support, device protection, or onboarding.',
        'Payment Friction Factor: Highlights friction-heavy manual electronic check payments vs. autopay.',
        'Multi-Service Bundle Metric: Quantifies account stickiness based on total adopted service offerings.'
      ]
    }
  ];

  const colW = 3.75;
  const gap = 0.24;

  cards.forEach((c, i) => {
    const x = MARGIN_LEFT + i * (colW + gap);
    const y = BODY_TOP;
    const h = 4.6;

    addCard(slide, { x, y, w: colW, h });

    addBadge(slide, {
      x: x + 0.25,
      y: y + 0.25,
      w: 2.6,
      h: 0.28,
      text: c.badge
    });

    slide.addText(c.title, {
      x: x + 0.25,
      y: y + 0.68,
      w: colW - 0.5,
      h: 0.45,
      fontSize: 16,
      bold: true,
      color: theme.primary,
      fontFace: theme.fontHeader
    });

    slide.addShape('rect', {
      x: x + 0.25,
      y: y + 1.25,
      w: colW - 0.5,
      h: 0.02,
      fill: { color: theme.cardBorder }
    });

    const formatted = c.items.map(it => ({
      text: it + '\n\n',
      options: {
        bullet: { type: 'bullet', code: '2022' },
        fontSize: 11,
        color: theme.textPrimary,
        fontFace: theme.fontBody,
        lineSpacing: 17
      }
    }));

    slide.addText(formatted, {
      x: x + 0.25,
      y: y + 1.45,
      w: colW - 0.5,
      h: 2.9,
      valign: 'top'
    });
  });
}

// ==============================================================================
// SLIDE 6: EXPLORATORY DATA ANALYSIS & CHURN CORRELATES
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'Exploratory Data Analysis (EDA)',
    title: 'Tenure, Contract Terms, and Payment Methods Dictate Customer Longevity',
    subtitle: 'Empirical statistical analysis uncovering the core behavioral drivers behind customer attrition.'
  });

  const kpis = [
    {
      val: '42.71%',
      label: 'Month-to-Month Contract Churn',
      sub: '55% of total accounts operate on rolling monthly contracts with zero switching barrier.',
      delta: 'vs 2.83% on 2-Yr',
      color: theme.rose
    },
    {
      val: '47.44%',
      label: 'First-Year Churn Window (0–12m)',
      sub: '1,037 accounts lost in year one; attrition drops sharply to under 14% after month 18.',
      delta: 'Peak Onboarding Risk',
      color: theme.rose
    },
    {
      val: '45.29%',
      label: 'Electronic Check Payment Churn',
      sub: 'Electronic check users experience 45.3% attrition vs. 15.2% for automated bank transfer / card.',
      delta: '3x Payment Friction',
      color: theme.amber
    },
    {
      val: '3.2x Risk',
      label: 'Unsupported Account Exposure',
      sub: 'Accounts lacking tech support or dedicated account management churn at 3.2x the baseline rate.',
      delta: 'Support Criticality',
      color: theme.accent
    }
  ];

  const gridW = (CONTENT_WIDTH - 0.3) / 2;
  const gridH = 2.15;

  kpis.forEach((k, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = MARGIN_LEFT + col * (gridW + 0.3);
    const y = BODY_TOP + row * (gridH + 0.3);

    addCard(slide, { x, y, w: gridW, h: gridH });

    // Stat Number
    slide.addText(k.val, {
      x: x + 0.3,
      y: y + 0.25,
      w: 3.2,
      h: 0.75,
      fontSize: 36,
      bold: true,
      color: k.color,
      fontFace: theme.fontHeader
    });

    // Badge
    addBadge(slide, {
      x: x + 3.6,
      y: y + 0.45,
      w: 1.8,
      h: 0.32,
      text: k.delta,
      bg: k.color === theme.rose ? theme.roseMuted : theme.accentMuted,
      color: k.color === theme.rose ? theme.rose : theme.accent
    });

    // Label
    slide.addText(k.label.toUpperCase(), {
      x: x + 0.3,
      y: y + 1.08,
      w: gridW - 0.6,
      h: 0.28,
      fontSize: 10.5,
      bold: true,
      color: theme.primary,
      fontFace: theme.fontHeader,
      charSpacing: 0.8
    });

    // Subtext
    slide.addText(k.sub, {
      x: x + 0.3,
      y: y + 1.4,
      w: gridW - 0.6,
      h: 0.6,
      fontSize: 11,
      color: theme.textMuted,
      fontFace: theme.fontBody,
      lineSpacing: 16
    });
  });
}

// ==============================================================================
// SLIDE 7: MACHINE LEARNING BENCHMARKING & MODEL SELECTION
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'Model Evaluation & Benchmark Selection',
    title: 'Tuned Random Forest Champion Delivers 80.20% Recall & 0.840 ROC-AUC',
    subtitle: 'Systematic evaluation of 4 classification algorithms prioritized to minimize costly false-negative errors.'
  });

  const tableData = [
    [
      { text: 'Model Architecture', options: { bold: true, fill: { color: '1E3A8A' }, color: 'FFFFFF' } },
      { text: 'ROC-AUC', options: { bold: true, fill: { color: '1E3A8A' }, color: 'FFFFFF' } },
      { text: 'Recall (Target)', options: { bold: true, fill: { color: '1E3A8A' }, color: 'FFFFFF' } },
      { text: 'Precision', options: { bold: true, fill: { color: '1E3A8A' }, color: 'FFFFFF' } },
      { text: 'F1-Score', options: { bold: true, fill: { color: '1E3A8A' }, color: 'FFFFFF' } },
      { text: 'Operational Assessment', options: { bold: true, fill: { color: '1E3A8A' }, color: 'FFFFFF' } }
    ],
    [
      { text: 'Logistic Regression (Baseline)', options: { bold: true } },
      { text: '0.792' },
      { text: '72.10%' },
      { text: '61.40%' },
      { text: '0.663' },
      { text: 'Fast linear baseline; struggles with non-linear interactions' }
    ],
    [
      { text: 'Decision Tree Classifier', options: { bold: true } },
      { text: '0.745' },
      { text: '68.30%' },
      { text: '58.70%' },
      { text: '0.631' },
      { text: 'High visual interpretability; prone to variance & leaf overfitting' }
    ],
    [
      { text: 'Tuned Random Forest (Champion)', options: { bold: true, color: '15803D', fill: { color: 'ECFDF5' } } },
      { text: '0.840', options: { bold: true, color: '15803D', fill: { color: 'ECFDF5' } } },
      { text: '80.20%', options: { bold: true, color: '15803D', fill: { color: 'ECFDF5' } } },
      { text: '68.40%', options: { bold: true, color: '15803D', fill: { color: 'ECFDF5' } } },
      { text: '0.738', options: { bold: true, color: '15803D', fill: { color: 'ECFDF5' } } },
      { text: 'CHAMPION: Optimal trade-off capturing 8 out of 10 churners', options: { bold: true, color: '15803D', fill: { color: 'ECFDF5' } } }
    ],
    [
      { text: 'Gradient Boosted Trees (XGBoost)', options: { bold: true } },
      { text: '0.835' },
      { text: '78.50%' },
      { text: '67.10%' },
      { text: '0.723' },
      { text: 'Competitive ensemble; slightly higher latency during batch inference' }
    ]
  ];

  slide.addTable(tableData, {
    x: MARGIN_LEFT,
    y: BODY_TOP,
    w: CONTENT_WIDTH,
    rowH: 0.6,
    colW: [3.2, 1.3, 1.6, 1.3, 1.3, 3.033],
    fontSize: 10.5,
    fontFace: theme.fontBody,
    align: 'center',
    valign: 'middle',
    border: { pt: 1, color: 'CBD5E1' }
  });

  // Takeaway Callout Box
  const calloutY = BODY_TOP + 3.1;
  addCard(slide, { x: MARGIN_LEFT, y: calloutY, w: CONTENT_WIDTH, h: 1.4, bg: 'EFF6FF', border: 'BFDBFE' });

  slide.addText('STRATEGIC SELECTION RATIONALE: RECALL-FIRST OBJECTIVE', {
    x: MARGIN_LEFT + 0.3,
    y: calloutY + 0.18,
    w: 6.0,
    h: 0.25,
    fontSize: 10,
    bold: true,
    color: theme.accent,
    fontFace: theme.fontHeader
  });

  slide.addText(
    'In customer retention economics, a False Negative (failing to detect a churner who leaves) incurs the full loss of customer LTV (₹12,000+), while a False Positive (offering a retention incentive to a customer who would have stayed) costs merely ₹300–₹500. Tuned Random Forest was selected as champion because its 80.20% Recall maximizes caught churners while preserving a 68.40% Precision to prevent sales rep fatigue.',
    {
      x: MARGIN_LEFT + 0.3,
      y: calloutY + 0.45,
      w: CONTENT_WIDTH - 0.6,
      h: 0.85,
      fontSize: 11,
      color: theme.textPrimary,
      fontFace: theme.fontBody,
      lineSpacing: 17
    }
  );
}

// ==============================================================================
// SLIDE 8: CUSTOMER RISK SEGMENTATION & RETENTION PLAYBOOK
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'CRM Retention Strategy Playbook',
    title: 'Three-Tier Risk Architecture Dictates Targeted Trade Interventions',
    subtitle: 'Replacing blanket discounts with targeted algorithmic interventions matched to customer risk probability.'
  });

  const tiers = [
    {
      badge: 'TIER 1 · CRITICAL RISK',
      score: 'Churn Probability > 65% (1,284 Accounts)',
      color: theme.rose,
      bg: theme.roseMuted,
      objective: 'Emergency Account Save within 48 Hours',
      bullets: [
        'Mandatory Key Account Manager (KAM) on-site store audit / senior rep phone call.',
        '15% Annual Contract Renewal Margin Incentive to lock in 12-month commitment.',
        '100% Expiry & Damaged Goods Credit Note to eliminate retailer inventory risk.',
        'Projected Target: 35% conversion save rate = ₹48,695 / month preserved ARR.'
      ]
    },
    {
      badge: 'TIER 2 · ELEVATED RISK',
      score: 'Churn Probability 35%–65% (1,850 Accounts)',
      color: theme.amber,
      bg: theme.amberMuted,
      objective: 'Proactive Re-engagement & Basket Expansion',
      bullets: [
        'Deploy free promotional trial packs of newly launched product lines / services.',
        'Flexible 21-day trade credit extension upon ACH / automated payment enrollment.',
        'Review delivery routing to eliminate regional out-of-stock and service friction.',
        'Automated bi-weekly transaction monitoring with alerts on missed re-order cycles.'
      ]
    },
    {
      badge: 'TIER 3 · LOW RISK / ANCHOR',
      score: 'Churn Probability < 35% (3,909 Accounts)',
      color: theme.emerald,
      bg: theme.emeraldMuted,
      objective: 'Volume Growth & VIP Distributor Advocacy',
      bullets: [
        'VIP milestone rebates (5% cash-back at ₹50,000 quarterly purchase velocity).',
        'Guaranteed next-day priority restock fulfillment during seasonal demand peaks.',
        'Exclusive early-access distribution allocation for new flavour / product launches.',
        'Co-op regional marketing support and annual distributor appreciation awards.'
      ]
    }
  ];

  const colW = 3.75;
  const gap = 0.24;

  tiers.forEach((t, i) => {
    const x = MARGIN_LEFT + i * (colW + gap);
    const y = BODY_TOP;
    const h = 4.6;

    addCard(slide, { x, y, w: colW, h });

    addBadge(slide, {
      x: x + 0.25,
      y: y + 0.25,
      w: 2.2,
      h: 0.3,
      text: t.badge,
      bg: t.bg,
      color: t.color
    });

    slide.addText(t.score, {
      x: x + 0.25,
      y: y + 0.62,
      w: colW - 0.5,
      h: 0.28,
      fontSize: 10,
      bold: true,
      color: theme.textMuted,
      fontFace: theme.fontHeader
    });

    slide.addText(t.objective, {
      x: x + 0.25,
      y: y + 0.95,
      w: colW - 0.5,
      h: 0.48,
      fontSize: 14,
      bold: true,
      color: theme.primary,
      fontFace: theme.fontHeader
    });

    slide.addShape('rect', {
      x: x + 0.25,
      y: y + 1.5,
      w: colW - 0.5,
      h: 0.02,
      fill: { color: theme.cardBorder }
    });

    const formatted = t.bullets.map(b => ({
      text: b + '\n\n',
      options: {
        bullet: { type: 'bullet', code: '2022' },
        fontSize: 11,
        color: theme.textPrimary,
        fontFace: theme.fontBody,
        lineSpacing: 17
      }
    }));

    slide.addText(formatted, {
      x: x + 0.25,
      y: y + 1.65,
      w: colW - 0.5,
      h: 2.7,
      valign: 'top'
    });
  });
}

// ==============================================================================
// SLIDE 9: POWER BI DASHBOARD & FINANCIAL ROI MODEL
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'Business Intelligence & Economic Impact',
    title: 'Targeted Interventions Deliver ₹4.64 Lakhs Net Profit at 4.8x Annual ROI',
    subtitle: 'Audited financial model validating the commercial return of the RetainX® retention architecture.'
  });

  const cards = [
    {
      title: 'Gross At-Risk Monthly Spend',
      val: '₹1,39,130',
      unit: '/ month',
      desc: 'Total monthly recurring revenue generated by 1,284 Tier 1 accounts with >65% churn risk.',
      color: theme.rose
    },
    {
      title: 'Target Preserved MRR',
      val: '₹48,695',
      unit: '/ month',
      desc: 'Achieving a realistic 35% save rate through Tier 1 KAM interventions preserves ₹5.84 Lakhs annually.',
      color: theme.emerald
    },
    {
      title: 'Annual Program Cost',
      val: '₹1,20,000',
      unit: 'annual budget',
      desc: 'Includes renewal discounts (₹70K), sampling kits (₹30K), and Power BI system operations (₹20K).',
      color: theme.amber
    }
  ];

  const colW = 3.75;
  const gap = 0.24;

  cards.forEach((c, i) => {
    const x = MARGIN_LEFT + i * (colW + gap);
    const y = BODY_TOP;
    const h = 2.4;

    addCard(slide, { x, y, w: colW, h });

    slide.addText(c.title.toUpperCase(), {
      x: x + 0.25,
      y: y + 0.25,
      w: colW - 0.5,
      h: 0.25,
      fontSize: 10,
      bold: true,
      color: theme.textMuted,
      fontFace: theme.fontHeader
    });

    slide.addText(c.val, {
      x: x + 0.25,
      y: y + 0.55,
      w: 2.4,
      h: 0.65,
      fontSize: 32,
      bold: true,
      color: c.color,
      fontFace: theme.fontHeader
    });

    slide.addText(c.unit, {
      x: x + 2.55,
      y: y + 0.75,
      w: 0.9,
      h: 0.35,
      fontSize: 11,
      color: theme.textMuted,
      fontFace: theme.fontBody
    });

    slide.addText(c.desc, {
      x: x + 0.25,
      y: y + 1.35,
      w: colW - 0.5,
      h: 0.9,
      fontSize: 11,
      color: theme.textPrimary,
      fontFace: theme.fontBody,
      lineSpacing: 16
    });
  });

  // Bottom ROI Highlight Banner
  const bannerY = BODY_TOP + 2.7;
  addCard(slide, { x: MARGIN_LEFT, y: bannerY, w: CONTENT_WIDTH, h: 1.8, bg: '1E3A8A', border: '1D4ED8' });

  slide.addText('AUDITED FINANCIAL RETURN & RECOVERY HORIZON', {
    x: MARGIN_LEFT + 0.35,
    y: bannerY + 0.25,
    w: 5.0,
    h: 0.25,
    fontSize: 10,
    bold: true,
    color: '60A5FA',
    fontFace: theme.fontHeader,
    charSpacing: 1.5
  });

  slide.addText('₹4.64 Lakhs Net Profit · 4.8x Net ROI · 2.4-Month Payback Period', {
    x: MARGIN_LEFT + 0.35,
    y: bannerY + 0.55,
    w: 10.0,
    h: 0.45,
    fontSize: 20,
    bold: true,
    color: 'FFFFFF',
    fontFace: theme.fontHeader
  });

  slide.addText(
    'With ₹5.84 Lakhs in preserved gross margin against an annual operational budget of ₹1.20 Lakhs, the customer retention architecture fully recovers its annual cost within 72 days. Every ₹1.00 allocated toward targeted retention produces ₹4.80 in preserved customer lifetime value across commercial accounts.',
    {
      x: MARGIN_LEFT + 0.35,
      y: bannerY + 1.05,
      w: CONTENT_WIDTH - 0.7,
      h: 0.6,
      fontSize: 11.5,
      color: 'DBEAFE',
      fontFace: theme.fontBody,
      lineSpacing: 18
    }
  );
}

// ==============================================================================
// SLIDE 10: PROJECT OUTCOMES, CONTRIBUTIONS & CROSS-SECTOR EXPANSION
// ==============================================================================
{
  const slide = pres.addSlide();
  slide.background = { color: theme.bg };

  addHeader(slide, {
    tracker: 'Project Conclusion & Future Horizons',
    title: 'Production Deliverables Ready for Enterprise Scaling Across 4 Sectors',
    subtitle: 'Synthesizing student contributions, core project outcomes, and cross-industry deployment horizons.'
  });

  const cards = [
    {
      badge: 'EXPECTED OUTCOMES',
      title: 'Production-Grade Deliverables',
      items: [
        'Validated Churn Prediction Model: High-recall Random Forest model serialized and pickled for live inference.',
        'Executive Power BI Dashboard: Interactive multi-page reporting suite with risk drilldowns and DAX metrics.',
        'Customer Risk Classification: Standardized 3-tier scoring logic integrated into CRM export lists.',
        'Complete Technical Documentation: 30+ page formal industrial project report submitted to INTERN Choice.'
      ]
    },
    {
      badge: 'STUDENT CONTRIBUTIONS',
      title: 'Comprehensive Technical Scope',
      items: [
        'Data Collection & Schema: Designed relational schema in MySQL 8.0, writing SQL DDL and ingestion scripts.',
        'Data Analysis & Modeling: Executed comprehensive EDA, SMOTE balancing, and hyperparameter grid searches.',
        'Dashboard & UI Engineering: Built dynamic Power BI telemetry and web simulator interface.',
        'Business Strategy & Playbook: Formulated tiered retention actions, financial cost models, and ROI metrics.'
      ]
    },
    {
      badge: 'CROSS-INDUSTRY SCOPE',
      title: 'Multi-Sector Applicability',
      items: [
        'Telecom Industry: Forecasting subscriber SIM churn, fiber package cancellation, and contract expiration.',
        'Banking Sector: Detecting account dormancy, credit card attrition, and deposit flight before closure.',
        'Insurance Companies: Identifying policy lapse likelihood and premium renewal abandonment risks.',
        'E-Commerce & FMCG: Monitoring retailer order frequency and wholesale merchant basket abandonment.'
      ]
    }
  ];

  const colW = 3.75;
  const gap = 0.24;

  cards.forEach((c, i) => {
    const x = MARGIN_LEFT + i * (colW + gap);
    const y = BODY_TOP;
    const h = 4.6;

    addCard(slide, { x, y, w: colW, h });

    addBadge(slide, {
      x: x + 0.25,
      y: y + 0.25,
      w: 2.4,
      h: 0.28,
      text: c.badge
    });

    slide.addText(c.title, {
      x: x + 0.25,
      y: y + 0.68,
      w: colW - 0.5,
      h: 0.45,
      fontSize: 16,
      bold: true,
      color: theme.primary,
      fontFace: theme.fontHeader
    });

    slide.addShape('rect', {
      x: x + 0.25,
      y: y + 1.25,
      w: colW - 0.5,
      h: 0.02,
      fill: { color: theme.cardBorder }
    });

    const formatted = c.items.map(it => ({
      text: it + '\n\n',
      options: {
        bullet: { type: 'bullet', code: '2022' },
        fontSize: 11,
        color: theme.textPrimary,
        fontFace: theme.fontBody,
        lineSpacing: 17
      }
    }));

    slide.addText(formatted, {
      x: x + 0.25,
      y: y + 1.45,
      w: colW - 0.5,
      h: 2.9,
      valign: 'top'
    });
  });
}

// ==============================================================================
// SAVE FILE
// ==============================================================================
const outputFilename = 'Customer_Churn_Prediction_System_Executive_Presentation.pptx';
const outputPath = path.resolve(__dirname, outputFilename);

pres
  .writeFile({ fileName: outputPath })
  .then(() => {
    console.log(`Presentation generated successfully at: ${outputPath}`);
  })
  .catch(err => {
    console.error('Error creating presentation:', err);
    process.exit(1);
  });
