import React from 'react';

export default function ChartPanel({ title, subtitle, badge, badgeVariant = 'neutral', right, children, style }) {
  const pillClass =
    badgeVariant === 'purple'
      ? 'rx-pill-neutral'
      : `rx-pill-${badgeVariant}`;

  return (
    <section className="rx-card" style={style}>
      {(title || subtitle || badge || right) && (
        <div className="rx-card-header">
          <div>
            {title && <h2 className="rx-card-title">{title}</h2>}
            {subtitle && <p className="rx-card-sub">{subtitle}</p>}
          </div>
          {right || (badge && <span className={`rx-pill ${pillClass}`}>{badge}</span>)}
        </div>
      )}
      {children}
    </section>
  );
}
