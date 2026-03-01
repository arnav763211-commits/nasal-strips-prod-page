import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
    const containerRef = useRef();

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Sticky stacking blur/scale effect
            const cards = gsap.utils.toArray(".protocol-card");
            cards.forEach((card, i) => {
                if (i < cards.length - 1) {
                    gsap.to(card, {
                        scale: 0.9,
                        opacity: 0.4,
                        filter: "blur(20px)",
                        transformOrigin: "top center",
                        ease: "none",
                        scrollTrigger: {
                            trigger: cards[i + 1],
                            start: "top 80%",
                            end: "top 20%",
                            scrub: true,
                        }
                    });
                }
            });

            // Card 1: The Application Animation
            const appTl = gsap.timeline({ repeat: -1 });
            appTl.set(".app-strip", { y: -60 })
                .set(".app-endpoint", { scale: 0, transformOrigin: "center" })
                .set(".app-band", { strokeWidth: 1 })
                .set(".app-ping", { scale: 0, opacity: 0.6, transformOrigin: "center" })

                .to(".app-strip", { y: 0, duration: 0.8, ease: "power2.out" })
                .to(".app-endpoint", { scale: 1, duration: 0.3 }, "+=0.1")
                .to(".app-band", { strokeWidth: 2, duration: 0.4 }, "+=0.1")
                .to(".app-ping", { scale: 3, opacity: 0, duration: 0.6 }, "+=0.1")
                .to([".app-strip", ".app-ping"], { opacity: 0, duration: 0.5 }, "+=1.5");

            // Card 2: The Airflow Animation
            const particles = gsap.utils.toArray(".air-particle");
            particles.forEach((p, i) => {
                gsap.to(p, {
                    x: 240,
                    duration: 1.2,
                    ease: "none",
                    repeat: -1,
                    delay: i * 0.2
                });
                gsap.to(p, {
                    y: "random(-6, 6)",
                    duration: 0.4,
                    yoyo: true,
                    repeat: -1,
                    ease: "sine.inOut",
                    delay: i * 0.2
                });
            });

            const speedTl = gsap.timeline({ repeat: -1 });
            speedTl.to(".speed-label", { opacity: 1, duration: 0.5, delay: 1 })
                .to(".speed-label", { opacity: 0, duration: 0.5, delay: 2 });

            // Card 3: The Recovery Arc Animation
            const arcTl = gsap.timeline({ repeat: -1 });

            // Phase 1
            arcTl.set(".wave-jagged", { strokeDasharray: 500, strokeDashoffset: 500, opacity: 1 })
                .set(".wave-smooth", { opacity: 0 })
                .set(".recovery-labels", { opacity: 0 })

                .to(".wave-jagged", { strokeDashoffset: 0, duration: 1, ease: "none" })
                .to(".wave-jagged-group", { x: -80, duration: 2, ease: "none" }, "-=1")

                // Phase 2 Transition
                .to(".wave-jagged", { opacity: 0, duration: 0.8 }, "+=0.5")
                .to(".wave-smooth", { opacity: 1, duration: 0.8 }, "-=0.8")

                // Phase 3 Recovery
                .to(".recovery-labels", { opacity: 1, duration: 0.5 })

                // Fade out and restart
                .to([".wave-smooth", ".recovery-labels", ".wave-jagged-group"], { opacity: 0, duration: 0.5 }, "+=2");

            // Reset x for group at the very end
            arcTl.set(".wave-jagged-group", { x: 0 });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-24 px-6 md:px-20 bg-[#0A0A14] w-full relative">
            <div className="max-w-[1200px] mx-auto flex flex-col gap-12" style={{ paddingBottom: '30vh' }}>

                {/* Card 1: Prepare */}
                <div className="protocol-card sticky top-[10vh] h-[80vh] min-h-[500px] w-full bg-[#18181B] rounded-[2rem] flex flex-col md:flex-row overflow-hidden" style={{ borderLeft: '4px solid #7B61FF' }}>
                    <div className="flex-1 p-10 md:p-16 flex flex-col justify-center">
                        <div className="font-fira text-[#7B61FF]/50 text-2xl md:text-4xl mb-4">01</div>
                        <h3 className="font-sora font-bold text-3xl md:text-5xl text-[#E8E6F0] mb-6">Clean. Position. Press.</h3>
                        <p className="font-sora text-[#E8E6F0]/60 text-base md:text-lg leading-relaxed">
                            A dry nose bridge is all it takes. Center the strip across the bridge. Press the ends firmly. In three seconds, your airways are open. That's the entire protocol.
                        </p>
                    </div>
                    <div className="flex-1 flex items-center justify-center bg-[#0A0A14]/30 relative border-l border-[#0A0A14]">
                        <svg width="200" height="200" viewBox="0 0 200 200">
                            {/* Nose Bridge Base */}
                            <path d="M 60 40 L 140 40 L 160 160 L 40 160 Z" stroke="rgba(232,230,240,0.1)" strokeWidth="2" fill="none" />
                            {/* Application Strip */}
                            <g className="app-strip" style={{ transform: 'translateY(-60px)' }}>
                                {/* Glow Ping */}
                                <circle className="app-ping" cx="100" cy="100" r="30" fill="rgba(123,97,255,0.4)" style={{ transformOrigin: '100px 100px' }} />
                                {/* Strip Body */}
                                <rect x="30" y="90" width="140" height="20" rx="10" fill="rgba(123,97,255,0.2)" stroke="#7B61FF" strokeWidth="1.5" />
                                {/* Spring Bands */}
                                <path className="app-band" d="M 50 95 Q 100 100 150 95" stroke="#7B61FF" fill="none" />
                                <path className="app-band" d="M 50 105 Q 100 100 150 105" stroke="#7B61FF" fill="none" />
                                {/* Endpoints */}
                                <circle className="app-endpoint" cx="40" cy="100" r="4" fill="#7B61FF" style={{ transformOrigin: '40px 100px' }} />
                                <circle className="app-endpoint" cx="160" cy="100" r="4" fill="#7B61FF" style={{ transformOrigin: '160px 100px' }} />
                            </g>
                        </svg>
                    </div>
                </div>

                {/* Card 2: Perform */}
                <div className="protocol-card sticky top-[12vh] h-[80vh] min-h-[500px] w-full bg-[#18181B] rounded-[2rem] flex flex-col md:flex-row shadow-2xl overflow-hidden" style={{ borderLeft: '4px solid #7B61FF' }}>
                    <div className="flex-1 p-10 md:p-16 flex flex-col justify-center">
                        <div className="font-fira text-[#7B61FF]/50 text-2xl md:text-4xl mb-4">02</div>
                        <h3 className="font-sora font-bold text-3xl md:text-5xl text-[#E8E6F0] mb-6">Train. Race. Compete.</h3>
                        <p className="font-sora text-[#E8E6F0]/60 text-base md:text-lg leading-relaxed">
                            The spring-flex bands hold through sweat, sprints, and submission holds. Elevair is built for every sport, every intensity. Apply 30 minutes before you start — the longer before you sweat, the stronger the bond.
                        </p>
                    </div>
                    <div className="flex-1 flex items-center justify-center bg-[#0A0A14]/30 relative border-l border-[#0A0A14]">
                        <svg width="320" height="200" viewBox="0 0 320 200">
                            {/* Nasal Tunnel Walls */}
                            <path d="M 20 60 Q 150 40 280 60" stroke="rgba(232,230,240,0.3)" strokeWidth="2" fill="none" />
                            <path d="M 20 140 Q 150 160 280 140" stroke="rgba(232,230,240,0.3)" strokeWidth="2" fill="none" />
                            {/* Turbinates */}
                            <path d="M 80 52 Q 100 70 120 50" stroke="rgba(232,230,240,0.15)" strokeWidth="2" fill="none" />
                            <path d="M 180 50 Q 200 70 220 52" stroke="rgba(232,230,240,0.15)" strokeWidth="2" fill="none" />

                            {/* Speed Label */}
                            <text className="speed-label opacity-0 font-fira font-bold text-[10px]" x="160" y="30" fill="#7B61FF" textAnchor="middle" letterSpacing="2">AIRFLOW: 2.4× OPTIMAL</text>

                            {/* Particles Box */}
                            <g className="particles-container">
                                {[...Array(20)].map((_, i) => (
                                    <circle
                                        key={`air-${i}`}
                                        className="air-particle"
                                        cx="0"
                                        cy={100 + (Math.random() * 40 - 20)}
                                        r="2.5"
                                        fill="#7B61FF"
                                        filter="blur(1px)"
                                    />
                                ))}
                            </g>

                            {/* Lung Indicator */}
                            <g className="opacity-80" style={{ animation: 'breath-pulse var(--breath-duration) ease-in-out infinite' }}>
                                <rect x="290" y="80" width="10" height="40" rx="5" fill="rgba(123,97,255,0.4)" stroke="#7B61FF" />
                                <rect x="305" y="80" width="10" height="40" rx="5" fill="rgba(123,97,255,0.4)" stroke="#7B61FF" />
                            </g>
                        </svg>
                    </div>
                </div>

                {/* Card 3: Recover */}
                <div className="protocol-card sticky top-[14vh] h-[80vh] min-h-[500px] w-full bg-[#18181B] rounded-[2rem] flex flex-col md:flex-row shadow-2xl overflow-hidden" style={{ borderLeft: '4px solid #7B61FF' }}>
                    <div className="flex-1 p-10 md:p-16 flex flex-col justify-center">
                        <div className="font-fira text-[#7B61FF]/50 text-2xl md:text-4xl mb-4">03</div>
                        <h3 className="font-sora font-bold text-3xl md:text-5xl text-[#E8E6F0] mb-6">Sleep. Breathe. Rebuild.</h3>
                        <p className="font-sora text-[#E8E6F0]/60 text-base md:text-lg leading-relaxed">
                            Add mouth tape at night. Force nasal-only breathing through every sleep cycle. More O₂ overnight means waking up already recovered — before your competition even opens their eyes.
                        </p>
                    </div>
                    <div className="flex-1 flex items-center justify-center bg-[#0A0A14]/30 relative border-l border-[#0A0A14] overflow-hidden">
                        <svg width="320" height="160" viewBox="0 0 320 160">
                            <defs>
                                <clipPath id="rectClip">
                                    <rect x="0" y="0" width="320" height="160" />
                                </clipPath>
                            </defs>
                            <g clipPath="url(#rectClip)">
                                <g className="wave-jagged-group">
                                    {/* High Exertion Jagged EKG */}
                                    <path
                                        className="wave-jagged"
                                        d="M 0 80 L 30 80 L 40 20 L 50 140 L 60 80 L 100 80 L 110 30 L 120 130 L 130 80 L 170 80 L 180 20 L 190 140 L 200 80 L 240 80 L 250 30 L 260 130 L 270 80 L 310 80 L 320 20 L 330 140 L 340 80 L 400 80"
                                        fill="none" stroke="rgba(123,97,255,0.9)" strokeWidth="2.5" strokeLinejoin="round"
                                    />
                                </g>
                                {/* Smooth Sleep Wave */}
                                <path
                                    className="wave-smooth"
                                    d="M 0 80 Q 40 20 80 80 T 160 80 T 240 80 T 320 80"
                                    fill="none" stroke="rgba(123,97,255,0.6)" strokeWidth="4" strokeLinecap="round"
                                />
                            </g>

                            {/* Recovery Labels */}
                            <g className="recovery-labels opacity-0">
                                <text x="160" y="130" className="font-fira font-bold text-[10px]" fill="#7B61FF" textAnchor="middle" letterSpacing="1">RECOVERY MODE: ACTIVE</text>
                                <text x="160" y="145" className="font-fira font-bold text-[10px]" fill="#7B61FF" textAnchor="middle" letterSpacing="1">SLEEP CYCLES: OPTIMISED</text>
                            </g>
                        </svg>
                    </div>
                </div>

            </div>
        </section>
    );
}
