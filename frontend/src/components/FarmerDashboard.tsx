import React, { useState } from 'react';
import { useWalletContext } from '../contexts/WalletContext';
import { useListings } from '../contexts/ListingsContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Layout,
  Scale,
  ChevronRight,
  CheckCircle,
  TrendingUp,
  Package,
  BarChart3,
  Image as ImageIcon,
  Upload,
  Phone,
  Loader2
} from 'lucide-react';
import farmerIllustration from '../assets/images/farmer_illustration_1772693031442.png';

const FarmerDashboard: React.FC = () => {
  const { isConnected, account, signAndSubmitTransaction } = useWalletContext();
  const { listings, addListing } = useListings();
  const [newListing, setNewListing] = useState({
    crop_type: '',
    quality: '',
    quantity: '' as number | '',
    min_bid: '' as number | '',
    image_uri: '',
    farmer_contact: ''
  });

  const [isCreating, setIsCreating] = useState(false);

  // Get farmer address safely
  const farmerAddress = account?.address ? (typeof account.address === 'string' ? account.address : account.address.toString()) : '';

  const farmerListings = listings.filter(listing => String(listing.farmer) === farmerAddress);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewListing({
      ...newListing,
      [name]: name === 'quantity' || name === 'min_bid' ? (value === '' ? '' : Number(value)) : value
    });
  };

  const handleCreateListing = async () => {
    if (!isConnected || !farmerAddress) {
      alert('Please connect your wallet first');
      return;
    }

    if (!newListing.crop_type || !newListing.quality || newListing.quantity === '' || newListing.min_bid === '' || !newListing.farmer_contact) {
      alert('Please fill in all required fields including contact number');
      return;
    }

    setIsCreating(true);
    try {
      // PROMPT PETRA WALLET FOR LISTING APPROVAL (OPTIONAL BUT GOOD FOR FLOW)
      const payload = {
        data: {
          function: "0x1::aptos_account::transfer",
          functionArguments: [farmerAddress, "1000"] // Nominal fee simulation for listing
        }
      };

      console.log('Requesting Petra signature for listing...');
      await signAndSubmitTransaction(payload);

      addListing({
        crop_type: newListing.crop_type,
        quality: newListing.quality,
        quantity: Number(newListing.quantity),
        min_bid: Number(newListing.min_bid),
        image_uri: newListing.image_uri || 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80',
        farmer: farmerAddress,
        farmer_contact: newListing.farmer_contact
      });

      setNewListing({
        crop_type: '',
        quality: '',
        quantity: '',
        min_bid: '',
        image_uri: '',
        farmer_contact: ''
      });
      alert('Listing created and secured via Petra Wallet!');
    } catch (err: any) {
      console.error('Listing creation error:', err);
      alert('Petra transaction failed or rejected. Listing not created.');
    } finally {
      setIsCreating(false);
    }
  };

  if (!isConnected) {
    return (
      <div style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: '900' }}>Farmer Hub Restricted</h2>
        <p style={{ color: '#666', fontSize: '1.2rem', marginTop: '1rem' }}>Connect your wallet to manage harvests and grow your business.</p>
      </div>
    );
  }

  const stats = [
    { label: 'Active Listings', value: farmerListings.length, icon: Package, color: 'var(--primary)' },
    { label: 'Total Volume', value: `${farmerListings.reduce((acc, l) => acc + l.quantity, 0)} kg`, icon: Scale, color: 'var(--secondary)' },
    { label: 'Potential Revenue', value: `${farmerListings.reduce((acc, l) => acc + (l.highest_bid || l.min_bid), 0)} APT`, icon: TrendingUp, color: 'var(--accent)' }
  ];

  return (
    <div style={{ position: 'relative', minHeight: '92vh', padding: '2rem 0' }}>
      {/* Full Screen Background Image */}
      <div
        className="full-screen-bg"
        style={{
          backgroundImage: `url(${farmerIllustration})`,
          opacity: 0.7
        }}
      />

      {/* Glass Overlay of image */}
      <div className="glass-overlay" style={{ opacity: 0.35 }} />

      <div style={{ position: 'relative', zIndex: 1, padding: '0 2rem' }}>
        <header style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '3.2rem', fontWeight: '900', marginBottom: '0.5rem', letterSpacing: '-1.5px' }}>Farmer Hub</h2>
          <p style={{ color: '#334155', fontSize: '1.2rem', fontWeight: '600' }}>Manage your harvests and monitor real-time auctions.</p>
        </header>

        {/* Stats Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem', marginBottom: '4rem' }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass"
              style={{ padding: '2.5rem', borderRadius: '40px', display: 'flex', alignItems: 'center', gap: '2rem', background: 'rgba(255,255,255,0.85)' }}
            >
              <div style={{
                background: stat.color,
                padding: '1.25rem',
                borderRadius: '24px',
                color: 'white',
                boxShadow: `0 8px 24px ${stat.color}44`
              }}>
                <stat.icon size={32} />
              </div>
              <div>
                <div style={{ color: '#64748b', fontSize: '1rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '4px' }}>{stat.label}</div>
                <div style={{ fontSize: '2rem', fontWeight: '900', color: '#1e293b' }}>{stat.value}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '4rem' }}>
          {/* Creation Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass"
            style={{ padding: '3.5rem', borderRadius: '48px', background: 'rgba(255,255,255,0.9)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '3rem' }}>
              <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '12px', color: 'white' }}>
                <Plus size={24} />
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#1e293b' }}>New Harvest Listing</h3>
            </div>

            <div style={{ display: 'grid', gap: '2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '1rem', fontWeight: '800', marginBottom: '1rem', color: '#475569' }}>CROP TYPE</label>
                <input
                  name="crop_type"
                  placeholder="e.g. Organic Arabica Coffee"
                  value={newListing.crop_type}
                  onChange={handleInputChange}
                  style={{ height: '60px', borderRadius: '20px', fontSize: '1.1rem' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '1rem', fontWeight: '800', marginBottom: '1rem', color: '#475569' }}>QUALITY GRADE</label>
                  <select name="quality" value={newListing.quality} onChange={handleInputChange} style={{ height: '60px', borderRadius: '20px', fontSize: '1.1rem' }}>
                    <option value="">Select Grade</option>
                    <option value="Premium">Premium (A+)</option>
                    <option value="Choice">Choice (A)</option>
                    <option value="Standard">Standard (B)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '1rem', fontWeight: '800', marginBottom: '1rem', color: '#475569' }}>QUANTITY (KG)</label>
                  <input
                    type="number"
                    name="quantity"
                    placeholder="0"
                    value={newListing.quantity}
                    onChange={handleInputChange}
                    style={{ height: '60px', borderRadius: '20px', fontSize: '1.1rem' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '1rem', fontWeight: '800', marginBottom: '1rem', color: '#475569' }}>MINIMUM BID (APT)</label>
                  <input
                    type="number"
                    name="min_bid"
                    placeholder="1.50"
                    value={newListing.min_bid}
                    onChange={handleInputChange}
                    style={{ height: '60px', borderRadius: '20px', fontSize: '1.1rem' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '1rem', fontWeight: '800', marginBottom: '1rem', color: '#475569' }}>CONTACT NUMBER</label>
                  <div style={{ position: 'relative' }}>
                    <Phone style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={20} />
                    <input
                      name="farmer_contact"
                      placeholder="91..."
                      value={newListing.farmer_contact}
                      onChange={handleInputChange}
                      style={{ paddingLeft: '3rem', height: '60px', borderRadius: '20px', fontSize: '1.1rem' }}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '1rem', fontWeight: '800', marginBottom: '1rem', color: '#475569' }}>IMAGE URL (OPTIONAL)</label>
                <div style={{ position: 'relative' }}>
                  <ImageIcon style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} size={24} />
                  <input
                    name="image_uri"
                    placeholder="https://images.unsplash.com/..."
                    value={newListing.image_uri}
                    onChange={handleInputChange}
                    style={{ paddingLeft: '3.5rem', height: '60px', borderRadius: '20px', fontSize: '1.1rem' }}
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
                onClick={handleCreateListing}
                disabled={isCreating}
                style={{ padding: '1.5rem', fontSize: '1.2rem', fontWeight: '900', marginTop: '1rem', borderRadius: '24px' }}
              >
                {isCreating ? (
                  <motion.div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                    <Loader2 className="animate-spin" size={24} />
                    Signing with Petra...
                  </motion.div>
                ) : (
                  'Publish to Blockchain'
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Listings List */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ background: 'var(--secondary)', padding: '10px', borderRadius: '12px', color: 'white' }}>
                  <BarChart3 size={24} />
                </div>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '900', color: '#1e293b' }}>Active Auctions</h3>
              </div>
              <span style={{ fontSize: '1rem', fontWeight: '800', color: '#64748b', background: '#f1f5f9', padding: '6px 14px', borderRadius: '100px' }}>{farmerListings.length} TOTAL</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <AnimatePresence>
                {farmerListings.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ textAlign: 'center', padding: '6rem 2rem', color: '#94a3b8', background: 'rgba(255,255,255,0.7)', borderRadius: '40px' }}
                    className="glass"
                  >
                    <Package size={60} style={{ marginBottom: '1.5rem', opacity: 0.3 }} />
                    <p style={{ fontSize: '1.2rem', fontWeight: '700' }}>No active listings yet.</p>
                    <p style={{ fontSize: '1rem' }}>Create your first one to start selling!</p>
                  </motion.div>
                ) : (
                  farmerListings.map((listing) => (
                    <motion.div
                      key={listing.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.03, x: 10 }}
                      className="glass"
                      style={{
                        padding: '2rem',
                        borderRadius: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2rem',
                        border: '1px solid rgba(255,255,255,0.5)',
                        cursor: 'pointer',
                        background: 'rgba(255,255,255,0.85)'
                      }}
                    >
                      <div style={{ width: '100px', height: '100px', borderRadius: '24px', overflow: 'hidden', flexShrink: 0, boxShadow: '0 8px 16px rgba(0,0,0,0.1)' }}>
                        <img src={listing.image_uri} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#1e293b', marginBottom: '8px' }}>{listing.crop_type}</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1rem', color: '#334155', fontWeight: '700' }}>
                            <Scale size={18} color="var(--primary)" /> {listing.quantity}kg
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1rem', color: '#334155', fontWeight: '700' }}>
                            <CheckCircle size={18} color="var(--accent)" /> {listing.quality}
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: '120px' }}>
                        <div style={{ fontSize: '0.85rem', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '4px' }}>Top Bid</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '900', color: 'var(--primary-dark)' }}>{listing.highest_bid} APT</div>
                      </div>
                      <ChevronRight size={28} color="#cbd5e1" />
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;