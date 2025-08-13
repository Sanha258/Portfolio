import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { Header } from './components/layout/Header/Header'; // Importe o Header
import { Home } from './pages/Home/Home';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Header /> {/* Adicione o Header fora das Routes para aparecer em todas as páginas */}
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Adicione outras rotas conforme necessário */}
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;