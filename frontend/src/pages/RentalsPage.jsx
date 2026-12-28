import React, { useState } from 'react';
import RentalCard from '../components/RentalCard';
import BookingModal from '../components/BookingModal';
import { sampleRentals } from '../data/sampleData';
import { Home, Search, Filter, ShieldCheck } from 'lucide-react';

const propertyTypes = ['All Types', 'PG / Co-Living', 'Apartment / Flat', 'Room / Studio'];

export default function RentalsPage() {
  const [selectedType, setSelectedType] = useState('All Types');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocality, setSelectedLocality] = useState('All');
  const [maxRent, setMaxRent] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRental, setSelectedRental] = useState(null);

  // Filter rentals
  const filtered = sampleRentals.filter((item) => {
    const matchesType = selectedType === 'All Types' || item.type === selectedType;
    const matchesLocality = selectedLocality === 'All' || item.locality.toLowerCase().includes(selectedLocality.toLowerCase());
    const matchesRent = !maxRent || item.rent <= Number(maxRent);
    const matchesQuery = !searchQuery || (
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sharing.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesType && matchesLocality && matchesRent && matchesQuery;
  });

  const handleBookVisit = (rental) => {
    setSelectedRental(rental);
    setModalOpen(true);
  };

  return (
    <div className="container" style={{ paddingTop: '36px', paddingBottom: '60px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Home size={30} color="var(--primary)" />
          PGs &amp; Rental Accommodation
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Explore zero-brokerage student hostels, working professional PGs, and independent flats across prime neighborhoods.
        </p>
      </div>

      {/* Filter Card */}
      <div className="card" style={{ padding: '20px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          
          {/* Keyword Search */}
          <div style={{ flex: '2', minWidth: '220px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search by area, PG name, sharing type..." 
                className="form-input"
                style={{ paddingLeft: '38px' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Type Dropdown */}
          <div style={{ flex: '1', minWidth: '180px' }}>
            <select 
              className="form-select"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              {propertyTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Locality Dropdown */}
          <div style={{ flex: '1', minWidth: '150px' }}>
            <select 
              className="form-select"
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
            >
              <option value="All">All Localities</option>
              <option value="Koramangala">Koramangala</option>
              <option value="HSR Layout">HSR Layout</option>
              <option value="Indiranagar">Indiranagar</option>
              <option value="BTM Layout">BTM Layout</option>
            </select>
          </div>

          {/* Max Rent */}
          <div style={{ flex: '1', minWidth: '140px' }}>
            <select 
              className="form-select"
              value={maxRent}
              onChange={(e) => setMaxRent(e.target.value)}
            >
              <option value="">Any Budget</option>
              <option value="8000">Under ₹8,000/mo</option>
              <option value="12000">Under ₹12,000/mo</option>
              <option value="20000">Under ₹20,000/mo</option>
            </select>
          </div>
        </div>

        {/* Type Filter Buttons */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingTop: '16px', marginTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          {propertyTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={`btn btn-sm ${selectedType === type ? 'btn-primary' : 'btn-outline'}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Filter size={40} color="var(--text-light)" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)' }}>No Accommodations Found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
            No rental properties matched your budget or criteria.
          </p>
          <button 
            onClick={() => { setSelectedType('All Types'); setSearchQuery(''); setSelectedLocality('All'); setMaxRent(''); }} 
            className="btn btn-outline btn-sm"
            style={{ marginTop: '16px' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <span>Showing <strong>{filtered.length}</strong> rental properties</span>
            <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={12} /> Direct Property Owners • No Brokerage
            </span>
          </div>

          <div className="grid grid-cols-2">
            {filtered.map((rental) => (
              <RentalCard 
                key={rental.id} 
                rental={rental} 
                onBookVisit={handleBookVisit}
                onContactOwner={handleBookVisit}
              />
            ))}
          </div>
        </div>
      )}

      {/* Booking Dialog */}
      <BookingModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        targetItem={selectedRental}
        type="rental"
      />
    </div>
  );
}
