import { NotificacionController } from "../controllers/NotificacionController.js";
import express from 'express';

export default function notificacionRoutes(getController){
    const router = express.Router();
   
    router.get("/notificaciones", async (req, res, next) => {
        try{
            await getController(NotificacionController).findAll(req, res);
        }catch(error){
            next(error);
        }
    }
    );

    router.get("/notificaciones/:id", async (req, res, next) => {
        try{
            await getController(NotificacionController).findById(req, res);
        }catch(error){
            next(error);
        }

    }
    );
    router.patch("/notificaciones/:id", async (req, res, next) => {
        try{
            await getController(NotificacionController).update(req, res);
        }catch(error){
            next(error);
        }
    }
    );

    return router;
}