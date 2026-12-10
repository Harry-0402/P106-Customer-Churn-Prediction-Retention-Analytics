import React, { useState, useEffect, useMemo } from 'react';
import HeroBanner from '../components/HeroBanner';
import TickerCard from '../components/TickerCard';
import ChartPanel from '../components/ChartPanel';

const FALLBACK_CUSTOMERS = [
  {
    customer_id: 'CUST-7821',
    name: 'Sarah Jenkins',
    tenure_months: 3,
    contract: 'Month-to-month',
    monthly_charges: 89.5,
    risk_tier: 'High',
    churn_probability: 0.88,
    recommended_action: 'Urgent: Offer 20% discount on 1-year contract migration + free 6mo Trade Merchandising & Seeds Mix tasting kit.',
  },
  {
    customer_id: 'CUST-4912',
    name: 'Marcus Vance',
    tenure_months: 7,
    contract: 'Month-to-month',
    monthly_charges: 74.2,
    risk_tier: 'High',
    churn_probability: 0.74,
    recommended_action: 'Onboarding Call: Schedule store check-in & deliver complimentary Seeds Mix 4-flavour tasting trial.',
  },
  {
    customer_id: 'CUST-3108',
    name: 'Elena Rostova',
    tenure_months: 18,
    contract: 'One year',
    monthly_charges: 65.0,
    risk_tier: 'Medium',
    churn_probability: 0.48,
    recommended_action: 'Renewal Trigger: Send early-bird renewal incentive with 100% damaged/expiry stock return cover.',
  },
  {
    customer_id: 'CUST-6523',
    name: 'David Chen',
    tenure_months: 24,
    contract: 'Month-to-month',
    monthly_charges: 55.4,
    risk_tier: 'Medium',
    churn_probability: 0.42,
    recommended_action: 'Loyalty Plan: Transition to guaranteed 2-year distributor wholesale pricing.',
  },
  {
    customer_id: 'CUST-1049',
    name: 'Robert Miller',
    tenure_months: 52,
    contract: 'Two year',
    monthly_charges: 105.2,
    risk_tier: 'Low',
    churn_probability: 0.12,
    recommended_action: 'VIP Care: Quarterly executive appreciation gift & branded countertop Seeds Mix snack dispenser.',
  },
  {
    customer_id: 'CUST-8834',
    name: 'Anita Patel',
    tenure_months: 68,
    contract: 'Two year',
    monthly_charges: 24.5,
    risk_tier: 'Low',
    churn_probability: 0.05,
    recommended_action: 'Maintain Service: Standard automated billing & periodic satisfaction survey.',
  },
  {
    customer_id: 'CUST-2991',
    name: 'Jordan Taylor',
    tenure_months: 2,
    contract: 'Month-to-month',
    monthly_charges: 95.8,
    risk_tier: 'High',
    churn_probability: 0.92,
    recommended_action: 'Critical Outreach: Direct KAM manager store visit & invoice discount adjustment.',
  },
  {
    customer_id: 'CUST-5420',
    name: 'Grace Hopper',
    tenure_months: 36,
    contract: 'One year',
    monthly_charges: 82.1,
    risk_tier: 'Low',
    churn_probability: 0.31,
    recommended_action: 'Mid-tier Retention: Complimentary Trade Merchandising trial upon 2nd contract.',
  },
];

export default function CustomersPage({ onNavigate }) {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [riskTier, setRiskTier] = useState('All');
  const [contract, setContract] = useState('All');
  const [sortColumn, setSortColumn] = useState('customer_id');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  useEffect(() => {
    fetch('data/customer-risk-demo.json')
      .then((res) => res.json())
      .then((data) => {
        setCustomers(data);
        setLoading(false);
      })
      .catch(() => {
        setCustomers(FALLBACK_CUSTOMERS);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = customers.filter((c) => {
      const matchSearch =
        !q ||
        (c.customer_id && c.customer_id.toLowerCase().includes(q)) ||
        (c.name && c.name.toLowerCase().includes(q));
      const matchRisk = riskTier === 'All' || c.risk_tier === riskTier;
      const matchContract = contract === 'All' || c.contract === contract;
      return matchSearch && matchRisk && matchContract;
    });

    const dir = sortDirection === 'asc' ? 1 : -1;
    list.sort((a, b) => {
      const valA = a[sortColumn];
      const valB = b[sortColumn];
      if (typeof valA === 'string') return valA.localeCompare(valB || '') * dir;
      return ((valA || 0) - (valB || 0)) * dir;
    });
    return list;
  }, [customers, search, riskTier, contract, sortColumn, sortDirection]);

  const totalRecords = filtered.length;
  const totalPages = Math.ceil(totalRecords / pageSize) || 1;
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalRecords);
  const pageData = filtered.slice(startIndex, endIndex);

  const handleSort = (col) => {
    if (sortColumn === col) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortColumn(col);
      setSortDirection(
        col === 'churn_probability' || col === 'monthly_charges' || col === 'tenure_months' ? 'desc' : 'asc'
      );
    }
    setCurrentPage(1);
  };

  const renderSortIndicator = (col) => {
    if (sortColumn !== col) return '⇅';
    return sortDirection === 'asc' ? '▲' : '▼';
  };

  const pageNumbers = useMemo(() => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push('...');
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (safePage < totalPages - 2) pages.push('...');
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safePage]);

  const countSubtitle = loading
    ? 'Loading customer records...'
    : totalRecords === 0
      ? '0 customer records found'
      : `Showing ${(startIndex + 1).toLocaleString('en-IN')}–${endIndex.toLocaleString('en-IN')} of ${totalRecords.toLocaleString('en-IN')} customer records`;

  return (
    <>
      <HeroBanner
        title="Customer List"
        subtitle="Search and filter individual customers to see their risk level, supply plan, monthly bill, and suggested next step."
        right={
          <a
            href="#prediction"
            className="welcome-cta-btn"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('prediction');
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span>Check Risk</span>
          </a>
        }
      />

      <div className="stat-ticker-row" style={{ marginBottom: '1.5rem', borderTop: 'none', paddingTop: 0 }}>
        <TickerCard label="All Customers" badge="Total" value="7,043" valueColor="var(--color-primary)" subtext="Customers in system" />
        <TickerCard label="High-Risk Customers" badge=">65% Risk" value="1,284" valueColor="var(--accent-rose)" subtext="Need quick follow-up" />
        <TickerCard label="Average Monthly Bill" badge="Avg" value="₹64.76" valueColor="var(--color-tertiary)" subtext="Per customer each month" />
        <TickerCard label="Prediction Accuracy" badge="Random Forest" value="80.2%" valueColor="var(--accent-emerald)" subtext="Catches 8 out of 10 leavers" />
      </div>

      <ChartPanel title="Customer Risk Directory" subtitle={countSubtitle} badge="Live List" badgeVariant="purple">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.25rem', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '240px', position: 'relative', display: 'flex', alignItems: 'center' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" style={{ position: 'absolute', left: '0.85rem', pointerEvents: 'none' }}>
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="form-input-dark"
              placeholder="Search by Customer ID or Name..."
              style={{ paddingLeft: '2.35rem', borderRadius: 'var(--radius-pill)' }}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', background: '#ffffff', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-pill)', border: '1.5px solid #d1d5db' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Risk Tier:</span>
            <select
              style={{ border: 'none', background: 'transparent', fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-tertiary)', cursor: 'pointer', outline: 'none' }}
              value={riskTier}
              onChange={(e) => {
                setRiskTier(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Risk Tiers</option>
              <option value="High">High Risk Only</option>
              <option value="Medium">Medium Risk Only</option>
              <option value="Low">Low Risk Only</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', background: '#ffffff', padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-pill)', border: '1.5px solid #d1d5db' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>Contract:</span>
            <select
              style={{ border: 'none', background: 'transparent', fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-tertiary)', cursor: 'pointer', outline: 'none' }}
              value={contract}
              onChange={(e) => {
                setContract(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Contracts</option>
              <option value="Month-to-month">Month-to-month</option>
              <option value="One year">One year</option>
              <option value="Two year">Two year</option>
            </select>
          </div>
        </div>

        <div className="modern-table-container">
          <table className="modern-table">
            <thead>
              <tr>
                <th className={`sortable-th${sortColumn === 'customer_id' ? ' sorted' : ''}`} onClick={() => handleSort('customer_id')}>
                  Customer ID <span className="sort-indicator">{renderSortIndicator('customer_id')}</span>
                </th>
                <th className={`sortable-th${sortColumn === 'name' ? ' sorted' : ''}`} onClick={() => handleSort('name')}>
                  Customer Name <span className="sort-indicator">{renderSortIndicator('name')}</span>
                </th>
                <th className={`sortable-th${sortColumn === 'tenure_months' ? ' sorted' : ''}`} onClick={() => handleSort('tenure_months')}>
                  Tenure <span className="sort-indicator">{renderSortIndicator('tenure_months')}</span>
                </th>
                <th className={`sortable-th${sortColumn === 'contract' ? ' sorted' : ''}`} onClick={() => handleSort('contract')}>
                  Contract <span className="sort-indicator">{renderSortIndicator('contract')}</span>
                </th>
                <th className={`sortable-th${sortColumn === 'monthly_charges' ? ' sorted' : ''}`} onClick={() => handleSort('monthly_charges')}>
                  Monthly Fee <span className="sort-indicator">{renderSortIndicator('monthly_charges')}</span>
                </th>
                <th className={`sortable-th${sortColumn === 'churn_probability' ? ' sorted' : ''}`} onClick={() => handleSort('churn_probability')}>
                  Risk Tier <span className="sort-indicator">{renderSortIndicator('churn_probability')}</span>
                </th>
                <th>Prescribed Retention Playbook</th>
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '2.5rem', color: '#64748b' }}>
                    {loading ? 'Loading customer records...' : 'No customer records matching selected filters.'}
                  </td>
                </tr>
              ) : (
                pageData.map((c) => {
                  const badgeClass =
                    c.risk_tier === 'High'
                      ? 'badge-neon badge-neon-rose'
                      : c.risk_tier === 'Medium'
                        ? 'badge-neon badge-neon-amber'
                        : 'badge-neon badge-neon-emerald';
                  const probPercent = Math.round(c.churn_probability * 100);
                  return (
                    <tr key={c.customer_id}>
                      <td style={{ fontWeight: 700, color: 'var(--color-primary)', fontFamily: 'monospace', fontSize: '0.88rem' }}>
                        {c.customer_id}
                      </td>
                      <td>
                        <strong style={{ color: 'var(--text-primary)' }}>{c.name || 'Anonymous Customer'}</strong>
                      </td>
                      <td>{c.tenure_months} mos</td>
                      <td>
                        <span className="badge-neon badge-neon-purple">{c.contract}</span>
                      </td>
                      <td style={{ fontWeight: 600 }}>
                        ₹{parseFloat(c.monthly_charges).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td>
                        <span className={badgeClass}>
                          {c.risk_tier} ({probPercent}%)
                        </span>
                      </td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{c.recommended_action}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {totalRecords > 0 && (
          <div className="table-pagination-footer">
            <div className="pagination-info">
              <span>
                Showing <strong>{(startIndex + 1).toLocaleString('en-IN')}–{endIndex.toLocaleString('en-IN')}</strong> of{' '}
                <strong>{totalRecords.toLocaleString('en-IN')}</strong>
              </span>
              <div className="pagination-page-size-selector">
                <label htmlFor="pageSizeSelect">Per page:</label>
                <select
                  id="pageSizeSelect"
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(parseInt(e.target.value, 10) || 15);
                    setCurrentPage(1);
                  }}
                >
                  <option value={15}>15</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
              </div>
            </div>
            <div className="pagination-controls">
              <button className="pagination-btn" disabled={safePage === 1} onClick={() => setCurrentPage(1)} title="First Page">
                « First
              </button>
              <button className="pagination-btn" disabled={safePage === 1} onClick={() => setCurrentPage(safePage - 1)} title="Previous Page">
                ‹ Prev
              </button>
              {pageNumbers.map((p, idx) =>
                p === '...' ? (
                  <span key={`e-${idx}`} className="pagination-ellipsis">
                    …
                  </span>
                ) : (
                  <button
                    key={p}
                    className={`pagination-btn${p === safePage ? ' active' : ''}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                )
              )}
              <button className="pagination-btn" disabled={safePage === totalPages} onClick={() => setCurrentPage(safePage + 1)} title="Next Page">
                Next ›
              </button>
              <button className="pagination-btn" disabled={safePage === totalPages} onClick={() => setCurrentPage(totalPages)} title="Last Page">
                Last »
              </button>
            </div>
          </div>
        )}
      </ChartPanel>
    </>
  );
}
