import { Navbar } from './components/Navbar';
import { BuyerMarketplace } from './components/BuyerMarketplace';
import { FarmerDashboard } from './components/FarmerDashboard';
import { ListingsProvider } from './contexts/ListingsContext';
import { useState } from 'react';
import './App.css';
import { AptosWalletAdapter, PetraWalletAdapter } from '@aptos-labs/wallet-adapter-react';
import { WalletProvider } from '@aptos-labs/wallet-adapter-react';

function App() {
  const wallets = [
    new PetraWalletAdapter(),
    // Add other Aptos-compatible wallets here if needed
  ];

  const [activeTab, setActiveTab] = useState<'marketplace' | 'dashboard'>('marketplace');

  return (
    <ListingsProvider>
      <WalletProvider wallets={wallets} autoConnect>
        <div>
          <Navbar />
          <div style={{ padding: '1rem' }}>
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
              <button 
                onClick={() => setActiveTab('marketplace')}
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  background: activeTab === 'marketplace' ? '#007bff' : '#f8f9fa', 
                  color: activeTab === 'marketplace' ? 'white' : '#333',
                  border: '1px solid #dee2e6',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.2s ease'
                }}
              >
                🛒 Marketplace
              </button>
              <button 
                onClick={() => setActiveTab('dashboard')}
                style={{ 
                  padding: '0.75rem 1.5rem', 
                  background: activeTab === 'dashboard' ? '#007bff' : '#f8f9fa', 
                  color: activeTab === 'dashboard' ? 'white' : '#333',
                  border: '1px solid #dee2e6',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  transition: 'all 0.2s ease'
                }}
              >
                👨‍🌾 Farmer Dashboard
              </button>
            </div>
            {activeTab === 'marketplace' ? <BuyerMarketplace /> : <FarmerDashboard />}
          </div>
        </div>
      </WalletProvider>
    </ListingsProvider>
  );
}

export default App;