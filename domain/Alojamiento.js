class Alojamiento {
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
    ){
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
      (reserva) => !reserva.rangoDeFechas.seSuperponeCon(rangoDeFechas)
    );
  }

  tuPrecioEstaDentroDe(valorMinimo, valorMaximo) {
    return (
      this.precioPorNoche > valorMaximo && this.precioPorNoche < valorMaximo
    );
  }

  tenesCaracteristica(caracteristica) {
    return this.caracteristicas.includes(caracteristica);
  }

  puedenAlojarse(cantHuespedes, rangoFechas) {
    return cantHuespedes <= this.cantHuespedesMax && this.estasDisponibleEn(rangoFechas)
  }

  agregarReserva(reserva) {
     this.reservas.push(reserva)   
  }

}

  /*
  hacerReserva(huesped, cantHuespedes, rangoFechas) {
    if (this.puedeAlojarse(cantHuespedes, rangoFechas)) {
        const nuevaReserva = new Reserva(
        new Date(),
        huesped,
        this,
        rangoFechas, 
        EstadoReserva.PENDIENTE,
        this.precioPorNoche
      );

      this.reservas.push(nuevaReserva);
     // nuevaReserva.actualizarEstado(EstadoReserva.PENDIENTE, huesped)
      nuevaReserva.mandarMensaje();
    }
    
    else {
      console.log("No puede alojarse");
    }
  }
} */
