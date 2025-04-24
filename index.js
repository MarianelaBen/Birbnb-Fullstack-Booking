import { Caracteristica } from "./src/domain/enums/Caracteristica.js";
import { TipoUsuario } from "./src/domain/enums/TipoUsuario.js";
import { Alojamiento } from "./src/domain/models/Alojamiento.js";
import { RangoFechas } from "./src/domain/models/RangoFechas.js";
import { Usuario } from "./src/domain/models/Usuario.js";
import express from "express"
import "dotenv/config"
import { z } from "zod"

const huesped1 = new Usuario("Lucas", "luc@gmail.com", TipoUsuario.HUESPED);
const huesped2 = new Usuario("Valen", "Valen@gmail.com", TipoUsuario.HUESPED);
const huesped3 = new Usuario("Miranda", "miru@gmail.com", TipoUsuario.HUESPED);
const huesped4 = new Usuario("Marianela", "mar@gmail.com", TipoUsuario.HUESPED);
const huesped5 = new Usuario("Kiara", "kia@gmail.com", TipoUsuario.HUESPED);

const anfitrion1 = new Usuario("Profesor", "profe@gmail.com", TipoUsuario.ANFITRION);
const alojamiento1 = new Alojamiento(anfitrion1, "Alojamiento 1", "DEscripcion", 100, "ARS", "5pm", "11am", "mi direccion 123, bsas, arg", 3, [Caracteristica.MASCOTAS_PERMITIDAS, Caracteristica.PISCINA]);
const alojamiento2 = new Alojamiento(anfitrion1, "Alojamiento 1", "DEscripcion", 100, "ARS", "5pm", "11am", "mi direccion 123, bsas, arg", 3, [Caracteristica.MASCOTAS_PERMITIDAS, Caracteristica.WIFI]);

const anfitrion2 = new Usuario("Profesor", "profe@gmail.com", TipoUsuario.ANFITRION);
const alojamiento3 = new Alojamiento(anfitrion2, "Alojamiento 1", "DEscripcion", 100, "ARS", "5pm", "11am", "mi direccion 123, bsas, arg", 3, [Caracteristica.WIFI, Caracteristica.ESTACIONAMIENTO]);

const reservas = []

try {
    const reserva1 = huesped1.solicitarReserva(alojamiento1, new RangoFechas(new Date('2025-06-01'), new Date('2025-06-10')), 4)
    reservas.push(reserva1)
} catch (error) {
    console.error(error)
}

try {
    const reserva2 = huesped2.solicitarReserva(alojamiento1, new RangoFechas(new Date('2025-06-08'), new Date('2025-06-15')), 2)
    reservas.push(reserva2)
} catch (error) {
    console.error(error)
}

const app = express()

app.get("/healthcheck", (req, res) => {
    res.json({
        "status": "ok",
        "version": "1.0.0"
    })
})

const port = process.env.SERVER_PORT ?? 3000
app.listen(port, () => {
    console.log("El servidor arrancó correctamente en el puerto " + port)
})



// console.log([alojamiento1, alojamiento2, alojamiento3])





console.log(reservas[0])