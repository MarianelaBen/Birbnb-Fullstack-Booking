import express from "express"
import { Server } from "./server.js";

import dotenv from "dotenv";
dotenv.config();
import routes from "./src/domain/routes/routes.js"

import { AlojamientoRepository } from "./src/domain/models/repositories/AlojamientoRepository.js";
import { AlojamientoService } from "./src/domain/services/AlojamientoService.js";
import { AlojamientoController } from "./src/domain/controllers/AlojamientoController.js";

import { NotificacionRepository } from "./src/domain/models/repositories/NotificacionRepository.js";
import { NotificacionService } from "./src/domain/services/NotificacionService.js";
import { NotificacionController } from "./src/domain/controllers/NotificacionController.js";

import { ReservaRepository } from "./src/domain/models/repositories/ReservaRepository.js";
import { ReservaService } from "./src/domain/services/ReservaService.js";
import { ReservaController } from "./src/domain/controllers/ReservaController.js";
import { MongoDBClient } from "./src/config/dbManager.js";

const app = express()
const port = Number.isNaN(Number(process.env.PORT)) ? 3000 : process.env.PORT

await MongoDBClient.connect()

const server = new Server(app, port);


// Configuración de dependencias
const alojamientoRepo = new AlojamientoRepository();
const alojamientoService = new AlojamientoService(alojamientoRepo);
const alojamientoController = new AlojamientoController(alojamientoService);

const notificacionRepo = new NotificacionRepository();
const notificacionService = new NotificacionService(notificacionRepo);
const notificacionController = new NotificacionController(notificacionService);

const reservaRepo = new ReservaRepository();
const reservaService = new ReservaService(reservaRepo);
const reservaController = new ReservaController(reservaService);

// Registro del controlador en el servidor
server.setController(AlojamientoController, alojamientoController);
server.setController(NotificacionController, notificacionController);
server.setController(ReservaController, reservaController);


// Configuración de rutas y lanzamiento
routes.forEach(r => {
    server.addRoute(r)
})
server.configureRoutes();
server.launch();



/*app.get("/healthcheck", (req, res) => {
    res.json({
        "status": "ok",
        "version": "1.0.0"
    })
})


app.listen(port, () => {
    console.log("El servidor arrancó correctamente en el puerto " + port)
})*/









