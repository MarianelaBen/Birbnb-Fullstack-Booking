export class ReservaRepository {

    constructor() {
        this.reservas = []; // le meto la reserva que tenemos en domain
        this.nextId = 1;
    }

    async findAll() {
        return this.reservas;
    }

    async findById(id) {
        return this.reservas.find(r => r.id === id);
    }

    async findByPage(pageNum, limitNum){
        const offset = (pageNum - 1) * limitNum;
        return this.reservas.slice(offset, offset + limitNum);
    }

    async save(reserva) {
        reserva.id = this.nextId++;
        this.reservas.push(reserva);
        return reserva;
    }

    async deleteById(id) {
        // yo acá haría una baja lógica, no eliminaría directamente en el repsoitorio.
        // Le pondría una fecha de finalización o un flag que indique que la reserva está cancelada
        const index = this.reservas.findIndex(r => r.id === id);
        if (index === -1) return false;
        this.reservas.splice(index, 1);
        return true;
    }

    async update(reserva) {
        const index = this.reservas.findIndex(r => r.id === reserva.id);
        if (index === -1) return false;
        this.reservas[index] = reserva;
        return reserva;
    }

    async countAll(){
        return this.reservas.length;
    }
}
