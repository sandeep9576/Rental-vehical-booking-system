import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import VehicleList from './components/VehicleList';
import AddVehicleModal from './components/AddVehicleModal';
import BookingsList from './components/BookingsList';
import { Plus, Heart } from 'lucide-react';

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [initialVehicles, setInitialVehicles] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchVehicles = () => {
    fetch('http://localhost:5000/api/vehicles')
      .then(res => res.json())
      .then(data => {
        if (data.length > 0) {
          setInitialVehicles(data);
          setVehicles(data);
        }
      })
      .catch(err => console.error("Could not fetch vehicles from MongoDB Backend", err));
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleSearch = (searchQuery) => {
    if (!searchQuery) {
      setVehicles(initialVehicles);
    } else {
      const lowerQuery = searchQuery.toLowerCase();
      const filtered = initialVehicles.filter(v => 
        (v.name && v.name.toLowerCase().includes(lowerQuery)) || 
        (v.type && v.type.toLowerCase().includes(lowerQuery))
      );
      setVehicles(filtered);
    }
    document.getElementById('vehicles-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleShowFavorites = () => {
    const favs = JSON.parse(localStorage.getItem('favVehicles') || '[]');
    const filtered = initialVehicles.filter(v => favs.includes(v.name));
    setVehicles(filtered);
    document.getElementById('vehicles-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAddSuccess = () => {
    setShowAddModal(false);
    fetchVehicles(); // Reload cars directly from MongoDB
  };

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero onSearch={handleSearch} />
        <Services />
        <section id="vehicles-section" className="container animate-fade-in" style={{ padding: '60px 20px', animationDelay: '0.2s' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: '700', letterSpacing: '-0.5px' }}>
              Available Vehicles ({vehicles.length})
            </h2>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => setShowAddModal(true)} 
                className="btn-primary"
                style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <Plus size={18} /> Add Vehicle
              </button>
              <button 
                onClick={handleShowFavorites} 
                style={{ background: 'transparent', border: '1px solid var(--card-border)', color: '#ef4444', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600' }}
              >
                <Heart size={16} fill="#ef4444" /> My Favorites
              </button>
              <button 
                onClick={() => handleSearch('')} 
                style={{ background: 'transparent', border: '1px solid var(--card-border)', color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}
              >
                View All
              </button>
            </div>
          </div>
          <VehicleList vehicles={vehicles} onRefresh={fetchVehicles} />
        </section>

        <section id="bookings-section" className="container animate-fade-in" style={{ padding: '60px 20px', animationDelay: '0.3s' }}>
          <BookingsList />
        </section>
      </main>

      {showAddModal && (
        <AddVehicleModal 
          onClose={() => setShowAddModal(false)}
          onAddSuccess={handleAddSuccess}
        />
      )}
    </div>
  );
}

export default App;
