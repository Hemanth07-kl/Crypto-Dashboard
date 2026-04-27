import React from 'react';
import { GainersLosers } from '../components/GainersLosers';
import { PieChart, TrendingUp, BarChart3, Globe2 } from 'lucide-react';
import { formatPercent } from '../utils/formatters';
import { useCurrency } from '../context/CurrencyContext';

export function MarketPage({ globalStats, coins }) {
  const { formatMarketCap } = useCurrency();
  
  if (!globalStats) return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  const marketTrend = (globalStats.market_cap_change_percentage_24h_usd || 0) >= 0 ? 'Bullish' : 'Bearish';

  return (
    <div className="py-4">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-3 uppercase tracking-tighter">Market Metrics</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
          Comprehensive global cryptocurrency performance data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-[#1A1D23] p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-xl group">
          <div className="flex items-center gap-3 text-blue-600 dark:text-blue-400 mb-4">
            <PieChart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Total Market Cap</span>
          </div>
          <div className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            {formatMarketCap(globalStats.total_market_cap?.usd)}
          </div>
          <div className={`text-xs font-black mt-2 ${globalStats.market_cap_change_percentage_24h_usd >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {formatPercent(globalStats.market_cap_change_percentage_24h_usd)} 24h
          </div>
        </div>

        <div className="bg-white dark:bg-[#1A1D23] p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-xl group">
          <div className="flex items-center gap-3 text-orange-500 dark:text-orange-400 mb-4">
            <TrendingUp className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">BTC Dominance</span>
          </div>
          <div className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            {globalStats.market_cap_percentage?.btc?.toFixed(1)}%
          </div>
          <div className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-tighter">Market Share</div>
        </div>

        <div className="bg-white dark:bg-[#1A1D23] p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-xl group">
          <div className="flex items-center gap-3 text-purple-500 dark:text-purple-400 mb-4">
            <BarChart3 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">24h Trading Vol</span>
          </div>
          <div className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">
            {formatMarketCap(globalStats.total_volume?.usd)}
          </div>
          <div className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-tighter">Total Volume</div>
        </div>

        <div className="bg-white dark:bg-[#1A1D23] p-6 rounded-[2rem] border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-xl group">
          <div className="flex items-center gap-3 text-green-600 dark:text-green-400 mb-4">
            <Globe2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-widest">Market Trend</span>
          </div>
          <div className={`text-2xl font-black tracking-tight ${marketTrend === 'Bullish' ? 'text-green-500' : 'text-red-500'}`}>
            {marketTrend}
          </div>
          <div className="text-xs text-gray-400 mt-2 font-bold uppercase tracking-tighter">24h Outlook</div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1A1D23] p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tighter">Market Leaders</h2>
        <GainersLosers coins={coins} />
      </div>
    </div>
  );
}
