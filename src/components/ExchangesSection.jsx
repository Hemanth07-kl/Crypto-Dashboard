import React, { useState, useEffect } from 'react';
import { ExternalLink, ShieldCheck, Zap } from 'lucide-react';
import { fetchExchanges } from '../api';
import { formatMarketCap } from '../utils/formatters';

export function ExchangesSection() {
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cached = localStorage.getItem('exchanges_cache');
    if (cached) {
      try {
        setExchanges(JSON.parse(cached));
        setLoading(false);
        return;
      } catch (e) {
        console.error('Exchanges cache parse error:', e);
      }
    }

    fetchExchanges()
      .then(data => {
        setExchanges(data);
        localStorage.setItem('exchanges_cache', JSON.stringify(data));
        setError(null);
      })
      .catch(err => {
        console.error('Failed to fetch exchanges', err);
        setError('Failed to load exchanges. Please try again later.');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="bg-white dark:bg-gray-900 rounded-[2rem] p-8 border-2 border-gray-100 dark:border-gray-800 animate-pulse">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-2xl"></div>
            <div className="h-5 w-32 bg-gray-100 dark:bg-gray-800 rounded-xl"></div>
          </div>
          <div className="space-y-4">
            <div className="h-3 w-full bg-gray-100 dark:bg-gray-800 rounded-lg"></div>
            <div className="h-3 w-2/3 bg-gray-100 dark:bg-gray-800 rounded-lg"></div>
          </div>
        </div>
      ))}
    </div>
  );

  if (error) return (
    <div className="mt-12 bg-red-50 dark:bg-red-900/10 border-2 border-red-200 dark:border-red-800 rounded-[2rem] p-10 text-center">
      <p className="text-red-800 dark:text-red-400 font-black uppercase tracking-widest">{error}</p>
    </div>
  );

  return (
    <div className="mt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {exchanges.map((ex, idx) => (
          <div 
            key={ex.id} 
            className="bg-white dark:bg-[#1A1D23] rounded-[2.5rem] border-2 border-gray-50 dark:border-gray-800 p-8 shadow-sm hover:shadow-2xl hover:scale-[1.02] transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={ex.image} alt={ex.name} className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-gray-800 p-1" />
                    <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded-lg border-2 border-white dark:border-gray-900 shadow-lg">#{idx + 1}</div>
                  </div>
                  <div>
                    <h3 className="font-black text-lg text-gray-900 dark:text-white uppercase tracking-tight group-hover:text-blue-600 transition-colors">
                      {ex.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                       <span className="w-1.5 h-1.5 bg-green-500 rounded-full" /> Verified Exchange
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700/50">
                    <div className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1 flex items-center gap-1.5">
                       <ShieldCheck className="w-3 h-3 text-green-500" /> Trust Score
                    </div>
                    <div className="text-xl font-black text-gray-900 dark:text-white">{ex.trust_score}<span className="text-gray-400 text-sm">/10</span></div>
                 </div>
                 <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl border border-gray-100 dark:border-gray-700/50">
                    <div className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1 flex items-center gap-1.5">
                       <Zap className="w-3 h-3 text-orange-500" /> 24h Vol
                    </div>
                    <div className="text-sm font-black text-gray-900 dark:text-white truncate">
                       {formatMarketCap(ex.trade_volume_24h_btc_normalized)} <span className="text-[10px] text-gray-400">BTC</span>
                    </div>
                 </div>
              </div>
            </div>

            <a 
              href={ex.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-4 bg-gray-100 dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-gray-900 dark:text-white hover:text-white dark:hover:text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 group-hover:shadow-xl group-hover:shadow-blue-600/20"
            >
              Start Trading <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
