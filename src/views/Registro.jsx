import React, { useState } from "react";
import { auth, db } from "../Database/firebaseconfig";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { Button, Form, Container } from "react-bootstrap";

const Registro = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registrar = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // Guardar rol en Firestore (usuario normal)
      await setDoc(doc(db, "Usuarios", userCredential.user.uid), {
        email,
        rol: "usuario",
      });

      alert("Usuario registrado exitosamente");
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <Container className="mt-4">
      <h4>Registro</h4>

      <Form onSubmit={registrar}>
        <Form.Group className="mb-3">
          <Form.Label>Correo</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ejemplo: correo@gmail.com"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="******"
          />
        </Form.Group>

        <Button type="submit" variant="success">
          Registrarse
        </Button>
      </Form>
    </Container>
  );
};

export default Registro;
