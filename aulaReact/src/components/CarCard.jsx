import { Card, Button, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function CarCard({ car, onFavorite }) {
  const navigate = useNavigate();

  return (
    <Col md={4} className="mb-4">
      <Card className="h-100 shadow-sm">
        <Card.Img variant="top" src={car.imagem} style={{ height: '200px', objectFit: 'cover' }} />
        <Card.Body>
          <Card.Title>{car.nome}</Card.Title>
          <Card.Text>{car.marca} - {car.ano}</Card.Text>
          <div className="d-grid gap-2">
            <Button variant="primary" onClick={() => navigate(`/detalhe/${car.id}`)}>Ver Detalhes</Button>
            <Button variant="outline-danger" onClick={() => onFavorite(car)}>Adicionar aos Favoritos</Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
}