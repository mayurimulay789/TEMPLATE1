import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CryptoLandingPage from './Components/Landing';
import About from './Components/About'; // Create these components
import Featured from './Components/Featured'; // Create these components
import Roadmap from './Components/Roadmap'; // Create these components
import Home from './Components/Home';
import HeroSection from './Components/HeroSection';
import BannerPage from './Components/BannerPage';
import Footer from './Components/Footer';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CryptoLandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/featured" element={<Featured />} />
        <Route path="/roadmap" element={<Roadmap />} />
        {/* <Route path="/herosection" element={<HeroSection />} /> */}
        <Route path="/bannerpage" element={<BannerPage />} />
        <Route path="/footer" element={<Footer />} />

      </Routes>
    </Router>
  );
}

export default App;
