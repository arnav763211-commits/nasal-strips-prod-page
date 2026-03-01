import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Shield, Truck, Banknote, Users } from 'lucide-react';

export default function TrustBar() {
    const barRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".trust-item",
                { y: 15, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.08,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: barRef.current,
                        start: "top 95%",
                    }
                }
            );
        }, barRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={barRef} className="w-full bg-[#18181B] border-y border-[rgba(123,97,255,0.1)] py-5 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 overflow-x-auto scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
                <div className="flex items-center justify-between min-w-max gap-8 px-2">

                    <div className="trust-item flex items-center gap-2.5">
                        <Shield size={18} className="text-[#7B61FF]" />
                        <span className="font-sora text-[0.8rem] text-[#E8E6F0]/60 tracking-[0.05em] uppercase">CE Certified</span>
                    </div>

                    <div className="trust-item w-[1px] h-4 bg-white/10 hidden md:block"></div>

                    <div className="trust-item flex items-center gap-2.5">
                        <Shield size={18} className="text-[#7B61FF]" />
                        <span className="font-sora text-[0.8rem] text-[#E8E6F0]/60 tracking-[0.05em] uppercase">RoHS Certified</span>
                    </div>

                    <div className="trust-item w-[1px] h-4 bg-white/10 hidden md:block"></div>

                    <div className="trust-item flex items-center gap-2.5">
                        <Truck size={18} className="text-[#7B61FF]" />
                        <span className="font-sora text-[0.8rem] text-[#E8E6F0]/60 tracking-[0.05em] uppercase">1–3 Day Delivery</span>
                    </div>

                    <div className="trust-item w-[1px] h-4 bg-white/10 hidden md:block"></div>

                    <div className="trust-item flex items-center gap-2.5">
                        <Banknote size={18} className="text-[#7B61FF]" />
                        <span className="font-sora text-[0.8rem] text-[#E8E6F0]/60 tracking-[0.05em] uppercase">COD Available</span>
                    </div>

                    <div className="trust-item w-[1px] h-4 bg-white/10 hidden md:block"></div>

                    <div className="trust-item flex items-center gap-2.5">
                        <Users size={18} className="text-[#7B61FF]" />
                        <span className="font-sora text-[0.8rem] text-[#E8E6F0]/60 tracking-[0.05em] uppercase">100K+ Athletes</span>
                    </div>

                </div>
            </div>
        </section>
    );
}
