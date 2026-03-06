import { useWallet } from '@aptos-labs/wallet-adapter-react';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, LogOut, ChevronRight, Loader2 } from 'lucide-react';

const ConnectWalletButton: React.FC = () => {
  const { connect, disconnect, account, connected, isLoading, wallets } = useWallet();

  const formatAddress = (addr: any) => {
    if (!addr) return '';
    const address = typeof addr === 'string' ? addr : addr.toString();
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const handleConnect = () => {
    // We prefer Petra if available, otherwise just use the first available wallet
    const petraWallet = wallets.find(w => w.name === 'Petra');
    if (petraWallet) {
      connect(petraWallet.name);
    } else if (wallets.length > 0) {
      connect(wallets[0].name);
    } else {
      window.open('https://petra.app/', '_blank');
    }
  };

  return (
    <div className="connect-wallet-container">
      <AnimatePresence mode="wait">
        {connected ? (
          <motion.div
            key="connected"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="wallet-info-badge"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '6px 16px',
              background: 'rgba(46, 204, 113, 0.1)',
              border: '1px solid var(--primary)',
              borderRadius: '100px',
              color: 'var(--primary-dark)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 8px var(--primary)' }}></div>
              <span style={{ fontSize: '14px', fontWeight: '700' }}>
                {formatAddress(account?.address)}
              </span>
            </div>
            <button
              onClick={() => disconnect()}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
                color: '#e74c3c',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              aria-label="Disconnect"
            >
              <LogOut size={16} />
            </button>
          </motion.div>
        ) : (
          <motion.button
            key="connect"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleConnect}
            disabled={isLoading}
            className="connect-button"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 24px',
              background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
              color: 'white',
              border: 'none',
              boxShadow: '0 4px 15px rgba(46, 204, 113, 0.3)',
              fontSize: '16px',
              fontWeight: '700',
              borderRadius: '100px',
            }}
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Connecting...</span>
              </>
            ) : (
              <>
                <Wallet size={20} />
                <span>Connect Wallet</span>
                <ChevronRight size={16} style={{ marginLeft: '4px', opacity: 0.7 }} />
              </>
            )}
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ConnectWalletButton;
