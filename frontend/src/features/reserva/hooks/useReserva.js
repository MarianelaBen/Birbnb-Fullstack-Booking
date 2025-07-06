import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getReservaById } from "../api/getReservaById";

export function useReserva() {
const { id } = useParams();
const [state, setState] = useState({ loading: true, error: false, data: undefined });

useEffect(() => {
    setState({ loading: true, error: false, data: undefined });

    getReservaById(id)
    .then(res => {
        if (res.status === 200) {
        setState({ loading: false, error: false, data: res.data });
        } else {
        setState({ loading: false, error: true, data: undefined });
        }
})
    .catch(err => {
        console.error(err);
        setState({ loading: false, error: true, data: undefined });
    });
}, [id]);

return state;
}