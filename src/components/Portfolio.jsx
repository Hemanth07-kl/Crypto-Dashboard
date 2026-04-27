import React, { useState, useMemo } from 'react';
import { X, Plus, Trash2, Wallet, TrendingUp, TrendingDown, LayoutGrid } from 'lucide-react';
import { usePortfolio } from '../hooks/usePortfolio';
import { formatPercent } from '../utils/formatters';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';

export function Portfolio({ isOpen, onClose, coins, hideClose = false }) {
  const { formatPrice } = useCurrency();
  const currentPrices = useMemo(() => {
    return coins.reduce((acc, coin) => {
      acc[coin.id] = coin.current_price;
      return acc;
    }, {});
  }, [coins]);

  const { portfolio, addCoin, removeCoin } = usePortfolio(currentPrices);
  const [selectedCoinId, setSelectedCoinId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [buyPrice, setBuyPrice] = useState('');

  if (!isOpen) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!selectedCoinId || !quantity) return;
    const coin = coins.find(c => c.id === selectedCoinId);
    if (coin) {
      addCoin(coin, quantity, buyPrice);
      setSelectedCoinId('');
      setQuantity('');
      setBuyPrice('');
    }
  };

  const isDrawer = !hideClose;

  return (
    <>
      {isDrawer && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[10000] transition-opacity"
          onClick={onClose}
        />
      )}
      <div className={`
        ${isDrawer 
          ? 'fixed inset-y-0 right-0 w-full md:w-[480px] z-[10001] shadow-2xl bg-white dark:bg-[#0B0E14] transform transition-transform duration-500 ease-out' 
          : 'w-full bg-transparent'
        } 
        flex flex-col overflow-hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        
        {isDrawer && (
          <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center bg-gray-50/50 dark:bg-gray-900/50 backdrop-blur-xl sticky top-0 z-10">
            <div className="flex items-center gap-3">
               <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/20">
                 <Wallet className="w-6 h-6 text-white" />
               </div>
               <h2 className="text-2xl font-black tracking-tight text-gray-900 dark:text-white uppercase">Portfolio</h2>
            </div>
            <button onClick={onClose} className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all">
              <X className="w-7 h-7" />
            </button>
          </div>
        )}

        <div className={`flex-1 overflow-y-auto ${isDrawer ? 'p-8' : 'p-0'} scrollbar-none`}>
          
          {/* Summary Card */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-[2.5rem] p-8 text-white mb-10 shadow-2xl shadow-blue-600/30 relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
            
            <div className="relative z-10">
              <div className="text-blue-100/80 text-[10px] font-black uppercase tracking-[0.3em] mb-2">Total Net Worth</div>
              <div className="text-5xl font-black mb-8 tracking-tighter">{formatPrice(portfolio.totalValue)}</div>
              
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-6">
                <div>
                  <div className="text-blue-200/60 text-[9px] font-black uppercase tracking-widest mb-1">Profit / Loss</div>
                  <div className={`text-xl font-black flex items-center gap-2 ${portfolio.totalPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {portfolio.totalPnl >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                    {portfolio.totalPnl >= 0 ? '+' : ''}{formatPrice(portfolio.totalPnl)}
                  </div>
                </div>
                <div>
                  <div className="text-blue-200/60 text-[9px] font-black uppercase tracking-widest mb-1">All-time ROI</div>
                  <div className={`text-xl font-black flex items-center gap-2 ${portfolio.totalPnlPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {formatPercent(portfolio.totalPnlPercent)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Add Coin Section */}
            <div className="bg-gray-50/50 dark:bg-gray-800/20 rounded-[2rem] p-6 border-2 border-gray-100 dark:border-gray-800">
               <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg">
                    <Plus className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Add New Asset</h3>
               </div>
               
               <form onSubmit={handleAdd} className="space-y-4">
                <select 
                  value={selectedCoinId}
                  onChange={(e) => setSelectedCoinId(e.target.value)}
                  className="w-full bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl px-5 py-3 text-sm font-bold text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-600/10 transition-all cursor-pointer shadow-sm"
                >
                  <option value="">Select Asset...</option>
                  {coins.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.symbol.toUpperCase()})</option>
                  ))}
                </select>
                
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="number" 
                    step="any"
                    placeholder="Qty" 
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl px-5 py-3 text-sm font-bold text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-600/10 transition-all shadow-sm"
                  />
                  <input 
                    type="number" 
                    step="any"
                    placeholder="Price" 
                    value={buyPrice}
                    onChange={(e) => setBuyPrice(e.target.value)}
                    className="w-full bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-2xl px-5 py-3 text-sm font-bold text-gray-900 dark:text-white focus:ring-4 focus:ring-blue-600/10 transition-all shadow-sm"
                  />
                </div>
                
                <button 
                  type="submit"
                  disabled={!selectedCoinId || !quantity}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl py-4 text-sm font-black transition-all disabled:opacity-50 shadow-xl shadow-blue-600/20 uppercase tracking-widest active:scale-95"
                >
                  Confirm Addition
                </button>
               </form>
            </div>

            {/* Asset Performance Mini View */}
            <div className="bg-white dark:bg-gray-900 rounded-[2rem] p-6 border-2 border-gray-100 dark:border-gray-800">
               <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg">
                    <LayoutGrid className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">Active Holdings</h3>
               </div>
               
               <div className="flex items-center justify-center h-24 text-center">
                  <div className="text-3xl font-black text-gray-200 dark:text-gray-800/50 uppercase tracking-tighter italic">
                     {portfolio.items.length} Assets Tracked
                  </div>
               </div>
            </div>
          </div>

          {/* Holdings List */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-3">
               My Holdings 
               <span className="w-full h-[1px] bg-gray-50 dark:bg-gray-800" />
            </h3>
            
            {portfolio.items.length === 0 ? (
              <div className="text-center py-16 px-8 bg-gray-50/50 dark:bg-gray-800/20 rounded-[2.5rem] border-2 border-dashed border-gray-100 dark:border-gray-800">
                <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-gray-200/50 dark:shadow-none">
                  <Wallet className="w-10 h-10 text-gray-300" />
                </div>
                <h4 className="text-xl font-black text-gray-900 dark:text-white mb-2 uppercase tracking-tight">Empty Portfolio</h4>
                <p className="text-sm text-gray-500 font-medium max-w-[240px] mx-auto">Start building your crypto empire by adding your first asset above.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {portfolio.items.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-5 rounded-[2rem] bg-white dark:bg-gray-900 border-2 border-gray-50 dark:border-gray-800 hover:border-blue-100 dark:hover:border-blue-900/50 hover:shadow-xl transition-all group">
                    <Link 
                      to={`/coin/${item.id}`} 
                      onClick={onClose}
                      className="flex-1 flex items-center justify-between gap-6"
                    >
                      <div className="flex items-center gap-4">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-gray-800" />
                        <div>
                          <div className="font-black text-gray-900 dark:text-white text-base group-hover:text-blue-600 transition-colors uppercase tracking-tight">{item.symbol}</div>
                          <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">{item.quantity.toLocaleString()} Coins</div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-black text-gray-900 dark:text-white text-base tracking-tight">{formatPrice(item.value)}</div>
                        <div className={`text-xs font-black flex items-center justify-end gap-1 ${item.pnlPercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                           {item.pnlPercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                           {formatPercent(item.pnlPercent)}
                        </div>
                      </div>
                    </Link>
                    
                    <button 
                      onClick={() => removeCoin(item.id)}
                      className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all ml-4"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
