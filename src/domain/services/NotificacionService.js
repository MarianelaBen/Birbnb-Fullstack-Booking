import { Notificacion } from "../models/entities/Notificacion.js";

export class NotificacionService{
    
    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository;
    }

    async findAll({leidas = null, sinLeer = null, page = 1, limit = 10}){
        const pageNum = Math.max(Number(page), 1);
        const limitNum = Math.min(Math.max(Number(limit), 1), 100);

        let notificaciones = await this.notificacionRepository.findByPage(pageNum, limitNum);

        if(leidas){
            notificaciones = notificaciones.filter(n => n.leida);
        }

        if(sinLeer){
            notificaciones = notificaciones.filter(n => !n.leida);
        }

        const total = await this.notificacionRepository.countAll();
        const total_pages = Math.ceil(total / limitNum);
  
        const data = notificaciones.map(n => this.toDTO(n));  
        return {
            page: pageNum,
            per_page: limitNum,
            total: total,
            total_pages: total_pages,
            data: data,
        };
    }

    async findById(id){
        const notificacion = await this.notificacionRepository.findById(id);
        return notificacion ? this.toDTO(notificacion) : null;
    }

    async update(id){
        const notificacion = await this.notificacionRepository.findById(id);

        if(!notificacion) return {error: "not-found"};

        if(notificacion.leida)return {error: "La notificacion ya fue leida"};
        
        notificacion.marcarComoLeida();
        
        const actualizado = await this.notificacionRepository.update(notificacion);
        return this.toDTO(actualizado);

    }

    toDTO(notificacion){
        return{
            id: notificacion.id,
            mensaje: notificacion.mensaje,
            usuario: notificacion.usuario,
            reservaAsociada: notificacion.reservaAsociada,
            fechaAlta: notificacion.fechaAlta,
            leida: notificacion.leida,
            fechaLeida: notificacion.fechaLeida,
        }
    }

}