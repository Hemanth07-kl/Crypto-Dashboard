import { fetchCoinGeckoMarkets, fetchCoinGeckoDetail, fetchCoinGeckoGlobal, fetchCoinGeckoTrending, fetchCoinGeckoChart, fetchCoinGeckoExchanges } from './coingecko';
import { fetchCMCMarkets } from './coinmarketcap';
import { fetchCoinCapMarkets } from './coincap';

export async function fetchCoins(perPage = 60, page = 1) {
  try {
    return await fetchCoinCapMarkets(perPage);
  } catch (e) {
    return await fetchCoinGeckoMarkets(perPage, page);
  }
}

export async function fetchCoinDetail(id) {
  // We only implement detail fallback if absolutely necessary, 
  // but CoinGecko is our primary source for details
  return await fetchCoinGeckoDetail(id);
}

export async function fetchGlobalStats() {
  return await fetchCoinGeckoGlobal();
}

export async function fetchTrending() {
  return await fetchCoinGeckoTrending();
}

export async function fetchCoinChart(id, days) {
  return await fetchCoinGeckoChart(id, days);
}

export async function fetchExchanges() {
  return await fetchCoinGeckoExchanges();
}
