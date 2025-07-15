import { useEffect, useState, setState } from "react";
import { getReservas } from "../api/getReservas";

export function useReservaDelUsuario() {
  const [state, setState] = useState({ loading: true, error: false, data: [] })


  function cancelarReserva(reservaID) {
    setState(prev => {
      const newPrev = JSON.parse(JSON.stringify(prev))
      console.log(reservaID, newPrev)
      newPrev.data.find(el => el.id === reservaID).estado = "CANCELADA"
      return newPrev
    })
  }

  const actions = { cancelarReserva }

  useEffect(() => {
    setState({ loading: true, error: false, data: [] });

    getReservas()
      .then(reservas => {
        setState({ loading: false, error: false, data: reservas || [] });
        console.log(reservas);
      })
      .catch(err => {
        console.error(err);
        setState({ loading: false, error: true, data: [] });
      });
  }, []);

  return { state, actions };
}