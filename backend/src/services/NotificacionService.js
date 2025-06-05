import { Notificacion } from "../models/entities/Notificacion.js";

export class NotificacionService {

    constructor(notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }

    async findAll({ usuarioId = null, leidas = null, page = 1, limit = 10 }) {
        // 1) Traer TODAS las notificaciones
        let lista = await this.notificacionRepository.findAll();

        // 2) Filtrar por usuario, si lo pasaron
        if (usuarioId != null) {
            lista = lista.filter(n => {
                return n.usuario.equals(usuarioId)
            });
        }

        // 3) Filtrar por leídas/no leídas, si lo pasaron
        if (leidas != null) {
            lista = lista.filter(n => n.leida === leidas);
        }

        // 4) Calcular total **tras** filtros
        const total = lista.length;

        // 5) Paginación
        const pageNum = Math.max(Number(page), 1);
        const limitNum = Math.min(Math.max(Number(limit), 1), 100);
        const offset = (pageNum - 1) * limitNum;
        const dataPage = lista.slice(offset, offset + limitNum);

        const total_pages = Math.ceil(total / limitNum);

        // 6) DTO
        const data = dataPage.map(n => this.toDTO(n));

        return {
            page: pageNum,
            per_page: limitNum,
            total,
            total_pages,
            data
        };
    }

    async findById(id) {
        const notificacion = await this.notificacionRepository.findById(id);
        return notificacion ? this.toDTO(notificacion) : null;
    }

    async update(id) {
        const notificacion = await this.notificacionRepository.findById(id);

        if (!notificacion) return { error: "not-found" };

        if (notificacion.leida) return { error: "La notificacion ya fue leida" };

        notificacion.marcarComoLeida();

        const actualizado = await this.notificacionRepository.update(notificacion);
        return this.toDTO(actualizado);

    }

    toDTO(notificacion) {
        return {
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            usuario: notificacion.usuario,
            reservaAsociada: notificacion.reservaAsociada,
            fechaAlta: notificacion.fechaAlta,
            leida: notificacion.leida,
            fechaLeida: notificacion.fechaLeida,
        }
    }

    async create(dto) {
        if (!dto.mensaje || !dto.usuario) {
            throw new Error("Mensaje y usuario son obligatorios.");
        }
        const nuevaNotificacion = await this.notificacionRepository.create(dto);
        return nuevaNotificacion;
    }

}