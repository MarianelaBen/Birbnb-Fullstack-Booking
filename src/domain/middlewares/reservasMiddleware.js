import { AlojamientoNotAvailableError } from "../exceptions/alojamientoNotAvailable";
import { ReservaNotFoundError } from "../exceptions/reservaNotFound";

export function reservasErrorHandler(err, req, res, next) {
    console.error(err)

    if(err.constructor.name == ReservaNotFoundError.name) {
        res.status(404).json( { id: err.reservaId} )
        return
    }

    if(err.constructor.name == AlojamientoNotAvailableError.name) {
        res.status(400).json( {error: err.message} )
        return
    }

    return res.status(500).json( { error: err.stack }) //debatir si es correcto mostrar stack o no
}

