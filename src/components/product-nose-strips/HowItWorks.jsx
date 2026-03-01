import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HowItWorks() {
    const sectionRef = useRef(null);
    const lineRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Connecting line animation
            gsap.fromTo(lineRef.current,
                { strokeDashoffset: 1000 },
                {
                    strokeDashoffset: 0,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                        end: "bottom 30%",
                        scrub: true
                    }
                }
            );

            // Step nodes fade in
            gsap.utils.toArray('.step-node').forEach((node, i) => {
                gsap.fromTo(node,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1, y: 0, duration: 0.6, ease: "power2.out",
                        scrollTrigger: {
                            trigger: node,
                            start: "top 85%"
                        }
                    }
                );
            });

            // SVG Animations
            // Step 1: Clean
            gsap.to(".icon-clean-drop", {
                opacity: 0, x: 20, duration: 1, stagger: 0.2, repeat: -1, ease: "power1.in"
            });
            gsap.fromTo(".icon-clean-drop", { opacity: 1, x: 0 }, { opacity: 1, x: 0, duration: 0.1, delay: 1, repeat: -1 }); // reset

            // Step 2: Peel
            gsap.to(".icon-peel-corner", {
                rotation: 30, duration: 1, yoyo: true, repeat: -1, ease: "power2.inOut", transformOrigin: "bottom left"
            });

            // Step 3: Place
            const tl3 = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
            tl3.fromTo(".icon-place-strip", { y: -20 }, { y: 0, duration: 0.6, ease: "power2.out" })
                .to(".icon-place-pulse", { scale: 1.3, duration: 0.2, yoyo: true, repeat: 1, transformOrigin: "center" })
                .fromTo(".icon-place-arrow", { opacity: 0, x: (i) => i === 0 ? 5 : -5 }, { opacity: 1, x: 0, duration: 0.3 });

            // Step 4: Breathe
            gsap.to(".icon-breathe-circle", {
                scale: 1.2, duration: 2, yoyo: true, repeat: -1, ease: "power1.inOut", transformOrigin: "center"
            });
            gsap.to(".icon-breathe-arrow", {
                opacity: 1, duration: 2, yoyo: true, repeat: -1, ease: "power1.inOut"
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 bg-[#18181B] px-6 lg:px-12 w-full overflow-hidden relative">
            <div className="max-w-[1200px] mx-auto flex flex-col items-center">

                <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3.2rem)] text-[#E8E6F0] tracking-[-0.02em] text-center mb-2">
                    On in 3 seconds. Open all night.
                </h2>
                <p className="font-fira text-sm text-[#7B61FF] text-center mb-20 tracking-wider">
          // four steps. zero learning curve.
                </p>

                <div className="relative w-full">
                    {/* Connecting Line (Desktop) */}
                    <div className="absolute top-[30px] left-[10%] right-[10%] hidden md:block select-none pointer-events-none">
                        <svg width="100%" height="2" preserveAspectRatio="none">
                            <line
                                x1="0" y1="1" x2="100%" y2="1"
                                stroke="#7B61FF" strokeWidth="2" strokeDasharray="6 6"
                                className="opacity-30"
                            />
                        </svg>
                        <svg width="100%" height="2" preserveAspectRatio="none" className="absolute top-0 left-0">
                            <line
                                ref={lineRef}
                                x1="0" y1="1" x2="100%" y2="1"
                                stroke="#7B61FF" strokeWidth="2" strokeDasharray="6 6"
                                style={{ strokeDasharray: "1000", strokeDashoffset: "1000" }}
                                className="drop-shadow-[0_0_8px_rgba(123,97,255,0.8)]"
                            />
                        </svg>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">

                        {/* Step 1 */}
                        <div className="step-node flex flex-col md:items-center text-left md:text-center relative">
                            <div className="hidden md:flex absolute top-[-40px] left-1/2 -translate-x-1/2 text-[10rem] font-fira font-bold text-[#7B61FF]/5 select-none pointer-events-none z-[-1]">1</div>
                            <div className="w-[60px] h-[60px] bg-[#0A0A14] rounded-full border border-[rgba(123,97,255,0.2)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(123,97,255,0.1)] shrink-0">
                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <path d="M12 10L16 26H24L28 10" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    <g className="icon-clean-drop text-[#7B61FF]">
                                        <path d="M26 16C26 16 30 20 30 24C30 26.2091 28.2091 28 26 28C23.7909 28 22 26.2091 22 24C22 20 26 16 26 16Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
                                        <path d="M23 21L29 27M29 21L23 27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </g>
                                </svg>
                            </div>
                            <h3 className="font-sora font-semibold text-lg text-[#E8E6F0] mb-3 flex items-center gap-3 md:justify-center">
                                <span className="md:hidden font-fira text-[#7B61FF]">01.</span> Clean & Dry
                            </h3>
                            <p className="font-sora text-[#E8E6F0]/60 text-[0.9rem] leading-[1.6]">
                                Wash your nose bridge. Remove any oil or moisture. This is the only prep step — takes four seconds.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="step-node flex flex-col md:items-center text-left md:text-center relative">
                            <div className="hidden md:flex absolute top-[-40px] left-1/2 -translate-x-1/2 text-[10rem] font-fira font-bold text-[#7B61FF]/5 select-none pointer-events-none z-[-1]">2</div>
                            <div className="w-[60px] h-[60px] bg-[#0A0A14] rounded-full border border-[rgba(123,97,255,0.2)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(123,97,255,0.1)] shrink-0">
                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <rect x="10" y="10" width="20" height="20" rx="2" stroke="#7B61FF" strokeWidth="1.5" strokeDasharray="1 3" />
                                    <path className="icon-peel-corner" d="M10 30L20 30L10 20Z" fill="rgba(123,97,255,0.3)" stroke="#7B61FF" strokeWidth="1.5" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3 className="font-sora font-semibold text-lg text-[#E8E6F0] mb-3 flex items-center gap-3 md:justify-center">
                                <span className="md:hidden font-fira text-[#7B61FF]">02.</span> Peel the Backing
                            </h3>
                            <p className="font-sora text-[#E8E6F0]/60 text-[0.9rem] leading-[1.6]">
                                Pull the protective backing away from the adhesive side. You'll see the two spring-flex bands — those are what does the work.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="step-node flex flex-col md:items-center text-left md:text-center relative">
                            <div className="hidden md:flex absolute top-[-40px] left-1/2 -translate-x-1/2 text-[10rem] font-fira font-bold text-[#7B61FF]/5 select-none pointer-events-none z-[-1]">3</div>
                            <div className="w-[60px] h-[60px] bg-[#0A0A14] rounded-full border border-[rgba(123,97,255,0.2)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(123,97,255,0.1)] shrink-0">
                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <path d="M14 26L20 18L26 26" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40" />
                                    <g className="icon-place-strip">
                                        <rect x="12" y="20" width="16" height="4" rx="2" fill="none" stroke="#7B61FF" strokeWidth="1.5" />
                                        <circle cx="14" cy="22" r="1.5" fill="#7B61FF" className="icon-place-pulse" />
                                        <circle cx="26" cy="22" r="1.5" fill="#7B61FF" className="icon-place-pulse" />
                                    </g>
                                    <path className="icon-place-arrow" d="M8 22H11" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" />
                                    <path className="icon-place-arrow" d="M32 22H29" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </div>
                            <h3 className="font-sora font-semibold text-lg text-[#E8E6F0] mb-3 flex items-center gap-3 md:justify-center">
                                <span className="md:hidden font-fira text-[#7B61FF]">03.</span> Place & Press
                            </h3>
                            <p className="font-sora text-[#E8E6F0]/60 text-[0.9rem] leading-[1.6]">
                                Center across your nose bridge. Press both ends firmly down. The spring-flex bands will immediately begin exerting gentle outward tension.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="step-node flex flex-col md:items-center text-left md:text-center relative">
                            <div className="hidden md:flex absolute top-[-40px] left-1/2 -translate-x-1/2 text-[10rem] font-fira font-bold text-[#7B61FF]/5 select-none pointer-events-none z-[-1]">4</div>
                            <div className="w-[60px] h-[60px] bg-[#0A0A14] rounded-full border border-[rgba(123,97,255,0.2)] flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(123,97,255,0.1)] shrink-0">
                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <circle className="icon-breathe-circle" cx="20" cy="20" r="10" stroke="#7B61FF" strokeWidth="1.5" fill="none" />
                                    <path className="icon-breathe-arrow opacity-50" d="M20 25V15M20 15L17 18M20 15L23 18" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3 className="font-sora font-semibold text-lg text-[#E8E6F0] mb-3 flex items-center gap-3 md:justify-center">
                                <span className="md:hidden font-fira text-[#7B61FF]">04.</span> Feel Elevated
                            </h3>
                            <p className="font-sora text-[#E8E6F0]/60 text-[0.9rem] leading-[1.6]">
                                Your nasal passages are now wider. Breathe in. That's the difference — measurable airflow, immediately.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
