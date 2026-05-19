const prisma = require('../../config/prisma');
const notificationsService = require('../notifications/notifications.service');

async function findAll() {
  return prisma.sale.findMany({
    orderBy: {
      saleDate: 'desc',
    },
    include: {
      vehicle: true,
      lead: true,
    },
  });
}

async function findById(id) {
  const sale = await prisma.sale.findUnique({
    where: { id },
    include: {
      vehicle: true,
      lead: true,
    },
  });

  if (!sale) {
    const error = new Error('Sale not found');
    error.statusCode = 404;
    throw error;
  }

  return sale;
}

async function validateVehicleForSale(vehicleId) {
  const vehicle = await prisma.vehicle.findFirst({
    where: {
      id: vehicleId,
      deletedAt: null,
    },
  });

  if (!vehicle) {
    const error = new Error('Vehicle not found');
    error.statusCode = 404;
    throw error;
  }

  if (vehicle.estado === 'VENDIDO') {
    const error = new Error('Vehicle is already sold');
    error.statusCode = 409;
    throw error;
  }

  const existingSale = await prisma.sale.findFirst({
    where: {
      vehicleId,
    },
  });

  if (existingSale) {
    const error = new Error('Vehicle already has a sale registered');
    error.statusCode = 409;
    throw error;
  }

  return vehicle;
}

async function validateLead(leadId, vehicleId) {
  if (!leadId) return null;

  const lead = await prisma.lead.findUnique({
    where: {
      id: leadId,
    },
  });

  if (!lead) {
    const error = new Error('Lead not found');
    error.statusCode = 404;
    throw error;
  }

  if (lead.vehicleId && lead.vehicleId !== vehicleId) {
    const error = new Error('Lead is not associated with this vehicle');
    error.statusCode = 409;
    throw error;
  }

  return lead;
}

async function create(data) {
  const vehicle = await validateVehicleForSale(data.vehicleId);

  await validateLead(data.leadId, data.vehicleId);

  const sale = await prisma.$transaction(async (tx) => {
    const createdSale = await tx.sale.create({
      data: {
        vehicleId: data.vehicleId,
        leadId: data.leadId || null,
        finalPrice: data.finalPrice,
        notes: data.notes,
      },
      include: {
        vehicle: true,
        lead: true,
      },
    });

    const updatedVehicle = await tx.vehicle.update({
      where: {
        id: data.vehicleId,
      },
      data: {
        estado: 'VENDIDO',
        soldAt: new Date(),
      },
    });

    if (data.leadId) {
      await tx.lead.update({
        where: {
          id: data.leadId,
        },
        data: {
          status: 'CLOSED',
        },
      });
    }

    return {
      createdSale,
      updatedVehicle,
    };
  });

  await notificationsService.createVehicleSoldNotification(sale.updatedVehicle);

  return findById(sale.createdSale.id);
}

module.exports = {
  findAll,
  findById,
  create,
};