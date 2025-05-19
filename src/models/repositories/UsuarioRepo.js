import path from "node:path"
import fs from "node:fs/promises" //este modulo trabaja con callbacks, al agregarle /promises trabaja con promesas
import { Reserva } from "../entities/Reserva.js";
import { Alojamiento } from "../entities/Alojamiento.js";
import { RangoFechas } from "../entities/RangoFechas.js";
import { ReservaNotFoundError } from "../../exceptions/reservaNotFound.js";
import { MongoDBClient } from "../../config/dbManager.js";
import { getUsuarioModel } from "../schemas/usuarioSchema.js";
export class UsuariosRepository {
  async save(reserva) {
    const reservas = await this.findAll()
    reserva.id = reservas.length + 1
    reservas.push(reserva);
    const dataObjects = mapToDataObjects(reservas)
    await fs.writeFile(ReservaRepository.reservasPath, JSON.stringify(dataObjects))
    return reserva;
  }

  async findByEmail(email) {
    const connection = MongoDBClient.getReadConnection()
    const model = await getUsuarioModel(connection).findOne({
      email
    })

    return model
  }

  async findById(id) {
    const connection = MongoDBClient.getReadConnection()
    const model = await getUsuarioModel(connection).findById(id)

    return model
  }

  async create(usuario) {
    console.log(usuario)
    const connection = MongoDBClient.getWriteConnection()
    const model = getUsuarioModel(connection)
    return await new model(usuario).save()
  }
}