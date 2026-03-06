import { useWallet, WalletName } from '@aptos-labs/wallet-adapter-react';
import React, { createContext, useContext, ReactNode } from 'react';

interface WalletContextType {
  account: any;
  isConnected: boolean;
  isLoading: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => Promise<void>;
  signAndSubmitTransaction: (payload: any) => Promise<any>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWalletContext = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWalletContext must be used within a WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const { connect, disconnect, account, connected, isLoading, signAndSubmitTransaction } = useWallet();

  const connectWallet = async () => {
    if (!window.aptos) {
      throw new Error('Petra wallet not detected. Please install Petra wallet first.');
    }
    connect('Petra' as WalletName<'Petra'>);
  };

  const disconnectWallet = async () => {
    disconnect();
  };

  const value: WalletContextType = {
    account,
    isConnected: connected,
    isLoading,
    connectWallet,
    disconnectWallet,
    signAndSubmitTransaction
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};