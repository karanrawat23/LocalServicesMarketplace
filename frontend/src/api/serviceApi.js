import { apiClient } from './apiClient';
import { sampleServices, serviceCategories, calculateCategoryCounts, sNameMatch } from '../data/sampleData';

export const serviceApi = {
  // Check backend health
  async checkHealth() {
    try {
      const data = await apiClient.get('/health');
      return { online: true, data };
    } catch (err) {
      return { online: false, error: err.message };
    }
  },

  // Fetch all services with category & search filters
  async getServices({ category = '', search = '', city = '' } = {}) {
    try {
      const queryParams = new URLSearchParams();
      if (category && category !== 'all') queryParams.append('category', category);
      if (search && search.trim()) queryParams.append('query', search.trim());
      if (city && city !== 'all') queryParams.append('city', city);

      const qs = queryParams.toString() ? `?${queryParams.toString()}` : '';
      const response = await apiClient.get(`/services${qs}`);

      // Backend returns ApiResponse wrapper: { success: true, message: "...", data: [...] }
      const items = response && response.data ? response.data : (Array.isArray(response) ? response : []);
      return {
        source: 'backend',
        isSampleData: false,
        data: items
      };
    } catch (err) {
      console.warn('Backend unavailable, falling back to realistic sample services:', err.message);
      // Client-side fallback filter with consistent name, plural/singular and locality matching
      let filtered = [...sampleServices];
      if (category && category !== 'all') {
        const catLower = category.toLowerCase().trim();
        filtered = filtered.filter(s => {
          const sCat = (s.category || '').toLowerCase().trim();
          const sCatName = (s.categoryName || '').toLowerCase().trim();
          return (
            sCat === catLower ||
            sCatName === catLower ||
            sNameMatch(sCat, catLower) ||
            sNameMatch(sCatName, catLower)
          );
        });
      }
      if (search && search.trim()) {
        const q = search.toLowerCase().trim();
        filtered = filtered.filter(s =>
          (s.name && s.name.toLowerCase().includes(q)) ||
          (s.categoryName && s.categoryName.toLowerCase().includes(q)) ||
          (s.title && s.title.toLowerCase().includes(q)) ||
          (s.locality && s.locality.toLowerCase().includes(q)) ||
          (s.description && s.description.toLowerCase().includes(q))
        );
      }
      if (city && city !== 'all') {
        const cLower = city.toLowerCase().trim();
        filtered = filtered.filter(s =>
          (s.locality && s.locality.toLowerCase().includes(cLower)) ||
          (s.city && s.city.toLowerCase().includes(cLower))
        );
      }
      return {
        source: 'sample_fallback',
        isSampleData: true,
        backendError: err.message,
        data: filtered
      };
    }
  },

  // Get service categories with live counts if backend available, or derived from sampleServices if offline
  async getCategories() {
    try {
      const response = await apiClient.get('/services/categories');
      const cats = response && response.data ? response.data : response;
      if (Array.isArray(cats) && cats.length > 0) {
        return {
          source: 'backend',
          isSampleData: false,
          data: cats.map(c => {
            const countNum = typeof c.serviceCount === 'number' ? c.serviceCount : 0;
            return {
              ...c,
              id: c.code || c.id,
              code: c.code || c.id,
              serviceCount: countNum,
              count: countNum === 1 ? '1 Available' : `${countNum} Available`
            };
          })
        };
      }
      return {
        source: 'sample_fallback',
        isSampleData: true,
        data: calculateCategoryCounts(serviceCategories, sampleServices, true)
      };
    } catch {
      return {
        source: 'sample_fallback',
        isSampleData: true,
        data: calculateCategoryCounts(serviceCategories, sampleServices, true)
      };
    }
  },

  // Get service by ID
  async getServiceById(id) {
    try {
      const response = await apiClient.get(`/services/${id}`);
      return { source: 'backend', isSampleData: false, data: response.data || response };
    } catch {
      const fallback = sampleServices.find(s => s.id === Number(id));
      return { source: 'sample_fallback', isSampleData: true, data: fallback || null };
    }
  }
};
