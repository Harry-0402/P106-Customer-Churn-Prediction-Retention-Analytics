import React from 'react';

export default function HeroBanner({ title, subtitle, right }) {
  return (
    <div className="welcome-hero-card">
      <div className="welcome-hero-left">
        <h1 className="welcome-hero-title">{title}</h1>
        {subtitle && <p className="welcome-hero-subtitle">{subtitle}</p>}
      </div>
      {right && <div className="welcome-hero-right">{right}</div>}
    </div>
  );
}
