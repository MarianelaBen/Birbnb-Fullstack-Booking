const EstadoReserva = {
    PENDIENTE: PENDIENTE,
    CONFIRMADA: CONFIRMADA,
    CANCELADA: CANCELADA
}

/* OPCION QUE FUNIONA
const ACEPTADA = {
    MENSAJE: `Reserva aceptada`,
    receptor: (reserva) => reserva.huesped
}

const CANCELADA = {
    MENSAJE: `Reserva cancelada`,
    receptor: (reserva) => reserva.alojamiento.anfitrion
} */


const PENDIENTE = {
    MENSAJE: `Nueva reserva`,
    RECEPTOR: ANFITRION
}

const ACEPTADA = {
    MENSAJE: `Reserva aceptada`,
    RECEPTOR: HUESPED
    
}

const CANCELADA = {
    MENSAJE: `Reserva cancelada`,
    RECEPTOR: ANFITRION
}
