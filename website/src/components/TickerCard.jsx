import React from 'react';

export default function TickerCard({
  label,
  badge,
  value,
  valueColor,
  subtext,
  active,
  onClick,
  title,
  style,
}) {
  return (
    <div
      className={`rx-ticker-card${onClick ? ' clickable' : ''}${active ? ' active' : ''}`}
      onClick={onClick}
      title={title}
      style={style}
    >
      <div className="rx-kpi-top">
        <span className="rx-kpi-label" style={{ fontSize: '0.78rem' }}>{label}</span>
        {badge && <span className="rx-pill rx-pill-neutral" style={{ fontSize: '0.68rem' }}>{badge}</span>}
      </div>
      <div className="rx-ticker-val" style={{ color: valueColor || 'var(--text-primary)' }}>
        {value}
      </div>
      <div className="rx-kpi-sub" style={{ fontSize: '0.74rem' }}>{subtext}</div>
    </div>
  );
}
