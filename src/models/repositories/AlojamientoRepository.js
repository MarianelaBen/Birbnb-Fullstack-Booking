import path from "node:path";
import { Alojamiento } from "../entities/Alojamiento.js";
import { getAlojamientoModel } from "../schemas/alojamientoSchema.js";
import { MongoDBClient } from "../../config/dbManager.js";
import { modelNames } from "../schemas/constants.js";
import mongoose from "mongoose";

export class AlojamientoRepository {
  static alojamientosPath = path.join("data", "alojamientos.json");

  async findAll() {
    const readConnection = MongoDBClient.getReadConnection()
    const alojamientos = await getAlojamientoModel(readConnection).find()
    return alojamientos;
  }

  async save(alojamiento) {
    const writeConnection = MongoDBClient.getWriteConnection()
    if (alojamiento.id) {
      // actualizacion
    } else {
      const model = getAlojamientoModel(writeConnection)
      const _alojamiento = await new model(alojamiento).save()
      return _alojamiento
    }
  }

  async findByPage(pageNum, limitNum) {
    const readConnection = MongoDBClient.getReadConnection()
    const offset = (pageNum - 1) * limitNum;
    const alojamientos = await getAlojamientoModel(readConnection)
      .find()
      .sort({ createdAt: 1 })
      .skip(offset)
      .limit(limitNum)
      .exec();
    return alojamientos
  }

  async countAll() {
    const alojamientos = await this.findAll();
    return alojamientos.length;
  }

  async findById(id) {
    const readConnection = MongoDBClient.getReadConnection()
    const alojamiento = await getAlojamientoModel(readConnection).findById(id)
    return alojamiento;
  }

  async findByIdPopulateReservas(id) {
    const readConnection = MongoDBClient.getReadConnection()
    const alojamiento = await getAlojamientoModel(readConnection).findById(id).populate('reservas')
    return alojamiento;
  }

  async findByAnfitrion(userId) {
    const readConnection = MongoDBClient.getReadConnection()
    const alojamientos = await getAlojamientoModel(readConnection).find({
      anfitrion: userId
    }).populate('reservas')
    return alojamientos;
  }
}

function mapToAlojamientos(dataObjects) {
  return dataObjects.map(mapToAlojamiento);
}

function mapToAlojamiento(dataObject) {
  const {
    anfitrion,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos,
  } = dataObject;
  const alojamiento = new Alojamiento(
    anfitrion,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos
  );
  alojamiento.id = dataObject.id;
  return alojamiento;
}

function mapToDataObject(alojamiento) {
  const {
    anfitrion,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos,
  } = alojamiento;
  return {
    id: alojamiento.id,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos,
  };
}

function mapToDataObjects(alojamientos) {
  return alojamientos.map(mapToDataObject);
}
