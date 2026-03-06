import React from 'react';
import { motion } from 'framer-motion';
import ConnectWalletButton from './ConnectWalletButton';
import { Leaf } from 'lucide-react';

interface NavbarProps {
  // Add props here if needed later
}

export const Navbar: React.FC<NavbarProps> = () => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass"
      style={{
        padding: '0.75rem 2rem',
        position: 'sticky',
        top: 10,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        margin: '1rem',
        borderRadius: '24px',
        boxShadow: 'var(--shadow-lg)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
          padding: '10px',
          borderRadius: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)'
        }}>
          <Leaf color="white" size={24} />
        </div>
        <div className="gradient-text" style={{ fontSize: '1.6rem', fontWeight: '900', letterSpacing: '-1px' }}>
          AgriConnect
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <ConnectWalletButton />
      </div>
    </motion.nav>
  );
};