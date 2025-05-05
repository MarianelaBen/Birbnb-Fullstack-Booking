export class ReservaRepository {

    constructor() {
        this.reservas = []; // le meto la reserva que tenemos en domain
        this.nextId = 1;
    }

    findAll() {
        return this.reservas;
    }

    findById(id) {
        return this.reservas.find(r => r.id === id);
    }

    save(reserva) {
        reserva.id = this.nextId++;
        this.reservas.push(reserva);
        return reserva;
    }

    deleteById(id) {
        // yo acá haría una baja lógica, no eliminaría directamente en el repsoitorio.
        // Le pondría una fecha de finalización o un flag que indique que la reserva está cancelada
        const index = this.reservas.findIndex(r => r.id === id);
        if (index === -1) return false;
        this.reservas.splice(index, 1);
        return true;
    }

    update(reserva) {
        const index = this.reservas.findIndex(r => r.id === reserva.id);
        if (index === -1) return false;
        this.reservas[index] = reserva;
        return reserva;
    }
}
/* 

LISTO Creación de una reserva
LISTO Cancelación de una reserva antes de su fecha de inicio.
Consulta del historial de reservas de un usuario.
Modificación de una reserva dentro de las reglas establecidas por el Sistema (po
*/