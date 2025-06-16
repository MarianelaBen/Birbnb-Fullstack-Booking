export const reservas = [
  {
    fechaAlta: new Date("2025-06-16T14:00:00.000Z"),
    estado: "PENDIENTE",
    huespedReservador: {
      nombre: "Lucía Martínez",
      email: "lucia.martinez@example.com"
    },
    alojamiento: {
      anfitrion: {
        nombre: "Carlos Gómez",
        email: "carlos.gomez@example.com"
      },
      nombre: "Departamento con servicios incluidos entero en Buenos Aires, Argentina",
      descripcion: "Una cabaña acogedora rodeada de naturaleza.",
      precioPorNoche: 15000,
      moneda: "ARS",
      horarioCheckIn: "14:00",
      horarioCheckOut: "10:00",
      direccion: "Ruta 40 km 2020, Bariloche, Argentina",
      cantHuespedesMax: 4,
      caracteristicas: ["WiFi", "Parrilla", "Estacionamiento"],
      fotos: [process.env.PUBLIC_URL + "/images/depto1.avif", process.env.PUBLIC_URL + "/images/depto2.avif"]
    },
    rangoFechas: {
      desde: "2025-07-01",
      hasta: "2025-07-05"
    },
    precioPorNoche: 15000,
    registroDeCambiosDeEstado: []
  },
  {
    fechaAlta: new Date("2025-06-14T10:30:00.000Z"),
    estado: "PENDIENTE",
    huespedReservador: {
      nombre: "Martín Ruiz",
      email: "martin.ruiz@example.com"
    },
    alojamiento: {
      anfitrion: {
        nombre: "Ana Torres",
        email: "ana.torres@example.com"
      },
      nombre: "Departamento en complejo residencial entero en Buenos Aires, Argentina",
      descripcion: "Moderno y luminoso, cerca del subte y bares.",
      precioPorNoche: 20000,
      moneda: "ARS",
      horarioCheckIn: "15:00",
      horarioCheckOut: "11:00",
      direccion: "Av. Santa Fe 3456, CABA, Argentina",
      cantHuespedesMax: 2,
      caracteristicas: ["WiFi", "Balcón", "Aire acondicionado"],
      fotos: [process.env.PUBLIC_URL + "/images/depto2.avif", process.env.PUBLIC_URL + "/images/depto21.avif"]
    },
    rangoFechas: {
      desde: "2025-06-20",
      hasta: "2025-06-25"
    },
    precioPorNoche: 20000,
    registroDeCambiosDeEstado: []
  },
  {
    fechaAlta: new Date("2025-06-10T09:00:00.000Z"),
    estado: "PENDIENTE",
    huespedReservador: {
      nombre: "Sofía López",
      email: "sofia.lopez@example.com"
    },
    alojamiento: {
      anfitrion: {
        nombre: "Pedro Fernández",
        email: "pedro.fernandez@example.com"
      },
      nombre: "Vivienda alquilada entero en Buenos Aires, Argentina",
      descripcion: "Ideal para vacaciones familiares.",
      precioPorNoche: 18000,
      moneda: "ARS",
      horarioCheckIn: "13:00",
      horarioCheckOut: "10:00",
      direccion: "Bv. San Juan 1234, Córdoba, Argentina",
      cantHuespedesMax: 6,
      caracteristicas: ["Pileta", "WiFi", "Garage"],
      fotos: [process.env.PUBLIC_URL + "/images/depto3.avif", process.env.PUBLIC_URL + "/images/depto31.avif"]
    },
    rangoFechas: {
      desde: "2025-08-10",
      hasta: "2025-08-15"
    },
    precioPorNoche: 18000,
    registroDeCambiosDeEstado: []
  }
];
