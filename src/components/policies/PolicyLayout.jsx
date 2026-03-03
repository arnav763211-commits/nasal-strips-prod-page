import { useEffect } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import ScrollProgressBar from '../shared/ScrollProgressBar';

export default function PolicyLayout({ title, label, subheading, lastUpdated, children }) {
    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = `${title} | Elevair`;
    }, [title]);

    return (
        <div className="min-h-screen bg-[#0A0A14] text-[#E8E6F0] selection:bg-[#7B61FF] selection:text-white pb-20 md:pb-0 overflow-x-hidden pt-24 md:pt-[120px]">
            <ScrollProgressBar />
            <Navbar />

            <main className="w-full relative z-10 px-6 md:px-20 mb-32">
                {/* Hero section */}
                <div className="max-w-[720px] mx-auto text-center mt-12 mb-16">
                    <div className="font-fira text-[#7B61FF] text-xs md:text-sm font-bold tracking-[0.2em] mb-4 uppercase">
                        {label}
                    </div>
                    <h1 className="font-sora font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
                        {title}
                    </h1>
                    {subheading && (
                        <p className="font-instrument italic text-[#E8E6F0]/80 text-xl md:text-2xl mb-8 leading-relaxed">
                            {subheading}
                        </p>
                    )}
                    {lastUpdated && (
                        <div className="font-fira text-[#E8E6F0]/40 text-xs md:text-sm uppercase tracking-wider mt-4">
                            Last Updated: {lastUpdated}
                        </div>
                    )}
                </div>

                {/* Body content */}
                <div className="max-w-[720px] mx-auto text-[16px] md:text-[18px] leading-relaxed relative">
                    {children}
                </div>
            </main>

            <Footer />
        </div>
    );
}
