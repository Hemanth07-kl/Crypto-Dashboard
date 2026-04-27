import React, { useState, useEffect } from 'react';
import { ExternalLink, Newspaper } from 'lucide-react';

export function NewsSection() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://min-api.cryptocompare.com/data/v2/news/?lang=EN')
      .then(res => res.json())
      .then(data => {
        if (data && data.Data) {
          setNews(data.Data.slice(0, 3)); // show top 3 news
        }
      })
      .catch(err => {
        console.error('Failed to fetch news', err);
        setError('Failed to load news');
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="mt-12 bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 flex justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
    </div>
  );

  if (error || news.length === 0) return null;

  return (
    <div className="mt-12">
      <div className="flex items-center gap-2 mb-6">
        <Newspaper className="w-6 h-6 text-blue-600 dark:text-blue-400" />
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Latest Crypto News</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {news.map(item => (
          <a 
            key={item.id} 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex flex-col bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-md transition-shadow group"
          >
            <div className="h-48 overflow-hidden">
              <img 
                src={item.imageurl} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">{item.source}</span>
                <span className="text-xs text-gray-500">{new Date(item.published_on * 1000).toLocaleDateString()}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 flex-1">
                {item.title}
              </h3>
              <div className="flex items-center text-sm font-medium text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 mt-auto">
                Read article <ExternalLink className="w-4 h-4 ml-1" />
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
