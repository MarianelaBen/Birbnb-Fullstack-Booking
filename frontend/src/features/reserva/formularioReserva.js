import { useState } from "react";
import "./formularioReserva.css";

export default function FormularioReserva() {
//useState agrega estado  a un componente 
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [fechaInicio, setFechaInicio] = useState("");
    const [fechaFin, setFechaFin] = useState("");
    const [cantPersonas, setCantPersonas] = useState(1); //que empiece en 1

    const handleSubmit = (e) => {
        e.preventDefault(); //si no ponemos esto cada vez que apretas reservar se recarga la pagina
        console.log("reserva enviada", {
            nombre,
            email,
            fechaInicio,
            fechaFin,
            cantPersonas,
        });

    };

    return (
    <div className="formulario-reserva">
        <h3>Reservar este alojamiento</h3>
        <form onSubmit={handleSubmit}>
        <div>
            <label>Nombre:</label>
            <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required //obligatorio
            />
        </div>

        <div>
            <label>Email:</label>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
        </div>

        <div>
            <label>Fecha de inicio:</label>
            <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            required
            />
        </div>

        <div>
            <label>Fecha de fin:</label>
            <input
                type="date"
                value={fechaFin}
                onChange={(e) => setFechaFin(e.target.value)}
                required
            />
        </div>

        <div>
            <label>CantPersonas:</label>
            <input
                type="number"
                min="1"
                value={cantPersonas}
                onChange={(e) => setCantPersonas(e.target.value)}
                required
            />
        </div>

        <button type="submit">Reservar</button>
        
        </form>
    </div>
    
);
}