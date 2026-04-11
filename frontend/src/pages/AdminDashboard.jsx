import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Store, Star, Plus, Search, Filter } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalStores: 0, totalRatings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [activeTab, setActiveTab] = useState('users'); // 'users' or 'stores'
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [userFilters, setUserFilters] = useState({ name: '', email: '', role: '', sortBy: 'name', sortOrder: 'ASC' });
  const [storeFilters, setStoreFilters] = useState({ name: '', email: '', sortBy: 'name', sortOrder: 'ASC' });

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchStats = async () => {
    const res = await axios.get('http://localhost:5000/api/admin/stats');
    setStats(res.data.data);
  };

  const fetchUsers = async () => {
    const query = new URLSearchParams(userFilters).toString();
    const res = await axios.get(`http://localhost:5000/api/admin/users?${query}`);
    setUsers(res.data.data.users);
  };

  const fetchStores = async () => {
    const query = new URLSearchParams(storeFilters).toString();
    const res = await axios.get(`http://localhost:5000/api/admin/stores?${query}`);
    setStores(res.data.data.stores);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, [userFilters]);

  useEffect(() => {
    fetchStores();
  }, [storeFilters]);

  const handleSort = (type, field) => {
    if (type === 'user') {
      const order = userFilters.sortBy === field && userFilters.sortOrder === 'ASC' ? 'DESC' : 'ASC';
      setUserFilters({ ...userFilters, sortBy: field, sortOrder: order });
    } else {
      const order = storeFilters.sortBy === field && storeFilters.sortOrder === 'ASC' ? 'DESC' : 'ASC';
      setStoreFilters({ ...storeFilters, sortBy: field, sortOrder: order });
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px' }}>
            <Users color="#6366f1" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Users</p>
            <h3 style={{ fontSize: '1.5rem' }}>{stats.totalUsers}</h3>
          </div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(168, 85, 247, 0.1)', borderRadius: '12px' }}>
            <Store color="#a855f7" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Stores</p>
            <h3 style={{ fontSize: '1.5rem' }}>{stats.totalStores}</h3>
          </div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
            <Star color="#10b981" />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Ratings</p>
            <h3 style={{ fontSize: '1.5rem' }}>{stats.totalRatings}</h3>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          className={activeTab === 'users' ? 'btn-primary' : ''} 
          style={{ background: activeTab === 'users' ? '' : 'var(--bg-card)', padding: '0.5rem 1.5rem', borderRadius: '8px' }}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={activeTab === 'stores' ? 'btn-primary' : ''} 
          style={{ background: activeTab === 'stores' ? '' : 'var(--bg-card)', padding: '0.5rem 1.5rem', borderRadius: '8px' }}
          onClick={() => setActiveTab('stores')}
        >
          Stores
        </button>
      </div>

      {/* Content Area */}
      <div className="glass-card" style={{ padding: '2rem' }}>
        {activeTab === 'users' ? (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <input 
                  className="input-field" 
                  placeholder="Search by name..." 
                  style={{ maxWidth: '200px' }}
                  onChange={(e) => setUserFilters({ ...userFilters, name: e.target.value })}
                />
                <select 
                  className="input-field" 
                  style={{ maxWidth: '150px' }}
                  onChange={(e) => setUserFilters({ ...userFilters, role: e.target.value })}
                >
                  <option value="">All Roles</option>
                  <option value="Admin">Admin</option>
                  <option value="Normal">Normal</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={18} /> Add User
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--text-muted)', borderBottom: '1px solid var(--glass-border)' }}>
                  <th style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => handleSort('user', 'name')}>Name</th>
                  <th style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => handleSort('user', 'email')}>Email</th>
                  <th style={{ padding: '1rem' }}>Address</th>
                  <th style={{ padding: '1rem' }}>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <td style={{ padding: '1rem' }}>
                      {u.name}
                      {u.role === 'Owner' && u.managedStore?.ratings?.[0]?.avgRating && (
                        <div style={{ fontSize: '0.75rem', color: 'var(--warning)' }}>
                          Rating: {Number(u.managedStore.ratings[0].avgRating).toFixed(1)} ★
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '1rem' }}>{u.email}</td>
                    <td style={{ padding: '1rem', fontSize: '0.85rem', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.address}</td>
                    <td style={{ padding: '1rem' }}>
                       <span style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px' }}>
                          {u.role}
                       </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
              <input 
                className="input-field" 
                placeholder="Search stores..." 
                style={{ maxWidth: '300px' }}
                onChange={(e) => setStoreFilters({ ...storeFilters, name: e.target.value })}
              />
              <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Plus size={18} /> Add Store
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--text-muted)', borderBottom: '1px solid var(--glass-border)' }}>
                  <th style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => handleSort('store', 'name')}>Name</th>
                  <th style={{ padding: '1rem', cursor: 'pointer' }} onClick={() => handleSort('store', 'email')}>Email</th>
                  <th style={{ padding: '1rem' }}>Address</th>
                  <th style={{ padding: '1rem' }}>Rating</th>
                </tr>
              </thead>
              <tbody>
                {stores.map(s => (
                  <tr key={s.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <td style={{ padding: '1rem' }}>{s.name}</td>
                    <td style={{ padding: '1rem' }}>{s.email}</td>
                    <td style={{ padding: '1rem', fontSize: '0.85rem' }}>{s.address}</td>
                    <td style={{ padding: '1rem', color: 'var(--warning)' }}>
                      {s.averageRating ? Number(s.averageRating).toFixed(1) : 'No ratings'} ★
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
