import React, { useMemo } from 'react';
import { TrendingUp, TrendingDown, Zap, Star, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatPercent } from '../utils/formatters';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';

export function GainersLosers({ coins }) {
  const { formatPrice } = useCurrency();
  
  const highlights = useMemo(() => {
    if (!coins.length) return null;
    
    const sortedByChange = [...coins].sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0));
    const sortedByVolume = [...coins].sort((a, b) => (b.total_volume || 0) - (a.total_volume || 0));
    const sortedByMC = [...coins].sort((a, b) => (b.market_cap || 0) - (a.market_cap || 0));

    return {
      gainer: sortedByChange[0],
      loser: sortedByChange[sortedByChange.length - 1],
      volume: sortedByVolume[0],
      popular: sortedByMC[0] // Just using highest MC as popular for now
    };
  }, [coins]);

  if (!highlights) return null;

  const HighlightCard = ({ coin, title, icon: Icon, colorClass }) => (
    <Link 
      to={`/coin/${coin.id}`}
      className="bg-white dark:bg-[#1A1D23] p-5 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all group"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2.5 rounded-2xl ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-black uppercase tracking-widest ${coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
          {coin.price_change_percentage_24h >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {formatPercent(coin.price_change_percentage_24h)}
        </div>
      </div>
      
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{title}</p>
      
      <div className="flex items-center gap-3">
        <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-xl" />
        <div>
          <h4 className="font-black text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors uppercase tracking-tight">{coin.symbol}</h4>
          <p className="text-xs font-bold text-gray-500">{formatPrice(coin.current_price)}</p>
        </div>
      </div>
    </Link>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <HighlightCard 
        coin={highlights.gainer} 
        title="Top Gainer" 
        icon={TrendingUp} 
        colorClass="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400" 
      />
      <HighlightCard 
        coin={highlights.loser} 
        title="Top Loser" 
        icon={TrendingDown} 
        colorClass="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400" 
      />
      <HighlightCard 
        coin={highlights.volume} 
        title="Highest Volume" 
        icon={Zap} 
        colorClass="bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400" 
      />
      <HighlightCard 
        coin={highlights.popular} 
        title="Most Popular" 
        icon={Star} 
        colorClass="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
      />
    </div>
  );
}
