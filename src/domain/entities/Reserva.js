import { EstadoReserva } from "../../domain/enums/EstadoReserva.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";

export class Reserva {
    #id;
    #huespedReservador;
    #alojamiento;
    #rangoFechas;

    constructor(huespedReservador, alojamiento, rangoFechas) {
        this.fechaAlta = new Date();
        this._estado = EstadoReserva.PENDIENTE;
        this.#huespedReservador = huespedReservador;
        this.#alojamiento = alojamiento;
        this.#rangoFechas = rangoFechas;
        this.precioPorNoche = alojamiento.getPrecioPorNoche();
        this.registroDeCambiosDeEstado = [];
    }

    // ID con getter y setter
    get id() {
        return this.#id;
    }
    set id(value) {
        this.#id = value;
    }

    get huesped() {
        return this.#huespedReservador;
    }

    get alojamiento() {
        return this.#alojamiento;
    }

    get rangoFechas() {
        return this.#rangoFechas;
    }

    get estado() {
        return this._estado;
    }

    set estado(nuevoEstado) {
        this._estado = nuevoEstado;
    }

    /*actualizarEstado(estadoReserva) {
        this.estado = estadoReserva;
        this.registroDeCambiosDeEstado.push(estadoReserva);
        FactoryNotificacion.crearSegunReserva(this);
    }*/

    reservaValida(nuevoRango) {
        return !(
            this.estado === EstadoReserva.CONFIRMADA &&
            this.#rangoFechas.seSuperponeCon(nuevoRango)
        );
    }
}
