import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import  Home  from './Home';
import Gallery from './Gallery';
import ScamAlerts from './ScamAlerts';
import Checklist from './Checklist';
import FAQ from './FAQ';
import News from './News'; // or './components/News'




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/scam-alerts" element={<ScamAlerts />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/news" element={<News />} />
      </Routes>
    </Router>
  );
}

export default App;
