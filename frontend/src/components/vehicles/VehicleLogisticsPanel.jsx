import React from 'react';

const estadoOptions = [
  { value: 'DISPONIBLE', label: 'Disponible', key: 'disponible' },
  { value: 'RESERVADO', label: 'Reservado', key: 'reservado' },
  { value: 'VENDIDO', label: 'Vendido', key: 'vendido' },
  { value: 'EN_PREPARACION', label: 'En preparación', key: 'en_preparacion' },
];

const ubicacionOptions = [
  { value: 'SALON', label: 'Salón (Exhibición principal)' },
  { value: 'TALLER', label: 'Taller (Mecánico)' },
  { value: 'LAVADERO', label: 'Lavadero' },
  { value: 'DEPOSITO', label: 'Depósito (Predio)' },
];

const helperText = {
  DISPONIBLE: 'Vehículo listo para mostrar y probar. Disponible para el cliente.',
  RESERVADO: 'Reservado para un comprador. No se ofrece públicamente.',
  VENDIDO: 'Registro finalizado. Vehículo vendido y fuera de stock.',
  EN_PREPARACION: 'En mantenimiento, limpieza o puesta a punto antes de exhibir.',
};

export function LogisticsStatusSection({ estado, onChangeEstado, ubicacion, onChangeUbicacion }) {
  return (
    <section className="logistics-card">
      <div className="logistics-card-header">
        <div>
          <h3 className="logistics-card-title">Estado de disponibilidad</h3>
          <p className="logistics-card-subtitle">Selecciona el estado actual del vehículo para la operación interna.</p>
        </div>
      </div>

      <div className="logistics-status-grid">
        {estadoOptions.map((option) => {
          const selected = estado === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChangeEstado(option.value)}
              className={`status-card ${selected ? 'selected' : ''} ${option.key}`}
            >
              <span className="status-card-label">{option.label}</span>
              <p className="status-card-text">{helperText[option.value]}</p>
            </button>
          );
        })}
      </div>

      <div className="logistics-location-panel">
        <div className="logistics-location-header">
          <div>
            <h4 className="logistics-location-title">Ubicación actual</h4>
            <p className="logistics-location-subtitle">Define dónde está el vehículo dentro del concesionario.</p>
          </div>
        </div>
        <select
          value={ubicacion}
          onChange={(e) => onChangeUbicacion(e.target.value)}
          className="logistics-select"
        >
          {ubicacionOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

export function LogisticsTimeline({ events = [] }) {
  return (
    <section className="logistics-card logistics-timeline-card">
      <div className="logistics-card-header">
        <div>
          <h3 className="logistics-card-title">Historial de movimientos</h3>
          <p className="logistics-card-subtitle">Sigue la ruta logística más reciente del vehículo.</p>
        </div>
      </div>

      <div className="timeline-list">
        {events.length > 0 ? (
          events.map((event, index) => (
            <article key={event.id ?? index} className="timeline-item">
              <span className="timeline-marker" />
              <div className="timeline-card">
                <div className="timeline-row">
                  <h4 className="timeline-title">{event.title}</h4>
                  <span className="timeline-date">{event.date}</span>
                </div>
                <p className="timeline-text">{event.description}</p>
              </div>
              {index < events.length - 1 && <span className="timeline-line" />}
            </article>
          ))
        ) : (
          <div className="timeline-empty">Aún no hay movimientos registrados para este vehículo.</div>
        )}
      </div>
    </section>
  );
}
