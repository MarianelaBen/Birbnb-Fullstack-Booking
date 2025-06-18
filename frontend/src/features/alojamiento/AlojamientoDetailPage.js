import { useState } from "react";
import { useParams } from "react-router-dom";
import "./alojamientoDetailPage.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { Sk } from "react-bootstrap"


import { Gallery } from "../../components/alojamientos/Gallery";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { useAlojamiento } from "./hooks/useAlojamiento";
import { AlojamientoSkeleton } from "./Skeleton";


export function AlojamientoDetailPage() {

  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [huespedes, setHuespedes] = useState(1);

  const alojamiento = useAlojamiento()


  return (
    <>
      <Container className=".container-sm detail-aloj">
        <h3 className="mt-4">{alojamiento?.data?.nombre ?? "– sin nombre –"}</h3>

        {alojamiento.loading && <AlojamientoSkeleton />}
        {alojamiento.data != null
          ? <Row className="content-row">
            <Gallery alojamiento={alojamiento.data} />
            <Sidebar alojamiento={alojamiento.data} />
          </Row>
          : <div>Alojamiento no encontrado</div>}
      </Container>



    </>
  );
}

//Linea 37 -> cuando integremos con backend vamos a poner una funcion que maneje que pasa si tocamos reservar
