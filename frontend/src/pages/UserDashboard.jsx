import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, MessageSquare, MapPin, SlidersHorizontal, ChevronRight, Edit3 } from 'lucide-react';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeRatingId, setActiveRatingId] = useState(null); // ID of store currently being rated
  const [tempRating, setTempRating] = useState(0);

  useEffect(() => {
    fetchStores();
  }, [search]);

  const fetchStores = async () => {
    const res = await axios.get(`http://localhost:5000/api/user/stores?search=${search}`);
    setStores(res.data.data.stores);
    setLoading(false);
  };

  const submitRating = async (storeId) => {
    try {
      if (tempRating === 0) return alert('Please select a rating');
      await axios.post('http://localhost:5000/api/user/rate', { storeId, rating: tempRating });
      setActiveRatingId(null);
      setTempRating(0);
      fetchStores();
    } catch (err) {
      alert('Error submitting rating');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header & Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Find a Store</h1>
          <p style={{ color: 'var(--text-muted)' }}>Discover and rate the best local businesses</p>
        </div>
        
        <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
          <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '16px', top: '14px' }} />
          <input 
            className="input-field" 
            placeholder="Search by name or street address..." 
            style={{ paddingLeft: '48px', height: '52px', borderRadius: '12px' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '5rem' }}>Loading stores...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          {stores.map((store, index) => (
            <motion.div 
              key={store.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass-card"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}
            >
              {/* Header: Name and Avg Rating */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', maxWidth: '70%' }}>{store.name}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(245, 158, 11, 0.1)', padding: '4px 8px', borderRadius: '6px', color: 'var(--warning)', fontWeight: 'bold' }}>
                  <Star size={16} fill="var(--warning)" />
                  {store.averageRating ? Number(store.averageRating).toFixed(1) : '0.0'}
                </div>
              </div>
              
              {/* Info: Address */}
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <MapPin size={16} /> {store.address}
              </p>

              {/* Status Section */}
              <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  {store.userRating ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Your Rating:</span>
                      <div style={{ display: 'flex', gap: '2px' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} fill={i < store.userRating ? 'var(--warning)' : 'none'} color={i < store.userRating ? 'var(--warning)' : 'var(--text-muted)'} />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Not rated yet</span>
                  )}
                </div>

                <button 
                  onClick={() => {
                    setActiveRatingId(activeRatingId === store.id ? null : store.id);
                    setTempRating(store.userRating || 0);
                  }}
                  hidden={activeRatingId === store.id}
                  style={{ 
                    background: 'var(--glass)', 
                    color: 'white', 
                    fontSize: '0.85rem', 
                    padding: '8px 16px', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: '1px solid var(--glass-border)'
                  }}
                >
                  {store.userRating ? <Edit3 size={14} /> : <Star size={14} />}
                  {store.userRating ? 'Modify Rating' : 'Submit Rating'}
                </button>
              </div>

              {/* Expandable Rating Area */}
              <AnimatePresence>
                {activeRatingId === store.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden', marginTop: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}
                  >
                    <p style={{ textAlign: 'center', fontSize: '0.85rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>
                      How was your experience?
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          onMouseEnter={() => setTempRating(num)}
                          onMouseLeave={() => setTempRating(tempRating)}
                          onClick={() => setTempRating(num)}
                          style={{ 
                            background: 'transparent',
                            transform: tempRating >= num ? 'scale(1.2)' : 'scale(1)',
                            transition: 'all 0.2s'
                          }}
                        >
                          <Star 
                            size={32} 
                            fill={tempRating >= num ? 'var(--warning)' : 'none'} 
                            color={tempRating >= num ? 'var(--warning)' : 'var(--glass-border)'} 
                          />
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        onClick={() => submitRating(store.id)} 
                        className="btn-primary" 
                        style={{ flex: 2, padding: '10px', fontSize: '0.9rem' }}
                      >
                        Confirm
                      </button>
                      <button 
                         onClick={() => setActiveRatingId(null)}
                         style={{ flex: 1, background: 'transparent', color: 'var(--text-muted)', fontSize: '0.9rem' }}
                      >
                        Cancel
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
