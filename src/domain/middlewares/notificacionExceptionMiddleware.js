import { NotificacionNotFoundError } from "../exceptions/notificacionNotFound.js";

export function notificacionExceptionMiddleware(err, req, res, next){
    if(err.constructor.name == NotificacionNotFoundError.name){
        return res.status(404).json({ error: err.message});
    }

    return res.status(500).json({ error: err.stack })
}