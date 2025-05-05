import { Usuario } from "../models/entities/Usuario";
import { Alojamiento } from "../modelse/entitties/Alojamiento";
import { RangoFechas } from "../modelse/entitties/RangoFechas";


export class ReservaController{

    constructor(reservaService){
        this.reservaService = reservaService;
    }

    findAll = (req, res) => {
        try {
            
            const { user } = req.query;
            const reservas = this.reservaService.findAll(user);
            res.json({res: 'ok', data: reservas});
        } catch (error) {
            res.status(500).json({res: 'err', code: 'UNKNOWN'});
        }
    };

    findById = (req, res) => {
        const id = Number(req.params.id);
        const reserva = this.reservaService.findById(id);
        if(!reserva){
            return res.status(404).json({ error: "Producto no encontrado." });
        }
        res.json(reserva);
    };

    create = (req, res) => {
        const reserva = req.body;
        const { huesped, alojamiento, rangoFechas } = reserva;

        if (typeof huesped !== Usuario || typeof alojamiento !== Alojamiento || typeof rangoFechas !== RangoFechas) {
            return res.status(400).json({ error: "Datos inválidos" });
        }
    }

    delete = (req,res) => {
        const id = Number(req.params.id);
        const eliminado = this.reservaService.delete(id);
        if(!eliminado){
            return res.status(404).json({ error: "Reserva no encontrada" });
      }
      res.status(204).send();
    };

}