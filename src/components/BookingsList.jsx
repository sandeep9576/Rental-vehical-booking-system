import React, { useState, useEffect } from 'react';
import { Calendar, User, Phone, CreditCard, Clock } from 'lucide-react';

const BookingsList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/bookings');
      if (response.ok) {
        const data = await response.json();
        setBookings(data);
      }
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
      <p style={{ color: 'var(--text-muted)' }}>Loading Bookings...</p>
    </div>
  );

  return (
    <div className="bookings-container" style={{ padding: '40px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Booked <span style={{ color: 'var(--primary-color)' }}>History</span></h2>
        <div className="glass-panel" style={{ padding: '8px 16px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '600' }}>
          Total Bookings: {bookings.length}
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="glass-panel" style={{ padding: '60px', textAlign: 'center' }}>
          <Clock size={48} style={{ margin: '0 auto 16px', color: 'var(--text-muted)' }} />
          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>No bookings found</h3>
          <p style={{ color: 'var(--text-muted)' }}>You haven't booked any vehicles yet.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {bookings.map((booking) => (
            <div key={booking._id} className="glass-panel" style={{ padding: '24px', transition: 'transform 0.3s ease' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-color)' }}>{booking.vehicleName}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Booked on: {new Date(booking.createdAt).toLocaleDateString()}</p>
                </div>
                <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
                  CONFIRMED
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                  <Calendar size={18} style={{ color: 'var(--primary-color)' }} />
                  <span style={{ fontWeight: '500' }}>{new Date(booking.fromDate).toLocaleDateString()} — {new Date(booking.toDate).toLocaleDateString()}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({booking.days} Days)</span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                  <User size={18} style={{ color: 'var(--primary-color)' }} />
                  <span>DL: <span style={{ fontWeight: '500' }}>{booking.dlNumber}</span></span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                  <Phone size={18} style={{ color: 'var(--primary-color)' }} />
                  <span>{booking.mobile}</span>
                </div>
              </div>

              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CreditCard size={18} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Total Paid</span>
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: '800' }}>₹{booking.totalPrice}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingsList;
