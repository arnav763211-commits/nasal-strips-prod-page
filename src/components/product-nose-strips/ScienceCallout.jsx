import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ScienceCallout() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax Background Texture
            gsap.to(".science-texture", {
                yPercent: 15,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });

            // Word reveal
            gsap.fromTo(".science-word",
                { opacity: 0, y: 20 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.07,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%"
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Helper to split text into spans
    const splitText = (text, customSpanClasses = "") => {
        return text.split(" ").map((word, i) => {
            let isOxygen = word.replace(/[.,]/g, '').toLowerCase() === 'oxygen';
            return (
                <span
                    key={i}
                    className={`science-word inline-block mr-[0.3em] ${isOxygen ? 'text-[#7B61FF] plasma-glow ' + customSpanClasses : customSpanClasses}`}
                    style={isOxygen ? { textShadow: "0 0 15px rgba(123,97,255,0.5)" } : {}}
                >
                    {word}
                </span>
            );
        });
    };

    return (
        <section ref={sectionRef} className="relative w-full bg-[#0A0A14] py-32 px-6 lg:px-12 flex flex-col items-center overflow-hidden">

            {/* Texture Layer */}
            <img
                src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&q=50"
                alt="Science Texture"
                className="science-texture absolute inset-0 w-full h-[120%] object-cover object-center top-[-10%] opacity-[0.04] pointer-events-none"
            />

            <div className="relative z-10 max-w-[1200px] mx-auto text-center flex flex-col gap-6">
                <span className="font-fira text-xs text-[#7B61FF] tracking-[0.15em] uppercase">
          // THE MECHANISM
                </span>

                <div className="flex flex-col gap-2 relative">
                    <p className="font-sora font-bold text-[clamp(1.8rem,3.5vw,3rem)] text-[#E8E6F0]/40 leading-[1.2] tracking-[-0.02em]">
                        {splitText("Spring-flex bands. Wider passages.")}
                    </p>
                    <p className="font-serif italic text-[clamp(2.5rem,5vw,5rem)] text-[#E8E6F0] leading-[1.1]">
                        {splitText("More oxygen. Better everything.")}
                    </p>
                </div>
            </div>

        </section>
    );
}
