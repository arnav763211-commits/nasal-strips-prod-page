import { useState, useRef, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';
import gsap from 'gsap';

const faqs = [
    {
        "question": "Who is elevair for?",
        "answer": "Everyone! If you train, compete, or just want to perform at your best - Elevair Nose Strips are for you. We thought we were good at breathing through our noses until we tried Elevair and discovered a whole new level of airflow we'd been missing. Designed for athletes and active individuals, it keeps your nose open so you can push harder, recover faster, and stay in the zone"
    },
    {
        "question": "How long can I wear elevair?",
        "answer": "We recommend wearing it for a maximum of 8-10 hours for hygiene purposes. If you're using it for workouts, remove it before showering after your session. For those with conditions like a deviated septum or nasal valve collapse, consider switching to a new strip every 8 hours."
    },
    {
        "question": "Where do you ship?",
        "answer": "We currently ship within India, but we're working on expanding our delivery areas soon."
    },
    {
        "question": "Is it safe?",
        "answer": "Yes, Elevair has received CE and RoHS certification, ensuring high safety and quality standards."
    },
    {
        "question": "How to use?",
        "answer": "Simply ensuring your nose is clean and dry for optimal adhesion. Peel off the backing and place the strip across the bridge of your nose, making sure it is centered and secure. Breathe better immediately and repeat as needed."
    },
    {
        "question": "How does it work?",
        "answer": "Elevair Nasal Strip is a simple, straightforward product that delivers precisely what it promises. No fancy bells or whistles, just a reliable solution that does the job well. It works by gently lifting and opening your nasal passages. The flexible, spring-like bands embedded in the adhesive strip adhere to the bridge of your nose. Once applied, these bands exert a gentle outward pull on the sides of your nose, widening the nasal passages and reducing airflow resistance. This allows for easier and more efficient breathing, enhancing oxygen intake, boosting overall performance and well-being."
    },
    {
        "question": "Can I use it for my workouts?",
        "answer": "Absolutely.\n\nNose breathing during activity is more crucial than you might realize. It boosts oxygen absorption, lowers heart rate, and optimizes performance. Elevair is designed for a wide range of sports, activities, and training regimens, making it perfect for both athletes and casual gym-goers.\n\nWhether you're into football, yoga, or motocross, Elevair performs exceptionally well. However, sports with substantial facial contact, like grappling or boxing, and water sports may affect the strip's wear time.\n\nJust make sure to wear it for at least 30mins in advance. The longer you apply it before you start to sweat, the better it works!"
    }
];

function FAQItem({ item, isOpen, onClick }) {
    const contentRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            gsap.to(contentRef.current, {
                height: "auto",
                opacity: 1,
                duration: 0.4,
                ease: "power2.out"
            });
        } else {
            gsap.to(contentRef.current, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: "power2.inOut"
            });
        }
    }, [isOpen]);

    return (
        <div className="border-b border-[#7B61FF]/10 py-6">
            <button
                className="w-full flex items-center justify-between text-left group"
                onClick={onClick}
            >
                <h4 className={`font-sora font-semibold text-lg md:text-xl pr-8 transition-colors ${isOpen ? 'text-[#7B61FF]' : 'text-[#E8E6F0] group-hover:text-[#7B61FF]/80'}`}>
                    {item.question}
                </h4>
                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all ${isOpen ? 'bg-[#7B61FF]/10 border-[#7B61FF]/30 text-[#7B61FF]' : 'border-white/10 text-[#E8E6F0]/50 group-hover:border-[#7B61FF]/30 group-hover:text-[#7B61FF]'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                </div>
            </button>
            <div
                ref={contentRef}
                className="overflow-hidden h-0 opacity-0"
            >
                <div className="pt-4 font-sora text-[#E8E6F0]/60 text-base leading-relaxed pr-12 whitespace-pre-line">
                    {item.answer}
                </div>
            </div>
        </div>
    );
}

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-32 px-6 md:px-20 bg-[#0A0A14] w-full border-t border-[#7B61FF]/10 relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-[#7B61FF]/30 to-transparent"></div>

            <div className="max-w-[800px] mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-sora font-semibold text-3xl md:text-5xl text-[#E8E6F0] mb-4">Questions?</h2>
                    <p className="font-instrument italic text-2xl md:text-3xl text-[#7B61FF]">"We've got answers."</p>
                </div>

                <div className="flex flex-col">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            item={faq}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
