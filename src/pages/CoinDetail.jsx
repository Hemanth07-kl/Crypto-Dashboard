import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchCoinDetail, fetchCoinChart } from '../api';
import { AreaChart } from '../components/AreaChart';
import { formatPercent } from '../utils/formatters';
import { ChevronLeft, Globe, Twitter, Github } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

export function CoinDetail() {
  const { id } = useParams();
  const { formatPrice, formatMarketCap } = useCurrency();
  const [coin, setCoin] = useState(null);
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchCoinDetail(id),
      fetchCoinChart(id, 7)
    ])
      .then(([detail, chart]) => {
        if (!detail) throw new Error('Coin details not found');
        setCoin(detail);
        setChartData(chart?.prices?.map(p => p[1]) || []);
      })
      .catch(err => {
        console.error('CoinDetail Load Error:', err);
        if (err.status === 429) {
          setError('API limit reached, please wait and try again');
        } else if (!navigator.onLine) {
          setError('Network error, please check connection');
        } else {
          setError('Failed to load coin details. Please try again.');
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="flex justify-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  if (error || !coin) return (
    <div className="text-center py-12">
      <h2 className="text-2xl font-bold text-red-500">{error || 'Coin not found'}</h2>
      <Link to="/" className="mt-4 inline-flex items-center text-blue-600 hover:underline">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Dashboard
      </Link>
    </div>
  );

  const isPositive = (coin?.market_data?.price_change_percentage_24h ?? 0) >= 0;

  return (
    <div className="space-y-8">
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors">
        <ChevronLeft className="w-4 h-4 mr-1" /> Back to Dashboard
      </Link>

      <div className="space-y-8">
        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
            <div className="flex items-center gap-4">
              <img src={coin?.image?.large || ''} alt={coin?.name || ''} className="w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-2xl" />
              <div>
                <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{coin?.name || 'Loading...'}</h1>
                <span className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider text-sm">{coin?.symbol || ''}</span>
              </div>
            </div>
            <div className="sm:ml-auto text-left sm:text-right">
              <div className="text-3xl font-black text-gray-900 dark:text-white">
                {formatPrice(coin?.market_data?.current_price?.usd)}
              </div>
              <div className={`font-black text-lg ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {formatPercent(coin?.market_data?.price_change_percentage_24h)}
              </div>
            </div>
          </div>

          <div className="w-full h-[320px] sm:h-[420px] lg:h-[500px] p-4 sm:p-6 rounded-2xl">
            {chartData && <AreaChart data={chartData} color={isPositive ? '#22c55e' : '#ef4444'} />}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 lg:p-8">
            <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6">Market Stats</h3>
            <div className="space-y-4">
              {[
                { label: 'Market Cap', value: formatMarketCap(coin?.market_data?.market_cap?.usd) },
                { label: '24h Volume', value: formatMarketCap(coin?.market_data?.total_volume?.usd) },
                { label: 'Circulating Supply', value: `${coin?.market_data?.circulating_supply?.toLocaleString() || '0'} ${coin?.symbol?.toUpperCase() || ''}` },
                { label: 'All-Time High', value: formatPrice(coin?.market_data?.ath?.usd) }
              ].map((stat, i) => (
                <div key={i} className="flex justify-between py-3 border-b border-gray-50 dark:border-gray-800/50 last:border-0">
                  <span className="text-gray-500 font-medium">{stat.label}</span>
                  <span className="font-black text-gray-900 dark:text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 lg:p-8">
            <h3 className="text-xl font-black text-gray-900 dark:text-white mb-6">Resources</h3>
            <div className="grid grid-cols-1 gap-3">
              {coin?.links?.homepage?.[0] && (
                <a href={coin.links.homepage[0]} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all group">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">Website</span>
                  </div>
                </a>
              )}
              {coin?.links?.twitter_screen_name && (
                <a href={`https://twitter.com/${coin.links.twitter_screen_name}`} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl hover:bg-blue-400/10 transition-all group">
                  <div className="flex items-center gap-3">
                    <Twitter className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">Twitter</span>
                  </div>
                </a>
              )}
              {coin?.links?.repos_url?.github?.[0] && (
                <a href={coin.links.repos_url.github[0]} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all group">
                  <div className="flex items-center gap-3">
                    <Github className="w-5 h-5 text-gray-900 dark:text-white group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-bold text-gray-900 dark:text-white">GitHub</span>
                  </div>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 lg:p-8">
          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-6">About {coin?.name}</h2>
          <div 
            className="text-gray-600 dark:text-gray-400 prose dark:prose-invert max-w-none leading-relaxed"
            dangerouslySetInnerHTML={{ __html: coin?.description?.en || 'No description available.' }}
          />
        </div>
      </div>
    </div>
  );
}
