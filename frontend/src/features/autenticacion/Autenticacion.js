import React, { useState } from 'react';
import { Modal, Button, Card, Form, OverlayTrigger, Tooltip } from 'react-bootstrap';
import './Autenticacion.css';
import { useAuth } from '../../context/Auth';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

export function Autenticacion({ show, onHide }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: '',
    isAnfitrion: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const { signIn } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // mock login
      signIn({ email: formData.email, password: formData.password });
    } else {
      // mock registro: directamente logueamos también
      signIn({ email: formData.email, password: formData.password });
    }
    onHide();
  };
  const switchToRegister = () => {
    setIsLogin(false);
    setFormData({
      email: '',
      password: '',
      name: '',
      confirmPassword: '',
      isAnfitrion: false
    });
  };

  const switchToLogin = () => {
    setIsLogin(true);
    setFormData({
      email: '',
      password: '',
      name: '',
      confirmPassword: '',
      isAnfitrion: false
    });
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton className="auth-modal-header">
        <Modal.Title className="auth-modal-title">
          {isLogin ? 'Ingresa a tu usuario de Birbnb' : 'Registrate en Birbnb'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="auth-modal-body">
        {isLogin ? <LoginForm /> : <RegisterForm />}
        {/* <Form onSubmit={handleSubmit}>
          {!isLogin && (
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Ingresa tu nombre"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              placeholder="Ingresa tu email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Contraseña"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </Form.Group>

          {!isLogin && (
            <>
              <Form.Group className="mb-3" controlId="confirmPassword">
                <Form.Label>Confirmar contraseña</Form.Label>
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirma tu contraseña"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="anfitrion">
                <Form.Check
                  type="checkbox"
                  name="isAnfitrion"
                  label={<span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    Quiero ser anfitrión
                    <OverlayTrigger
                      placement="top"
                      delay={{ show: 250, hide: 250 }}
                      overlay={(props) => (
                        <Tooltip id="button-tooltip" {...props}>
                          Seleccione esta opción si desea publicar alojamientos para alquilar.
                        </Tooltip>
                      )}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "100%", border: "2px solid #555", width: '22px', height: '22px', padding: '2px' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" version="1.1" width="24" height="24" viewBox="0 0 256 256" xmlSpace="preserve">
                          <g style={{ stroke: 'none', strokeWidth: 0, strokeDasharray: 'none', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 10, fill: 'none', fillRule: 'nonzero', opacity: 1 }} transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
                            <path d="M 49.083 71.489 l 5.776 -21.96 l 4.186 -15.247 c 3.497 -16.18 -32.704 -2.439 -38.002 1.695 l 0.425 4.853 c 4.824 -3.395 23.091 -7.744 19.449 4.275 l -1.634 6.135 l 0 0 l -8.329 31.071 c -3.497 16.18 32.704 2.439 38.002 -1.695 l -0.425 -4.853 C 63.708 79.159 45.441 83.508 49.083 71.489 z" style={{ stroke: 'none', strokeWidth: 1, strokeDasharray: 'none', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 10, fill: '#555', fillRule: 'nonzero', opacity: 1 }} transform=" matrix(1 0 0 1 0 0) " stroke-linecap="round" />
                            <circle cx="53.871" cy="11.201" r="11.201" style={{ stroke: 'none', strokeWidth: 1, strokeDasharray: 'none', strokeLinecap: 'butt', strokeLinejoin: 'miter', strokeMiterlimit: 10, fill: '#555', fillRule: 'nonzero', opacity: 1 }} transform="  matrix(1 0 0 1 0 0) " />
                          </g>
                        </svg>
                      </div>
                    </OverlayTrigger></span>
                  }
                  checked={formData.isAnfitrion}
                  onChange={handleInputChange}
                />

              </Form.Group>
            </>
          )}

          <Button variant="primary" type="submit" className="w-100 auth-submit-btn">
            {isLogin ? 'Iniciar sesión' : 'Registrarse'}
          </Button>
        </Form> */}

        <div className="auth-switch-container">
          {isLogin ? (
            <p className="auth-switch-text">
              ¿Todavía no tienes cuenta?{' '}
              <span className="auth-switch-link" onClick={switchToRegister}>
                Regístrate
              </span>
            </p>
          ) : (
            <p className="auth-switch-text">
              ¿Ya tienes cuenta?{' '}
              <span className="auth-switch-link" onClick={switchToLogin}>
                Inicia sesión
              </span>
            </p>
          )}
        </div>
      </Modal.Body>
    </Modal >
  );
}