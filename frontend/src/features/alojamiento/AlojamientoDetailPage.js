import { useState } from "react";
import { useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";
import "./alojamientoDetailPage.css";
import HeaderAlt from "../../components/header/HeaderAlt";
import FormularioReserva from "../reserva/formularioReserva";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";

import { Gallery } from "../../components/alojamientos/Gallery";
import { Sidebar } from "../../components/sidebar/Sidebar";

export function AlojamientoDetailPage() {
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );

  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [huespedes, setHuespedes] = useState(1);

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;

  return (
    <>
      <HeaderAlt />

      <Container className="detalle-container">
              <h3 className="mt-4">{alojamiento.title}</h3>
        <Row className="content-row">
          <Gallery/>
          <Sidebar/>
        </Row>
        <FormularioReserva />
      </Container>


    </>
  );
}



//Linea 37 -> cuando integremos con backend vamos a poner una funcion que maneje que pasa si tocamos reservar
