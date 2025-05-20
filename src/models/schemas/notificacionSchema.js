import mongoose from "mongoose";
import { string } from "zod";
import { modelNames } from "./constants";
import { Notificacion } from "../entities/Notificacion";

export const notificacionSchema = new mongoose.Schema({
    mensaje: {
        type: string,
        required: true
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: modelNames.usuario,
        required: true
    },
    reservaAsociada: {
        type: mongoose.Schema.Types.ObjectId
    },
    fechaAlta: {
        type: Date,
        default: Date.now
    },
    leida: {
        type: Boolean,
        default: false
    },
    fechaLeida: {
        type: Date
    }
})


notificacionSchema.loadClass(Notificacion)

export function getNotificacionModel(connection) {
    return connection.model(modelNames.notificacion, notificacionSchema)
}
