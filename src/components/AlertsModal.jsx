import React, { useState } from 'react';
import { X, Bell, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export function AlertsModal({ isOpen, onClose, coins, alerts, addAlert, removeAlert }) {
  const [selectedCoinId, setSelectedCoinId] = useState('');
  const [condition, setCondition] = useState('above');
  const [price, setPrice] = useState('');

  if (!isOpen) return null;

  const handleAdd = (e) => {
    e.preventDefault();
    if (!selectedCoinId || !price) return;
    addAlert(selectedCoinId, condition, price);
    setSelectedCoinId('');
    setPrice('');
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-gray-900">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-blue-600" /> Price Alerts
            </h2>
            <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            <form onSubmit={handleAdd} className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Coin</label>
                <select 
                  value={selectedCoinId}
                  onChange={(e) => setSelectedCoinId(e.target.value)}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose a coin...</option>
                  {coins.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.symbol.toUpperCase()})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Condition</label>
                  <select 
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="above">Goes Above</option>
                    <option value="below">Drops Below</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Target Price ($)</label>
                  <input 
                    type="number" 
                    step="any"
                    placeholder="e.g. 50000" 
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={!selectedCoinId || !price}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Create Alert
              </button>
            </form>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Active Alerts</h3>
              {alerts.length === 0 ? (
                <div className="text-center text-gray-500 dark:text-gray-400 py-4 text-sm bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-dashed border-gray-200 dark:border-gray-700">
                  No alerts set.
                </div>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {alerts.map(alert => {
                    const coin = coins.find(c => c.id === alert.coinId);
                    return (
                      <div key={alert.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center gap-3">
                          {coin && <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />}
                          <div>
                            <div className="font-semibold text-gray-900 dark:text-white text-sm">
                              {coin ? coin.symbol.toUpperCase() : alert.coinId}
                            </div>
                            <div className="text-xs text-gray-500">
                              {alert.condition === 'above' ? '≥' : '≤'} {formatPrice(alert.price)}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeAlert(alert.id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
