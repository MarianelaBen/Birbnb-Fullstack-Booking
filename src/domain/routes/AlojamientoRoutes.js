import { AlojamientoController } from "../controllers/AlojamientoController.js";
import express from 'express'

export default function alojamientoRoutes(getController){
    const router = express.Router()

    router.get("/alojamientos", (req, res) => {
        getController(AlojamientoController).findAll(req, res)
    });

    router.get("/alojamientos/:id", (req, res) =>{
        getController(AlojamientoController).findById(req, res)
    });

    return router
}