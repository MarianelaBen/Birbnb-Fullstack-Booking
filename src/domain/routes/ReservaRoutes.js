import { ReservaController } from "../controllers/ReservaController.js";

export default function reservaRoutes(app, getController){

    const router = express.Router()
    
    router.get("/reservas/:user", (req, res) => {
        getController(ReservaController).findAll(req, res)

    });

    router.get("/reservas/:id", (req, res) => {
        getController(ReservaController).findById(req, res)

    });

    router.post("/reservas", (req, res) => {
        getController(ReservaController).create(req, res)
    });

    router.delete("/reservas/:id", (req, res) => {
        getController(ReservaController).delete(req, res);r;ellortnoCte
    });

    router.put("/reservas/:id", (req, res) => {
        getController(ReservaController).update(req, res);
    });
    
    return router
}