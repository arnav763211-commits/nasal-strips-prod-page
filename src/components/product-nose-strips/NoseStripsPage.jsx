import { useEffect, useRef } from 'react';
import gsap from 'gsap';

import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import ScrollProgressBar from '../shared/ScrollProgressBar';

import ProductHero from './ProductHero';
import TrustBar from './TrustBar';
import BenefitsSection from './BenefitsSection';
import HowItWorks from './HowItWorks';
import UseCase from './UseCase';
import ScienceCallout from './ScienceCallout';
import FAQSection from './FAQSection';
import CrossSell from './CrossSell';
import StickyBuyBar from './StickyBuyBar';

export default function NoseStripsPage() {
    const buyBoxRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#0A0A14] text-[#E8E6F0] selection:bg-[#7B61FF] selection:text-white pb-20 md:pb-0 overflow-x-hidden">
            <ScrollProgressBar />
            <Navbar />

            <main>
                {/* We pass a ref or a way to identify the buy box to the hero, but hero has it internally.
            To make it simple and exact to the PRD, we'll wrap ProductHero in a div and use that for IntersectionObserver, 
            or we can pass the ref down. Let's pass the ref down to a wrapper div here or just observe the hero section itself.
        */}
                <div ref={buyBoxRef}>
                    <ProductHero />
                </div>
                <TrustBar />
                <BenefitsSection />
                <HowItWorks />
                <UseCase />
                <ScienceCallout />
                <FAQSection />
                <CrossSell />
            </main>

            <Footer />

            <StickyBuyBar buyBoxRef={buyBoxRef} />
        </div>
    );
}
