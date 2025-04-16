export class RangoFechas {
    constructor(fechaInicio, fechaFin) {

        // Acá lo puse con Math.min y Math.max por si mandan el rango invertido. También envolví cada uno en new Date() por si mandan un string en vez de una fecha. Atajo errores por las dudas.
        this.fechaInicio = new Date(Math.min(new Date(fechaInicio), new Date(fechaFin)))
        this.fechaFin = new Date(Math.max(new Date(fechaInicio), new Date(fechaFin)))
    }

    seSuperponeCon(otroRango) {
        return (
            this.fechaInicio <= otroRango.fechaFin
            && this.fechaFin >= otroRango.fechaInicio
        );
    }

    getFechaInicio() {
        return this.fechaInicio
    }

    getFechaFin() {
        return this.fechaFin
    }
}