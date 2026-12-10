import React from 'react';

export default function HeroBanner({ title, subtitle, right }) {
  return (
    <section className="rx-page-header">
      <div>
        <h1 className="rx-page-title">{title}</h1>
        {subtitle && <p className="rx-page-sub">{subtitle}</p>}
      </div>
      {right && <div className="rx-page-actions">{right}</div>}
    </section>
  );
}
