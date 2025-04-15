export class FactoryNotificacion {
    crearSegunReserva(reserva) {
        reserva.estado.crearYMAndarNotificacion(reserva);
    }
}


export const PENDIENTE = {
    crearYMAndarNotificacion(reserva) {
        const notificacion = new Notificacion({ 
            mensaje: `Nueva reserva de ${reserva.huesped.nombre}`,
            usuario: reserva.alojamiento.anfitrion  //no se a que usuario se refiere, si al que le llega o el que hace la notificacion
        });
        reserva.alojamiento.anfitrion.recibirNotificacion(notificacion);
    }
    
}

export const ACEPTADA = {
    crearYMAndarNotificacion(reserva) {
        const notificacion = new Notificacion({
            mensaje: `Reserva aceptada`,
            usuario: reserva.huesped
        });

        reserva.huesped.recibirNotificacion(notificacion);
    }
};

export const CANCELADA = {
    crearYMAndarNotificacion(reserva) {
        const notificacion = new Notificacion({
            mensaje: `El huésped canceló la reserva`,
            usuario: reserva.alojamiento.anfitrion
        });

        reserva.alojamiento.anfitrion.recibirNotificacion(notificacion);
    }
}
