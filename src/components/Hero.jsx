import React, { useState } from 'react';
import { MapPin, Calendar, Search } from 'lucide-react';
import './Hero.css';

const Hero = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="hero-container container animate-fade-in">
      <div className="hero-content">
        <h1 className="hero-title">
          Drive your dream car today.
        </h1>
        <p className="hero-subtitle">
          Unbeatable prices, unlimited miles, and flexible pick-ups. Rent the perfect vehicle for your next adventure.
        </p>

        <div className="search-widget glass-panel">
          <div className="search-field">
            <MapPin size={24} color="var(--primary-color)" />
            <div className="field-text">
              <label>Car Name / Type</label>
              <input 
                type="text" 
                placeholder="Search Fortuner, Swift..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSearch(searchQuery)}
              />
            </div>
          </div>
          
          <div className="divider"></div>

          <div className="search-field">
             <Calendar size={24} color="var(--primary-color)" />
             <div className="field-text">
               <label>Pick-up Date</label>
               <input type="date" />
             </div>
          </div>

          <button 
            className="btn-primary" 
            style={{ padding: '16px 32px', display: 'flex', alignItems: 'center', gap: '8px' }}
            onClick={() => onSearch(searchQuery)}
          >
            <Search size={20} />
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
