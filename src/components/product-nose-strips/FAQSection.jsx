import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Plus } from 'lucide-react';

const FAQS = [
    {
        q: "Who is Elevair for?",
        a: "Everyone. If you train, compete, or just want to perform at your best, Elevair Nasal Strips are for you. We thought we were good at breathing through our noses until we tried Elevair and discovered a whole new level of airflow we'd been missing. Designed for athletes and active individuals — it keeps your nose open so you can push harder, recover faster, and stay in the zone."
    },
    {
        q: "How long can I wear Elevair?",
        a: "We recommend a maximum of 8–10 hours for hygiene purposes. If you're using it for workouts, remove it before showering. For those with conditions like a deviated septum or nasal valve collapse, consider switching to a new strip every 8 hours."
    },
    {
        q: "Where do you ship?",
        a: "We currently ship within India, and we're working on expanding our delivery areas soon."
    },
    {
        q: "Is it safe?",
        a: "Yes. Elevair Nasal Strips have received CE and RoHS certification, ensuring the highest safety and quality standards."
    },
    {
        q: "How does it work?",
        a: "The flexible, spring-like bands embedded in the adhesive strip adhere to the bridge of your nose. Once applied, these bands exert a gentle outward pull on the sides of your nose, widening the nasal passages and reducing airflow resistance. More airflow, more oxygen, better performance — no drugs, no discomfort."
    },
    {
        q: "Can I use it for my workouts?",
        a: "Absolutely. Nose breathing during activity is more crucial than you might realise. It boosts oxygen absorption, lowers heart rate, and optimises performance. Elevair is designed for a wide range of sports — football, yoga, motocross, CrossFit. Just apply at least 30 minutes before you start sweating. The longer before you sweat, the stronger the bond."
    },
    {
        q: "What if I'm still snoring?",
        a: "Snoring can stem from issues beyond nasal breathing difficulties. Give it a few weeks of consistent use — for some, it works on night one, others need longer. Snoring often occurs due to mouth breathing, so consider pairing the nose strip with our Mouth Tape. If the problem persists after a few weeks, consult a sleep specialist.",
        hasCrossSell: true
    }
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);
    const contentRefs = useRef([]);
    const iconRefs = useRef([]);

    const toggleFAQ = (index) => {
        if (openIndex === index) {
            // Close currently open
            gsap.to(contentRefs.current[index], { height: 0, opacity: 0, duration: 0.3, ease: "power2.inOut" });
            gsap.to(iconRefs.current[index], { rotation: 0, duration: 0.3, ease: "power2.inOut" });
            setOpenIndex(null);
        } else {
            // Open new, close old if exists
            if (openIndex !== null && contentRefs.current[openIndex]) {
                gsap.to(contentRefs.current[openIndex], { height: 0, opacity: 0, duration: 0.3, ease: "power2.inOut" });
                gsap.to(iconRefs.current[openIndex], { rotation: 0, duration: 0.3, ease: "power2.inOut" });
            }

            gsap.set(contentRefs.current[index], { height: "auto" });
            gsap.from(contentRefs.current[index], { height: 0, duration: 0.3, ease: "power2.inOut" });
            gsap.to(contentRefs.current[index], { opacity: 1, duration: 0.3, delay: 0.1 });
            gsap.to(iconRefs.current[index], { rotation: 45, duration: 0.3, ease: "power2.inOut" });

            setOpenIndex(index);
        }
    };

    return (
        <section className="py-24 bg-[#18181B] px-6 lg:px-12 w-full">
            <div className="max-w-[800px] mx-auto flex flex-col items-center">

                <h2 className="font-sora font-bold text-[clamp(2rem,4vw,3.2rem)] text-[#E8E6F0] tracking-[-0.02em] text-center mb-2">
                    Honest answers.
                </h2>
                <p className="font-fira text-sm text-[#7B61FF] text-center mb-16 tracking-[0.05em] uppercase">
          // no marketing copy. just facts.
                </p>

                <div className="w-full flex flex-col gap-4">
                    {FAQS.map((faq, index) => (
                        <div
                            key={index}
                            className={`w-full rounded-[1.5rem] border bg-[rgba(240,239,244,0.03)] transition-colors duration-300 ${openIndex === index ? 'border-[rgba(123,97,255,0.3)] shadow-[0_0_15px_rgba(123,97,255,0.05)]' : 'border-[rgba(123,97,255,0.08)] hover:border-[rgba(123,97,255,0.2)]'}`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full text-left px-6 py-6 lg:px-8 flex justify-between items-center focus:outline-none"
                            >
                                <span className="font-sora font-semibold text-lg text-[#E8E6F0] pr-4">{faq.q}</span>
                                <span ref={el => iconRefs.current[index] = el} className={`text-[#E8E6F0]/40 transition-colors ${openIndex === index ? 'text-[#7B61FF]' : ''}`}>
                                    <Plus size={24} />
                                </span>
                            </button>

                            <div
                                ref={el => contentRefs.current[index] = el}
                                className="overflow-hidden opacity-0 h-0"
                            >
                                <div className="px-6 pb-6 lg:px-8 lg:pb-8 pt-0 font-sora text-[#E8E6F0]/60 text-base leading-[1.7]">
                                    {faq.a}
                                    {faq.hasCrossSell && (
                                        <div className="mt-4">
                                            <Link to="/products/premium-mouth-tape" className="font-fira text-sm text-[#7B61FF] hover:underline transition-all inline-flex items-center gap-1 group">
                                                Pair with Mouth Tape <span className="group-hover:translate-x-1 transition-transform">→</span>
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
