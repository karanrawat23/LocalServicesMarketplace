import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div className="brand-icon" style={{ width: '32px', height: '32px' }}>
                <Sparkles size={18} />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>Local Services &amp; Marketplace</span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '16px' }}>
              A hyper-local modular platform unifying verified neighborhood service providers, peer-to-peer buy &amp; sell marketplace, and student/bachelor rental accommodations.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', background: '#1e293b', borderRadius: '6px', fontSize: '0.8rem', color: '#38bdf8' }}>
              <ShieldCheck size={14} /> 5 Roles Supported: Customer, Provider, Seller, Owner, Admin
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><Link to="/services?cat=electrician" className="footer-link">Electricians</Link></li>
              <li><Link to="/services?cat=plumber" className="footer-link">Plumbing Services</Link></li>
              <li><Link to="/services?cat=mechanic" className="footer-link">Two &amp; Four Wheeler Mechanics</Link></li>
              <li><Link to="/services?cat=tutor" className="footer-link">Tutors &amp; Trainers</Link></li>
              <li><Link to="/services?cat=cleaning" className="footer-link">Deep Home Cleaning</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Marketplace &amp; Housing</h4>
            <ul className="footer-links">
              <li><Link to="/marketplace" className="footer-link">Browse Products</Link></li>
              <li><Link to="/marketplace" className="footer-link">Sell an Item</Link></li>
              <li><Link to="/rentals" className="footer-link">Men &amp; Women PGs</Link></li>
              <li><Link to="/rentals" className="footer-link">1BHK &amp; Studio Rooms</Link></li>
              <li><Link to="/rentals" className="footer-link">List Rental Property</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Platform &amp; Tech</h4>
            <ul className="footer-links">
              <li><span className="footer-link" style={{ color: '#64748b' }}>React + Vite Frontend</span></li>
              <li><span className="footer-link" style={{ color: '#64748b' }}>Spring Boot + Java 22</span></li>
              <li><span className="footer-link" style={{ color: '#64748b' }}>MySQL &amp; Spring Data JPA</span></li>
              <li><span className="footer-link" style={{ color: '#64748b' }}>Stateless JWT Security</span></li>
              <li><Link to="/login" className="footer-link">Staff &amp; Admin Sign In</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} Local Services &amp; Marketplace Platform. Final Year College Project.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Built with Spring Boot &amp; React
          </div>
        </div>
      </div>
    </footer>
  );
}
