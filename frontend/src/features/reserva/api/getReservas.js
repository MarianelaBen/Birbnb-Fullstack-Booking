import axios from "axios";

export async function getReservas() {
    try {
        const response = await axios.get(`http://localhost:8080/reservas/`, {
            withCredentials: true,
        })
                    console.log(response);
        return response.data.data; 
    } catch (error) {
        console.error("Error en la llamada a la api")
        throw error;
    }
}
