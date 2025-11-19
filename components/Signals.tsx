import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateMarketAnalysis } from '../services/geminiService';
import { BrainCircuit, ArrowUp, ArrowDown, Minus, RefreshCw, Loader2 } from 'lucide-react';
import { Signal } from '../types';

export const Signals = () => {
  const { signals, addSignal, tickers } = useApp();
  const [loading, setLoading] = useState(false);

  const handleGenerateSignal = async () => {
    setLoading(true);
    // In a real app, we might pick a random coin or let user select.
    // Here we select BTC for the demo analysis.
    const btc = tickers.find(t => t.symbol === 'BTC');
    const price = btc ? btc.price : 65000;
    
    const analysis = await generateMarketAnalysis('BTC', price);
    
    if (analysis) {
      const newSignal: Signal = {
        id: `s_${Date.now()}`,
        pair: analysis.pair || 'BTC/USDT',
        type: analysis.type as 'BUY' | 'SELL' | 'HOLD',
        price: analysis.price || price,
        timestamp: new Date().toISOString(),
        confidence: analysis.confidence || 50,
        reasoning: analysis.reasoning || "Analysis inconclusive",
        indicators: analysis.indicators || { rsi: 50, macd: 'Neutral', sentiment: 'Neutral' },
        stopLoss: analysis.stopLoss,
        takeProfit: analysis.takeProfit
      };
      addSignal(newSignal);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <BrainCircuit className="text-neon-purple" /> AI Signal Generator
          </h2>
          <p className="text-gray-400 text-sm">Real-time market analysis powered by Gemini 2.5 Flash.</p>
        </div>
        <button 
          onClick={handleGenerateSignal}
          disabled={loading}
          className="flex items-center gap-2 bg-neon-purple hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-lg transition-all shadow-[0_0_15px_rgba(189,0,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="animate-spin" /> : <RefreshCw size={18} />}
          {loading ? 'Analyzing Market...' : 'Generate New Signal'}
        </button>
      </div>

      {/* Signals List */}
      <div className="grid grid-cols-1 gap-4">
        {signals.map((signal) => (
          <div key={signal.id} className="bg-[#151b2b] border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition-colors">
            <div className="flex flex-col md:flex-row justify-between gap-6">
              
              {/* Left: Header & Action */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-white">{signal.pair}</h3>
                  <span className="text-gray-500 text-sm">{new Date(signal.timestamp).toLocaleTimeString()}</span>
                  {signal.confidence > 80 && (
                     <span className="bg-yellow-500/20 text-yellow-500 text-xs px-2 py-1 rounded font-mono">HIGH CONFIDENCE</span>
                  )}
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`
                    px-4 py-1.5 rounded font-bold text-lg flex items-center gap-2
                    ${signal.type === 'BUY' ? 'bg-neon-green/20 text-neon-green' : 
                      signal.type === 'SELL' ? 'bg-red-500/20 text-red-500' : 'bg-gray-700 text-gray-300'}
                  `}>
                    {signal.type === 'BUY' && <ArrowUp size={20} />}
                    {signal.type === 'SELL' && <ArrowDown size={20} />}
                    {signal.type === 'HOLD' && <Minus size={20} />}
                    {signal.type}
                  </div>
                  <div className="text-gray-400">
                    @ <span className="text-white font-mono">${signal.price.toLocaleString()}</span>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed border-l-2 border-gray-700 pl-3">
                  {signal.reasoning}
                </p>
              </div>

              {/* Middle: Targets */}
              {signal.type !== 'HOLD' && (
                <div className="md:w-48 flex flex-col justify-center space-y-3 border-t md:border-t-0 md:border-l border-gray-800 pt-4 md:pt-0 md:pl-6">
                  <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">Take Profit</p>
                    <p className="text-neon-green font-mono font-bold">${signal.takeProfit?.toLocaleString() || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">Stop Loss</p>
                    <p className="text-red-500 font-mono font-bold">${signal.stopLoss?.toLocaleString() || 'N/A'}</p>
                  </div>
                </div>
              )}

              {/* Right: Indicators */}
              <div className="md:w-64 bg-gray-900/50 rounded-xl p-4 border border-gray-800/50">
                <h4 className="text-gray-400 text-xs uppercase mb-3 font-semibold">Technical Indicators</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">RSI (14)</span>
                    <span className={`font-mono ${signal.indicators.rsi > 70 || signal.indicators.rsi < 30 ? 'text-yellow-400' : 'text-white'}`}>
                      {signal.indicators.rsi}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">MACD</span>
                    <span className="text-white">{signal.indicators.macd}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Sentiment</span>
                    <span className="text-white">{signal.indicators.sentiment}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-700 mt-2">
                    <span className="text-gray-500">AI Score</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-neon-purple" style={{ width: `${signal.confidence}%` }}></div>
                      </div>
                      <span className="text-neon-purple font-bold">{signal.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};