import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, LayoutDashboard, Compass } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav style={{ padding: '16px 32px', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container flex-between">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Compass className="text-accent-primary" style={{color: 'var(--accent-primary)'}} />
          <h2 className="text-gradient-primary" style={{margin: 0}}>FinSecure</h2>
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span className="text-secondary" style={{fontSize: '0.9rem', fontWeight: 500}}>
            Role: <span style={{color: 'var(--accent-primary)'}}>{user.role.replace('ROLE_', '')}</span>
          </span>
          <Link to="/dashboard" style={{ textDecoration: 'none' }} className="btn btn-secondary">
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
          <button onClick={handleLogout} className="btn btn-danger" style={{padding: '8px 16px', fontSize: '0.85rem'}}>
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
