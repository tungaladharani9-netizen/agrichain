// src/components/Navbar.js
import React from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';

export function Navbar() {
    const { connect, account, disconnect, connected, wallets } = useWallet();

    const handleConnect = async () => {
        try {
            await connect();
        } catch (error) {
            console.error('Failed to connect wallet:', error);
        }
    };

    return (
        <nav style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '1rem', 
            backgroundColor: '#007bff', 
            color: 'white' 
        }}>
            <h1 style={{ margin: 0 }}>Farm-to-Table DApp 🚜</h1>
            <div>
                {connected ? (
                    <button 
                        onClick={disconnect}
                        style={{ 
                            padding: '0.75rem 1.5rem', 
                            background: 'white', 
                            color: '#007bff',
                            border: '1px solid white',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        Disconnect ({account.address.slice(0, 6)}...)
                    </button>
                ) : (
                    <button 
                        onClick={handleConnect}
                        style={{ 
                            padding: '0.75rem 1.5rem', 
                            background: 'white', 
                            color: '#007bff',
                            border: '1px solid white',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        Connect Wallet 💰
                    </button>
                )}
            </div>
        </nav>
    );
}