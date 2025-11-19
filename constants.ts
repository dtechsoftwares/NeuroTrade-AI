import { Asset, BotConfig, BotType, ExchangeKey, MarketTicker, Signal, User, UserPlan } from './types';

export const MOCK_USER: User = {
  id: 'u_123',
  email: 'trader@neurotrade.ai',
  name: 'Alex Crypto',
  plan: UserPlan.PRO,
  twoFactorEnabled: true,
  walletAddress: '0x71C...9A23',
};

export const INITIAL_ASSETS: Asset[] = [
  { symbol: 'USDT', amount: 15420.50, valueUsd: 15420.50, pnlPercent: 0 },
  { symbol: 'BTC', amount: 0.45, valueUsd: 28500.00, pnlPercent: 12.5 },
  { symbol: 'ETH', amount: 4.2, valueUsd: 11200.00, pnlPercent: -2.3 },
  { symbol: 'SOL', amount: 150, valueUsd: 14500.00, pnlPercent: 45.1 },
];

export const INITIAL_BOTS: BotConfig[] = [
  {
    id: 'b_1',
    type: BotType.AI_PREDICTION,
    name: 'BTC Alpha Hunter',
    status: 'Running',
    pair: 'BTC/USDT',
    profit: 1250.44,
    roi: 15.2,
    config: { timeframe: '15m', risk: 'Medium' }
  },
  {
    id: 'b_2',
    type: BotType.GRID,
    name: 'ETH Stable Grid',
    status: 'Running',
    pair: 'ETH/USDT',
    profit: 430.20,
    roi: 5.8,
    config: { grids: 20, lower: 2500, upper: 3000 }
  },
  {
    id: 'b_3',
    type: BotType.DCA,
    name: 'SOL Accumulator',
    status: 'Paused',
    pair: 'SOL/USDT',
    profit: 0,
    roi: 0,
    config: { interval: 'Daily', amount: 50 }
  }
];

export const MOCK_SIGNALS: Signal[] = [
  {
    id: 's_1',
    pair: 'BTC/USDT',
    type: 'BUY',
    price: 64200,
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    confidence: 87,
    reasoning: 'Breakout above resistance with high volume. RSI indicates momentum.',
    indicators: { rsi: 65, macd: 'Bullish Crossover', sentiment: 'Positive' },
    stopLoss: 62500,
    takeProfit: 68000
  },
  {
    id: 's_2',
    pair: 'ETH/USDT',
    type: 'HOLD',
    price: 3450,
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    confidence: 60,
    reasoning: 'Consolidating in a neutral zone. Wait for confirmation.',
    indicators: { rsi: 52, macd: 'Neutral', sentiment: 'Neutral' },
  }
];

export const INITIAL_EXCHANGES: ExchangeKey[] = [
  { id: 'e_1', exchange: 'Binance', apiKey: 'bv...82x', createdAt: '2023-10-12', status: 'Active' }
];

// Helper to simulate live price updates
export const getSimulatedTicker = (): MarketTicker[] => [
  { symbol: 'BTC', price: 64000 + Math.random() * 500 - 250, change24h: 2.4 },
  { symbol: 'ETH', price: 3400 + Math.random() * 50 - 25, change24h: -1.2 },
  { symbol: 'SOL', price: 145 + Math.random() * 5 - 2.5, change24h: 5.7 },
  { symbol: 'BNB', price: 590 + Math.random() * 10 - 5, change24h: 0.5 },
];