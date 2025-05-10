import { EstadoReserva } from "../../enums/EstadoReserva.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";

export class Reserva {
    #id
    constructor(huespedReservador, alojamiento, rangoFechas) {
        this.fechaAlta = new Date();
        this.estado = EstadoReserva.PENDIENTE;
        this.huespedReservador = huespedReservador;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.precioPorNoche = alojamiento.getPrecioPorNoche();
        this.registroDeCambiosDeEstado = [];
    }

    get id(){
        return this.id
    }

    get huesped(){
        return this.huespedReservador
    }

    get alojamiento(){
        return this.alojamiento
    }

    get rangoDeFechas(){
        return this.rangoDeFechas
    }

    actualizarEstado(estadoReserva) {
        this.estado = estadoReserva;
        // TODO: Revisar para que van a ser las notificaciones.
        this.registroDeCambiosDeEstado.push(estadoReserva);
        FactoryNotificacion.crearSegunReserva(this)
    }

    reservaValida(rangoDeFechas) {
        return !(this.estado == EstadoReserva.CONFIRMADA &&
        this.rangoFechas.seSuperponeCon(rangoDeFechas))
    }
}
