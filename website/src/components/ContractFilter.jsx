import React from 'react';

export default function ContractFilter({ value, onChange }) {
  return (
    <div className="contract-filter-bar">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
      </svg>
      <select
        className="contract-filter-select"
        aria-label="Filter by supply plan"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All">All Plans</option>
        <option value="Month-to-month">Monthly Plan</option>
        <option value="One year">1-Year Plan</option>
        <option value="Two year">2-Year Plan</option>
      </select>
    </div>
  );
}
