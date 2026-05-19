const vehiclesService = require('./vehicles.service');
const parseId = require('../../utils/parseId');
const {
  createVehicleSchema,
  updateVehicleSchema,
  updateVehicleStatusSchema,
  createVehicleExpenseSchema,
  updateVehicleExpenseSchema,
} = require('./vehicles.validation');

async function findAll(req, res, next) {
  try {
    const { search, status } = req.query;

    const vehicles = await vehiclesService.findAll({
      search,
      status,
    });

    return res.status(200).json(vehicles);
  } catch (error) {
    return next(error);
  }
}

async function findById(req, res, next) {
  try {
    const id = parseId(req.params.id, 'vehicle ID');

    const vehicle = await vehiclesService.findById(id);

    return res.status(200).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function create(req, res, next) {
  try {
    const data = createVehicleSchema.parse(req.body);

    const vehicle = await vehiclesService.create(data);

    return res.status(201).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  try {
    const id = parseId(req.params.id, 'vehicle ID');
    const data = updateVehicleSchema.parse(req.body);

    const vehicle = await vehiclesService.update(id, data);

    return res.status(200).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function updateStatus(req, res, next) {
  try {
    const id = parseId(req.params.id, 'vehicle ID');
    const { status } = updateVehicleStatusSchema.parse(req.body);

    const vehicle = await vehiclesService.updateStatus(id, status);

    return res.status(200).json(vehicle);
  } catch (error) {
    return next(error);
  }
}

async function findGastos(req, res, next) {
  try {
    const id = parseId(req.params.id, 'vehicle ID');

    const gastos = await vehiclesService.findGastosByVehicleId(id);

    return res.status(200).json(gastos);
  } catch (error) {
    return next(error);
  }
}

async function createGasto(req, res, next) {
  try {
    const vehicleId = parseId(req.params.id, 'vehicle ID');
    const data = createVehicleExpenseSchema.parse(req.body);

    const gasto = await vehiclesService.createGasto(vehicleId, data);

    return res.status(201).json(gasto);
  } catch (error) {
    return next(error);
  }
}

async function updateGasto(req, res, next) {
  try {
    const vehicleId = parseId(req.params.id, 'vehicle ID');
    const gastoId = parseId(req.params.gastoId, 'gasto ID');
    const data = updateVehicleExpenseSchema.parse(req.body);

    const gasto = await vehiclesService.updateGasto(gastoId, data);

    return res.status(200).json(gasto);
  } catch (error) {
    return next(error);
  }
}

async function deleteGasto(req, res, next) {
  try {
    parseId(req.params.id, 'vehicle ID');
    const gastoId = parseId(req.params.gastoId, 'gasto ID');

    await vehiclesService.deleteGasto(gastoId);

    return res.status(200).json({
      message: 'Gasto eliminado exitosamente',
    });
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  try {
    const id = parseId(req.params.id, 'vehicle ID');

    await vehiclesService.remove(id);

    return res.status(200).json({
      message: 'Vehicle deleted successfully',
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  updateStatus,
  findGastos,
  createGasto,
  updateGasto,
  deleteGasto,
  remove,
};
