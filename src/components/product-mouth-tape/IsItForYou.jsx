import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const QUESTIONS = [
    {
        q: "Still Tired After Sleeping?",
        a: "That's not rest. That's mouth breathing. And it's quietly wrecking your recovery."
    },
    {
        q: "Nose Feels Blocked at Night?",
        a: "So your mouth picks up the slack \u2014 ruining hydration, triggering snoring, and lowering oxygen levels while you sleep."
    },
    {
        q: "Waking Up With Dry Mouth?",
        a: "That's a huge red flag. Open-mouth breathing changes oral bacteria \u2014 and not in a good way."
    },
    {
        q: "Interrupted Sleep?",
        a: "Even without remembering it, mouth breathing fragments your sleep cycles and keeps you from hitting deep, healing rest."
    },
    {
        q: "Want a Natural Fix?",
        a: "No pills. No devices. Just a special tape that gently trains your body to breathe how it's biologically wired to: nose-only."
    }
];

export default function IsItForYou() {
    const [openIndex, setOpenIndex] = useState(null);
    const sectionRef = useRef(null);
    const pillsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(pillsRef.current,
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.5)",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section ref={sectionRef} className="py-24 md:py-32 bg-[#111116] overflow-hidden">
            <div className="max-w-[800px] mx-auto px-6 w-full flex flex-col items-center">

                <h2 className="font-sora font-black text-[clamp(2.2rem,5vw,4rem)] text-[#FFFFFF] uppercase tracking-[-0.01em] leading-[1.1] mb-12 md:mb-16 text-center">
                    IS ELEVAIR MOUTH TAPE FOR YOU?
                </h2>

                <div className="flex flex-col gap-3 w-full">
                    {QUESTIONS.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                ref={el => pillsRef.current[index] = el}
                                className="w-full bg-[#1A1A1F] transition-all duration-200 cursor-pointer overflow-hidden rounded-[14px]"
                                style={{
                                    border: isOpen ? '1px solid rgba(123,47,255,0.4)' : '1px solid #2A2A35'
                                }}
                                onClick={() => toggle(index)}
                            >
                                <div className="flex items-center justify-between p-[24px]">
                                    <h3 className="font-sora font-bold text-[17px] text-white pr-4">
                                        {item.q}
                                    </h3>
                                    <div className={`transition-colors duration-200 ml-4 flex-shrink-0 ${isOpen ? 'text-white' : 'text-[#888888]'}`}>
                                        <ChevronDown
                                            size={20}
                                            style={{
                                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                                transition: 'transform 0.3s ease'
                                            }}
                                        />
                                    </div>
                                </div>
                                <div
                                    className="accordion-content"
                                    style={{
                                        maxHeight: isOpen ? '500px' : '0px',
                                        opacity: isOpen ? 1 : 0,
                                        overflow: 'hidden',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <div className="p-[0_24px_24px_24px] font-sora font-normal text-[15px] text-[#A0A0A0] leading-[1.7]">
                                        {item.a}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
