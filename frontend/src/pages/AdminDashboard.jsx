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
  
  // Modal States
  const [showUserModal, setShowUserModal] = useState(false);
  const [showStoreModal, setShowStoreModal] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', address: '', role: 'Normal' });
  const [storeData, setStoreData] = useState({ name: '', email: '', address: '', ownerId: '' });

  // Filters
  const [userFilters, setUserFilters] = useState({ name: '', email: '', role: '', sortBy: 'name', sortOrder: 'ASC' });
  const [storeFilters, setStoreFilters] = useState({ name: '', email: '', sortBy: 'name', sortOrder: 'ASC' });

  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/stats');
      setStats(res.data.data);
    } catch (err) {}
  };

  const fetchUsers = async () => {
    try {
      const query = new URLSearchParams(userFilters).toString();
      const res = await axios.get(`http://localhost:5000/api/admin/users?${query}`);
      setUsers(res.data.data.users);
    } catch (err) {}
  };

  const fetchStores = async () => {
    try {
      const query = new URLSearchParams(storeFilters).toString();
      const res = await axios.get(`http://localhost:5000/api/admin/stores?${query}`);
      setStores(res.data.data.stores);
      setLoading(false);
    } catch (err) {}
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

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/add-user', formData);
      setShowUserModal(false);
      setFormData({ name: '', email: '', password: '', address: '', role: 'Normal' });
      setError('');
      fetchUsers();
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add user');
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/admin/add-store', storeData);
      setShowStoreModal(false);
      setStoreData({ name: '', email: '', address: '', ownerId: '' });
      setError('');
      fetchStores();
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add store');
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
              <button onClick={() => setShowUserModal(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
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
              <button onClick={() => setShowStoreModal(true)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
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

      {/* Add User Modal */}
      {showUserModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ padding: '2rem', width: '100%', maxWidth: '500px' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Create New User</h2>
            <form onSubmit={handleAddUser} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input className="input-field" placeholder="Full Name (20-60 chars)" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
              <input className="input-field" type="email" placeholder="Email Address" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
              <input className="input-field" type="password" placeholder="Password (8-16 chars, 1 Upper, 1 Special)" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
              <textarea className="input-field" placeholder="Address (Max 400 chars)" value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} required rows="2" />
              <select className="input-field" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                <option value="Normal">Normal User</option>
                <option value="Admin">System Admin</option>
                <option value="Owner">Store Owner</option>
              </select>
              {error && <p style={{ color: 'var(--error)', fontSize: '0.8rem' }}>{error}</p>}
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Add User</button>
                <button type="button" onClick={() => setShowUserModal(false)} style={{ flex: 1, background: 'var(--glass)', borderRadius: '8px', color: 'white' }}>Cancel</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Add Store Modal */}
      {showStoreModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100, padding: '1rem' }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ padding: '2rem', width: '100%', maxWidth: '500px' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Register Store</h2>
            <form onSubmit={handleAddStore} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input className="input-field" placeholder="Store Name (20-60 chars)" value={storeData.name} onChange={e => setStoreData({ ...storeData, name: e.target.value })} required />
              <input className="input-field" type="email" placeholder="Store Email" value={storeData.email} onChange={e => setStoreData({ ...storeData, email: e.target.value })} required />
              <textarea className="input-field" placeholder="Store Address (Max 400 chars)" value={storeData.address} onChange={e => setStoreData({ ...storeData, address: e.target.value })} required rows="2" />
              <select className="input-field" value={storeData.ownerId} onChange={e => setStoreData({ ...storeData, ownerId: e.target.value })} required>
                <option value="">Select Owner (Optional)</option>
                {users.filter(u => u.role === 'Owner').map(u => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
              {error && <p style={{ color: 'var(--error)', fontSize: '0.8rem' }}>{error}</p>}
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Add Store</button>
                <button type="button" onClick={() => setShowStoreModal(false)} style={{ flex: 1, background: 'var(--glass)', borderRadius: '8px', color: 'white' }}>Cancel</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
