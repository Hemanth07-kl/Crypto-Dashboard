import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { fetchCoins, fetchGlobalStats, fetchTrending } from '../api';
import toast from 'react-hot-toast';

const CACHE_KEY = 'crypto_data_cache_v2';
const CACHE_DURATION = 3 * 60 * 1000; // 3 minutes
const REFRESH_INTERVAL = 180; // 180 seconds (3 minutes)

export function useCoins() {
  const [coins, setCoins] = useState([]);
  const [globalStats, setGlobalStats] = useState(null);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeUntilRefresh, setTimeUntilRefresh] = useState(REFRESH_INTERVAL);
  
  const fetchingRef = useRef(false);
  const hasDataRef = useRef(false);
  const retryCount = useRef(0);

  // Update hasDataRef whenever coins change
  useEffect(() => {
    hasDataRef.current = coins.length > 0;
  }, [coins]);

  // Load from cache initially
  useEffect(() => {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < CACHE_DURATION) {
          setCoins(data.coins || []);
          setGlobalStats(data.globalStats || null);
          setTrending(data.trending || []);
          setLoading(false);
          hasDataRef.current = (data.coins || []).length > 0;
        }
      } catch (e) {
        console.error('Cache parse error:', e);
      }
    }
  }, []);

  const loadData = useCallback(async (isSilent = false) => {
    if (fetchingRef.current) return;
    
    fetchingRef.current = true;
    if (!isSilent && !hasDataRef.current) setLoading(true);
    
    try {
      const [coinsData, globalData, trendingData] = await Promise.all([
        fetchCoins(100, 1),
        fetchGlobalStats(),
        fetchTrending().catch(err => {
          console.error('Trending fetch failed:', err);
          return { coins: [] };
        })
      ]);
      
      const newData = {
        coins: Array.isArray(coinsData) ? coinsData : [],
        globalStats: globalData?.data || null,
        trending: trendingData?.coins?.slice(0, 7) || []
      };

      setCoins(prev => {
        const same = prev.length === newData.coins.length && 
                     prev.every((c, i) => c.id === newData.coins[i].id);
        return same ? prev : newData.coins;
      });
      setGlobalStats(newData.globalStats);
      setTrending(newData.trending);
      
      // Save to cache
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        data: newData,
        timestamp: Date.now()
      }));

      setError(null);
      retryCount.current = 0;
      setTimeUntilRefresh(REFRESH_INTERVAL);
    } catch (err) {
      console.error('API Fetch Error:', err);
      
      // Retry logic
      if (retryCount.current < 2) {
        retryCount.current++;
        setTimeout(() => {
          fetchingRef.current = false;
          loadData(isSilent);
        }, 2000);
        return;
      }

      // Fallback to cache on error
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        toast.error('Using cached data due to API error', { id: 'api-error' });
      } else {
        let message = 'An unexpected error occurred. Please try again.';
        if (err.status === 429) {
          message = 'API limit reached, please wait and try again';
        } else if (!navigator.onLine) {
          message = 'Network error, please check connection';
        }
        setError(message);
        toast.error(message, { id: 'api-error' });
      }
    } finally {
      fetchingRef.current = false;
      setLoading(false);
    }
  }, []); // Empty dependencies for stability

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Polling logic - stable due to loadData being stable
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeUntilRefresh((prev) => {
        if (prev <= 1) {
          loadData(true);
          return REFRESH_INTERVAL;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loadData]);

  const value = useMemo(() => ({ 
    coins, 
    globalStats, 
    trending, 
    loading, 
    error, 
    timeUntilRefresh,
    refetch: () => {
      retryCount.current = 0;
      loadData();
    }
  }), [coins, globalStats, trending, loading, error, timeUntilRefresh, loadData]);

  return value;
}
