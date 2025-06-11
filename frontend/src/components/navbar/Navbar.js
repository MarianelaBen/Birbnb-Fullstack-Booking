import './Navbar.css';
import React, { useState } from 'react';

function Navbar({ onSearch }) {
    // estado de los inputs
    const [lugar, setLugar] = useState('');
    const [viajeros, setViajeros] = useState('');
    const [min, setMin] = useState('');
    const [max, setMax] = useState('');
    const [caracteristicas, setCaracteristicas] = useState('');

    const handleSearch = () => {
        if (onSearch) {
            onSearch({
                lugar,
                capacidad: viajeros,
                min,
                max,
                caracteristicas,
            });
        }
    };

    return (
        <nav className="navbar">
            <ul>
                <li>
                    <p>Lugar</p>
                    <input 
                        placeholder="Explorar destinos"
                        value={lugar}
                        onChange={(e) => setLugar(e.target.value)}
                    />
                </li>
                <li>
                    <p>Viajeros</p>
                    <input 
                        type="number"
                        placeholder="¿Cuántos?"
                        value={viajeros}
                        onChange={(e) => setViajeros(e.target.value)}
                    />
                </li>
                <li className="rango-precio">
                    <p>Rango de precio</p>
                    <div className="input-group">
                        <input 
                            type="number"
                            placeholder="Mín"
                            value={min}
                            onChange={(e) => setMin(e.target.value)}
                        />
                        <span>–</span>
                        <input
                            type="number"
                            placeholder="Máx"
                            value={max}
                            onChange={(e) => setMax(e.target.value)}
                        />
                    </div>
                </li>
                <li>
                    <p>Características</p>
                    <input 
                        placeholder="Características"
                        value={caracteristicas}
                        onChange={(e) => setCaracteristicas(e.target.value)}
                    />
                </li>
                <li>
                    <button className="search-button" onClick={handleSearch}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="white"
                            viewBox="0 0 24 24"
                        >
                            <path d="M10 2a8 8 0 105.293 14.293l4.707 4.707 1.414-1.414-4.707-4.707A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z" />
                        </svg>
                    </button>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;
