import path from "node:path"
import fs from "node:fs/promises" //este modulo trabaja con callbacks, al agregarle /promises trabaja con promesas
import { Reserva }       from "../entities/Reserva.js";
import { Alojamiento }   from "../entities/Alojamiento.js";
import { RangoFechas }    from "../entities/RangoFechas.js";
import { ReservaNotFoundError } from "../../exceptions/reservaNotFound.js";
export class ReservaRepository {

    static reservasPath = path.join("data", "reservas.json"); //eliminé el constructor porque como ahora vamos a trabajar con archivos, no necesitamos el array.

    async findAll() {
        const data = await fs.readFile(ReservaRepository.reservasPath);
        const dataObjects = JSON.parse(data);
        const reservas = mapToReservas(dataObjects)
        return reservas;
    }

    async findById(id) {
        const reservas = await this.findAll()
        const reserva = reservas.find(r => r.id === id)
        if(!reserva) { throw new ReservaNotFoundError(id) } 
        return reserva
    }

    async findByPage(pageNum, limitNum){
        const reservas = await this.findAll()
        const offset = (pageNum - 1) * limitNum;
        return reservas.slice(offset, offset + limitNum);
    }

    async save(reserva) {
        const reservas = await this.findAll()
        reserva.id = reservas.length + 1
        reservas.push(reserva);
        const dataObjects = mapToDataObjects(reservas)
        await fs.writeFile(ReservaRepository.reservasPath, JSON.stringify(dataObjects))
        return reserva;
    }

    async deleteById(id) { //ESTE METODO YA NO SIRVE
        // yo acá haría una baja lógica, no eliminaría directamente en el repsoitorio.
        // Le pondría una fecha de finalización o un flag que indique que la reserva está cancelada
        const index = this.reservas.findIndex(r => r.id === id);
        if (index === -1) return false;
        this.reservas.splice(index, 1);
        return true;
    }

    async update(reserva) {
      // 1) Cargo todo
      const all = await this.findAll();

      // 2) Reemplazo la instancia por la versión modificada
      const updated = all.map(r => r.id === reserva.id ? reserva : r);

      // 3) Llevo de vuelta a objetos planos y guardo
      const dataObjects = mapToDataObjects(updated);
      await fs.writeFile(
        ReservaRepository.reservasPath,    // usa aquí tu propiedad estática
        JSON.stringify(dataObjects, null, 2)
      );
      return reserva;
    }

    async countAll(){
        const reservas = await this.findAll()
        return reservas.length;
    }
}

function mapToReserva(data) {
  // 1) Reconstruyo el Alojamiento con su lista de reservas vacía por ahora
  const aloj = new Alojamiento(
    data.alojamiento.anfitrion,
    data.alojamiento.nombre,
    data.alojamiento.descripcion,
    data.alojamiento.precioPorNoche,
    data.alojamiento.moneda,
    data.alojamiento.horarioCheckIn,
    data.alojamiento.horarioCheckOut,
    data.alojamiento.direccion,
    data.alojamiento.cantHuespedesMax,
    data.alojamiento.caracteristicas,
    data.alojamiento.fotos
  );
  
  // 2) Reconstruyo el rango de fechas
  //    Asegúrate que el JSON use las mismas claves (en tu ejemplo: "rango": { inicio, fin })
  const rango = new RangoFechas(
    new Date(data.rango.inicio),
    new Date(data.rango.fin)
  );
  
  // 3) Creo la Reserva con las entidades ya válidas
  const reserva = new Reserva(data.huesped, aloj, rango);
  reserva.id = data.id;            // setter en tu clase Reserva
  reserva.estado = data.estado;    // opcional, si guardas estado en JSON
  reserva.fechaAlta = new Date(data.fechaAlta);
  // si tu JSON incluye registroDeCambiosDeEstado, podrías reasignarlo también

  return reserva;
}

function mapToReservas(dataArray) {
  return dataArray.map(mapToReserva);
}

// Y para persistir, tu mapToDataObject no necesita tocar Alojamiento ni RangoFechas, 
// solo vuelves a plano las propiedades:
function mapToDataObject(reserva) {
  return {
    id: reserva.id,
    huesped: reserva.huesped,
    alojamiento: {
      anfitrion:      reserva.alojamiento.anfitrion,
      nombre:         reserva.alojamiento.nombre,
      descripcion:    reserva.alojamiento.descripcion,
      precioPorNoche: reserva.alojamiento.precioPorNoche,
      moneda:         reserva.alojamiento.moneda,
      horarioCheckIn:  reserva.alojamiento.horarioCheckIn,
      horarioCheckOut: reserva.alojamiento.horarioCheckOut,
      direccion:      reserva.alojamiento.direccion,
      cantHuespedesMax: reserva.alojamiento.cantHuespedesMax,
      caracteristicas:    reserva.alojamiento.caracteristicas,
      fotos:              reserva.alojamiento.fotos
    },
    rango: {
      inicio: reserva.rangoFechas.fechaInicio.toISOString(),
      fin:    reserva.rangoFechas.fechaFin.toISOString()
    },
    estado: reserva.estado
    // opcional: estado, fechaAlta, registroDeCambiosDeEstado…
  };
}

function mapToDataObjects(reservas) {
  return reservas.map(mapToDataObject);
}