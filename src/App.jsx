import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'

// Pages
import Home from './features/Home/Home';
import Lista from './features/Jogo/Lista';

// Components
import Navbar from './components/Navbar';

function App() {
  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jogos" element={<Lista />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
