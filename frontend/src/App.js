import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import MotelList from './components/MotelList';
import MotelForm from './components/MotelForm';
import EditMotel from './components/EditMotel';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/moteles" element={<MotelList />} />
        <Route path="/moteles/registrar" element={<MotelForm />} />
        <Route path="/moteles/editar/:id" element={<EditMotel />} />
      </Routes>
    </Router>
  );
}

export default App; 