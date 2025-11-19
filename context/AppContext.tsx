import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Asset, BotConfig, ExchangeKey, Signal, MarketTicker } from '../types';
import { MOCK_USER, INITIAL_ASSETS, INITIAL_BOTS, INITIAL_EXCHANGES, MOCK_SIGNALS, getSimulatedTicker } from '../constants';

interface AppContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  assets: Asset[];
  bots: BotConfig[];
  exchanges: ExchangeKey[];
  signals: Signal[];
  addSignal: (signal: Signal) => void;
  addBot: (bot: BotConfig) => void;
  tickers: MarketTicker[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider = ({ children }: AppProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [bots, setBots] = useState<BotConfig[]>(INITIAL_BOTS);
  const [exchanges, setExchanges] = useState<ExchangeKey[]>(INITIAL_EXCHANGES);
  const [signals, setSignals] = useState<Signal[]>(MOCK_SIGNALS);
  const [tickers, setTickers] = useState<MarketTicker[]>(getSimulatedTicker());

  // Simulate Live Data Stream
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(getSimulatedTicker());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const login = () => {
    setUser(MOCK_USER);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const addSignal = (signal: Signal) => {
    setSignals(prev => [signal, ...prev]);
  };

  const addBot = (bot: BotConfig) => {
    setBots(prev => [bot, ...prev]);
  };

  return (
    <AppContext.Provider value={{ 
      user, isAuthenticated, login, logout, 
      assets, bots, exchanges, signals, 
      addSignal, addBot, tickers 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};