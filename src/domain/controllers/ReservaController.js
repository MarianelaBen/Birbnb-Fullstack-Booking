import { TipoUsuario } from "../enums/TipoUsuario";
import { Usuario } from "../models/entities/Usuario";
import { Alojamiento } from "../modelse/entitties/Alojamiento";
import { RangoFechas } from "../modelse/entitties/RangoFechas";


export class ReservaController {

    constructor(reservaService) {
        this.reservaService = reservaService;
    }

    findAll = (req, res) => {
        try {
            const { user } = req.query;
            const reservas = this.reservaService.findAll(user);
            res.status(200).json({ res: 'ok', data: reservas });
        } catch (error) {
            res.status(500).json({ res: 'err', code: 'UNKNOWN' });
        }
    };

    findById = (req, res) => {
        const id = Number(req.params.id);
        const reserva = this.reservaService.findById(id);
        if (!reserva) {
            return res.status(404).json({ error: "Reserva no encontrada" });
        }
        res.json(reserva);
    };

    create = (req, res) => {
        const reserva = req.body;
        const { huesped, alojamiento, rangoFechas } = reserva;

        if ( !huesped ||  !alojamiento ||  !rangoFechas ) {
            return res.status(400).json({ error: "Datos inválidos" });
        }

        if ( huesped.tipo !== TipoUsuario.HUESPED){
            return res.status(403).json({ error: "Solo los huespedes pueden reservar un alojamiento"})
        }

        if ( !rangoFechas.fechaInicio || !rangoFechas.fechaFin || new Date(rangoFechas.fechaInicio) >= new Date(rangoFechas.fechaFin)){
            return res.status(400).json({ error: "La fecha de inicio debe ser anterior a la de fecha de fin" });
        }

        const nuevaReserva = this.reservaService.create(reserva);

        if (!nuevaReserva){
            return res.status(400).json({ error: "El Alojamiento no está disponible"})
        }

        res.status(200).json({ data: nuevaReserva }); //si salio todo bien

    }

    delete = async (req, res) => {
        const id = Number(req.params.id);
        const eliminado = await this.reservaService.delete(id);
        if (eliminado === 'reserva_inexistente')
            return res.status(404).json({ res: 'err', msg: "Reserva no encontrada" });
        if (eliminado === 'reserva_iniciada')
            return res.status(403).json({ res: 'err', msg: "Operación no disponible" });
        res.status(204).send();
    };

    update = (req, res) => {
        const id = Number(req.params.id);
        const { rangoFechas } = req.body;
        
        if ( !rangoFechas ) {
            return res.status(400).json({ error: "Datos inválidos" });
        }

        if ( !rangoFechas.fechaInicio || !rangoFechas.fechaFin || new Date(rangoFechas.fechaInicio) >= new Date(rangoFechas.fechaFin)){
            return res.status(400).json({ error: "La fecha de inicio debe ser anterior a la de fecha de fin" });
        }
        
        const modificacion = this.reservaService.update(id,rangoFechas);
        
        if (modificacion === null) {
            return res.status(404).json({ error: "Reserva no encontrada" });
        }
        
        if (modificacion === false) {
            return res.status(400).json({ error: "No se puede modificar la reserva" });
        }

        return res.status(200).json({ data: modificacion });

    }




}