import axios from "axios";

export async function getReservaById(id) {
    try {
        const response =  await axios.get(`http://localhost:8080/reservas/${id}`)
        return response;
} catch (error) {
    console.error("Error en la llamada a la api")
    throw error;
}
    }

    /*import axios from "axios";

export async function getReservaById(id) {
  try {
    const token = localStorage.getItem("token"); // asumimos que lo guardaste ahí

    const res = await axios.get(`http://localhost:8080/reservas/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return res;
  } catch (error) {
    console.error("Error en getReservaById:", error);
    throw error;
  }
}
 */