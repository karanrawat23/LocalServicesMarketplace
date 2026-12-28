import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import ServiceCard from '../components/ServiceCard';
import ProductCard from '../components/ProductCard';
import RentalCard from '../components/RentalCard';
import BookingModal from '../components/BookingModal';
import { serviceCategories, sampleServices, sampleProducts, sampleRentals, calculateCategoryCounts } from '../data/sampleData';
import { serviceApi } from '../api/serviceApi';
import { 
  ArrowRight, 
  Shield, 
  MapPin, 
  DollarSign, 
  CheckCircle2, 
  Layers, 
  Radio, 
  AlertCircle 
} from 'lucide-react';

export default function HomePage() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState(() => calculateCategoryCounts(serviceCategories, sampleServices, true));
  const [isSampleData, setIsSampleData] = useState(true);
  const [backendOnline, setBackendOnline] = useState(false);
  const [loadingServices, setLoadingServices] = useState(true);
  
  // Booking modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [modalType, setModalType] = useState('service');

  const navigate = useNavigate();

  useEffect(() => {
    async function loadInitialData() {
      setLoadingServices(true);
      try {
        const [servicesRes, categoriesRes] = await Promise.all([
          serviceApi.getServices(),
          serviceApi.getCategories()
        ]);

        const returnedServices = Array.isArray(servicesRes?.data) ? servicesRes.data : [];
        setServices(returnedServices.slice(0, 4));
        setIsSampleData(servicesRes.isSampleData);
        setBackendOnline(!servicesRes.isSampleData);

        if (categoriesRes && Array.isArray(categoriesRes.data) && categoriesRes.data.length > 0) {
          setCategories(categoriesRes.data);
        } else {
          setCategories(calculateCategoryCounts(serviceCategories, returnedServices, servicesRes.isSampleData));
        }
      } catch (e) {
        console.error('Failed to load initial data on home', e);
        setCategories(calculateCategoryCounts(serviceCategories, sampleServices, true));
      } finally {
        setLoadingServices(false);
      }
    }
    loadInitialData();
  }, []);

  const handleBookService = (service) => {
    setActiveItem(service);
    setModalType('service');
    setModalOpen(true);
  };

  const handleOrderProduct = (product) => {
    setActiveItem(product);
    setModalType('product');
    setModalOpen(true);
  };

  const handleBookRental = (rental) => {
    setActiveItem(rental);
    setModalType('rental');
    setModalOpen(true);
  };

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      <div className="container" style={{ marginTop: '48px' }}>
        
        {/* Data Source Indicator */}
        <div className={`data-source-banner ${backendOnline ? 'data-source-backend' : 'data-source-demo'}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {backendOnline ? (
              <>
                <Radio size={16} color="var(--accent)" />
                <span><strong>API Connected:</strong> Live data retrieved from Spring Boot backend (<code>http://localhost:8080/api</code>). Category counts reflect active database records.</span>
              </>
            ) : (
              <>
                <AlertCircle size={16} color="var(--warning)" />
                <span><strong>Demonstration Mode:</strong> Displaying realistic sample listings with honest demo counts. (Start Spring Boot backend to switch to live database mode).</span>
              </>
            )}
          </div>
          <span className="badge badge-neutral">
            {backendOnline ? 'Spring Boot Active' : 'Offline Sample'}
          </span>
        </div>

        {/* 1. Explore Service Categories */}
        <section style={{ marginBottom: '56px' }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <Layers size={24} color="var(--primary)" />
                Popular Service Categories
              </h2>
              <p className="section-subtitle">
                Hire certified electricians, plumbers, mechanics and subject tutors on demand
              </p>
            </div>
            <Link to="/services" className="btn btn-outline btn-sm">
              View All Services <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-4">
            {categories.map((cat) => (
              <CategoryCard 
                key={cat.code || cat.id} 
                category={cat} 
                onClick={() => navigate(`/services?cat=${cat.code || cat.id}`)}
              />
            ))}
          </div>
        </section>

        {/* 2. Featured Service Providers */}
        <section style={{ marginBottom: '64px' }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Featured Neighborhood Experts
              </h2>
              <p className="section-subtitle">
                Background verified professionals with top community ratings
              </p>
            </div>
            <Link to="/services" className="btn btn-outline btn-sm">
              All Providers <ArrowRight size={15} />
            </Link>
          </div>

          {loadingServices ? (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading services...
            </div>
          ) : (
            <div className="grid grid-cols-3">
              {services.map((service) => (
                <ServiceCard 
                  key={service.id} 
                  service={service} 
                  onBook={handleBookService}
                  onContact={handleBookService}
                />
              ))}
            </div>
          )}
        </section>

        {/* 3. Marketplace Section */}
        <section style={{ marginBottom: '64px' }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                Neighborhood Marketplace
              </h2>
              <p className="section-subtitle">
                Buy &amp; sell pre-owned tools, electronics, textbooks and furniture locally
              </p>
            </div>
            <Link to="/marketplace" className="btn btn-outline btn-sm">
              Browse Marketplace <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-3">
            {sampleProducts.slice(0, 3).map((prod) => (
              <ProductCard 
                key={prod.id} 
                product={prod} 
                onOrder={handleOrderProduct}
                onContactSeller={handleOrderProduct}
              />
            ))}
          </div>
        </section>

        {/* 4. Rental Accommodation Section */}
        <section style={{ marginBottom: '64px' }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">
                PGs &amp; Rental Accommodation
              </h2>
              <p className="section-subtitle">
                Verified student PGs, bachelor rooms and independent flats with zero brokerage
              </p>
            </div>
            <Link to="/rentals" className="btn btn-outline btn-sm">
              View All Accommodations <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2">
            {sampleRentals.slice(0, 2).map((rental) => (
              <RentalCard 
                key={rental.id} 
                rental={rental} 
                onBookVisit={handleBookRental}
                onContactOwner={handleBookRental}
              />
            ))}
          </div>
        </section>

        {/* 5. Trust & Platform Value Proposition */}
        <section style={{ 
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)', 
          color: '#ffffff', 
          borderRadius: '16px', 
          padding: '44px 36px',
          marginBottom: '50px' 
        }}>
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 36px' }}>
            <span className="badge" style={{ background: 'rgba(37, 99, 235, 0.25)', color: '#60a5fa', marginBottom: '12px' }}>
              Built for Neighborhood Communities
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '8px' }}>
              Why Choose Local Services &amp; Marketplace?
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.95rem' }}>
              An all-in-one platform connecting customers, service providers, sellers and property owners with full transparency.
            </p>
          </div>

          <div className="grid grid-cols-3" style={{ gap: '24px' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                <Shield size={22} color="#ffffff" />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>Verified Local Providers</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: '1.5' }}>
                All electricians, mechanics and plumbers undergo identity validation with real neighborhood reviews and ratings.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                <DollarSign size={22} color="#ffffff" />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>Zero Brokerage PGs &amp; Rooms</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: '1.5' }}>
                Connect directly with property owners for college student PGs, sharing rooms and flats without intermediary fees.
              </p>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '8px', background: '#8b5cf6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                <CheckCircle2 size={22} color="#ffffff" />
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>Role-Based Architecture</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.85rem', lineHeight: '1.5' }}>
                Tailored workflows for Customers, Service Providers, Sellers, Property Owners and Platform Administrators.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Booking / Inquire Modal */}
      <BookingModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        targetItem={activeItem} 
        type={modalType} 
      />
    </div>
  );
}
