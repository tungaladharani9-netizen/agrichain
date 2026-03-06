import { useState } from 'react';
import { useWalletContext } from '../contexts/WalletContext';
import { useListings } from '../contexts/ListingsContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Tag,
  Scale,
  Star,
  User,
  Search,
  MessageCircle,
  Zap,
  AlertCircle,
  ShieldCheck,
  Loader2,
  ExternalLink
} from 'lucide-react';
import simpleMarketplaceBg from '../assets/images/simple_marketplace_bg.png';

export const BuyerMarketplace = () => {
  const { account, isConnected, signAndSubmitTransaction } = useWalletContext();
  const { listings, placeBid } = useListings();

  const [bidAmounts, setBidAmounts] = useState<{ [key: string]: number }>({});
  const [isBidding, setIsBidding] = useState<{ [key: string]: boolean }>({});
  const [isBuying, setIsBuying] = useState<{ [key: string]: boolean }>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [approvingListing, setApprovingListing] = useState<any>(null);

  // Get buyer address safely
  const buyerAddress = account?.address ? (typeof account.address === 'string' ? account.address : account.address.toString()) : '';

  const filteredListings = listings.filter(listing =>
    !listing.is_fulfilled &&
    (listing.crop_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      listing.quality.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleBidChange = (listingId: string, amount: number) => {
    setBidAmounts(prev => ({ ...prev, [listingId]: amount }));
  };

  const handlePlaceBid = async (listing: any) => {
    if (!buyerAddress || !isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    const bidAmount = bidAmounts[listing.id] || 0;
    if (bidAmount <= listing.highest_bid) {
      alert(`Bid must be higher than current highest bid (${listing.highest_bid} APT)`);
      return;
    }

    setIsBidding(prev => ({ ...prev, [listing.id]: true }));
    try {
      // Trigger Petra for bid approval
      // Using standard payload format for Wallet Adapter v7+
      const payload = {
        data: {
          function: "0x1::aptos_account::transfer",
          functionArguments: [listing.farmer, Math.floor(bidAmount * 1000000).toString()], // Mock small amount for bid demo
        }
      };

      await signAndSubmitTransaction(payload);
      await placeBid(listing.id, bidAmount, buyerAddress);
      setBidAmounts(prev => ({ ...prev, [listing.id]: 0 }));
      alert('Bid placed and approved via Petra!');
    } catch (error: any) {
      console.error('Error placing bid:', error);
      alert('Transaction failed or rejected in Petra wallet. Make sure you have the extension installed and unlocked.');
    } finally {
      setIsBidding(prev => ({ ...prev, [listing.id]: false }));
    }
  };

  const handleBuyNow = async (listing: any) => {
    if (!buyerAddress || !isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsBuying(prev => ({ ...prev, [listing.id]: true }));
    setErrorMsg(null);

    // Simulation of balance check (In real app, fetch balance from chain)
    const mockBalance = 50.0;
    const price = listing.min_bid * 1.5;

    setTimeout(() => {
      if (mockBalance < price) {
        setErrorMsg(`Insufficient balance. You need ${price} APT but only have ${mockBalance} APT.`);
        setIsBuying(prev => ({ ...prev, [listing.id]: false }));
        return;
      }

      setApprovingListing(listing);
    }, 800);
  };

  const confirmApproval = async () => {
    const listing = approvingListing;
    setApprovingListing({ ...listing, status: 'approving' });

    try {
      // ACTUAL PETRA WALLET CALL - Format for Adapter v7
      const payload = {
        data: {
          function: "0x1::aptos_account::transfer",
          functionArguments: [listing.farmer, Math.floor(listing.min_bid * 1.5 * 100000000).toString()]
        }
      };

      console.log('Sending transaction to Petra...', payload);
      const response = await signAndSubmitTransaction(payload);
      console.log('Petra Response:', response);

      alert(`Transaction Successful! Hash: ${response.hash}. Purchased ${listing.crop_type} via Petra.`);
      setApprovingListing(null);
    } catch (error) {
      console.error('Petra Approval Error:', error);
      alert('Transaction rejected or failed in Petra wallet. Details checked in console.');
      setApprovingListing(null);
    } finally {
      setIsBuying(prev => ({ ...prev, [listing.id]: false }));
    }
  };

  const openWhatsApp = (contact: string | undefined, farmer: string, crop: string) => {
    const phone = contact || "919876543210";
    const message = encodeURIComponent(`Hi, I'm interested in your ${crop} listed on AgriConnect. (Farmer: ${farmer})`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  if (!isConnected) {
    return (
      <div style={{ padding: '8rem 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: '900', color: 'var(--foreground)' }}>Access Denied</h2>
        <p style={{ color: '#64748b', fontSize: '1.2rem', marginTop: '1rem' }}>Please connect your wallet to view the live marketplace.</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', minHeight: '92vh', padding: '2rem 0' }}>
      {/* Full Screen Background Image */}
      <div
        className="full-screen-bg"
        style={{
          backgroundImage: `url(${simpleMarketplaceBg})`,
          opacity: 0.7
        }}
      />

      {/* Glass Overlay of image */}
      <div className="glass-overlay" style={{ opacity: 0.35 }} />

      <div style={{ position: 'relative', zIndex: 1, padding: '0 2rem' }}>
        {/* Header Area */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '0.5rem', letterSpacing: '-1.5px' }}>Global Marketplace</h2>
            <p style={{ color: '#334155', fontSize: '1.2rem', fontWeight: '600' }}>Direct-to-consumer premium agricultural assets.</p>
          </div>

          <div style={{ position: 'relative', width: '100%', maxWidth: '450px' }}>
            <Search style={{ position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={24} />
            <input
              type="text"
              placeholder="Search premium crops..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '4rem', borderRadius: '24px', height: '64px', fontSize: '1.1rem', background: 'rgba(255,255,255,0.9)' }}
            />
          </div>
        </div>

        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'rgba(255, 241, 242, 0.9)',
              color: '#be123c',
              padding: '1.5rem 2rem',
              borderRadius: '24px',
              marginBottom: '3rem',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              border: '1px solid #fda4af',
              backdropFilter: 'blur(10px)'
            }}
          >
            <AlertCircle size={28} />
            <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{errorMsg}</span>
          </motion.div>
        )}

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '3rem' }}
          >
            {filteredListings.map((listing) => (
              <motion.div
                layout
                key={listing.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -12 }}
                className="glass"
                style={{
                  borderRadius: '40px',
                  overflow: 'hidden',
                  background: 'rgba(255,255,255,0.85)',
                  border: '1px solid rgba(255,255,255,0.5)',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '1.25rem'
                }}
              >
                <div style={{
                  height: '280px',
                  borderRadius: '30px',
                  overflow: 'hidden',
                  position: 'relative',
                  background: `url(${listing.image_uri}) center/cover`,
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    left: '1.5rem',
                    background: 'rgba(255,255,255,0.95)',
                    padding: '8px 16px',
                    borderRadius: '100px',
                    fontSize: '0.9rem',
                    fontWeight: '800',
                    color: 'var(--primary-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '50%' }} />
                    LIVE AUCTION
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '1.5rem',
                    background: 'var(--accent)',
                    padding: '8px 16px',
                    borderRadius: '100px',
                    fontSize: '0.9rem',
                    fontWeight: '800',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}>
                    <Star size={16} fill="white" />
                    {listing.quality}
                  </div>
                </div>

                <div style={{ padding: '2rem 1rem 1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '2rem', fontWeight: '900', letterSpacing: '-0.8px', color: '#1e293b' }}>{listing.crop_type}</h3>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>Top Bid</div>
                      <div style={{ fontSize: '1.75rem', fontWeight: '900', color: 'var(--primary-dark)' }}>{listing.highest_bid} APT</div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#334155', fontSize: '1.1rem', fontWeight: '700' }}>
                      <Scale size={20} color="var(--primary)" />
                      <span>{listing.quantity} kg</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#334155', fontSize: '1.1rem', fontWeight: '700' }}>
                      <Tag size={20} color="var(--secondary)" />
                      <span>Min: {listing.min_bid} APT</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#64748b', fontSize: '0.95rem', gridColumn: 'span 2', fontWeight: '600' }}>
                      <User size={20} color="#94a3b8" />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>Farmer: {String(listing.farmer).slice(0, 16)}...</span>
                    </div>
                  </div>

                  {/* Actions Grid */}
                  <div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                    <div style={{ gridColumn: 'span 2', position: 'relative', marginBottom: '0.75rem' }}>
                      <input
                        type="number"
                        value={bidAmounts[listing.id] || ''}
                        onChange={(e) => handleBidChange(listing.id, parseFloat(e.target.value) || 0)}
                        placeholder={`Enter bid > ${listing.highest_bid} APT`}
                        style={{ paddingRight: '120px', height: '64px', borderRadius: '20px', fontSize: '1rem', background: 'white' }}
                      />
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handlePlaceBid(listing)}
                        disabled={!bidAmounts[listing.id] || bidAmounts[listing.id] <= listing.highest_bid || isBidding[listing.id]}
                        style={{
                          position: 'absolute',
                          right: '8px',
                          top: '8px',
                          bottom: '8px',
                          padding: '0 1.5rem',
                          background: 'var(--foreground)',
                          color: 'white',
                          borderRadius: '16px',
                          fontSize: '1rem',
                          fontWeight: '800'
                        }}
                      >
                        {isBidding[listing.id] ? '...' : 'Place Bid'}
                      </motion.button>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleBuyNow(listing)}
                      disabled={isBuying[listing.id]}
                      style={{
                        padding: '1.25rem',
                        background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                        color: 'white',
                        border: 'none',
                        borderRadius: '20px',
                        fontWeight: '900',
                        fontSize: '1.1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        boxShadow: '0 8px 20px rgba(16, 185, 129, 0.3)'
                      }}
                    >
                      <Zap size={20} fill="white" />
                      {isBuying[listing.id] ? 'Confirming...' : 'Buy Now'}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openWhatsApp(listing.farmer_contact, String(listing.farmer), listing.crop_type)}
                      style={{
                        padding: '1.25rem',
                        background: '#25D366',
                        color: 'white',
                        border: 'none',
                        borderRadius: '20px',
                        fontWeight: '900',
                        fontSize: '1.1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        boxShadow: '0 8px 20px rgba(37, 211, 102, 0.3)'
                      }}
                    >
                      <MessageCircle size={20} fill="white" />
                      Contact
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Approval Modal - TRULY TRIGGERING PETRA */}
      <AnimatePresence>
        {approvingListing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2000,
              padding: '2rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              style={{
                background: 'white',
                padding: '4rem 3rem',
                borderRadius: '48px',
                maxWidth: '550px',
                width: '100%',
                textAlign: 'center',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
              }}
            >
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '100px', height: '100px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2.5rem', color: 'var(--primary)' }}>
                <ShieldCheck size={50} />
              </div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '1.5rem', letterSpacing: '-1px' }}>Sign Transaction</h3>
              <p style={{ color: '#475569', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '3rem' }}>
                You are about to purchase <b>{approvingListing.crop_type}</b> for <b>{(approvingListing.min_bid * 1.5).toFixed(2)} APT</b>.<br />
                Please approve the request in your <b>Petra Wallet extension</b>.
              </p>

              <div style={{ display: 'flex', gap: '2rem' }}>
                <button
                  onClick={() => {
                    setApprovingListing(null);
                    setIsBuying(prev => ({ ...prev, [approvingListing.id]: false }));
                  }}
                  style={{ flex: 1, padding: '1.5rem', borderRadius: '24px', background: '#f8fafc', color: '#64748b', border: '1px solid #e2e8f0', fontWeight: '800', fontSize: '1.1rem' }}
                >
                  Reject
                </button>
                <button
                  onClick={confirmApproval}
                  disabled={approvingListing.status === 'approving'}
                  style={{
                    flex: 1,
                    padding: '1.5rem',
                    borderRadius: '24px',
                    background: 'var(--foreground)',
                    color: 'white',
                    border: 'none',
                    fontWeight: '800',
                    fontSize: '1.1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                  }}
                >
                  {approvingListing.status === 'approving' ? (
                    <>
                      <Loader2 className="animate-spin" size={24} />
                      Waiting...
                    </>
                  ) : (
                    <>
                      Approve & Pay
                      <ExternalLink size={20} />
                    </>
                  )}
                </button>
              </div>
              <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#94a3b8', fontWeight: '600' }}>
                SECURED BY APTOS NETWORK
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BuyerMarketplace;