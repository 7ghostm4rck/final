import React from "react";
import { Table, Button } from "react-bootstrap";

const TablaCategorias = ({ categorias, manejarEliminar, manejarEditar }) => {
  return (
    <Table
      striped
      bordered
      hover
      responsive
      style={{
        backgroundColor: "#FFF5F8",       // Fondo suave rosado
      }}
    >
      <thead style={{ backgroundColor: "#FF4F9A", color: "white" }}>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        {categorias.map((categoria) => (
          <tr key={categoria.id}>
            <td style={{ backgroundColor: "#FFFFFF" }}>{categoria.nombre}</td>
            <td style={{ backgroundColor: "#FFFFFF" }}>{categoria.descripcion}</td>

            <td style={{ backgroundColor: "#FFFFFF" }}>
              <Button
                variant="light"
                size="sm"
                className="m-1"
                style={{
                  borderColor: "#FF4F9A",
                  color: "#FF4F9A",
                }}
                onClick={() => manejarEditar(categoria)}
              >
                <i className="bi bi-pencil-square"></i>
              </Button>

              <Button
                variant="light"
                size="sm"
                className="m-1"
                style={{
                  borderColor: "#FF4F9A",
                  color: "#FF4F9A",
                }}
                onClick={() => manejarEliminar(categoria)}
              >
                <i className="bi bi-trash"></i>
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default TablaCategorias;
