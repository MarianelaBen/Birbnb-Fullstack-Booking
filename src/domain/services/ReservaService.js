import { Reserva } from "../models/entities/Reserva.js";

export class ReservaService{

    constructor(reservaRepository){
        this.reservaRepository = reservaRepository;
    }
}