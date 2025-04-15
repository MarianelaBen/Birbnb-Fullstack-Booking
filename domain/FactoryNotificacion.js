const EstadoReserva = require('./EstadoReserva', './Usuario')
class FactoryNotificacion {
    crearSegunReserva(reserva) {
        const notificacion = new Notificacion( 
            reserva.estado.MENSAJE,
            reserva.estado.RECEPTOR,
            new Date(),
        );
        reserva.estado.RECEPTOR.recibirNotificacion(notificacion);
        return notificacion
    }
}

/*OPCION QUE FUNCIONA
const receptor = reserva.estado.receptor(reserva);
const notificacion = new Notificacion(
    reserva.estado.MENSAJE,
    receptor
);
receptor.recibirNotificacion(notificacion); */
