import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#FFC4D6",
        color: "#333",
        padding: "2rem 0",
        marginTop: "3rem",
        borderTop: "3px solid #FF4F9A",
      }}
    >
      <Container>
        <Row className="text-center text-md-start">

          {/* Sobre Nosotros */}
          <Col md={4} className="mb-4">
            <h5 style={{ color: "#FF4F9A", fontWeight: "bold" }}>
              Sobre Nosotros
            </h5>
            <p style={{ fontSize: "0.95rem" }}>Lady's Secrets Boutique es una tienda de moda ubicada en Managua, Nicaragua, 
              específicamente en el puente desnivel de Rubenia.frente a Jardines de Veracruz contamos con
              presencia sólida en redes sociales, contamos con mas de 211 mil seguidores y una amplia galería de publicaciones.
            </p>
          </Col>

          {/* Enlaces */}
          <Col md={4} className="mb-4">
            <h5 style={{ color: "#FF4F9A", fontWeight: "bold" }}>
              Navegación
            </h5>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li><a href="/" style={{ color: "#333", textDecoration: "none" }}>Inicio</a></li>
              <li><a href="/catalogo" style={{ color: "#333", textDecoration: "none" }}>Catálogo</a></li>
              <li><a href="/categorias" style={{ color: "#333", textDecoration: "none" }}>Categorías</a></li>
              <li><a href="/carrito" style={{ color: "#333", textDecoration: "none" }}>Carrito</a></li>
            </ul>
          </Col>

          {/* Redes Sociales con enlaces */}
          <Col md={4} className="mb-4">
            <h5 style={{ color: "#FF4F9A", fontWeight: "bold" }}>
              Contáctanos
            </h5>

            <p style={{ margin: 0 }}>📧 Creo que no tienen correo </p>

            {/* WhatsApp */}
            <p style={{ margin: "0.3rem 0" }}>
              <a
                href="https://wa.me/+50584904066"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#333", textDecoration: "none", fontWeight: "600" }}
              >
                📱 WhatsApp: +505 8490 4066
              </a>
            </p>

            {/* Redes sociales */}
            <p>
              Síguenos:
              <br />

              <a
                href="https://www.instagram.com/ladys_secretsboutique/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#FF4F9A", fontWeight: "bold", textDecoration: "none" }}
              >
                🌸 Instagram
              </a>

              <br />

              <a
                href="https://www.facebook.com/ladysecretsboutiquepattymurillo"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#FF4F9A", fontWeight: "bold", textDecoration: "none" }}
              >
                👍 Facebook
              </a>

              <br />

              <a
                href="https://www.tiktok.com/@ladysecretsboutique?_r=1&_t=ZM-91nNCXsZTTM"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#FF4F9A", fontWeight: "bold", textDecoration: "none" }}
              >
                🎵 TikTok
              </a>
            </p>
          </Col>
        </Row>

        <hr />
        <p className="text-center mt-3">
          © {new Date().getFullYear()} Lady's Secrets Boutique — Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
