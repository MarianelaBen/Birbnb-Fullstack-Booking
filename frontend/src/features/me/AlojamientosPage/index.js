import React, { useEffect, useState } from "react"
import { getMyAlojamientos } from "./api/getMyAlojamientos"
import { Button, Spinner } from "react-bootstrap"
import { AlojamientoCard } from "./AlojamientoCard"
import { useNavigate } from "react-router-dom"

export const AlojamientosPage = () => {

    const navigate = useNavigate()

    const [state, setState] = useState({
        loading: false,
        data: null,
        error: null
    })

    useEffect(() => {
        setState(prev => ({ ...prev, loading: true }))
        getMyAlojamientos().then((res) => {
            setState(() => ({ loading: false, error: null, data: res.data }))
        }).catch(() => {
            setState(() => ({ loading: false, error: true, data: null }))
        })
    }, [])

    return (
        <div style={{ padding: "32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "32px" }}>
                <h1>Mis alojamientos</h1>
                <Button onClick={() => {
                    navigate("/me/alojamientos/new")
                }}>Agregar nuevo</Button>
            </div>
            <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", rowGap: "16px" }}>
                {state.loading && <Spinner style={{ margin: "auto" }} />}
                {state.data?.map(alojamiento => <AlojamientoCard alojamiento={alojamiento} />)}
            </div>
        </div>)
}