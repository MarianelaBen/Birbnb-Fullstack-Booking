import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";
import "./sidebar.css";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import { Amenities } from "../alojamientos/Amenities";
import { Host } from "../alojamientos/Host";

export function Sidebar() {
  const navigate = useNavigate();
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [huespedes, setHuespedes] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");
  const [showError, setShowError] = useState(false);

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;

  const handleReserve = () => {
    //Validar campos
    if (!startDate || !endDate) {
      setErrorMessage("Completar fechas de llegada y salida para continuar.");
      setShowError(true);
      setTimeout(() => {

        setShowError(false);

        setTimeout(() => {
          setErrorMessage("");
        }, 300);
      }, 3000);
      return;
    }


    setErrorMessage("");

    // Navegar pasando fechas y huespedes como query params
    navigate(
      `/reserva/${alojamiento.id}?start=${startDate}&end=${endDate}&guests=${huespedes}`
    );
  };
  return (
    <>
      {" "}
      <Col md={4} className="sidebar-col">
        <div className="sidebar">
          {/* Precio y huéspedes */}
          <div className="price-box mb-4">
            <div className="price">
              <span className="amount">
                {alojamiento.price.split(" USD")[0]}
              </span>
              <span className="currency">USD</span>
              <small className="per-night">/ 2 noches</small>
            </div>
          </div>
          <div>
            {" "}
            {/* Fechas de reserva */}
            <Form.Group controlId="fechaStart" className="mb-3">
              <Form.Label>Fecha de llegada</Form.Label>
              <Form.Control
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </Form.Group>
            <Form.Group controlId="fechaEnd" className="mb-3">
              <Form.Label>Fecha de salida</Form.Label>
              <Form.Control
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </Form.Group>
            {/* Cantidad de huéspedes */}
            <Form.Group controlId="huespedesSelect" className="mb-3">
              <Form.Label>Huéspedes</Form.Label>
              <Form.Control
                as="select"
                value={huespedes}
                onChange={(e) => setHuespedes(+e.target.value)}
              >
                {[...Array(alojamiento.capacidad).keys()].map((n) => (
                  <option key={n + 1} value={n + 1}>
                    {n + 1}
                  </option>
                ))}
              </Form.Control>
            </Form.Group>
            <button
              className="botonDeReservar"
              onClick={handleReserve}
            //disabled={!startDate || !endDate}
            >
              Reservar ahora
            </button>

            { }
            {(errorMessage || showError) && (
              <div className={`error-message ${showError ? 'error-message-show' : 'error-message-hide'}`}>
                {errorMessage}
              </div>
            )}

            <Amenities alojamiento={alojamiento} />
            <Host alojamiento={alojamiento} />
          </div>
        </div>
      </Col>
    </>
  );
}
