import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./alojamientoDetailPage.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { Sk } from "react-bootstrap"


import { Gallery } from "../../components/alojamientos/Gallery";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { useAlojamiento } from "./hooks/useAlojamiento";
import { AlojamientoSkeleton } from "./Skeleton";
import { MenuAccesible } from "../../components/MenuAccesible";


export function AlojamientoDetailPage() {

  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");
  const [huespedes, setHuespedes] = useState(1);

  const navigate = useNavigate()

  const alojamiento = useAlojamiento()


  return (
    <>
      <MenuAccesible items={[
        { label: "ir a fotos", anchor: 'alojamiento_fotos' },
        { label: "ir al formulario", anchor: 'alojamiento_form' },
        {
          label: "Volver al inicio", onClick: () => {
            navigate("/")
          }
        },
        {
          label: "Abrir menu de perfil", onClick: () => {
            const menu = document.getElementById("dropdown-basic")
            menu.click()
            menu.focus()
          }
        }
      ]} />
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
