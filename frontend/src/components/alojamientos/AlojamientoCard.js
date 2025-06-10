import "./AlojamientoCard.css";

export default function AlojamientoCard({ aAlojamiento }) {
  return (
    <div className="card">
      <a href="#">
        <img
          src={aAlojamiento.image}
          alt={aAlojamiento.title}
          className="card-image"
        />

        <div className="card-footer">
          <h5 className="card-title">{aAlojamiento.title}</h5>

          <span className="card-price">{aAlojamiento.price}</span>
        </div>
      </a>
    </div>
  );
}
