import React from 'react';
import { TrendingUp, TrendingDown, Flame } from 'lucide-react';
import { formatPercent } from '../utils/formatters';
import { useCurrency } from '../context/CurrencyContext';

export function GlobalBar({ globalStats, trending = [] }) {
  const { formatMarketCap } = useCurrency();
  if (!globalStats) return null;

  const marketCap = globalStats?.total_market_cap?.usd;
  const volume24h = globalStats?.total_volume?.usd;
  const marketCapChange = globalStats?.market_cap_change_percentage_24h_usd;
  const btcDominance = globalStats?.market_cap_percentage?.btc;
  const ethDominance = globalStats?.market_cap_percentage?.eth;

  const isPositive = (marketCapChange ?? 0) >= 0;

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-2 transition-all">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] font-black uppercase tracking-widest">
          
          <div className="flex flex-wrap items-center gap-6 text-gray-500 dark:text-gray-400">
            <div className="flex items-center">
              <span className="text-gray-400 dark:text-gray-600 mr-2">Market Cap:</span>
              <span className="text-gray-900 dark:text-gray-100">
                {marketCap ? formatMarketCap(marketCap) : 'N/A'}
              </span>
              {typeof marketCapChange === 'number' && (
                <span className={`ml-2 flex inline-flex items-center ${
                  isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {isPositive ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
                  {formatPercent(marketCapChange)}
                </span>
              )}
            </div>
            
            <div className="hidden sm:flex items-center">
              <span className="text-gray-400 dark:text-gray-600 mr-2">24h Vol:</span>
              <span className="text-gray-900 dark:text-gray-100">
                {volume24h ? formatMarketCap(volume24h) : 'N/A'}
              </span>
            </div>
            
            <div className="flex items-center">
              <span className="text-gray-400 dark:text-gray-600 mr-2">Dominance:</span>
              <span className="text-gray-900 dark:text-gray-100">
                BTC {typeof btcDominance === 'number' ? btcDominance.toFixed(1) : '0'}% • ETH {typeof ethDominance === 'number' ? ethDominance.toFixed(1) : '0'}%
              </span>
            </div>
          </div>

          {trending && trending.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 hide-scrollbar">
              <div className="flex items-center text-orange-500 dark:text-orange-400 mr-1 whitespace-nowrap">
                <Flame className="w-3.5 h-3.5 mr-1" />
                Trending
              </div>
              <div className="flex gap-2">
                {trending.slice(0, 3).map((item) => (
                  <div key={item.item.id} className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-md text-[9px] font-black text-gray-700 dark:text-gray-300 whitespace-nowrap border border-gray-200 dark:border-gray-700">
                    <img src={item.item.thumb} alt={item.item.name} className="w-3 h-3 rounded-full" />
                    <span>{item.item.symbol.toUpperCase()}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
