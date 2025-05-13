import { Alojamiento } from "../models/entities/Alojamiento.js";

export class AlojamientoService{

    constructor(alojamientoRepository){
        this.alojamientoRepository = alojamientoRepository;
    }

    //TODO: RESOLVER DUDAS CON LOS FILTROS UBICACIÓN Y CARACTERISTICAS ESPECIALES.
    async findAll({ubicacion, precioMinimo, precioMaximo, cantHuespedesPermitidos, caracteristicasEspeciales, page = 1, limit = 10}){
        const pageNum = Math.max(Number(page), 1);
        const limitNum = Math.min(Math.max(Number(limit), 1), 100);
        
        let alojamientos = await this.alojamientoRepository.findByPage(
        pageNum,
        limitNum
        );

                // 1) Filtrar por ubicación (ciudad o país, case-insensitive)
        if (ubicacion) {
        const loc = ubicacion.toLowerCase();
        alojamientos = alojamientos.filter(a =>
            a.direccion.ciudad.toLowerCase().includes(loc) ||
            a.direccion.pais.toLowerCase().includes(loc)
        );
        }


        // Filtro de precio
        if (precioMinimo !== null && precioMaximo !== null) {
        alojamientos = alojamientos.filter((a) =>
            a.tuPrecioEstaDentroDe(precioMinimo, precioMaximo)
        );
        }

        // Filtro de características
        if (Array.isArray(caracteristicasEspeciales) && caracteristicasEspeciales.length > 0) {
        alojamientos = alojamientos.filter((a) =>
            caracteristicasEspeciales.every((c) => a.tenesCaracteristica(c))
        );
        }

        // Filtro de capacidad de huéspedes
        if (cantHuespedesPermitidos !== null) {
        alojamientos = alojamientos.filter((a) =>
            a.puedenAlojarse(cantHuespedesPermitidos)
        );
        }

        const total = await this.alojamientoRepository.countAll();
        const total_pages = Math.ceil(total / limitNum);

        return {
        page: pageNum,
        per_page: limitNum,
        total,
        total_pages,
        data: alojamientos.map((a) => this.toDTO(a)),
        };

    };

    toDTO(alojamiento) {
        return {
            nombre: alojamiento.nombre,
            precioPorNoche: alojamiento.precioPorNoche,
            cantHuespedesMax: alojamiento.cantHuespedesMax,
            caracteristicas: alojamiento.caracteristicas,
            direccion: alojamiento.direccion,
        };
    }

    async findById(id) {
        const alojamiento = await this.alojamientoRepository.findById(id);
        return alojamiento ? this.toDTO(alojamiento) : null;
    }
}


/*
// Filtro por ubicación
    if (ubicacion) {
    alojamientos = alojamientos.filter(a => {
        const ciudadAlojamiento = a.direccion.ciudad.nombre.toLowerCase();
        const paisAlojamiento = a.direccion.ciudad.pais.toLowerCase();
        const ciudadFiltro = ubicacion.ciudad?.toLowerCase();
        const paisFiltro = ubicacion.pais?.toLowerCase();

        const coincideCiudad = ciudadFiltro ? ciudadAlojamiento === ciudadFiltro : true;
        const coincidePais = paisFiltro ? paisAlojamiento === paisFiltro : true;

        return coincideCiudad && coincidePais;
    });
    }

//Se probaria asi: GET /alojamientos?pais=argentina&precioMaximo=200&caracteristicas=wifi,piscina
    */