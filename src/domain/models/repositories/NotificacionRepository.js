import path from "node:path"
import fs from "node:fs/promises"
import { Notificacion } from "../entities/Notificacion.js";
export class NotificacionRepository{
    static notificacionesPath = path.join("data", "notificaciones.json")

    async findAll(){
        const data = await fs.readFile(NotificacionRepository.notificacionesPath);
        const dataObjects = JSON.parse(data);
        const notificaciones = mapToNotificaciones(dataObjects);
        return notificaciones;
    }

    async findByPage(pageNum, limitNum) {
        const notificaciones = await this.findAll();
        const offset = (pageNum - 1) * limitNum;
        return notificaciones.slice(offset, offset + limitNum);
    }

    async findById(id) {
        const notificaciones = await this.findAll();
        const notificacion = notificaciones.find(n => n.id === id);
        return notificacion;
    }

    async save(notificacion) {
        const notificaciones = await this.findAll();
        notificacion.id = notificaciones.nextId++;
        notificaciones.push(notificacion);
        const dataObjects = mapToDataObjects(notificaciones);
        await fs.writeFile(NotificacionRepository.productsPath, JSON.stringify(dataObjects));
        return notificacion;
    }

    async update(notificacion){
        const notificaciones = this.findAll();
        const index = notificaciones.findIndex(n => n.id === notificacion.id);
        if(index === -1) return null;
        notificaciones[index] = notificacion;
        const dataObjects = mapToDataObjects(notificaciones);
        await fs.writeFile(NotificacionRepository.productsPath, JSON.stringify(dataObjects))
        return notificacion;
    }

    async countAll() {
        const notificaciones = await this.findAll();
        return notificaciones.length;
    }
    
}

function mapToNotificaciones(dataObjects) {
  return dataObjects.map(mapToNotificacion)
}

function mapToNotificacion(dataObject) {
  const { mensaje, usuario, reservaAsociada } = dataObject
  const notificacion = new Notificacion(mensaje, usuario, reservaAsociada)
  notificacion.id = dataObject.id
  return notificacion
}

function mapToDataObject(notificacion) {
  const { mensaje, usuario, reservaAsociada } = notificacion
  return {
    id: notificacion.id,
    mensaje,
    usuario,
    reservaAsociada
  }
}

function mapToDataObjects(notificaciones) {
  return notificaciones.map(mapToDataObject)
}