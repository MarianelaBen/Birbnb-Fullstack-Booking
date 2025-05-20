import { TipoUsuario } from "../models/enums/TipoUsuario.js";
import { Usuario } from "../models/entities/Usuario.js";
import { Alojamiento } from "../models/entities/Alojamiento.js";
import { RangoFechas } from "../models/entities/RangoFechas.js";


export class ReservaController {

    constructor(reservaService) {
        this.reservaService = reservaService;
    }

    async findAll(req, res) {
        const { user, page = 1, limit = 10 } = req.query;
        const reservasPaginadas = await this.reservaService.findAll({ user, page, limit });
        res.json(reservasPaginadas);
    };

    async findById(req, res) {
        const id = Number(req.params.id);
        const reserva = await this.reservaService.findById(id);
        //se borra el if para manejarlo a nivel de middleware 
        res.json(reserva);
    };

    async create(req, res, next) {
        const { alojamiento, rangoFechas } = req.body;

        if (!alojamiento || !rangoFechas) {
            return res.status(400).json({ error: "Datos inválidos" });
        }

        if (!rangoFechas.desde || !rangoFechas.hasta || new Date(rangoFechas.desde) >= new Date(rangoFechas.hasta)) {
            return res.status(400).json({ error: "La fecha de inicio debe ser anterior a la de fecha de fin" });
        }

        const nuevaReserva = await this.reservaService.create(req.user.id, alojamiento, rangoFechas)

        res.status(200).json({ data: nuevaReserva }); //si salio todo bien
    }

    async delete(req, res) { //agregar middlewares
        const id = Number(req.params.id);
        const eliminado = await this.reservaService.delete(id);
        if (eliminado === 'reserva_inexistente')
            return res.status(404).json({ res: 'err', msg: "Reserva no encontrada" });
        if (eliminado === 'reserva_iniciada')
            return res.status(403).json({ res: 'err', msg: "Operación no disponible" });
        res.status(204).send();
    };

    async update(req, res) {
        const id = Number(req.params.id);
        const { rangoFechas } = req.body;

        if (!rangoFechas) {
            return res.status(400).json({ error: "Datos inválidos" });
        }

        if (!rangoFechas.fechaInicio || !rangoFechas.fechaFin || new Date(rangoFechas.fechaInicio) >= new Date(rangoFechas.fechaFin)) {
            return res.status(400).json({ error: "La fecha de inicio debe ser anterior a la de fecha de fin" });
        }

        const modificacion = await this.reservaService.update(id, rangoFechas);

        if (modificacion === false) {
            return res.status(400).json({ error: "No se puede modificar la reserva" });
        }

        return res.status(200).json({ data: modificacion });

    }




}