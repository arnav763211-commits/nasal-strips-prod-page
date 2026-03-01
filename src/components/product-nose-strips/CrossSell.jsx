import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function CrossSell() {
    const cardRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;

        const handleMouseMove = (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        };

        const handleMouseLeave = () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        };

        if (card) {
            card.addEventListener('mousemove', handleMouseMove);
            card.addEventListener('mouseleave', handleMouseLeave);
            card.style.transition = 'transform 0.1s ease-out';
        }

        return () => {
            if (card) {
                card.removeEventListener('mousemove', handleMouseMove);
                card.removeEventListener('mouseleave', handleMouseLeave);
            }
        };
    }, []);

    return (
        <section className="py-24 px-6 lg:px-12 w-full bg-gradient-to-b from-[#0A0A14] to-[#18181B] flex flex-col items-center">

            <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3.2rem)] text-[#E8E6F0] tracking-[-0.02em] text-center mb-2">
                Complete the protocol.
            </h2>
            <p className="font-serif italic text-2xl text-[#7B61FF] text-center mb-16">
                "Nose strips open the passage. Mouth tape keeps it closed."
            </p>

            <div
                ref={cardRef}
                className="w-full max-w-[600px] bg-[#18181B] rounded-[2rem] border border-[rgba(123,97,255,0.15)] p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start group hover:shadow-[0_0_30px_rgba(123,97,255,0.15)] transition-shadow duration-500"
            >
                <img
                    src="https://www.elevair.in/cdn/shop/files/Gemini_Generated_Image_rt3g9rrt3g9rrt3g_1_83af7d4f-ad86-4f02-a066-30790f49df66.png?v=1767525674&width=416"
                    alt="Premium Mouth Tape"
                    className="w-[140px] h-[140px] rounded-[1.5rem] object-cover shrink-0 pointer-events-none"
                />

                <div className="flex flex-col flex-1 text-center md:text-left h-full justify-between gap-4 md:gap-0">
                    <div>
                        <h3 className="font-sora font-bold text-2xl text-[#E8E6F0] mb-1">Premium Mouth Tape</h3>
                        <p className="font-sora font-semibold text-[#7B61FF] mb-3 text-sm">From ₹499</p>
                        <p className="font-sora text-[#E8E6F0]/60 text-sm leading-[1.6]">
                            The perfect partner to your nose strips. Close your mouth. Lock in nasal breathing all night.
                        </p>
                    </div>

                    <div className="mt-4 md:mt-auto">
                        <Link
                            to="/products/premium-mouth-tape"
                            className="inline-block px-6 py-2.5 rounded-full border border-[#7B61FF] text-[#7B61FF] font-sora font-semibold text-sm hover:bg-[#7B61FF] hover:text-white transition-colors"
                        >
                            Shop Mouth Tape →
                        </Link>
                    </div>
                </div>
            </div>

        </section>
    );
}
