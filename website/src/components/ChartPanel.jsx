import React from 'react';

export default function ChartPanel({ title, subtitle, badge, badgeVariant = 'purple', right, children, style }) {
  return (
    <div className="chart-panel-card" style={style}>
      {(title || subtitle || badge || right) && (
        <div className="chart-panel-header">
          <div>
            {title && <div className="chart-panel-title">{title}</div>}
            {subtitle && <div className="chart-panel-sub">{subtitle}</div>}
          </div>
          {right || (badge && <span className={`badge-neon badge-neon-${badgeVariant}`}>{badge}</span>)}
        </div>
      )}
      {children}
    </div>
  );
}
