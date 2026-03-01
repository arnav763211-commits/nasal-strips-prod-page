const testimonials = [
    { name: "Arjun M.", role: "Cyclist", quote: "Felt it on the very first ride." },
    { name: "Priya K.", role: "Yoga", quote: "Nose breathing finally clicked for me." },
    { name: "Dev S.", role: "CrossFit", quote: "Recovery is noticeably faster between sets." },
    { name: "Meera R.", role: "Runner", quote: "Complete game changer for interval training." },
    { name: "Rohit T.", role: "Football", quote: "Never mouth-breathe mid-match anymore." },
    { name: "Anika S.", role: "Swimmer", quote: "Better breathing = better times. Simple." },
    { name: "Karan P.", role: "Weightlifting", quote: "More oxygen through every heavy set." },
    { name: "Divya L.", role: "Sleep issues", quote: "First full night of deep sleep in months." }
];

export default function SocialProof() {
    return (
        <section className="bg-[#0A0A14] w-full py-32 overflow-hidden border-t border-[#7B61FF]/10">
            <div className="text-center mb-16 px-6">
                <h2 className="font-sora font-bold text-[clamp(3rem,7vw,6rem)] text-[#7B61FF] leading-none mb-2 mt-0">100,000+</h2>
                <p className="font-sora text-[#E8E6F0] text-xl md:text-2xl mb-4">athletes breathing better.</p>
                <div className="font-fira text-[#E8E6F0]/50 tracking-[0.1em] text-xs">
          // verified purchases · delivered across India
                </div>
            </div>

            <div className="relative w-full overflow-hidden flex whitespace-nowrap group">
                <div style={{ animation: 'ticker 30s linear infinite' }} className="flex w-max shrink-0 hover:[animation-play-state:paused]">
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <div key={i} className="bg-[#18181B] rounded-full px-6 py-4 flex items-center gap-4 mx-3 min-w-[350px] border border-white/5 whitespace-normal shrink-0 transition-transform hover:scale-[1.02]">
                            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-gradient-to-br from-[#7B61FF] to-[#3B2D80] text-white font-sora font-bold">
                                {t.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                    <span className="font-sora font-semibold text-[#E8E6F0] leading-none">{t.name}</span>
                                    <span className="font-fira text-[#7B61FF] text-[10px] uppercase tracking-wider leading-none">{t.role}</span>
                                </div>
                                <p className="font-sora text-[#E8E6F0]/60 text-sm mt-1 mb-0 leading-snug">"{t.quote}"</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
