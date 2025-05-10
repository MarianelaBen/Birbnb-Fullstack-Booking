import express from 'express';
import { ReservaController } from '../controllers/ReservaController.js';

/**
 * Rutas para manejo de reservas.
 *  - GET /reservas           -> listado paginado, opcional ?user=ID
 *  - GET /reservas/:id       -> detalle por ID
 *  - POST /reservas          -> crear reserva
 *  - PUT /reservas/:id       -> actualizar reserva
 *  - DELETE /reservas/:id    -> eliminar/cancelar reserva
 */
export default function reservaRoutes(getController) {
  const router = express.Router();

  // Listado de reservas, opcionalmente filtrado por ?user=<userId>
  router.get('/reservas', async (req, res, next) => {
    try {
      await getController(ReservaController).findAll(req, res);
    } catch (err) {
      next(err);
    }
  });

  // Detalle de una reserva por su ID
  router.get('/reservas/:id', async (req, res, next) => {
    try {
      await getController(ReservaController).findById(req, res);
    } catch (err) {
      next(err);
    }
  });

  // Crear una nueva reserva
  router.post('/reservas', async (req, res, next) => {
    try {
      await getController(ReservaController).create(req, res);
    } catch (err) {
      next(err);
    }
  });

  // Actualizar fechas de una reserva existente
  router.put('/reservas/:id', async (req, res, next) => {
    try {
      await getController(ReservaController).update(req, res);
    } catch (err) {
      next(err);
    }
  });

  // Cancelar/eliminar una reserva
  router.delete('/reservas/:id', async (req, res, next) => {
    try {
      await getController(ReservaController).delete(req, res);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
