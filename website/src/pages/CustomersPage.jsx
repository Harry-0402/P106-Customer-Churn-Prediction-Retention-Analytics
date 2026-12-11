import React, { useState, useEffect, useMemo } from 'react';
import TickerCard from '../components/TickerCard';
import ChartPanel from '../components/ChartPanel';
import { TableSkeleton } from '../components/Skeleton';

let cachedCustomers = null;

const FALLBACK_CUSTOMERS = [
  { customer_id: 'CUST-7821', name: 'Sarah Jenkins', tenure_months: 3, contract: 'Month-to-month', monthly_charges: 89.5, risk_tier: 'High', churn_probability: 0.88, recommended_action: 'Urgent: Offer 20% discount on 1-year contract migration + free 6mo Trade Merchandising & Seeds Mix tasting kit.' },
  { customer_id: 'CUST-4912', name: 'Marcus Vance', tenure_months: 7, contract: 'Month-to-month', monthly_charges: 74.2, risk_tier: 'High', churn_probability: 0.74, recommended_action: 'Onboarding Call: Schedule store check-in & deliver complimentary Seeds Mix 4-flavour tasting trial.' },
  { customer_id: 'CUST-3108', name: 'Elena Rostova', tenure_months: 18, contract: 'One year', monthly_charges: 65.0, risk_tier: 'Medium', churn_probability: 0.48, recommended_action: 'Renewal Trigger: Send early-bird renewal incentive with 100% damaged/expiry stock return cover.' },
  { customer_id: 'CUST-6523', name: 'David Chen', tenure_months: 24, contract: 'Month-to-month', monthly_charges: 55.4, risk_tier: 'Medium', churn_probability: 0.42, recommended_action: 'Loyalty Plan: Transition to guaranteed 2-year distributor wholesale pricing.' },
  { customer_id: 'CUST-1049', name: 'Robert Miller', tenure_months: 52, contract: 'Two year', monthly_charges: 105.2, risk_tier: 'Low', churn_probability: 0.12, recommended_action: 'VIP Care: Quarterly executive appreciation gift & branded countertop Seeds Mix snack dispenser.' },
  { customer_id: 'CUST-8834', name: 'Anita Patel', tenure_months: 68, contract: 'Two year', monthly_charges: 24.5, risk_tier: 'Low', churn_probability: 0.05, recommended_action: 'Maintain Service: Standard automated billing & periodic satisfaction survey.' },
  { customer_id: 'CUST-2991', name: 'Jordan Taylor', tenure_months: 2, contract: 'Month-to-month', monthly_charges: 95.8, risk_tier: 'High', churn_probability: 0.92, recommended_action: 'Critical Outreach: Direct KAM manager store visit & invoice discount adjustment.' },
  { customer_id: 'CUST-5420', name: 'Grace Hopper', tenure_months: 36, contract: 'One year', monthly_charges: 82.1, risk_tier: 'Low', churn_probability: 0.31, recommended_action: 'Mid-tier Retention: Complimentary Trade Merchandising trial upon 2nd contract.' },
];

export default function CustomersPage({ filters = {}, onFilterChange }) {
  const [customers, setCustomers] = useState(() => cachedCustomers || []);
  const [loading, setLoading] = useState(!cachedCustomers);
  const [search, setSearch] = useState('');
  const [localRiskTier, setLocalRiskTier] = useState('All');
  const [localContract, setLocalContract] = useState('All');
  const [sortColumn, setSortColumn] = useState('customer_id');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  const riskTier = filters.riskTier && filters.riskTier !== 'All' ? filters.riskTier : localRiskTier;
  const contract = filters.supplyPlan && filters.supplyPlan !== 'All' ? filters.supplyPlan : localContract;
  const tenureRange = filters.tenureRange || 'All';

  useEffect(() => {
    if (cachedCustomers) return;
    let active = true;
    fetch('data/customer-risk-demo.json')
      .then((res) => res.json())
      .then((data) => {
        cachedCustomers = data;
        if (active) {
          setCustomers(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setCustomers(FALLBACK_CUSTOMERS);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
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
      let matchTenure = true;
      if (tenureRange === '0-12') matchTenure = c.tenure_months <= 12;
      else if (tenureRange === '13-24') matchTenure = c.tenure_months >= 13 && c.tenure_months <= 24;
      else if (tenureRange === '25-48') matchTenure = c.tenure_months >= 25 && c.tenure_months <= 48;
      else if (tenureRange === '49-72') matchTenure = c.tenure_months >= 49;
      return matchSearch && matchRisk && matchContract && matchTenure;
    });

    const dir = sortDirection === 'asc' ? 1 : -1;
    list.sort((a, b) => {
      const valA = a[sortColumn];
      const valB = b[sortColumn];
      if (typeof valA === 'string') return valA.localeCompare(valB || '') * dir;
      return ((valA || 0) - (valB || 0)) * dir;
    });
    return list;
  }, [customers, search, riskTier, contract, tenureRange, sortColumn, sortDirection]);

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
      <div className="rx-grid-4">
        <TickerCard label="All Customers" badge="Total" value="7,043" valueColor="var(--brand-primary)" subtext="Customers in system" />
        <TickerCard label="High-Risk Customers" badge=">65% Risk" value="1,284" valueColor="var(--risk-high)" subtext="Need quick follow-up" />
        <TickerCard label="Average Monthly Bill" badge="Avg" value="₹64.76" valueColor="var(--text-primary)" subtext="Per customer each month" />
        <TickerCard label="Prediction Accuracy" badge="Random Forest" value="80.2%" valueColor="var(--risk-low)" subtext="Catches 8 out of 10 leavers" />
      </div>

      <ChartPanel title="Customer Risk Directory" subtitle={countSubtitle} badge="Live List">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: '220px' }}>
            <input
              type="text"
              className="rx-input"
              placeholder="Search by Customer ID or Name..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="rx-select-pill">
            <label htmlFor="filterRiskTier">Risk Tier</label>
            <select
              id="filterRiskTier"
              value={riskTier}
              onChange={(e) => {
                setLocalRiskTier(e.target.value);
                if (onFilterChange) onFilterChange('riskTier', e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="All">All Risk Tiers</option>
              <option value="High">High Risk Only</option>
              <option value="Medium">Medium Risk Only</option>
              <option value="Low">Low Risk Only</option>
            </select>
          </div>

          <div className="rx-select-pill">
            <label htmlFor="filterContract">Contract</label>
            <select
              id="filterContract"
              value={contract}
              onChange={(e) => {
                setLocalContract(e.target.value);
                if (onFilterChange) onFilterChange('supplyPlan', e.target.value);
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

        <div className="rx-table-wrap">
          <table className="rx-table">
            <thead>
              <tr>
                <th className="sortable" onClick={() => handleSort('customer_id')}>
                  Customer ID {renderSortIndicator('customer_id')}
                </th>
                <th className="sortable" onClick={() => handleSort('name')}>
                  Customer Name {renderSortIndicator('name')}
                </th>
                <th className="sortable" onClick={() => handleSort('tenure_months')}>
                  Tenure {renderSortIndicator('tenure_months')}
                </th>
                <th className="sortable" onClick={() => handleSort('contract')}>
                  Contract {renderSortIndicator('contract')}
                </th>
                <th className="sortable" onClick={() => handleSort('monthly_charges')}>
                  Monthly Fee {renderSortIndicator('monthly_charges')}
                </th>
                <th className="sortable" onClick={() => handleSort('churn_probability')}>
                  Risk Tier {renderSortIndicator('churn_probability')}
                </th>
                <th>Prescribed Retention Playbook</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <TableSkeleton rows={8} />
              ) : pageData.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                    No customer records matching selected filters.
                  </td>
                </tr>
              ) : (
                pageData.map((c) => {
                  const pillClass =
                    c.risk_tier === 'High'
                      ? 'rx-pill rx-pill-rose'
                      : c.risk_tier === 'Medium'
                        ? 'rx-pill rx-pill-amber'
                        : 'rx-pill rx-pill-emerald';
                  const probPercent = Math.round(c.churn_probability * 100);
                  return (
                    <tr key={c.customer_id}>
                      <td style={{ fontWeight: 700, color: 'var(--brand-primary)', fontFamily: 'var(--font-mono)' }}>
                        {c.customer_id}
                      </td>
                      <td><strong>{c.name || 'Anonymous Customer'}</strong></td>
                      <td>{c.tenure_months} mos</td>
                      <td><span className="rx-pill rx-pill-neutral">{c.contract}</span></td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                        ₹{parseFloat(c.monthly_charges).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td><span className={pillClass}>{c.risk_tier} ({probPercent}%)</span></td>
                      <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{c.recommended_action}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {totalRecords > 0 && (
          <div className="rx-pagination">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span>
                Showing <strong>{(startIndex + 1).toLocaleString('en-IN')}–{endIndex.toLocaleString('en-IN')}</strong> of{' '}
                <strong>{totalRecords.toLocaleString('en-IN')}</strong>
              </span>
              <div className="rx-select-pill" style={{ padding: '0.25rem 0.6rem' }}>
                <label htmlFor="pageSizeSelect">Per page</label>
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
            <div className="rx-page-btns">
              <button className="rx-page-btn" disabled={safePage === 1} onClick={() => setCurrentPage(1)}>« First</button>
              <button className="rx-page-btn" disabled={safePage === 1} onClick={() => setCurrentPage(safePage - 1)}>‹ Prev</button>
              {pageNumbers.map((p, idx) =>
                p === '...' ? (
                  <span key={`e-${idx}`} style={{ padding: '0 0.25rem' }}>…</span>
                ) : (
                  <button
                    key={p}
                    className={`rx-page-btn${p === safePage ? ' active' : ''}`}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </button>
                )
              )}
              <button className="rx-page-btn" disabled={safePage === totalPages} onClick={() => setCurrentPage(safePage + 1)}>Next ›</button>
              <button className="rx-page-btn" disabled={safePage === totalPages} onClick={() => setCurrentPage(totalPages)}>Last »</button>
            </div>
          </div>
        )}
      </ChartPanel>
    </>
  );
}
