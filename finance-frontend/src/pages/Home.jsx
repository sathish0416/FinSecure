import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Activity, Key } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <nav style={{ padding: '24px 32px' }}>
        <h2 className="text-gradient-primary">FinSecure</h2>
      </nav>

      <main className="container animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 24px' }}>
        <div style={{ maxWidth: '800px' }}>
          <div style={{ display: 'inline-flex', padding: '6px 12px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, marginBottom: '24px' }}>
            Enterprise Grade Engine
          </div>
          <h1 style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '24px' }}>
            Data Processing & <br/>
            <span className="text-gradient-primary">Access Control</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '40px', maxWidth: '600px' }}>
            Role-based financial ecosystem offering tailored views natively adapted for Administrators, Analysts, and Viewers.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '60px' }}>
            <Link to="/login" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Access Dashboard <ArrowRight size={20} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            <div className="glass-card">
              <ShieldCheck className="text-success" size={32} style={{marginBottom: '12px'}} />
              <h3 style={{marginBottom: '8px', fontSize: '1.1rem'}}>RBAC Security</h3>
              <p className="text-secondary" style={{fontSize: '0.9rem'}}>Strict isolation logic ensuring data is only visible to explicitly permitted users.</p>
            </div>
            <div className="glass-card">
              <Activity className="text-accent-primary" size={32} style={{marginBottom: '12px'}} />
              <h3 style={{marginBottom: '8px', fontSize: '1.1rem'}}>Live Aggregation</h3>
              <p className="text-secondary" style={{fontSize: '0.9rem'}}>Instantly calculate income, expenses, and category metrics gracefully.</p>
            </div>
            <div className="glass-card">
              <Key style={{color: '#a855f7', marginBottom: '12px'}} size={32} />
              <h3 style={{marginBottom: '8px', fontSize: '1.1rem'}}>JWT Authentication</h3>
              <p className="text-secondary" style={{fontSize: '0.9rem'}}>Stateless encrypted tokens for blazingly fast edge authorization.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
