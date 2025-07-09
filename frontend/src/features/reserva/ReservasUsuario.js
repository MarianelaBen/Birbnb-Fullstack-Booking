import React, { useState } from "react";
import "./reservasUsuario.css";
import { Card, Button, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useReservaDelUsuario } from "./hooks/useReservaDelUsuario";

export function ReservasUsuario() {
  const { loading, error, data: reservas} = useReservaDelUsuario();
  // const { loading, error, data: reserva, anfitrion } = useReserva(id);
  const [showModal, setShowModal] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);
  const navigate = useNavigate();

  const calcularNoches = (desde, hasta) => {
    const d = new Date(desde);
    const h = new Date(hasta);
    return Math.round((h - d) / (1000 * 60 * 60 * 24));
  };

  const handleCancelarClick = (reserva) => {
    setReservaSeleccionada(reserva);
    setShowModal(true);
  };

 /* const handleConfirmarCancel = () => {
    setReservas((prev) =>
      prev.filter((r) => r !== reservaSeleccionada)
    );
    setShowModal(false);
    setReservaSeleccionada(null);
  };*/

  const handleCerrarModal = () => {
    setShowModal(false);
    setReservaSeleccionada(null);
  };

  // Función para encontrar el alojamiento correspondiente y navegar
  const handleImageClick = (nombreReserva) => {
    // Buscar el alojamiento que coincida con el nombre de la reserva
    // const alojamientoEncontrado = alojamientos.find(
    //   (aloj) => aloj.title.toLowerCase().includes(nombreReserva.toLowerCase()) ||
    //     nombreReserva.toLowerCase().includes(aloj.title.toLowerCase())
    // );

    // if (alojamientoEncontrado) {
    //   // Navegar usando el title del alojamiento encontrado
    //   navigate(`/alojamiento/${alojamientoEncontrado.title.toLowerCase()}`);
    // } else {
    //   console.log("No se encontró el alojamiento correspondiente");
    //   // Como fallback, intentar con el nombre original
    //   navigate(`/alojamiento/${nombreReserva.toLowerCase()}`);
    // }
  };

  // const handleTitleClick = (nombreReserva) => {
  //   handleImageClick(nombreReserva);
  // };

  return (
    <>
      <div className="reservas-body">
        {reservas  != null ? (
          reservas.map((reserva, idx) => {
            const { alojamiento, rangoFechas, estado } = reserva;
            if(!rangoFechas) {console.log(estado)};
            const noches = calcularNoches(rangoFechas.fechaInicio, rangoFechas.fechaFin);
            const total = noches * alojamiento.precioPorNoche;

            return (
              <Card key={idx} className="card-reservas bg-dark text-white mb-4">
                <div
                  className="clickable-card"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleImageClick(alojamiento.nombre)}
                >
                  <Card.Img
                    className="card-image-reservas"
                    src={alojamiento.fotos[0]}
                    alt={alojamiento.nombre}
                  />
                  <Card.ImgOverlay className="d-flex flex-column justify-content-between">
                    <Card.Title className="text-shadow">
                      {alojamiento.nombre}
                    </Card.Title>
                    <div className="d-flex justify-content-between align-items-end w-100">
                      <div className="info-fechas">
                        <div>
                          <strong>
                            {new Date(rangoFechas.fechaInicio).toLocaleDateString()} –{" "}
                            {new Date(rangoFechas.fechaFin).toLocaleDateString()}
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
                          onClick={(e) => {
                            e.stopPropagation(); // Esto es para evitar que propague el click
                            handleCancelarClick(reserva);
                          }}
                        >
                          Cancelar reserva
                        </Button>
                      </div>
                    </div>
                  </Card.ImgOverlay>
                </div>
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
          <Button variant="danger" /*onClick={handleConfirmarCancel}*/>
            Sí, cancelar reserva
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
