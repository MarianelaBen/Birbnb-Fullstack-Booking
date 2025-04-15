export class Alojamiento {
    constructor(anfitrion, nombre, descripcion, precioPorNoche, moneda, horarioCheckIn, horarioCheckOut, direccion, cantHuespedesMax, caracteristicas = [], reservas = [], fotos = []) {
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
    this.reservas = reservas;
    this.fotos = fotos;
    }

    estasDisponibleEn(rangoDeFechas) {
        // si todas las reservas verifican que estan reservadas en otra fecha que no pretenece al rango
        return this.reservas.every(reserva => !reserva.rangoDeFechas.seSuperponeCon(rangoDeFechas));
    }
    

    tuPrecioEstaDentroDe(valorMinimo, valorMaximo){
        // si el precio es mayor al minino y menos al maximo
        return this.precioPorNoche > valorMaximo && this.precioPorNoche < valorMaximo
    }

    tenesCaracteristica(caracteristica){
        // si la lista de caracteristicas incluye esta caracteristica
        return this.caracteristicas.includes(caracteristica);
        
    }

}