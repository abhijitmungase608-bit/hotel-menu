import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { RegisterPage } from './components/auth/RegisterPage';
import { CustomerMenu } from './components/menu/CustomerMenu';
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { SuperAdminPortal } from './components/admin/SuperAdminPortal';
import { ToastContainer } from './components/common/ToastContainer';
import { AuthModal } from './components/common/AuthModal';

const AppContent: React.FC = () => {
  const { currentView, currentUser } = useApp();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white">
      {/* View Switcher Router: Pre-login Overview, Auth, Customer Menu & Dashboard */}
      {currentView === 'landing' && !currentUser && <LandingPage />}
      {currentView === 'register' && <RegisterPage />}
      {currentView === 'login' && <LoginPage />}
      {currentView === 'menu' && <CustomerMenu />}
      {(currentView === 'dashboard' || (currentView === 'landing' && currentUser)) && <DashboardLayout />}
      {currentView === 'admin' && <SuperAdminPortal />}

      {/* Global Modals & Overlays */}
      <ToastContainer />
      <AuthModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
