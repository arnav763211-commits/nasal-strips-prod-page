import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wind, Zap, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ScienceSection() {
    const containerRef = useRef();

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.set(".nose-outer", { strokeDasharray: 800, strokeDashoffset: 800 });
            gsap.set(".nose-septum", { strokeDasharray: 200, strokeDashoffset: 200 });
            gsap.set(".nasal-passage", { opacity: 0, scaleX: 1, transformOrigin: "50% 50%" });
            gsap.set(".spring-band", { strokeDasharray: 300, strokeDashoffset: 300 });
            gsap.set(".tension-arrow", { opacity: 0 });
            gsap.set(".callout-item", { opacity: 0, x: 30 });

            const particlesLeft = gsap.utils.toArray(".particle-l");
            const particlesRight = gsap.utils.toArray(".particle-r");

            gsap.set([...particlesLeft, ...particlesRight], { y: 0, opacity: 0, scale: 0.5 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 60%",
                }
            });

            tl.to(".nose-outer", { strokeDashoffset: 0, duration: 0.8, ease: "power3.out" }, 0)
                .to(".nose-septum", { strokeDashoffset: 0, duration: 0.6, ease: "power3.out" }, 0.6)
                .to(".nasal-passage", { opacity: 1, duration: 0.6, ease: "power2.out" }, 0.8)
                .to(".callout-item", { opacity: 1, x: 0, duration: 0.6, stagger: 0.2, ease: "power3.out" }, 0.8)
                .to(".spring-band", { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" }, 1.2)
                .to(".tension-arrow", { opacity: 1, duration: 0.4 }, 1.8)
                .to(".nasal-passage", { scaleX: 1.3, fill: "rgba(123,97,255,0.25)", duration: 0.6, ease: "power2.out" }, 2.0);

            gsap.to(".arrow-left", { x: -4, repeat: -1, yoyo: true, duration: 0.6, ease: "power1.inOut", delay: 1.8 });
            gsap.to(".arrow-right", { x: 4, repeat: -1, yoyo: true, duration: 0.6, ease: "power1.inOut", delay: 1.8 });

            // Left particles loop
            particlesLeft.forEach((p, i) => {
                gsap.to(p, {
                    y: -120,
                    scale: 1.5,
                    duration: 1.5,
                    ease: "power2.in",
                    repeat: -1,
                    delay: 2.4 + (i * 0.2),
                });
                const fadeTl = gsap.timeline({ repeat: -1, delay: 2.4 + (i * 0.2) });
                fadeTl.to(p, { opacity: 0.8, duration: 0.3 })
                    .to(p, { opacity: 0, duration: 1.2 });
            });

            // Right particles loop
            particlesRight.forEach((p, i) => {
                gsap.to(p, {
                    y: -120,
                    scale: 1.5,
                    duration: 1.5,
                    ease: "power2.in",
                    repeat: -1,
                    delay: 2.4 + (i * 0.2),
                });
                const fadeTl = gsap.timeline({ repeat: -1, delay: 2.4 + (i * 0.2) });
                fadeTl.to(p, { opacity: 0.8, duration: 0.3 })
                    .to(p, { opacity: 0, duration: 1.2 });
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="py-32 px-6 md:px-20 bg-[#0A0A14] w-full relative">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-20">
                    <h2 className="font-sora font-semibold text-3xl md:text-5xl text-[#E8E6F0] mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>The mechanics of a better breath.</h2>
                    <p className="font-instrument italic text-2xl md:text-4xl text-[#7B61FF]">"Simple. Mechanical. Profound."</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

                    {/* Left: SVG Cross-Section */}
                    <div className="flex justify-center flex-col items-center">
                        <svg width="300" height="280" viewBox="0 0 300 280" fill="none" className="overflow-visible">
                            {/* Outer Nose */}
                            <path className="nose-outer" d="M 150 20 Q 90 120 70 200 C 60 250 140 260 150 260 C 160 260 240 250 230 200 Q 210 120 150 20"
                                stroke="rgba(232,230,240,0.4)" strokeWidth="1.5" fill="rgba(232,230,240,0.05)" />

                            {/* Septum */}
                            <path className="nose-septum" d="M 150 140 L 150 250" stroke="rgba(232,230,240,0.5)" strokeWidth="1.5" />

                            {/* Left Passage */}
                            <path className="nasal-passage" d="M 100 210 C 100 180 140 160 140 210 C 140 240 100 240 100 210 Z"
                                fill="rgba(123,97,255,0.08)" />

                            {/* Right Passage */}
                            <path className="nasal-passage" d="M 200 210 C 200 180 160 160 160 210 C 160 240 200 240 200 210 Z"
                                fill="rgba(123,97,255,0.08)" />

                            {/* Spring Band */}
                            <path className="spring-band" d="M 50 160 Q 150 140 250 160"
                                stroke="#7B61FF" strokeWidth="3" strokeLinecap="round" fill="none" />

                            {/* Tension Arrows */}
                            <g className="tension-arrow arrow-left">
                                <path d="M 40 160 L 25 150 L 25 170 Z" fill="#7B61FF" />
                                <path d="M 50 160 L 40 160" stroke="#7B61FF" strokeWidth="2" />
                            </g>
                            <g className="tension-arrow arrow-right">
                                <path d="M 260 160 L 275 150 L 275 170 Z" fill="#7B61FF" />
                                <path d="M 250 160 L 260 160" stroke="#7B61FF" strokeWidth="2" />
                            </g>

                            {/* Particles Left */}
                            {[...Array(6)].map((_, i) => (
                                <circle key={`pl-${i}`} className="particle-l" cx="120" cy="235" r="3" fill="#7B61FF" />
                            ))}
                            {/* Particles Right */}
                            {[...Array(6)].map((_, i) => (
                                <circle key={`pr-${i}`} className="particle-r" cx="180" cy="235" r="3" fill="#7B61FF" />
                            ))}
                        </svg>
                    </div>

                    {/* Right: Callouts */}
                    <div className="flex flex-col gap-10">
                        <div className="callout-item flex gap-6">
                            <div className="mt-1 bg-accent/10 p-3 rounded-full h-max"><Wind size={24} color="#7B61FF" /></div>
                            <div>
                                <h4 className="font-sora font-semibold text-[#E8E6F0] text-xl mb-2">Spring-flex bands</h4>
                                <p className="font-sora text-[#E8E6F0]/60 leading-relaxed text-sm">Two embedded bands gently lift nasal walls outward — no drugs, no surgery.</p>
                            </div>
                        </div>

                        <div className="callout-item flex gap-6">
                            <div className="mt-1 bg-accent/10 p-3 rounded-full h-max"><Zap size={24} color="#7B61FF" /></div>
                            <div>
                                <h4 className="font-sora font-semibold text-[#E8E6F0] text-xl mb-2">−62% airflow resistance</h4>
                                <p className="font-sora text-[#E8E6F0]/60 leading-relaxed text-sm">Measurably more O₂ with every inhale. You'll feel it on the first breath.</p>
                            </div>
                        </div>

                        <div className="callout-item flex gap-6">
                            <div className="mt-1 bg-accent/10 p-3 rounded-full h-max"><Shield size={24} color="#7B61FF" /></div>
                            <div>
                                <h4 className="font-sora font-semibold text-[#E8E6F0] text-xl mb-2">Medical-grade adhesive</h4>
                                <p className="font-sora text-[#E8E6F0]/60 leading-relaxed text-sm">CE + RoHS certified. Holds through sweat, sprints, and full sessions.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
