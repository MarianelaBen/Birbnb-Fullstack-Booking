export class Usuario {
    constructor(nombre, email, tipo) {
        this.nombre = nombre;
        this.email = email;
        this.tipo = tipo;
    }

    solicitarReserva(alojamiento, rangoFechas, cantidadHuespedes) {
        if (this.tipo !== TipoUsuario.HUESPED) {
          throw new Error("Solo los huéspedes pueden hacer reservas");
        }
    
        if (!alojamiento.puedenAlojarse(cantidadHuespedes, rangoFechas)) {
          throw new Error("No se puede reservar en este alojamiento");
        }
    
        const reserva = new Reserva(
          new Date(),
          this,
          alojamiento,
          rangoFechas,
          PENDIENTE,
          alojamiento.precioPorNoche
        );
    
        alojamiento.agregarReserva(reserva);
        FactoryNotificacion.crearSegunReserva(reserva);
        
        return reserva;
      }
}


const ANFITRION = {
    
    aceptarReserva(reserva) {        
    //aca llama a reserva.actualizarEstado()  
    },
    recibirNotificacion(notificacion){

    }
};

const HUESPED = {

    cancelarReserva: function() {
    //aca llama a reserva.actualizarEstado()
    },
    recibirNotificacion(notificacion){
        
    }
};

// Quien se fija si el huesped puede reservar? El anfitrion decide si la 
// 

//DUDA: con que criterio el anfitrion acepta o rechaza una reserva?
//el anfitrion le pregunta al alojamiento si puede o no ?
//criterio mas personales del anfitrion, que no se pueden publicar en la plataforma?

