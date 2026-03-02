import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BENEFITS = [
    {
        title: "Deeper Sleep",
        desc: "Nasal breathing activates the parasympathetic nervous system, slowing your heart rate and dropping cortisol. You don't just sleep longer \u2014 you sleep deeper.",
        Icon: function SleepWaves({ isHovered }) {
            const wavesRef = useRef([]);
            useEffect(() => {
                if (wavesRef.current.length > 0) {
                    gsap.to(wavesRef.current, {
                        scaleX: 1,
                        opacity: 0.3,
                        duration: 2.4,
                        repeat: -1,
                        stagger: 0.6,
                        ease: "power2.inOut",
                        keyframes: [
                            { scaleX: 0.6, opacity: 0.3, duration: 0 },
                            { scaleX: 1, opacity: 1, duration: 1.2 },
                            { scaleX: 0.6, opacity: 0.3, duration: 1.2 }
                        ]
                    });
                }
            }, []);
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="4" fill="#7B61FF" />
                    <path ref={el => wavesRef.current[0] = el} d="M14 14 Q24 2 34 14" stroke="#7B61FF" strokeWidth="1.8" fill="none" strokeLinecap="round" style={{ transformOrigin: '24px 24px' }} />
                    <path ref={el => wavesRef.current[1] = el} d="M10 24 Q24 6 38 24" stroke="#7B61FF" strokeWidth="1.4" fill="none" strokeLinecap="round" style={{ transformOrigin: '24px 24px' }} />
                    <path ref={el => wavesRef.current[2] = el} d="M6 34 Q24 10 42 34" stroke="#7B61FF" strokeWidth="1.0" fill="none" strokeLinecap="round" style={{ transformOrigin: '24px 24px' }} />
                </svg>
            );
        }
    },
    {
        title: "Facial Structure",
        desc: "Chronic mouth breathing reshapes facial structure over time \u2014 elongating the face and weakening jaw definition. Nasal breathing reverses the habit. Night by night.",
        Icon: function Jawline({ isHovered }) {
            const jawRef = useRef(null);
            useEffect(() => {
                if (jawRef.current) {
                    const l = jawRef.current.getTotalLength();
                    gsap.fromTo(jawRef.current,
                        { strokeDasharray: l, strokeDashoffset: l },
                        { strokeDashoffset: 0, duration: 1.5, repeat: -1, repeatDelay: 1.5, ease: "power2.out" }
                    );
                }
            }, []);
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <ellipse cx="24" cy="24" rx="14" ry="18" stroke="rgba(123,97,255,0.3)" strokeWidth="1.5" fill="none" />
                    <path ref={jawRef} d="M12 30 L20 38 L28 38 L36 30" stroke="#7B61FF" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M28 34 L30 32 L32 34" stroke="#7B61FF" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <line x1="30" y1="32" x2="30" y2="38" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            );
        }
    },
    {
        title: "Faster Recovery",
        desc: "During nasal sleep, your body releases 20% more growth hormone. That's the overnight repair cycle \u2014 muscles, tissue, immune function \u2014 running at full capacity.",
        Icon: function RecoveryArc({ isHovered }) {
            const arcRef = useRef(null);
            useEffect(() => {
                if (arcRef.current) {
                    const l = arcRef.current.getTotalLength();
                    gsap.fromTo(arcRef.current,
                        { strokeDasharray: l, strokeDashoffset: l },
                        { strokeDashoffset: 0, duration: 2, repeat: -1, repeatDelay: 0.5, ease: "power2.inOut" }
                    );
                }
            }, []);
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <path ref={arcRef} d="M24 6 A18 18 0 1 1 6 24" stroke="#7B61FF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    <path d="M26 18 L20 26 L24 26 L22 34 L30 24 L25 24 Z" fill="#7B61FF" />
                </svg>
            );
        }
    },
    {
        title: "Morning Energy",
        desc: "Nitric oxide \u2014 produced exclusively during nasal breathing \u2014 dilates blood vessels and improves oxygen delivery to every cell. Wake up charged, not groggy.",
        Icon: function MorningEnergy({ isHovered }) {
            const sunRef = useRef(null);
            const raysRef = useRef([]);
            useEffect(() => {
                if (sunRef.current) {
                    gsap.fromTo(sunRef.current, { y: 4 }, { y: 0, duration: 2, repeat: -1, yoyo: true, ease: "power2.inOut" });
                }
                if (raysRef.current.length > 0) {
                    gsap.fromTo(raysRef.current, { opacity: 0.4 }, { opacity: 1, duration: 1, stagger: 0.15, repeat: -1, yoyo: true, ease: "power1.inOut" });
                }
            }, []);
            return (
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <line x1="6" y1="36" x2="42" y2="36" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                    <g ref={sunRef}>
                        <path d="M14 36 A10 10 0 0 1 34 36" fill="rgba(123,97,255,0.2)" stroke="#7B61FF" strokeWidth="2" />
                        <line ref={el => raysRef.current[0] = el} x1="24" y1="20" x2="24" y2="14" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                        <line ref={el => raysRef.current[1] = el} x1="16" y1="22" x2="12" y2="17" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                        <line ref={el => raysRef.current[2] = el} x1="32" y1="22" x2="36" y2="17" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                        <line ref={el => raysRef.current[3] = el} x1="10" y1="28" x2="6" y2="28" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                        <line ref={el => raysRef.current[4] = el} x1="38" y1="28" x2="42" y2="28" stroke="#7B61FF" strokeWidth="2" strokeLinecap="round" />
                    </g>
                </svg>
            );
        }
    }
];

export default function BenefitsSection() {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);
    const subRef = useRef(null);
    const cardsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(headingRef.current, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                }
            });

            gsap.from(subRef.current, {
                opacity: 0,
                y: 20,
                duration: 0.8,
                delay: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                }
            });

            gsap.from(cardsRef.current, {
                opacity: 0,
                y: 40,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: cardsRef.current[0],
                    start: "top 85%",
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 md:py-32 bg-[#0A0A14] relative overflow-hidden">
            <div className="max-w-[1280px] mx-auto px-6 relative z-10 w-full">

                <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
                    <h2 ref={headingRef} className="font-sora font-bold text-[clamp(2rem,4vw,3.2rem)] text-[#E8E6F0] tracking-[-0.02em] leading-[1.1] mb-6 max-w-[800px]">
                        What happens while you sleep.
                    </h2>
                    <p ref={subRef} className="font-instrument italic text-[clamp(1.5rem,2.5vw,2rem)] text-[#7B61FF] plasma-glow">
                        "Recovery isn't passive. It's earned."
                    </p>
                </div>

                <div className="flex flex-col md:grid md:grid-cols-2 gap-6 w-full max-w-[1000px] mx-auto">
                    {BENEFITS.map((benefit, i) => {
                        const IconComponent = benefit.Icon;
                        return (
                            <div
                                key={i}
                                ref={el => cardsRef.current[i] = el}
                                className="bg-[#18181B] rounded-[2rem] border border-[rgba(123,97,255,0.15)] p-8 md:p-10 flex flex-col items-start group hover:border-[rgba(123,97,255,0.4)] transition-colors duration-500 hover:shadow-[0_0_30px_rgba(123,97,255,0.1)] relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#7B61FF] to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>

                                <div className="w-[64px] h-[64px] rounded-[1.2rem] bg-[rgba(123,97,255,0.06)] border border-[rgba(123,97,255,0.2)] flex items-center justify-center mb-8 plasma-glow group-hover:bg-[rgba(123,97,255,0.1)] transition-colors duration-500">
                                    <IconComponent />
                                </div>

                                <h3 className="font-sora font-bold text-[1.4rem] md:text-[1.5rem] text-[#E8E6F0] mb-4 tracking-[-0.01em]">
                                    {benefit.title}
                                </h3>

                                <p className="font-sora font-normal text-[0.95rem] md:text-[1rem] text-[rgba(232,230,240,0.6)] leading-[1.7]">
                                    {benefit.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
