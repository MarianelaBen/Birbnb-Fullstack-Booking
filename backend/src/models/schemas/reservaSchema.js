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
    huespedes: {
        type: Number,
        min: 1,
        required: true
    },
    registroDeCambiosDeEstado: [cambioEstadoReservaSchema]
})

reservaSchema.loadClass(Reserva)

export const ReservaModel = mongoose.model(modelNames.reserva, reservaSchema)