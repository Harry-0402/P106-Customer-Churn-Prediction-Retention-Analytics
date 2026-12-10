import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ChartPanel from '../components/ChartPanel';

const DATA_DICTIONARY = [
  ['customer_id', 'String', 'Identifier', 'CUST-7821', 'Unique customer tracking key.'],
  ['tenure', 'Integer', 'Predictor', '12 mos', 'Customer account age; primary early-life attrition driver.'],
  ['contract_type', 'Categorical', 'Predictor', 'Month-to-month', 'Commitment tier (Month-to-month, 1-yr, 2-yr).'],
  ['monthly_charges', 'Float', 'Predictor', '₹79.90', 'Monthly price point; proxy for price sensitivity.'],
  ['total_charges', 'Float', 'Predictor', '₹1,917.60', 'Cumulative revenue over subscriber lifetime.'],
  ['product_category', 'Categorical', 'Predictor', 'Healthy Seeds Mix', 'Premium Seeds Mix exhibits higher attrition without active sampling & trade merchandising.'],
  ['merchandiser_support', 'Binary', 'Predictor', 'No', 'Presence of dedicated field merchandiser acts as a primary retention anchor for retailers.'],
  ['payment_method', 'Categorical', 'Predictor', 'Electronic check', 'Electronic check shows a 45.3% churn rate vs 15% card.'],
  ['churn', 'Binary (0/1)', 'Target', '1 (Yes)', 'Ground truth outcome indicating service cancellation.'],
  ['churn_probability', 'Float (0-1)', 'Model Output', '0.88', 'Calibrated posterior probability from Random Forest.'],
  ['risk_class', 'Categorical', 'Output', 'High Risk', 'Actionable operational tier (<35%, 35-65%, >65%).'],
];

export default function AboutPage({ onNavigate }) {
  return (
    <>
      <HeroBanner
        title="How It Works & Project Guide"
        subtitle="A simple overview of how customer data is cleaned, how the prediction model works, and what each field means."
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
            <span>Back to Dashboard</span>
          </a>
        }
      />

      <div className="responsive-grid-3">
        <div className="chart-panel-card">
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.25rem' }}>Project Title</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Customer Churn Prediction System Using Machine Learning and Business Analytics</div>
        </div>
        <div className="chart-panel-card">
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.25rem' }}>Program &amp; Partner</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-primary)' }}>INTERN Choice (Project 1 Track)</div>
        </div>
        <div className="chart-panel-card">
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.25rem' }}>Primary Discipline</div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-emerald)' }}>Customer Analytics &amp; Supervised Classification</div>
        </div>
      </div>

      <ChartPanel
        title="How the System Is Built"
        subtitle="From raw customer records to your browser dashboard"
        badge="4 Simple Steps"
        badgeVariant="purple"
        style={{ marginBottom: '2rem' }}
      >
        <div className="modern-table-container">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Layer</th>
                <th>Core Technologies</th>
                <th>Key Responsibilities</th>
                <th>Generated Artifacts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Data Storage</strong></td>
                <td>MySQL, CSV</td>
                <td>Stores raw customer records and checks that every field is valid.</td>
                <td><code>raw_customers.csv</code></td>
              </tr>
              <tr>
                <td><strong>2. Data Cleaning</strong></td>
                <td>Python 3.12, Pandas, NumPy, Jupyter</td>
                <td>Fills missing values, groups customers by age, and finds drop-off patterns.</td>
                <td><code>cleaned_customer_data.csv</code></td>
              </tr>
              <tr>
                <td><strong>3. Prediction Model</strong></td>
                <td>Scikit-Learn, Joblib</td>
                <td>Trains and tests the model so it can spot customers likely to leave.</td>
                <td><code>churn_model.pkl</code></td>
              </tr>
              <tr>
                <td><strong>4. Web Dashboard</strong></td>
                <td>React, Vite, CSS3, Chart.js</td>
                <td>Shows key numbers, the risk calculator, customer list, and action plans.</td>
                <td>Component SPA</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ChartPanel>

      <ChartPanel
        title="Data Fields Explained"
        subtitle="What each customer detail means and how it helps predict drop-off"
        badge="11 Key Fields"
        badgeVariant="emerald"
        style={{ marginBottom: '2rem' }}
      >
        <div className="modern-table-container">
          <table className="modern-table">
            <thead>
              <tr>
                <th>Field</th>
                <th>Data Type</th>
                <th>Role</th>
                <th>Sample</th>
                <th>Analytical Impact</th>
              </tr>
            </thead>
            <tbody>
              {DATA_DICTIONARY.map(([field, type, role, sample, impact]) => (
                <tr key={field}>
                  <td><code>{field}</code></td>
                  <td>{type}</td>
                  <td>{role}</td>
                  <td>{sample}</td>
                  <td>{impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartPanel>

      <ChartPanel title="Student Contributions (INTERN Choice Project 1)" badge="Evaluation Criteria" badgeVariant="purple">
        <div className="responsive-grid-2" style={{ gap: '1.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          <div>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.35rem' }}>1. Data Pipeline &amp; Quality Audits:</strong>
            Conducted end-to-end data validation, addressed null values in total charges, audited duplicate identifiers, and prevented target leakage.
          </div>
          <div>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.35rem' }}>2. Predictive Machine Learning:</strong>
            Trained, cross-validated, and benchmarked Logistic Regression, Decision Tree, and Random Forest models, prioritizing recall (80.2%) to capture true churners.
          </div>
          <div>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.35rem' }}>3. Interactive Executive UI/UX Dashboard:</strong>
            Engineered this modular React Web BI presentation layer inspired by modern SaaS interfaces, overcoming Power BI publishing restrictions.
          </div>
          <div>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.35rem' }}>4. Retention Playbooks:</strong>
            Mapped predictive risk classes to revenue-generating commercial interventions with projected annual savings of ₹4,17,392.
          </div>
        </div>
      </ChartPanel>
    </>
  );
}
