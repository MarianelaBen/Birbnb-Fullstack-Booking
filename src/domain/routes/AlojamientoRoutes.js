import { AlojamientoController } from "../controllers/AlojamientoController.js";
import express from 'express'

export default function alojamientoRoutes(getController){
    const router = express.Router()

    router.get("/alojamientos", async (req, res, next) => {
        try{
            getController(AlojamientoController).findAll(req, res)
        }catch(error){
            next(error)
        }

    });

    router.get("/alojamientos/:id", async (req, res, next) =>{
        try{
            getController(AlojamientoController).findById(req, res)
        }catch(error){
            next(error)
        }
    });

    return router
}