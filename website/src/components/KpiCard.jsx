import React from 'react';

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
  footerLinkLabel,
  onFooterClick,
}) {
  return (
    <div className="asset-card">
      <div>
        <div className="asset-card-header">
          <div className="asset-header-left">
            <div className="asset-card-title">{title}</div>
          </div>
          <span className="asset-card-badge">{badge}</span>
        </div>

        <div className="asset-value-row">
          <div className="asset-main-number">{value}</div>
          <span className={`asset-status-pill ${pillVariant}`}>{pill}</span>
        </div>
        <div className="asset-card-subdesc">{subdesc}</div>
      </div>

      <div>
        <div className="asset-meter-track" title={meterTitle}>
          {meterSegments.map((seg, idx) => (
            <div
              key={idx}
              className={`asset-meter-fill ${seg.variant}`}
              style={{ width: `${seg.width}%` }}
            />
          ))}
        </div>
        <div className="asset-footer-row">
          <span>{footerText}</span>
          <a
            href="#navigate"
            className="asset-footer-link"
            onClick={(e) => {
              e.preventDefault();
              if (onFooterClick) onFooterClick();
            }}
          >
            {footerLinkLabel} <span>→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
