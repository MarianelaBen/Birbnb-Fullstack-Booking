import { useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";
import "./alojamientoDetailPage.css"
import HeaderAlt from "../../components/header/HeaderAlt"
import FormularioReserva from "../reserva/formularioReserva";

export function AlojamientoDetailPage() {
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;


  return (
    <>
        <HeaderAlt></HeaderAlt>
    <div className="detalle-container">

      <div className="galeria">
        <div className="column">
          <img alt="" src={alojamiento.image}></img>
        </div>
        <div className="column">
          <img alt="" src={alojamiento.image2}></img>
          <img alt="" src={alojamiento.image3}></img>

        </div>
        <div className="column">
          <img alt="" src={alojamiento.image4}></img>
          <img alt="" src={alojamiento.image5}></img>

        </div>
      </div>
      <h2>{alojamiento.title}</h2>
      <FormularioReserva /> 
    </div>
    </>
  );
}

//Linea 37 -> cuando integremos con backend vamos a poner una funcion que maneje que pasa si tocamos reservar