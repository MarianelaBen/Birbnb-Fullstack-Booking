import Card from "react-bootstrap/card"
import { Button, CardTitle, Form } from "react-bootstrap"
import './styles.css'


export const LoginPage = () => {
    return <div className='login__container'>
        <Card className="login__card">
            <Card.Body>
                <CardTitle>Ingresa a tu usuario de Birbnb</CardTitle>
                <Form>
                    <Form.Group className="mb-3" controlId="email">
                        <Form.Label>Email</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" />
                    </Form.Group>
                    <Form.Group className="mb-3" controlId="password">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>
                    <Button variant="primary" type="submit">
                        Iniciar sesión
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    </div>
}