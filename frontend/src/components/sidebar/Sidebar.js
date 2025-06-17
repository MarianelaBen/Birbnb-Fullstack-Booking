import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";
import "./sidebar.css";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import ListGroup from "react-bootstrap/ListGroup";

export function Sidebar() {
  const navigate = useNavigate();
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );

  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [huespedes, setHuespedes] = useState(1);

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;

  const handleClick = (src) => {
    setSelectedImage(src);
    setShowModal(true);
  };
  const handleReserve = () => {
    // Redirige a la ruta /reserva donde sólo se renderiza el formulario
    navigate(`/reserva/${alojamiento.id}`);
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
              type="submit"
              className="botonDeReservar"
              onClick={handleReserve}
            >
              Reservar ahora
            </button>
          </div>
          {/* Amenities */}
          <h5>Amenities</h5>
          <div className="amenities-list">
            {alojamiento.caracteristicas.map((item, idx) => (
              <div key={idx} className="amenity-item">
                {item.replace(/_/g, " ")}
              </div>
            ))}
          </div>

          {/* Anfitrión */}
          <div className="host mb-4 d-flex align-items-center">
            <img
              src={alojamiento.anfitrion.avatar}
              alt="host"
              className="host-avatar"
            />
            <div className="host-info ml-3">
              <div className="host-name">{alojamiento.anfitrion.name}</div>
              <div className="host-since text-muted">
                Miembro desde {alojamiento.anfitrion.memberSince}
              </div>
            </div>
          </div>

          {/* Reseñas */}
          <div className="reviews mb-4">
            <span className="stars">
              {"★".repeat(Math.round(alojamiento.rating))}
              {"☆".repeat(5 - Math.round(alojamiento.rating))}
            </span>
            <small className="text-muted ml-2">
              ({alojamiento.reviews} reseñas)
            </small>
          </div>
        </div>
      </Col>
    </>
  );
}
