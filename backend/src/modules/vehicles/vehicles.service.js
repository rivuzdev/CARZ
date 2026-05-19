const prisma = require('../../config/prisma');
const notificationsService = require('../notifications/notifications.service');

const STATUS_TO_ESTADO = {
  AVAILABLE: 'DISPONIBLE',
  RESERVED: 'RESERVADO',
  SOLD: 'VENDIDO',
};

function mapToVehiculoEstado(status) {
  if (!status) return undefined;
  return STATUS_TO_ESTADO[status] || status;
}

function normalizeVehiclePayload(data) {
  return {
    patente: data.patente,
    chasisVin: data.chasisVin,
    marca: data.marca || data.brand,
    modelo: data.modelo || data.model,
    version: data.version,
    anio: data.anio || data.year,
    kilometraje: data.kilometraje != null ? data.kilometraje : data.mileage,
    combustible: data.combustible,
    transmision: data.transmision,
    color: data.color,
    puertas: data.puertas,
    precioVenta: data.precioVenta != null ? data.precioVenta : data.price,
    precioCompra: data.precioCompra,
    costoTotal: data.costoTotal,
    estado: data.estado || mapToVehiculoEstado(data.status),
    ubicacion: data.ubicacion,
    description: data.description,
    mainImageUrl: data.mainImageUrl,
    isFeatured: data.isFeatured,
    promotionTag: data.promotionTag,
  };
}

function buildVehicleWhere({ search, status }) {
  const where = {
    deletedAt: null,
  };

  if (status) {
    where.estado = mapToVehiculoEstado(status);
  }

  if (search) {
    where.OR = [
      {
        marca: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        modelo: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        patente: {
          contains: search,
          mode: 'insensitive',
        },
      },
    ];
  }

  return where;
}

async function findAll({ search, status }) {
  const where = buildVehicleWhere({ search, status });

  return prisma.vehicle.findMany({
    where,
    orderBy: [
      { isFeatured: 'desc' },
      { createdAt: 'desc' },
    ],
    include: {
      images: {
        orderBy: {
          sortOrder: 'asc',
        },
      },
    },
  });
}

async function findById(id) {
  const vehicle = await prisma.vehicle.findFirst({
    where: {
      id,
      deletedAt: null,
    },
    include: {
      images: {
        orderBy: {
          sortOrder: 'asc',
        },
      },
      leads: true,
      sales: true,
      gastos: true,
    },
  });

  if (!vehicle) {
    const error = new Error('Vehicle not found');
    error.statusCode = 404;
    throw error;
  }

  return vehicle;
}

async function create(data) {
  const payload = normalizeVehiclePayload(data);

  return prisma.vehicle.create({
    data: {
      ...payload,
      publishedAt: new Date(),
      soldAt: payload.estado === 'VENDIDO' ? new Date() : null,
    },
  });
}

async function update(id, data) {
  const currentVehicle = await findById(id);
  const payload = normalizeVehiclePayload(data);

  const updateData = {
    ...payload,
  };

  if (payload.estado === 'VENDIDO') {
    updateData.soldAt = new Date();
  }

  if (payload.estado && payload.estado !== 'VENDIDO') {
    updateData.soldAt = null;
  }

  const updatedVehicle = await prisma.vehicle.update({
    where: { id },
    data: updateData,
  });

  if (payload.estado && currentVehicle.estado !== payload.estado) {
    if (payload.estado === 'RESERVADO') {
      await notificationsService.createVehicleReservedNotification(updatedVehicle);
    }

    if (payload.estado === 'VENDIDO') {
      await notificationsService.createVehicleSoldNotification(updatedVehicle);
    }
  }

  return updatedVehicle;
}

async function updateStatus(id, status) {
  const currentVehicle = await findById(id);
  const estado = mapToVehiculoEstado(status);

  const updatedVehicle = await prisma.vehicle.update({
    where: { id },
    data: {
      estado,
      soldAt: estado === 'VENDIDO' ? new Date() : null,
    },
  });

  if (currentVehicle.estado !== estado) {
    if (estado === 'RESERVADO') {
      await notificationsService.createVehicleReservedNotification(updatedVehicle);
    }

    if (estado === 'VENDIDO') {
      await notificationsService.createVehicleSoldNotification(updatedVehicle);
    }
  }

  return updatedVehicle;
}

async function remove(id) {
  await findById(id);

  return prisma.vehicle.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });
}

async function findGastosByVehicleId(vehicleId) {
  await findById(vehicleId);

  return prisma.gastoVehiculo.findMany({
    where: { vehiculoId: vehicleId },
    orderBy: {
      fecha: 'desc',
    },
  });
}

async function findGastoById(gastoId) {
  const gasto = await prisma.gastoVehiculo.findUnique({
    where: { id: gastoId },
  });

  if (!gasto) {
    const error = new Error('GastoVehiculo not found');
    error.statusCode = 404;
    throw error;
  }

  return gasto;
}

async function createGasto(vehicleId, data) {
  await findById(vehicleId);

  return prisma.gastoVehiculo.create({
    data: {
      vehiculoId: vehicleId,
      concepto: data.concepto,
      monto: data.monto,
      fecha: data.fecha || new Date(),
    },
  });
}

async function updateGasto(gastoId, data) {
  await findGastoById(gastoId);

  return prisma.gastoVehiculo.update({
    where: { id: gastoId },
    data: {
      concepto: data.concepto,
      monto: data.monto,
      fecha: data.fecha,
    },
  });
}

async function deleteGasto(gastoId) {
  await findGastoById(gastoId);

  return prisma.gastoVehiculo.delete({
    where: { id: gastoId },
  });
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  updateStatus,
  remove,
  findGastosByVehicleId,
  createGasto,
  updateGasto,
  deleteGasto,
};