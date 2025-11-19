import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BotType, BotConfig } from '../types';
import { Brain, Grid, TrendingUp, ArrowRightLeft, PlayCircle, StopCircle, Plus } from 'lucide-react';

export const TradingBots = () => {
  const { bots, addBot } = useApp();
  const [activeTab, setActiveTab] = useState<BotType>(BotType.AI_PREDICTION);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form State
  const [botName, setBotName] = useState('');
  const [selectedPair, setSelectedPair] = useState('BTC/USDT');
  const [investment, setInvestment] = useState(1000);

  const handleCreateBot = () => {
    const newBot: BotConfig = {
      id: `b_${Date.now()}`,
      type: activeTab,
      name: botName || `${activeTab} Bot`,
      status: 'Running',
      pair: selectedPair,
      profit: 0,
      roi: 0,
      config: { investment }
    };
    addBot(newBot);
    setShowCreateModal(false);
    setBotName('');
  };

  const renderBotCard = (type: BotType, icon: any, description: string) => (
    <button
      onClick={() => setActiveTab(type)}
      className={`p-4 rounded-xl border flex flex-col items-center text-center transition-all ${
        activeTab === type 
          ? 'bg-neon-blue/10 border-neon-blue text-white shadow-[0_0_15px_rgba(0,243,255,0.1)]' 
          : 'bg-[#151b2b] border-gray-800 text-gray-400 hover:border-gray-600'
      }`}
    >
      <div className={`mb-3 p-3 rounded-full ${activeTab === type ? 'bg-neon-blue text-black' : 'bg-gray-800'}`}>
        {React.createElement(icon, { size: 24 })}
      </div>
      <h3 className="font-bold mb-1">{type}</h3>
      <p className="text-xs text-gray-500">{description}</p>
    </button>
  );

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Trading Bots</h2>
          <p className="text-gray-400 text-sm">Automate your strategy with AI or algorithmic rules.</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 bg-neon-blue hover:bg-cyan-400 text-black font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-[0_0_15px_rgba(0,243,255,0.3)]"
        >
          <Plus size={18} /> Create New Bot
        </button>
      </div>

      {/* Bot Type Selection for View (Normally for filtering, here just visual) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {renderBotCard(BotType.AI_PREDICTION, Brain, "ML-powered directional trading")}
        {renderBotCard(BotType.GRID, Grid, "Profit from sideways markets")}
        {renderBotCard(BotType.DCA, TrendingUp, "Dollar Cost Averaging")}
        {renderBotCard(BotType.ARBITRAGE, ArrowRightLeft, "Exploit price differences")}
      </div>

      {/* Active Bots List */}
      <div className="bg-[#151b2b] rounded-2xl border border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-800">
          <h3 className="font-bold text-white">Your Active Bots</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#1f2937] text-gray-400 text-sm uppercase tracking-wider">
                <th className="px-6 py-4">Bot Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Pair</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Total Profit</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {bots.map((bot) => (
                <tr key={bot.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-white">{bot.name}</td>
                  <td className="px-6 py-4 text-gray-400">{bot.type}</td>
                  <td className="px-6 py-4 text-gray-300">{bot.pair}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      bot.status === 'Running' ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${bot.status === 'Running' ? 'bg-green-400' : 'bg-yellow-400'}`}></span>
                      {bot.status}
                    </span>
                  </td>
                  <td className={`px-6 py-4 font-bold ${bot.profit >= 0 ? 'text-neon-green' : 'text-red-400'}`}>
                    ${bot.profit.toFixed(2)}
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-gray-400 hover:text-white transition-colors">
                      {bot.status === 'Running' ? <StopCircle size={20} /> : <PlayCircle size={20} />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Creation Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#151b2b] w-full max-w-md rounded-2xl border border-gray-700 shadow-2xl p-6 animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-white mb-4">Configure {activeTab}</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Bot Name</label>
                <input 
                  type="text" 
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-neon-blue focus:outline-none"
                  placeholder="My Strategy 1"
                  value={botName}
                  onChange={(e) => setBotName(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Trading Pair</label>
                <select 
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-neon-blue focus:outline-none"
                  value={selectedPair}
                  onChange={(e) => setSelectedPair(e.target.value)}
                >
                  <option>BTC/USDT</option>
                  <option>ETH/USDT</option>
                  <option>SOL/USDT</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">Investment (USDT)</label>
                <input 
                  type="number" 
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-neon-blue focus:outline-none"
                  value={investment}
                  onChange={(e) => setInvestment(Number(e.target.value))}
                />
              </div>

              {activeTab === BotType.GRID && (
                <div className="grid grid-cols-2 gap-4">
                   <div>
                    <label className="block text-sm text-gray-400 mb-1">Lower Price</label>
                    <input type="number" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white" placeholder="Min" />
                   </div>
                   <div>
                    <label className="block text-sm text-gray-400 mb-1">Upper Price</label>
                    <input type="number" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white" placeholder="Max" />
                   </div>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowCreateModal(false)} className="flex-1 py-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700">Cancel</button>
                <button onClick={handleCreateBot} className="flex-1 py-2 rounded-lg bg-neon-blue text-black font-bold hover:bg-cyan-400">Launch Bot</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};