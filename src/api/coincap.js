const BASE_URL = 'https://api.coincap.io/v2';

export const fetchCoinCapMarkets = async (limit = 60) => {
  const url = `${BASE_URL}/assets?limit=${limit}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    const error = new Error('CoinCap API error');
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  
  // Map CoinCap data to CoinGecko format
  return data.data.map(coin => ({
    id: coin.id,
    symbol: coin.symbol.toLowerCase(),
    name: coin.name,
    image: `https://assets.coincap.io/assets/icons/${coin.symbol.toLowerCase()}@2x.png`,
    current_price: parseFloat(coin.priceUsd),
    market_cap: parseFloat(coin.marketCapUsd),
    market_cap_rank: parseInt(coin.rank),
    total_volume: parseFloat(coin.volumeUsd24Hr),
    price_change_percentage_1h_in_currency: null,
    price_change_percentage_24h: parseFloat(coin.changePercent24Hr),
    price_change_percentage_7d_in_currency: null,
    sparkline_in_7d: { price: [] }
  }));
};
