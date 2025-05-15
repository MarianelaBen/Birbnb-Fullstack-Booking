import { AlojamientoController } from "../controllers/AlojamientoController.js";
import express from "express";
import { alojamientoExceptionMiddleware } from "../middlewares/alojamientoExceptionMiddleware.js";

export default function alojamientoRoutes(getController) {
  const router = express.Router();

  router.get("/alojamientos", async (req, res, next) => {
    try {
      await getController(AlojamientoController).findAll(req, res, next);
    } catch (error) {
      next(error);
    }
  });

  router.get("/alojamientos/:id", async (req, res, next) => {
    try {
      await getController(AlojamientoController).findById(req, res, next);
    } catch (error) {
      next(error);
    }
  });

  router.use(alojamientoExceptionMiddleware);

  return router;
}
