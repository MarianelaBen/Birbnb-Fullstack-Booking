import { Notificacion } from "../domain/entities/Notificacion.js";

export class NotificacionService {

    constructor(notificacionRepository) {
        this.notificacionRepository = notificacionRepository;
    }
}