import { EstadoReserva } from "../enums/EstadoReserva.js";
import { Reserva } from "../models/entities/Reserva.js";

export class ReservaService {

    constructor(reservaRepository) {
        this.reservaRepository = reservaRepository;
    }

    async findById(id) {
        const reserva = await this.reservaRepository.findById(id);
        return reserva ? this.toDTO(reserva) : null;
    }


    async create(huesped, alojamiento, rangoFechas) {
        const disponible = alojamiento.estasDisponibleEn(rangoFechas);
        if (!disponible) return false;

        const nuevaReserva = new Reserva(huesped, alojamiento, rangoFechas);
        nuevaReserva.actualizarEstado("CONFIRMADA");
        
        alojamiento.reservas.push(nuevaReserva);

        await this.reservaRepository.save(nuevaReserva);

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


    async findAll({user = null, page = 1, limit = 10}) {
        const pageNum = Math.max(Number(page), 1);
        const limitNum = Math.min(Math.ma)
        
        let reservas = await this.reservaRepository.findByPage(pageNum, limitNum)
        
        if (user != null) {
            reservas = reservas.filter(r => r.huesped.id === user.id)
        }

        const total = await this.reservaRepository.countAll()
        const total_pages = Math.ceil(total / limitNum)

        const data = reservas.map(r => this.toDTO(r))
        return {
        page: pageNum,
        per_page: limitNum,
        total: total,
        total_pages: total_pages,
        data: data,
    }
    }


    async update(id, nuevasFechas){
        const reserva = await this.reservaRepository.findById(id);
        if (!reserva){
            return { error: "not-found" };
        }

        if (reserva.estado === EstadoReserva.CANCELADA){
            return false;
        }

        const alojamiento = reserva.alojamiento;
        const disponible = alojamiento.reservas.every(r => r.id === reserva.id || r.reservaValida(nuevasFechas));
        //                       esto da true e ignora la reserva con mismo id  ||   aca despues se fija las demas (las que el id no es igual)
        if(!disponible) {
            return false;
        }
        
        reserva.rangoFechas = nuevasFechas;
        await this.reservaRepository.update(reserva);
        return this.toDTO(reserva);
    }


    toDTO(reserva) {
        return {
            id: reserva.id,
            huesped: reserva.huesped,
            alojamiento: reserva.alojamiento,
            rangoFechas: reserva.rangoFechas
        }
    };

}

/*
    Otra opcion

    update(id, nuevasFechas){
        const reserva = this.reservaRepository.findById(id);
        if (!reserva){
            return null;
        }

        if (reserva.estado === EstadoReserva.CANCELADA){
            return false;
        }

        const alojamiento = reserva.alojamiento;
        alojamiento.reservas = alojamiento.reservas.filter(r => r.id !== reserva.id);

        const disponible = alojamiento.estasDisponibleEn(nuevoRangoFechas);
        if(!disponible){
        alojamiento.reservas.push(reserva);
        return false;
        }

        reserva.rangoFechas = nuevoRangoFechas;
        alojamiento.reservas.push(reserva);
        
        this.reservaRepository.update(reserva);
        return this.toDTO(reserva);
    }
*/