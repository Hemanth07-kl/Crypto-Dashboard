const BASE_URL = 'https://api.coingecko.com/api/v3';

export const fetchCoinGeckoMarkets = async (perPage = 60, page = 1) => {
  const url = `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=1h,24h,7d`;
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error('CoinGecko API error');
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  console.log(`[CoinGecko] Fetched ${data.length} coins`);
  return data;
};

export const fetchCoinGeckoDetail = async (id) => {
  const url = `${BASE_URL}/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false`;
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error('CoinGecko API error');
    error.status = response.status;
    throw error;
  }
  return response.json();
};

export const fetchCoinGeckoGlobal = async () => {
  const url = `${BASE_URL}/global`;
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error('CoinGecko API error');
    error.status = response.status;
    throw error;
  }
  return response.json();
};

export const fetchCoinGeckoTrending = async () => {
  const url = `${BASE_URL}/search/trending`;
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error('CoinGecko API error');
    error.status = response.status;
    throw error;
  }
  return response.json();
};

export const fetchCoinGeckoChart = async (id, days) => {
  const url = `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=${days}`;
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error('CoinGecko API error');
    error.status = response.status;
    throw error;
  }
  return response.json();
};

export const fetchCoinGeckoExchanges = async () => {
  const url = `${BASE_URL}/exchanges?per_page=10&page=1`;
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error('CoinGecko API error');
    error.status = response.status;
    throw error;
  }
  return response.json();
};
