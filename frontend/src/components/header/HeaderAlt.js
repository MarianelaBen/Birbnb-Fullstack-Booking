import "./Header.css";
import logo from "../../logo.svg";
import Navbar from "../navbar/Navbar";
import { useNavigate } from "react-router-dom";
import React, { useState } from 'react';
import Dropdown from "react-bootstrap/Dropdown";
import { Autenticacion } from "../../features/autenticacion/Autenticacion";
import { useAuth } from '../../context/AuthContext';

function Header({ onSearch }) {
    const { isAuthenticated, signOut } = useAuth();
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
          <img src={logo} alt="Birbnb logo" width={120} height={110} />
        </div>
        <div className="header-section right">
          <Dropdown>
            <Dropdown.Toggle variant="success" id="dropdown-basic">
              ☰
            </Dropdown.Toggle>
            <Dropdown.Menu>
              { !isAuthenticated
                ? <Dropdown.Item onClick={handleAuthClick}>
                    Iniciar sesión o registrarse
                  </Dropdown.Item>
                : <>
                    <Dropdown.Item onClick={handleMisReservas}>
                      Mis reservas
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={signOut}>
                      Cerrar sesión
                    </Dropdown.Item>
                  </> }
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
