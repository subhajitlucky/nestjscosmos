import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import Concepts from './pages/Concepts';
import TopicPage from './pages/TopicPage';
import Lab from './pages/Lab';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/concepts" element={<Concepts />} />
          <Route path="/concepts/:id" element={<TopicPage />} />
          <Route path="/lab" element={<Lab />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;