import React, { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => localStorage.getItem('pref_curr') || 'USD');
  const [exchangeRate, setExchangeRate] = useState(83.5); // Default rate

  useEffect(() => {
    localStorage.setItem('pref_curr', currency);
  }, [currency]);

  useEffect(() => {
    const fetchRate = async () => {
      try {
        const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await res.json();
        if (data.rates && data.rates.INR) {
          setExchangeRate(data.rates.INR);
        }
      } catch (e) {
        console.error('Failed to fetch exchange rate:', e);
      }
    };
    fetchRate();
  }, []);

  const getConvertedValue = (usdValue) => {
    if (usdValue == null) return 0;
    return currency === 'INR' ? usdValue * exchangeRate : usdValue;
  };

  const formatPrice = (value) => {
    if (value == null) return currency === 'INR' ? '₹0.00' : '$0.00';
    const converted = getConvertedValue(value);
    const locale = currency === 'INR' ? 'en-IN' : 'en-US';
    
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: converted < 1 ? 4 : 2,
      maximumFractionDigits: converted < 1 ? 6 : 2
    }).format(converted);
  };

  const formatMarketCap = (value) => {
    if (value == null) return currency === 'INR' ? '₹0' : '$0';
    const converted = getConvertedValue(value);
    const locale = currency === 'INR' ? 'en-IN' : 'en-US';

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 2,
      notation: 'compact',
      compactDisplay: 'short'
    }).format(converted);
  };

  return (
    <CurrencyContext.Provider value={{ 
      currency, 
      setCurrency, 
      formatPrice, 
      formatMarketCap, 
      convertValue: getConvertedValue,
      symbol: currency === 'INR' ? '₹' : '$' 
    }}>
      {children}
    </CurrencyContext.Provider>
  );
}
