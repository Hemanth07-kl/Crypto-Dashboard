import React, { useState, useEffect } from 'react';
import { Search, ArrowUpDown } from 'lucide-react';

export function SearchBar({ query, onQueryChange, sortBy, onSortChange, sortOrder, onOrderChange }) {
  const [localQuery, setLocalQuery] = useState(query);

  useEffect(() => {
    onQueryChange(localQuery);
  }, [localQuery, onQueryChange]);

  const handleSortClick = () => {
    onOrderChange(sortOrder === 'desc' ? 'asc' : 'desc');
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-6">
      <div className="relative w-full sm:w-[450px] group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-blue-500">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-4 py-3.5 border-2 border-gray-100 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 sm:text-sm transition-all shadow-sm"
          placeholder="Search Bitcoin, Ethereum, XRP..."
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1">
          <kbd className="px-2 py-1 text-[10px] font-black text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 uppercase">CMD</kbd>
          <kbd className="px-2 py-1 text-[10px] font-black text-gray-400 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 uppercase">K</kbd>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0 hide-scrollbar">
        <span className="text-xs font-black uppercase tracking-widest text-gray-400 whitespace-nowrap">Sort by:</span>
        <div className="flex items-center gap-2">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="block pl-4 pr-10 py-3 text-xs font-black uppercase tracking-widest border-2 border-gray-100 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 transition-all cursor-pointer appearance-none shadow-sm"
          >
            <option value="market_cap">Market Cap</option>
            <option value="price">Price</option>
            <option value="change_24h">24h Change</option>
            <option value="change_7d">7d Change</option>
            <option value="volume">Volume</option>
          </select>
          <button
            onClick={handleSortClick}
            className="p-3 border-2 border-gray-100 dark:border-gray-800 rounded-2xl text-gray-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm group"
            aria-label="Toggle sort order"
          >
            <ArrowUpDown className={`w-4 h-4 transition-transform duration-300 ${sortOrder === 'asc' ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
