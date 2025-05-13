export class NotificacionRepository{
    constructor(){
        this.notificaciones = [];
    }

    findAll(){
        return this.notificaciones;
    }

    findByPage(pageNum, limitNum) {
        const offset = (pageNum - 1) * limitNum;
        return this.notificaciones.slice(offset, offset + limitNum);
    }

    findById(id) {
        return this.notificaciones.find(n => n.id === id);
    }

    save(notificacion) {
        notificacion.id = this.nextId++;
        this.notificaciones.push(notificacion);
        return notificacion;
    }

    update(notificacion){
        const index = this.notificaciones.findIndex(n => n.id === notificacion.id);
        if(index === -1) return false;
        this.notificaciones[index] = notificacion;
        return notificacion;
    }

    countAll() {
        return this.notificaciones.length;
    }
    
}