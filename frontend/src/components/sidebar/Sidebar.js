import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import "./sidebar.css";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import { Amenities } from "../alojamientos/Amenities";
import { Host } from "../alojamientos/Host";
import { moneda } from "../alojamientos/AlojamientoCard";
import { useFetchState } from "../../hooks/useFetchState.js";
//import { reservasExistentes } from "../../features/alojamiento/api/getReservasByAlojamiento"; 



export function Sidebar({ alojamiento }) {
  const navigate = useNavigate();
  const { title } = useParams();
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [huespedes, setHuespedes] = useState(1);
  const [errorMessage, setErrorMessage] = useState("");
  const [showError, setShowError] = useState(false);
  const [fechasOcupadas, setFechasOcupadas] = useState(new Set());
  const { state: fetchState, actions } = useFetchState();
  const { loading } = fetchState;

  /* // Calcular fechas ocupadas cuando cambian las reservas
useEffect(() => {
 const fechasOcupadasSet = new Set();
 
 reservasExistentes.forEach(reserva => {
   // Usar la misma lógica que tu entidad de dominio
   if (reserva.estado === 'CONFIRMADA' || reserva.estado === 'PENDIENTE') {
     const fechaInicio = new Date(reserva.rangoFechas.fechaInicio);
     const fechaFin = new Date(reserva.rangoFechas.fechaFin);
     
     // Agregar todas las fechas del rango a la lista de ocupadas
     const fechaActual = new Date(fechaInicio);
     while (fechaActual <= fechaFin) {
       fechasOcupadasSet.add(fechaActual.toISOString().split('T')[0]);
       fechaActual.setDate(fechaActual.getDate() + 1);
     }
   }
 });
 
 setFechasOcupadas(fechasOcupadasSet);
}, [reservasExistentes]);
*/

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;


  // Obtengo fecha actual
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const handleStartDateChange = (e) => {
    const selectedStartDate = e.target.value;
    setStartDate(selectedStartDate);

    // Si la fecha de salida es anterior a la nueva fecha de llegada, resetearla
    if (endDate && endDate <= selectedStartDate) {
      setEndDate("");
    }
  };

  const handleEndDateChange = (e) => {
    setEndDate(e.target.value);
  };

  const handleReserve = () => {

    setErrorMessage("");
    setShowError(false);

    // Validar que ambas fechas estén seleccionadas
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


    // Validar que la fecha de llegada no sea anterior a hoy
    const today = getTodayDate();
    if (startDate < today) {
      setErrorMessage("La fecha de llegada no puede ser anterior a hoy.");
      setShowError(true);
      setTimeout(() => {
        setShowError(false);
        setTimeout(() => {
          setErrorMessage("");
        }, 300);
      }, 3000);
      return;
    }

    // Validar que la fecha de salida sea posterior a la fecha de llegada
    if (endDate <= startDate) {
      setErrorMessage("La fecha de salida debe ser posterior a la fecha de llegada.");
      setShowError(true);
      setTimeout(() => {
        setShowError(false);
        setTimeout(() => {
          setErrorMessage("");
        }, 300);
      }, 3000);
      return;
    }

    // Si todas las validaciones pasan, navegar a la reserva

    setErrorMessage("");
    navigate(
      `/reserva/${alojamiento.id}?start=${startDate}&end=${endDate}&guests=${huespedes}`
    );
  };


  return (
    <>
      <Col md={4} style={{ paddingRight: "none" }} className="sidebar-col">
        <div id="alojamiento_form" className="sidebar">
          {/* Precio y huéspedes */}
          <div className="price-box mb-4">
            <div className="price">
              <span className="amount">{alojamiento.precioPorNoche}</span>
              <span className="currency">{moneda[alojamiento.moneda]}</span>
              <small className="per-night">/noche</small>
            </div>
          </div>

          <div>
            {/* Fechas de reserva */}
            <Form.Group controlId="fechaStart" className="mb-3">
              <Form.Label>Fecha de llegada</Form.Label>
              <Form.Control
                type="date"
                value={startDate}
                min={getTodayDate()} // No puede ser anterior a hoy
                onChange={handleStartDateChange}
              />
            </Form.Group>

            <Form.Group controlId="fechaEnd" className="mb-3">
              <Form.Label>Fecha de salida</Form.Label>
              <Form.Control
                type="date"
                value={endDate}
                min={startDate || getTodayDate()} // No puede ser anterior a la fecha de llegada (o hoy si no hay fecha de llegada)
                onChange={handleEndDateChange}
              />
            </Form.Group>

            {/* Cantidad de huéspedes */}
            <Form.Group controlId="huespedesSelect" className="mb-3">
              <Form.Label>Huéspedes</Form.Label>
              <Form.Control
                as="select"

                onChange={(e) => setHuespedes(+e.target.value)}
              >
                {[...Array(alojamiento.cantHuespedesMax).keys()].map((n) => (
                  <option key={n + 1} value={n + 1}>
                    {n + 1}
                  </option>
                ))}
              </Form.Control>
            </Form.Group>

            <button
              className="botonDeReservar"
              onClick={handleReserve}
              disabled={loading}
            >
              {loading ? "Procesando..." : "Reservar ahora"}
            </button>

            {/* Mensaje de error */}
            {(errorMessage || showError) && (
              <div className={`error-message ${showError ? 'error-message-show' : ''}`}>
                {errorMessage}
              </div>
            )}

          </div>
        </div>
      </Col>
    </>
  );
}
