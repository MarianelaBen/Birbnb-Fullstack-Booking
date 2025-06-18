import "./Header.css";
import logo from "../../logo.svg";
import Navbar from "../navbar/Navbar";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import { Autenticacion } from "../../features/autenticacion/Autenticacion";
import { useAuth } from "../../context/Auth";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

function Header({ onSearch, filters }) {
  const { isAuthenticated, signOut, user } = useAuth();
  const [showAutenticacion, setShowAutenticacion] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();

  const handleAuthClick = () => setShowAutenticacion(true);
  const handleCloseAutenticacion = () => setShowAutenticacion(false);
  const handleMisReservas = () => navigate("/mis-reservas");

  const handleClickLogo = () => navigate("/");

  return (
    <>
      <header className="header">
        <div className="header-section left">
          <img
            src={logo}
            alt="Birbnb logo"
            width={120}
            height={110}
            onClick={handleClickLogo}
            style={{ cursor: "pointer" }}
          />
        </div>
        {/* -- Escritorio: muestro Navbar -- */}
        {filters && (
          <div className="header-section center d-desktop">
            <Navbar onSearch={onSearch} />
          </div>
        )}

        {/* -- Móvil: muestro solo el botón -- */}
        {filters && (
          <div className="header-section center d-mobile">
            <Button
              variant="outline-primary"
              onClick={() => setShowFilters(true)}
            >
              🔍 Filtros
            </Button>
          </div>
        )}
        <div className="header-section right">
          <Dropdown>
            <Dropdown.Toggle variant="success" id="dropdown-basic">
              ☰
            </Dropdown.Toggle>
            <Dropdown.Menu>
              {!isAuthenticated ? (
                <Dropdown.Item onClick={handleAuthClick}>
                  Iniciar sesión o registrarse
                </Dropdown.Item>
              ) : (
                <>
                  <div style={{ padding: "0 16px", fontWeight: 600 }}>
                    {user.nombre}
                  </div>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleMisReservas}>
                    Mis reservas
                  </Dropdown.Item>
                  <Dropdown.Item onClick={signOut}>Cerrar sesión</Dropdown.Item>
                </>
              )}
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </header>

      {/* --- Modal de filtros para móvil --- */}
      <Modal show={showFilters} onHide={() => setShowFilters(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Filtros de búsqueda</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Reutilizo tu componente Navbar: pasándole onSearch y 
              un callback para cerrar el modal tras buscar */}
          <Navbar
            onSearch={(filtroValues) => {
              onSearch && onSearch(filtroValues);
              setShowFilters(false);
            }}
          />
          <div className="mt-2 text-right"></div>
        </Modal.Body>
      </Modal>

      <Autenticacion
        show={showAutenticacion}
        onHide={handleCloseAutenticacion}
      />
    </>
  );
}

export default Header;
