import { Alojamiento } from "../models/entities/Alojamiento.js";

export class AlojamientoService{

    constructor(alojamientoRepository){
        this.alojamientoRepository = alojamientoRepository;
    }

    //TODO: RESOLVER DUDAS CON LOS FILTROS UBICACIÓN Y CARACTERISTICAS ESPECIALES.
    findAll({ubicacion, precioMinimo, precioMaximo, cantHuespedesPermitidos, caracteristicasEspeciales, page, limit}){
        const pageNum = Math.max(Number(page), 1);
        const limitNum = Math.min(Number.max(Number(limit), 1), 100);
        const min = precioMinimo !== null ? Number(precioMinimo) : null;
        const max = precioMaximo !== null ? Number(precioMaximo) : null;
        const maxHuespedes = cantHuespedesPermitidos !== null ? Number(cantHuespedesPermitidos) : null;
        
        
        let alojamientos = this.alojamientoRepository.findByPage(pageNum, limitNum);

        if(max && min){
            alojamientos = alojamientos.filter(a => a.tuPrecioEstaDentroDe(min,max));
        }


        if(caracteristicasEspeciales.length > 0) {
            alojamientos = alojamientos.filter( a => caracteristicasEspeciales.all(c => a.tenesCaracteristica(c)));
        }

        if ( cantHuespedesPermitidos !== null) {
            alojamientos = alojamientos.filter(a => a.puedenAlojarse(cantHuespedesPermitidos));
        }

        const total = this.alojamientoRepository.countAll();
        const total_pages = Math.ceil(total / limitNum);

        const data = alojamientos.map(a => this.toDTO(a));
        return {
            page: pageNum,
            per_page: limitNum,
            total: total,
            total_pages: total_pages,
            data: data,
        };

    };

    toDTO(alojamiento) {
        return {
            nombre: alojamiento.nombre,
            precioPorNoche: alojamiento.precioPorNoch,
            cantHuespedesMax: alojamiento.cantHuespedesMax,
            caracteristicas: alojamiento.caracteristicas,
            direccion: alojamiento.direccion
        };
    };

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