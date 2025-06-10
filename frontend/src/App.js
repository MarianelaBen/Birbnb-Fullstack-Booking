import logo from './logo.svg';
import './App.css';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Carousel from './components/carousel/Carousel';
import AlojamientoCard from './components/alojamientos/AlojamientoCard';


function App() {
  return (
    <div className="App">
      <Header></Header>
      <main className="main">

      </main>
      <Carousel></Carousel>
      <Footer></Footer>
    </div>
  );
}

export default App;
