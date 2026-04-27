const BASE_URL = 'https://pro-api.coinmarketcap.com/v1';

export const fetchCMCMarkets = async (limit = 60) => {
  const apiKey = import.meta.env.VITE_CMC_API_KEY;
  if (!apiKey) throw new Error('No CMC API Key');

  // Since CMC blocks CORS from browsers on their pro API, we use a cors proxy or fallback to coincap.
  // Assuming the user runs this locally without a proxy, they might face CORS errors,
  // but we'll try fetch as requested.
  const url = `${BASE_URL}/cryptocurrency/listings/latest?start=1&limit=${limit}&convert=USD`;
  const response = await fetch(url, {
    headers: {
      'X-CMC_PRO_API_KEY': apiKey,
      'Accept': 'application/json',
    }
  });

  if (!response.ok) {
    const error = new Error('CMC API error');
    error.status = response.status;
    throw error;
  }
  
  const data = await response.json();
  
  // Map CMC data to CoinGecko format for consistent UI
  return data.data.map(coin => ({
    id: coin.slug,
    symbol: coin.symbol.toLowerCase(),
    name: coin.name,
    image: `https://s2.coinmarketcap.com/static/img/coins/64x64/${coin.id}.png`,
    current_price: coin.quote.USD.price,
    market_cap: coin.quote.USD.market_cap,
    market_cap_rank: coin.cmc_rank,
    total_volume: coin.quote.USD.volume_24h,
    price_change_percentage_1h_in_currency: coin.quote.USD.percent_change_1h,
    price_change_percentage_24h: coin.quote.USD.percent_change_24h,
    price_change_percentage_7d_in_currency: coin.quote.USD.percent_change_7d,
    sparkline_in_7d: { price: [] } // CMC free tier doesn't provide 7d sparkline array
  }));
};
