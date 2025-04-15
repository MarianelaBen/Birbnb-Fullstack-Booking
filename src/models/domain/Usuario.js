import { EstadoReserva } from "../../enums/EstadoReserva.js";
import { TipoUsuario } from "../../enums/TipoUsuario.js";
import { Reserva } from "./Reserva.js";

export class Usuario {
  constructor(nombre, email, tipo) {
    this.nombre = nombre;
    this.email = email;
    this.tipo = tipo;
  }

  solicitarReserva(alojamiento, rangoFechas, cantidadHuespedes) {
    if (this.tipo !== TipoUsuario.HUESPED) {
      throw new Error("Solo los huéspedes pueden hacer reservas");
    }

    if (!alojamiento.puedenAlojarse(cantidadHuespedes)) {
      throw new Error(`Este alojamiento admite ${alojamiento.getCantHuespedesMax()} como máximo. Usted solicitó ${cantidadHuespedes} huespedes`);
    }

    if (!alojamiento.estasDisponibleEn(rangoFechas)) {
      throw new Error("Este alojamiento está ocupado en las fechas seleccionadas");
    }

    const reserva = new Reserva(
      this,
      alojamiento,
      rangoFechas
    );

    alojamiento.agregarReserva(reserva);
    // FactoryNotificacion.crearSegunReserva(reserva);

    return reserva;
  }
}


// const ANFITRION = {

//   aceptarReserva(reserva) {
//     //aca llama a reserva.actualizarEstado()
//   },
//   recibirNotificacion(notificacion) {

//   }
// };

// const HUESPED = {

//   cancelarReserva: function () {
//     //aca llama a reserva.actualizarEstado()
//   },
//   recibirNotificacion(notificacion) {

//   }
// };

// Quien se fija si el huesped puede reservar? El anfitrion decide si la
//

//DUDA: con que criterio el anfitrion acepta o rechaza una reserva?
//el anfitrion le pregunta al alojamiento si puede o no ?
//criterio mas personales del anfitrion, que no se pueden publicar en la plataforma?

