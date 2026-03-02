import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HomePage from './components/home/HomePage';
import NoseStripsPage from './components/product-nose-strips/NoseStripsPage';
import MouthTapePage from './components/product-mouth-tape/MouthTapePage';

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/premium-nose-strips" element={<NoseStripsPage />} />
        <Route path="/products/premium-mouth-tape" element={<MouthTapePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
