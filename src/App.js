import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import { products as allProducts, categories, materials, colors } from './data/products';

function App() {
  const [products, setProducts] = useState(allProducts);
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'All Products',
    material: 'All Materials',
    color: 'All Colors',
    priceRange: 'all'
  });

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filter products based on selected filters
  useEffect(() => {
    let filteredProducts = allProducts;

    // Filter by category
    if (filters.category !== 'All Products') {
      filteredProducts = filteredProducts.filter(product => 
        product.category === filters.category
      );
    }

    // Filter by material
    if (filters.material !== 'All Materials') {
      filteredProducts = filteredProducts.filter(product => 
        product.material === filters.material
      );
    }

    // Filter by color
    if (filters.color !== 'All Colors') {
      filteredProducts = filteredProducts.filter(product => 
        product.color === filters.color
      );
    }

    // Filter by price range
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filteredProducts = filteredProducts.filter(product => {
        const price = parseFloat(product.price.replace('$', ''));
        if (max) {
          return price >= min && price <= max;
        } else {
          return price >= min;
        }
      });
    }

    setProducts(filteredProducts);
  }, [filters]);

  // Update cart count
  useEffect(() => {
    const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalCount);
  }, [cartItems]);

  const handleAddToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });

    // Show success message (you can implement a toast notification here)
    console.log(`Added ${product.name} to cart`);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'All Products',
      material: 'All Materials',
      color: 'All Colors',
      priceRange: 'all'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        cartCount={cartCount}
        onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <Sidebar 
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={clearFilters}
              categories={categories}
              materials={materials}
              colors={colors}
            />
          </div>
          
          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                  Premium Leather Collection
                </h1>
                <p className="text-gray-600">
                  {loading ? 'Loading...' : `${products.length} products found`}
                </p>
              </div>
              
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 mt-4 sm:mt-0"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </button>
            </div>
            
            {/* Active Filters */}
            {(filters.category !== 'All Products' || 
              filters.material !== 'All Materials' || 
              filters.color !== 'All Colors' || 
              filters.priceRange !== 'all') && (
              <div className="mb-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Active filters:</span>
                  {filters.category !== 'All Products' && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {filters.category}
                      <button 
                        onClick={() => handleFilterChange('category', 'All Products')}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.material !== 'All Materials' && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {filters.material}
                      <button 
                        onClick={() => handleFilterChange('material', 'All Materials')}
                        className="ml-2 text-green-600 hover:text-green-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.color !== 'All Colors' && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {filters.color}
                      <button 
                        onClick={() => handleFilterChange('color', 'All Colors')}
                        className="ml-2 text-purple-600 hover:text-purple-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  {filters.priceRange !== 'all' && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      ${filters.priceRange.replace('-', ' - $')}
                      <button 
                        onClick={() => handleFilterChange('priceRange', 'all')}
                        className="ml-2 text-yellow-600 hover:text-yellow-800"
                      >
                        ×
                      </button>
                    </span>
                  )}
                  <button 
                    onClick={clearFilters}
                    className="text-sm text-gray-500 hover:text-gray-700 underline"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            )}
            
            {/* Product Grid */}
            <ProductGrid 
              products={products}
              onAddToCart={handleAddToCart}
              loading={loading}
            />
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;