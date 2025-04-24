import { EstadoReserva } from "../enums/EstadoReserva.js";
import { TipoUsuario } from "../enums/TipoUsuario.js";
import { Reserva } from "./Reserva.js";

export class Usuario {
  constructor(nombre, email, tipo) {
    this.nombre = nombre;
    this.email = email;
    this.tipo = tipo;
  }

  // TODO: Mover esto a otro lugar. Seguro vaya en otro lugar, pero no le corresponde al usuario en el dominio.
  // Podría estar dentro del domnio, pero en alojamiento.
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

    return reserva;
  }
}



