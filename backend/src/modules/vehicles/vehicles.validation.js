const { z } = require('zod');

const vehicleStatusEnum = z.enum(['AVAILABLE', 'RESERVED', 'SOLD']);

const promotionTagEnum = z.enum([
  'NONE',
  'OPPORTUNITY',
  'NEW_ARRIVAL',
  'OFFER',
  'PREMIUM',
]);

const combustibleEnum = z.enum(['NAFTA', 'DIESEL', 'HIBRIDO', 'ELECTRICO']);
const transmisionEnum = z.enum(['MANUAL', 'AUTOMATICA']);
const vehiculoEstadoEnum = z.enum([
  'DISPONIBLE',
  'RESERVADO',
  'VENDIDO',
  'EN_PREPARACION',
]);
const ubicacionVehiculoEnum = z.enum(['SALON', 'TALLER', 'LAVADERO', 'DEPOSITO']);

const vehiclePayloadBaseSchema = z
  .object({
    patente: z.string().min(1, 'Patente is required'),
    chasisVin: z.string().optional().nullable(),
    marca: z.string().min(1, 'Marca is required').optional(),
    brand: z.string().min(1, 'Brand is required').optional(),
    modelo: z.string().min(1, 'Modelo is required').optional(),
    model: z.string().min(1, 'Model is required').optional(),
    version: z.string().optional().nullable(),
    anio: z.coerce
      .number()
      .int('Año must be an integer')
      .min(1900, 'Año must be valid')
      .optional(),
    year: z.coerce
      .number()
      .int('Year must be an integer')
      .min(1900, 'Year must be valid')
      .optional(),
    kilometraje: z.coerce
      .number()
      .int('Kilometraje must be an integer')
      .min(0, 'Kilometraje cannot be negative')
      .default(0),
    mileage: z.coerce
      .number()
      .int('Mileage must be an integer')
      .min(0, 'Mileage cannot be negative')
      .optional(),
    combustible: combustibleEnum.default('NAFTA'),
    transmision: transmisionEnum.default('MANUAL'),
    color: z.string().optional().nullable(),
    puertas: z.coerce
      .number()
      .int('Puertas must be an integer')
      .min(1, 'Puertas must be at least 1')
      .optional(),
    precioVenta: z.coerce
      .number()
      .positive('Precio de venta must be greater than 0')
      .optional(),
    price: z.coerce
      .number()
      .positive('Price must be greater than 0')
      .optional(),
    precioCompra: z.coerce
      .number()
      .positive('Precio de compra must be greater than 0')
      .optional(),
    costoTotal: z.coerce
      .number()
      .positive('Costo total must be greater than 0')
      .optional(),
    estado: vehiculoEstadoEnum.default('DISPONIBLE'),
    status: vehicleStatusEnum.default('AVAILABLE'),
    ubicacion: ubicacionVehiculoEnum.default('SALON'),
    description: z.string().optional().nullable(),
    mainImageUrl: z.string().url('Invalid image URL').optional().nullable(),
    isFeatured: z.coerce.boolean().default(false),
    promotionTag: promotionTagEnum.default('NONE'),
  })
;

const vehiclePayloadSchema = vehiclePayloadBaseSchema.superRefine((data, ctx) => {
    if (!data.marca && !data.brand) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['marca'],
        message: 'Marca or brand is required',
      });
    }

    if (!data.modelo && !data.model) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['modelo'],
        message: 'Modelo or model is required',
      });
    }

    if (!data.anio && !data.year) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['anio'],
        message: 'Año or year is required',
      });
    }

    if (!data.precioVenta && !data.price) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['precioVenta'],
        message: 'PrecioVenta or price is required',
      });
    }
  });

const createVehicleSchema = vehiclePayloadSchema;
const updateVehicleSchema = vehiclePayloadBaseSchema.partial();

const updateVehicleStatusSchema = z.object({
  status: vehicleStatusEnum,
});

const createVehicleExpenseSchema = z.object({
  concepto: z.string().min(1, 'Concepto is required'),
  monto: z.coerce
    .number()
    .positive('Monto debe ser mayor a 0'),
  fecha: z.preprocess((value) => {
    if (!value) return undefined;
    return new Date(value);
  }, z.date().optional()),
});

const updateVehicleExpenseSchema = createVehicleExpenseSchema.partial();

module.exports = {
  createVehicleSchema,
  updateVehicleSchema,
  updateVehicleStatusSchema,
  createVehicleExpenseSchema,
  updateVehicleExpenseSchema,
};