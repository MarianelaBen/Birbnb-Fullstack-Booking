export class NotificacionController{

    constructor(notificacionService){
        this.notificacionService = notificacionService;
    }

    // TODO CREAR NOTIFICACION (al crearse una reserva, se debe crear una notificacion)

    async findAll(req, res) {
        // 1) Parseo usuario
        const usuarioId = req.query.usuario
            ? Number(req.query.usuario)
            : null;

        // 2) Parseo leidas como boolean
        let leidasParam = null;
        if (req.query.leidas === 'true')  leidasParam = true;
        if (req.query.leidas === 'false') leidasParam = false;

        // 3) Page & limit
        const page  = req.query.page  ?? 1;
        const limit = req.query.limit ?? 10;

        const notificacionesPaginadas = await this.notificacionService.findAll({usuarioId, leidas: leidasParam, page, limit});

        res.json(notificacionesPaginadas);
    }

    async findById(req, res) {
        const id = Number(req.params.id);
        const notificacion = await this.notificacionService.findById(id);
        if (!notificacion) {
            return res.status(404).json({ error: "Notificacion no encontrada" });
        }
        res.json(notificacion);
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