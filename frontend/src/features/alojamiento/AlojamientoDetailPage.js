import Header from "../../components/header/Header";
import { useParams } from "react-router-dom";
import { alojamientos } from "../../mockData/alojamientos";

export function AlojamientoDetailPage() {
  const { title } = useParams();
  const alojamiento = alojamientos.find(
    (a) => a.title.toLowerCase() === title.toLowerCase()
  );

  if (!alojamiento) return <div>Alojamiento no encontrado</div>;

  return (
    <>
      <Header></Header>
      <div></div>
    </>
  );
}
