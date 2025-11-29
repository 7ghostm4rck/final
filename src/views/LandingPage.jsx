import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "../Database/firebaseconfig";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const [productos, setProductos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const q = query(collection(db, "productos"), limit(6));
        const resultado = await getDocs(q);

        const lista = resultado.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProductos(lista);
      } catch (error) {
        console.log("Error obteniendo productos:", error);
      }
    };

    obtenerProductos();
  }, []);

  return (
    <div style={{ marginTop: "90px" }}>
      
      {/* HERO */}
      <div
        style={{
          backgroundColor: "#FFC4D6",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "#FF4F9A", fontWeight: "bold" }}>
          Bienvenidos a Lady's Secrets Boutique
        </h1>
        <p style={{ color: "#444", fontSize: "1.2rem" }}>
          Nuestra boutique se especializa en calzado para toda la familia
          ofreciendo una variedad de estilos y diseños para
          Hombres,Mujeres Niños y Niñas
        </p>
      </div>

      {/* PRODUCTOS DESTACADOS */}
      <Container className="mt-5">
        <h3 className="text-center mb-4" style={{ color: "#FF4F9A" }}>
          Productos Destacados
        </h3>

        <Row>
          {productos.map((p) => (
            <Col key={p.id} md={4} className="mb-4">
              <Card className="shadow-sm" style={{ border: "1px solid #FFC4D6" }}>
                <Card.Img
                  variant="top"
                  src={p.imagen}
                  style={{
                    height: "280px",
                    objectFit: "cover",
                    backgroundColor: "#F6F6F6",
                  }}
                />

                <Card.Body>
                  <Card.Title style={{ color: "#FF4F9A", fontWeight: "bold" }}>
                    {p.nombre}
                  </Card.Title>

                  <Card.Text style={{ color: "#333" }}>
                    C${p.precio}
                  </Card.Text>

                  <Button
                    style={{
                      backgroundColor: "#FF4F9A",
                      color: "white",
                      width: "100%",
                    }}
                    onClick={() => navigate("/catalogo")}
                  >
                    Ver más
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

    </div>
  );
};

export default LandingPage;
