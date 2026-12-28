import React, { useState } from 'react';
import { X, CheckCircle, Calendar, Phone, MapPin, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function BookingModal({ isOpen, onClose, targetItem, type = 'service' }) {
  const { user } = useAuth();
  const [customerName, setCustomerName] = useState(user?.fullName || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [bookingDate, setBookingDate] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  if (!isOpen || !targetItem) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const generatedId = 'BK-' + Math.floor(100000 + Math.random() * 900000);
    setBookingId(generatedId);
    setIsSubmitted(true);
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  const titles = {
    service: 'Book Service Appointment',
    product: 'Buy / Inquire Marketplace Product',
    rental: 'Schedule PG / Rental Visit'
  };

  return (
    <div className="modal-overlay" onClick={handleResetAndClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)' }}>
            {titles[type] || 'Booking Details'}
          </h3>
          <button type="button" className="close-btn" onClick={handleResetAndClose}>
            <X size={20} />
          </button>
        </div>

        {isSubmitted ? (
          <div style={{ textAlign: 'center', padding: '24px 8px' }}>
            <div style={{ 
              width: '56px', 
              height: '56px', 
              borderRadius: '50%', 
              background: 'var(--accent-light)', 
              color: 'var(--accent)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              margin: '0 auto 16px'
            }}>
              <CheckCircle size={32} />
            </div>

            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--secondary)', marginBottom: '8px' }}>
              Request Confirmed!
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
              Your reference code is <strong>{bookingId}</strong>.
              The {type === 'rental' ? 'property owner' : type === 'product' ? 'seller' : 'service provider'} has received your request and will contact you shortly.
            </p>

            <div style={{ background: '#f8fafc', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '14px', textAlign: 'left', fontSize: '0.85rem', marginBottom: '24px' }}>
              <div><strong>Target:</strong> {targetItem.title || targetItem.name}</div>
              <div><strong>Contact:</strong> {customerName} ({customerPhone || 'Phone provided'})</div>
              {bookingDate && <div><strong>Scheduled:</strong> {bookingDate}</div>}
              <div><strong>Status:</strong> <span className="badge badge-success">REQUEST SENT</span></div>
            </div>

            <button type="button" className="btn btn-primary btn-block" onClick={handleResetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Target Item Summary */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              background: '#f1f5f9', 
              padding: '12px 14px', 
              borderRadius: '8px', 
              marginBottom: '20px' 
            }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  {type.toUpperCase()}
                </span>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--secondary)' }}>
                  {targetItem.title || targetItem.name}
                </h4>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {targetItem.locality}, {targetItem.city || 'Bengaluru'}
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--secondary)' }}>
                  ₹{(targetItem.price || targetItem.rent || 0).toLocaleString()}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>
                  {targetItem.priceUnit ? `/${targetItem.priceUnit}` : targetItem.rent ? '/month' : 'total'}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Your Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                required 
                value={customerName} 
                onChange={(e) => setCustomerName(e.target.value)} 
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Mobile Phone Number</label>
              <input 
                type="tel" 
                className="form-input" 
                required 
                value={customerPhone} 
                onChange={(e) => setCustomerPhone(e.target.value)} 
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Date &amp; Time</label>
              <input 
                type="datetime-local" 
                className="form-input" 
                required 
                value={bookingDate} 
                onChange={(e) => setBookingDate(e.target.value)} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Delivery / Service Address</label>
              <input 
                type="text" 
                className="form-input" 
                required 
                value={address} 
                onChange={(e) => setAddress(e.target.value)} 
                placeholder="House / Flat No, Street, Landmark"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Special Instructions or Notes (Optional)</label>
              <textarea 
                className="form-textarea" 
                rows="2" 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)} 
                placeholder="Any special problem description or requirement..."
              />
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={handleResetAndClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                Confirm Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
