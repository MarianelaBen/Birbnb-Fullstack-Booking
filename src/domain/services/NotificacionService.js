import { Notificacion } from "../models/entities/Notificacion";

export class NotificacionService{
    
    constructor(notificacionRepository){
        this.notificacionRepository = notificacionRepository;
    }
}