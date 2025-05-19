import path from "node:path";
import fs from "node:fs/promises";
import { Alojamiento } from "../../domain/entities/Alojamiento.js";
export class AlojamientoRepository {
  static alojamientosPath = path.join("data", "alojamientos.json");

  async findAll() {
    const data = await fs.readFile(AlojamientoRepository.alojamientosPath);
    const dataObjects = JSON.parse(data);
    const alojamientos = mapToAlojamientos(dataObjects);
    return alojamientos;
  }

  async save(alojamiento) {
    const alojamientos = await this.findAll();
    alojamiento.id = alojamientos.length + 1;
    alojamientos.push(alojamiento);
    const dataObjects = mapToDataObjects(alojamientos);
    await fs.writeFile(
      AlojamientoRepository.alojamientosPath,
      JSON.stringify(dataObjects)
    );
    return alojamiento;
  }

  async findByPage(pageNum, limitNum) {
    const alojamientos = await this.findAll();
    const offset = (pageNum - 1) * limitNum;
    return alojamientos.slice(offset, offset + limitNum);
  }

  async countAll() {
    const alojamientos = await this.findAll();
    return alojamientos.length;
  }

  async findById(id) {
    const alojamientos = await this.findAll();      //estamos cargando todos los aloj. para buscar uno, por hay es mas facil this.repo.findById, delegarlo.
    const alojamiento = alojamientos.find((a) => a.id === id);
    return alojamientos.find((a) => a.id === id);
  }
}

function mapToAlojamientos(dataObjects) {
  return dataObjects.map(mapToAlojamiento);
}

function mapToAlojamiento(dataObject) {
  const {
    anfitrion,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos,
  } = dataObject;
  const alojamiento = new Alojamiento(
    anfitrion,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos
  );
  alojamiento.id = dataObject.id;
  return alojamiento;
}

function mapToDataObject(alojamiento) {
  const {
    anfitrion,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos,
  } = alojamiento;
  return {
    id: alojamiento.id,
    nombre,
    descripcion,
    precioPorNoche,
    moneda,
    horarioCheckIn,
    horarioCheckOut,
    direccion,
    cantHuespedesMax,
    caracteristicas,
    fotos,
  };
}

function mapToDataObjects(alojamientos) {
  return alojamientos.map(mapToDataObject);
}
