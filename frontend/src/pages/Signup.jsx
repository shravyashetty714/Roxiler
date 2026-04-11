import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
  });
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{ padding: '2.5rem', width: '100%', maxWidth: '450px' }}
      >
        <h1 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Join Us</h1>
        <p style={{ marginBottom: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>Create an account to start rating stores</p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem' }}>Full Name</label>
            <input 
              name="name"
              type="text" 
              className="input-field" 
              value={formData.name}
              onChange={handleChange}
              placeholder="Min 20 characters"
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem' }}>Email</label>
            <input 
              name="email"
              type="email" 
              className="input-field" 
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem' }}>Address</label>
            <textarea 
              name="address"
              className="input-field" 
              rows="2"
              style={{ resize: 'none' }}
              value={formData.address}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem' }}>Password</label>
            <input 
              name="password"
              type="password" 
              className="input-field" 
              value={formData.password}
              onChange={handleChange}
              placeholder="8-16 chars, 1 Upper, 1 Special"
              required
            />
          </div>
          
          {error && <p style={{ color: 'var(--error)', fontSize: '0.875rem' }}>{error}</p>}
          
          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
            Register
          </button>
        </form>
        
        <p style={{ marginTop: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login" style={{ color: '#6366f1', textDecoration: 'none' }}>Log In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
