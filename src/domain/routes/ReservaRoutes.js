import { ReservaController } from "../controllers/ReservaController.js";
import express from 'express'

export default function reservaRoutes(getController){

    const router = express.Router()
    
    router.get("/reservas/:user", async (req, res, next) => {
        try{
            await getController(ReservaController).findAll(req, res)
        } catch (error){
            next(error)
        }

    });
        
    router.get("/reservas", async (req, res, next) => {
        try{
            await getController(ReservaController).findAll(req, res)
        }catch (error){
            next(error)
        }

    });

    router.get("/reservas/:id", async (req, res, next) => {
        try{
            await getController(ReservaController).findById(req, res)
        }catch (err){
            next(err)
        }

    });

    router.post("/reservas", async (req, res, next) => {
        try{
            await getController(ReservaController).create(req, res)
        }catch(err){
            next(err)
        }

    });

    router.delete("/reservas/:id", async (req, res, next) => {
        try{
            await getController(ReservaController).delete(req, res);
        }catch (err){
            next(err)
        }

    });

    router.put("/reservas/:id", async (req, res, next) => {
        try {
            await getController(ReservaController).update(req, res);
        }catch(err){
            next(err)
        }

    });
    
    return router
}