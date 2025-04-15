export class Reserva {
    constructor(fechaAlta, huesped, alojamiento, rangoFechas, estado, precioPorNoche) {
        this.fechaAlta = fechaAlta;
        this.huesped = huesped;
        this.alojamiento = alojamiento;
        this.rangoFechas = rangoFechas;
        this.estado = estado;
        this.precioPorNoche = precioPorNoche;
    }

    actualizarEstado(estadoReserva, usuario) {
        this.estado = estadoReserva;
        new CambioEstadoReserva(
            new Date(),
            estadoReserva,
            this,
            motivo, //todavia no se
            usuario
        );

        this.mandarMensaje();
    }

    mandarMensaje() {
        new FactoryNotificacion().crearSegunReserva(this);
    }
}
