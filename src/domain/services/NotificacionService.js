import { Notificacion } from "../models/entities/Notificacion.js";

export class NotificacionService{
    
    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository;
    }
}