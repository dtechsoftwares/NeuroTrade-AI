import React from 'react';
import { useApp } from '../context/AppContext';
import { Lock, Wallet } from 'lucide-react';

export const Auth = () => {
  const { login } = useApp();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md z-10 p-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">Neuro<span className="text-neon-blue">Trade</span></h1>
          <p className="text-gray-400">AI-Powered Automated Crypto Trading</p>
        </div>

        <div className="bg-[#151b2b] border border-gray-800 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-xl font-semibold text-white mb-6 text-center">Access Dashboard</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue outline-none transition-colors"
                placeholder="trader@example.com"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Password</label>
              <input 
                type="password" 
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-neon-blue outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>

            <button 
              onClick={login}
              className="w-full bg-neon-blue hover:bg-cyan-400 text-black font-bold py-3 rounded-lg transition-all shadow-[0_0_10px_rgba(0,243,255,0.3)] flex items-center justify-center gap-2"
            >
              <Lock size={18} /> Login Securely
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-800"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#151b2b] text-gray-500">Or connect via</span>
              </div>
            </div>

            <button 
              onClick={login}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white font-medium py-3 rounded-lg transition-colors border border-gray-700 flex items-center justify-center gap-2"
            >
              <Wallet size={18} className="text-orange-500" /> Connect MetaMask
            </button>
          </div>
        </div>
        
        <p className="text-center text-gray-500 text-sm mt-6">
          Don't have an account? <a href="#" className="text-neon-blue hover:underline">Start Free Trial</a>
        </p>
      </div>
    </div>
  );
};