import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import { Star, ShieldCheck, Truck, RefreshCcw, Lock } from 'lucide-react';

const MOCK_REVIEWS = [
    {
        id: 1,
        tag: 'NASAL STRIPS',
        tagColor: '#C8FF00',
        tagBg: 'black',
        stars: 5,
        title: "Finally sleeping through the night.",
        body: "Working night shifts absolutely ruined my sleep schedule. Since I started using the nasal strips, the quality of my daytime sleep has skyrocketed. No more waking up constantly.",
        name: "Suresh P.",
        city: "Delhi",
    },
    {
        id: 2,
        tag: 'MOUTH TAPE',
        tagColor: '#7B2FFF',
        tagBg: 'white',
        stars: 5,
        title: "No more dry mouth.",
        body: "Waking up with a parched throat used to be a daily guarantee for me. The mouth tape surprisingly stays on all night and my throat feels totally normal in the morning.",
        name: "Aisha R.",
        city: "Chennai",
    },
    {
        id: 3,
        tag: 'STRIPS + TAPE',
        tagColor: '#00C48C',
        tagBg: 'black',
        stars: 5,
        title: "Gym performance unlocked.",
        body: "Tbh I was skeptical, but my trainer recommended breathing strictly through my nose. Adding the nasal strips during my lifts genuinely improved my stamina. Ngl, it works!!",
        name: "Rahul K.",
        city: "Pune",
    },
    {
        id: 4,
        tag: 'NASAL STRIPS',
        tagColor: '#C8FF00',
        tagBg: 'black',
        stars: 4,
        title: "Good for allergies.",
        body: "I struggle with seasonal allergies and my nose is always blocked. These strips open everything up gently. It took a few tries to get the placement right though.",
        name: "Neha V.",
        city: "Kolkata",
    },
    {
        id: 5,
        tag: 'MOUTH TAPE',
        tagColor: '#7B2FFF',
        tagBg: 'white',
        stars: 5,
        title: "Partner is finally happy.",
        body: "I bought this for my husband because his snoring was out of control. It took him a few nights to get used to it, but the snoring has stopped completely. We are both sleeping better.",
        name: "Gaurav S.",
        city: "Jaipur",
    },
    {
        id: 6,
        tag: 'STRIPS + TAPE',
        tagColor: '#00C48C',
        tagBg: 'black',
        stars: 5,
        title: "Whoop recovery scores are up!",
        body: "I track my sleep every night. Since using the mouth tape and nasal strips together, my HRV is consistently higher and I am getting 30% more deep sleep.",
        name: "Vikram R.",
        city: "Ahmedabad",
    },
    {
        id: 7,
        tag: 'NASAL STRIPS',
        tagColor: '#C8FF00',
        tagBg: 'black',
        stars: 5,
        title: "Great for yoga.",
        body: "I find these really helpful during my morning pranayama and yoga practice. It allows me to take much fuller, deeper breaths.",
        name: "Pooja M.",
        city: "Kochi",
    },
    {
        id: 8,
        tag: 'MOUTH TAPE',
        tagColor: '#7B2FFF',
        tagBg: 'white',
        stars: 4,
        title: "Weird at first, but worth it.",
        body: "The idea of taping my mouth was intimidating. First night was strange. But a week later? Morning grogginess is gone.",
        name: "Amit J.",
        city: "Lucknow",
    },
    {
        id: 9,
        tag: 'STRIPS + TAPE',
        tagColor: '#00C48C',
        tagBg: 'black',
        stars: 5,
        title: "New parent lifesaver.",
        body: "With a newborn, any sleep I get needs to be high quality. This combo maxes out the 4 hours I manage to get.",
        name: "Simran O.",
        city: "Delhi",
    },
    {
        id: 10,
        tag: 'NASAL STRIPS',
        tagColor: '#C8FF00',
        tagBg: 'black',
        stars: 5,
        title: "Sticks well, removes easy.",
        body: "I've tried other brands that rip my skin off. Elevair stays on while I sweat but comes off easily in the shower.",
        name: "Rohan D.",
        city: "Mumbai",
    },
    {
        id: 11,
        tag: 'MOUTH TAPE',
        tagColor: '#7B2FFF',
        tagBg: 'white',
        stars: 5,
        title: "Lips feel amazing.",
        body: "The skin-infused formula is real! My lips used to get so dry and cracked. Now they feel nourished when I wake up.",
        name: "Kavya N.",
        city: "Pune",
    },
    {
        id: 12,
        tag: 'NASAL STRIPS',
        tagColor: '#C8FF00',
        tagBg: 'black',
        stars: 5,
        title: "Essential for long flights.",
        body: "Just took a 14 hour flight and wore these the whole time. Didn't feel as congested as I normally do.",
        name: "Anand C.",
        city: "Bengaluru",
    }
];

const UGC_CARDS = [
    { id: 1, handle: "@fitwithrahul", rating: 5, quote: "Breathing mechanics = fixed." },
    { id: 2, handle: "@sleep_hacker_india", rating: 5, quote: "My go-to travel essential." },
    { id: 3, handle: "@mumbai_runners", rating: 5, quote: "PRs on every run lately." },
    { id: 4, handle: "@yoga_by_priya", rating: 5, quote: "Pranayama just got better." },
    { id: 5, handle: "@tech_bro_sleeps", rating: 5, quote: "Oura ring scores are 🔥🔥." },
    { id: 6, handle: "@daily_wellness_in", rating: 5, quote: "Simple switch, huge impact." },
    { id: 7, handle: "@the_hybrid_athlete", rating: 4, quote: "Recovery is noticeably faster." }
];

const ReviewCard = ({ review }) => (
    <div className="bg-[#1A1A1F] border border-[#2A2A2A] rounded-[16px] p-6 hover:border-[#7B2FFF]/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(123,47,255,0.05)] relative overflow-hidden group mb-6 break-inside-avoid w-full">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#7B2FFF]/0 to-transparent opacity-0 group-hover:opacity-100 group-hover:via-[#7B2FFF]/20 transition-all duration-500"></div>
        <div className="flex justify-between items-center mb-5">
            <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < review.stars ? 'currentColor' : 'none'} color={i < review.stars ? 'currentColor' : '#3F3F46'} className={i >= review.stars ? 'opacity-50' : ''} />
                ))}
            </div>
            <span
                className="text-[9px] font-mono tracking-widest px-2 py-1 rounded font-bold"
                style={{ backgroundColor: review.tagBg, color: review.tagColor, border: `1px solid ${review.tagBg === 'black' ? review.tagColor + '40' : 'transparent'}` }}
            >
                {review.tag}
            </span>
        </div>
        <h4 className="font-sora font-semibold text-white text-[17px] mb-3 leading-snug">
            {review.title}
        </h4>
        <p className="text-[#A1A1AA] text-[14px] leading-relaxed mb-6">
            {review.body}
        </p>
        <div className="flex flex-col gap-1.5 pt-4 border-t border-[#2A2A2A]/50">
            <div className="flex justify-between items-center">
                <span className="text-white text-[13px] font-medium">{review.name}</span>
                <span className="text-[#00C48C] flex items-center gap-1 text-[11px] font-medium">
                    <ShieldCheck size={12} /> Verified
                </span>
            </div>
            <span className="text-[#62626C] text-[12px]">{review.city}</span>
        </div>
    </div>
);

export default function ReviewsPage() {
    return (
        <div className="bg-[#0A0A14] min-h-screen flex flex-col font-inter selection:bg-[#C8FF00] selection:text-black">
            <Navbar />

            <main className="flex-grow flex flex-col items-center w-full pt-24 md:pt-[120px]">

                {/* SECTION 3A — Hero */}
                <section className="w-full max-w-[1240px] px-6 flex flex-col items-center text-center pb-20 md:pb-32">
                    <p className="text-[#7B2FFF] text-xs font-mono tracking-widest mb-6">
                        // VERIFIED CUSTOMER REVIEWS
                    </p>
                    <h1 className="font-sora font-extrabold text-white text-4xl md:text-6xl lg:text-[72px] leading-tight mb-8">
                        Real people.<br className="md:hidden" /> Real rest.
                    </h1>
                    <p className="text-[#A1A1AA] text-lg md:text-xl max-w-2xl mb-12">
                        Over 1,200+ customers sleeping better. Here's what they said.
                    </p>

                    {/* Stat Pills */}
                    <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base font-medium">
                        <div className="bg-[#111118] border border-[#2A2A2A] rounded-full px-6 py-3 md:py-4 flex items-center text-white shadow-xl">
                            <span className="text-yellow-400 mr-2 md:mr-3 text-lg">★</span> 4.9 / 5 — Average Rating
                        </div>
                        <div className="bg-[#111118] border border-[#2A2A2A] rounded-full px-6 py-3 md:py-4 flex items-center text-white shadow-xl">
                            <span className="mr-2 md:mr-3 text-lg">👥</span> 1,200+ — Happy Customers
                        </div>
                        <div className="bg-[#111118] border border-[#2A2A2A] rounded-full px-6 py-3 md:py-4 flex items-center text-white shadow-xl">
                            <span className="mr-2 md:mr-3 text-lg">🔁</span> 87% — Repeat Purchase Rate
                        </div>
                    </div>
                </section>

                {/* SECTION 3B — Featured Reviews */}
                <section className="w-full max-w-[1240px] px-6 mb-24 md:mb-40">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

                        {/* Featured 1 */}
                        <div className="bg-[#111118] border border-[#2A2A2A] rounded-[16px] p-8 flex flex-col shadow-2xl relative overflow-hidden group hover:border-[#C8FF00]/40 transition-colors duration-500">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#C8FF00]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="flex justify-between items-start mb-8">
                                <div className="text-yellow-400 text-lg tracking-[0.2em]">★★★★★</div>
                                <span className="text-[10px] sm:text-[11px] font-mono tracking-wider px-2.5 py-1 rounded bg-[#C8FF00] text-black font-semibold">
                                    NASAL STRIPS
                                </span>
                            </div>
                            <h3 className="font-sora font-semibold text-white text-xl md:text-[22px] mb-4 leading-snug">
                                "I didn't realise how restricted my breathing was until I tried this."
                            </h3>
                            <p className="text-[#A1A1AA] text-[14px] md:text-[15px] mb-8 leading-relaxed flex-grow">
                                I've been using Elevair Nasal Strips for about three weeks now — mostly during my evening runs and before bed. The airflow difference is genuinely noticeable. I wake up feeling less groggy and my recovery after hard sessions has improved noticeably. Can't imagine going back.
                            </p>
                            <div className="flex justify-between items-end border-t border-[#2A2A2A] pt-6 mt-auto">
                                <div>
                                    <div className="text-white font-medium text-sm mb-1">Arjun M.</div>
                                    <div className="text-[#52525B] text-xs">Bengaluru</div>
                                </div>
                                <span className="text-[#00C48C] text-xs font-medium flex items-center gap-1.5 bg-[#00C48C]/10 px-2.5 py-1 rounded-full border border-[#00C48C]/20">
                                    <ShieldCheck size={14} /> Verified Buyer
                                </span>
                            </div>
                        </div>

                        {/* Featured 2 */}
                        <div className="bg-[#111118] border border-[#2A2A2A] rounded-[16px] p-8 flex flex-col shadow-2xl relative overflow-hidden group hover:border-[#7B2FFF]/40 transition-colors duration-500">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#7B2FFF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="flex justify-between items-start mb-8">
                                <div className="text-yellow-400 text-lg tracking-[0.2em]">★★★★★</div>
                                <span className="text-[10px] sm:text-[11px] font-mono tracking-wider px-2.5 py-1 rounded bg-white text-[#7B2FFF] font-bold">
                                    MOUTH TAPE
                                </span>
                            </div>
                            <h3 className="font-sora font-semibold text-white text-xl md:text-[22px] mb-4 leading-snug">
                                "My partner says I've completely stopped snoring. Life changing."
                            </h3>
                            <p className="text-[#A1A1AA] text-[14px] md:text-[15px] mb-8 leading-relaxed flex-grow">
                                I was sceptical about literally taping my mouth shut. But after the first night I woke up without the usual dry throat and my partner confirmed I wasn't snoring. Three months in now and I feel more rested than I have in years. The skin-infused formula is a bonus — my lips are noticeably softer.
                            </p>
                            <div className="flex justify-between items-end border-t border-[#2A2A2A] pt-6 mt-auto">
                                <div>
                                    <div className="text-white font-medium text-sm mb-1">Priya S.</div>
                                    <div className="text-[#52525B] text-xs">Mumbai</div>
                                </div>
                                <span className="text-[#00C48C] text-xs font-medium flex items-center gap-1.5 bg-[#00C48C]/10 px-2.5 py-1 rounded-full border border-[#00C48C]/20">
                                    <ShieldCheck size={14} /> Verified Buyer
                                </span>
                            </div>
                        </div>

                        {/* Featured 3 */}
                        <div className="bg-[#111118] border border-[#2A2A2A] rounded-[16px] p-8 flex flex-col shadow-2xl relative overflow-hidden xl:col-span-1 lg:translate-y-0 group hover:border-[#00C48C]/40 transition-colors duration-500">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00C48C]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="flex justify-between items-start mb-8">
                                <div className="text-yellow-400 text-lg tracking-[0.2em]">★★★★★</div>
                                <div className="flex gap-2">
                                    <span className="text-[10px] sm:text-[11px] font-mono tracking-wider px-2.5 py-1 rounded bg-[#00C48C]/10 text-[#00C48C] border border-[#00C48C]/30 font-semibold">
                                        BOTH PRODUCTS
                                    </span>
                                </div>
                            </div>
                            <h3 className="font-sora font-semibold text-white text-xl md:text-[22px] mb-4 leading-snug">
                                "Using both together is the unlock. Deep sleep every night."
                            </h3>
                            <p className="text-[#A1A1AA] text-[14px] md:text-[15px] mb-8 leading-relaxed flex-grow">
                                I started with the nasal strips during workouts and then added the mouth tape for sleep. Together they've completely transformed my breathing. My sleep tracker shows I'm spending more time in deep sleep and my morning HRV scores are consistently higher. This is the real deal.
                            </p>
                            <div className="flex justify-between items-end border-t border-[#2A2A2A] pt-6 mt-auto">
                                <div>
                                    <div className="text-white font-medium text-sm mb-1">Karan D.</div>
                                    <div className="text-[#52525B] text-xs">Hyderabad</div>
                                </div>
                                <span className="text-[#00C48C] text-xs font-medium flex items-center gap-1.5 bg-[#00C48C]/10 px-2.5 py-1 rounded-full border border-[#00C48C]/20">
                                    <ShieldCheck size={14} /> Verified Buyer
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3C — Reviews Masonry Grid */}
                <section className="w-full max-w-[1240px] px-6 mb-24 md:mb-40">
                    <div className="w-full columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
                        {MOCK_REVIEWS.map((review) => (
                            <ReviewCard key={review.id} review={review} />
                        ))}
                    </div>
                </section>

                {/* SECTION 3D — Photo/Social Proof Strip */}
                <section className="w-full mb-32 md:mb-40 flex flex-col items-center">
                    <p className="text-[#7B2FFF] text-xs font-mono tracking-widest mb-10 border border-[#7B2FFF]/30 px-4 py-1.5 rounded-full bg-[#7B2FFF]/5">
                        // AS SHARED ON SOCIAL
                    </p>

                    <div
                        className="w-full overflow-hidden cursor-default relative py-4 scroll-strip-container"
                        style={{
                            maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)'
                        }}
                    >
                        <div
                            className="flex flex-nowrap gap-[20px] w-max pr-[20px] scroll-strip-track"
                            style={{
                                animation: 'scrollStrip 32s linear infinite'
                            }}
                        >
                            {[...UGC_CARDS, ...UGC_CARDS].map((card, index) => (
                                <div
                                    key={`${card.id}-${index}`}
                                    className="w-[280px] shrink-0 bg-[#111118] rounded-[12px] p-6 border border-[#2A2A2A] group hover:border-[#7B2FFF]/40 transition-all duration-300 relative overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_32px_rgba(123,47,255,0.1)]"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#7B2FFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                    <div className="flex items-center gap-4 mb-4 relative z-10">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7B2FFF]/30 to-[#C8FF00]/30 p-[2px]">
                                            <div className="w-full h-full rounded-full bg-[#1A1A1F] flex items-center justify-center">
                                                <div className="w-4 h-4 bg-[#2A2A2A] rounded-full"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex text-yellow-400 text-[10px] mb-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={10} fill={i < card.rating ? 'currentColor' : 'none'} color={i < card.rating ? 'currentColor' : '#3F3F46'} className={i >= card.rating ? 'opacity-50' : ''} />
                                                ))}
                                            </div>
                                            <div className="text-[#A1A1AA] text-xs font-medium">{card.handle}</div>
                                        </div>
                                    </div>
                                    <p className="font-sora text-white text-[15px] relative z-10 leading-relaxed">
                                        "{card.quote}"
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 3E — Trust Badges Bar */}
                <section className="w-full bg-[#111118] border-y border-[#2A2A2A]">
                    <div className="max-w-[1240px] mx-auto px-6 py-10 md:py-12">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 text-center">
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-[#00C48C]/10 flex items-center justify-center mb-1">
                                    <ShieldCheck className="text-[#00C48C]" size={24} />
                                </div>
                                <span className="text-white font-medium text-sm md:text-[15px]">Verified Purchases Only</span>
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-1">
                                    <Lock className="text-white" size={22} />
                                </div>
                                <span className="text-white font-medium text-sm md:text-[15px]">Secure & Safe Checkout</span>
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-1">
                                    <Truck className="text-white" size={24} />
                                </div>
                                <span className="text-white font-medium text-sm md:text-[15px]">COD Available Across India</span>
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-1">
                                    <RefreshCcw className="text-white" size={22} />
                                </div>
                                <span className="text-white font-medium text-sm md:text-[15px]">Easy Returns</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECTION 3F — Final CTA */}
                <section className="w-full py-24 md:py-32 flex flex-col items-center text-center px-6 relative overflow-hidden">
                    {/* Background glow for CTA */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#7B2FFF] opacity-[0.03] blur-[100px] rounded-full pointer-events-none"></div>

                    <div className="max-w-[800px] relative z-10 w-full">
                        <h2 className="font-sora font-bold text-white text-3xl md:text-5xl lg:text-[56px] leading-tight mb-6">
                            Ready to write your own review?
                        </h2>
                        <p className="text-[#A1A1AA] text-lg md:text-xl mb-12 max-w-lg mx-auto">
                            Try Elevair risk-free. COD available. Ships in 2–4 days.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link
                                to="/products/premium-nose-strips"
                                className="w-full sm:w-auto bg-[#C8FF00] hover:bg-[#b0e600] text-black font-sora font-semibold py-4 px-8 md:px-10 rounded-full transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
                            >
                                Shop Nasal Strips
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                            <Link
                                to="/products/premium-mouth-tape"
                                className="w-full sm:w-auto bg-white hover:bg-gray-200 text-[#0A0A14] font-sora font-semibold py-4 px-8 md:px-10 rounded-full transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
                            >
                                Shop Mouth Tape
                                <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </Link>
                        </div>
                    </div>
                </section>

            </main>
            <Footer />

            <style jsx="true" global="true">{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                @keyframes scrollStrip {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .scroll-strip-container:hover .scroll-strip-track {
                    animation-play-state: paused !important;
                }
            `}</style>
        </div>
    );
}
