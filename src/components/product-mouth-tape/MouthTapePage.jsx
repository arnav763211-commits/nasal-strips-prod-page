import { useEffect } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import ScrollProgressBar from '../shared/ScrollProgressBar';
import ProductHero from './ProductHero';
import TrustBar from './TrustBar';
import BenefitsSection from './BenefitsSection';
import SkinNutrientsSection from './SkinNutrientsSection';
import IsItForYou from './IsItForYou';
import ResearchSection from './ResearchSection';
import HowItWorks from './HowItWorks';
import FAQSection from './FAQSection';
import CrossSell from './CrossSell';
import StickyBuyBar from './StickyBuyBar';

export default function MouthTapePage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-[#0A0A14] min-h-screen font-body text-white selection:bg-[#7B61FF] selection:text-white">
            <ScrollProgressBar />
            <Navbar />

            <main>
                <div id="mouth-tape-hero">
                    <ProductHero />
                </div>
                <TrustBar />
                <BenefitsSection />
                <SkinNutrientsSection />
                <IsItForYou />
                <ResearchSection />
                <HowItWorks />
                <FAQSection />
                <CrossSell />
            </main>

            <Footer />
            <StickyBuyBar />
        </div>
    );
}
