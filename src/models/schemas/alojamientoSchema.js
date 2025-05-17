import mongoose from "mongoose"
import { Moneda } from "../enums/Moneda"
import { Alojamiento } from "../entities/Alojamiento"
import { Caracteristica } from "../enums/Caracteristica"
import { modelNames } from "./constants"
import { direccionSchema } from "./direccionSchema"
import { fotoSchema } from "./fotoSchema"

const alojamientoSchema = new mongoose.Schema({
    anfitrion: {
        type: mongoose.Schema.Types.ObjectId,
        ref: modelNames.usuario,
        required: true
    },
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    descripcion: {
        type: String,
        required: true,
        trim: true
    },
    precioPorNoche: {
        type: Number,
        required: true,
        min: 0
    },
    moneda: {
        type: String,
        required: true,
        enum: Object.values(Moneda)
    },
    horarioCheckIn: {
        type: String,
        required: true,
        validate: {
            validator: function (value) {
                return /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
            },
            message: props => `${props.value} no es una hora váida (hh:mm)`
        }
    },
    horarioCheckOut: {
        type: String,
        required: true,
        validate: {
            validator: function (value) {
                return /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
            },
            message: props => `${props.value} no es una hora váida (hh:mm)`

        }
    },
    cantHuespedesMax: {
        type: Number,
        min: 1,
        required: true
    },
    caracteristicas: [{
        type: String,
        required: true,
        enum: Object.values(Caracteristica)
    }],
    direccion: direccionSchema,
    fotos: [fotoSchema]
    // reservas
}, { timestamps: true })

alojamientoSchema.loadClass(Alojamiento)

export function getAlojamientoModel(connection) {
    return connection.model(modelNames.alojamiento, alojamientoSchema)
}
