/* ===================================================================
   Customer Churn Prediction System - Interactive Risk Simulator Engine
   SnackRush FMCG Commercial Wholesale & Retailer Scoring Simulator
   =================================================================== */

const ChurnPredictor = {
  // Preset profiles for instant testing
  presets: {
    high_risk: {
      tenure: 3,
      monthly: 92.50,
      contract: 'Month-to-month',
      internet: 'Healthy Seeds Mix',
      tech_support: 'No',
      online_security: 'No',
      payment: 'Electronic check'
    },
    medium_risk: {
      tenure: 18,
      monthly: 65.00,
      contract: 'One year',
      internet: 'Chips & Namkeen',
      tech_support: 'No',
      online_security: 'Yes',
      payment: 'Credit card (auto)'
    },
    low_risk: {
      tenure: 54,
      monthly: 105.00,
      contract: 'Two year',
      internet: 'Healthy Seeds Mix',
      tech_support: 'Yes',
      online_security: 'Yes',
      payment: 'Credit card (auto)'
    }
  },

  // Calibrated logistic regression weights approximating trained ensemble margins
  calculateRisk: function (data) {
    let logit = -1.20; // base bias

    // Tenure effect (decay curve)
    if (data.tenure <= 6) logit += 1.45;
    else if (data.tenure <= 12) logit += 0.95;
    else if (data.tenure <= 24) logit += 0.35;
    else if (data.tenure <= 48) logit -= 0.55;
    else logit -= 1.30;

    // Contract effect
    if (data.contract === 'Month-to-month') logit += 1.35;
    else if (data.contract === 'One year') logit -= 0.40;
    else if (data.contract === 'Two year') logit -= 1.45;

    // Monthly charges effect
    if (data.monthly > 85) logit += 0.55;
    else if (data.monthly > 65) logit += 0.25;
    else if (data.monthly < 35) logit -= 0.35;

    // Product Category & Service
    if (data.internet === 'Healthy Seeds Mix' || data.internet === 'Fiber optic') logit += 0.45;
    else if (data.internet === 'Popcorn & Snacks' || data.internet === 'No Internet') logit -= 0.75;

    // Trade Merchandising Support
    if (data.tech_support === 'No') logit += 0.35;
    else logit -= 0.35;

    // Stock Return / Expiry Cover
    if (data.online_security === 'No') logit += 0.25;
    else logit -= 0.25;

    // Payment method
    if (data.payment === 'Electronic check') logit += 0.50;
    else if (data.payment.includes('auto')) logit -= 0.30;

    // Sigmoid probability calculation: 1 / (1 + e^-logit)
    const prob = 1 / (1 + Math.exp(-logit));
    const clampedProb = Math.min(Math.max(prob, 0.02), 0.98);

    // Determine Risk Tier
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

    // Extract primary drivers
    const drivers = [];
    if (data.contract === 'Month-to-month') {
      drivers.push('Month-to-month rolling contract (highest attrition risk across retail accounts)');
    }
    if (data.tenure <= 12) {
      drivers.push(`Early relationship tenure (${data.tenure} months) within critical 1-year trial window`);
    } else {
      drivers.push(`Established distributor loyalty buffer with ${data.tenure} months continuous ordering`);
    }
    if ((data.internet === 'Healthy Seeds Mix' || data.internet === 'Fiber optic') && data.tech_support === 'No') {
      drivers.push('Premium Healthy Seeds Mix category ordered without dedicated trade merchandising or sampling support');
    }
    if (data.payment === 'Electronic check') {
      drivers.push('Manual check payment clearing (associated with higher payment friction and settlement delays)');
    }
    if (data.monthly > 80) {
      drivers.push(`High monthly wholesale order volume (₹${data.monthly.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}/mo) without volume tier discount`);
    }

    // Prescribe Action
    let recommendation = '';
    if (riskTier === 'High') {
      recommendation = 'Critical Retention Intervention: Dispatch Key Account Manager for immediate on-site store visit, offer a 20% discount on a 1-year annual supply contract migration, and bundle 6 months of dedicated trade merchandising visits and counter tasting display kits.';
    } else if (riskTier === 'Medium') {
      recommendation = 'Proactive Engagement: Trigger annual contract renewal review, deliver complimentary Seeds Mix 4-flavour tasting sampler box, and activate 100% damaged/expiry stock return protection.';
    } else {
      recommendation = 'Relationship Maintenance: Maintain automated wholesale fulfillment, evaluate for VIP Tier distributor pricing, and install branded floor display units.';
    }

    return {
      probability: clampedProb,
      percentage: Math.round(clampedProb * 100),
      riskTier: riskTier,
      badgeClass: badgeClass,
      barColor: barColor,
      drivers: drivers,
      recommendation: recommendation
    };
  },

  // Read current form inputs
  getFormData: function () {
    return {
      tenure: parseInt(document.getElementById('simTenure').value, 10),
      monthly: parseFloat(document.getElementById('simMonthly').value),
      contract: document.getElementById('simContract').value,
      internet: document.getElementById('simInternet').value,
      tech_support: document.getElementById('simTechSupport').value,
      online_security: document.getElementById('simOnlineSecurity').value,
      payment: document.getElementById('simPayment').value
    };
  },

  // Set form inputs
  setFormData: function (preset) {
    document.getElementById('simTenure').value = preset.tenure;
    document.getElementById('simTenureVal').innerText = preset.tenure + ' mos';

    document.getElementById('simMonthly').value = preset.monthly;
    document.getElementById('simMonthlyVal').innerText = '₹' + preset.monthly.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});

    document.getElementById('simContract').value = preset.contract;
    document.getElementById('simInternet').value = preset.internet;
    document.getElementById('simTechSupport').value = preset.tech_support;
    document.getElementById('simOnlineSecurity').value = preset.online_security;
    document.getElementById('simPayment').value = preset.payment;

    this.runSimulation();
  },

  // Run calculation and update UI elements
  runSimulation: function () {
    const data = this.getFormData();
    const result = this.calculateRisk(data);

    // Update Percentage & Badge
    const probEl = document.getElementById('resultProbability');
    if (probEl) probEl.innerText = result.percentage + '%';

    const tierEl = document.getElementById('resultTierBadge');
    if (tierEl) {
      tierEl.innerText = result.riskTier + ' Risk';
      tierEl.className = 'badge ' + result.badgeClass;
    }

    // Update Progress Bar
    const barEl = document.getElementById('resultProgressBar');
    if (barEl) {
      barEl.style.width = result.percentage + '%';
      barEl.style.backgroundColor = result.barColor;
    }

    // Update Driver List
    const driverList = document.getElementById('resultDriverList');
    if (driverList) {
      driverList.innerHTML = '';
      result.drivers.forEach(d => {
        const li = document.createElement('li');
        li.style.marginBottom = '0.4rem';
        li.innerText = d;
        driverList.appendChild(li);
      });
    }

    // Update Recommendation Box
    const recBox = document.getElementById('resultRecommendation');
    if (recBox) {
      recBox.innerText = result.recommendation;
    }
  },

  init: function () {
    const tenureSlider = document.getElementById('simTenure');
    const monthlySlider = document.getElementById('simMonthly');

    if (tenureSlider) {
      tenureSlider.addEventListener('input', (e) => {
        document.getElementById('simTenureVal').innerText = e.target.value + ' mos';
        ChurnPredictor.runSimulation();
      });
    }

    if (monthlySlider) {
      monthlySlider.addEventListener('input', (e) => {
        document.getElementById('simMonthlyVal').innerText = '₹' + parseFloat(e.target.value).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
        ChurnPredictor.runSimulation();
      });
    }

    const selectIds = ['simContract', 'simInternet', 'simTechSupport', 'simOnlineSecurity', 'simPayment'];
    selectIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => ChurnPredictor.runSimulation());
    });

    // Run once on load
    ChurnPredictor.runSimulation();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('simTenure')) {
    ChurnPredictor.init();
  }
});
