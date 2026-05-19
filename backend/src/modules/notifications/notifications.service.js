const prisma = require('../../config/prisma');

async function findAll() {
  return prisma.notification.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      lead: {
        include: {
          vehicle: true,
        },
      },
      vehicle: true,
    },
  });
}

async function findLatest() {
  return prisma.notification.findMany({
    take: 3,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      lead: {
        include: {
          vehicle: true,
        },
      },
      vehicle: true,
    },
  });
}

async function markAsRead(id) {
  const notification = await prisma.notification.findUnique({
    where: { id },
  });

  if (!notification) {
    const error = new Error('Notification not found');
    error.statusCode = 404;
    throw error;
  }

  return prisma.notification.update({
    where: { id },
    data: {
      isRead: true,
    },
  });
}

async function markAllAsRead() {
  const result = await prisma.notification.updateMany({
    where: {
      isRead: false,
    },
    data: {
      isRead: true,
    },
  });

  return {
    message: 'All notifications marked as read',
    updatedCount: result.count,
  };
}

async function createNewLeadNotification(lead) {
  const vehicleName = lead.vehicle
    ? `${lead.vehicle.marca} ${lead.vehicle.modelo} ${lead.vehicle.anio}`
    : 'consulta general';

  return prisma.notification.create({
    data: {
      type: 'NEW_LEAD',
      title: 'Nuevo lead',
      message: `${lead.fullName} está interesado en ${vehicleName}`,
      leadId: lead.id,
      vehicleId: lead.vehicleId || null,
      isRead: false,
    },
  });
}

async function createVehicleSoldNotification(vehicle) {
  return prisma.notification.create({
    data: {
      type: 'VEHICLE_SOLD',
      title: 'Vehículo vendido',
      message: `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} fue marcado como vendido`,
      vehicleId: vehicle.id,
      isRead: false,
    },
  });
}

async function createVehicleReservedNotification(vehicle) {
  return prisma.notification.create({
    data: {
      type: 'VEHICLE_RESERVED',
      title: 'Vehículo reservado',
      message: `${vehicle.marca} ${vehicle.modelo} ${vehicle.anio} fue marcado como reservado`,
      vehicleId: vehicle.id,
      isRead: false,
    },
  });
}

module.exports = {
  findAll,
  findLatest,
  markAsRead,
  markAllAsRead,
  createNewLeadNotification,
  createVehicleSoldNotification,
  createVehicleReservedNotification,
};