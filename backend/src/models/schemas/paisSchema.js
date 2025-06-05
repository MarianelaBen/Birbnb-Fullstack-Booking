import mongoose from "mongoose"
import { modelNames } from "./constants"
import { Pais } from "../entities/Pais"

const paisSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
})

paisSchema.loadClass(Pais)

export function getPaisModel(connection) {
    return connection.model(modelNames.pais, paisSchema)
}
