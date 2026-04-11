import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Star, MessageSquare } from 'lucide-react';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStores();
  }, [search]);

  const fetchStores = async () => {
    const res = await axios.get(`http://localhost:5000/api/user/stores?search=${search}`);
    setStores(res.data.data.stores);
    setLoading(false);
  };

  const submitRating = async (storeId, rating) => {
    try {
      await axios.post('http://localhost:5000/api/user/rate', { storeId, rating });
      fetchStores(); // Refresh
    } catch (err) {
      alert('Error submitting rating');
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1>Explore Stores</h1>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '12px' }} />
          <input 
            className="input-field" 
            placeholder="Search name or address..." 
            style={{ paddingLeft: '40px' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {stores.map((store, index) => (
          <motion.div 
            key={store.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            className="glass-card"
            style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <h3 style={{ fontSize: '1.25rem' }}>{store.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--warning)', fontWeight: 'bold' }}>
                <Star size={16} fill="var(--warning)" />
                {store.averageRating ? Number(store.averageRating).toFixed(1) : '0.0'}
              </div>
            </div>
            
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', flexGrow: 1 }}>{store.address}</p>
            
            <div style={{ padding: '1rem', background: 'var(--glass)', borderRadius: '12px' }}>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                {store.userRating ? 'Your Rating' : 'Rate this store'}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => submitRating(store.id, num)}
                    style={{ 
                      background: store.userRating === num ? 'var(--primary-gradient)' : 'rgba(255,255,255,0.05)',
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: store.userRating === num ? 'white' : 'var(--text-muted)',
                      border: store.userRating === num ? 'none' : '1px solid var(--glass-border)'
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default UserDashboard;
