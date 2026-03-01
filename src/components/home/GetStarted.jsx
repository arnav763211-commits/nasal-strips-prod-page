import { Shield, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GetStarted() {
    return (
        <section className="bg-gradient-to-b from-[#0A0A14] to-[#18181B] w-full py-32 px-6 flex flex-col items-center">
            <h2 className="font-instrument italic text-[#E8E6F0] mb-6 text-center" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)' }}>
                Start at ₹499.
            </h2>
            <p className="font-sora text-[#E8E6F0]/60 text-center max-w-[500px] mb-12 text-lg leading-relaxed">
                No subscriptions. No lock-in. Just better breathing, shipped to your door in 1–3 days.
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center w-full max-w-[800px] mb-16">
                <Link to="/products/premium-nose-strips" className="flex-1 text-center bg-[#7B61FF] text-white font-sora font-semibold py-5 rounded-full plasma-glow magnetic-button transition-all">
                    Buy Nose Strips — ₹499
                </Link>
                <Link to="/products/premium-mouth-tape" className="flex-1 text-center bg-transparent border-2 border-[#7B61FF] text-[#7B61FF] hover:bg-[#7B61FF]/10 font-sora font-semibold py-5 rounded-full hover:shadow-[0_0_20px_rgba(123,97,255,0.3)] transition-all magnetic-button">
                    Buy Mouth Tape — ₹499
                </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 items-center font-fira text-[0.85rem] text-[#E8E6F0]/40 tracking-[0.08em] uppercase text-center">
                <span>CE Certified</span>
                <span className="hidden md:inline">·</span>
                <span>RoHS Certified</span>
                <span className="hidden md:inline">·</span>
                <span>Ships Across India in 1–3 Days</span>
            </div>
        </section>
    );
}
