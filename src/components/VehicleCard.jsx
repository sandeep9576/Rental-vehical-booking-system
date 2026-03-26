import React, { useState, useEffect } from 'react';
import { Users, Fuel, Settings, Check, X, Heart, Trash } from 'lucide-react';

const VehicleCard = ({ vehicle, onRefresh }) => {
  const [isBooked, setIsBooked] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  
  // Form State
  const [dlNumber, setDlNumber] = useState('');
  const [mobile, setMobile] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favVehicles') || '[]');
    if (favs.includes(vehicle.name)) setIsFavorite(true);
  }, [vehicle.name]);

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem('favVehicles') || '[]');
    if (isFavorite) {
      favs = favs.filter(f => f !== vehicle.name);
      setIsFavorite(false);
    } else {
      favs.push(vehicle.name);
      setIsFavorite(true);
    }
    localStorage.setItem('favVehicles', JSON.stringify(favs));
  };

  const handleDelete = async () => {
    if (window.confirm(`Permanently delete ${vehicle.name} from the database?`)) {
      try {
        const id = vehicle._id || vehicle.id;
        if (!id) return alert('Cannot delete locally mocked generic placeholder without a database ID.');
        const res = await fetch(`http://localhost:5000/api/vehicles/${id}`, { method: 'DELETE' });
        if (res.ok) {
          if (onRefresh) onRefresh();
        } else {
          alert('Failed to drop vehicle from database.');
        }
      } catch (err) {
        alert('Server unreachable during deletion attempt.');
      }
    }
  };

  const handleBookingClick = () => {
    setShowModal(true);
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (dlNumber && mobile && fromDate && toDate) {
      const start = new Date(fromDate);
      const end = new Date(toDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

      if (end < start) {
        alert('End date cannot be before start date.');
        return;
      }

      const priceVal = parseInt(vehicle.price.replace(/,/g, ''));
      const totalStr = (priceVal * diffDays).toLocaleString('en-IN');
      const userEmail = localStorage.getItem('userEmail') || 'guest@example.com';

      try {
        const response = await fetch('http://localhost:5000/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            vehicleName: vehicle.name,
            vehiclePrice: vehicle.price,
            dlNumber, 
            mobile, 
            days: diffDays, 
            totalPrice: totalStr, 
            userEmail,
            fromDate,
            toDate
          })
        });

        const data = await response.json();

        if (response.ok) {
          setIsBooked(true);
          setShowModal(false);
          alert(`Booking Confirmed and saved to MongoDB! \n\nVehicle: ${vehicle.name}\nDates: ${fromDate} to ${toDate}\nDuration: ${diffDays} Days\nTotal Price: ₹${totalStr}\n\nWe will contact you shortly on ${mobile}.`);
        } else {
          alert(data.error || 'Booking failed to save in database.');
        }
      } catch (err) {
        alert('Could not connect to MongoDB backend server.');
      }
    } else {
      alert('Please fill out all details correctly.');
    }
  };

  return (
    <>
      <div className="glass-panel vehicle-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}>
        <img 
          src={vehicle.image} 
          alt={vehicle.name} 
          style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }}
        />
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {vehicle.name}
            <div style={{ display: 'flex', gap: '12px' }}>
              <Heart 
                size={20} 
                style={{ cursor: 'pointer', fill: isFavorite ? '#ef4444' : 'transparent', color: isFavorite ? '#ef4444' : 'var(--text-muted)' }} 
                onClick={toggleFavorite}
              />
              <Trash 
                size={20} 
                style={{ cursor: 'pointer', color: '#64748b' }} 
                onClick={handleDelete}
              />
            </div>
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{vehicle.type}</p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Users size={16}/> {vehicle.seats}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Settings size={16}/> {vehicle.transmission}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Fuel size={16}/> {vehicle.fuel}</div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--card-border)' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>
            ₹{vehicle.price}<span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '400' }}>/day</span>
          </div>
          <button 
            className="btn-primary" 
            onClick={handleBookingClick}
            disabled={isBooked}
            style={{ 
              padding: '8px 20px', 
              backgroundColor: isBooked ? '#22c55e' : 'var(--primary-color)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: isBooked ? 'not-allowed' : 'pointer',
              border: 'none', color: 'white', borderRadius: '8px', fontWeight: '600'
            }}
          >
            {isBooked ? <><Check size={16} /> Booked</> : 'Book Now'}
          </button>
        </div>
      </div>

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1000, padding: '20px'
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '450px', padding: '32px', position: 'relative' }}>
            <button onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={24} /></button>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Book {vehicle.name}</h2>
            <form onSubmit={handleConfirmBooking} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Driving License (DL) Number</label>
                <input type="text" required value={dlNumber} onChange={e => setDlNumber(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>Mobile Number</label>
                <input type="tel" required value={mobile} onChange={e => setMobile(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>From Date</label>
                  <input type="date" required value={fromDate} onChange={e => setFromDate(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>To Date</label>
                  <input type="date" required value={toDate} onChange={e => setToDate(e.target.value)} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--card-border)', background: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
                </div>
              </div>
              <button type="submit" className="btn-primary" style={{ marginTop: '16px', padding: '14px', fontSize: '1.05rem', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
                <Check size={20} /> Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default VehicleCard;
