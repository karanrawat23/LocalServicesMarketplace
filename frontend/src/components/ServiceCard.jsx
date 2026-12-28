import React from 'react';
import { Star, MapPin, CheckCircle, Clock, Phone, Calendar } from 'lucide-react';

export default function ServiceCard({ service, onBook, onContact }) {
  const initials = service.name ? service.name.split(' ').map(n => n[0]).join('').slice(0, 2) : 'SP';

  return (
    <div className="card card-hover" style={{ height: '100%', justifyContent: 'space-between' }}>
      <div style={{ padding: '20px' }}>
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ 
              width: '46px', 
              height: '46px', 
              borderRadius: '50%', 
              backgroundColor: '#e0e7ff', 
              color: '#3730a3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '1.05rem',
              flexShrink: 0
            }}>
              {initials}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--secondary)' }}>
                  {service.name}
                </h3>
                {service.verified && (
                  <CheckCircle size={15} color="var(--primary)" title="Verified Provider" />
                )}
              </div>
              <span className="badge badge-primary" style={{ marginTop: '3px' }}>
                {service.categoryName || service.category}
              </span>
            </div>
          </div>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#fef3c7', padding: '4px 8px', borderRadius: '6px' }}>
            <Star size={14} fill="#d97706" color="#d97706" />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#92400e' }}>
              {service.rating?.toFixed(1) || '4.8'}
            </span>
            <span style={{ fontSize: '0.75rem', color: '#b45309' }}>
              ({service.reviewCount || 42})
            </span>
          </div>
        </div>

        {/* Title & Description */}
        <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '8px' }}>
          {service.title}
        </h4>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '16px' }}>
          {service.description}
        </p>

        {/* Location & Experience tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={14} color="var(--primary)" />
            <span>{service.locality}, {service.city || 'Bengaluru'}</span>
          </div>
          {service.experience && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={14} />
              <span>{service.experience} exp</span>
            </div>
          )}
        </div>
      </div>

      {/* Footer Price & Action */}
      <div style={{ 
        padding: '14px 20px', 
        backgroundColor: '#f8fafc', 
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>
            ₹{service.price}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: '4px' }}>
            /{service.priceUnit || 'hr'}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            type="button" 
            className="btn btn-outline btn-sm"
            onClick={() => onContact && onContact(service)}
            title="Call or message provider"
          >
            <Phone size={14} />
          </button>
          <button 
            type="button" 
            className="btn btn-primary btn-sm"
            onClick={() => onBook && onBook(service)}
          >
            <Calendar size={14} />
            <span>Book Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
