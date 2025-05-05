import { Reserva } from "../models/entities/Reserva.js";

export class ReservaService{

    constructor(reservaRepository){
        this.reservaRepository = reservaRepository;
    }

    findById(id){
        const reserva = this.reservaRepository.findById(id);
        return reserva ? this.toDTO(reserva) : null;
    }


    create(reserva){
        const { huesped, alojamiento, rangoFechas } = reserva;
        
        const existente = this.reservaRepository.findById(id);
        if (existente) return null;

        const nuevo = new Reserva(huesped, alojamiento, rangoFechas);

        this.reservaRepository.save(nuevo);
        return this.toDTO(nuevo)
    }

    delete(id){
        return this.reservaRepository.deleteById(id);
    }

    toDTO(reserva) {
        return {
          id: reserva.id,
          huesped: reserva.huesped,
          alojamiento: reserva.alojamiento,
          rangoFechas: reserva.rangoFechas
        };
      }

    async findAllByUser(user) {
        this.reservaRepository.
    }
}