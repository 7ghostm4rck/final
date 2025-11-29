import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Nav, Navbar, Offcanvas } from "react-bootstrap";
import { signOut } from "firebase/auth";
import { auth } from "../../Database/firebaseconfig";

const Encabezado = ({ usuario, esAdmin }) => {
  const [mostrarMenu, setMostrarMenu] = useState(false);
  const navigate = useNavigate();

  const manejarToggle = () => setMostrarMenu(!mostrarMenu);
  const manejarNavegacion = (ruta) => {
    navigate(ruta);
    setMostrarMenu(false);
  };

  const cerrarSesion = async () => {
    await signOut(auth);
    localStorage.removeItem("usuario");
    navigate("/login");
    setMostrarMenu(false);
  };

  return (
    <Navbar
      expand="md"
      fixed="top"
      style={{
        backgroundColor: "#FFC4D6", // Rosa pastel
        boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <Container>

        {/* LOGO / TÍTULO */}
        <Navbar.Brand
          onClick={() => manejarNavegacion("/")}
          style={{
            cursor: "pointer",
            fontWeight: "bold",
            color: "#FF4F9A",
            fontSize: "1.6rem",
            fontFamily: "Playfair Display, serif",
          }}
        >
         Lady's Secrets Boutique
        </Navbar.Brand>

        {usuario && (
          <span className="d-none d-md-inline" style={{ color: "#444" }}>
            👤 {usuario.email} ({usuario.rol})
          </span>
        )}

        {/* Botón de menú */}
        <Navbar.Toggle
          aria-controls="menu-offcanvas"
          onClick={manejarToggle}
          style={{ backgroundColor: "#FF4F9A" }}
        />

        <Navbar.Offcanvas
          id="menu-offcanvas"
          placement="end"
          show={mostrarMenu}
          onHide={() => setMostrarMenu(false)}
          style={{
            backgroundColor: "#F6F6F6",
          }}
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title style={{ color: "#FF4F9A" }}>
              Menú principal
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <Nav className="flex-grow-1 pe-3">

              {/* NUEVO: botón de Inicio */}
              <Nav.Link
                onClick={() => manejarNavegacion("/")}
                style={{ color: "#000" }}
              >
                Inicio
              </Nav.Link>

              <Nav.Link
                onClick={() => manejarNavegacion("/categorias")}
                style={{ color: "#000" }}
              >
                Categorías
              </Nav.Link>

              <Nav.Link
                onClick={() => manejarNavegacion("/catalogo")}
                style={{ color: "#000" }}
              >
                Catálogo
              </Nav.Link>

              {esAdmin && (
                <Nav.Link
                  onClick={() => manejarNavegacion("/inventario")}
                  style={{ color: "#000" }}
                >
                  Inventario
                </Nav.Link>
              )}

              {usuario ? (
                <Nav.Link
                  onClick={cerrarSesion}
                  style={{
                    color: "#FF4F9A",
                    fontWeight: "bold",
                  }}
                >
                  Cerrar sesión
                </Nav.Link>
              ) : (
                <Nav.Link
                  onClick={() => manejarNavegacion("/login")}
                  style={{ color: "#000" }}
                >
                  Login
                </Nav.Link>
              )}

            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
};

export default Encabezado;
