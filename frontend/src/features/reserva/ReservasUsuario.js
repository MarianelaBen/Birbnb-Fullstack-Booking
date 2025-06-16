import React, { useState } from "react";
import "./reservasUsuario.css";
import { Card, Button, Modal } from "react-bootstrap";
import { reservas as reservasIniciales } from "../../mockData/reservas";
import Header from "../../components/header/HeaderAlt";
import { useNavigate, useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";


export function ReservasUsuario() {
  const [reservas, setReservas] = useState(reservasIniciales);
  const [showModal, setShowModal] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);


  const calcularNoches = (desde, hasta) => {
    const d = new Date(desde);
    const h = new Date(hasta);
    return Math.round((h - d) / (1000 * 60 * 60 * 24));
  };

  const handleCancelarClick = (reserva) => {
    setReservaSeleccionada(reserva);
    setShowModal(true);
  };

  const handleConfirmarCancel = () => {
    setReservas((prev) =>
      prev.filter((r) => r !== reservaSeleccionada)
    );
    setShowModal(false);
    setReservaSeleccionada(null);
  };

  const handleCerrarModal = () => {
    setShowModal(false);
    setReservaSeleccionada(null);
  };

  const navigate = useNavigate();

  return (
    <>
      <Header />

      <div className="reservas-body">
        {reservas.length > 0 ? (
          reservas.map((reserva, idx) => {
            const { alojamiento, rangoFechas, estado } = reserva;
            const noches = calcularNoches(rangoFechas.desde, rangoFechas.hasta);
            const total = noches * alojamiento.precioPorNoche;


            return (
              <Card key={idx} className="card-reservas bg-dark text-white mb-4"                   
>
       
                <Card.Img
                  className="card-image-reservas"
                  src={alojamiento.fotos[0]}
                  alt={alojamiento.nombre}

                  style={{cursor: "pointer"}}
                />
                
                <Card.ImgOverlay className="d-flex flex-column justify-content-between">
                  <Card.Title className="text-shadow"               onClick={()=>
                    navigate(`/alojamiento/${reserva.alojamiento.nombre}`)
                  }>
                    {alojamiento.nombre}
                  </Card.Title>

                  <div className="d-flex justify-content-between align-items-end w-100">
                    <div className="info-fechas">
                      <div>
                        <strong>
                          {new Date(rangoFechas.desde).toLocaleDateString()} –{" "}
                          {new Date(rangoFechas.hasta).toLocaleDateString()}
                        </strong>
                      </div>
                      <div>
                        {noches} noches · {estado}
                      </div>
                    </div>

                    <div className="info-accion">
                      <div className="total">
                        Total: ${total.toLocaleString()} {alojamiento.moneda}
                      </div>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleCancelarClick(reserva)}
                      >
                        Cancelar reserva
                      </Button>
                    </div>
                  </div>
                </Card.ImgOverlay>
              </Card>
            );
          })
        ) : (
          <div className="sin-reservas">
            No tenés reservas.
          </div>
        )}
      </div>

      {/* Modal de confirmación */}
      <Modal show={showModal} onHide={handleCerrarModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar cancelación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {reservaSeleccionada && (
            <>
              ¿Estás seguro que querés cancelar la reserva en{" "}
              <strong>{reservaSeleccionada.alojamiento.nombre}</strong> del{" "}
              {new Date(
                reservaSeleccionada.rangoFechas.desde
              ).toLocaleDateString()}{" "}
              al{" "}
              {new Date(
                reservaSeleccionada.rangoFechas.hasta
              ).toLocaleDateString()}
              ?
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCerrarModal}>
            Volver
          </Button>
          <Button variant="danger" onClick={handleConfirmarCancel}>
            Sí, cancelar reserva
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
