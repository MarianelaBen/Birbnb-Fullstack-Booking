import { EstadoReserva } from "../enums/EstadoReserva.js";
import { FactoryNotificacion } from "./FactoryNotificacion.js";
import { RangoFechas } from "./RangoFechas.js";

export class Reserva {
    // #id;

    constructor(huespedReservador, alojamiento, rangoFechas) {
        this.fechaAlta = new Date();
        this._estado = EstadoReserva.PENDIENTE;
        this.huespedReservador = huespedReservador;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.precioPorNoche = alojamiento.getPrecioPorNoche();
        this.registroDeCambiosDeEstado = [];
    }

    // ID con getter y setter
    // get id() {
    //     return this.#id;
    // }
    // set id(value) {
    //     this.#id = value;
    // }

    /*actualizarEstado(estadoReserva) {
        this.estado = estadoReserva;
        this.registroDeCambiosDeEstado.push(estadoReserva);
        FactoryNotificacion.crearSegunReserva(this);
    }*/

    reservaValida(nuevoRango) {
        return !(
            this.estado === EstadoReserva.CONFIRMADA &&
            new RangoFechas(this.rangoFechas.fechaInicio, this.rangoFechas.fechaFin).seSuperponeCon(nuevoRango)
        );
    }
}
