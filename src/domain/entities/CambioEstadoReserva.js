export class CambioEstadoReserva {
    constructor(fecha, estado, reserva, usuario) {
        this.fecha = fecha;
        this.estado = estado;
        //this.reserva = reserva; esto debería sacarlo ya que ahora la reserva es la que conoce a los cambios de estado
        this.usuario = usuario;
    }
}