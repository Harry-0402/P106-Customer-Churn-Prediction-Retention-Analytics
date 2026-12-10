import React from 'react';

export default function TickerCard({
  label,
  badge,
  value,
  valueColor,
  subtext,
  icon,
  iconVariant,
  active,
  onClick,
  title,
  style,
  valueStyle,
}) {
  return (
    <div
      className={`ticker-box${active ? ' active-inspect' : ''}`}
      onClick={onClick}
      title={title}
      style={style}
    >
      <div className="ticker-label-row">
        {icon ? (
          <div className="ticker-label-left">
            <div className={`ticker-icon-circle ${iconVariant}`}>{icon}</div>
            <span className="ticker-label">{label}</span>
          </div>
        ) : (
          <span className="ticker-label">{label}</span>
        )}
        {badge && <span className="ticker-mini-badge">{badge}</span>}
      </div>
      <div className="ticker-big-val" style={{ color: valueColor, ...valueStyle }}>
        {value}
      </div>
      <div className="ticker-subtext">{subtext}</div>
    </div>
  );
}
