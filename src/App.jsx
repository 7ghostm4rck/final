import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Encabezado from "./components/Inventario/Encabezado";

import Login from "./views/Login";
import Categorias from "./views/Categorias";
import Inventario from "./views/Inventario";
import Registro from "./views/Registro";
import Catalogo from "./views/Catalogo";
import Carrito from "./views/Carrito"; 
import ProductoDetalle from "./views/ProductoDetalle";
import LandingPage from "./views/LandingPage";
import Footer from "./components/Global/Footer";

import "./App.css";
import { useState, useEffect, createContext } from "react";

export const CarritoContext = createContext();

const CarritoProvider = ({ children }) => {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => [...prev, producto]);
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <CarritoContext.Provider value={{ carrito, agregarAlCarrito, eliminarDelCarrito }}>
      {children}
    </CarritoContext.Provider>
  );
};

const App = () => {
  const [usuario, setUsuario] = useState(null);
  const [esAdmin, setEsAdmin] = useState(false);

  useEffect(() => {
    try {
      const usuarioGuardado = JSON.parse(localStorage.getItem("usuario"));
      if (usuarioGuardado) {
        setUsuario(usuarioGuardado);
        setEsAdmin(usuarioGuardado.rol === "admin");
      }
    } catch (error) {
      console.error("Error leyendo usuario del localStorage", error);
    }
  }, []);

  return (
    <CarritoProvider>
      <Router>
        <Encabezado usuario={usuario} esAdmin={esAdmin} />

        <main className="margen-superior-main">
          <Routes>
            <Route path="/producto/:id" element={<ProductoDetalle />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/catalogo" element={<Catalogo />} />
            <Route path="/inventario" element={<Inventario esAdmin={esAdmin} />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="*" element={<h2>404 - Página no encontrada</h2>} />
          </Routes>
        </main>

        {/* Footer visible en todas las páginas */}
        <Footer />
      </Router>
    </CarritoProvider>
  );
};

export default App;
