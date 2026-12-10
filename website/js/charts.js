/* ===================================================================
   RetainX® - Light Theme Chart.js Engine
   Primary: #14532D | Secondary: #4ADE80 | Tertiary: #062312 | Neutral: #F6F8F7
   =================================================================== */

const ChurnAnalytics = {
  charts: {},

  init: function () {
    if (typeof Chart === 'undefined') {
      setTimeout(ChurnAnalytics.init, 150);
      return;
    }

    // Set Global Light Mode Defaults
    Chart.defaults.font.family = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";
    Chart.defaults.color = '#52605b';
    Chart.defaults.borderColor = 'rgba(6, 35, 18, 0.06)';
    Chart.defaults.plugins.tooltip.backgroundColor = '#062312';
    Chart.defaults.plugins.tooltip.titleColor = '#ffffff';
    Chart.defaults.plugins.tooltip.bodyColor = '#e2ece5';
    Chart.defaults.plugins.tooltip.borderColor = '#4ade80';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.color = '#062312';
    Chart.defaults.plugins.legend.labels.font = { weight: '600' };

    this.renderChurnDistributionChart();
    this.renderContractChurnChart();
    this.renderTenureCohortChart();
    this.renderPaymentMethodChart();
  },

  renderChurnDistributionChart: function () {
    const ctx = document.getElementById('churnDistributionChart');
    if (!ctx) return;

    this.charts.distribution = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Retained Accounts (73.5%)', 'Churned Accounts (26.5%)'],
        datasets: [{
          data: [5174, 1869],
          backgroundColor: ['#14532d', '#dc2626'],
          borderWidth: 3,
          borderColor: '#ffffff',
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 10, padding: 16, color: '#062312' }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                const count = context.raw.toLocaleString();
                const total = 7043;
                const pct = ((context.raw / total) * 100).toFixed(1);
                return ` ${context.label.split(' ')[0]}: ${count} (${pct}%)`;
              }
            }
          }
        },
        cutout: '72%'
      }
    });
  },

  renderContractChurnChart: function (filterCategory = 'All') {
    const ctx = document.getElementById('contractChurnChart');
    if (!ctx) return;

    let labels = ['Month-to-month', 'One year', 'Two year'];
    let retained = [2220, 1307, 1647];
    let churned = [1655, 166, 48];

    if (filterCategory !== 'All') {
      labels = [filterCategory];
      if (filterCategory === 'Month-to-month') {
        retained = [2220]; churned = [1655];
      } else if (filterCategory === 'One year') {
        retained = [1307]; churned = [166];
      } else if (filterCategory === 'Two year') {
        retained = [1647]; churned = [48];
      }
    }

    if (this.charts.contract) {
      this.charts.contract.destroy();
    }

    this.charts.contract = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Retained Accounts',
            data: retained,
            backgroundColor: '#14532d',
            borderRadius: 6
          },
          {
            label: 'Churned Accounts',
            data: churned,
            backgroundColor: '#dc2626',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: '#062312', font: { weight: '600' } } },
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(6, 35, 18, 0.06)' },
            ticks: { color: '#52605b', callback: v => v.toLocaleString() }
          }
        },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { color: '#062312' } }
        }
      }
    });
  },

  renderTenureCohortChart: function () {
    const ctx = document.getElementById('tenureCohortChart');
    if (!ctx) return;

    this.charts.tenure = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['0-12m', '13-24m', '25-36m', '37-48m', '49-60m', '61-72m'],
        datasets: [
          {
            label: 'Attrition Rate (%)',
            data: [47.4, 28.7, 21.6, 19.0, 14.4, 6.6],
            borderColor: '#dc2626',
            backgroundColor: 'rgba(220, 38, 38, 0.08)',
            borderWidth: 3,
            fill: true,
            tension: 0.35,
            pointBackgroundColor: '#dc2626',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: '#062312', font: { weight: '600' } } },
          y: {
            min: 0,
            max: 55,
            ticks: { color: '#52605b', callback: v => v + '%' },
            grid: { color: 'rgba(6, 35, 18, 0.06)' }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` Churn Rate: ${ctx.raw}% (Critical Risk Window)`
            }
          }
        }
      }
    });
  },

  renderPaymentMethodChart: function () {
    const ctx = document.getElementById('paymentMethodChart');
    if (!ctx) return;

    this.charts.payment = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Electronic check', 'Mailed check', 'Bank transfer (auto)', 'Credit card (auto)'],
        datasets: [
          {
            label: 'Churn Rate (%)',
            data: [45.3, 19.1, 16.7, 15.2],
            backgroundColor: ['#dc2626', '#d97706', '#14532d', '#16a34a'],
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#062312', font: { weight: '600' }, maxRotation: 15, minRotation: 0 }
          },
          y: {
            beginAtZero: true,
            max: 50,
            ticks: { color: '#52605b', callback: v => v + '%' },
            grid: { color: 'rgba(6, 35, 18, 0.06)' }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  },

  applyFilter: function (contractVal) {
    this.renderContractChurnChart(contractVal);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  ChurnAnalytics.init();
});
