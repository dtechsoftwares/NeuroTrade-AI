import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Auth } from './components/Auth';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { TradingBots } from './components/TradingBots';
import { Signals } from './components/Signals';
import { ExchangeConnect } from './components/ExchangeConnect';

const Main = () => {
  const { isAuthenticated } = useApp();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!isAuthenticated) {
    return <Auth />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'bots': return <TradingBots />;
      case 'signals': return <Signals />;
      case 'exchanges': return <ExchangeConnect />;
      case 'portfolio': return <div className="text-white text-center py-20">Portfolio Detailed View (Under Construction)</div>;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

function App() {
  return (
    <AppProvider>
      <Main />
    </AppProvider>
  );
}

export default App;