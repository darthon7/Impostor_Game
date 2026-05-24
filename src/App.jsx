import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Choose from './pages/Choose';
import Lobby from './pages/Lobby';
import Game from './pages/Game';
import Results from './pages/Results';
import Rules from './pages/Rules';
import Tips from './pages/Tips';

export default function App() {
  return (
    <Router>
      <Layout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/choose" element={<Choose />} />
            <Route path="/lobby/:roomId" element={<Lobby />} />
            <Route path="/game/:roomId" element={<Game />} />
            <Route path="/results/:roomId" element={<Results />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/tips" element={<Tips />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </Router>
  );
}
