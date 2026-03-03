import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HomePage from './components/home/HomePage';
import NoseStripsPage from './components/product-nose-strips/NoseStripsPage';
import MouthTapePage from './components/product-mouth-tape/MouthTapePage';
import CatalogPage from './components/catalog/CatalogPage';
import SciencePage from './components/science/SciencePage';
import ReviewsPage from './components/reviews/ReviewsPage';
import RefundPolicy from './components/policies/RefundPolicy';
import TermsOfService from './components/policies/TermsOfService';
import ShippingPolicy from './components/policies/ShippingPolicy';
import ContactInformation from './components/policies/ContactInformation';
import FAQPage from './pages/FAQ';

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/premium-nose-strips" element={<NoseStripsPage />} />
        <Route path="/products/premium-mouth-tape" element={<MouthTapePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/science" element={<SciencePage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/policies/refund-policy" element={<RefundPolicy />} />
        <Route path="/policies/terms-of-service" element={<TermsOfService />} />
        <Route path="/policies/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/policies/contact-information" element={<ContactInformation />} />
        <Route path="/faq" element={<FAQPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
