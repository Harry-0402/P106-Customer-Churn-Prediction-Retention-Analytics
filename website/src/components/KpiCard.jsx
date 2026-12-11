import React from 'react';

const METER_COLORS = {
  green: 'var(--brand-primary)',
  emerald: 'var(--risk-low)',
  amber: 'var(--risk-med)',
  rose: 'var(--risk-high)',
};

const TEXT_COLORS = {
  rose: 'var(--risk-high)',
  amber: 'var(--risk-med)',
  emerald: 'var(--risk-low)',
};

export default function KpiCard({
  title,
  badge,
  value,
  pill,
  pillVariant = 'rose',
  subdesc,
  meterTitle,
  meterSegments = [],
  footerText,
}) {
  return (
    <div className="rx-kpi-card">
      <div>
        <div className="rx-kpi-top">
          <span className="rx-kpi-label">{title}</span>
          <span className="rx-pill rx-pill-neutral">{badge}</span>
        </div>

        <div className="rx-kpi-val-row">
          <div className="rx-kpi-num">{value}</div>
        </div>
        <div className="rx-kpi-sub">{subdesc}</div>
      </div>

      <div>
        <div className="rx-meter" title={meterTitle}>
          {meterSegments.map((seg, idx) => (
            <div
              key={idx}
              className="rx-meter-seg"
              style={{
                width: `${seg.width}%`,
                backgroundColor: METER_COLORS[seg.variant] || 'var(--brand-primary)',
              }}
            />
          ))}
        </div>
        <div className="rx-kpi-foot">
          <span>{footerText}</span>
          <span style={{ color: TEXT_COLORS[pillVariant] || 'var(--text-secondary)', fontWeight: 700 }}>
            {pill}
          </span>
        </div>
      </div>
    </div>
  );
}
