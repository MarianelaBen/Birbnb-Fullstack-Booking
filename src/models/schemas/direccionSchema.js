import mongoose from "mongoose";
import { modelNames } from "./constants.js";

export const direccionSchema = new mongoose.Schema({
    calle: { type: String, required: true },
    altura: { type: String, required: true },
    ciudad: {
        type: mongoose.Schema.Types.ObjectId,
        ref: modelNames.ciudad,
        required: true
    },
    lat: { type: Number, required: true },
    long: { type: Number, required: true }
}, { _id: false })