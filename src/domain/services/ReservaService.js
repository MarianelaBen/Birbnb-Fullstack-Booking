import { Reserva } from "../models/entities/Reserva.js";

export class ReservaService {

    constructor(reservaRepository) {
        this.reservaRepository = reservaRepository;
    }

    findById(id) {
        const reserva = this.reservaRepository.findById(id);
        return reserva ? this.toDTO(reserva) : null;
    }


    create(reserva) {
        const { huesped, alojamiento, rangoFechas } = reserva;

        //no se si tiene sentido que haya una reserva con ese id porque de eso se encarga el repositorio
        /*const existente = this.reservaRepository.findById(id);
        if (existente) return null;*/

        const disponible = alojamiento.estasDisponibleEn(rangoFechas);
        if (!disponible) return false;

        const nuevaReserva = new Reserva(huesped, alojamiento, rangoFechas);
        nuevaReserva.actualizarEstado("CONFIRMADA");
        
        alojamiento.reservas.push(nuevaReserva);

        this.reservaRepository.save(nuevaReserva);

        return this.toDTO(nuevaReserva);
    }

    async delete(id) {
        const reserva = await this.reservaRepository.findById(id);
        if (reserva == null) { 
            return { res: 'reserva_inexistente' }
        }
        if (new Date(reserva.rangoFechas.fechaInicio).getTime() < new Date().getTime()) {
            return this.reservaRepository.deleteById(id);
        }
        if (reserva == null) { 
            return { res: 'reserva_iniciada' }
        }
    }

    toDTO(reserva) {
        return {
            id: reserva.id,
            huesped: reserva.huesped,
            alojamiento: reserva.alojamiento,
            rangoFechas: reserva.rangoFechas
        }
    };

    async findAll(user = null) {
        const reservas = this.reservaRepository.findAll()
        if (user != null) {
            return reservas.filter(reserva => reserva.huesped === user)
        }
        return reservas
    }
}

