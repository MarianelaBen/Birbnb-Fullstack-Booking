export class Usuario {
    constructor(nombre, email, tipo) {
    this.nombre = nombre;
    this.email = email;
    this.tipo = tipo;
    }

    recibirNotificacion(notificacion) {
        console.log(notificacion.mensaje);
    }
}

/*
const ANFITRION = {

    aceptarReserva: function(reserva) {    
        //aca llama a reserva.actualizarEstado()  
    }
};

const HUESPED = {

    cancelarReserva: function() {
    //aca llama a reserva,actualizarEstado()
        
    }
};*/