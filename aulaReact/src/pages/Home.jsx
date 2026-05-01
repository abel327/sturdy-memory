import { useState, useEffect } from 'react';
import { Container, Row } from 'react-bootstrap';
import { carsData } from '../data/cars';
import CarCard from '../components/CarCard';

export default function Home() {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    // Simulando um carregamento de API
    setCars(carsData);
  }, []);

  const handleFavorite = (car) => {
    const favorites = JSON.parse(localStorage.getItem('favs') || '[]');
    if(!favorites.find(f => f.id === car.id)) {
      localStorage.setItem('favs', JSON.stringify([...favorites, car]));
      alert(`${car.nome} adicionado aos favoritos!`);
    }
  };

  return (
    <Container>
      <h2 className="mb-4">Nossa Garagem</h2>
      <Row>
        {cars.map(car => <CarCard key={car.id} car={car} onFavorite={handleFavorite} />)}
      </Row>
    </Container>
  );
}