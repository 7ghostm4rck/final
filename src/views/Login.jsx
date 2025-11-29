import React, { useState } from "react";
import { Form, Button, Card, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Database/firebaseconfig";

const Login = () => {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");

  const manejarSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await signInWithEmailAndPassword(auth, usuario, clave);
      const user = result.user;

      // 🔥 AGREGAR ROL AUTOMÁTICAMENTE
      const usuarioData = {
        email: user.email,
        rol: user.email === "bossivan281@gmail.com" ? "admin" : "usuario",
      };

      localStorage.setItem("usuario", JSON.stringify(usuarioData));
      navigate("/");
    } catch (err) {
      setError("Correo o contraseña incorrectos.");
    }
  };

  return (
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        backgroundColor: "#FFE6EC",
        paddingTop: "80px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "18px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          border: "none",
        }}
      >
        <Card.Body style={{ padding: "2rem" }}>
          <h2
            className="text-center mb-4"
            style={{ color: "#FF4F9A", fontWeight: "bold" }}
          >
            Iniciar Sesión
          </h2>

          {error && (
            <p className="text-center text-danger fw-bold">{error}</p>
          )}

          <Form onSubmit={manejarSubmit}>
            <Form.Group controlId="formBasicEmail" className="mb-3">
              <Form.Label style={{ color: "#333", fontWeight: "600" }}>
                Correo electrónico
              </Form.Label>
              <Form.Control
                type="email"
                placeholder="Ingresa tu correo"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                style={{
                  borderRadius: "10px",
                  borderColor: "#FFC4D6",
                }}
              />
            </Form.Group>

            <Form.Group controlId="formBasicPassword" className="mb-4">
              <Form.Label style={{ color: "#333", fontWeight: "600" }}>
                Contraseña
              </Form.Label>
              <Form.Control
                type="password"
                placeholder="Contraseña"
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                style={{
                  borderRadius: "10px",
                  borderColor: "#FFC4D6",
                }}
              />
            </Form.Group>

            <Button
              type="submit"
              style={{
                backgroundColor: "#FF4F9A",
                border: "none",
                width: "100%",
                padding: "10px",
                fontWeight: "bold",
                borderRadius: "12px",
                fontSize: "1rem",
              }}
            >
              Entrar
            </Button>
          </Form>

          <p className="text-center mt-3">
            ¿No tienes cuenta?{" "}
            <span
              onClick={() => navigate("/registro")}
              style={{
                color: "#FF4F9A",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Crear cuenta
            </span>
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Login;
