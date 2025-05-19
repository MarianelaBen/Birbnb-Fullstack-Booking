import express from "express";
import { userExceptionMiddleware } from "../middlewares/userExceptionMiddleware.js";
import { UsuarioController } from "../controllers/UsuarioController.js";

export default function usuarioRoutes(getController) {
    const router = express.Router();

    router.post("/users", express.json(), async (req, res, next) => {
        try {
            await getController(UsuarioController).createUser(req, res, next);
        } catch (error) {
            next(error);
        }
    });

    router.use(userExceptionMiddleware);

    return router;
}
