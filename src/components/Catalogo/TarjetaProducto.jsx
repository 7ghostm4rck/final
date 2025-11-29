import { Card, Badge, Stack, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const TarjetaProducto = ({ producto, categorias, agregarAlCarrito }) => {
  const navigate = useNavigate();

  const nombreCategoria = categorias.find(c => c.id === producto.categoria)?.nombre || 'Sin categoría';

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={producto.imagen || "imagen_producto.jpg"}
        style={{ height: "350px", objectFit: "cover" }}
        alt={producto.nombre}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-5 mb-2">{producto.nombre}</Card.Title>
        <Card.Text className="flex-grow-1 mb-2">{producto.descripcion}</Card.Text>

        <Stack direction="horizontal" gap={2}>
          <Badge bg="success" className="mb-2 align-self-start">
            ${producto.precio}
          </Badge>
          <Badge bg="primary" className="mb-2 align-self-start">
            Stock: {producto.stock}
          </Badge>
          <Badge bg="dark" className="mb-2 align-self-start">
            {nombreCategoria}
          </Badge>
        </Stack>

        {/* Botones */}
        <Stack direction="horizontal" gap={2} className="mt-3">
          <Button
            variant="outline-success"
            onClick={() => navigate(`/producto/${producto.id}`)}
          >
            Ver más / Comprar
          </Button>

          <Button
            variant="success"
            onClick={() => agregarAlCarrito(producto)}
          >
            Agregar al carrito
          </Button>
        </Stack>
      </Card.Body>
    </Card>
  );
};

export default TarjetaProducto;