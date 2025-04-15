import { EstadoReserva } from "../../enums/EstadoReserva.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";

export class Reserva {
    constructor(huespedReservador, alojamiento, rangoFechas) {
        this.fechaAlta = new Date();
        this.estado = EstadoReserva.PENDIENTE;

        this.huespedReservador = huespedReservador;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.precioPorNoche = alojamiento.getPrecioPorNoche();
    }

    actualizarEstado(estadoReserva) {
        this.estado = estadoReserva;
        // new CambioEstadoReserva(
        //     new Date(),
        //     estadoReserva,
        //     this,
        //     motivo, //todavia no se
        //     usuario
        // );
        FactoryNotificacion.crearSegunReserva(this)

        // this.mandarMensaje();
    }

    // mandarMensaje() {
    //     new FactoryNotificacion().crearSegunReserva(this);
    // }
}
