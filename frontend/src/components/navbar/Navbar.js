import './Navbar.css'

function Navbar(){
    return (
        <nav className = "navbar">
            <ul>
                <li><p>Lugar</p><input placeholder='Explorar destinos'></input></li>
                <li><p>Viajeros</p><input placeholder='¿Cuántos?'></input></li>
                <li className="rango-precio">
                    <p>Rango de precio</p>
                    <div className="input-group">
                     <input placeholder="Mín" />
                     <span>–</span>
                     <input placeholder="Máx" />
                    </div>
                </li>
                <li><p>Características</p><input placeholder='Características'></input></li>
                    <button className="search-button">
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
            </ul>
        </nav>
    );
};

export default Navbar; 