import "./Notificaciones.css"
import Dropdown from 'react-bootstrap/Dropdown';
import icon from "./icon/icons8-campana-32.png"
import { notificaciones as notificacionesMock } from "../../mockData/notificaciones"; 
import { useState } from "react";

export function Notificaciones(){
  const [notificaciones, setNotificaciones] = useState(notificacionesMock);

  const marcarComoLeida = (id) => {
    setNotificaciones((prev) => prev.filter(noti => noti.id != id));
  };

    return(
    <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic" className="notificacion-toggle">
        <img
        src={icon}
        alt="Notificaciones"
        className="icono-campana"
        >
        </img>
        {notificaciones.length > 0 && (
          <span className="badge">{notificaciones.length}</span>
        )}
      </Dropdown.Toggle>

      <Dropdown.Menu>
      {notificaciones.length > 0 ? (
        notificaciones.map((n) => (
          <Dropdown.Item key= {n.id} onClick={() => marcarComoLeida(n.id)}>
            {n.mensaje}
          </Dropdown.Item>
        ))
      ) : (
        <Dropdown.Item disabled> Por ahora, no hay nada aquí.</Dropdown.Item>
      )}
      </Dropdown.Menu>
    </Dropdown>
    );
}