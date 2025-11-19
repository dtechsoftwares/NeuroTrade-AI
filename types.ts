export enum UserPlan {
  FREE = 'Free',
  BASIC = 'Basic',
  PRO = 'Pro',
  UNLIMITED = 'Unlimited',
}

export interface User {
  id: string;
  email: string;
  name: string;
  plan: UserPlan;
  walletAddress?: string;
  twoFactorEnabled: boolean;
}

export interface ExchangeKey {
  id: string;
  exchange: 'Binance' | 'KuCoin' | 'ByBit' | 'Coinbase' | 'OKX' | 'Bitget';
  apiKey: string; // In real app, this would be masked
  createdAt: string;
  status: 'Active' | 'Error';
}

export interface Asset {
  symbol: string;
  amount: number;
  valueUsd: number;
  pnlPercent: number;
}

export enum BotType {
  AI_PREDICTION = 'AI Prediction',
  GRID = 'Grid Trading',
  DCA = 'DCA',
  ARBITRAGE = 'Arbitrage Scanner',
}

export interface BotConfig {
  id: string;
  type: BotType;
  name: string;
  status: 'Running' | 'Stopped' | 'Paused';
  pair: string;
  profit: number;
  roi: number;
  config: Record<string, any>; // Flexible config based on bot type
}

export interface Signal {
  id: string;
  pair: string;
  type: 'BUY' | 'SELL' | 'HOLD';
  price: number;
  timestamp: string;
  confidence: number;
  reasoning: string;
  indicators: {
    rsi: number;
    macd: string;
    sentiment: string;
  };
  stopLoss?: number;
  takeProfit?: number;
}

export interface MarketTicker {
  symbol: string;
  price: number;
  change24h: number;
}