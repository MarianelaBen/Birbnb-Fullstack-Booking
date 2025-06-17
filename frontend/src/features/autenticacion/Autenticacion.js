import React, { useState } from 'react';
import { Modal, Button, Card, Form } from 'react-bootstrap';
import './Autenticacion.css';
import { useAuth } from '../../context/AuthContext';

export function Autenticacion({ show, onHide }) {
    const auth = useAuth();
  console.log('🔍 auth.signIn:', auth.signIn, '– type:', typeof auth.signIn);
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
        <Form onSubmit={handleSubmit}>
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
                  label="Quiero ser anfitrión"
                  checked={formData.isAnfitrion}
                  onChange={handleInputChange}
                />
              </Form.Group>
            </>
          )}

          <Button variant="primary" type="submit" className="w-100 auth-submit-btn">
            {isLogin ? 'Iniciar sesión' : 'Registrarse'}
          </Button>
        </Form>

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
    </Modal>
  );
}