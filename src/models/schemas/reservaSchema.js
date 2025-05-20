import mongoose from 'mongoose'
import { modelNames } from './constants.js'
import { rangoFechasSchema } from './rangoFechasSchema.js'
import { Reserva } from '../entities/Reserva.js'
import { EstadoReserva } from '../enums/EstadoReserva.js'
import { cambioEstadoReservaSchema } from './cambioEstadoReservaSchema.js'

const reservaSchema = new mongoose.Schema({
    fechaAlta: {
        type: Date,
        required: true,
        default: Date.now
    },
    estado: {
        type: String,
        enum: Object.values(EstadoReserva),
        required: true,
        default: EstadoReserva.CONFIRMADA
    },
    huespedReservador: {
        type: mongoose.Schema.Types.ObjectId,
        ref: modelNames.usuario,
        required: true
    },
    alojamiento: {
        type: mongoose.Schema.Types.ObjectId,
        ref: modelNames.alojamiento,
        required: true
    },
    rangoFechas: {
        type: rangoFechasSchema,
        required: true
    },
    precioPorNoche: {
        type: Number,
        min: 0,
        required: true
    },
    registroDeCambiosDeEstado: [cambioEstadoReservaSchema]
})

reservaSchema.loadClass(Reserva)

/**
 * Retorna el modelo de reserva según la conexión pasada como parámetro.
 * @param {import('mongoose').Connection} connection: Conexión a usar en el modelo. MongoDbClient.get<x>Connection();
 * @returns {import('mongoose').Model<Reserva>} modelo de mongose para ejecutar operaciones
 */
export function getReservaModel(connection) {
    return connection.model(modelNames.reserva, reservaSchema)
}