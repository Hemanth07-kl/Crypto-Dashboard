import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';

export function usePortfolio(currentPrices = {}) {
  const { user } = useAuth();
  const storageKey = user ? `crypto_portfolio_${user.id}` : 'crypto_portfolio';

  const [portfolio, setPortfolio] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(storageKey);
      setPortfolio(saved ? JSON.parse(saved) : []);
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(portfolio));
  }, [portfolio, storageKey]);

  const addCoin = (coin, quantity, buyPrice) => {
    setPortfolio(prev => {
      const existing = prev.find(p => p.id === coin.id);
      if (existing) {
        return prev.map(p => 
          p.id === coin.id 
            ? { ...p, quantity: parseFloat(p.quantity) + parseFloat(quantity), buyPrice: parseFloat(buyPrice) || p.buyPrice }
            : p
        );
      }
      return [...prev, { 
        id: coin.id, 
        symbol: coin.symbol, 
        name: coin.name, 
        image: coin.image,
        quantity: parseFloat(quantity), 
        buyPrice: parseFloat(buyPrice) || 0 
      }];
    });
  };

  const removeCoin = (coinId) => {
    setPortfolio(prev => prev.filter(p => p.id !== coinId));
  };

  const portfolioStats = useMemo(() => {
    let totalValue = 0;
    let totalCost = 0;

    const items = portfolio.map(item => {
      const currentPrice = currentPrices[item.id] || 0;
      const value = item.quantity * currentPrice;
      const cost = item.quantity * item.buyPrice;
      const pnl = value - cost;
      const pnlPercent = cost > 0 ? (pnl / cost) * 100 : 0;

      totalValue += value;
      totalCost += cost;

      return {
        ...item,
        currentPrice,
        value,
        cost,
        pnl,
        pnlPercent
      };
    });

    const totalPnl = totalValue - totalCost;
    const totalPnlPercent = totalCost > 0 ? (totalPnl / totalCost) * 100 : 0;

    return {
      items,
      totalValue,
      totalCost,
      totalPnl,
      totalPnlPercent
    };
  }, [portfolio, currentPrices]);

  return { portfolio: portfolioStats, addCoin, removeCoin };
}
