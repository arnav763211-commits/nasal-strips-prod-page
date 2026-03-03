import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

export default function Hero() {
    const heroRef = useRef(null);
    const line1Ref = useRef(null);
    const line2Ref = useRef(null);
    const sublineRef = useRef(null);
    const ctaRef = useRef(null);
    const statsRef = useRef([]);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Entrance animation for text
            gsap.from([line1Ref.current, line2Ref.current, sublineRef.current, ctaRef.current], {
                y: 40,
                opacity: 0,
                duration: 1,
                stagger: 0.12,
                ease: "power3.out",
                delay: 0.8
            });

            // Orb entrance
            gsap.fromTo(".hero-orb",
                { scale: 0.5, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.5, ease: "power3.out", delay: 0.5 }
            );

            // Stats counter animation
            const stat1 = { val: 0 };
            gsap.to(stat1, {
                val: 47, duration: 1.5, delay: 1.2, ease: "power2.out",
                onUpdate: () => { statsRef.current[0].innerText = `+${Math.floor(stat1.val)}%`; }
            });

            const stat2 = { val: 0 };
            gsap.to(stat2, {
                val: 3, duration: 1.5, delay: 1.5, ease: "power2.out",
                onUpdate: () => { statsRef.current[1].innerText = `< ${stat2.val === 3 ? 3 : Math.floor(stat2.val)}s`; }
            });

            const stat3 = { val: 0 };
            gsap.to(stat3, {
                val: 100, duration: 1.5, delay: 1.8, ease: "power2.out",
                onUpdate: () => { statsRef.current[2].innerText = `${Math.floor(stat3.val)}K+`; }
            });

        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={heroRef} id="hero" className="relative h-[100dvh] w-full overflow-hidden flex items-end pb-[8rem] md:pb-[5rem] px-6 md:px-20">
            {/* Background Image */}
            <img
                src="https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=2000&q=80"
                alt="Athlete sprinting"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Gradient Overlay */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'linear-gradient(to top, #0A0A14 0%, rgba(10,10,20,0.7) 50%, rgba(10,10,20,0.1) 100%)' }}
            ></div>

            {/* Breathing Orb */}
            <div
                className="hero-orb absolute left-[10%] bottom-[20%] w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] rounded-full pointer-events-none z-0"
                style={{
                    background: 'radial-gradient(circle at center, rgba(123, 97, 255, 0.18) 0%, rgba(123, 97, 255, 0.06) 50%, transparent 70%)',
                    animation: 'breath-pulse var(--breath-duration) ease-in-out infinite',
                    filter: 'blur(40px)',
                }}
            ></div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl flex flex-col items-start pb-10 md:pb-0">
                <h1 className="flex flex-col">
                    <span ref={line1Ref} className="font-sora font-bold text-text-light tracking-[-0.03em]" style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: '1.1' }}>
                        Breathe beyond
                    </span>
                    <span ref={line2Ref} className="font-instrument italic text-accent" style={{ fontSize: 'clamp(4.5rem, 13vw, 12rem)', lineHeight: '0.85' }}>
                        limits.
                    </span>
                </h1>

                <p ref={sublineRef} className="font-fira text-[0.85rem] text-text-light/60 tracking-[0.05em] max-w-[400px] mt-6 leading-relaxed">
                    Premium nasal strips engineered for athletes. CE & RoHS certified. Delivered across India in 1–3 days.
                </p>

                <Link to="/catalog" ref={ctaRef} className="mt-8 bg-accent text-white font-sora font-semibold px-8 py-4 rounded-full plasma-glow magnetic-button overflow-hidden relative group block w-fit">
                    <span className="relative z-10 text-sm md:text-base">Shop Now — From ₹499</span>
                </Link>
            </div>

            {/* Stats Strip */}
            <div className="absolute bottom-0 left-0 w-full bg-[#0A0A14]/60 backdrop-blur-md border-t border-accent/15 py-4 md:py-6 px-4">
                <div className="max-w-[1200px] mx-auto flex justify-between items-center text-center">
                    <div className="flex flex-col">
                        <span ref={el => statsRef.current[0] = el} className="font-fira font-bold text-accent" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>0</span>
                        <span className="font-sora text-[10px] md:text-xs text-text-light/60 tracking-[0.1em] uppercase mt-1">Airflow increase</span>
                    </div>
                    <div className="flex flex-col">
                        <span ref={el => statsRef.current[1] = el} className="font-fira font-bold text-accent" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>0</span>
                        <span className="font-sora text-[10px] md:text-xs text-text-light/60 tracking-[0.1em] uppercase mt-1">Time to open airways</span>
                    </div>
                    <div className="flex flex-col">
                        <span ref={el => statsRef.current[2] = el} className="font-fira font-bold text-accent" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>0</span>
                        <span className="font-sora text-[10px] md:text-xs text-text-light/60 tracking-[0.1em] uppercase mt-1">Athletes breathing better</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
