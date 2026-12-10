import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ activePage, onNavigate, children }) {
  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      <div className="app-main">
        <main className="content-body">{children}</main>
      </div>
    </div>
  );
}
