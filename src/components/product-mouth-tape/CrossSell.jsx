import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CrossSell() {
    const sectionRef = useRef(null);
    const textRef = useRef(null);
    const cardRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(textRef.current, {
                opacity: 0,
                x: -40,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                }
            });

            gsap.from(cardRef.current, {
                opacity: 0,
                x: 40,
                duration: 0.8,
                delay: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 md:py-32 bg-[#0A0A14] overflow-hidden border-t border-[rgba(123,97,255,0.05)]">
            <div className="max-w-[1200px] mx-auto px-6 w-full">

                <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-8">

                    <div ref={textRef} className="flex-1 max-w-[500px]">
                        <h3 className="font-fira text-[#7B61FF] text-[0.7rem] tracking-[0.12em] uppercase mb-4">
                            // BETTER TOGETHER
                        </h3>
                        <h2 className="font-sora font-bold text-[clamp(2.5rem,4vw,3.5rem)] text-[#E8E6F0] tracking-[-0.02em] leading-[1.1] mb-6">
                            Breathing is a 24/7 job.
                        </h2>
                        <p className="font-instrument italic text-[1.5rem] text-[rgba(232,230,240,0.6)] mb-8">
                            "We've got the day shift covered."
                        </p>
                        <p className="font-sora text-[1rem] text-[rgba(232,230,240,0.5)] mb-8 leading-[1.6]">
                            While mouth tape optimizes your overnight recovery, our premium nose strips deliver maximum airflow for daytime athletic performance and focus. Complete the protocol.
                        </p>
                        <Link
                            to="/products/premium-nose-strips"
                            className="inline-flex items-center gap-2 bg-[#7B61FF] text-white font-sora font-semibold text-[0.95rem] py-4 px-8 rounded-full hover:bg-[#6A52DE] transition-colors duration-300 group"
                        >
                            Explore Nose Strips
                            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <div ref={cardRef} className="flex-1 w-full max-w-[500px]">
                        <Link to="/products/premium-nose-strips" className="block relative group rounded-[2rem] bg-[#18181B] border border-[rgba(232,230,240,0.08)] p-8 overflow-hidden transition-all duration-500 hover:border-[rgba(232,230,240,0.2)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#18181B] via-[rgba(123,97,255,0.05)] to-[rgba(200,255,0,0.05)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <img
                                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
                                alt="Elevair Nose Strips"
                                className="w-full aspect-[4/3] object-cover rounded-[1rem] mb-8 grayscale group-hover:grayscale-0 transition-all duration-700"
                            />

                            <h4 className="font-sora font-bold text-[1.4rem] text-[#E8E6F0] mb-2 group-hover:text-white transition-colors">
                                Elevair Nose Strips
                            </h4>
                            <p className="font-sora text-[1rem] text-[rgba(232,230,240,0.6)] group-hover:text-[rgba(232,230,240,0.8)] transition-colors">
                                For daytime performance.
                            </p>

                            <div className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center border border-[rgba(232,230,240,0.1)] group-hover:bg-[#E8E6F0] group-hover:border-[#E8E6F0] transition-colors duration-300">
                                <ArrowRight size={20} className="text-[#E8E6F0] group-hover:text-[#111116] transition-colors" />
                            </div>
                        </Link>
                    </div>

                </div>

            </div>
        </section>
    );
}
