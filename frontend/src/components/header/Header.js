import "./Header.css";
import logo from "../../logo.svg";
import Navbar from "../navbar/Navbar";
import { useNavigate } from "react-router-dom";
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

  const navigate = useNavigate();
  
  const handleAutenticacion = () => {
    navigate("/autenticacion");
  };
  
  const handleMisReservas = () => {
    navigate("/misReservas");
  };

return (
    <>
      <header className="header">
        <div className="header-section left">
          <img src={logo} alt="Birbnb logo" width={120} height={100} />
        </div>
        <Navbar onSearch={onSearch} />
        <div className="header-section right">
          <Dropdown>
            <Dropdown.Toggle variant="success" id="dropdown-basic">
              ☰
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item onClick={handleAuthClick} href="">
                Iniciar sesión o registrarse
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleMisReservas} href="">
                Mis reservas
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
