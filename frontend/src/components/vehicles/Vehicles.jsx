import React, { useCallback, useState, useEffect } from 'react';
import VehicleList from './VehicleList';
import AddVehicleWizard from './AddVehicleWizard';
import { getVehicles as getAllVehicles, createVehicle, updateVehicle } from '../../api/vehiclesApi';

/**
 * Vehicles - Contenedor padre que controla la vista List / Form
 * - Muestra `VehicleList` por defecto
 * - Cambia a `AddVehicleWizard` para crear/editar
 * - Mantiene `vehicles` localmente desde API
 */
export default function Vehicles({ initialVehicles = [] }) {
  const [view, setView] = useState('list'); // 'list' | 'form'
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [currentVehicle, setCurrentVehicle] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllVehicles();
      setVehicles(data?.data || data || []);
    } catch (err) {
      console.error('Error fetching vehicles:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  // Abrir formulario en modo 'crear'
  const handleAdd = useCallback(() => {
    setCurrentVehicle(null);
    setView('form');
  }, []);

  // Abrir formulario en modo 'editar' con los datos del vehículo
  const handleEdit = useCallback((vehicle) => {
    setCurrentVehicle(vehicle || null);
    setView('form');
  }, []);

  // Volver a la lista y limpiar selección
  const handleCancel = useCallback(() => {
    setCurrentVehicle(null);
    setView('list');
  }, []);

  // Guardar (crear o actualizar) con backend real y recargar la lista
  const handleSave = useCallback(async (formData) => {
    try {
      const response = currentVehicle?.id
        ? await updateVehicle(currentVehicle.id, formData)
        : await createVehicle(formData);

      const savedVehicle = response?.data || response;
      setCurrentVehicle(null);
      setView('list');
      await fetchVehicles();
      return savedVehicle;
    } catch (error) {
      console.error('Error saving vehicle:', error);
      throw error;
    }
  }, [currentVehicle, fetchVehicles]);

  return (
    <div className="vehicles-container">
      {view === 'list' && (
        <>
          {loading ? (
            <div className="flex justify-center py-8">Cargando vehículos...</div>
          ) : (
            <VehicleList
              vehicles={vehicles}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onView={(v) => console.log('Ver vehículo', v && v.id)}
            />
          )}
        </>
      )}

      {view === 'form' && (
        <AddVehicleWizard
          initialData={currentVehicle}
          onClose={handleCancel}
          onSave={handleSave}
          onSuccess={() => {}}
        />
      )}
    </div>
  );
}

