import React, { useState, useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { AreaChart } from './AreaChart';
import { fetchCoinDetail, fetchCoinChart } from '../api';
import { formatPrice, formatMarketCap, formatPercent, formatSupply } from '../utils/formatters';

export function CoinDrawer({ coin, isOpen, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [timeframe, setTimeframe] = useState('7');
  const [chartData, setChartData] = useState([]);
  const [chartLoading, setChartLoading] = useState(false);

  useEffect(() => {
    if (isOpen && coin) {
      setLoading(true);
      fetchCoinDetail(coin.id)
        .then(data => setDetails(data))
        .catch(err => console.error("Failed to fetch details", err))
        .finally(() => setLoading(false));
    } else {
      setDetails(null);
      setExpandedDesc(false);
      setTimeframe('7');
      setChartData([]);
    }
  }, [isOpen, coin]);

  useEffect(() => {
    if (isOpen && coin) {
      setChartLoading(true);
      fetchCoinChart(coin.id, timeframe)
        .then(data => {
          if (data && data.prices) {
            setChartData(data.prices.map(p => p[1]));
          }
        })
        .catch(err => console.error("Failed to fetch chart", err))
        .finally(() => setChartLoading(false));
    }
  }, [isOpen, coin, timeframe]);

  if (!isOpen || !coin) return null;

  const isPositive24h = coin.price_change_percentage_24h >= 0;
  const isPositive7d = coin.price_change_percentage_7d_in_currency >= 0;
  const chartColor = isPositive7d ? '#22c55e' : '#ef4444';

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-[420px] bg-white dark:bg-gray-900 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} overflow-y-auto`}>
        <div className="p-6">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-4 mb-6 mt-2">
            <img src={coin.image} alt={coin.name} className="w-12 h-12 rounded-full" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{coin.name}</h2>
                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded text-xs font-bold uppercase">
                  {coin.symbol}
                </span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Rank #{coin.market_cap_rank}
              </div>
            </div>
          </div>

          {/* Price Section */}
          <div className="mb-6">
            <div className="text-3xl font-bold text-gray-900 dark:text-white">
              {formatPrice(coin.current_price)}
            </div>
            <div className={`text-sm font-medium mt-1 ${isPositive24h ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
              {formatPercent(coin.price_change_percentage_24h)} (24h)
            </div>
          </div>

          {/* Chart */}
          <div className="mb-8 border border-gray-100 dark:border-gray-800 rounded-xl bg-gray-50 dark:bg-gray-800/20 w-full h-[300px] sm:h-[350px] p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Price Chart</h3>
              <div className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
                {['7', '30', '365'].map(tf => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                      timeframe === tf 
                        ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm' 
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                    }`}
                  >
                    {tf === '365' ? '1Y' : `${tf}D`}
                  </button>
                ))}
              </div>
            </div>
            {chartLoading ? (
              <div className="min-h-[200px] flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <div className="w-full">
                <AreaChart data={chartData.length ? chartData : coin.sparkline_in_7d?.price} color={chartColor} />
              </div>
            )}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Market Cap</div>
              <div className="font-semibold text-gray-900 dark:text-white">{formatMarketCap(coin.market_cap)}</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Volume (24h)</div>
              <div className="font-semibold text-gray-900 dark:text-white">{formatMarketCap(coin.total_volume)}</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Circulating Supply</div>
              <div className="font-semibold text-gray-900 dark:text-white">{formatSupply(details?.market_data?.circulating_supply)} {coin.symbol.toUpperCase()}</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total Supply</div>
              <div className="font-semibold text-gray-900 dark:text-white">
                {details?.market_data?.total_supply ? formatSupply(details.market_data.total_supply) : '∞'}
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">All Time High</div>
              <div className="font-semibold text-gray-900 dark:text-white">{formatPrice(details?.market_data?.ath?.usd)}</div>
              <div className="text-xs text-gray-500 mt-1">{new Date(details?.market_data?.ath_date?.usd || 0).toLocaleDateString()}</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">All Time Low</div>
              <div className="font-semibold text-gray-900 dark:text-white">{formatPrice(details?.market_data?.atl?.usd)}</div>
              <div className="text-xs text-gray-500 mt-1">{new Date(details?.market_data?.atl_date?.usd || 0).toLocaleDateString()}</div>
            </div>
          </div>

          {/* Description */}
          {loading && <div className="animate-pulse h-20 bg-gray-100 dark:bg-gray-800 rounded"></div>}
          {details?.description?.en && (
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">About {coin.name}</h3>
              <div 
                className={`text-sm text-gray-600 dark:text-gray-300 leading-relaxed ${!expandedDesc ? 'line-clamp-4' : ''}`}
                dangerouslySetInnerHTML={{ __html: details.description.en }}
              />
              <button 
                onClick={() => setExpandedDesc(!expandedDesc)}
                className="text-blue-600 dark:text-blue-400 text-sm font-medium mt-2 hover:underline"
              >
                {expandedDesc ? 'Show less' : 'Read more'}
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
