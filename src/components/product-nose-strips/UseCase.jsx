import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';

export default function UseCase() {
    const panelRefA = useRef(null);
    const panelRefB = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax Backgrounds
            gsap.to(".bg-parallax-a", {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: panelRefA.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
            gsap.to(".bg-parallax-b", {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: panelRefB.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });

            // Equaliser animation (Day)
            gsap.utils.toArray('.eq-bar').forEach(bar => {
                const dur = 0.4 + Math.random() * 0.4;
                gsap.to(bar, {
                    scaleY: () => 0.3 + Math.random() * 0.7,
                    duration: dur,
                    repeat: -1,
                    yoyo: true,
                    ease: "power1.inOut",
                    transformOrigin: "bottom center"
                });
            });

            // Sine wave animation (Night)
            gsap.to(".sine-wave", {
                strokeDashoffset: -200,
                duration: 3,
                repeat: -1,
                ease: "none"
            });

        });

        return () => ctx.revert();
    }, []);

    return (
        <section className="w-full flex flex-col">
            {/* PANEL A — DAY TIME */}
            <div ref={panelRefA} className="relative min-h-[70vh] w-full overflow-hidden flex items-end">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=1800&q=80"
                        alt="Athlete sprinting"
                        className="bg-parallax-a w-full h-[120%] object-cover object-top absolute top-[-10%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A14] via-[rgba(10,10,20,0.5)] to-transparent mix-blend-multiply"></div>
                </div>

                <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 py-16 lg:px-12">
                    <div className="max-w-[800px] flex flex-col gap-4">
                        <span className="font-fira text-[0.75rem] text-[#7B61FF] tracking-[0.12em] uppercase">
              // DAYTIME PROTOCOL
                        </span>
                        <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3.5rem)] text-[#E8E6F0] leading-[1.1] tracking-[-0.02em]">
                            Stay sharp. Stay strong.
                        </h2>
                        <p className="font-serif italic text-2xl md:text-3xl text-[#E8E6F0]/70 mb-4">
                            "Apply 30 minutes before you start — the longer before you sweat, the stronger the bond."
                        </p>

                        <ul className="flex flex-col gap-3 font-sora text-base text-[#E8E6F0]/80">
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Boost endurance through every interval</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Improve airflow efficiency during peak output</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Enhance focus — nasal breathing activates the diaphragm</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Optimise performance without changing your training</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Animated SVG Accent */}
                <div className="absolute bottom-12 right-12 z-10 hidden md:block">
                    <svg width="100" height="60" viewBox="0 0 100 60" fill="none">
                        {[...Array(8)].map((_, i) => (
                            <rect key={i} className="eq-bar" x={i * 12 + 10} y="10" width="4" height="40" rx="2" fill="rgba(123,97,255,0.3)" />
                        ))}
                    </svg>
                </div>
            </div>

            {/* PANEL B — NIGHT TIME */}
            <div ref={panelRefB} className="relative min-h-[70vh] w-full overflow-hidden flex items-end">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1531353826977-0941b4779a1c?w=1800&q=80"
                        alt="Person sleeping"
                        className="bg-parallax-b w-full h-[120%] object-cover object-center absolute top-[-10%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A14] via-[rgba(10,10,20,0.6)] to-transparent mix-blend-multiply"></div>
                </div>

                <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 py-16 lg:px-12">
                    <div className="max-w-[800px] flex flex-col gap-4">
                        <span className="font-fira text-[0.75rem] text-[#7B61FF] tracking-[0.12em] uppercase">
              // NIGHTTIME PROTOCOL
                        </span>
                        <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3.5rem)] text-[#E8E6F0] leading-[1.1] tracking-[-0.02em]">
                            Sleep like a champion.
                        </h2>
                        <p className="font-serif italic text-2xl md:text-3xl text-[#E8E6F0]/70 mb-4">
                            "You spend 1/3 of your life sleeping. Why not sleep better than your opponent?"
                        </p>

                        <ul className="flex flex-col gap-3 font-sora text-base text-[#E8E6F0]/80">
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Support recovery while you sleep</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Wake up refreshed — not fatigued</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Keep airflow consistent through every sleep cycle</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <ChevronRight size={20} className="text-[#7B61FF] mt-0.5 shrink-0" />
                                <span>Be ready for peak performance tomorrow</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Animated SVG Accent */}
                <div className="absolute bottom-12 right-12 z-10 hidden md:block">
                    <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
                        <path
                            className="sine-wave"
                            d="M0 30 Q15 10 30 30 T60 30 T90 30 T120 30"
                            stroke="rgba(123,97,255,0.35)"
                            strokeWidth="3"
                            strokeLinecap="round"
                            fill="none"
                            style={{ strokeDasharray: "200", strokeDashoffset: "0" }}
                        />
                    </svg>
                </div>
            </div>
        </section>
    );
}
