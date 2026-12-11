import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import CompanyPage from './pages/CompanyPage';
import AnalyticsPage from './pages/AnalyticsPage';
import PredictionPage from './pages/PredictionPage';
import RetentionPage from './pages/RetentionPage';
import CustomersPage from './pages/CustomersPage';
import AboutPage from './pages/AboutPage';

const PAGES = {
  dashboard: { title: 'SnackRush | Customer Churn Analytics', Component: DashboardPage },
  company: { title: 'Company Profile | SnackRush', Component: CompanyPage },
  analytics: { title: 'Churn Drivers & Trends | SnackRush', Component: AnalyticsPage },
  prediction: { title: 'Risk Simulator | SnackRush', Component: PredictionPage },
  retention: { title: 'Retention Playbook | SnackRush', Component: RetentionPage },
  customers: { title: 'Customer Explorer | SnackRush', Component: CustomersPage },
  about: { title: 'Documentation | SnackRush', Component: AboutPage },
};

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  return PAGES[hash] ? hash : 'dashboard';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [supplyPlan, setSupplyPlan] = useState('All');

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const pageMeta = PAGES[activePage] || PAGES.dashboard;
    document.title = pageMeta.title;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage]);

  const navigate = (pageId) => {
    const target = PAGES[pageId] ? pageId : 'dashboard';
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    setActivePage(target);
  };

  const { Component } = PAGES[activePage] || PAGES.dashboard;

  return (
    <Layout
      activePage={activePage}
      onNavigate={navigate}
      supplyPlan={supplyPlan}
      onSupplyPlanChange={setSupplyPlan}
    >
      <Component onNavigate={navigate} supplyPlan={supplyPlan} />
    </Layout>
  );
}
