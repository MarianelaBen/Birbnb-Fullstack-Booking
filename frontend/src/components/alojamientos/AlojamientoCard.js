import "./AlojamientoCard.css";
import { Link } from "react-router-dom";

export const moneda = {
  DOLAR_USA: "USD",
  PESO_ARG: "ARS",
  REALES: "RR"
}

export default function AlojamientoCard({ aAlojamiento }) {
  return (
    <>
      <Link className="link-card" to={`/alojamientos/${aAlojamiento.id}`}>
        <div className="alojamiento__card alojamiento-card">
          <div style={{ width: "100%", overflow: "hidden", borderRadius: "8px" }}>
            <img
              style={{ objectFit: "cover", width: "100%" }}
              src={`http://localhost:8080/images/${aAlojamiento.fotos?.[0]?.path}`}
              alt={aAlojamiento.fotos?.[0]?.description}
              className="card-image"
            />
          </div>

          <div className="card-footer">
            <h5 className="card-title">{aAlojamiento.nombre}</h5>

            <span className="card-price"><strong>{moneda[aAlojamiento.moneda]} {aAlojamiento.precioPorNoche}</strong> por noche</span>
          </div>
        </div>
      </Link>
    </>
  );
}
