import React, { useState } from 'react';
import { Search, MapPin, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Hero({ onSearchSubmit }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocality, setSelectedLocality] = useState('All Localities');
  const [selectedDomain, setSelectedDomain] = useState('services');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit({ searchTerm, selectedLocality, selectedDomain });
    } else {
      if (selectedDomain === 'services') {
        navigate(`/services?query=${encodeURIComponent(searchTerm)}`);
      } else if (selectedDomain === 'marketplace') {
        navigate(`/marketplace?query=${encodeURIComponent(searchTerm)}`);
      } else {
        navigate(`/rentals?query=${encodeURIComponent(searchTerm)}`);
      }
    }
  };

  return (
    <section className="hero-section">
      <div className="container hero-content">
        <div className="hero-pill">
          <Sparkles size={14} />
          <span>Local Services • Neighborhood Marketplace • Student Housing</span>
        </div>

        <h1 className="hero-title">
          Connect with Trusted Experts, Local Sellers &amp; <span>Rental Accommodations</span>
        </h1>

        <p className="hero-description">
          Find top-rated electricians, plumbers, mechanics and tutors, buy pre-owned books and tools, or book verified student PGs and rooms right in your neighborhood.
        </p>

        {/* Global Search Bar */}
        <form onSubmit={handleSearch} className="search-bar-wrapper">
          <div className="search-input-group">
            <Search size={18} color="var(--primary)" />
            <input 
              type="text" 
              placeholder="What are you looking for? (e.g. Electrician, Monitor, PG)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="search-divider" />

          <div className="search-input-group" style={{ maxWidth: '170px' }}>
            <MapPin size={18} color="var(--text-muted)" />
            <select 
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
            >
              <option value="All Localities">All Bengaluru</option>
              <option value="Indiranagar">Indiranagar</option>
              <option value="Koramangala">Koramangala</option>
              <option value="HSR Layout">HSR Layout</option>
              <option value="BTM Layout">BTM Layout</option>
              <option value="Whitefield">Whitefield</option>
            </select>
          </div>

          <div className="search-divider" />

          <div className="search-input-group" style={{ maxWidth: '150px' }}>
            <select 
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
            >
              <option value="services">Services</option>
              <option value="marketplace">Products</option>
              <option value="rentals">Rentals / PGs</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: '44px' }}>
            Search
          </button>
        </form>

        {/* Quick Suggestion Pills */}
        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <span>Popular:</span>
          {['Electrician', 'Plumber', 'Math Tutor', 'Bike Mechanic', 'Boy PG', 'Study Chair'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setSearchTerm(tag);
                navigate(`/services?query=${encodeURIComponent(tag)}`);
              }}
              style={{
                background: '#ffffff',
                border: '1px solid var(--border-color)',
                borderRadius: '9999px',
                padding: '4px 12px',
                fontSize: '0.8rem',
                cursor: 'pointer',
                color: 'var(--text-main)'
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
