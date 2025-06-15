import Card from "react-bootstrap/card"
import { Button, CardTitle, Form, FormLabel } from "react-bootstrap"
import './registerpage.css'


export const RegisterPage = () => {
    return <div className='register__container'>
        <Card className="register__card">
            <Card.Body>
                <CardTitle>Registrate en Birbnb</CardTitle>
                <Form>
                    <Form.Group className="mb-3" controlId="email">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="name">
                        <Form.Label>Name</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="password">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="repeat_password">
                        <Form.Label>Confirmar contraseña</Form.Label>
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="anfitrion">
                        <Form.Check type="checkbox" label="Anfitrion" />
                    </Form.Group>
                    <Button variant="primary" type="submit">
                        Registrarse
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    </div>
}