import React from "react";
import "./reservasUsuario.css";
import { Card, Button } from "react-bootstrap";
import { reservas } from "../../mockData/reservas";
import Header from "../../components/header/HeaderAlt";

export function ReservasUsuario() {
  // Helper para calcular noches
  const calcularNoches = (desde, hasta) => {
    const d = new Date(desde);
    const h = new Date(hasta);
    const diffMs = h - d;
    return Math.round(diffMs / (1000 * 60 * 60 * 24));
  };

  return (
    <>
      <Header />

      <div className="contenedor-reservas">
        {reservas.map((reserva, idx) => {
          const { alojamiento, rangoFechas, fechaAlta, estado } = reserva;
          const noches = calcularNoches(rangoFechas.desde, rangoFechas.hasta);
          const total = noches * alojamiento.precioPorNoche;

          return (
            <Card key={idx} className="card-reservas bg-dark text-white mb-4">
              <Card.Img
                className="card-image-reservas"
                src={alojamiento.fotos[0]}
                alt={alojamiento.nombre}
              />
              <Card.ImgOverlay className="d-flex flex-column justify-content-between">
                {/* Arriba-izquierda: Nombre del alojamiento */}
                <Card.Title className="text-shadow">
                  {alojamiento.nombre}
                </Card.Title>

                {/* Abajo: fechas, estado y total + botón */}
                <div className="d-flex justify-content-between align-items-end w-100">
                  <div className="info-fechas">
                    <div>
                      <strong>
                        {new Date(rangoFechas.desde).toLocaleDateString()} –{" "}
                        {new Date(rangoFechas.hasta).toLocaleDateString()}
                      </strong>
                    </div>
                    <div>{noches} noches · {estado}</div>
                  </div>

                  <div className="info-accion text-right">
                    <div className="total">
                      Total: ${total.toLocaleString()} {alojamiento.moneda}
                    </div>
                    <Button variant="light" size="sm">
                      Ver más
                    </Button>
                  </div>
                </div>
              </Card.ImgOverlay>
            </Card>
          );
        })}
      </div>
    </>
  );
}
