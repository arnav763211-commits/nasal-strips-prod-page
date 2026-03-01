import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function BenefitsSection() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Card fade up
            gsap.fromTo(".benefit-card",
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%"
                    }
                }
            );

            // Icon 1: Upward Arrow through Lung
            gsap.to(".icon1-arrow", {
                y: -4, duration: 1.5, repeat: -1, yoyo: true, ease: "power1.inOut"
            });
            gsap.to(".icon1-lung", {
                opacity: 1, duration: 1.5, repeat: -1, yoyo: true, ease: "power1.inOut"
            });

            // Icon 2: Nasal passage width
            gsap.to(".icon2-wall", {
                scaleX: 1.3, duration: 2, repeat: -1, yoyo: true, ease: "power2.inOut", transformOrigin: "center"
            });
            gsap.fromTo(".icon2-arrow",
                { opacity: 0.3 },
                { opacity: 1, duration: 2, repeat: -1, yoyo: true, ease: "power2.inOut" }
            );

            // Icon 3: Recovery rotation
            gsap.to(".icon3-group", {
                rotation: 360, duration: 4, repeat: -1, ease: "none", transformOrigin: "50% 50%"
            });
            gsap.to(".icon3-text", {
                rotation: -360, duration: 4, repeat: -1, ease: "none", transformOrigin: "50% 50%"
            });

            // Icon 4: Brain waves
            gsap.to(".icon4-wave", {
                opacity: 1,
                scale: 1.1,
                duration: 1.8,
                stagger: 0.4,
                repeat: -1,
                yoyo: true,
                ease: "power2.inOut"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-[#0A0A14] px-6 lg:px-12 w-full overflow-hidden">
            <div className="max-w-[1200px] mx-auto flex flex-col items-center">

                <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3.2rem)] text-[#E8E6F0] tracking-[-0.02em] text-center mb-2">
                    What your body gets.
                </h2>
                <p className="font-serif italic text-2xl text-[#7B61FF] text-center mb-16">
                    "Every breath, optimised."
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full">

                    {/* Card 1 */}
                    <div className="benefit-card bg-[#18181B] rounded-[2rem] border border-[rgba(123,97,255,0.08)] p-8 flex flex-col gap-6">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path className="icon1-lung opacity-50" d="M20 34C20 34 10 26 10 16C10 10.5 14.5 6 20 6C25.5 6 30 10.5 30 16C30 26 20 34 20 34Z" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path className="icon1-arrow" d="M20 28V12M20 12L15 17M20 12L25 17" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <h3 className="font-sora font-bold text-xl text-[#E8E6F0]">Performance Boost</h3>
                        <p className="font-sora text-[#E8E6F0]/60 text-[0.95rem] leading-[1.6]">
                            More O₂ per breath means faster muscles, sharper focus, and longer endurance. You don't train harder — you breathe better and the results follow.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="benefit-card bg-[#18181B] rounded-[2rem] border border-[rgba(123,97,255,0.08)] p-8 flex flex-col gap-6">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path className="icon2-wall opacity-60" d="M16 10C16 10 12 20 16 30" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" />
                            <path className="icon2-wall opacity-60" d="M24 10C24 10 28 20 24 30" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" />
                            <path className="icon2-arrow" d="M12 20H8M8 20L10 18M8 20L10 22" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path className="icon2-arrow" d="M28 20H32M32 20L30 18M32 20L30 22" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <h3 className="font-sora font-bold text-xl text-[#E8E6F0]">Stronger Breathing Support</h3>
                        <p className="font-sora text-[#E8E6F0]/60 text-[0.95rem] leading-[1.6]">
                            Spring-flex bands hold your nasal walls open even during peak exertion. No matter how hard you push, your airway stays open and the oxygen keeps flowing.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className="benefit-card bg-[#18181B] rounded-[2rem] border border-[rgba(123,97,255,0.08)] p-8 flex flex-col gap-6">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <g className="icon3-group" style={{ transformOrigin: '20px 20px' }}>
                                <path d="M20 6C12.268 6 6 12.268 6 20C6 27.732 12.268 34 20 34C26.5458 34 32.0465 29.5 33.5186 23.5" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" />
                                <path d="M34 23.5L34 17L28 18" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </g>
                            <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle" className="icon3-text font-fira text-[#7B61FF] text-[10px]" style={{ transformOrigin: '20px 20px' }}>O₂</text>
                        </svg>
                        <h3 className="font-sora font-bold text-xl text-[#E8E6F0]">Enhanced Recovery</h3>
                        <p className="font-sora text-[#E8E6F0]/60 text-[0.95rem] leading-[1.6]">
                            Oxygen is the fuel your muscles use to clear lactate and rebuild. More of it overnight means waking up ready — not sore, not slow. Already ahead.
                        </p>
                    </div>

                    {/* Card 4 */}
                    <div className="benefit-card bg-[#18181B] rounded-[2rem] border border-[rgba(123,97,255,0.08)] p-8 flex flex-col gap-6">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <path d="M20 28C26 28 28 22 28 17C28 11 24 8 20 8C16 8 12 11 12 17C12 22 14 28 20 28Z" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" className="opacity-40" />
                            <path className="icon4-wave opacity-0" d="M16 6C18 5 22 5 24 6" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" style={{ transformOrigin: '20px 20px' }} />
                            <path className="icon4-wave opacity-0" d="M13 2C17 -1 23 -1 27 2" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" style={{ transformOrigin: '20px 20px' }} />
                            <path className="icon4-wave opacity-0" d="M10 -2C15 -6 25 -6 30 -2" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" style={{ transformOrigin: '20px 20px' }} />
                        </svg>
                        <h3 className="font-sora font-bold text-xl text-[#E8E6F0]">Elevated Energy</h3>
                        <p className="font-sora text-[#E8E6F0]/60 text-[0.95rem] leading-[1.6]">
                            Nasal breathing activates the diaphragm and stimulates nitric oxide production — a vasodilator that increases blood flow and neuronal activity. Science, not marketing.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
