import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../Database/firebaseconfig";
import { Container, Card, Button, Alert } from "react-bootstrap";

const ProductoDetalle = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [mensajeCompra, setMensajeCompra] = useState(null);

  useEffect(() => {
    const cargarProducto = async () => {
      const ref = doc(db, "productos", id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setProducto({ id: snap.id, ...snap.data() });
      }
    };

    cargarProducto();
  }, [id]);

  const procesarCompra = () => {
    setMensajeCompra("Compra realizada exitosamente. Gracias por su compra.");
    setTimeout(() => setMensajeCompra(null), 3000);
  };

  if (!producto) return <p>Cargando producto...</p>;

  return (
    <Container className="mt-4">
      <Card className="shadow">

        {/* CONTENEDOR MEJORADO PARA QUE LA IMAGEN SE VEA COMPLETA */}
        <div
          style={{
            width: "100%",
            maxHeight: "500px",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#f5f5f5",
            padding: "20px"
          }}
        >
          <img
            src={producto.imagen}
            alt={producto.nombre}
            style={{
              maxWidth: "72%",
              maxHeight: "72%",
              objectFit: "contain",
              transition: "transform 0.3s ease"
            }}
            onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
          />
        </div>

        <Card.Body style={{ paddingTop: "20px" }}>
          {/* INFO MÁS ABAJO */}
          <h3 style={{ marginBottom: "15px" }}>{producto.nombre}</h3>

          <p style={{ marginBottom: "20px" }}>{producto.descripcion}</p>

          <h4 className="text-success">${producto.precio}</h4>
          <p><strong>Stock disponible:</strong> {producto.stock}</p>

          <Button variant="success" onClick={procesarCompra} className="mt-3">
            Proceder al pago
          </Button>

          {mensajeCompra && (
            <Alert variant="success" className="mt-3">
              {mensajeCompra}
            </Alert>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ProductoDetalle;
