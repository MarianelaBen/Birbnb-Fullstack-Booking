import mongoose from "mongoose";

export const rangoFechasSchema = new mongoose.Schema({
    inicio: { type: Date, required: true },
    fin: { type: Date, required: true }
}, { _id: false })