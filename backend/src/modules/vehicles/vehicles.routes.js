const express = require('express');

const vehiclesController = require('./vehicles.controller');
const authMiddleware = require('../../middlewares/auth.middleware');
const requireRole = require('../../middlewares/role.middleware');

const router = express.Router();

router.get(
  '/',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  vehiclesController.findAll
);

router.get(
  '/:id',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  vehiclesController.findById
);

router.post(
  '/',
  authMiddleware,
  requireRole('ADMIN'),
  vehiclesController.create
);

router.put(
  '/:id',
  authMiddleware,
  requireRole('ADMIN'),
  vehiclesController.update
);

router.patch(
  '/:id/status',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  vehiclesController.updateStatus
);


router.get(
  '/:id/gastos',
  authMiddleware,
  requireRole('ADMIN', 'SELLER', 'VIEWER'),
  vehiclesController.findGastos
);

router.post(
  '/:id/gastos',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  vehiclesController.createGasto
);

router.put(
  '/:id/gastos/:gastoId',
  authMiddleware,
  requireRole('ADMIN', 'SELLER'),
  vehiclesController.updateGasto
);

router.delete(
  '/:id/gastos/:gastoId',
  authMiddleware,
  requireRole('ADMIN'),
  vehiclesController.deleteGasto
);
router.delete(
  '/:id',
  authMiddleware,
  requireRole('ADMIN'),
  vehiclesController.remove
);

module.exports = router;