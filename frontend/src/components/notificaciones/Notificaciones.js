import "./Notificaciones.css"
import Dropdown from 'react-bootstrap/Dropdown';
import icon from "./icon/icons8-campana-32.png"

export function Notificaciones(){

    return(
    <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        <img
        src={icon}
        alt="Notificaciones"
        style={{ cursor: "pointer" }}
        >
        </img>
      </Dropdown.Toggle>

      <Dropdown.Menu>

        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
    )
}