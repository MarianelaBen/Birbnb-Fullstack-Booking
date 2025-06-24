import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./alojamientoDetailPage.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { Sk } from "react-bootstrap"
import { Amenities } from "../../components/alojamientos/Amenities";
import { Host } from "../../components/alojamientos/Host";


import { Gallery } from "../../components/alojamientos/Gallery";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { useAlojamiento } from "./hooks/useAlojamiento";
import { AlojamientoSkeleton } from "./Skeleton";
import { MenuAccesible } from "../../components/MenuAccesible";
import Col from "react-bootstrap/Col";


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
          ?
          <> 
          <Row className="content-row">
            <Gallery alojamiento={alojamiento.data} />
            <Sidebar alojamiento={alojamiento.data} />
          </Row>
          <Row>
          <Col md={7} className="info-col">
            <Amenities alojamiento={alojamiento.data} />
            <hr/>
            <h5>Anfitrión</h5>
            <Host alojamiento={alojamiento.data} />
            <hr/>
          </Col>
          <Col md={3} className="info-col">
           <iframe title="mapa" src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d13121.73168566183!2d-58.476939849999994!3d-34.6942591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses!2sar!4v1750734874457!5m2!1ses!2sar" width="500" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </Col>
    
          </Row>
 </>
          : <div>Alojamiento no encontrado</div>}
      </Container>




    </>
  );
}

//Linea 37 -> cuando integremos con backend vamos a poner una funcion que maneje que pasa si tocamos reservar
