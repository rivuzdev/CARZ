import React, { useState } from 'react';
import { X, Lock, Plus, Trash2 } from 'lucide-react';
import { createVehicle, updateVehicle } from '../../api/vehiclesApi';
import { LogisticsStatusSection, LogisticsTimeline } from './VehicleLogisticsPanel';
import './AddVehicleWizard.css';

const combustibleOptions = [
  { value: 'NAFTA', label: 'Nafta' },
  { value: 'DIESEL', label: 'Diésel' },
  { value: 'HIBRIDO', label: 'Híbrido' },
  { value: 'ELECTRICO', label: 'Eléctrico' },
];

const transmisionOptions = [
  { value: 'MANUAL', label: 'Manual' },
  { value: 'AUTOMATICA', label: 'Automática' },
];

const estadoOptions = [
  { value: 'DISPONIBLE', label: 'DISPONIBLE' },
  { value: 'RESERVADO', label: 'RESERVADO' },
  { value: 'VENDIDO', label: 'VENDIDO' },
  { value: 'EN_PREPARACION', label: 'EN_PREPARACIÓN' },
];

const ubicacionOptions = [
  { value: 'SALON', label: 'SALÓN' },
  { value: 'TALLER', label: 'TALLER' },
  { value: 'LAVADERO', label: 'LAVADERO' },
  { value: 'DEPOSITO', label: 'DEPÓSITO' },
];

const tabs = [
  { key: 'technical', label: 'Datos Técnicos' },
  { key: 'commercial', label: 'Comercial y Ubicación' },
  { key: 'logistica', label: 'Logística' },
  { key: 'costs', label: 'Costos y Gastos (Admin)' },
];

const safeNumber = (value) => {
  if (value === '' || value == null) return '';
  return Number(value).toString();
};

const AddVehicleWizard = ({ initialData, onClose, onSuccess, onSave }) => {
  const [activeTab, setActiveTab] = useState('technical');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState(() => ({
    marca: initialData?.marca || initialData?.brand || '',
    modelo: initialData?.modelo || initialData?.model || '',
    version: initialData?.version || '',
    anio: safeNumber(initialData?.anio || initialData?.year || new Date().getFullYear()),
    kilometraje: safeNumber(initialData?.kilometraje || initialData?.mileage || 0),
    patente: initialData?.patente || '',
    chasisVin: initialData?.chasisVin || '',
    combustible: initialData?.combustible || 'NAFTA',
    transmision: initialData?.transmision || 'MANUAL',
    color: initialData?.color || '',
    puertas: safeNumber(initialData?.puertas || ''),
    precioVenta: safeNumber(initialData?.precioVenta || initialData?.price || ''),
    estado: initialData?.estado || (initialData?.status === 'RESERVED' ? 'RESERVADO' : initialData?.status === 'SOLD' ? 'VENDIDO' : 'DISPONIBLE'),
    ubicacion: initialData?.ubicacion || 'SALON',
    precioCompra: safeNumber(initialData?.precioCompra || ''),
    description: initialData?.description || '',
    mainImageUrl: initialData?.mainImageUrl || '',
    imageUrls: initialData?.imageUrls || (initialData?.mainImageUrl ? [initialData.mainImageUrl] : ['']),
    gastos: initialData?.gastos?.map((item) => ({ concepto: item.concepto || '', monto: safeNumber(item.monto || '') })) || [{ concepto: '', monto: '' }],
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'anio' || name === 'kilometraje' || name === 'precioVenta' || name === 'precioCompra' || name === 'puertas'
        ? value.replace(/^0+(?!$)/, '')
        : value,
    }));
  };

  const handleExpenseChange = (index, event) => {
    const { name, value } = event.target;
    setFormData((prev) => {
      const updated = [...prev.gastos];
      updated[index] = {
        ...updated[index],
        [name]: name === 'monto' ? value.replace(/^0+(?!$)/, '') : value,
      };
      return { ...prev, gastos: updated };
    });
  };

  const handleAddExpense = () => {
    setFormData((prev) => ({
      ...prev,
      gastos: [...prev.gastos, { concepto: '', monto: '' }],
    }));
  };

  const handleRemoveExpense = (index) => {
    setFormData((prev) => ({
      ...prev,
      gastos: prev.gastos.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const handleImageUrlChange = (index, event) => {
    const { value } = event.target;
    setFormData((prev) => {
      const updated = [...prev.imageUrls];
      updated[index] = value;
      return { ...prev, imageUrls: updated };
    });
  };

  const handleAddImageField = () => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: [...prev.imageUrls, ''],
    }));
  };

  const handleRemoveImageField = (index) => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const setAsMainImage = (url) => {
    setFormData((prev) => ({
      ...prev,
      mainImageUrl: url,
    }));
  };

  const logisticsEvents = initialData?.logisticsEvents || [
    { id: 1, title: 'Ingresó a Depósito', date: '03 may', description: 'Recepción del vehículo en el predio y registro logístico.' },
    { id: 2, title: 'Pasó a Lavadero', date: '04 may', description: 'Limpieza y preparación antes de exhibición.' },
    { id: 3, title: 'Disponible en Salón', date: '06 may', description: 'Ubicado en el salón principal listo para mostrar.' },
  ];

  const tabContent = {
    technical: (
      <div className="tab-panel">
        <div className="form-grid">
          <div className="form-group">
            <label>Marca</label>
            <input name="marca" value={formData.marca} onChange={handleChange} placeholder="Ej: Toyota" />
          </div>
          <div className="form-group">
            <label>Modelo</label>
            <input name="modelo" value={formData.modelo} onChange={handleChange} placeholder="Ej: Corolla" />
          </div>
          <div className="form-group">
            <label>Versión</label>
            <input name="version" value={formData.version} onChange={handleChange} placeholder="Ej: XEI" />
          </div>
          <div className="form-group">
            <label>Año</label>
            <input type="number" name="anio" value={formData.anio} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Kilometraje</label>
            <input type="number" name="kilometraje" value={formData.kilometraje} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Patente</label>
            <input name="patente" value={formData.patente} onChange={handleChange} placeholder="ABC123" />
          </div>
          <div className="form-group">
            <label>Chasis/VIN</label>
            <input name="chasisVin" value={formData.chasisVin} onChange={handleChange} placeholder="ABCDEFG1234567890" />
          </div>
          <div className="form-group">
            <label>Combustible</label>
            <select name="combustible" value={formData.combustible} onChange={handleChange}>
              {combustibleOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Transmisión</label>
            <select name="transmision" value={formData.transmision} onChange={handleChange}>
              {transmisionOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Color</label>
            <input name="color" value={formData.color} onChange={handleChange} placeholder="Ej: Blanco" />
          </div>
          <div className="form-group">
            <label>Puertas</label>
            <input type="number" name="puertas" value={formData.puertas} onChange={handleChange} />
          </div>
        </div>
      </div>
    ),
    commercial: (
      <div className="tab-panel">
        <div className="form-grid">
          <div className="form-group">
            <label>Precio de venta (ARS)</label>
            <input type="number" name="precioVenta" value={formData.precioVenta} onChange={handleChange} placeholder="0" />
          </div>
          <div className="form-group">
            <label>Estado</label>
            <select name="estado" value={formData.estado} onChange={handleChange}>
              {estadoOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Ubicación</label>
            <select name="ubicacion" value={formData.ubicacion} onChange={handleChange}>
              {ubicacionOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group full-width">
            <label>Notas internas</label>
            <textarea name="description" rows="4" value={formData.description || ''} onChange={handleChange} placeholder="Descripción breve para uso interno." />
          </div>

          <div className="form-group full-width">
            <label>Fotos del vehículo</label>
            <p className="text-muted text-sm">Añadí URLs de imágenes para que la ficha tenga una foto principal y vistas adicionales.</p>
            <div className="image-urls-list space-y-3">
              {formData.imageUrls.map((imageUrl, index) => (
                <div key={`image-url-${index}`} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => handleImageUrlChange(index, e)}
                      placeholder="https://..."
                      className="w-full rounded-lg border border-slate-200 px-3 py-2"
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setAsMainImage(imageUrl)}
                    >
                      Usar como principal
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm text-red-600"
                      onClick={() => handleRemoveImageField(index)}
                    >
                      Eliminar
                    </button>
                  </div>
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={`Preview ${index + 1}`}
                      className="w-full max-h-48 object-cover rounded-lg border"
                    />
                  )}
                </div>
              ))}
            </div>
            <button type="button" className="btn btn-secondary mt-3" onClick={handleAddImageField}>
              + Añadir otra foto
            </button>
          </div>
        </div>
      </div>
    ),
    logistica: (
      <div className="tab-panel space-y-6">
        <LogisticsStatusSection
          estado={formData.estado}
          onChangeEstado={(value) => setFormData((prev) => ({ ...prev, estado: value }))}
          ubicacion={formData.ubicacion}
          onChangeUbicacion={(value) => setFormData((prev) => ({ ...prev, ubicacion: value }))}
        />
        <LogisticsTimeline events={logisticsEvents} />
      </div>
    ),
    costs: (
      <div className="tab-panel">
        <div className="admin-panel">
          <div className="admin-panel-header">
            <div>
              <span className="admin-badge"><Lock size={14} /> Solo Admin</span>
              <h3>Costos y gastos</h3>
              <p className="text-muted">Esta sección está destinada a la gestión administrativa.</p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Precio de compra (ARS)</label>
              <input type="number" name="precioCompra" value={formData.precioCompra} onChange={handleChange} placeholder="0" />
              <span className="help-text">Usalo para llevar control del margen y el costo real del vehículo.</span>
            </div>
          </div>

          <div className="expenses-panel">
            <div className="expenses-header">
              <div>
                <h4>Gastos extra</h4>
                <p className="text-muted">Registra los costos adicionales por reparaciones, limpieza o papeles.</p>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddExpense}>
                <Plus size={14} /> Añadir gasto
              </button>
            </div>

            <div className="expenses-table-wrapper">
              <table className="expenses-table">
                <thead>
                  <tr>
                    <th>Concepto</th>
                    <th>Monto (ARS)</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {formData.gastos.map((expense, index) => (
                    <tr key={`expense-${index}`} className="expense-row">
                      <td>
                        <input
                          name="concepto"
                          value={expense.concepto}
                          onChange={(e) => handleExpenseChange(index, e)}
                          placeholder="Ej: Lavado, cambio de aceite"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          name="monto"
                          value={expense.monto}
                          onChange={(e) => handleExpenseChange(index, e)}
                          placeholder="0"
                        />
                      </td>
                      <td>
                        <button type="button" className="icon-btn" onClick={() => handleRemoveExpense(index)}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    ),
  };

  const handleSubmit = async () => {
    setLoading(true);

    const mainImageUrl = formData.imageUrls?.find((url) => url?.trim()) || formData.mainImageUrl || undefined;

    const payload = {
      marca: formData.marca,
      modelo: formData.modelo,
      version: formData.version,
      anio: Number(formData.anio) || new Date().getFullYear(),
      kilometraje: Number(formData.kilometraje) || 0,
      patente: formData.patente,
      chasisVin: formData.chasisVin,
      combustible: formData.combustible,
      transmision: formData.transmision,
      color: formData.color,
      puertas: Number(formData.puertas) || 0,
      precioVenta: Number(formData.precioVenta) || 0,
      estado: formData.estado,
      ubicacion: formData.ubicacion,
      precioCompra: Number(formData.precioCompra) || 0,
      description: formData.description,
      mainImageUrl,
      isFeatured: initialData?.isFeatured || false,
      promotionTag: initialData?.promotionTag || 'NONE',
      // Nota: la sección de gastos es visual y se puede integrar con endpoints de gastos más adelante.
    };

    const payloadWithLegacy = {
      ...payload,
      brand: payload.marca,
      model: payload.modelo,
      year: payload.anio,
      price: payload.precioVenta,
    };

    try {
      if (onSave) {
        await onSave(payloadWithLegacy);
      } else if (initialData?.id) {
        await updateVehicle(initialData.id, payloadWithLegacy);
      } else {
        await createVehicle(payloadWithLegacy);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving vehicle:', error);
      alert('Hubo un error al guardar el vehículo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wizard-overlay">
      <div className="wizard-container max-w-4xl">
        <div className="wizard-header">
          <div>
            <h2>{initialData ? 'Editar vehículo' : 'Nuevo vehículo'}</h2>
            <p className="text-muted text-sm">{initialData ? 'Modificá los datos del vehículo seleccionado.' : 'Completa el formulario por pestañas para registrar un vehículo.'}</p>
          </div>
          <button className="icon-close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="tabs-nav">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tab-button ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="wizard-body">
          {tabContent[activeTab]}
        </div>

        <div className="wizard-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancelar</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Guardando...' : initialData ? 'Guardar cambios' : 'Guardar vehículo'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddVehicleWizard;
