import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Wrench, 
  ShoppingBag, 
  Home, 
  LogIn, 
  UserPlus, 
  LogOut, 
  User, 
  Menu, 
  X,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        {/* Brand */}
        <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <span>Local</span>Market
            <span style={{ fontSize: '0.7rem', color: 'var(--primary)', marginLeft: '6px', fontWeight: 'normal' }}>
              Services • Shop • Rentals
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="nav-links" style={{ display: 'flex' }}>
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            <Home size={16} /> Home
          </NavLink>
          <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Wrench size={16} /> Services
          </NavLink>
          <NavLink to="/marketplace" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <ShoppingBag size={16} /> Marketplace
          </NavLink>
          <NavLink to="/rentals" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Home size={16} /> PG &amp; Rentals
          </NavLink>
        </nav>

        {/* User Actions */}
        <div className="nav-actions">
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: '#f1f5f9', borderRadius: '8px' }}>
                <User size={16} color="var(--primary)" />
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{user?.fullName || 'User'}</span>
                <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>{user?.role || 'CUSTOMER'}</span>
              </div>
              <button onClick={handleLogout} className="btn btn-outline btn-sm" title="Sign Out">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Link to="/login" className="btn btn-outline btn-sm">
                <LogIn size={16} />
                <span>Sign In</span>
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                <UserPlus size={16} />
                <span>Register</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
