import React from 'react';

export function SkeletonBox({ width = '100%', height = '16px', radius = '8px', style }) {
  return (
    <div
      className="rx-skeleton"
      style={{ width, height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  );
}

export function PageSkeleton() {
  return (
    <div className="rx-skeleton-page" aria-busy="true" aria-label="Loading view">
      <div className="rx-grid-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rx-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <SkeletonBox width="45%" height="14px" />
              <SkeletonBox width="25%" height="20px" radius="9999px" />
            </div>
            <SkeletonBox width="55%" height="32px" />
            <SkeletonBox width="85%" height="12px" />
            <SkeletonBox width="100%" height="6px" radius="9999px" />
          </div>
        ))}
      </div>

      <div className="rx-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <SkeletonBox width="38%" height="18px" />
        <SkeletonBox width="60%" height="12px" />
        <div className="rx-grid-2">
          <SkeletonBox width="100%" height="200px" radius="12px" />
          <SkeletonBox width="100%" height="200px" radius="12px" />
        </div>
      </div>
    </div>
  );
}

export function TableSkeleton({ rows = 8 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, idx) => (
        <tr key={idx}>
          <td><SkeletonBox width="84px" height="14px" /></td>
          <td><SkeletonBox width="130px" height="14px" /></td>
          <td><SkeletonBox width="48px" height="14px" /></td>
          <td><SkeletonBox width="96px" height="22px" radius="9999px" /></td>
          <td><SkeletonBox width="64px" height="14px" /></td>
          <td><SkeletonBox width="92px" height="22px" radius="9999px" /></td>
          <td><SkeletonBox width="220px" height="14px" /></td>
        </tr>
      ))}
    </>
  );
}
