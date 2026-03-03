import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';

gsap.registerPlugin(ScrollTrigger);

const studies = [
    {
        id: 'ns-1',
        category: 'NASAL STRIPS',
        source: 'Journal of Clinical Sleep Medicine',
        title: 'Nasal Strips Improve Nocturnal Breathing in Habitual Snorers',
        body: 'Research demonstrated that external nasal dilator strips significantly reduced snoring frequency and improved nasal airflow resistance during sleep in habitual snorers.',
        link: 'https://jcsm.aasm.org/'
    },
    {
        id: 'ns-2',
        category: 'NASAL STRIPS',
        source: 'PMC / NIH',
        title: 'External Nasal Dilators Reduce Work of Breathing During Exercise',
        body: 'Athletes using nasal dilator strips showed measurably reduced breathing effort and improved perceived exertion during moderate-to-high intensity exercise.',
        link: 'https://pubmed.ncbi.nlm.nih.gov/'
    },
    {
        id: 'ns-3',
        category: 'NASAL STRIPS',
        source: 'Respirology Journal',
        title: 'Nasal Breathing Enhances Nitric Oxide Delivery to the Lungs',
        body: 'Nasal breathing produces nitric oxide in the sinuses, a vasodilator that improves oxygen absorption in the lungs — an effect that oral breathing entirely bypasses.',
        link: 'https://pubmed.ncbi.nlm.nih.gov/'
    },
    {
        id: 'ns-4',
        category: 'NASAL STRIPS',
        source: 'Sports Medicine Journal',
        title: 'Nasal Dilators Improve Athletic Recovery Metrics',
        body: 'Post-exercise recovery markers including heart rate normalisation and perceived recovery scores improved in subjects using external nasal dilators during recovery periods.',
        link: 'https://pubmed.ncbi.nlm.nih.gov/'
    },
    {
        id: 'mt-1',
        category: 'MOUTH TAPE',
        source: 'PMC / NIH',
        title: 'Mouth Taping Reduces AHI and Snoring Index by ~47%',
        body: 'A peer-reviewed clinical study found that mouth taping during sleep significantly reduced both the Apnea-Hypopnea Index and snoring index in individuals with mild obstructive sleep apnea.',
        link: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9498537/'
    },
    {
        id: 'mt-2',
        category: 'MOUTH TAPE',
        source: 'Sleep Foundation',
        title: 'Nasal Breathing as the Physiological Norm During Sleep',
        body: 'Mouth taping supports nasal breathing, which filters, warms, and humidifies incoming air — improving oxygen uptake and supporting healthy blood pressure regulation overnight.',
        link: 'https://www.sleepfoundation.org/snoring/mouth-taping-for-sleep'
    },
    {
        id: 'mt-3',
        category: 'MOUTH TAPE',
        source: 'Loma Linda University',
        title: 'Mouth Tape as a Gentle Reminder for Nasal Breathing',
        body: 'Sleep specialists found that mouth tape serves as a low-intervention nightly prompt to breathe nasally, with potential to meaningfully reduce snoring in habitual mouth breathers.',
        link: 'https://news.llu.edu/health-wellness/do-sleep-experts-support-mouth-taping'
    }
];

export default function SciencePage() {
    const [filter, setFilter] = useState('All Studies');

    useEffect(() => {
        // Initial reveal animation
        gsap.fromTo(
            ".science-hero-element",
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
        );
    }, []);

    useEffect(() => {
        // Reveal cards when filter changes
        gsap.fromTo(
            ".study-card",
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.5, stagger: 0.05, ease: "power2.out", overwrite: true }
        );
    }, [filter]);

    const filteredStudies = studies.filter(study => {
        if (filter === 'All Studies') return true;
        if (filter === 'Nasal Strips') return study.category === 'NASAL STRIPS';
        if (filter === 'Mouth Tape') return study.category === 'MOUTH TAPE';
        return true;
    });

    return (
        <div className="bg-[#0A0A14] min-h-screen flex flex-col pt-32 text-white font-sora selection:bg-[#7B2FFF] selection:text-white">
            <Navbar />

            <main className="flex-grow">
                {/* SECTION 2A — Hero */}
                <section className="px-6 md:px-20 pt-16 pb-12 text-center max-w-4xl mx-auto">
                    <p className="science-hero-element font-instrument text-[#8F93A2] tracking-widest text-sm md:text-md mb-6 uppercase">
            // PEER-REVIEWED RESEARCH · NASAL BREATHING & MOUTH TAPING
                    </p>
                    <h1 className="science-hero-element text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
                        The science backs it.
                    </h1>
                    <p className="science-hero-element font-instrument italic text-[#8F93A2] text-xl md:text-2xl mb-12">
                        "We're not making health claims. We're citing the researchers who did."
                    </p>

                    <div className="science-hero-element flex flex-wrap justify-center gap-4">
                        {['All Studies', 'Nasal Strips', 'Mouth Tape'].map(tag => (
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

                {/* SECTION 2B — Research Cards Grid */}
                <section className="px-6 md:px-20 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto min-h-[500px] items-stretch">
                        {filteredStudies.map(study => {
                            const isNasalStrip = study.category === 'NASAL STRIPS';
                            const topBorderColor = isNasalStrip ? '#C8FF00' : '#7B2FFF';
                            const shadowHover = isNasalStrip ? 'hover:shadow-[0_0_30px_rgba(200,255,0,0.15)] hover:border-t-[#C8FF00]' : 'hover:shadow-[0_0_30px_rgba(123,47,255,0.15)] hover:border-t-[#7B2FFF]';
                            const tagColor = isNasalStrip ? 'bg-[#C8FF00] text-black' : 'bg-[#7B2FFF] text-white';
                            const glowHover = isNasalStrip ? 'group-hover:text-[#C8FF00]' : 'group-hover:text-[#7B2FFF]';

                            return (
                                <div
                                    key={study.id}
                                    className={`study-card group bg-[#0F1520] rounded-2xl p-8 flex flex-col border-t-[3px] transition-all duration-500 ease-out transform hover:-translate-y-2 ${shadowHover}`}
                                    style={{ borderTopColor: topBorderColor, borderLeft: '1px solid #1A1E29', borderRight: '1px solid #1A1E29', borderBottom: '1px solid #1A1E29' }}
                                >
                                    <div className="flex justify-between items-start mb-8 gap-4">
                                        <span className={`text-[10px] md:text-xs font-bold px-3 py-1.5 rounded-full tracking-wider whitespace-nowrap ${tagColor}`}>
                                            {study.category}
                                        </span>
                                        <span className="text-[11px] font-mono text-[#8F93A2] text-right leading-relaxed flex-shrink">
                                            {study.source}
                                        </span>
                                    </div>

                                    <h3 className={`text-[17px] font-bold text-white mb-4 leading-relaxed transition-colors duration-300 ${glowHover}`}>
                                        {study.title}
                                    </h3>

                                    <p className="text-sm text-[#8F93A2] leading-relaxed mb-8 flex-grow">
                                        {study.body}
                                    </p>

                                    <a
                                        href={study.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-auto inline-flex items-center text-sm font-bold text-[#7B2FFF] w-max group/link relative"
                                    >
                                        <span className="relative z-10 transition-colors group-hover/link:text-white">Read Study</span>
                                        <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#7B2FFF] transform origin-right scale-x-0 transition-transform duration-300 ease-out group-hover/link:scale-x-100 group-hover/link:origin-left"></span>
                                        <svg className="w-4 h-4 ml-2 transform group-hover/link:translate-x-2 transition-transform duration-300 group-hover/link:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </a>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* SECTION 2C — Explainer: Why Nasal Breathing Matters */}
                <section className="px-6 md:px-20 py-24 md:py-32 bg-[#0A0A14] overflow-hidden">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
                        {/* Left Box: Text */}
                        <div className="md:pr-10">
                            <p className="font-instrument text-[#8F93A2] tracking-widest text-sm mb-6 uppercase">
                // THE BIOLOGY
                            </p>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-[1.15] tracking-tight">
                                Your nose is a precision instrument. <span className="text-[#8F93A2]">Your mouth is a backup.</span>
                            </h2>
                            <div className="space-y-6 text-[#8F93A2] text-lg lg:text-xl leading-relaxed font-instrument">
                                <p>
                                    Nasal breathing utilizes the complex structures of the nasal cavity to prepare air for the lungs. One of the most significant benefits is the production of Nitric Oxide (NO₂) in the paranasal sinuses. This vasodilator helps expand blood vessels, improving oxygen absorption systemically.
                                </p>
                                <p>
                                    Furthermore, the nasal passages act as a sophisticated HVAC system. Microscopic cilia and mucus membranes filter out airborne particles, pathogens, and allergens, while simultaneously warming and humidifying the air to match core body temperature and moisture levels before it reaches delicate lung tissue.
                                </p>
                                <p className="text-white font-medium">
                                    Finally, nasal breathing naturally engages the diaphragm, signaling the parasympathetic nervous system (rest and digest) rather than the sympathetic nervous system (fight or flight) which is often triggered by shallow, oral breathing.
                                </p>
                            </div>
                        </div>

                        {/* Right Box: CSS Animated Infographic */}
                        <div className="relative border border-[#1A1E29] rounded-[2rem] p-8 md:p-12 bg-[#0F1520] h-[550px] md:h-[650px] flex justify-center items-center shadow-2xl group/diagram">
                            {/* Subtle pulsing background effect */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#7B2FFF]/10 via-transparent to-transparent opacity-50 group-hover/diagram:opacity-100 transition-opacity duration-700"></div>

                            <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">

                                {/* Flow particles container */}
                                <style dangerouslySetInnerHTML={{
                                    __html: `
                  @keyframes particleFlow {
                    0% { top: 0%; opacity: 0; scale: 0.5; }
                    10% { opacity: 1; scale: 1; }
                    90% { opacity: 1; scale: 1; }
                    100% { top: 100%; opacity: 0; scale: 0.5; }
                  }
                  .particle-custom {
                    animation: particleFlow 4s infinite linear;
                  }
                  .p2 { animation-delay: 1.33s; }
                  .p3 { animation-delay: 2.66s; }
                `}} />

                                {/* Central Dashed Line */}
                                <div className="absolute top-12 bottom-12 left-1/2 transform -translate-x-1/2 w-[2px] border-l-2 border-dashed border-[#7B2FFF]/30"></div>

                                <div className="absolute top-12 bottom-12 left-1/2 transform -translate-x-1/2 z-20 w-10 flex justify-center pointer-events-none">
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#C8FF00] particle-custom absolute shadow-[0_0_15px_#C8FF00]"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#C8FF00] particle-custom p2 absolute shadow-[0_0_15px_#C8FF00]"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#C8FF00] particle-custom p3 absolute shadow-[0_0_15px_#C8FF00]"></div>
                                </div>

                                {/* Nodes Container */}
                                <div className="h-full w-full py-12 flex flex-col justify-between relative z-30">

                                    {/* Callout 1 */}
                                    <div className="flex items-center justify-center w-full group">
                                        <div className="w-1/2 flex justify-end pr-6 md:pr-10">
                                            <p className="text-[#8F93A2] font-mono text-xs md:text-sm tracking-widest group-hover:text-white transition-colors duration-300">FILTERS PARTICLES</p>
                                        </div>
                                        <div className="w-6 h-6 rounded-full bg-[#0F1520] border-2 border-[#7B2FFF] flex items-center justify-center z-10 group-hover:bg-[#7B2FFF] group-hover:scale-125 group-hover:shadow-[0_0_20px_rgba(123,47,255,0.6)] transition-all duration-300">
                                            <div className="w-2 h-2 rounded-full bg-[#7B2FFF] group-hover:bg-white transition-colors"></div>
                                        </div>
                                        <div className="w-1/2 pl-6 md:pl-10"></div>
                                    </div>

                                    {/* Callout 2 */}
                                    <div className="flex items-center justify-center w-full group">
                                        <div className="w-1/2 pr-6 md:pr-10"></div>
                                        <div className="w-6 h-6 rounded-full bg-[#0F1520] border-2 border-[#7B2FFF] flex items-center justify-center z-10 group-hover:bg-[#7B2FFF] group-hover:scale-125 group-hover:shadow-[0_0_20px_rgba(123,47,255,0.6)] transition-all duration-300">
                                            <div className="w-2 h-2 rounded-full bg-[#7B2FFF] group-hover:bg-white transition-colors"></div>
                                        </div>
                                        <div className="w-1/2 flex justify-start pl-6 md:pl-10">
                                            <p className="text-[#8F93A2] font-mono text-xs md:text-sm tracking-widest group-hover:text-white transition-colors duration-300">PRODUCES NO₂</p>
                                        </div>
                                    </div>

                                    {/* Callout 3 */}
                                    <div className="flex items-center justify-center w-full group">
                                        <div className="w-1/2 flex justify-end pr-6 md:pr-10">
                                            <p className="text-[#8F93A2] font-mono text-xs md:text-sm tracking-widest group-hover:text-white transition-colors duration-300">REGULATES HUMIDITY</p>
                                        </div>
                                        <div className="w-6 h-6 rounded-full bg-[#0F1520] border-2 border-[#7B2FFF] flex items-center justify-center z-10 group-hover:bg-[#7B2FFF] group-hover:scale-125 group-hover:shadow-[0_0_20px_rgba(123,47,255,0.6)] transition-all duration-300">
                                            <div className="w-2 h-2 rounded-full bg-[#7B2FFF] group-hover:bg-white transition-colors"></div>
                                        </div>
                                        <div className="w-1/2 pl-6 md:pl-10"></div>
                                    </div>

                                    {/* Callout 4 */}
                                    <div className="flex items-center justify-center w-full group">
                                        <div className="w-1/2 pr-6 md:pr-10"></div>
                                        <div className="w-6 h-6 rounded-full bg-[#0F1520] border-2 border-[#7B2FFF] flex items-center justify-center z-10 group-hover:bg-[#7B2FFF] group-hover:scale-125 group-hover:shadow-[0_0_20px_rgba(123,47,255,0.6)] transition-all duration-300">
                                            <div className="w-2 h-2 rounded-full bg-[#7B2FFF] group-hover:bg-white transition-colors"></div>
                                        </div>
                                        <div className="w-1/2 flex justify-start pl-6 md:pl-10">
                                            <p className="text-[#8F93A2] font-mono text-xs md:text-sm tracking-widest group-hover:text-[#C8FF00] font-bold transition-colors duration-300">CALMS NERVOUS SYSTEM</p>
                                        </div>
                                    </div>

                                </div>

                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 2D — Disclaimer + CTA */}
                <section className="px-6 md:px-20 py-24 text-center border-t border-[#1A1E29] bg-[#0A0A14]">
                    <div className="max-w-4xl mx-auto">
                        <p className="font-mono text-[11px] md:text-xs text-[#555A6B] uppercase tracking-widest mb-12 leading-loose">
              // Studies are linked for reference only. Elevair does not make medical claims.<br className="hidden md:block" /> Always consult a qualified healthcare professional.
                        </p>

                        <Link
                            to="/catalog"
                            className="inline-flex items-center justify-center px-12 py-5 bg-[#C8FF00] text-black font-bold rounded-full text-lg hover:bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(200,255,0,0.3)]"
                        >
                            Shop the Science
                            <svg className="w-5 h-5 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </Link>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
