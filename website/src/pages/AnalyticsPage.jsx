import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';
import HeroBanner from '../components/HeroBanner';
import ContractFilter from '../components/ContractFilter';
import ChartPanel from '../components/ChartPanel';

export default function AnalyticsPage() {
  const [filterCategory, setFilterCategory] = useState('All');

  const distCanvasRef = useRef(null);
  const contractCanvasRef = useRef(null);
  const tenureCanvasRef = useRef(null);
  const paymentCanvasRef = useRef(null);
  const contractChartInstanceRef = useRef(null);

  useEffect(() => {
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

    const distChart = new Chart(distCanvasRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Retained Accounts (73.5%)', 'Churned Accounts (26.5%)'],
        datasets: [
          {
            data: [5174, 1869],
            backgroundColor: ['#14532d', '#dc2626'],
            borderWidth: 3,
            borderColor: '#ffffff',
            hoverOffset: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 10, padding: 16, color: '#062312' },
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const count = context.raw.toLocaleString();
                const pct = ((context.raw / 7043) * 100).toFixed(1);
                return ` ${context.label.split(' ')[0]}: ${count} (${pct}%)`;
              },
            },
          },
        },
        cutout: '72%',
      },
    });

    const tenureChart = new Chart(tenureCanvasRef.current, {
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
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: '#062312', font: { weight: '600' } } },
          y: {
            min: 0,
            max: 55,
            ticks: { color: '#52605b', callback: (v) => v + '%' },
            grid: { color: 'rgba(6, 35, 18, 0.06)' },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` Churn Rate: ${ctx.raw}% (Critical Risk Window)`,
            },
          },
        },
      },
    });

    const paymentChart = new Chart(paymentCanvasRef.current, {
      type: 'bar',
      data: {
        labels: ['Electronic check', 'Mailed check', 'Bank transfer (auto)', 'Credit card (auto)'],
        datasets: [
          {
            label: 'Churn Rate (%)',
            data: [45.3, 19.1, 16.7, 15.2],
            backgroundColor: ['#dc2626', '#d97706', '#14532d', '#16a34a'],
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#062312', font: { weight: '600' }, maxRotation: 15, minRotation: 0 },
          },
          y: {
            beginAtZero: true,
            max: 50,
            ticks: { color: '#52605b', callback: (v) => v + '%' },
            grid: { color: 'rgba(6, 35, 18, 0.06)' },
          },
        },
        plugins: { legend: { display: false } },
      },
    });

    return () => {
      distChart.destroy();
      tenureChart.destroy();
      paymentChart.destroy();
    };
  }, []);

  useEffect(() => {
    let labels = ['Month-to-month', 'One year', 'Two year'];
    let retained = [2220, 1307, 1647];
    let churned = [1655, 166, 48];

    if (filterCategory !== 'All') {
      labels = [filterCategory];
      if (filterCategory === 'Month-to-month') {
        retained = [2220];
        churned = [1655];
      } else if (filterCategory === 'One year') {
        retained = [1307];
        churned = [166];
      } else if (filterCategory === 'Two year') {
        retained = [1647];
        churned = [48];
      }
    }

    if (contractChartInstanceRef.current) {
      contractChartInstanceRef.current.destroy();
    }

    contractChartInstanceRef.current = new Chart(contractCanvasRef.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Retained Accounts', data: retained, backgroundColor: '#14532d', borderRadius: 6 },
          { label: 'Churned Accounts', data: churned, backgroundColor: '#dc2626', borderRadius: 6 },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: '#062312', font: { weight: '600' } } },
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(6, 35, 18, 0.06)' },
            ticks: { color: '#52605b', callback: (v) => v.toLocaleString() },
          },
        },
        plugins: {
          legend: { position: 'top', align: 'end', labels: { color: '#062312' } },
        },
      },
    });

    return () => {
      if (contractChartInstanceRef.current) {
        contractChartInstanceRef.current.destroy();
      }
    };
  }, [filterCategory]);

  return (
    <>
      <HeroBanner
        title="Why Customers Leave & Group Trends"
        subtitle="See which supply plans, billing habits, and time periods cause customers to stop ordering."
        right={<ContractFilter value={filterCategory} onChange={setFilterCategory} />}
      />

      <div className="charts-grid-2">
        <ChartPanel title="Stayed vs. Left" subtitle="How many customers stayed vs. stopped ordering" badge="7,043 Customers" badgeVariant="purple">
          <div style={{ position: 'relative', height: '260px' }}>
            <canvas ref={distCanvasRef} />
          </div>
        </ChartPanel>

        <ChartPanel title="Drop-Off by Supply Plan" subtitle="Comparing monthly buyers vs. 1-year and 2-year plans" badge="42.7% Month-to-month" badgeVariant="rose">
          <div style={{ position: 'relative', height: '260px' }}>
            <canvas ref={contractCanvasRef} />
          </div>
        </ChartPanel>

        <ChartPanel title="When Customers Leave Over Time" subtitle="How the risk of leaving drops the longer a customer stays" badge="Year-1 Drop-Off" badgeVariant="rose">
          <div style={{ position: 'relative', height: '260px' }}>
            <canvas ref={tenureCanvasRef} />
          </div>
        </ChartPanel>

        <ChartPanel title="Drop-Off by Payment Method" subtitle="Manual electronic check vs. automatic card or bank payments" badge="45.3% E-Check Rate" badgeVariant="amber">
          <div style={{ position: 'relative', height: '260px' }}>
            <canvas ref={paymentCanvasRef} />
          </div>
        </ChartPanel>
      </div>

      <ChartPanel
        title="Prediction Model Comparison"
        subtitle="Tested on 1,409 customer records (20% test split)"
        badge="Validated Champions"
        badgeVariant="emerald"
        style={{ marginBottom: '2rem' }}
      >
        <div className="modern-table-container">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Architecture</th>
                <th>Accuracy</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1-Score</th>
                <th>ROC-AUC</th>
                <th>Selection Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Logistic Regression</strong></td>
                <td>Linear Baseline</td>
                <td>80.3%</td>
                <td>65.4%</td>
                <td>54.8%</td>
                <td>0.596</td>
                <td>0.839</td>
                <td><span className="badge-neon badge-neon-purple">Baseline Benchmark</span></td>
              </tr>
              <tr>
                <td><strong>Decision Tree (CART)</strong></td>
                <td>Rule-based Tree</td>
                <td>73.2%</td>
                <td>49.5%</td>
                <td>52.1%</td>
                <td>0.508</td>
                <td>0.665</td>
                <td><span className="badge-neon badge-neon-amber">Overfitting Prone</span></td>
              </tr>
              <tr style={{ background: 'rgba(20, 83, 45, 0.08)', fontWeight: 600 }}>
                <td><strong style={{ color: 'var(--color-primary)' }}>Random Forest Classifier</strong></td>
                <td>Ensemble Bagging</td>
                <td>81.4%</td>
                <td>68.5%</td>
                <td style={{ color: 'var(--accent-emerald)' }}><strong>80.2%</strong></td>
                <td>0.739</td>
                <td style={{ color: 'var(--color-primary)' }}><strong>0.846</strong></td>
                <td><span className="badge-neon badge-neon-emerald">Selected Champion</span></td>
              </tr>
              <tr>
                <td><strong>Gradient Boosting (XGBoost)</strong></td>
                <td>Gradient Boosted Trees</td>
                <td>80.9%</td>
                <td>67.1%</td>
                <td>78.4%</td>
                <td>0.723</td>
                <td>0.842</td>
                <td><span className="badge-neon badge-neon-purple">Alternative Model</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: '1.25rem', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <strong>Champion Model Selection Rationale:</strong> The Random Forest Classifier was chosen as the operational champion because of its superior <strong>Recall (80.2%)</strong>. Missing an at-risk churner costs ₹300–₹500 in lost lifetime value, making recall the primary business optimization metric.
        </div>
      </ChartPanel>
    </>
  );
}
