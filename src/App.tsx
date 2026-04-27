import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Profile from './pages/Profile';
import GeminiAssistant from './components/GeminiAssistant';

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-bg-primary">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <GeminiAssistant />
        </div>
      </Router>
    </HelmetProvider>
  );
}
