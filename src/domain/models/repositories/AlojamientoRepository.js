export class AlojamientoRepository{
    
    constructor(){
        this.alojamientos = [];
        this.nextID = 1;
    }

    findAll(){
        return this.alojamientos;
    }

    save(alojamiento) {
        alojamiento.id = this.nextID++;
        this.alojamientos.push(alojamiento);
        return alojamiento;
    }

    findByPage(pageNum, limitNum){
        const offset = (pageNum - 1) * limitNum;
        return this.alojamientos.slice(offset, offset + limitNum); 
    }

    countAll(){
        return this.alojamientos.length;
    }

    findById(id) {
        return this.alojamientos.find(a => a.id === id);
    }

}