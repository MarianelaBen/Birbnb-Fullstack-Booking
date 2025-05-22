import { ReservaNotFoundError } from "../../exceptions/reservaNotFound.js";
import { EstadoReserva } from "../enums/EstadoReserva.js";
import { cambioEstadoReservaSchema } from "../schemas/cambioEstadoReservaSchema.js";
import { CambioEstadoReserva } from "./CambioEstadoReserva.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";
import { RangoFechas } from "./RangoFechas.js";

export class Reserva {
    // #id;

    constructor(huespedReservador, alojamiento, rangoFechas) {
        this.fechaAlta = new Date();
        this.estado = EstadoReserva.PENDIENTE;
        this.huespedReservador = huespedReservador;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.precioPorNoche = alojamiento.getPrecioPorNoche();
        this.registroDeCambiosDeEstado = [];
    }

    actualizarEstado(estadoReserva) {
        this.estado = estadoReserva.estado;
        this.registroDeCambiosDeEstado.push(estadoReserva);
        FactoryNotificacion.crearSegunReserva(this);
    }

    tieneAnfitrionA(anfitrionId) {
        return this.alojamiento.esDeAnfitrion(anfitrionId)
    }

    reservaValida(nuevoRango) {
        return !(
            this.estado === EstadoReserva.CONFIRMADA &&
            new RangoFechas(this.rangoFechas.fechaInicio, this.rangoFechas.fechaFin).seSuperponeCon(nuevoRango)
        );
    }
}
