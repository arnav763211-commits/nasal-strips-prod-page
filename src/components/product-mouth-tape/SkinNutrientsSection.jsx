import { Hexagon, Sun, Leaf, Sparkles } from 'lucide-react';

export default function SkinNutrientsSection() {
    const INGREDIENTS = [
        { label: "Aloe Vera", Icon: Leaf, pos: "md:top-[120px] md:left-[50px]" },
        { label: "Collagen", Icon: Sparkles, pos: "md:top-[0px] md:left-[250px]" },
        { label: "CoQ10", Icon: Hexagon, pos: "md:top-[120px] md:right-[50px]" },
        { label: "Vitamin E", Icon: Sun, pos: "md:bottom-[80px] md:right-[50px]" },
        { label: "Biotin (B7)", Icon: Hexagon, pos: "md:bottom-[80px] md:left-[50px]" },
    ];

    return (
        <section className="py-24 md:py-32 bg-[#0A0A14] overflow-hidden relative">
            <div className="max-w-[1200px] mx-auto px-6 relative z-10 w-full flex flex-col items-center">
                <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3rem)] text-[#E8E6F0] tracking-[-0.02em] leading-[1.1] mb-4 text-center">
                    Infused with SKIN<sup className="text-[#7B2FFF]">+</sup>
                </h2>
                <p className="font-instrument italic text-[1.2rem] md:text-[1.5rem] text-[rgba(232,230,240,0.6)] mb-20 text-center">
                    "While you sleep, your skin recovers too."
                </p>

                {/* Diagram Container */}
                <div className="relative w-full max-w-[600px] md:h-[500px] flex flex-col md:block items-center justify-center gap-4">

                    {/* Center Hub (Desktop Only visually) */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[100px] h-[100px] rounded-full border-2 border-[#FF6B35] bg-[#1A1A1A] items-center justify-center shadow-[0_0_20px_rgba(255,107,53,0.3)] flex-shrink-0">
                        <span className="font-sora font-bold text-[#E8E6F0] text-[1.1rem]">SKIN<sup className="text-[#FF6B35]">+</sup></span>
                    </div>

                    {/* Desktop Dashed Lines SVG */}
                    <div className="hidden md:block absolute inset-0 pointer-events-none z-0">
                        <svg className="w-full h-full" viewBox="0 0 600 500">
                            {/* Lines from center (300, 250) to the satellites */}
                            <line x1="300" y1="250" x2="300" y2="50" stroke="#3A2A5A" strokeWidth="2" strokeDasharray="6 6" /> {/* Top: Collagen */}
                            <line x1="300" y1="250" x2="500" y2="170" stroke="#3A2A5A" strokeWidth="2" strokeDasharray="6 6" /> {/* Top Right: CoQ10 */}
                            <line x1="300" y1="250" x2="500" y2="370" stroke="#3A2A5A" strokeWidth="2" strokeDasharray="6 6" /> {/* Bottom Right: Vit E */}
                            <line x1="300" y1="250" x2="100" y2="370" stroke="#3A2A5A" strokeWidth="2" strokeDasharray="6 6" /> {/* Bottom Left: Biotin */}
                            <line x1="300" y1="250" x2="100" y2="170" stroke="#3A2A5A" strokeWidth="2" strokeDasharray="6 6" /> {/* Top Left: Aloe */}
                        </svg>
                    </div>

                    {/* Mobile Center Hub Equivalent (Visible on Mobile) */}
                    <div className="md:hidden flex w-full max-w-[300px] p-4 rounded-full border-2 border-[#FF6B35] bg-[#1A1A1A] items-center justify-center shadow-[0_0_20px_rgba(255,107,53,0.3)] mb-4">
                        <span className="font-sora font-bold text-[#E8E6F0] text-[1.2rem]">SKIN<sup className="text-[#FF6B35]">+</sup> Core Formula</span>
                    </div>

                    {/* Nodes Container */}
                    {INGREDIENTS.map((ing, i) => {
                        const Icon = ing.Icon;
                        return (
                            <div
                                key={i}
                                className={`
                                    flex flex-col md:flex-col items-center justify-center bg-[#1E1E2A] border border-[#2A2A3A] rounded-full 
                                    w-full max-w-[300px] py-4 md:py-0 md:w-[100px] md:h-[100px] flex-shrink-0 z-10
                                    ${ing.pos} md:absolute
                                `}
                            >
                                <div className="flex flex-row md:flex-col items-center gap-3 md:gap-1">
                                    <Icon size={24} className="text-[#7B2FFF]" strokeWidth={1.5} />
                                    <span className="font-sora font-semibold text-[0.8rem] md:text-[0.65rem] text-white text-center">{ing.label}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-16 text-center w-full">
                    <p className="font-fira text-[0.7rem] text-[rgba(232,230,240,0.5)] tracking-widest uppercase mb-0">
                        // NYLON 88% + SPANDEX 12% &middot; MEDICAL GRADE ADHESIVE &middot; DERMATOLOGICALLY TESTED
                    </p>
                </div>
            </div>
        </section>
    );
}
