import './App.css';
import { BrowserRouter } from 'react-router'
import { Route, Routes } from 'react-router-dom';
import { HomePage } from './features/home/HomePage';
import { AlojamientoDetailPage } from './features/alojamiento/AlojamientoDetailPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/'element={<HomePage/>}/>
        <Route path='/alojamiento:title' element={<AlojamientoDetailPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;