import React from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { TrendingUp, TrendingDown, Activity, Clock, Globe } from 'lucide-react';

export function MarketStrip({ globalStats }) {
  const { formatMarketCap, symbol } = useCurrency();
  
  const marketCap = globalStats?.total_market_cap?.usd;
  const marketCapChange = globalStats?.market_cap_change_percentage_24h_usd;
  const btcDominance = globalStats?.market_cap_percentage?.btc;
  const isBullish = marketCapChange >= 0;
  
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="w-full bg-white/40 dark:bg-[#1A1D23]/40 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800/50 py-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-4 text-[11px] font-black uppercase tracking-[0.1em]">
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            Welcome back 👋
          </div>
          <div className="h-3 w-[1px] bg-gray-200 dark:bg-gray-800 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-gray-400">Market Status:</span>
            <span className={`flex items-center gap-1 ${isBullish ? 'text-green-500' : 'text-red-500'}`}>
              {isBullish ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {isBullish ? 'Bullish' : 'Bearish'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6 overflow-x-auto hide-scrollbar">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Globe className="w-3 h-3 text-blue-500" />
            <span className="text-gray-400">Market Cap:</span>
            <span className="text-gray-900 dark:text-white">{marketCap ? formatMarketCap(marketCap) : '...'}</span>
          </div>
          
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Activity className="w-3 h-3 text-orange-500" />
            <span className="text-gray-400">BTC Dominance:</span>
            <span className="text-gray-900 dark:text-white">{btcDominance ? `${btcDominance.toFixed(1)}%` : '...'}</span>
          </div>

          <div className="flex items-center gap-2 whitespace-nowrap">
            <Clock className="w-3 h-3 text-purple-500" />
            <span className="text-gray-400">Last Updated:</span>
            <span className="text-gray-900 dark:text-white">{now}</span>
          </div>
        </div>
        
      </div>
    </div>
  );
}
