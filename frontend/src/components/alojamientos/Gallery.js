import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { alojamientos } from "../../mockData/alojamientos";
import { useState } from "react";
import "./Gallery.css";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import ListGroup from "react-bootstrap/ListGroup";
import { useParams } from "react-router-dom";

export function Gallery() {
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );

  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [huespedes, setHuespedes] = useState(1);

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
      <Col md={8} className="gallery-col">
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
      </Col>

            {/* Lightbox Modal */}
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
