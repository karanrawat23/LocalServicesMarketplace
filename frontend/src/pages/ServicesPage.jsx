import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import BookingModal from '../components/BookingModal';
import { serviceCategories, sNameMatch } from '../data/sampleData';
import { serviceApi } from '../api/serviceApi';
import { Search, MapPin, Filter, Radio, AlertCircle, Wrench, RefreshCw } from 'lucide-react';

function resolveCategory(catParam, categoriesList) {
  if (!catParam || catParam.toLowerCase() === 'all') return 'all';
  const paramLower = catParam.toLowerCase().trim();
  const found = categoriesList.find(c => {
    const id = (c.id || c.code || '').toLowerCase().trim();
    const name = (c.name || '').toLowerCase().trim();
    return id === paramLower || name === paramLower || sNameMatch(id, paramLower) || sNameMatch(name, paramLower);
  });
  return found ? (found.code || found.id) : paramLower;
}

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCat = searchParams.get('cat') || searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('query') || '';

  const [categories, setCategories] = useState(serviceCategories);
  const [services, setServices] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(() => resolveCategory(rawCat, serviceCategories));
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedLocality, setSelectedLocality] = useState('all');
  const [loading, setLoading] = useState(true);
  const [dataSource, setDataSource] = useState({ isSample: true, source: 'loading' });

  // Booking modal
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  // Sync state if URL changes externally
  useEffect(() => {
    const catFromUrl = searchParams.get('cat') || searchParams.get('category') || 'all';
    const queryFromUrl = searchParams.get('query') || '';
    setSelectedCategory(resolveCategory(catFromUrl, categories));
    if (queryFromUrl) {
      setSearchQuery(queryFromUrl);
    }
  }, [searchParams, categories]);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    try {
      const result = await serviceApi.getServices({
        category: selectedCategory === 'all' ? '' : selectedCategory,
        search: searchQuery,
        city: selectedLocality === 'all' ? '' : selectedLocality
      });
      setServices(result.data);
      setDataSource({ isSample: result.isSampleData, source: result.source });
    } catch (e) {
      console.error('Error fetching services:', e);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchQuery, selectedLocality]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  // Load live categories list if backend has them
  useEffect(() => {
    async function loadCategories() {
      try {
        const catRes = await serviceApi.getCategories();
        if (catRes && Array.isArray(catRes.data) && catRes.data.length > 0) {
          setCategories(catRes.data);
        }
      } catch (err) {
        console.warn('Could not load categories list from API', err);
      }
    }
    loadCategories();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchServices();
  };

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setSearchParams(prev => {
      const updated = new URLSearchParams(prev);
      if (catId === 'all') {
        updated.delete('cat');
        updated.delete('category');
      } else {
        updated.set('cat', catId);
      }
      return updated;
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedLocality('all');
    setSearchParams({});
  };

  const handleBook = (service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const getSelectedCategoryDisplayName = () => {
    if (selectedCategory === 'all') return null;
    const cat = categories.find(c => (c.code || c.id) === selectedCategory);
    return cat ? cat.name : selectedCategory;
  };

  return (
    <div className="container" style={{ paddingTop: '36px', paddingBottom: '60px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Wrench size={30} color="var(--primary)" />
          Local Service Directory
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Browse verified electricians, plumbers, mechanics, tutors and home repair specialists in your neighborhood.
        </p>
      </div>

      {/* Live Data Badge */}
      <div className={`data-source-banner ${dataSource.isSample ? 'data-source-demo' : 'data-source-backend'}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {dataSource.isSample ? (
            <>
              <AlertCircle size={16} />
              <span><strong>Showing Sample Data:</strong> Demonstrating UI with realistic provider records. Start backend API for database-connected data.</span>
            </>
          ) : (
            <>
              <Radio size={16} />
              <span><strong>Live Backend API:</strong> Data loaded directly from Spring Boot REST endpoint <code>/api/services</code>.</span>
            </>
          )}
        </div>
        <button 
          onClick={fetchServices} 
          className="btn btn-outline btn-sm" 
          style={{ background: '#ffffff', padding: '4px 10px', fontSize: '0.75rem' }}
          title="Refresh services from server"
        >
          <RefreshCw size={12} /> Refresh
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{ padding: '20px', marginBottom: '32px' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          
          {/* Keyword Search */}
          <div style={{ flex: '2', minWidth: '220px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search by name, skill, or service keyword..." 
                className="form-input"
                style={{ paddingLeft: '38px' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div style={{ flex: '1', minWidth: '180px' }}>
            <select 
              className="form-select"
              value={selectedCategory}
              onChange={(e) => handleCategorySelect(e.target.value)}
            >
              <option value="all">All Service Categories</option>
              {categories.map((c) => (
                <option key={c.code || c.id} value={c.code || c.id}>
                  {c.name} {typeof c.serviceCount === 'number' ? `(${c.serviceCount})` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Locality Filter */}
          <div style={{ flex: '1', minWidth: '160px' }}>
            <select 
              className="form-select"
              value={selectedLocality}
              onChange={(e) => setSelectedLocality(e.target.value)}
            >
              <option value="all">All Localities</option>
              <option value="Indiranagar">Indiranagar</option>
              <option value="Koramangala">Koramangala</option>
              <option value="HSR Layout">HSR Layout</option>
              <option value="Whitefield">Whitefield</option>
              <option value="BTM Layout">BTM Layout</option>
              <option value="Marathahalli">Marathahalli</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Filter Providers
          </button>
        </form>

        {/* Quick Category Buttons */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingTop: '16px', marginTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          <button 
            type="button" 
            onClick={() => handleCategorySelect('all')}
            className={`btn btn-sm ${selectedCategory === 'all' ? 'btn-primary' : 'btn-outline'}`}
          >
            All
          </button>
          {categories.map((cat) => {
            const catKey = cat.code || cat.id;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => handleCategorySelect(catKey)}
                className={`btn btn-sm ${selectedCategory === catKey ? 'btn-primary' : 'btn-outline'}`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Loading providers...</div>
        </div>
      ) : services.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Filter size={40} color="var(--text-light)" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)' }}>
            No Service Providers Found
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
            {selectedCategory !== 'all' 
              ? `There are currently no active ${getSelectedCategoryDisplayName() || 'providers'} listed${selectedLocality !== 'all' ? ` in ${selectedLocality}` : ''}.`
              : `No service providers matched your search filters.`}
          </p>
          <button 
            onClick={handleResetFilters} 
            className="btn btn-outline btn-sm"
            style={{ marginTop: '16px' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <span>
              Showing <strong>{services.length}</strong> available {services.length === 1 ? 'professional' : 'professionals'}
              {getSelectedCategoryDisplayName() && (
                <> in <strong>{getSelectedCategoryDisplayName()}</strong></>
              )}
            </span>
          </div>

          <div className="grid grid-cols-3">
            {services.map((service) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                onBook={handleBook}
                onContact={handleBook}
              />
            ))}
          </div>
        </div>
      )}

      {/* Booking Dialog */}
      <BookingModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        targetItem={selectedService}
        type="service"
      />
    </div>
  );
}
