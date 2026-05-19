import React from 'react';
import Vehicles from '../components/vehicles/Vehicles';
import './VehiclesPage.css';

const VehiclesPage = () => {
  return (
    <div className="vehicles-page">
      <div className="page-header">
        <div>
          <h1>Vehículos</h1>
          <p className="text-muted">Gestiona el inventario de tu concesionaria.</p>
        </div>
      </div>

      <Vehicles />
    </div>
  );
};

export default VehiclesPage;
