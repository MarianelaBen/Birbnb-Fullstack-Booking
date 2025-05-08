import { EstadoReserva } from "../../enums/EstadoReserva.js";
import { Reserva } from "./Reserva.js";
<<<<<<< HEAD:src/domain/models/Alojamiento.js
import { TipoUsuario } from "../enums/TipoUsuario.js";
=======
import { TipoUsuario } from "../../enums/TipoUsuario.js";
>>>>>>> ff710daa5bf31329a0e538c67aa959165530dfee:src/domain/models/entities/Alojamiento.js

export class Alojamiento {
  constructor(anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax,caracteristicas,fotos) 
  {
    this.anfitrion = anfitrion;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.precioPorNoche = precioPorNoche;
    this.moneda = moneda;
    this.horarioCheckIn = horarioCheckIn;
    this.horarioCheckOut = horarioCheckOut;
    this.direccion = direccion;
    this.cantHuespedesMax = cantHuespedesMax;
    this.caracteristicas = caracteristicas;
    this.fotos = fotos;
    this.reservas = [];
  }

  estasDisponibleEn(rangoDeFechas) {
    return this.reservas.every(
      (reserva) => (reserva.reservaValida(rangoDeFechas))
    );
  }

  tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
    return this.precioPorNoche >= valorMinimo && this.precioPorNoche <= valorMaximo
  }

  tenesCaracteristica(caracteristica) {
    return this.caracteristicas.includes(caracteristica);
  }

  puedenAlojarse(cantHuespedes) {
    return cantHuespedes <= this.cantHuespedesMax
  }

  getCantHuespedesMax() {
    return this.cantHuespedesMax
  }

  getNombre() {
    return this.nombre
  }

  getPrecioPorNoche() {
    return this.precioPorNoche
  }

  agregarReserva(rangoFechas, cantidadHuespedes, huespedReservador) {
    
    if (huespedReservador.tipo !== TipoUsuario.HUESPED) {
      throw new Error("Solo los huéspedes pueden hacer reservas");
    }

    if (!this.puedenAlojarse(cantidadHuespedes)) {
      throw new Error(`Este alojamiento admite ${this.getCantHuespedesMax()} como máximo. Usted solicitó ${cantidadHuespedes} huespedes`);
    }
    
    if (!this.estasDisponibleEn(rangoFechas)) {
      throw new Error("Este alojamiento está ocupado en las fechas seleccionadas");
    }

    const reserva = new Reserva(
      huespedReservador,
      this,
      rangoFechas
    );

    this.reservas.push(reserva);
    return reserva;
  }

}

