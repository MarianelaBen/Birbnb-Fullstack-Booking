import { NotificacionController } from "../controllers/NotificacionController.js";
import express from "express";
import { notificacionExceptionMiddleware } from "../middlewares/notificacionExceptionMiddleware.js";

export default function notificacionRoutes(getController) {
  const router = express.Router();

  router.get("/notificaciones", async (req, res, next) => {
    try {
      await getController(NotificacionController).findAll(req, res, next);
    } catch (error) {
      next(error);
    }
  });

  router.get("/notificaciones/:id", async (req, res, next) => {
    try {
      await getController(NotificacionController).findById(req, res, next);
    } catch (error) {
      next(error);
    }
  });
  router.patch("/notificaciones/:id", async (req, res, next) => {
    try {
      await getController(NotificacionController).update(req, res, next);
    } catch (error) {
      next(error);
    }
  });

  router.post("/notificaciones", async (req, res, next) => {
    try {
      await getController(NotificacionController).create(req, res, next);
    } catch (error) {
      next(error);
    }
  });

  router.use(notificacionExceptionMiddleware);

  return router;
}
