import './Header.css'
import logo from '../../logo.svg'
import Navbar from '../navbar/Navbar';

function Header(){
    return (
        <header className = "header">

        <div className='header-section left'>
            <img src={logo} alt="Birbnb logo" width={126} height={56} />
        </div>
        
        <Navbar></Navbar>
        <div className='header-section right'>
            <button className='menu-icon'>Convertite en anfitrion</button>
            <button className='menu-icon'>☰</button>
        </div> 
        </header>
    );
};

export default Header;