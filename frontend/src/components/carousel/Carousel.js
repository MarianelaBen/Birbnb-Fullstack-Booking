import { alojamientos } from '../../mockData/alojamientos';
import AlojamientoCard from '../alojamientos/AlojamientoCard';
import './Carousel.css'

function Carousel(){
    return(
        <div className="alojamientos-carousel">
            {alojamientos.map((alojamiento) =>
                <AlojamientoCard aAlojamiento = {alojamiento}/>
            )}
        </div>
    )
}

export default Carousel;