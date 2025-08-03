import React from 'react';

const Header = ({ cartCount, onCartClick }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-black">MyBrand</h1>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
              Home
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
              Products
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
              Collections
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
              About
            </a>
            <a href="#" className="text-gray-900 hover:text-gray-600 px-3 py-2 text-sm font-medium">
              Contact
            </a>
          </nav>
          
          {/* Cart */}
          <div className="flex items-center">
            <button 
              onClick={onCartClick}
              className="relative p-2 text-gray-900 hover:text-gray-600 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-900 hover:text-gray-600 p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;