import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

const shufflerData = [
    { id: 1, label: "Nasal Resistance", val: "↓ 62%" },
    { id: 2, label: "O₂ Per Breath", val: "↑ Optimised" },
    { id: 3, label: "Airway Opening", val: "+8mm wider" }
];

const messages = [
    "> Lactate clearance: ACCELERATING...",
    "> Muscle O₂ saturation: PEAK",
    "> Heart rate recovery: -22% faster",
    "> Next session readiness: 94%",
    "> Strip adhesion: HOLDING",
    "> Breath efficiency: OPTIMAL"
];

function ShufflerCard() {
    const [cards, setCards] = useState(shufflerData);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards(prev => {
                const newArr = [...prev];
                const last = newArr.pop();
                newArr.unshift(last);
                return newArr;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-[#F0EFF4] border border-[#7B61FF]/10 rounded-[2rem] shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-8 flex flex-col h-[400px]">
            <h3 className="font-sora font-semibold text-2xl text-[#0A0A14] mb-2">Instant Airflow Upgrade</h3>
            <p className="font-sora text-sm text-[#0A0A14]/70 mb-8">Feel the difference before you take your first step.</p>

            <div className="relative flex-1 mt-4">
                {cards.map((item, index) => {
                    const isBottom = index === 2;
                    const isMiddle = index === 1;

                    return (
                        <div
                            key={item.id}
                            className="absolute w-full bg-white border-l-4 border-l-[#7B61FF] shadow-sm rounded-xl p-4 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                            style={{
                                top: `${index * 16}px`,
                                transform: `scale(${1 - index * 0.05})`,
                                opacity: isBottom ? 0.3 : (isMiddle ? 0.7 : 1),
                                zIndex: 10 - index
                            }}
                        >
                            <div className="font-sora text-xs text-[#0A0A14]/50 uppercase tracking-widest">{item.label}</div>
                            <div className="font-fira font-bold text-xl text-[#7B61FF] mt-1">{item.val}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function TypewriterCard() {
    const [msgIndex, setMsgIndex] = useState(0);
    const [text, setText] = useState("");
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
        const currentMsg = messages[msgIndex];
        let timeout;

        if (isTyping) {
            if (text.length < currentMsg.length) {
                timeout = setTimeout(() => {
                    setText(currentMsg.slice(0, text.length + 1));
                }, 50);
            } else {
                setIsTyping(false);
                timeout = setTimeout(() => {
                    setText("");
                    setMsgIndex((prev) => (prev + 1) % messages.length);
                    setIsTyping(true);
                }, 1500);
            }
        }
        return () => clearTimeout(timeout);
    }, [text, isTyping, msgIndex]);

    return (
        <div className="bg-[#F0EFF4] border border-[#7B61FF]/10 rounded-[2rem] shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-8 flex flex-col h-[400px]">
            <h3 className="font-sora font-semibold text-2xl text-[#0A0A14] mb-2">Train Harder, Recover Faster</h3>
            <p className="font-sora text-sm text-[#0A0A14]/70 mb-6 italic">More oxygen per breath. Quicker muscle turnaround.</p>

            <div className="bg-[#0A0A14] rounded-xl flex-1 p-5 flex flex-col overflow-hidden relative">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-[#7B61FF] opacity-80" style={{ animation: 'breath-pulse var(--breath-duration) ease-in-out infinite' }}></div>
                    <span className="font-fira text-xs font-bold text-[#7B61FF] tracking-widest">LIVE FEED</span>
                </div>
                <div className="font-fira text-sm text-[#E8E6F0] mt-2">
                    {text}<span className="inline-block w-[8px] h-[15px] bg-[#7B61FF] ml-1 animate-pulse"></span>
                </div>
            </div>
        </div>
    );
}

function SchedulerCard() {
    const containerRef = useRef();

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1 });

            const cursor = ".svg-cursor";
            const days = gsap.utils.toArray(".day-cell");
            const scorePanel = ".score-panel";
            const scoreVal = ".score-val";
            const lockBtn = ".lock-btn";

            tl.set(cursor, { x: -40, y: 10, opacity: 0 });
            tl.set(days, { backgroundColor: "transparent", color: "#0A0A14", borderColor: "rgba(10,10,20,0.1)" });
            tl.set(scorePanel, { opacity: 0, y: 10 });
            tl.set(scoreVal, { innerHTML: 0 });
            tl.set(lockBtn, { boxShadow: "none", backgroundColor: "transparent", color: "#7B61FF" });

            tl.to(cursor, { opacity: 1, duration: 0.3 })
                .to(cursor, { x: 42, y: 15, duration: 0.8, ease: "power2.inOut" })

            tl.to(cursor, { scale: 0.85, duration: 0.1, yoyo: true, repeat: 1 })
            tl.to(days[1], { backgroundColor: "#7B61FF", color: "#FFF", duration: 0.2 }, "-=0.2")

            tl.to(cursor, { x: 210, duration: 1.2, ease: "power1.inOut" }, "+=0.3")
            tl.to(days.slice(2), { backgroundColor: "#7B61FF", color: "#FFF", duration: 0.1, stagger: 0.15 }, "-=1.2")
            tl.to(days[0], { backgroundColor: "#7B61FF", color: "#FFF", duration: 0.1 }, "-=0.3")

            tl.to(cursor, { x: 80, y: 90, duration: 0.7, ease: "power2.inOut" }, "+=0.2")
            tl.to(scorePanel, { opacity: 1, y: 0, duration: 0.4 }, "-=0.5")
            tl.to(scoreVal, {
                innerHTML: 94, duration: 0.8, snap: { innerHTML: 1 }, ease: "power2.out"
            })

            tl.to(cursor, { x: 120, y: 150, duration: 0.6, ease: "power2.inOut" }, "+=0.5")
            tl.to(cursor, { scale: 0.85, duration: 0.1, yoyo: true, repeat: 1 })
            tl.to(lockBtn, { backgroundColor: "#7B61FF", color: "#FFF", boxShadow: "0 0 20px rgba(123, 97, 255, 0.5)", duration: 0.3 }, "-=0.1")

            tl.to(cursor, { opacity: 0, duration: 0.4 }, "+=1.5")

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="bg-[#F0EFF4] border border-[#7B61FF]/10 rounded-[2rem] shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-8 flex flex-col h-[400px] relative">
            <h3 className="font-sora font-semibold text-2xl text-[#0A0A14] mb-2">Sleep Like a Champion</h3>
            <p className="font-instrument italic text-[1.1rem] text-[#0A0A14]/70 mb-6 leading-snug">"You spend 1/3 of your life sleeping. Why not sleep better than your opponent?"</p>

            <div className="relative flex-1 mt-2">
                <div className="flex justify-between gap-1 mb-6">
                    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                        <div key={i} className="day-cell w-8 h-8 rounded-lg border border-[#0A0A14]/10 flex items-center justify-center font-sora text-sm font-semibold text-[#0A0A14] transition-colors">
                            {d}
                        </div>
                    ))}
                </div>

                <div className="score-panel text-center mb-6">
                    <div className="font-sora text-[10px] tracking-widest uppercase text-[#0A0A14]/50 mb-1">Recovery Score</div>
                    <div className="font-fira font-bold text-4xl text-[#7B61FF]"><span className="score-val">0</span> / 100</div>
                </div>

                <div className="flex justify-center">
                    <div className="lock-btn border-2 border-[#7B61FF] text-[#7B61FF] font-sora text-xs font-bold uppercase tracking-widest py-2 px-6 rounded-full transition-all">
                        Lock Protocol
                    </div>
                </div>

                <svg
                    className="svg-cursor absolute pointer-events-none z-50 top-0 left-0"
                    width="24" height="24" viewBox="0 0 24 24" fill="none"
                    style={{ transformOrigin: "top left" }}
                >
                    <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 01.35-.15h6.42c.45 0 .67-.54.35-.85L5.5 3.21z"
                        fill="rgba(123,97,255,0.2)" stroke="#7B61FF" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
            </div>
        </div>
    );
}

export default function Features() {
    return (
        <section className="py-24 px-6 md:px-20 bg-[#F0EFF4] w-full">
            <div className="max-w-[1200px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-sora font-semibold text-3xl md:text-5xl text-[#0A0A14] mb-4">Engineered for every breath.</h2>
                    <p className="font-instrument italic text-2xl md:text-4xl text-[#0A0A14]/60">"Three reasons 100,000 athletes made the switch."</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-6">
                    <ShufflerCard />
                    <TypewriterCard />
                    <SchedulerCard />
                </div>
            </div>
        </section>
    );
}
