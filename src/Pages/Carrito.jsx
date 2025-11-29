import { useContext } from "react";
import { CarritoContext } from "../context/CarritoContext";
import { Container, Button, Card } from "react-bootstrap";

const Carrito = () => {
  const { carrito, eliminarDelCarrito, vaciarCarrito } = useContext(CarritoContext);

  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  return (
    <Container className="mt-4">
      <h2>Carrito de Compras</h2>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          {carrito.map(item => (
            <Card key={item.id} className="mb-3 p-3">
              <h5>{item.nombre}</h5>
              <p>Cantidad: {item.cantidad}</p>
              <p>Subtotal: ${item.precio * item.cantidad}</p>
              <Button variant="danger" onClick={() => eliminarDelCarrito(item.id)}>
                Eliminar
              </Button>
            </Card>
          ))}

          <h3>Total: ${total}</h3>
          <Button variant="warning" className="me-2" onClick={vaciarCarrito}>
            Vaciar carrito
          </Button>
          <Button variant="success">
            Proceder al pago (DEMO)
          </Button>
        </>
      )}
    </Container>
  );
};

export default Carrito;
