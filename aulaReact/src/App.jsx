import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomNavbar from './components/CustomNavbar';
import Home from './pages/Home';
import Details from './pages/Details';
import './App.css';

// Componente simples para a página Sobre
const Sobre = () => (
  <div className="container text-white">
    <h2 className="text-danger">Sobre o SportCars</h2>
    <p>Este projeto foi desenvolvido como atividade acadêmica para a disciplina de Desenvolvimento Web.</p>
    <p>Tecnologias: React, Vite, React-Router-Dom e React-Bootstrap.</p>
  </div>
);

// Componente simples para a página Extra (Favoritos)
const Extra = () => (
  <div className="container text-white">
    <h2 className="text-danger">Meus Favoritos</h2>
    <p>Sua lista personalizada de carros salvos aparecerá aqui em breve.</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="min-vh-100 bg-dark text-white">
        <CustomNavbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detalhe/:id" element={<Details />} />
          <Route path="/extra" element={<Extra />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;