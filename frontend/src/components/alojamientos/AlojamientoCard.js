import "./AlojamientoCard.css";
import { Link } from "react-router-dom";

export default function AlojamientoCard({ aAlojamiento }) {
  return (
    <>
      <Link to={`/alojamientos/${aAlojamiento.title.toLowerCase()}`}>
        <div className="card">
            <img
              src={aAlojamiento.image}
              alt={aAlojamiento.title}
              className="card-image"
            />

            <div className="card-footer">
              <h5 className="card-title">{aAlojamiento.title}</h5>

              <span className="card-price">{aAlojamiento.price}</span>
            </div>
        </div>
      </Link>
    </>
  );
}
