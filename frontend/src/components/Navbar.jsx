import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Store } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav style={{ padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-card)', borderBottom: '1px solid var(--glass-border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Store size={24} color="var(--accent)" />
        <h2 style={{ fontSize: '1.25rem', background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          RateIt
        </h2>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {user && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '2px' }}>
              <span style={{ fontSize: '0.9rem', color: '#f8fafc', fontWeight: '600' }}>{user.name}</span>
              <span style={{ fontSize: '0.7rem', background: 'var(--glass)', padding: '2px 6px', borderRadius: '4px', color: 'var(--text-muted)' }}>
                {user.role}
              </span>
            </div>
            
            <Link 
              to="/profile" 
              style={{ 
                textDecoration: 'none', 
                background: 'var(--glass)', 
                padding: '10px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                border: '1px solid var(--glass-border)',
                transition: 'all 0.3s'
              }}
              className="profile-btn"
            >
              <UserIcon size={20} color="var(--accent)" />
            </Link>

            <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>

            <button 
              onClick={logout}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: '#ef4444', fontSize: '0.9rem', padding: '8px', fontWeight: '600' }}
            >
              <LogOut size={18} />
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
