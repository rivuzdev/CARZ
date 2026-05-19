import React, { useMemo, useState } from 'react';

/**
 * VehicleList
 * Un componente independiente para mostrar el catálogo interno de vehículos.
 * Props:
 * - vehicles: Array de objetos vehicle (id, brand, model, version, year, mileage, patente, price, ubicacion, status, combustible, mainImageUrl)
 * - onAdd: función cuando se hace click en + Agregar Vehículo
 * - onEdit: función (vehicle) para editar
 * - onView: función (vehicle) para ver detalles
 */
export default function VehicleList({ vehicles = [], onAdd = () => {}, onEdit = () => {}, onView = () => {} }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [fuel, setFuel] = useState('');

  const filtered = useMemo(() => {
    const q = (search || '').trim().toLowerCase();
    return (vehicles || []).filter((v) => {
      const text = `${v.brand || ''} ${v.model || ''} ${v.patente || ''}`.toLowerCase();
      if (q && !text.includes(q)) return false;
      if (status && (v.status || '').toString().toLowerCase() !== status.toLowerCase()) return false;
      if (fuel && (v.combustible || '').toString().toLowerCase() !== fuel.toLowerCase()) return false;
      return true;
    });
  }, [vehicles, search, status, fuel]);

  const renderStatusBadge = (s) => {
    const key = (s || '').toString().toUpperCase();
    switch (key) {
      case 'AVAILABLE':
      case 'DISPONIBLE':
        return (<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800">DISPONIBLE</span>);
      case 'RESERVED':
      case 'RESERVADO':
        return (<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-amber-100 text-amber-800">RESERVADO</span>);
      case 'EN_PREPARATION':
      case 'EN_PREPARACION':
        return (<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-slate-100 text-slate-800">EN PREPARACIÓN</span>);
      case 'SOLD':
      case 'VENDIDO':
        return (<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-red-100 text-red-800">VENDIDO</span>);
      default:
        return (<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-slate-50 text-slate-700">--</span>);
    }
  };

  return (
    <div className="w-full">
      {/* Header / filtros */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Inventario de Vehículos</h2>
          <p className="text-sm text-slate-500">Catálogo interno del stock. Filtra y busca rápidamente.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              className="pl-3 pr-3 py-2 rounded-lg border border-slate-200 shadow-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Buscar por marca, modelo o patente..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="AVAILABLE">Disponible</option>
            <option value="RESERVED">Reservado</option>
            <option value="EN_PREPARATION">En preparación</option>
            <option value="SOLD">Vendido</option>
          </select>

          <select
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none"
            value={fuel}
            onChange={(e) => setFuel(e.target.value)}
          >
            <option value="">Todos los combustibles</option>
            <option value="NAFTA">Nafta</option>
            <option value="DIESEL">Diésel</option>
            <option value="HIBRIDO">Híbrido</option>
            <option value="ELECTRICO">Eléctrico</option>
          </select>

          <button
            onClick={() => onAdd()}
            className="ml-2 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg"
          >
            + Agregar Vehículo
          </button>
        </div>
      </div>

      {/* Tabla responsiva */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Foto</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Marca / Modelo</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Año</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Kilometraje</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Patente</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Precio</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Ubicación</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-slate-600">Estado</th>
              <th className="px-4 py-3 text-right text-sm font-semibold text-slate-600">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 align-middle">
                  <img
                    src={v.mainImageUrl || 'https://via.placeholder.com/200x120?text=Sin+Imagen'}
                    alt={`${v.brand} ${v.model}`}
                    className="w-32 h-20 object-cover rounded-md border"
                  />
                </td>
                <td className="px-4 py-3 align-middle">
                  <div className="text-sm font-semibold text-slate-900">{v.brand} {v.model}</div>
                  <div className="text-xs text-slate-500">{v.version || ''}</div>
                </td>
                <td className="px-4 py-3 align-middle text-sm text-slate-700">{v.year || '-'}</td>
                <td className="px-4 py-3 align-middle text-sm text-slate-700">{v.mileage?.toLocaleString?.('es-AR') ?? v.mileage ?? 0} km</td>
                <td className="px-4 py-3 align-middle text-sm text-slate-700">{v.patente || '-'}</td>
                <td className="px-4 py-3 align-middle text-sm text-slate-900 font-semibold">{typeof v.price === 'number' ? new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(v.price) : v.price}</td>
                <td className="px-4 py-3 align-middle text-sm text-slate-700">{v.ubicacion || '-'}</td>
                <td className="px-4 py-3 align-middle">{renderStatusBadge(v.status)}</td>
                <td className="px-4 py-3 align-middle text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); onEdit(v); }}
                      className="px-3 py-1 rounded-md text-sm font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800"
                    >
                      Editar
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onView(v); }}
                      className="px-3 py-1 rounded-md text-sm font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                    >
                      Ver más
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="px-6 py-8 text-center text-slate-500">No se encontraron vehículos.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
