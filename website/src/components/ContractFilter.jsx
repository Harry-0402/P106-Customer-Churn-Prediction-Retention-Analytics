import React from 'react';

export default function ContractFilter({ value, onChange }) {
  return (
    <div className="rx-select-pill">
      <label htmlFor="supplyPlanFilter">Supply Plan</label>
      <select
        id="supplyPlanFilter"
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
