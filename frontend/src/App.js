import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./features/home/HomePage";
import { AlojamientoDetailPage } from "./features/alojamiento/AlojamientoDetailPage";
import { Layout } from "./features/layout/Layout";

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
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
