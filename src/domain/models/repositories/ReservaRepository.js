import path from "node:path"
import fs from "node:fs/promises" //este modulo trabaja con callbacks, al agregarle /promises trabaja con promesas
import { Reserva } from "../entities/Reserva.js";
export class ReservaRepository {

    static reservasPath = path.join("data", "reservas.json"); //eliminé el constructor porque como ahora vamos a trabajar con archivos, no necesitamos el array.

    async findAll() {
        const data = await fs.readFile(ReservaRepository.reservasPath);
        const dataObjects = JSON.parse(data);
        const reservas = mapToReservas(dataObjects)
        return reservas;
    }

    async findById(id) {
        const reservas = await this.findAll()
        const reserva = reservas.find(r => r.id === id)
        return reserva
    }

    async findByPage(pageNum, limitNum){
        const reservas = await this.findAll()
        const offset = (pageNum - 1) * limitNum;
        return reservas.slice(offset, offset + limitNum);
    }

    async save(reserva) {
        const reservas = await this.findAll()
        reserva.id = reservas.length + 1
        reservas.push(reserva);
        const dataObjects = mapToDataObjects(reservas)
        await fs.writeFile(ReservaRepository.reservasPath, JSON.stringify(dataObjects))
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
        const reservas = await this.findAll()
        return reservas.length;
    }
}

function mapToReservas(dataObjects) {
  return dataObjects.map(mapToReserva)
}

function mapToReserva(dataObject) {
  const { huesped, alojamiento, rangoDeFechas } = dataObject
  const reserva = new Reserva(huesped, alojamiento, rangoDeFechas)
  reserva.id = dataObject.id
  return reserva
}

function mapToDataObject(reserva) {
  const { huesped, alojamiento, rangoDeFechas } = reserva
  return {
    id: reserva.id,
    huesped,
    alojamiento,
    rangoDeFechas
  }
}

function mapToDataObjects(reservas) {
  return reservas.map(mapToDataObject)
}