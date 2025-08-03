import React from 'react';
import { categories, materials, colors } from '../data/products';

const Sidebar = ({ filters, onFilterChange, isOpen, onToggle }) => {
  const handleFilterChange = (filterType, value) => {
    onFilterChange({
      ...filters,
      [filterType]: value
    });
  };

  const FilterSection = ({ title, options, filterKey }) => (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="space-y-2">
        {options.map(option => (
          <label key={option.id} className="flex items-center cursor-pointer">
            <input
              type="radio"
              name={filterKey}
              value={option.id}
              checked={filters[filterKey] === option.id}
              onChange={(e) => handleFilterChange(filterKey, e.target.value)}
              className="mr-3 text-black focus:ring-black"
            />
            <span className="text-gray-700 hover:text-black transition-colors duration-200">
              {option.name}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white shadow-lg lg:shadow-none
        transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0
        transition-transform duration-300 ease-in-out
        overflow-y-auto
      `}>
        <div className="p-6">
          {/* Mobile close button */}
          <div className="flex justify-between items-center mb-6 lg:hidden">
            <h2 className="text-xl font-bold text-gray-900">Filters</h2>
            <button 
              onClick={onToggle}
              className="p-2 text-gray-500 hover:text-gray-700"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Desktop title */}
          <h2 className="text-xl font-bold text-gray-900 mb-6 hidden lg:block">Filters</h2>
          
          {/* Filter sections */}
          <FilterSection 
            title="Category" 
            options={categories} 
            filterKey="category"
          />
          
          <FilterSection 
            title="Material" 
            options={materials} 
            filterKey="material"
          />
          
          <FilterSection 
            title="Color" 
            options={colors} 
            filterKey="color"
          />
          
          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Price Range</h3>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="priceRange"
                  value="all"
                  checked={filters.priceRange === 'all'}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="mr-3 text-black focus:ring-black"
                />
                <span className="text-gray-700 hover:text-black transition-colors duration-200">
                  All Prices
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="priceRange"
                  value="0-500"
                  checked={filters.priceRange === '0-500'}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="mr-3 text-black focus:ring-black"
                />
                <span className="text-gray-700 hover:text-black transition-colors duration-200">
                  Under $500
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="priceRange"
                  value="500-1000"
                  checked={filters.priceRange === '500-1000'}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="mr-3 text-black focus:ring-black"
                />
                <span className="text-gray-700 hover:text-black transition-colors duration-200">
                  $500 - $1000
                </span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="priceRange"
                  value="1000+"
                  checked={filters.priceRange === '1000+'}
                  onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                  className="mr-3 text-black focus:ring-black"
                />
                <span className="text-gray-700 hover:text-black transition-colors duration-200">
                  Over $1000
                </span>
              </label>
            </div>
          </div>
          
          {/* Clear filters button */}
          <button 
            onClick={() => onFilterChange({
              category: 'all',
              material: 'all',
              color: 'all',
              priceRange: 'all'
            })}
            className="w-full btn-secondary text-center"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;