import React, { useState, useEffect, Suspense, lazy } from 'react';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import { PageSkeleton } from './components/Skeleton';

const CompanyPage = lazy(() => import('./pages/CompanyPage'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage'));
const PredictionPage = lazy(() => import('./pages/PredictionPage'));
const RetentionPage = lazy(() => import('./pages/RetentionPage'));
const CustomersPage = lazy(() => import('./pages/CustomersPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

const PAGES = {
  dashboard: { title: 'SnackRush | Customer Churn Analytics', Component: DashboardPage },
  company: { title: 'Company Profile | SnackRush', Component: CompanyPage },
  analytics: { title: 'Churn Drivers & Trends | SnackRush', Component: AnalyticsPage },
  prediction: { title: 'Risk Simulator | SnackRush', Component: PredictionPage },
  retention: { title: 'Retention Playbook | SnackRush', Component: RetentionPage },
  customers: { title: 'Customer Explorer | SnackRush', Component: CustomersPage },
  about: { title: 'Documentation | SnackRush', Component: AboutPage },
};

const DEFAULT_FILTERS = {
  supplyPlan: 'All',
  riskTier: 'All',
  tenureRange: 'All',
};

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  return PAGES[hash] ? hash : 'dashboard';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const pageMeta = PAGES[activePage] || PAGES.dashboard;
    document.title = pageMeta.title;
    window.scrollTo(0, 0);
  }, [activePage]);

  const navigate = (pageId) => {
    const target = PAGES[pageId] ? pageId : 'dashboard';
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    setActivePage(target);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const { Component } = PAGES[activePage] || PAGES.dashboard;

  return (
    <Layout
      activePage={activePage}
      onNavigate={navigate}
      filters={filters}
      onFilterChange={handleFilterChange}
      onClearFilters={handleClearFilters}
    >
      <Suspense fallback={<PageSkeleton />}>
        <Component
          onNavigate={navigate}
          supplyPlan={filters.supplyPlan}
          filters={filters}
          onFilterChange={handleFilterChange}
        />
      </Suspense>
    </Layout>
  );
}
