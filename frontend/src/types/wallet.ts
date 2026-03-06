export interface Account {
  address: string;
  publicKey: string;
}

export interface WalletContextType {
  wallet: any;
  account: Account | null;
  isConnected: boolean;
  isLoading: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => Promise<void>;
}