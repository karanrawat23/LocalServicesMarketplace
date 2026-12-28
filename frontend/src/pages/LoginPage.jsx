import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Key, Mail, AlertCircle, ShieldCheck, UserCheck } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  // Quick fill helper for college viva / demonstration
  const handleDemoFill = (roleEmail, rolePass) => {
    setEmail(roleEmail);
    setPassword(rolePass);
  };

  return (
    <div className="container" style={{ paddingTop: '48px', paddingBottom: '64px', maxWidth: '480px' }}>
      <div className="card" style={{ padding: '32px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '12px', 
            background: 'var(--primary-light)', 
            color: 'var(--primary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 12px' 
          }}>
            <LogIn size={24} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--secondary)' }}>
            Welcome Back
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '4px' }}>
            Sign in to access your bookings, services, and neighborhood listings
          </p>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="email" 
                className="form-input" 
                placeholder="name@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
            </div>
            <input 
              type="password" 
              className="form-input" 
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-block" 
            style={{ marginTop: '20px', height: '44px' }}
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Fast-Fill Box for College Viva */}
        <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--border-color)', fontSize: '0.82rem' }}>
          <span style={{ fontWeight: 700, color: 'var(--secondary)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <UserCheck size={14} color="var(--primary)" /> Demo Account Presets (For Viva/Evaluation):
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              style={{ fontSize: '0.72rem', padding: '4px 6px' }}
              onClick={() => handleDemoFill('customer@localmarket.com', 'Customer@123')}
            >
              Customer
            </button>
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              style={{ fontSize: '0.72rem', padding: '4px 6px' }}
              onClick={() => handleDemoFill('provider@localmarket.com', 'Provider@123')}
            >
              Service Provider
            </button>
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              style={{ fontSize: '0.72rem', padding: '4px 6px' }}
              onClick={() => handleDemoFill('seller@localmarket.com', 'Seller@123')}
            >
              Seller
            </button>
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              style={{ fontSize: '0.72rem', padding: '4px 6px' }}
              onClick={() => handleDemoFill('owner@localmarket.com', 'Owner@123')}
            >
              Property Owner
            </button>
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              style={{ fontSize: '0.72rem', padding: '4px 6px', gridColumn: 'span 2' }}
              onClick={() => handleDemoFill('admin@localmarket.com', 'Admin@123')}
            >
              Platform Administrator
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
