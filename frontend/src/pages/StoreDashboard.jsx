import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Star, Users, MapPin, Mail } from 'lucide-react';

const StoreDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStoreStats();
  }, []);

  const fetchStoreStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/store/dashboard');
      setData(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!data) return <div>No store found for this account.</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>{data.store.name}</h1>
        <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
          <MapPin size={16} /> {data.store.address}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Average Rating</div>
          <div style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            {Number(data.avgRating).toFixed(1)} <Star size={32} fill="var(--warning)" />
          </div>
          <p style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>From {data.totalRatings} user reviews</p>
        </div>
      </div>

      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <Users size={24} /> Recent Reviews
      </h2>

      <div className="glass-card" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', color: 'var(--text-muted)', borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
              <th style={{ padding: '1.25rem' }}>User</th>
              <th style={{ padding: '1.25rem' }}>Contact</th>
              <th style={{ padding: '1.25rem' }}>Rating</th>
              <th style={{ padding: '1.25rem' }}>Date</th>
            </tr>
          </thead>
          <tbody>
            {data.raters.map(rating => (
              <tr key={rating.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <td style={{ padding: '1.25rem' }}>
                  <div style={{ fontWeight: '600' }}>{rating.user.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{rating.user.address}</div>
                </td>
                <td style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                    <Mail size={14} /> {rating.user.email}
                  </div>
                </td>
                <td style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        fill={i < rating.rating ? 'var(--warning)' : 'none'} 
                        color={i < rating.rating ? 'var(--warning)' : 'rgba(255,255,255,0.1)'} 
                      />
                    ))}
                  </div>
                </td>
                <td style={{ padding: '1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  {new Date(rating.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StoreDashboard;
