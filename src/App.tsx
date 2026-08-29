import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Login } from './pages/Login';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OfflineBanner } from './components/OfflineBanner';
import { NotificationToast } from './components/NotificationToast';
import { SensorDetailDrawer } from './components/SensorDetailDrawer';

// Pages
import { Dashboard } from './pages/Dashboard';
import { LiveSensors } from './pages/LiveSensors';
import { AIPrediction } from './pages/AIPrediction';
import { RiskMapPage } from './pages/RiskMapPage';
import { WeatherIntelligence } from './pages/WeatherIntelligence';
import { AlertCenter } from './pages/AlertCenter';
import { SensorNetwork } from './pages/SensorNetwork';
import { ReportsPage } from './pages/ReportsPage';
import { SystemHealth } from './pages/SystemHealth';
import { Architecture } from './pages/Architecture';
import { SimulationCenter } from './pages/SimulationCenter';
import { Settings } from './pages/Settings';

const MainLayout: React.FC = () => {
  const { isAuthenticated, activeTab } = useApp();

  if (!isAuthenticated) {
    return <Login />;
  }

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'sensors':
        return <LiveSensors />;
      case 'prediction':
        return <AIPrediction />;
      case 'riskmap':
        return <RiskMapPage />;
      case 'weather':
        return <WeatherIntelligence />;
      case 'alerts':
        return <AlertCenter />;
      case 'network':
        return <SensorNetwork />;
      case 'reports':
        return <ReportsPage />;
      case 'health':
        return <SystemHealth />;
      case 'architecture':
        return <Architecture />;
      case 'simulation':
        return <SimulationCenter />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Offline Banner when in edge disconnected mode */}
      <OfflineBanner />

      {/* Main Top Header */}
      <Header />

      {/* Body Area with Sidebar + Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Dynamic Page Content Viewport */}
        <main className="flex-1 overflow-y-auto bg-slate-950 bg-grid-pattern relative">
          {renderActivePage()}
        </main>
      </div>

      {/* Telemetry Sensor Node Detail Drawer */}
      <SensorDetailDrawer />

      {/* Global Notification Toast */}
      <NotificationToast />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
