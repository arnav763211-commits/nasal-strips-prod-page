import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import ScrollProgressBar from '../shared/ScrollProgressBar';
import Hero from './Hero';
import Features from './Features';
import ScienceSection from './ScienceSection';
import Philosophy from './Philosophy';
import Protocol from './Protocol';
import ProductShowcase from './ProductShowcase';
import SocialProof from './SocialProof';
import FAQ from './FAQ';
import GetStarted from './GetStarted';

export default function HomePage() {
    useEffect(() => {
        // Only set up loader on initial load
        gsap.to(".page-loader", {
            opacity: 0,
            duration: 1.2,
            ease: "power2.inOut",
            onComplete: () => {
                const loader = document.querySelector(".page-loader");
                if (loader) loader.style.display = "none";
            }
        });
    }, []);

    return (
        <>
            <ScrollProgressBar />
            <div className="page-loader fixed inset-0 bg-[#0A0A14] z-[9999] pointer-events-none flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-[#7B61FF]" style={{ animation: 'breath-pulse var(--breath-duration) ease-in-out infinite' }}></div>
            </div>

            <Navbar />
            <Hero />
            <Features />
            <ScienceSection />
            <Philosophy />
            <Protocol />
            <ProductShowcase />
            <SocialProof />
            <FAQ />
            <GetStarted />
            <Footer />
        </>
    );
}
