import { EstadoReserva } from "../../enums/EstadoReserva.js";
import { TipoUsuario } from "../../enums/TipoUsuario.js";
import { Reserva } from "./Reserva.js";

export class Usuario {
  constructor(nombre, email, tipo) {
    this.nombre = nombre;
    this.email = email;
    this.tipo = tipo;
  }

}



