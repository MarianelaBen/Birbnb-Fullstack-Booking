export class Reserva {
    constructor(fechaAlta, huesped, alojamiento, rangoFechas, estado, precioPorNoche) {
    this.fechaAlta = fechaAlta;
    this.huesped = huesped;
    this.alojamiento = alojamiento;
    this.rangoFechas = rangoFechas;
    this.estado = estado;
    this.precioPorNoche = precioPorNoche;
    }

    actualizarEstado(estadoReserva,usuario) {
        this.estado = estadoReserva;
        new CambioEstadoReserva({
            fecha: new Date(),
            estado: estadoReserva,
            reserva: this,
            motivo: " ", //todavia no se
            usuario: usuario
        });
        new FactoryNotificacion().crearSegunReserva(this);
        
    }
}
