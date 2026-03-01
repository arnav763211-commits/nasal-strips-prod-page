import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const containerRef = useRef();

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to(".parallax-bg", {
                yPercent: 30,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });

            const words = gsap.utils.toArray(".reveal-word");
            gsap.from(words, {
                opacity: 0,
                y: 20,
                stagger: 0.06,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%"
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const line2Text = "We focus on: your breath — the one system that runs everything else.";
    const words = line2Text.split(" ");

    return (
        <section ref={containerRef} className="relative py-32 md:py-48 px-6 bg-[#0A0A14] w-full overflow-hidden flex items-center justify-center min-h-[70vh]">
            <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=60"
                alt="Atmospheric breath condensation"
                className="parallax-bg absolute inset-0 w-full h-[130%] object-cover opacity-10 pointer-events-none -top-[15%]"
            />

            <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col gap-8">
                <p className="font-sora text-[clamp(1rem,2vw,1.4rem)] text-[#E8E6F0]/50 mx-auto max-w-[600px] leading-relaxed">
                    Most performance brands focus on: supplements, training loads, and recovery gear.
                </p>

                <h2 className="font-instrument italic text-[#E8E6F0] text-[clamp(2.5rem,5vw,5rem)] leading-tight flex flex-wrap justify-center gap-x-[0.3em]">
                    {words.map((w, i) => {
                        const isBreath = w.toLowerCase().includes("breath");
                        return (
                            <span
                                key={i}
                                className={`reveal-word inline-block ${isBreath ? 'text-[#7B61FF] plasma-glow' : ''}`}
                                style={isBreath ? { textShadow: '0 0 20px rgba(123, 97, 255, 0.35)' } : {}}
                            >
                                {w}
                            </span>
                        );
                    })}
                </h2>
            </div>
        </section>
    );
}
