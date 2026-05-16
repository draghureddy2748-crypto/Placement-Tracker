import React from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../utils/auth';
import { User, Mail, LogOut, ShieldCheck } from 'lucide-react';

const Profile = () => {
  const user = auth.getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.logout();
    navigate('/login');
  };

  return (
    <div>
      <h1 className="page-title">Profile</h1>
      <p className="page-subtitle">Manage your account settings</p>

      <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--primary-light)', 
            color: 'var(--primary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: '3rem',
            fontWeight: 700,
            marginBottom: '1rem'
          }}>
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user?.name || 'User'}</h2>
          <span className="badge badge-success mt-2" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
            <ShieldCheck size={14} /> Active Student
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <User size={20} color="var(--text-secondary)" />
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Full Name</p>
              <p style={{ fontWeight: 500 }}>{user?.name || 'Not provided'}</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <Mail size={20} color="var(--text-secondary)" />
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Email Address</p>
              <p style={{ fontWeight: 500 }}>{user?.email || 'Not provided'}</p>
            </div>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="btn"
          style={{ width: '100%', backgroundColor: 'var(--danger-bg)', color: 'var(--danger)', border: 'none' }}
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Profile;
