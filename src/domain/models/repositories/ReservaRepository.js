export class ReservaRepository{
    
    constructor(){
        this.reservas = [];
        this.nextId = 1;
    }
    
    findAll(){
        return this.reservas;
    }

    findById(id){
        return this.reservas.find(r => r.id === id);
    }

    save(reserva){
        reserva.id = this.nextId++;
        this.reservas.push(reserva);
        return reserva;
    }
    
    deleteById(id){
        const index = this.reservas.findIndex(r => r.id === id);
        if (index === -1) return false;
        this.reservas.splice(index, 1);
        return true; 
    }

    update(reserva){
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