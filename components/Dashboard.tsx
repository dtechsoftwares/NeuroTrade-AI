import React from 'react';
import { useApp } from '../context/AppContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, icon: Icon, colorClass }: any) => (
  <div className="bg-[#151b2b] p-6 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors">
    <div className="flex justify-between items-start mb-4">
      <div>
        <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-lg ${colorClass} bg-opacity-10`}>
        <Icon className={colorClass} size={24} />
      </div>
    </div>
    <div className="flex items-center gap-2">
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isPositive ? 'bg-neon-green/10 text-neon-green' : 'bg-red-500/10 text-red-500'}`}>
        {change}
      </span>
      <span className="text-gray-500 text-xs">vs last week</span>
    </div>
  </div>
);

// Mock chart data
const chartData = Array.from({ length: 30 }, (_, i) => ({
  name: `Day ${i + 1}`,
  value: 45000 + Math.random() * 5000 + (i * 100),
}));

export const Dashboard = () => {
  const { assets, bots } = useApp();

  const totalBalance = assets.reduce((acc, curr) => acc + curr.valueUsd, 0);
  const activeBots = bots.filter(b => b.status === 'Running').length;
  const totalProfit = bots.reduce((acc, curr) => acc + curr.profit, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Dashboard Overview</h2>
          <p className="text-gray-400 text-sm">Welcome back, here's your portfolio status.</p>
        </div>
        <div className="flex gap-3">
             <button className="bg-neon-blue hover:bg-cyan-400 text-black font-semibold px-4 py-2 rounded-lg transition-colors shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                Quick Trade
             </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Portfolio Value" 
          value={`$${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} 
          change="+12.5%" 
          isPositive={true} 
          icon={DollarSign} 
          colorClass="text-neon-blue" 
        />
        <StatCard 
          title="Total Bot Profit" 
          value={`$${totalProfit.toLocaleString(undefined, { minimumFractionDigits: 2 })}`} 
          change="+5.2%" 
          isPositive={true} 
          icon={TrendingUp} 
          colorClass="text-neon-green" 
        />
        <StatCard 
          title="Active Bots" 
          value={activeBots.toString()} 
          change="Running" 
          isPositive={true} 
          icon={Activity} 
          colorClass="text-neon-purple" 
        />
        <StatCard 
          title="24h PnL" 
          value="-$240.50" 
          change="-1.2%" 
          isPositive={false} 
          icon={TrendingDown} 
          colorClass="text-neon-pink" 
        />
      </div>

      {/* Main Chart & Bot Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-[#151b2b] p-6 rounded-2xl border border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-6">Portfolio Performance</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f3ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                <XAxis dataKey="name" hide />
                <YAxis stroke="#718096" tick={{fill: '#718096', fontSize: 12}} tickFormatter={(val) => `$${val/1000}k`} domain={['auto', 'auto']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }} 
                  itemStyle={{ color: '#00f3ff' }}
                />
                <Area type="monotone" dataKey="value" stroke="#00f3ff" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Active Bots List */}
        <div className="bg-[#151b2b] p-6 rounded-2xl border border-gray-800 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-4">Active Bots</h3>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {bots.filter(b => b.status === 'Running').map((bot) => (
              <div key={bot.id} className="p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-neon-blue/30 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-white">{bot.name}</span>
                  <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded text-center">{bot.type === 'AI Prediction' ? 'AI' : 'GRID'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Pair</span>
                  <span className="text-gray-300">{bot.pair}</span>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-500">Profit</span>
                  <span className="text-neon-green">+${bot.profit}</span>
                </div>
              </div>
            ))}
            {activeBots === 0 && (
              <div className="text-center text-gray-500 py-8">No active bots running.</div>
            )}
          </div>
          <button className="mt-4 w-full py-3 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors">
            View All Bots
          </button>
        </div>
      </div>
    </div>
  );
};