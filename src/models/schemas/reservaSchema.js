import mongoose from 'mongoose'
import { modelNames } from './constants'
import { rangoFechasSchema } from './rangoFechasSchema'
import { Reserva } from '../entities/Reserva'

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
        default: EstadoReserva.PENDIENTE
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

export function getReservaModel(connection) {
    return connection.model(modelNames.reserva, reservaSchema)
}