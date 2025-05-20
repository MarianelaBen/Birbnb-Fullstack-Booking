import path from "node:path";
import fs from "node:fs/promises";
import { Notificacion } from "../entities/Notificacion.js";
import {
  getNotificacionModel,
  notificacionSchema,
} from "../schemas/notificacionSchema.js";
import { MongoDBClient } from "../../config/dbManager.js";
import mongoose from "mongoose";
import { NotificacionNotFoundError } from "../../exceptions/notificacionNotFound.js";
export class NotificacionRepository {
  static notificacionesPath = path.join("data", "notificaciones.json");

  async findAll() {
    const readConnection = MongoDBClient.getReadConnection();
    readConnection.model("Notificacion", notificacionSchema);
    const notificacion = await getNotificacionModel(readConnection).find();

    return notificacion;
  }

  async findByPage(pageNum, limitNum, userId) {
    const readConnection = MongoDBClient.getReadConnection();
    const offset = (pageNum - 1) * limitNum;
    const notificaciones = await getNotificacionModel(readConnection)
      .find({
        usuario: userId,
      })
      .sort({ createdAt: 1 })
      .skip(offset)
      .limit(limitNum)
      .exec();
    return notificaciones;
  }

  async findById(id) {
    const readConnection = MongoDBClient.getReadConnection();
    readConnection.model("Notificacion", notificacionSchema);
    const notificacion = await getNotificacionModel(readConnection).findById(id);
    if (!notificacion) {
      throw new notificacionNotFoundError(id);
    }
    return notificacion;
  }

  async save(notificacion) {
    const writeConnection = MongoDBClient.getWriteConnection();
    if (notificacion.id) {
      await notificacion.save();
    } else {
      const model = getNotificacionModel(writeConnection);
      const _notificacion = await new model(notificacion).save();
      return _notificacion;
    }
  }

  async update(notificacion) {
    const writeConnection = MongoDBClient.getWriteConnection();
    const model = getNotificacionModel(writeConnection);

    const { id, ...rest } = notificacion;
    const updated = await model
      .findByIdAndUpdate(id, { $set: rest }, { new: true, runValidators: true })
      .exec();

    if (!updated) {
      throw new NotificacionNotFoundError(notificacion.id);
    }
    return updated;
  }

  async countAll() {
    const notificaciones = await this.findAll();
    return notificaciones.length;
  }

  async create(notificationData) {
    const writeConnection = MongoDBClient.getWriteConnection();
    const NotificacionModel = getNotificacionModel(writeConnection);
    const created = new NotificacionModel(notificationData);
    await created.save();
    return created;
  }
}

function mapToNotificaciones(dataObjects) {
  return dataObjects.map(mapToNotificacion);
}

function mapToNotificacion(dataObject) {
  const { mensaje, usuario, reservaAsociada, leida, fechaLeida, fechaAlta } =
    dataObject;
  const notificacion = new Notificacion(mensaje, usuario, reservaAsociada);

  notificacion.id = dataObject.id;
  notificacion.leida = leida || false;
  notificacion.fechaLeida = fechaLeida ? new Date(fechaLeida) : null;
  notificacion.fechaAlta = fechaAlta ? new Date(fechaAlta) : new Date();

  return notificacion;
}

function mapToDataObject(notificacion) {
  //const { mensaje, usuario, reservaAsociada } = notificacion
  return {
    id: notificacion.id,
    mensaje: notificacion.mensaje,
    usuario: notificacion.usuario,
    reservaAsociada: notificacion.reservaAsociada,
    fechaAlta: notificacion.fechaAlta.toISOString(),
    leida: notificacion.leida,
    fechaLeida: notificacion.fechaLeida
      ? notificacion.fechaLeida.toISOString()
      : null,
  };
}

function mapToDataObjects(notificaciones) {
  return notificaciones.map(mapToDataObject);
}
