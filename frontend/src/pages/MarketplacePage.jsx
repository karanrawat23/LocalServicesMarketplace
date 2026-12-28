import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import BookingModal from '../components/BookingModal';
import { sampleProducts } from '../data/sampleData';
import { ShoppingBag, Search, Tag, Filter } from 'lucide-react';

const productCategories = [
  'All Categories',
  'Tools & Hardware',
  'Books & Stationery',
  'Furniture',
  'Electronics',
  'Home Appliances',
  'Sports & Fitness'
];

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocality, setSelectedLocality] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter products
  let filtered = sampleProducts.filter((item) => {
    const matchesCategory = selectedCategory === 'All Categories' || item.category === selectedCategory;
    const matchesLocality = selectedLocality === 'All' || item.locality.toLowerCase().includes(selectedLocality.toLowerCase());
    const matchesQuery = !searchQuery || (
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sellerName.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchesCategory && matchesLocality && matchesQuery;
  });

  // Sort
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  const handleOrder = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  return (
    <div className="container" style={{ paddingTop: '36px', paddingBottom: '60px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--secondary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShoppingBag size={30} color="var(--primary)" />
          Neighborhood Marketplace
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
          Buy and sell pre-owned tools, college textbooks, electronics and furniture directly with local sellers.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{ padding: '20px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
          
          {/* Keyword Search */}
          <div style={{ flex: '2', minWidth: '220px' }}>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search products by title, keyword, or seller..." 
                className="form-input"
                style={{ paddingLeft: '38px' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Category Dropdown */}
          <div style={{ flex: '1', minWidth: '180px' }}>
            <select 
              className="form-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {productCategories.map((c) => (
                <option key={c} value={c}>{c}</option>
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
              <option value="Indiranagar">Indiranagar</option>
              <option value="Koramangala">Koramangala</option>
              <option value="HSR Layout">HSR Layout</option>
              <option value="BTM Layout">BTM Layout</option>
              <option value="Whitefield">Whitefield</option>
              <option value="Electronic City">Electronic City</option>
            </select>
          </div>

          {/* Sort By */}
          <div style={{ flex: '1', minWidth: '150px' }}>
            <select 
              className="form-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort: Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Customer Rating</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingTop: '16px', marginTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          {productCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Filter size={40} color="var(--text-light)" style={{ margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--secondary)' }}>No Products Found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '6px' }}>
            No listed items matched your current filter criteria.
          </p>
          <button 
            onClick={() => { setSelectedCategory('All Categories'); setSearchQuery(''); setSelectedLocality('All'); setSortBy('default'); }} 
            className="btn btn-outline btn-sm"
            style={{ marginTop: '16px' }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            <span>Showing <strong>{filtered.length}</strong> marketplace listings</span>
            <span className="badge badge-success">Verified Local Sellers</span>
          </div>

          <div className="grid grid-cols-3">
            {filtered.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onOrder={handleOrder}
                onContactSeller={handleOrder}
              />
            ))}
          </div>
        </div>
      )}

      {/* Order Modal */}
      <BookingModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        targetItem={selectedProduct}
        type="product"
      />
    </div>
  );
}
