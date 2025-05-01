import { Reserva } from "../models/entities/Reserva";

export class ReservaService{

    constructor(reservaRepository){
        this.reservaRepository = reservaRepository;
    }
}