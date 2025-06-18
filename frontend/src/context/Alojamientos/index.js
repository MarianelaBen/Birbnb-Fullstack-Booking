import { createContext, useState } from "react";
import { alojamientos } from "../../mockData/alojamientos";

// Los alojamientos los guardamos en un array donde cada posición del array es una página.
// Cada posición tiene estado de loading, error y su información

export const AlojamientosContext = createContext({
    alojamientos: []
})

export const AlojamientosContextProvider = ({ children }) => {

    const [state, setState] = useState([])

    function startFetchingAlojamientos(page) {
        setState((prev) => {
            const newPrev = JSON.parse(JSON.stringify(prev))
            newPrev[page] = { data: null, error: null, loading: true }
            return newPrev
        })
    }

    function receiveAlojamientos(data, page) {
        setState((prev) => {
            const newPrev = JSON.parse(JSON.stringify(prev))
            newPrev[page] = { data: data, error: null, loading: false }
            return newPrev
        })
    }

    function setAlojamientosError(page) {
        setState((prev) => {
            const newPrev = JSON.parse(JSON.stringify(prev))
            newPrev[page] = { data: null, error: true, loading: false }
            return newPrev
        })
    }

    function getAlojamientoStateByPage(page) {
        return alojamientos[page]
    }

    return <AlojamientosContext.Provider value={{
        alojamientos: state,
        startFetchingAlojamientos,
        receiveAlojamientos,
        setAlojamientosError,
        getAlojamientoStateByPage
    }}>
        {children}
    </AlojamientosContext.Provider>
}