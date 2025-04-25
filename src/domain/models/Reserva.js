import { EstadoReserva } from "../enums/EstadoReserva.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";

export class Reserva {
    constructor(huespedReservador, alojamiento, rangoFechas) {
        // TODO: Podríamos tener un listado de reservas dentro de la reserva.
        this.fechaAlta = new Date();
        this.estado = EstadoReserva.PENDIENTE;

        this.huespedReservador = huespedReservador;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.precioPorNoche = alojamiento.getPrecioPorNoche();
    }

    actualizarEstado(estadoReserva) {
        this.estado = estadoReserva;
        // TODO: Revisar para que van a ser las notificaciones.
        FactoryNotificacion.crearSegunReserva(this)
    }

    reservaValida(rangoDeFechas) {
        return !(this.estado == EstadoReserva.CONFIRMADA &&
        this.rangoFechas.seSuperponeCon(rangoDeFechas))
    }
}
