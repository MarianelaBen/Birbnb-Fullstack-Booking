import { useState } from "react";
import { useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";
import "./alojamientoDetailPage.css";
import HeaderAlt from "../../components/header/HeaderAlt";
import FormularioReserva from "../reserva/formularioReserva";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Modal from "react-bootstrap/Modal";

export function AlojamientoDetailPage() {
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;

  const fotos = [
    alojamiento.image,
    alojamiento.image2,
    alojamiento.image3,
    alojamiento.image4,
    alojamiento.image5,
  ];

  const handleClick = (src) => {
    setSelectedImage(src);
    setShowModal(true);
  };

  return (
    <>
      <HeaderAlt />

      <Container className="detalle-container">
        <Row className="fila">
          {fotos.slice(0, 2).map((src, i) => (
            <Col key={i} onClick={() => handleClick(src)}>
              <img src={src} alt={`foto ${i + 1}`} />
            </Col>
          ))}
        </Row>
        <Row className="fila">
          {fotos.slice(2).map((src, i) => (
            <Col key={i} onClick={() => handleClick(src)}>
              <img src={src} alt={`foto ${i + 3}`} />
            </Col>
          ))}
        </Row>
      </Container>

      <h2>{alojamiento.title}</h2>
      <FormularioReserva />
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        size="md"
      >
        <Modal.Body className="p-0">
          <img
            src={selectedImage}
            alt="ampliada"
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "80vh",
              objectFit: "cover",
            }}
          />
        </Modal.Body>
      </Modal>
    </>
  );
}
//Linea 37 -> cuando integremos con backend vamos a poner una funcion que maneje que pasa si tocamos reservar
