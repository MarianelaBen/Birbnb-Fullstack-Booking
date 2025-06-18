import { useState } from "react";
import { useParams } from "react-router-dom";
import "./alojamientoDetailPage.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";


import { Gallery } from "../../components/alojamientos/Gallery";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { useAlojamiento } from "./hooks/useAlojamiento";


export function AlojamientoDetailPage() {

  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [huespedes, setHuespedes] = useState(1);

  const alojamiento = useAlojamiento()

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;

  return (
    <>
      <Container className=".container-sm">
        <h3 className="mt-4">{alojamiento.title}</h3>
        {alojamiento.data != null && <Row className="content-row">
          <Gallery alojamiento={alojamiento.data} />
          <Sidebar alojamiento={alojamiento.data} />
        </Row>}
      </Container>



    </>
  );
}

//Linea 37 -> cuando integremos con backend vamos a poner una funcion que maneje que pasa si tocamos reservar
