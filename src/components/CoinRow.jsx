import React from 'react';
import { Star, TrendingUp, TrendingDown } from 'lucide-react';
import { formatPercent, formatCompact } from '../utils/formatters';
import { Sparkline } from './Sparkline';
import { useCurrency } from '../context/CurrencyContext';

export function CoinRow({ coin, rank, onClick, isFavorite, onToggleFavorite, isSelected, onToggleSelection }) {
  const { formatPrice, formatMarketCap } = useCurrency();
  
  const h1 = coin.price_change_percentage_1h_in_currency || 0;
  const h24 = coin.price_change_percentage_24h || 0;
  const d7 = coin.price_change_percentage_7d_in_currency || 0;

  const ChangeTag = ({ value }) => {
    const isPositive = value >= 0;
    return (
      <div className={`inline-flex items-center gap-1 font-black text-xs ${
        isPositive ? 'text-green-500' : 'text-red-500'
      }`}>
        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {formatPercent(value)}
      </div>
    );
  };

  return (
    <tr 
      onClick={() => onClick(coin)}
      className={`group cursor-pointer transition-all duration-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 ${
        isSelected ? 'bg-blue-50/80 dark:bg-blue-900/20' : ''
      }`}
    >
      <td className="py-5 pl-8 pr-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(coin.id); }}
            className={`transition-all hover:scale-110 ${isFavorite ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 hover:text-gray-400 dark:text-gray-700'}`}
          >
            <Star className="w-4 h-4" />
          </button>
          <span className="text-xs font-black text-gray-400">{rank}</span>
        </div>
      </td>
      
      <td className="px-4 py-5">
        <div className="flex items-center gap-3">
          <div className="relative">
             <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-xl shadow-sm bg-gray-100 dark:bg-gray-800" />
             <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full" />
          </div>
          <div>
            <div className="font-black text-sm text-gray-900 dark:text-white uppercase tracking-tight group-hover:text-blue-600 transition-colors">{coin.symbol}</div>
            <div className="text-[10px] font-bold text-gray-500 truncate max-w-[100px]">{coin.name}</div>
          </div>
        </div>
      </td>

      <td className="px-4 py-5 text-right">
        <div className="font-black text-sm text-gray-900 dark:text-white">{formatPrice(coin.current_price)}</div>
      </td>

      <td className="px-4 py-5 text-right">
        <ChangeTag value={h1} />
      </td>

      <td className="px-4 py-5 text-right">
        <div className={`inline-block px-2 py-1 rounded-lg transition-all ${
          h24 >= 0 
            ? 'bg-green-500/5 group-hover:bg-green-500/10 shadow-[0_0_20px_-10px_rgba(34,197,94,0.3)]' 
            : 'bg-red-500/5 group-hover:bg-red-500/10 shadow-[0_0_20px_-10px_rgba(239,68,68,0.3)]'
        }`}>
          <ChangeTag value={h24} />
        </div>
      </td>

      <td className="px-4 py-5 text-right">
        <ChangeTag value={d7} />
      </td>

      <td className="px-4 py-5 text-right hidden md:table-cell">
        <div className="text-xs font-black text-gray-900 dark:text-white">{formatMarketCap(coin.market_cap)}</div>
      </td>

      <td className="px-4 py-5 text-right hidden lg:table-cell">
        <div className="text-xs font-bold text-gray-500">{formatCompact(coin.total_volume)}</div>
      </td>

      <td className="py-5 pl-4 pr-8 text-right hidden sm:table-cell w-32">
        <div className="h-10 w-full opacity-80 group-hover:opacity-100 transition-opacity">
          <Sparkline 
            data={coin.sparkline_in_7d?.price || []} 
            color={h24 >= 0 ? '#22c55e' : '#ef4444'} 
          />
        </div>
      </td>
    </tr>
  );
}
