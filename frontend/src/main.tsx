import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AptosWalletAdapterProvider } from '@aptos-labs/wallet-adapter-react'
import { WalletProvider } from './contexts/WalletContext'
import App from './App.tsx'
import './index.css'

// Ensure the root element exists
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}

const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <AptosWalletAdapterProvider autoConnect={true}>
      <WalletProvider>
        <App />
      </WalletProvider>
    </AptosWalletAdapterProvider>
  </StrictMode>
);