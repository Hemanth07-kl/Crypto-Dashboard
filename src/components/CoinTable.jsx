import React, { useState, useMemo } from 'react';
import { CoinRow } from './CoinRow';
import { SearchBar } from './SearchBar';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { useFavorites } from '../hooks/useFavorites';
import { ComparePanel } from './ComparePanel';

/*
✅ Fixed Version
✅ Single page only
✅ Shows first 25 coins
✅ No pagination
✅ Keeps same dashboard style
✅ Search works
✅ Sorting works
✅ Favorites works
✅ Compare works
*/

const MAX_COINS = 25;

export function CoinTable({ coins = [], onRowClick }) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('market_cap');
  const [sortDir, setSortDir] = useState('desc');
  const [selectedCoins, setSelectedCoins] = useState([]);

  const { favorites, toggleFavorite } = useFavorites();

  // Filter + Sort + Limit 25
  const filteredCoins = useMemo(() => {
    let list = Array.isArray(coins) ? [...coins] : [];

    // Search
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        coin =>
          coin.name?.toLowerCase().includes(q) ||
          coin.symbol?.toLowerCase().includes(q)
      );
    }

    // Sorting
    list.sort((a, b) => {
      let va, vb;

      switch (sortBy) {
        case 'price':
          va = a.current_price;
          vb = b.current_price;
          break;

        case 'change_24h':
          va = a.price_change_percentage_24h;
          vb = b.price_change_percentage_24h;
          break;

        case 'change_7d':
          va = a.price_change_percentage_7d_in_currency;
          vb = b.price_change_percentage_7d_in_currency;
          break;

        case 'volume':
          va = a.total_volume;
          vb = b.total_volume;
          break;

        default:
          va = a.market_cap;
          vb = b.market_cap;
      }

      va = va ?? 0;
      vb = vb ?? 0;

      return sortDir === 'asc' ? va - vb : vb - va;
    });

    // Only 25 coins
    return list.slice(0, MAX_COINS);
  }, [coins, query, sortBy, sortDir]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ field }) =>
    sortBy === field ? (
      sortDir === 'asc' ? (
        <ChevronUp className="inline w-3 h-3 ml-1" />
      ) : (
        <ChevronDown className="inline w-3 h-3 ml-1" />
      )
    ) : null;

  return (
    <>
      <div className="bg-white dark:bg-[#0B0E14] rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">

        {/* Search Bar */}
        <div className="px-6 lg:px-8 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortOrder={sortDir}
            onOrderChange={setSortDir}
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left border-collapse">

            {/* Header */}
            <thead className="bg-gray-50 dark:bg-gray-800 text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700">
              <tr>
                <th className="py-5 pl-8 pr-4">#</th>

                <th
                  className="px-4 py-5 cursor-pointer hover:text-blue-600"
                  onClick={() => handleSort('market_cap')}
                >
                  Coin <SortIcon field="market_cap" />
                </th>

                <th
                  className="px-4 py-5 text-right cursor-pointer hover:text-blue-600"
                  onClick={() => handleSort('price')}
                >
                  Price <SortIcon field="price" />
                </th>

                <th className="px-4 py-5 text-right">1h %</th>

                <th
                  className="px-4 py-5 text-right cursor-pointer hover:text-blue-600"
                  onClick={() => handleSort('change_24h')}
                >
                  24h % <SortIcon field="change_24h" />
                </th>

                <th
                  className="px-4 py-5 text-right cursor-pointer hover:text-blue-600"
                  onClick={() => handleSort('change_7d')}
                >
                  7d % <SortIcon field="change_7d" />
                </th>

                <th className="px-4 py-5 text-right hidden md:table-cell">
                  Market Cap
                </th>

                <th className="px-4 py-5 text-right hidden lg:table-cell">
                  Volume
                </th>

                <th className="py-5 pl-4 pr-8 text-right hidden sm:table-cell">
                  Last 7 Days
                </th>
              </tr>
            </thead>

            {/* Body */}
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800 bg-white dark:bg-gray-900">
              {filteredCoins.map((coin, index) => (
                <CoinRow
                  key={coin.id}
                  coin={coin}
                  rank={index + 1}
                  onClick={onRowClick}
                  isFavorite={favorites.includes(coin.id)}
                  onToggleFavorite={toggleFavorite}
                  isSelected={selectedCoins.some((c) => c.id === coin.id)}
                  onToggleSelection={(coinData) =>
                    setSelectedCoins((prev) =>
                      prev.some((c) => c.id === coinData.id)
                        ? prev.filter((c) => c.id !== coinData.id)
                        : [...prev, coinData]
                    )
                  }
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-5 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/30">
          <span className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
            Showing {filteredCoins.length} Coins
          </span>
        </div>
      </div>

      {/* Compare Panel */}
      <ComparePanel
        selectedCoins={selectedCoins}
        onRemove={(id) =>
          setSelectedCoins((prev) => prev.filter((coin) => coin.id !== id))
        }
        onClear={() => setSelectedCoins([])}
      />
    </>
  );
}