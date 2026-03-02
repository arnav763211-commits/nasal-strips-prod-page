import { useState, useEffect } from 'react';

export default function StickyBuyBar() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show bar when scrolled past 600px
            if (window.scrollY > 600) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div
            className={`
                fixed bottom-0 left-0 w-full z-50 md:hidden bg-[#18181B] bg-opacity-90 backdrop-blur-xl border-t border-[rgba(232,230,240,0.1)] p-4
                transition-transform duration-300 ease-in-out
                ${isVisible ? 'translate-y-0' : 'translate-y-full'}
            `}
        >
            <div className="flex items-center justify-between">
                <div className="flex flex-col">
                    <span className="font-sora font-bold text-[0.95rem] text-[#E8E6F0]">Premium Mouth Tape</span>
                    <span className="font-sora font-semibold text-[0.8rem] text-[#7B61FF]">From $19.99</span>
                </div>

                <button
                    onClick={scrollToTop}
                    className="bg-[#C8FF00] hover:bg-[#d4ff1a] text-[#111116] font-sora font-bold text-[0.9rem] py-3 px-6 rounded-full transition-colors whitespace-nowrap"
                >
                    Configure Pack
                </button>
            </div>
        </div>
    );
}
