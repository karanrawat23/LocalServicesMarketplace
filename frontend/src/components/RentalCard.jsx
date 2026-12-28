import React from 'react';
import { Home, MapPin, Check, Phone, CalendarCheck, ShieldCheck } from 'lucide-react';

export default function RentalCard({ rental, onBookVisit, onContactOwner }) {
  return (
    <div className="card card-hover" style={{ height: '100%', justifyContent: 'space-between' }}>
      <div>
        {/* Cover Image */}
        <div style={{ position: 'relative', width: '100%', height: '190px', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
          <img 
            src={rental.imageUrl} 
            alt={rental.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            loading="lazy"
          />
          <span 
            className="badge badge-primary" 
            style={{ position: 'absolute', top: '10px', left: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            {rental.type}
          </span>
          <span 
            className="badge badge-success"
            style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(15, 23, 42, 0.85)', color: '#ffffff' }}
          >
            {rental.sharing}
          </span>
        </div>

        {/* Content */}
        <div style={{ padding: '18px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            <MapPin size={14} color="var(--primary)" />
            <span>{rental.locality}, {rental.city}</span>
          </div>

          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--secondary)', lineHeight: '1.4', marginBottom: '8px' }}>
            {rental.title}
          </h3>

          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: '1.45', marginBottom: '14px' }}>
            {rental.description}
          </p>

          {/* Amenities Pills */}
          <div style={{ marginBottom: '14px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--secondary)', display: 'block', marginBottom: '6px' }}>
              Highlights &amp; Amenities:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {rental.amenities && rental.amenities.slice(0, 4).map((item, idx) => (
                <span 
                  key={idx} 
                  style={{ 
                    fontSize: '0.74rem', 
                    background: '#f1f5f9', 
                    color: 'var(--text-main)', 
                    padding: '3px 8px', 
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <Check size={11} color="var(--accent)" />
                  {item}
                </span>
              ))}
              {rental.amenities && rental.amenities.length > 4 && (
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', alignSelf: 'center' }}>
                  +{rental.amenities.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Owner details */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px dashed var(--border-color)', paddingTop: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={14} color="var(--accent)" />
              <span>Owner: <strong>{rental.ownerName}</strong></span>
            </div>
            {rental.deposit && (
              <span>Deposit: ₹{rental.deposit.toLocaleString()}</span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Pricing & CTA */}
      <div style={{ 
        padding: '14px 20px', 
        backgroundColor: '#f8fafc', 
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block' }}>Monthly Rent</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '3px' }}>
            <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)' }}>
              ₹{rental.rent.toLocaleString()}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/mo</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            type="button" 
            className="btn btn-outline btn-sm"
            onClick={() => onContactOwner && onContactOwner(rental)}
            title="Call Owner"
          >
            <Phone size={14} />
          </button>
          <button 
            type="button" 
            className="btn btn-primary btn-sm"
            onClick={() => onBookVisit && onBookVisit(rental)}
          >
            <CalendarCheck size={14} />
            <span>Visit / Book</span>
          </button>
        </div>
      </div>
    </div>
  );
}
