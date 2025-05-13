import { NotificacionController } from "../controllers/NotificacionController.js";

export default function notificacionRoutes(getController){
   
    router.get("/notificaciones", (req, res) => {
        getController(NotificacionController).findAll(req, res)
    }
    );

    router.get("/notificaciones/:id", (req, res) => {
        getController(NotificacionController).findById(req, res)
    }
    );
        router.put("/notificaciones/:id", (req, res) => {
        getController(NotificacionController).update(req, res)
    }
    );
}