import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export function useAlerts(coins) {
  const { user } = useAuth();
  const storageKey = user ? `crypto_alerts_${user.id}` : 'crypto_alerts';
  const prevTriggeredCount = useRef(0);

  const [alerts, setAlerts] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [triggeredAlerts, setTriggeredAlerts] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setAlerts(saved ? JSON.parse(saved) : []);
    } catch {
      setAlerts([]);
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(alerts));
  }, [alerts, storageKey]);

  useEffect(() => {
    if (!coins || coins.length === 0) return;
    
    const triggered = alerts.filter(alert => {
      const coin = coins.find(c => c.id === alert.coinId);
      if (!coin) return false;
      
      if (alert.condition === 'above') {
        return coin.current_price >= alert.price;
      } else {
        return coin.current_price <= alert.price;
      }
    });

    if (triggered.length > prevTriggeredCount.current) {
      toast('Alert triggered!', { icon: '🔔' });
    }
    prevTriggeredCount.current = triggered.length;
    setTriggeredAlerts(triggered);
  }, [coins, alerts]);

  const addAlert = (coinId, condition, price) => {
    setAlerts(prev => [...prev, { 
      id: Date.now().toString(), 
      coinId, 
      condition, // 'above' or 'below'
      price: parseFloat(price) 
    }]);
    toast.success('Alert added');
  };

  const removeAlert = (id) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
    toast.success('Alert removed');
  };

  return { alerts, triggeredAlerts, addAlert, removeAlert };
}
