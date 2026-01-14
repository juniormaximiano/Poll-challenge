import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CreatePoll from './pages/CreatePoll';
import HomePage from './pages/HomePage';
import VotePage from './pages/VotePage';
import './App.css'; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        <Route path="/criar" element={<CreatePoll />} />
        <Route path="/votar/:id" element={<VotePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;