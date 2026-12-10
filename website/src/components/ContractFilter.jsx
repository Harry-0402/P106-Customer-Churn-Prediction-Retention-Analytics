import React, { useState, useRef, useEffect } from 'react';

const PLAN_OPTIONS = [
  { value: 'All', label: 'All Plans', meta: '7,043' },
  { value: 'Month-to-month', label: 'Monthly Plan', meta: '3,875' },
  { value: 'One year', label: '1-Year Plan', meta: '1,473' },
  { value: 'Two year', label: '2-Year Plan', meta: '1,695' },
];

export default function ContractFilter({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const selected = PLAN_OPTIONS.find((opt) => opt.value === value) || PLAN_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="rx-dropdown" ref={containerRef}>
      <button
        type="button"
        className={`rx-dropdown-trigger${open ? ' open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Filter by supply plan"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="rx-dropdown-label">Supply Plan</span>
        <span className="rx-dropdown-value">
          <span>{selected.label}</span>
          <svg
            className="rx-dropdown-chevron"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {open && (
        <ul className="rx-dropdown-menu" role="listbox" aria-label="Supply plan options">
          {PLAN_OPTIONS.map((opt) => {
            const isSelected = opt.value === selected.value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`rx-dropdown-option${isSelected ? ' active' : ''}`}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span>{opt.label}</span>
                  <span className="rx-dropdown-meta">
                    {isSelected ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      opt.meta
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
