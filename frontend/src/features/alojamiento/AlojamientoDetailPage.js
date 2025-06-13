import { useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";
import "./alojamientoDetailPage.css"
import HeaderAlt from "../../components/header/HeaderAlt"

export function AlojamientoDetailPage() {
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;

  return (
    <>
        <HeaderAlt></HeaderAlt>

    </>
  );
}
