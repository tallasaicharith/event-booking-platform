import React from 'react';
import './FilterPanel.css';

const FilterPanel = ({ filters, setFilters, categories, cities }) => {
  const handleCategoryChange = (e) => {
    setFilters({ ...filters, category: e.target.value });
  };

  const handleCityChange = (e) => {
    setFilters({ ...filters, city: e.target.value });
  };

  const handleDateChange = (e) => {
    setFilters({ ...filters, date: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ category: '', city: '', date: '' });
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3 className="text-md">Filters</h3>
        <button onClick={clearFilters} className="btn-clear text-sm text-accent">Clear All</button>
      </div>
      
      <div className="filter-group">
        <label className="filter-label">Category</label>
        <select value={filters.category} onChange={handleCategoryChange} className="filter-select">
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      
      <div className="filter-group">
        <label className="filter-label">Location</label>
        <select value={filters.city} onChange={handleCityChange} className="filter-select">
          <option value="">All Cities</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Date (From)</label>
        <input 
          type="date" 
          value={filters.date} 
          onChange={handleDateChange} 
          className="filter-select"
        />
      </div>
    </div>
  );
};

export default FilterPanel;
