import { useEffect, useRef } from 'react';
import { ShieldCheck, Truck, Banknote, Leaf } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TrustBar() {
    const barRef = useRef(null);
    const itemsRef = useRef([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(itemsRef.current,
                { y: 20, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
                    scrollTrigger: {
                        trigger: barRef.current,
                        start: "top 90%",
                    }
                }
            );
        }, barRef);

        return () => ctx.revert();
    }, []);

    const items = [
        { icon: ShieldCheck, text: "CE Certified" },
        { icon: ShieldCheck, text: "RoHS Certified" },
        { icon: Truck, text: "1\u20133 Day Delivery" },
        { icon: Banknote, text: "COD Available" },
        { icon: Leaf, text: "Latex-Free" }
    ];

    return (
        <section ref={barRef} className="w-full bg-[#18181B] border-y border-[rgba(232,230,240,0.05)] py-[1.2rem] overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-between gap-y-4 gap-x-8">
                    {items.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                ref={el => itemsRef.current[index] = el}
                                className="flex items-center gap-[0.6rem] group"
                            >
                                <Icon size={18} className="text-[#7B61FF] group-hover:scale-110 transition-transform duration-300" />
                                <span className="font-sora font-semibold text-[0.7rem] sm:text-[0.8rem] text-[rgba(232,230,240,0.65)] tracking-[0.04em] whitespace-nowrap uppercase group-hover:text-[#E8E6F0] transition-colors duration-300">
                                    {item.text}
                                </span>
                                {index < items.length - 1 && (
                                    <div className="hidden md:block w-[1px] h-[16px] bg-[rgba(232,230,240,0.1)] ml-8"></div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
