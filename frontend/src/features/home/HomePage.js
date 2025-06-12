import Header from "../../components/header/Header"
import Footer from "../../components/footer/Footer";
import Carousel from "../../components/carousel/Carousel";
import React, { useState, useEffect } from "react";
import {alojamientos} from "../../mockData/alojamientos";

export function HomePage() {
  const [alojamientos, setAlojamientos] = useState([]);

  useEffect(() => {
    setAlojamientos(alojamientos);
  }, []);

  const fetchAlojamientos = ({
    lugar,
    capacidad,
    min,
    max,
    caracteristicas,
  }) => {
    const resultados = alojamientos.filter((a) => {
      const titleLower = a.title.toLowerCase();

      const coincideLugar = !lugar || titleLower.includes(lugar.toLowerCase());
      const coincideCaracteristica =
        !caracteristicas ||
        a.caracteristicas.some((c) =>
          c.toLowerCase().includes(caracteristicas.toLowerCase())
        );

      const precioMatch = a.price.match(/\$([\d]+)/);
      const precioNum = precioMatch ? parseInt(precioMatch[1]) : 0;

      const coincideMin = !min || precioNum >= parseInt(min);
      const coincideMax = !max || precioNum <= parseInt(max);
      const coincideCapacidad =
        !capacidad || a.capacidad >= parseInt(capacidad);

      return (
        coincideLugar &&
        coincideCaracteristica &&
        coincideMin &&
        coincideMax &&
        coincideCapacidad
      );
    });

    setAlojamientos(resultados);
  };
  return (
    <>
      {" "}
      <Header onSearch={fetchAlojamientos} />
      <main className="alojamientos-container">
        {alojamientos.length === 0 ? (
          <p>No se encontraron alojamientos con esos filtros.</p>
        ) : (
          <Carousel alojamientos={alojamientos} />
        )}
      </main>
      <Footer />
    </>
  );
}
