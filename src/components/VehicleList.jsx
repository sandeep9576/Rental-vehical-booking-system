import React from 'react';
import VehicleCard from './VehicleCard';

const VehicleList = ({ vehicles, onRefresh }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
      {vehicles.map(vehicle => (
        <VehicleCard key={vehicle._id || vehicle.id} vehicle={vehicle} onRefresh={onRefresh} />
      ))}
      {vehicles.length === 0 && (
        <div style={{ padding: '40px', gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)' }}>
          No vehicles found matching your search.
        </div>
      )}
    </div>
  );
};

export default VehicleList;
