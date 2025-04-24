import { EstadoReserva } from "../enums/EstadoReserva.js";

export class Alojamiento {
  constructor(
    anfitrion,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos
  ) {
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
      (reserva) => (
        // TODO: Desacoplar la lógica y pasarla a Reserva
        !(reserva.estado === EstadoReserva.CONFIRMADA &&         // Verifico si está confirmada
          reserva.rangoFechas.seSuperponeCon(rangoDeFechas))     // Verifico si se superponen las fechas
      )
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

  agregarReserva(reserva) {
    this.reservas.push(reserva)
  }

}

