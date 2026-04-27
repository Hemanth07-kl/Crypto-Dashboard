import React, { useState, useCallback, Suspense, lazy, useEffect } from 'react';
import { Header } from './components/Header';
import { useCoins } from './hooks/useCoins';
import { useAlerts } from './hooks/useAlerts';
import { useAuth } from './context/AuthContext';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { CoinDetail } from './pages/CoinDetail';
import { PortfolioPage } from './pages/PortfolioPage';
import { ExchangesPage } from './pages/ExchangesPage';
import { InfoPage } from './pages/InfoPage';
import { MarketPage } from './pages/MarketPage';
import { TrendingPage } from './pages/TrendingPage';
import { LoginModal } from './components/LoginModal';
import { SettingsModal } from './components/SettingsModal';
import { Toaster } from 'react-hot-toast';
import { ChatBot } from './components/ChatBot';

// Safe Lazy Loading with retry logic
const safeLazy = (importFn) => lazy(() =>
  importFn().catch(err => {
    console.error('Lazy loading failed:', err);
    return { default: () => <div className="p-4 text-center text-red-500">Failed to load component. Please refresh.</div> };
  })
);

const Portfolio = safeLazy(() => import('./components/Portfolio').then(module => ({ default: module.Portfolio })));
const AlertsModal = safeLazy(() => import('./components/AlertsModal').then(module => ({ default: module.AlertsModal })));

function App() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { coins = [], globalStats, trending = [], loading, error, timeUntilRefresh, refetch } = useCoins();
  const { alerts = [], triggeredAlerts = [], addAlert, removeAlert } = useAlerts(coins);
  
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [dismissedAlertIds, setDismissedAlertIds] = useState(new Set());

  // Global error logging
  useEffect(() => {
    const handleError = (event) => {
      console.error('Global Error caught:', event.error);
    };
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  const handleRowClick = useCallback((coin) => {
    if (coin?.id) navigate(`/coin/${coin.id}`);
  }, [navigate]);

  const togglePortfolio = useCallback(() => {
    if (!user) {
      setIsLoginOpen(true);
      return;
    }
    setIsPortfolioOpen(prev => !prev);
  }, [user]);

  const toggleAlerts = useCallback(() => {
    if (!user) {
      setIsLoginOpen(true);
      return;
    }
    setIsAlertsOpen(prev => !prev);
  }, [user]);

  const dismissAlert = useCallback((alertId) => {
    setDismissedAlertIds(prev => {
      const newSet = new Set(prev);
      newSet.add(alertId);
      return newSet;
    });
  }, []);

  const activeAlerts = Array.isArray(triggeredAlerts)
    ? triggeredAlerts.filter(a => a && !dismissedAlertIds.has(a.id))
    : [];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0E14] text-gray-900 dark:text-gray-100 font-sans transition-colors duration-500 flex flex-col">
      <Toaster 
        position="top-right" 
        toastOptions={{
          className: 'dark:bg-gray-800 dark:text-white dark:border-gray-700 font-bold text-sm rounded-xl border border-gray-100 shadow-xl',
          duration: 3000,
        }}
      />
      
      <Header 
        timeUntilRefresh={timeUntilRefresh} 
        onTogglePortfolio={togglePortfolio} 
        onToggleAlerts={toggleAlerts}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <div className="pt-16 flex-1">
        <div className="max-w-[1600px] mx-auto px-4 py-6">

          <div className="flex flex-col xl:flex-row gap-6 items-start">

            {/* LEFT DASHBOARD AREA */}
            <main className="flex-1 min-w-0 w-full">
              <Suspense fallback={
                <div className="flex flex-col items-center justify-center py-32 space-y-4">
                  <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin" />
                  <p className="text-sm font-black uppercase tracking-widest text-gray-400 animate-pulse">Fetching live crypto market data...</p>
                </div>
              }>
                <Routes>
                  <Route path="/" element={
                    <Home 
                      coins={coins}
                      globalStats={globalStats}
                      trending={trending}
                      loading={loading}
                      error={error}
                      refetch={refetch}
                      activeAlerts={activeAlerts}
                      dismissAlert={dismissAlert}
                      handleRowClick={handleRowClick}
                    />
                  } />
                  <Route path="/coin/:id" element={<CoinDetail />} />
                  <Route path="/portfolio" element={<PortfolioPage coins={coins} />} />
                  <Route path="/exchanges" element={<ExchangesPage />} />
                  <Route path="/info" element={<InfoPage />} />
                  <Route path="/market" element={<MarketPage globalStats={globalStats} coins={coins} />} />
                  <Route path="/trending" element={<TrendingPage trending={trending} />} />
                </Routes>
              </Suspense>
            </main>

            {/* RIGHT CHATBOT AREA */}
            <aside className="w-full xl:w-[300px] xl:min-w-[300px] flex-shrink-0 self-start sticky top-20">
              <div className="relative w-full">
                <ChatBot />
              </div>
            </aside>

          </div>

        </div>
      </div>

      <footer className="w-full py-12 px-4 border-t border-gray-100 dark:border-gray-800/50 mt-12 bg-white/30 dark:bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="text-white font-black text-xl italic">C</span>
            </div>
            <span className="text-xl font-black tracking-tighter text-gray-900 dark:text-white uppercase">Crypto Dashboard</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
            <span className="hover:text-blue-500 cursor-default transition-colors">Live Data Powered by Public APIs</span>
            <span className="w-1 h-1 bg-gray-300 dark:bg-gray-700 rounded-full my-auto" />
            <span className="hover:text-blue-500 cursor-default transition-colors">Built with React + Tailwind</span>
            <span className="w-1 h-1 bg-gray-300 dark:bg-gray-700 rounded-full my-auto" />
            <span className="hover:text-blue-500 cursor-default transition-colors">Real-time Performance</span>
          </div>

          <p className="text-[11px] font-bold text-gray-500 dark:text-gray-500">
            © 2026 Crypto Dashboard. Designed by <span className="text-blue-600 dark:text-blue-400">Hemanth Kumar K L</span>. All rights reserved.
          </p>
        </div>
      </footer>

      <Suspense fallback={null}>
        {isPortfolioOpen && (
          <Portfolio 
            isOpen={isPortfolioOpen} 
            onClose={() => setIsPortfolioOpen(false)} 
            coins={coins}
          />
        )}

        {isAlertsOpen && (
          <AlertsModal 
            isOpen={isAlertsOpen} 
            onClose={() => setIsAlertsOpen(false)} 
            coins={coins}
            alerts={alerts}
            addAlert={addAlert}
            removeAlert={removeAlert}
          />
        )}
      </Suspense>

      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
}

export default App;
