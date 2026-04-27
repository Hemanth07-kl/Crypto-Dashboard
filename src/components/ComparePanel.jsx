import React from 'react';
import { X, ArrowRightLeft } from 'lucide-react';
import { formatPrice, formatMarketCap, formatPercent } from '../utils/formatters';

export function ComparePanel({ selectedCoins, onRemove, onClear }) {
  if (selectedCoins.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl animate-in slide-in-from-bottom-8 duration-300">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
              <ArrowRightLeft className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Compare Coins ({selectedCoins.length})</h3>
          </div>
          <button 
            onClick={onClear}
            className="text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            Clear all
          </button>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="flex gap-4 min-w-max">
            {selectedCoins.map(coin => (
              <div 
                key={coin.id} 
                className="relative bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700/50 min-w-[180px]"
              >
                <button 
                  onClick={() => onRemove(coin.id)}
                  className="absolute -top-2 -right-2 p-1 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-200 dark:border-gray-700 hover:text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="flex items-center gap-2 mb-4">
                  <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <span className="font-bold text-gray-900 dark:text-white truncate">{coin.name}</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Price</div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white">{formatPrice(coin.current_price)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Market Cap</div>
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">{formatMarketCap(coin.market_cap)}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">24h Change</div>
                    <div className={`text-sm font-bold ${coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {formatPercent(coin.price_change_percentage_24h)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {selectedCoins.length < 5 && (
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl flex items-center justify-center p-4 min-w-[180px]">
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-400">Select more coins</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
