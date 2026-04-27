import React from 'react';
import { Flame, TrendingUp, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

export function TrendingPage({ trending = [] }) {
  return (
    <div className="py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2 uppercase tracking-tighter flex items-center gap-3">
            <Flame className="w-10 h-10 text-orange-500 animate-pulse" /> Trending
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs">
            Most searched coins in the last 24h
          </p>
        </div>
        <div className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm">
           <Search className="w-4 h-4 text-gray-400" />
           <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Live Updates</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {trending.map((item, index) => {
          const coin = item.item;
          return (
            <Link 
              key={coin.id} 
              to={`/coin/${coin.id}`}
              className="bg-white dark:bg-[#1A1D23] p-8 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-2xl hover:scale-[1.02] transition-all group relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-all" />
              
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <img src={coin.large} alt={coin.name} className="w-14 h-14 rounded-2xl shadow-lg shadow-gray-200/50 dark:shadow-none" />
                  <div>
                    <h3 className="font-black text-lg text-gray-900 dark:text-white uppercase tracking-tight group-hover:text-blue-600 transition-colors">{coin.symbol}</h3>
                    <p className="text-xs font-bold text-gray-400 truncate max-w-[120px]">{coin.name}</p>
                  </div>
                </div>
                <div className="text-3xl font-black text-gray-100 dark:text-gray-800 tracking-tighter">#{index + 1}</div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50 dark:border-gray-800">
                <div>
                   <div className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Market Cap Rank</div>
                   <div className="font-black text-gray-900 dark:text-white">#{coin.market_cap_rank || 'N/A'}</div>
                </div>
                <div className="text-right">
                   <div className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Price (BTC)</div>
                   <div className="font-black text-gray-900 dark:text-white truncate max-w-[100px]">{coin.price_btc?.toFixed(8)}</div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {trending.length === 0 && (
        <div className="text-center py-24 bg-white dark:bg-gray-800 rounded-[3rem] border border-dashed border-gray-200 dark:border-gray-700">
          <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
             <TrendingUp className="w-10 h-10 text-gray-300" />
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-black uppercase tracking-widest">Fetching latest trends...</p>
        </div>
      )}
    </div>
  );
}
