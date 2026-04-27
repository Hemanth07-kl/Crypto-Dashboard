import React, { Suspense } from 'react';
import { GlobalBar } from '../components/GlobalBar';
import { GainersLosers } from '../components/GainersLosers';
import { CoinTable } from '../components/CoinTable';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { ErrorBanner } from '../components/ErrorBanner';
import { NewsSection } from '../components/NewsSection';
import { useCurrency } from '../context/CurrencyContext';

// Standard Lucide icons
import { BellRing as BellIcon, X as XIcon } from 'lucide-react';

export function Home({ 
  coins = [], 
  globalStats, 
  trending = [], 
  loading, 
  error, 
  refetch, 
  activeAlerts = [], 
  dismissAlert, 
  handleRowClick 
}) {
  const { convertValue, symbol } = useCurrency();
  const totalMarketCap = globalStats?.total_market_cap?.usd;
  const marketCapChange = globalStats?.market_cap_change_percentage_24h_usd;

  const convertedMC = convertValue(totalMarketCap);
  const displayMC = convertedMC ? `${symbol}${(convertedMC / 1e12).toFixed(2)} Trillion` : '...';

  return (
    <div className="w-full min-w-0 space-y-6">
      <GlobalBar globalStats={globalStats} trending={trending} />

      <div>
        <div className="mb-6">
          <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white mb-2 uppercase">
            Market Overview
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            Global market cap is {displayMC}, 
            a {marketCapChange >= 0 ? '+' : ''}{marketCapChange?.toFixed(1) || '0.0'}% change in the last 24h.
          </p>
        </div>

        {/* Alert Banners */}
        {activeAlerts.length > 0 && (
          <div className="mb-6 space-y-2">
            {activeAlerts.map(alert => {
              const coin = coins.find(c => c.id === alert.coinId);
              if (!coin) return null;
              return (
                <div key={alert.id} className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700/50 text-yellow-800 dark:text-yellow-400 px-4 py-3 rounded-xl flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <BellIcon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-bold text-sm">
                      {alert.condition === 'above' 
                        ? `Trigger: ${coin.name} > $${alert.price}` 
                        : `Trigger: ${coin.name} < $${alert.price}`}
                    </span>
                  </div>
                  <button onClick={() => dismissAlert(alert.id)} className="text-yellow-600 hover:text-yellow-900 dark:text-yellow-500 dark:hover:text-yellow-300">
                    <XIcon className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {error && <ErrorBanner message={error} onRetry={refetch} />}

        <div className="mb-8">
          <GainersLosers coins={coins} />
        </div>

        {loading && coins.length === 0 ? (
          <LoadingSkeleton />
        ) : (
          <CoinTable 
            coins={coins} 
            onRowClick={handleRowClick} 
          />
        )}

        <Suspense fallback={<div className="mt-12 h-48 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-xl"></div>}>
          <NewsSection />
        </Suspense>
      </div>
    </div>
  );
}
