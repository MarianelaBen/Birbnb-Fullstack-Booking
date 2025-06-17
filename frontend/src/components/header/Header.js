import "./Header.css";
import logo from "../../logo.png";
import Navbar from "../navbar/Navbar";
// import { useNavigate } from "react-router-dom";
import React, { useState } from 'react';
import Dropdown from "react-bootstrap/Dropdown";
import { Autenticacion } from "../../features/autenticacion/Autenticacion";

function Header({ onSearch }) {
  const [showAutenticacion, setShowAutenticacion] = useState(false);

  const handleAuthClick = () => {
    setShowAutenticacion(true);
  };

  const handleCloseAutenticacion = () => {
    setShowAutenticacion(false);
  };

return (
    <>
      <header className="header">
        <div className="header-section left">
          <img src={logo} alt="Birbnb logo" width={100} height={80} />
        </div>
        <Navbar onSearch={onSearch} />
        <div className="header-section right">
          <Dropdown>
            <Dropdown.Toggle variant="success" id="dropdown-basic">
              ☰
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={handleAuthClick}>
                Iniciar sesión o registrarse
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </header>

      <Autenticacion
        show={showAutenticacion} 
        onHide={handleCloseAutenticacion} 
      />
    </>
  );
}

export default Header;
