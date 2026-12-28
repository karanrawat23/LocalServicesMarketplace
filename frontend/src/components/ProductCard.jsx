import React from 'react';
import { ShoppingBag, MapPin, Tag, UserCheck, Star } from 'lucide-react';

export default function ProductCard({ product, onOrder, onContactSeller }) {
  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="card card-hover" style={{ height: '100%', justifyContent: 'space-between' }}>
      <div>
        {/* Product Image */}
        <div style={{ position: 'relative', width: '100%', height: '180px', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
          <img 
            src={product.imageUrl} 
            alt={product.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            loading="lazy"
          />
          <span 
            className="badge badge-success" 
            style={{ position: 'absolute', top: '10px', left: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
          >
            {product.condition || 'Pre-owned'}
          </span>
          {discountPercent && (
            <span 
              className="badge badge-warning"
              style={{ position: 'absolute', top: '10px', right: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
            >
              {discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: '16px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase' }}>
              {product.category}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '0.78rem', color: '#b45309', fontWeight: 600 }}>
              <Star size={12} fill="#d97706" color="#d97706" />
              <span>{product.rating || '4.8'}</span>
            </div>
          </div>

          <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--secondary)', lineHeight: '1.4', marginBottom: '8px' }}>
            {product.title}
          </h3>

          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <MapPin size={13} color="var(--primary)" />
              <span>{product.locality}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <UserCheck size={13} />
              <span>{product.sellerName}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing & Footer */}
      <div style={{ 
        padding: '12px 18px', 
        backgroundColor: '#f8fafc', 
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--secondary)' }}>
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        <button 
          type="button" 
          className="btn btn-primary btn-sm"
          onClick={() => onOrder && onOrder(product)}
        >
          <ShoppingBag size={14} />
          <span>Buy / Inquire</span>
        </button>
      </div>
    </div>
  );
}
