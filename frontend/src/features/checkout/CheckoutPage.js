// src/pages/CheckoutPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
import HeaderAlt from '../../components/header/HeaderAlt';
import { Autenticacion } from '../autenticacion/Autenticacion';

export default function CheckoutPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [selectedPayment, setSelectedPayment] = useState('full');
  const [showAuth, setShowAuth] = useState(false);

  // buscamos el alojamiento
  const alojamiento = alojamientos.find(a => a.id === +id);

  // si no existe, redirigimos
  useEffect(() => {
    if (!alojamiento) navigate('/', { replace: true });
  }, [alojamiento, navigate]);
  if (!alojamiento) return null;

  // extraemos precio y noches
  const [, precioTotalStr, nochesStr] = alojamiento.price.match(/\$(\d+)\s+USD\s+por\s+(\d+)/);
  const precioTotal = +precioTotalStr;
  const noches = +nochesStr;
  const precioPorNoche = precioTotal / noches;

  // mock auth
  const isLoggedIn = false; // después reemplazamos con useAuth()

  const handleContinue = () => {
    if (!isLoggedIn) setShowAuth(true);
    else console.log('Reservando:', alojamiento.id, selectedPayment);
  };

  return (
    <>
    <HeaderAlt/>
      <Container className="checkout-container">
        <Row className="gx-5">
          {/* === COLUMNA IZQUIERDA === */}
          <Col lg={7}>
            <h4 className="checkout-title">Solicitá una reserva</h4>

            {/* Pago */}
            <section className="mb-4">
              <h5>Elegí cómo pagar</h5>
              
              <Card
                className={`payment-card mb-3 ${
                  selectedPayment === 'full' ? 'selected' : ''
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
                    <strong>Pagá ${precioTotal.toFixed(2)} USD ahora</strong>
                  </div>
                </Card.Body>
              </Card>

              <Card
                className={`payment-card ${
                  selectedPayment === 'partial' ? 'selected' : ''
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
                        Pagá ${(precioTotal * 0.2).toFixed(2)} USD hoy y $
                        {(precioTotal * 0.8).toFixed(2)} USD más tarde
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
                src={alojamiento.image}
                alt={alojamiento.title}
                className="summary-image"
              />
              <Card.Body>
                <Card.Title className="mb-1 summary-title">
                  {alojamiento.title}
                </Card.Title>

                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <span>
                    ${precioPorNoche.toFixed(2)} USD × {noches} noches
                  </span>
                  <span>${precioTotal.toFixed(2)} USD</span>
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
          {/* <Autenticacion /> */}
          <Autenticacion/>
        </Modal.Body>
      </Modal>
    </>
  );
}
