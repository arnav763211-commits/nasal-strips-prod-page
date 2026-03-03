import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../../components/shared/Navbar';
import Footer from '../../components/shared/Footer';
import { faqData, faqFilters } from '../../utils/faqData';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

export default function FAQPage() {
    const [filter, setFilter] = useState('All');
    const [openId, setOpenId] = useState(null);
    const location = useLocation();

    // Initial render animation
    useEffect(() => {
        gsap.fromTo(
            ".faq-hero-element",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
        );
    }, []);

    // Filter reset animation
    useEffect(() => {
        gsap.fromTo(
            ".faq-card",
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: "power2.out", overwrite: true }
        );
    }, [filter]);

    // Setup hash logic
    useEffect(() => {
        if (location.hash) {
            const idToOpen = location.hash.substring(1);
            setOpenId(idToOpen);

            setTimeout(() => {
                const element = document.getElementById(idToOpen);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    element.classList.add('flash-glow');
                    setTimeout(() => element.classList.remove('flash-glow'), 1500);
                }
            }, 300);
        }
    }, [location.hash]);

    const filteredFAQs = faqData.filter(faq => {
        if (filter === 'All') return true;
        return faq.category === filter;
    });

    const toggleOpen = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="bg-[#0A0A14] min-h-screen flex flex-col pt-32 text-white font-sora selection:bg-[#7B2FFF] selection:text-white">
            <Navbar />

            <main className="flex-grow">
                {/* Hero Section */}
                <section className="px-6 md:px-20 pt-16 pb-12 text-center max-w-4xl mx-auto">
                    <p className="faq-hero-element font-instrument text-[#8F93A2] tracking-widest text-sm md:text-md mb-6 uppercase">
                        // SUPPORT · ANSWERS · GUIDANCE
                    </p>
                    <h1 className="faq-hero-element text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
                        Got Questions?
                    </h1>
                    <p className="faq-hero-element font-instrument italic text-[#8F93A2] text-xl md:text-2xl mb-12">
                        "Everything you need to know about breathing better."
                    </p>

                    <div className="faq-hero-element flex flex-wrap justify-center gap-4">
                        {faqFilters.map(tag => (
                            <button
                                key={tag}
                                onClick={() => setFilter(tag)}
                                className={`px-6 md:px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 border ${filter === tag
                                        ? 'bg-[#7B2FFF] border-[#7B2FFF] text-white shadow-[0_0_20px_rgba(123,47,255,0.4)]'
                                        : 'bg-[#0F1520] border-[#2A2E3B] text-[#8F93A2] hover:border-[#7B2FFF] hover:text-white'
                                    }`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </section>

                {/* FAQ Grid */}
                <section className="px-6 md:px-20 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto items-start min-h-[500px]">
                        {filteredFAQs.map(faq => {
                            const isNeonAccent = ["Nasal Strips", "Usage & Care"].includes(faq.category);
                            const topBorderColor = isNeonAccent ? '#C8FF00' : '#7B2FFF';
                            const tagStyle = isNeonAccent ? 'bg-[#C8FF00] text-black' : 'bg-[#7B2FFF] text-white';
                            const isOpen = openId === faq.id;

                            return (
                                <div
                                    key={faq.id}
                                    id={faq.id}
                                    onClick={() => toggleOpen(faq.id)}
                                    className={`faq-card group bg-[#111128] rounded-2xl p-8 flex flex-col border-[1px] border-[#1A1E29] border-t-[3px] transition-all duration-500 ease-out transform cursor-pointer hover:-translate-y-1 hover:border-[#2A2E3B] ${isNeonAccent ? 'hover:border-t-[#C8FF00]' : 'hover:border-t-[#7B2FFF]'
                                        }`}
                                    style={{ borderTopColor: topBorderColor }}
                                >
                                    <div className="flex justify-between items-start mb-6 gap-4">
                                        <span className={`text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-full tracking-wider whitespace-nowrap ${tagStyle}`}>
                                            {faq.category}
                                        </span>
                                        <svg
                                            className={`w-5 h-5 text-[#8F93A2] transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                            fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>

                                    <h3 className="text-[17px] font-bold text-white leading-relaxed">
                                        {faq.question}
                                    </h3>

                                    {/* Using closed state truncation logic via standard rendering */}
                                    {!isOpen && (
                                        <p className="text-sm text-[#8F93A2] leading-relaxed mt-2 line-clamp-1">
                                            {faq.answer}
                                        </p>
                                    )}

                                    {/* Open State wrapper via custom class rendering */}
                                    <div className={`faq-answer text-sm text-[#8F93A2] leading-relaxed ${isOpen ? 'open' : ''}`}>
                                        {faq.answer}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
