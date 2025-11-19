import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  LayoutDashboard, 
  Bot, 
  LineChart, 
  Wallet, 
  Settings, 
  LogOut, 
  Zap, 
  Menu,
  X
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

const NavItem = ({ icon: Icon, label, active, onClick }: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-neon-blue/10 text-neon-blue border-r-2 border-neon-blue' 
        : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </button>
);

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  const { user, logout, tickers } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-[#0B0F19] overflow-hidden">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#0f1522] border-r border-gray-800 transform transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0
      `}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neon-blue rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.5)]">
              <Zap className="text-black" size={20} fill="currentColor" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Neuro<span className="text-neon-blue">Trade</span></h1>
          </div>
          <button onClick={() => setMobileMenuOpen(false)} className="md:hidden text-gray-400">
            <X size={24} />
          </button>
        </div>

        <nav className="px-4 space-y-2 mt-4">
          <NavItem icon={LayoutDashboard} label="Dashboard" active={currentPage === 'dashboard'} onClick={() => onNavigate('dashboard')} />
          <NavItem icon={LineChart} label="AI Signals" active={currentPage === 'signals'} onClick={() => onNavigate('signals')} />
          <NavItem icon={Bot} label="Trading Bots" active={currentPage === 'bots'} onClick={() => onNavigate('bots')} />
          <NavItem icon={Wallet} label="Portfolio" active={currentPage === 'portfolio'} onClick={() => onNavigate('portfolio')} />
          <NavItem icon={Settings} label="Exchanges & API" active={currentPage === 'exchanges'} onClick={() => onNavigate('exchanges')} />
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-800 bg-[#0f1522]">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neon-purple to-neon-blue flex items-center justify-center font-bold text-white">
              {user?.name.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-neon-green">{user?.plan} Plan</p>
            </div>
          </div>
          <button onClick={logout} className="w-full flex items-center justify-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-[#0f1522]/80 backdrop-blur-md border-b border-gray-800 h-16 flex items-center justify-between px-6 sticky top-0 z-40">
          <button onClick={() => setMobileMenuOpen(true)} className="md:hidden text-gray-400">
            <Menu size={24} />
          </button>
          
          {/* Market Ticker */}
          <div className="hidden md:flex items-center gap-6 overflow-hidden whitespace-nowrap">
            {tickers.map((t) => (
              <div key={t.symbol} className="flex items-center gap-2 text-sm">
                <span className="font-bold text-gray-300">{t.symbol}</span>
                <span className={t.change24h >= 0 ? 'text-neon-green' : 'text-red-500'}>
                  ${t.price.toFixed(2)} ({t.change24h > 0 ? '+' : ''}{t.change24h.toFixed(2)}%)
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
             <button className="px-4 py-1.5 text-xs font-semibold bg-neon-blue/10 text-neon-blue border border-neon-blue/30 rounded-full hover:bg-neon-blue/20 transition-colors">
               Connect Wallet
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          {children}
        </div>
      </main>
    </div>
  );
};