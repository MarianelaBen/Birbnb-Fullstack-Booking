class Notificacion {
    leida
    fechaLeida

    constructor(mensaje, usuario, fechaAlta) {
        this.mensaje = mensaje;
        this.usuario = usuario;
        this.fechaAlta = fechaAlta;
    }

    marcarComoLeida() {
        if (!this.leida) {
            this.fechaLeida = new Date()
            this.leida = true
        }
    }
}