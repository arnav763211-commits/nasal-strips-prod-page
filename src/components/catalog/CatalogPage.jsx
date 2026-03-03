import { Link } from 'react-router-dom';
import { ArrowRight, Beaker, Leaf, MapPin, MessageCircle } from 'lucide-react';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';

export default function CatalogPage() {
    return (
        <div className="bg-[#0A0A14] min-h-screen flex flex-col font-sora">
            <Navbar />

            <main className="flex-grow pt-[120px] pb-24 px-6 md:px-12 lg:px-20 max-w-[1400px] mx-auto w-full">

                {/* SECTION 1A — Page Header */}
                <header className="mb-12">
                    <p className="font-fira text-[#7B2FFF] text-[0.75rem] uppercase tracking-[0.15em] font-semibold mb-3">
                        // ELEVAIR PRODUCTS
                    </p>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold tracking-tight mb-4">
                        Everything you need to breathe better.
                    </h1>
                    <p className="font-instrument italic text-[rgba(232,230,240,0.6)] text-xl md:text-2xl mb-8 font-light">
                        Two products. One mission. Optimise every breath, every night.
                    </p>
                    <hr className="border-t border-[#2A2A2A]" />
                </header>

                {/* SECTION 1B — Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 mb-16">

                    {/* Card 1 — Premium Nasal Strips */}
                    <div className="bg-[#111118] border border-[#2A2A2A] rounded-[20px] overflow-hidden flex flex-col group hover:border-[#7B2FFF] hover:shadow-[0_0_32px_rgba(123,47,255,0.2)] hover:-translate-y-1 transition-all duration-300">
                        <div className="relative aspect-[4/3] bg-[#18181B] overflow-hidden flex items-center justify-center p-8">
                            <div className="absolute top-4 left-4 z-10 bg-[#C8FF00] text-black font-sora font-bold text-[0.7rem] px-3 py-1.5 rounded-full uppercase tracking-wider">
                                BESTSELLER
                            </div>
                            <img
                                src="https://www.elevair.in/cdn/shop/files/b0223d23-6c7d-4a23-b9df-4e87b65a6fe7.png?v=1767530091&width=1946"
                                alt="Premium Nasal Strips"
                                className="w-full h-full object-contain mix-blend-screen scale-110 group-hover:scale-115 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-6 md:p-8 flex flex-col flex-grow">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Premium Nasal Strips</h2>
                            <p className="text-[rgba(232,230,240,0.6)] text-sm md:text-base mb-6">Open your airway. Breathe harder. Recover faster.</p>

                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-white font-bold text-xl">Rs. 499</span>
                                <span className="text-[rgba(232,230,240,0.4)] line-through text-sm">Rs. 899</span>
                                <span className="bg-[#C8FF00] text-black text-[0.65rem] font-bold px-2 py-0.5 rounded uppercase tracking-wider">SALE</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {['Better Airflow', 'Reduces Snoring', 'Athletic Recovery', 'Drug-Free'].map((benefit, i) => (
                                    <span key={i} className="bg-[#1A1A2A] border border-[#2A2A3A] text-white text-[12px] px-3 py-1.5 rounded-full font-sora">
                                        {benefit}
                                    </span>
                                ))}
                            </div>

                            <Link to="/products/premium-nose-strips" className="mt-auto block w-full bg-[#C8FF00] text-black font-bold h-[52px] rounded-lg flex items-center justify-center gap-2 hover:bg-[#d4ff33] hover:scale-[1.02] transition-all duration-200">
                                Shop Nasal Strips <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Card 2 — Premium Mouth Tape */}
                    <div className="bg-[#111118] border border-[#2A2A2A] rounded-[20px] overflow-hidden flex flex-col group hover:border-[#7B2FFF] hover:shadow-[0_0_32px_rgba(123,47,255,0.2)] hover:-translate-y-1 transition-all duration-300">
                        <div className="relative aspect-[4/3] bg-[#18181B] overflow-hidden flex items-center justify-center p-8">
                            <div className="absolute top-4 left-4 z-10 bg-[#7B2FFF] text-white font-sora font-bold text-[0.7rem] px-3 py-1.5 rounded-full uppercase tracking-wider shadow-[0_0_10px_rgba(123,47,255,0.4)]">
                                NEW
                            </div>
                            <img
                                src="https://www.elevair.in/cdn/shop/files/Gemini_Generated_Image_rt3g9rrt3g9rrt3g_1_83af7d4f-ad86-4f02-a066-30790f49df66.png?v=1767525674&width=1946"
                                alt="Premium Mouth Tape"
                                className="w-full h-full object-contain mix-blend-screen scale-110 group-hover:scale-115 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-6 md:p-8 flex flex-col flex-grow">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Premium Mouth Tape</h2>
                            <p className="text-[rgba(232,230,240,0.6)] text-sm md:text-base mb-6">Seal your lips. Unlock deeper sleep. Wake up restored.</p>

                            <div className="flex items-center gap-3 mb-6">
                                <span className="text-white font-bold text-xl">Rs. 499</span>
                                <span className="text-[rgba(232,230,240,0.4)] line-through text-sm">Rs. 899</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {['Deeper Sleep', 'Stops Dry Mouth', 'Skin⁺ Nutrients', 'Hypoallergenic'].map((benefit, i) => (
                                    <span key={i} className="bg-[#1A1A2A] border border-[#2A2A3A] text-white text-[12px] px-3 py-1.5 rounded-full font-sora">
                                        {benefit}
                                    </span>
                                ))}
                            </div>

                            <Link to="/products/premium-mouth-tape" className="mt-auto block w-full bg-[#C8FF00] text-black font-bold h-[52px] rounded-lg flex items-center justify-center gap-2 hover:bg-[#d4ff33] hover:scale-[1.02] transition-all duration-200">
                                Shop Mouth Tape <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                </div>

                {/* SECTION 1C — Bundle Teaser Banner */}
                <div className="w-full bg-gradient-to-br from-[#0D0D0D] to-[#1A0F2E] border border-[#3A1F6E] rounded-2xl overflow-hidden flex flex-col md:flex-row items-stretch mb-16 shadow-[0_4px_30px_rgba(58,31,110,0.2)]">
                    <div className="p-8 md:p-12 flex-1 flex flex-col justify-center items-start z-10">
                        <p className="font-fira text-[#7B2FFF] text-[0.7rem] uppercase tracking-[0.15em] font-medium mb-3">
                            // THE ELEVAIR STACK
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Better together.
                        </h2>
                        <p className="text-[rgba(232,230,240,0.7)] mb-8 max-w-md leading-relaxed">
                            Use Nasal Strips during the day and Mouth Tape at night for complete nasal breathing, 24/7.
                        </p>
                        <button className="bg-[#7B2FFF] text-white font-bold px-6 h-[48px] rounded-lg flex items-center justify-center gap-2 hover:bg-[#8F4FFF] hover:shadow-[0_0_20px_rgba(123,47,255,0.4)] transition-all duration-300">
                            Build Your Stack <ArrowRight size={18} />
                        </button>
                    </div>
                    {/* Placeholder visual representation for the bundle images */}
                    <div className="md:w-5/12 min-h-[250px] relative overflow-hidden flex items-center justify-center bg-[rgba(0,0,0,0.2)]">
                        {/* Soft purple glow */}
                        <div className="absolute inset-0 bg-[#7B2FFF] opacity-20 blur-[60px] rounded-full scale-150 transform translate-x-1/4"></div>

                        <div className="relative w-full h-full flex items-center justify-center">
                            {/* Mouth tape behind */}
                            <img
                                src="https://www.elevair.in/cdn/shop/files/mouth_tape_upgraded.png?v=1767525674&width=1946"
                                alt="Mouth Tape Bundle"
                                className="absolute right-[10%] w-[55%] object-contain opacity-80 mix-blend-screen scale-[1.15]"
                            />
                            {/* Nose strip in front angled */}
                            <img
                                src="https://www.elevair.in/cdn/shop/files/nasal_strip_upgraded.png?v=1767530091&width=1946"
                                alt="Nasal Strip Bundle"
                                className="absolute left-[10%] w-[60%] object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] z-10 transform -rotate-[15deg] scale-[1.2]"
                            />
                        </div>
                    </div>
                </div>

                {/* SECTION 1D — Why Elevair? (Trust Signals Strip) */}
                <div className="bg-[#111118] border border-[#2A2A2A] rounded-2xl p-6 md:p-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <div className="w-12 h-12 rounded-full bg-[rgba(123,47,255,0.1)] border border-[rgba(123,47,255,0.2)] flex items-center justify-center text-[#7B2FFF]">
                                <Beaker size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold text-sm md:text-base mb-1">Science-Backed</h3>
                                <p className="text-[rgba(232,230,240,0.5)] text-xs md:text-sm">Every product linked to peer-reviewed research</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <div className="w-12 h-12 rounded-full bg-[rgba(123,47,255,0.1)] border border-[rgba(123,47,255,0.2)] flex items-center justify-center text-[#7B2FFF]">
                                <Leaf size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold text-sm md:text-base mb-1">Clean Ingredients</h3>
                                <p className="text-[rgba(232,230,240,0.5)] text-xs md:text-sm">No harmful chemicals. Skin-safe. Latex-free.</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <div className="w-12 h-12 rounded-full bg-[rgba(123,47,255,0.1)] border border-[rgba(123,47,255,0.2)] flex items-center justify-center text-[#7B2FFF]">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold text-sm md:text-base mb-1">Made for India</h3>
                                <p className="text-[rgba(232,230,240,0.5)] text-xs md:text-sm">COD available. Fast shipping nationwide.</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
                            <div className="w-12 h-12 rounded-full bg-[rgba(123,47,255,0.1)] border border-[rgba(123,47,255,0.2)] flex items-center justify-center text-[#7B2FFF]">
                                <MessageCircle size={20} />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold text-sm md:text-base mb-1">Real Support</h3>
                                <p className="text-[rgba(232,230,240,0.5)] text-xs md:text-sm">Quick human support. Not a bot.</p>
                            </div>
                        </div>

                    </div>
                </div>

            </main>

            <Footer />
        </div>
    );
}
