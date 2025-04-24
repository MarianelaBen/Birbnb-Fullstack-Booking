export class RangoFechas {
    constructor(fechaInicio, fechaFin) {
        // TODO: Sacar transformaciones
        this.fechaInicio = new Date(Math.min(new Date(fechaInicio), new Date(fechaFin))) //Math.min y Math.max por si mandan el rango invertido
        this.fechaFin = new Date(Math.max(new Date(fechaInicio), new Date(fechaFin))) //Envueltos en new Date() por si llega un string en vez de una fecha
    }

    seSuperponeCon(otroRango) {
        return (
            this.fechaInicio <= otroRango.fechaFin
            && this.fechaFin >= otroRango.fechaInicio
        );
    }

    // TODO: Sacar getters y setters
    getFechaInicio() {
        return this.fechaInicio
    }

    getFechaFin() {
        return this.fechaFin
    }
}