# Crypto Market Dashboard

A production-ready, responsive single-page React application for tracking cryptocurrency markets. Built with React 18, Vite, and Tailwind CSS.

## Features

- **Global Market Bar:** Live global market cap, volume, BTC/ETH dominance, and trending coins.
- **Coin Table:** Detailed view of top cryptocurrencies with price, changes, market cap, and 7-day sparklines.
- **Coin Detail Drawer:** Slide-in panel showing extended details and an interactive 7-day Area chart.
- **Portfolio Tracker:** Add/remove coins to track your personal portfolio with live value and profit/loss calculation.
- **Real-time Search & Filter:** Sort by various metrics and filter by name/symbol instantly.
- **Auto-Polling:** Data refreshes automatically every 60 seconds.
- **Dark/Light Mode:** Toggleable theme that persists in local storage.
- **Robust API Fallback:** Uses CoinGecko primarily, falls back to CoinMarketCap, and then CoinCap to ensure high availability.

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS
- **State Management:** React Hooks
- **Icons:** lucide-react
- **Charts:** recharts

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env` file in the root directory and add your CoinMarketCap API key:
   ```env
   VITE_CMC_API_KEY=your_coinmarketcap_api_key_here
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

## Getting API Keys

### CoinGecko API (Primary)
No API key is required for the free public API endpoints used in this application.

### CoinMarketCap API (Secondary Fallback)
1. Go to [CoinMarketCap API portal](https://pro.coinmarketcap.com/)
2. Sign up for a free Basic plan
3. Navigate to your dashboard to copy your API Key
4. Add it to your `.env` file as shown above

### CoinCap API (Tertiary Fallback)
No API key is required.

## Folder Structure

- `src/api`: API integration and fallback logic
- `src/components`: Reusable UI components
- `src/hooks`: Custom React hooks for state and side-effects
- `src/utils`: Formatting helpers
