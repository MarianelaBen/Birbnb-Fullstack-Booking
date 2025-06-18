import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Modal
} from 'react-bootstrap';
import { alojamientos } from '../../mockData/alojamientos';
import './checkoutPage.css';
import Header from '../../components/header/Header';
import { Autenticacion } from '../autenticacion/Autenticacion';
import { useAlojamientos } from '../../context/Alojamientos';
import { useAlojamiento } from '../alojamiento/hooks/useAlojamiento';
import { moneda } from '../../components/alojamientos/AlojamientoCard';

export default function CheckoutPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const alojamiento = useAlojamiento(id)

  const [selectedPayment, setSelectedPayment] = useState('full');
  const [showAuth, setShowAuth] = useState(false);

  // obtenemos fechas y huéspedes desde la URL
  const startStr = searchParams.get("start");
  const endStr = searchParams.get("end");
  const guests = searchParams.get("guests");

  useEffect(() => {
    // redirige si no hay alojamiento o faltan datos clave
    if ((alojamiento.data == null && alojamiento.loading === false) || !startStr || !endStr || !guests) {
      navigate('/', { replace: true });
    }
  }, [alojamiento, startStr, endStr, guests, navigate]);

  if (!alojamiento || !startStr || !endStr || !guests) return null;

  // calculamos noches a partir de fechas
  const startDate = new Date(startStr);
  const endDate = new Date(endStr);
  const diffInMs = endDate - startDate;
  const noches = Math.max(1, Math.ceil(diffInMs / (1000 * 60 * 60 * 24)));

  // obtenemos precio por noche desde alojamiento.price (ej. "$150 USD")
  const precioPorNoche = +alojamiento?.data?.precioPorNoche
  const precioTotal = precioPorNoche * noches;
  const _moneda = moneda[(alojamiento.data?.moneda) ?? "DOLAR_USA"]

  // mock auth
  const isLoggedIn = false; // después reemplazamos con useAuth()

  const handleContinue = () => {
    if (!isLoggedIn) setShowAuth(true);
    else console.log('Reservando:', alojamiento.id, selectedPayment, startStr, endStr, guests);
  };

  return (
    <>
      <Container className="checkout-container">
        <Row className="gx-5">
          {/* === COLUMNA IZQUIERDA === */}
          <Col lg={7}>
            <h4 className="checkout-title">Solicitá una reserva</h4>

            {/* Fechas y huéspedes seleccionados */}
            <section className="mb-4">
              <h5>Detalles de la estadía</h5>
              <p><strong>Desde:</strong> {startStr}</p>
              <p><strong>Hasta:</strong> {endStr}</p>
              <p><strong>Huéspedes:</strong> {guests}</p>
            </section>

            {/* Pago */}
            <section className="mb-4">
              <h5>Elegí cómo pagar</h5>

              <Card
                className={`payment-card mb-3 ${selectedPayment === 'full' ? 'selected' : ''
                  }`}
                onClick={() => setSelectedPayment('full')}
              >
                <Card.Body className="d-flex align-items-center">
                  <Form.Check
                    type="radio"
                    id="full"
                    name="payment"
                    className="me-3"
                    checked={selectedPayment === 'full'}
                    readOnly
                  />
                  <div>
                    <strong>Pagá {precioTotal.toFixed(2)} {_moneda} ahora</strong>
                  </div>
                </Card.Body>
              </Card>

              <Card
                className={`payment-card ${selectedPayment === 'partial' ? 'selected' : ''
                  }`}
                onClick={() => setSelectedPayment('partial')}
              >
                <Card.Body>
                  <Form.Check
                    type="radio"
                    id="partial"
                    name="payment"
                    className="me-3"
                    checked={selectedPayment === 'partial'}
                    readOnly
                  />
                  <div>
                    <strong>Pagá una parte ahora y otra más adelante</strong>
                    {selectedPayment === 'partial' && (
                      <p className="mt-2 mb-0 small">
                        Pagá ${(precioTotal * 0.2).toFixed(2)} {_moneda} hoy y ${(
                          precioTotal * 0.8
                        ).toFixed(2)} {_moneda} más tarde
                      </p>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </section>

            {/* Continuar */}
            <section>
              {!isLoggedIn && (
                <p className="text-center text-muted mb-3">
                  Iniciá sesión o registrate para reservar
                </p>
              )}
              <Button
                variant="primary"
                className="w-100 btn-continue"
                onClick={handleContinue}
              >
                Continuar
              </Button>
            </section>
          </Col>

          {/* === COLUMNA DERECHA === */}
          <Col lg={5}>
            <Card className="checkout-summary-card shadow-sm">
              <Card.Img
                variant="top"
                src={alojamiento?.data?.fotos[0]?.path?? "– sin foto –"}
                alt={alojamiento?.data?.fotos[0]?.description?? "– sin nombre –"}
                className="summary-image"
              />
              <Card.Body>
                <Card.Title className="mb-1 summary-title">
                  {alojamiento?.data?.nombre?? "– sin nombre –"}
                </Card.Title>

                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <span>
                    ${precioPorNoche.toFixed(2)} {_moneda} x {noches} noches
                  </span>
                  <span>${precioTotal.toFixed(2)} {_moneda}</span>
                </div>
                <hr />
                <div className="text-end">
                  <a href="#desglose" className="small">
                    Desglose del precio
                  </a>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* === MODAL LOGIN === */}
      <Modal show={showAuth} onHide={() => setShowAuth(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Iniciá sesión para reservar</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Autenticacion />
        </Modal.Body>
      </Modal>
    </>
  );
}
