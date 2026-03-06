import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { BuyerMarketplace } from './components/BuyerMarketplace';
import FarmerDashboard from './components/FarmerDashboard';
import { ListingsProvider } from './contexts/ListingsContext';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import {
  ShoppingCart,
  LayoutDashboard,
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe,
  Users,
  Lock,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import heroImage from './assets/images/hero.png';
import marketplaceImage from './assets/images/marketplace.png';
import farmerImage from './assets/images/farmer.png';

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="feature-card"
  >
    <div style={{ background: 'var(--ring)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary)' }}>
      <Icon size={30} />
    </div>
    <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>{title}</h3>
    <p style={{ color: '#64748b', fontSize: '1.05rem', lineHeight: '1.6' }}>{desc}</p>
  </motion.div>
);

const Step = ({ number, title, desc }: any) => (
  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
    <div style={{
      background: 'var(--primary)',
      color: 'white',
      width: '40px',
      height: '40px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '800',
      flexShrink: 0,
      marginTop: '4px'
    }}>
      {number}
    </div>
    <div>
      <h4 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '0.5rem' }}>{title}</h4>
      <p style={{ color: '#64748b' }}>{desc}</p>
    </div>
  </div>
);

function App() {
  const { connected } = useWallet();
  const [activeTab, setActiveTab] = useState<'marketplace' | 'dashboard'>('marketplace');

  return (
    <ListingsProvider>
      <div className="mesh-gradient" style={{ minHeight: '100vh' }}>
        <Navbar />

        <AnimatePresence mode="wait">
          {!connected ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Hero Section */}
              <section style={{
                height: '90vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  zIndex: 0,
                  opacity: 0.15,
                  backgroundImage: `url(${heroImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'grayscale(30%)'
                }} />

                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>
                  <motion.div
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{ maxWidth: '700px' }}
                  >
                    <span style={{
                      background: 'var(--ring)',
                      color: 'var(--primary-dark)',
                      padding: '8px 20px',
                      borderRadius: '100px',
                      fontSize: '0.9rem',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}>
                      Next-Gen AgriTech
                    </span>
                    <h1 style={{ fontSize: '4.5rem', fontWeight: '900', lineHeight: '1.1', marginTop: '1.5rem', marginBottom: '2rem' }}>
                      Empowering Farmers Through <span className="gradient-text">Blockchain</span>
                    </h1>
                    <p style={{ fontSize: '1.4rem', color: '#475569', marginBottom: '3rem', lineHeight: '1.6' }}>
                      A decentralized ecosystem connecting farmers directly to global markets. Secure, transparent, and built for the future of food.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                      <button className="btn-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        Get Started <ArrowRight size={20} />
                      </button>
                      <button className="glass" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem', borderRadius: '100px' }}>
                        View Demo
                      </button>
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* 6 Feature Cards */}
              <section style={{ padding: '8rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                  <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '1rem' }}>Global Impact Features</h2>
                  <p style={{ color: '#64748b', fontSize: '1.2rem' }}>Powerful tools designed for the modern agricultural revolutionary.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2.5rem' }}>
                  <FeatureCard
                    icon={ShieldCheck}
                    title="Smart Contracts"
                    desc="automated payments and escrow services ensuring both parties are protected at every step."
                    delay={0.1}
                  />
                  <FeatureCard
                    icon={TrendingUp}
                    title="Price Discovery"
                    desc="Real-time market analytics and auction mechanism for fair, decentralized crop pricing."
                    delay={0.2}
                  />
                  <FeatureCard
                    icon={Zap}
                    title="Instant Settlement"
                    desc="Lightning-fast transactions on the Aptos network. No more waiting weeks for payments."
                    delay={0.3}
                  />
                  <FeatureCard
                    icon={Globe}
                    title="Traceability"
                    desc="Full transparency from seed to shelf. Track every batch on an immutable ledger."
                    delay={0.4}
                  />
                  <FeatureCard
                    icon={Users}
                    title="Direct Trade"
                    desc="Cut out the middlemen. Connect directly with verified buyers and sellers globally."
                    delay={0.5}
                  />
                  <FeatureCard
                    icon={Lock}
                    title="Security first"
                    desc="Highest grade encryption and biometric wallet integration for ultimate peace of mind."
                    delay={0.6}
                  />
                </div>
              </section>

              {/* How it Works */}
              <section style={{ padding: '8rem 2rem', background: 'rgba(255,255,255,0.5)' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '5rem', alignItems: 'center' }}>
                  <div>
                    <h2 style={{ fontSize: '3rem', fontWeight: '900', marginBottom: '3rem' }}>How It Works</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                      <Step number="1" title="Connect Wallet" desc="Securely link your Aptos wallet to access the decentralized marketplace." />
                      <Step number="2" title="List or Browse" desc="Farmers list their premium harvests; buyers browse verified high-quality crops." />
                      <Step number="3" title="Bid & Transact" desc="Place bids or buy now. Smart contracts handle the escrow and instant delivery." />
                    </div>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <motion.div
                      initial={{ rotate: 10, scale: 0.9 }}
                      whileInView={{ rotate: 0, scale: 1 }}
                      viewport={{ once: true }}
                      className="glass"
                      style={{ borderRadius: '40px', overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}
                    >
                      <img src={marketplaceImage} style={{ width: '100%', height: 'auto', display: 'block' }} alt="Process" />
                    </motion.div>
                    <div style={{
                      position: 'absolute',
                      bottom: '-30px',
                      right: '-30px',
                      background: 'white',
                      padding: '2rem',
                      borderRadius: '24px',
                      boxShadow: 'var(--shadow-lg)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem'
                    }}>
                      <CheckCircle2 color="var(--primary)" size={32} />
                      <div>
                        <div style={{ fontWeight: '800' }}>100% Verified</div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Blockchain confirmed harvest</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <footer style={{ padding: '4rem 2rem', textAlign: 'center', color: '#94a3b8', borderTop: '1px solid var(--border)' }}>
                <p>&copy; 2026 AgriConnect. Built on Aptos.</p>
              </footer>
            </motion.div>
          ) : (
            <motion.div
              key="app"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}
            >
              {/* Connected State Sidebar/Tab Layout */}
              <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '3rem' }}>
                <aside style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
                  <div className="glass" style={{ padding: '1.5rem', borderRadius: '32px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <button
                        onClick={() => setActiveTab('marketplace')}
                        style={{
                          width: '100%',
                          padding: '1.25rem',
                          background: activeTab === 'marketplace' ? 'var(--primary)' : 'transparent',
                          color: activeTab === 'marketplace' ? 'white' : 'var(--foreground)',
                          borderRadius: '20px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          border: activeTab === 'marketplace' ? 'none' : '1px solid transparent',
                          textAlign: 'left'
                        }}
                      >
                        <ShoppingCart size={20} />
                        <span style={{ fontWeight: '700' }}>Marketplace</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('dashboard')}
                        style={{
                          width: '100%',
                          padding: '1.25rem',
                          background: activeTab === 'dashboard' ? 'var(--primary)' : 'transparent',
                          color: activeTab === 'dashboard' ? 'white' : 'var(--foreground)',
                          borderRadius: '20px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          border: activeTab === 'dashboard' ? 'none' : '1px solid transparent',
                          textAlign: 'left'
                        }}
                      >
                        <LayoutDashboard size={20} />
                        <span style={{ fontWeight: '700' }}>Farmer Hub</span>
                      </button>
                    </div>

                    <div style={{ marginTop: '2.5rem', padding: '1rem', background: 'var(--ring)', borderRadius: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                        <div style={{ width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '50%' }} />
                        <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--primary-dark)' }}>NETWORK STATUS</span>
                      </div>
                      <div style={{ fontSize: '0.9rem', color: '#64748b' }}>Connected to Aptos Mainnet</div>
                    </div>
                  </div>
                </aside>

                <main>
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Background images for connected states */}
                    <div style={{
                      position: 'fixed',
                      right: '0',
                      top: '0',
                      width: '40vw',
                      height: '100vh',
                      zIndex: -1,
                      opacity: 0.05,
                      backgroundImage: `url(${activeTab === 'marketplace' ? marketplaceImage : farmerImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'left center',
                      filter: 'blur(40px)'
                    }} />

                    {activeTab === 'marketplace' ? <BuyerMarketplace /> : <FarmerDashboard />}
                  </motion.div>
                </main>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ListingsProvider>
  );
}

export default App;