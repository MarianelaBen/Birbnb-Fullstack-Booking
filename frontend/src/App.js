import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HomePage } from "./features/home/HomePage";
import { AlojamientoDetailPage } from "./features/alojamiento/AlojamientoDetailPage";
import { Layout } from "./features/layout/Layout";
//import { RegisterPage } from "./features/Register";
//import { LoginPage } from "./features/Login";
import FormularioReserva from "./features/reserva/formularioReserva";
import { ReservasUsuario } from "./features/reserva/ReservasUsuario";
import CheckoutPage from './features/checkout/CheckoutPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout></Layout>}>
          <Route index element={<HomePage />} />

          <Route
            path="/alojamiento/:title"
            element={<AlojamientoDetailPage />}
          />
          <Route path="*" element={<Navigate to={"/"} />} />
          <Route path="/reserva" element={<FormularioReserva />} />
          <Route path="misReservas" element={<ReservasUsuario/>}/>
                  <Route 
          path="/reserva/:id" 
          element={<CheckoutPage/>} 
        />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

//<Route path="register" element={<RegisterPage />} />
//<Route path="login" element={<LoginPage />} />