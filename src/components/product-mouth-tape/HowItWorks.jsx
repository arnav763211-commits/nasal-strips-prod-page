import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
    {
        title: "Clean & Dry",
        desc: "Wash your lips and surrounding skin. Dry thoroughly. Oil or moisture will reduce adhesion \u2014 this step is the whole prep.",
        Icon: function CleanAndDry() {
            const dropsRef = useRef([]);
            useEffect(() => {
                if (dropsRef.current.length > 0) {
                    gsap.fromTo(dropsRef.current,
                        { x: 0, opacity: 1 },
                        { x: -5, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power1.in", repeat: -1, repeatDelay: 1.9 }
                    );
                }
            }, []);
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <path d="M12 24 Q24 16, 36 24 Q24 16, 12 24" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                    <path d="M12 24 Q24 32, 36 24" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                    <g ref={el => dropsRef.current[0] = el} transform="translate(14, 18)">
                        <path d="M0 4 Q2 8, 4 4 Q2 0, 0 4 Z" fill="#7B61FF" />
                    </g>
                    <g ref={el => dropsRef.current[1] = el} transform="translate(30, 26)">
                        <path d="M0 4 Q2 8, 4 4 Q2 0, 0 4 Z" fill="#7B61FF" />
                    </g>
                </svg>
            );
        }
    },
    {
        title: "Peel & Prep",
        desc: "Break the protective liner in the center. Peel from the middle outward. The ergonomic shape is designed for your lip contour.",
        Icon: function PeelAndPrep() {
            const leftLinerRef = useRef(null);
            const rightLinerRef = useRef(null);
            useEffect(() => {
                const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.7 });
                tl.to(leftLinerRef.current, { x: -15, opacity: 0, duration: 0.8, ease: "power2.inOut" }, 0);
                tl.to(rightLinerRef.current, { x: 15, opacity: 0, duration: 0.8, ease: "power2.inOut" }, 0);
            }, []);
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <rect x="10" y="16" width="28" height="16" rx="8" stroke="#7B61FF" strokeWidth="2" strokeDasharray="2 2" fill="rgba(123,97,255,0.05)" />
                    <line x1="24" y1="16" x2="24" y2="32" stroke="#7B61FF" strokeWidth="1" strokeDasharray="2 2" />

                    <g ref={leftLinerRef}>
                        <path d="M24 16 L18 16 C13.5 16, 10 19.5, 10 24 C10 28.5, 13.5 32, 18 32 L24 32 Z" fill="#7B61FF" fillOpacity="0.4" stroke="#7B61FF" strokeWidth="1.5" />
                    </g>
                    <g ref={rightLinerRef}>
                        <path d="M24 16 L30 16 C34.5 16, 38 19.5, 38 24 C38 28.5, 34.5 32, 30 32 L24 32 Z" fill="#7B61FF" fillOpacity="0.4" stroke="#7B61FF" strokeWidth="1.5" />
                    </g>
                </svg>
            );
        }
    },
    {
        title: "Align & Apply",
        desc: "Fold lips slightly inward. Keep your mouth relaxed and closed. Position the tape centered across your lips.",
        Icon: function AlignAndApply() {
            const tapeRef = useRef(null);
            const crosshairsRef = useRef([]);
            useEffect(() => {
                const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
                tl.fromTo(tapeRef.current, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" });
                tl.fromTo(crosshairsRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.1, transformOrigin: 'center' }, "+=0.1");
            }, []);
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <path d="M8 24 Q24 16, 40 24 Q24 16, 8 24" stroke="rgba(123,97,255,0.4)" strokeWidth="2" strokeLinecap="round" />
                    <path d="M8 24 Q24 32, 40 24" stroke="rgba(123,97,255,0.4)" strokeWidth="2" strokeLinecap="round" />

                    <g ref={tapeRef}>
                        <rect x="14" y="18" width="20" height="12" rx="6" fill="#7B61FF" fillOpacity="0.2" stroke="#7B61FF" strokeWidth="1.5" />
                    </g>

                    <path ref={el => crosshairsRef.current[0] = el} d="M21 24 L27 24 M24 21 L24 27" stroke="#C8FF00" strokeWidth="1.5" />
                </svg>
            );
        }
    },
    {
        title: "Seal & Sleep",
        desc: "Press gently across the tape. Smooth from center outward. That's it. Let SKIN\u207a do its work while you sleep.",
        Icon: function SealAndSleep() {
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <style dangerouslySetInnerHTML={{
                        __html: `
                        @keyframes breathingGlow {
                            0% { opacity: 0.3; transform: scale(0.8); }
                            50% { opacity: 0.8; transform: scale(1.1); }
                            100% { opacity: 0.3; transform: scale(0.8); }
                        }
                        @keyframes moonFloat {
                            0%, 100% { transform: translateY(0); }
                            50% { transform: translateY(-3px); }
                        }
                        .orb-glow { animation: breathingGlow 4s ease-in-out infinite; transform-origin: center; }
                        .moon-icon { animation: moonFloat 3s ease-in-out infinite; }
                        `
                    }} />
                    <circle cx="24" cy="24" r="16" fill="rgba(123,97,255,0.15)" className="orb-glow" />
                    <path d="M12 24 Q24 20, 36 24" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                    <path d="M12 24 Q24 28, 36 24" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                    <rect x="18" y="20" width="12" height="8" rx="4" fill="rgba(123,97,255,0.4)" stroke="#7B61FF" strokeWidth="1.5" />

                    <path d="M38 12 A4 4 0 1 1 34 8 A3 3 0 1 0 38 12 Z" fill="#C8FF00" className="moon-icon" />
                </svg>
            );
        }
    }
];

export default function HowItWorks() {
    const sectionRef = useRef(null);
    const lineRef = useRef(null);
    const nodesRef = useRef([]);
    const containerRef = useRef(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!isMobile && lineRef.current) {
                const len = lineRef.current.getTotalLength();
                gsap.set(lineRef.current, { strokeDasharray: len, strokeDashoffset: len });

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                        end: "top 20%",
                        scrub: 1,
                    }
                });

                tl.to(lineRef.current, { strokeDashoffset: 0, ease: "none" });

                // Fade in nodes as line progresses
                nodesRef.current.forEach((node, i) => {
                    tl.to(node, { opacity: 1, y: 0, duration: 0.1 }, i * 0.25);
                });
            } else if (isMobile) {
                gsap.fromTo(nodesRef.current,
                    { opacity: 0, x: -20 },
                    {
                        opacity: 1, x: 0, duration: 0.6, stagger: 0.2, ease: "power2.out",
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 80%"
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, [isMobile]);

    return (
        <section ref={sectionRef} className="py-24 md:py-32 bg-[#18181B] relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto px-6 w-full flex flex-col items-center relative z-10">

                <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3.2rem)] text-[#E8E6F0] tracking-[-0.02em] leading-[1.1] mb-4 text-center">
                    On in seconds. Working all night.
                </h2>
                <p className="font-fira text-[#7B61FF] text-[0.8rem] md:text-[0.9rem] mb-20 text-center tracking-[0.05em] uppercase">
                    // four steps. zero disruption to your sleep ritual.
                </p>

                <div ref={containerRef} className="w-full relative">
                    {!isMobile && (
                        <svg className="absolute top-[32px] left-[10%] w-[80%] h-[4px] z-0" preserveAspectRatio="none">
                            <line
                                ref={lineRef}
                                x1="0" y1="2" x2="100%" y2="2"
                                stroke="#7B61FF"
                                strokeWidth="2"
                                strokeDasharray="6 6"
                                strokeLinecap="round"
                            />
                        </svg>
                    )}

                    <div className={`flex ${isMobile ? 'flex-col gap-10' : 'justify-between'} w-full relative z-10`}>
                        {STEPS.map((step, i) => {
                            const Icon = step.Icon;
                            return (
                                <div
                                    key={i}
                                    ref={el => nodesRef.current[i] = el}
                                    className={`flex ${isMobile ? 'flex-row items-start gap-4' : 'flex-col items-center text-center w-[22%]'} opacity-0 translate-y-4`}
                                    style={{ opacity: isMobile ? 0 : 0.2 }} // On desktop start slightly visible
                                >
                                    <div className="w-[64px] h-[64px] bg-[#0A0A14] border-2 border-[rgba(123,97,255,0.3)] rounded-full flex items-center justify-center mb-6 flex-shrink-0 relative shadow-[0_0_15px_rgba(123,97,255,0.15)]">
                                        <div className="absolute -top-2 -right-2 w-[24px] h-[24px] bg-[#7B61FF] text-[#E8E6F0] font-fira text-[0.7rem] font-bold rounded-full flex items-center justify-center">
                                            {i + 1}
                                        </div>
                                        <Icon />
                                    </div>

                                    <div className={`flex flex-col ${isMobile ? 'mt-2' : ''}`}>
                                        <h3 className="font-sora font-bold text-[1.2rem] text-[#E8E6F0] mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="font-sora font-normal text-[0.88rem] text-[rgba(232,230,240,0.6)] leading-[1.6]">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}
