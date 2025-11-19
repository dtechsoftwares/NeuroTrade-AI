import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, CheckCircle, AlertTriangle, Plus } from 'lucide-react';

export const ExchangeConnect = () => {
  const { exchanges } = useApp();
  const [formVisible, setFormVisible] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Exchange Connections</h2>
        <p className="text-gray-400 text-sm">
          Securely connect your exchange accounts via API keys. 
          <span className="text-neon-pink block mt-1 text-xs flex items-center gap-1">
            <AlertTriangle size={12} /> Security Note: Keys are stored locally for this demo. In production, they are encrypted in a secure vault.
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Connection List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Connected Exchanges</h3>
          {exchanges.map((ex) => (
            <div key={ex.id} className="bg-[#151b2b] border border-gray-800 p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center font-bold text-gray-400">
                  {ex.exchange[0]}
                </div>
                <div>
                  <p className="text-white font-medium">{ex.exchange}</p>
                  <p className="text-xs text-gray-500">Added: {ex.createdAt}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-green-500 text-sm bg-green-500/10 px-3 py-1 rounded-full">
                <CheckCircle size={14} /> {ex.status}
              </div>
            </div>
          ))}
          
          <button 
            onClick={() => setFormVisible(!formVisible)}
            className="w-full py-4 rounded-xl border-2 border-dashed border-gray-800 text-gray-500 hover:border-neon-blue hover:text-neon-blue transition-all flex flex-col items-center gap-2"
          >
            <Plus size={24} />
            <span>Connect New Exchange</span>
          </button>
        </div>

        {/* Add Form */}
        {formVisible && (
          <div className="bg-[#151b2b] border border-gray-800 p-6 rounded-xl animate-in slide-in-from-right duration-300">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Shield size={18} className="text-neon-blue" /> Secure Connection
            </h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Select Exchange</label>
                <select className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:border-neon-blue outline-none">
                  <option>Binance</option>
                  <option>KuCoin</option>
                  <option>ByBit</option>
                  <option>Coinbase Pro</option>
                  <option>OKX</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">API Key</label>
                <input type="password" placeholder="Paste your API Key" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:border-neon-blue outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">API Secret</label>
                <input type="password" placeholder="Paste your Secret Key" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:border-neon-blue outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Passphrase (Optional)</label>
                <input type="password" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:border-neon-blue outline-none" />
              </div>
              
              <div className="pt-4">
                <button className="w-full bg-neon-blue text-black font-bold py-3 rounded-lg hover:bg-cyan-400 transition-colors">
                  Connect & Sync
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};