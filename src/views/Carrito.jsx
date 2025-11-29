// src/views/Carrito.jsx
import React, { useContext } from "react";
import { CarritoContext } from "../App"; // coincidente con tu App.jsx
import { Container, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Carrito = () => {
  const { carrito, eliminarDelCarrito, vaciarCarrito } = useContext(CarritoContext);
  const navigate = useNavigate();

  const total = carrito.reduce((acc, p) => acc + (Number(p.precio) || 0) * (p.cantidad || 1), 0);

  return (
    <Container className="mt-4">
      <h2>Carrito de compras</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          {carrito.map((p, i) => (
            <Card key={p.id || i} className="mb-3 p-3">
              <div className="d-flex align-items-center">
                <img
                  src={p.imagen || "imagen_producto.jpg"}
                  alt={p.nombre}
                  style={{ width: 80, height: 80, objectFit: "cover", marginRight: 16 }}
                />
                <div style={{ flex: 1 }}>
                  <h5 className="mb-1">{p.nombre}</h5>
                  <div>Cantidad: {p.cantidad || 1}</div>
                  <div>Precio unitario: ${p.precio}</div>
                  <div>Subtotal: ${ (Number(p.precio) || 0) * (p.cantidad || 1) }</div>
                </div>

                <div>
                  <Button variant="outline-danger" size="sm" onClick={() => eliminarDelCarrito(p.id)}>
                    Eliminar
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          <h4>Total: ${total}</h4>

          <div className="mt-3">
            <Button variant="warning" className="me-2" onClick={vaciarCarrito}>
              Vaciar carrito
            </Button>
            <Button variant="success" onClick={() => {
              // Demo: redirigir a página de pago demo o mostrar mensaje
              alert("Pago (DEMO): Gracias por tu compra — esto es una demostración.");
              vaciarCarrito();
              navigate("/catalogo");
            }}>
              Proceder al pago (DEMO)
            </Button>
          </div>
        </>
      )}
    </Container>
  );
};

export default Carrito;
