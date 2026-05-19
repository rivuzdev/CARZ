const prisma = require('../../config/prisma');
const settingsService = require('../settings/settings.service');
const vehiclesService = require('../vehicles/vehicles.service');
const leadsService = require('../leads/leads.service');
const testDrivesService = require('../test-drives/testDrives.service');

const ALLOWED_STATUSES = ['DISPONIBLE', 'RESERVADO'];

async function getSettings() {
  const settings = await settingsService.getSettings();

  return {
    dealershipName: settings.dealershipName,
    whatsapp: settings.whatsapp,
    address: settings.address,
    province: settings.province,
    logoUrl: settings.logoUrl,
    primaryColor: settings.primaryColor,
    currency: settings.currency,
  };
}

function buildWhereForVehicles({ search, minPrice, maxPrice, year, status, promotionTag, featured }) {
  const where = {
    deletedAt: null,
  };

  // status: only allow AVAILABLE or RESERVED by default
  if (status && ALLOWED_STATUSES.includes(status)) {
    where.estado = status;
  } else {
    where.estado = { in: ALLOWED_STATUSES };
  }

  if (search) {
    where.OR = [
      { marca: { contains: search, mode: 'insensitive' } },
      { modelo: { contains: search, mode: 'insensitive' } },
      { patente: { contains: search, mode: 'insensitive' } },
    ];
  }

  if (minPrice) {
    where.precioVenta = where.precioVenta || {};
    where.precioVenta.gte = Number(minPrice);
  }

  if (maxPrice) {
    where.precioVenta = where.precioVenta || {};
    where.precioVenta.lte = Number(maxPrice);
  }

  if (year) {
    where.anio = Number(year);
  }

  if (promotionTag) {
    where.promotionTag = promotionTag;
  }

  if (featured === 'true' || featured === true) {
    where.isFeatured = true;
  }

  return where;
}

async function getVehicles(params) {
  const where = buildWhereForVehicles(params);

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

async function getVehicleById(id) {
  const vehicle = await prisma.vehicle.findFirst({
    where: {
      id,
      deletedAt: null,
      estado: { in: ALLOWED_STATUSES },
    },
    include: {
      images: {
        orderBy: {
          sortOrder: 'asc',
        },
      },
    },
  });

  if (!vehicle) {
    const error = new Error('Vehicle not found');
    error.statusCode = 404;
    throw error;
  }

  return vehicle;
}

async function createLead(data) {
  // enforce NEW status
  const payload = {
    ...data,
    status: 'NEW',
  };

  return leadsService.create(payload);
}

async function createTestDrive(data) {
  // enforce PENDING_CONFIRMATION status
  const payload = {
    ...data,
    status: 'PENDING_CONFIRMATION',
  };

  return testDrivesService.create(payload);
}

module.exports = {
  getSettings,
  getVehicles,
  getVehicleById,
  createLead,
  createTestDrive,
};
