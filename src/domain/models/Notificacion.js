export class Notificacion {
    constructor(mensaje, usuario, reservaAsociada) {
        this.mensaje = mensaje;
        this.usuario = usuario;
        this.reservaAsociada = reservaAsociada;
        this.fechaAlta = new Date();
        this.leida = false
        this.fechaLeida = null
    }

    marcarComoLeida() {
        if (!this.leida) {
            this.fechaLeida = new Date()
            this.leida = true
        }
        // TODO: ¿Y si está leída qué pasa? Levantemos nua exception je.
    }
}