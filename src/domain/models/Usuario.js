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

  alojamiento.agregarReserva(reserva, rangoFechas, cantidadHuespedes, this);

    return reserva;
  }
}



