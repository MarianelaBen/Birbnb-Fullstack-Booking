import React, { useState } from "react";
import "./reservasUsuario.css";
import { Card, Button, Modal } from "react-bootstrap";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useReservaDelUsuario } from "./hooks/useReservaDelUsuario";
import { deleteReservaById } from "./api/deleteReservaById";
import dayjs from "dayjs";
import { Pager } from "../../components/Pager";


export function ReservasUsuario() {

  // ========= PAGINACION ==========
  const [params] = useSearchParams();
  const page = Number.isNaN(Number(params.get("page") ?? undefined))
    ? 1
    : Number(params.get("page"));

  // ======== REQUEST Y DATOS ===========
  const { state: { loading, error, data }, actions: { cancelarReserva } } = useReservaDelUsuario(page);
  const reservas = data?.data
  const totalPages = data?.total_pages ?? 1

  const [showModal, setShowModal] = useState(false);
  const [reservaSeleccionada, setReservaSeleccionada] = useState(null);

  const navigate = useNavigate();

  // ========== HANDLERS ==========
  const calcularNoches = (desde, hasta) => {
    const d = new Date(desde);
    const h = new Date(hasta);
    return Math.round((h - d) / (1000 * 60 * 60 * 24));
  };

  const handleCancelarClick = (reserva) => {
    setReservaSeleccionada(reserva);
    setShowModal(true);
  };

  function handleConfirmarCancel() {
    deleteReservaById(reservaSeleccionada.id).then((res) => {
      if (res === 204) {
        cancelarReserva(reservaSeleccionada.id)
      }
      setShowModal(false);
      setReservaSeleccionada(null);
    })
  };

  const handleCerrarModal = () => {
    setShowModal(false);
    setReservaSeleccionada(null);
  };


  return (
    <>
      <div className="reservas-body">
        <h2 style={{ margin: "16px auto" }}>Mis reservas</h2>
        {reservas != null && reservas.length > 0 ? (
          <>
            {reservas.map((reserva, idx) => {
              const { alojamientoSnapshot: alojamiento, rangoFechas, estado } = reserva;
              if (!rangoFechas) { console.log(estado) };
              const noches = calcularNoches(rangoFechas.fechaInicio, rangoFechas.fechaFin);
              const total = noches * (alojamiento?.precioPorNoche ?? 0);

              if (alojamiento == null) return null
              const disabled = !dayjs(rangoFechas.fechaInicio).isAfter(dayjs()) || reserva.estado !== "PENDIENTE"
              return (
                <Card key={idx} className="card-reservas bg-dark text-white mb-4">
                  <div
                    className="clickable-card"
                    style={{ cursor: "pointer" }}
                  >
                    <Card.Img
                      className="card-image-reservas"
                      src={alojamiento.fotos?.[0]?.path}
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
                            disabled={disabled}
                            variant={!disabled ? "danger" : "dark"}
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation(); // Esto es para evitar que propague el click
                              if (!disabled) {
                                handleCancelarClick(reserva);
                              }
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
            })}
            <Pager totalPages={totalPages} />
          </>
        ) : (
          <div className="sin-reservas">
            <p>No tenés reservas.</p>
            <Button style={{ maxWidth: "300px" }} onClick={() => { navigate("/") }}>Mirá los alojamientos disponibles y hacé una reserva</Button>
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
                reservaSeleccionada.rangoFechas.fechaInicio
              ).toLocaleDateString()}{" "}
              al{" "}
              {new Date(
                reservaSeleccionada.rangoFechas.fechaFin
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
