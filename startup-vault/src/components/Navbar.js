import React from 'react';
import '../styles/Navbar.css';

const Navbar = ({ 
  onAddClick, 
  searchTerm, 
  onSearchChange, 
  filterCategory, 
  onFilterChange,
  darkMode,
  onToggleDarkMode,
  user,
  onLogout 
}) => {
  const categories = ['Tech', 'Health', 'Finance', 'Education', 'E-commerce', 'Social', 'Gaming'];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>💡 Startup Vault</h2>
      </div>
      
      <div className="nav-controls">
        <input
          type="text"
          placeholder="Search ideas..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        
        <select
          value={filterCategory}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        
        <button onClick={onToggleDarkMode} className="theme-toggle">
          {darkMode ? '☀️' : '🌙'}
        </button>
        
        <button onClick={onAddClick} className="add-button">
          + Add Idea
        </button>
        
        <div className="user-info">
          <span className="user-name">Hi, {user?.name}</span>
          <button onClick={onLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;