export class NotificacionController{

    constructor(notificacionService){
        this.notificacionService = notificacionService;
    }

    // TODO CREAR NOTIFICACION (al crearse una reserva, se debe crear una notificacion)

    async findAll(req, res) {
        const {leidas, sinLeer, page = 1, limit = 10} = req.query;
        const notificacionesPaginadas = await this.notificacionService.findAll({leidas, sinLeer, page, limit});
        res.json(notificacionesPaginadas);
    }

    async findById(req, res) {
        const id = Number(req.params.id);
        const notificacion = await this.notificacionService.findById(id);
        if (!producto) {
            return res.status(404).json({ error: "Notificacion no encontrada" });
        }
        res.json(producto);
    }

    async update (req, res) {
        const id = Number(req.params.id);

        const actualizado = await this.notificacionService.update(id)

              
        if (actualizado.error === "not-found") {
            return res.status(404).json({ error: "Notificacion no encontrada" });
        }

        res.json(actualizado);
    }
}