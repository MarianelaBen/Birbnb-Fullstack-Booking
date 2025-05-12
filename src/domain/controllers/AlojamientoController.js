export class AlojamientoController{
    
    constructor(alojamietoService){
        this.alojamientoService = alojamietoService;
    }
    //TODO: RESOLVER DUDAS CON LOS FILTROS UBICACIÓN Y CARACTERISTICAS ESPECIALES.
    async findAll(req, res){
        const {ubicacion, precioMinimo, precioMaximo, cantHuespedesPermitidos, caracteristicasEspeciales, page = 1, limit = 10} = req.query;
    
        // Convertir caracteristicasEspeciales en array
        const caracteristicasArray = caracteristicasEspeciales
            ? caracteristicasEspeciales.split(',').map((c) => c.trim())
            : [];

        const filtros = {
            ubicacion,
            precioMinimo: precioMinimo ? Number(precioMinimo) : null,
            precioMaximo: precioMaximo ? Number(precioMaximo) : null,
            cantHuespedesPermitidos: cantHuespedesPermitidos ? Number(cantHuespedesPermitidos) : null,
            caracteristicasEspeciales: caracteristicasArray,
            page: Number(page),
            limit: Number(limit),
        };
        const alojamientosPaginados = await this.alojamientoService.findAll(filtros);
        res.json(alojamientosPaginados);
    };
        
    async findById(req, res){
        const id = Number(req.params.id);
        const alojamiento = await this.alojamientoService.findById(id);
        if(!alojamiento){
            return res.status(404).json({ error : "Alojamiento no encontrado."});
        }
        res.json(alojamiento);
    };
}


/*
    Agregar en caso de que agregemos la funcnion que esta comentada en el service
    const filtros = {
    ubicacion: {
    ciudad: req.query.ciudad,
    pais: req.query.pais
},
    precioMinimo: req.query.precioMinimo,
    precioMaximo: req.query.precioMaximo,
    cantHuespedesPermitidos: req.query.cantHuespedes,
    caracteristicasEspeciales: req.query.caracteristicas ? req.query.caracteristicas.split(',') : [],
    page: req.query.page,
    limit: req.query.limit
}; */