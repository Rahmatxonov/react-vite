import React from 'react';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const info = 'Shanghai school students';
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage school={info} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
