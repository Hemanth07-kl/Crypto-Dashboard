import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';

export function useFavorites() {
  const { user } = useAuth();
  const storageKey = user ? `cryptoFavorites_${user.id}` : 'cryptoFavorites';
  
  const [favorites, setFavorites] = useState(() => {
    try {
      const item = window.localStorage.getItem(storageKey);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    // Whenever user changes, reload from storage
    try {
      const item = window.localStorage.getItem(storageKey);
      setFavorites(item ? JSON.parse(item) : []);
    } catch {
      setFavorites([]);
    }
  }, [storageKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(favorites));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [favorites, storageKey]);

  const toggleFavorite = useCallback((coinId) => {
    setFavorites(prev => {
      if (prev.includes(coinId)) {
        return prev.filter(id => id !== coinId);
      }
      return [...prev, coinId];
    });
  }, []);

  return { favorites, toggleFavorite };
}
