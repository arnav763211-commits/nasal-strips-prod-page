import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const FAQS = [
    {
        q: "What is Elevair Mouth Tape and how does it work?",
        a: "Elevair Mouth Tape is a gentle, skin-safe mouth tape designed to encourage nasal breathing during sleep. It helps reduce snoring, dry mouth, and poor sleep quality by keeping your mouth comfortably closed."
    },
    {
        q: "What if I have a stuffy nose?",
        a: "You can still use Elevair Mouth Tape with a mildly stuffy nose. In fact, mouth breathing can make congestion worse. However, we don't recommend using it if you have a cold, sinus infection, or ear infection."
    },
    {
        q: "Is it safe to use every night?",
        a: "Yes, Elevair Mouth Tape is tested and safe for nightly use. Just make sure you can comfortably breathe through your nose before applying."
    },
    {
        q: "What makes Elevair different from other mouth tapes?",
        a: "Unlike basic mouth tapes, Elevair Mouth Tape is infused with skin-loving ingredients like Collagen, Biotin, Vitamin E, CoQ10, and Vitamin B5 to nourish your skin while you sleep. It's breathable, 40% bigger, and holds firm without irritation."
    },
    {
        q: "Can I use it if I have facial hair?",
        a: "We recommend applying to clean, shaved skin for best adhesion. Light facial hair may reduce stickiness or effectiveness."
    },
    {
        q: "Will it irritate my skin?",
        a: "Not likely. Our tape is made with sensitive skin in mind \u2014 latex-free, hypoallergenic, and tested. But if irritation does occur, stop use and consult a healthcare professional."
    },
    {
        q: "How long should I wear it?",
        a: "Wear it while you sleep, and gently remove it in the morning. Each piece is designed for one-time use."
    },
    {
        q: "Does it really help with sleep and recovery?",
        a: "Yes. Mouth taping promotes nasal breathing, which has been shown to improve oxygen intake, reduce snoring, protect oral health, and support better recovery and deeper sleep."
    }
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 md:py-32 bg-[#0A0A14] overflow-hidden">
            <div className="max-w-[800px] mx-auto px-6 w-full flex flex-col items-center">

                <h2 className="font-sora font-bold text-[clamp(2.5rem,4vw,3.5rem)] text-white tracking-[-0.01em] leading-[1.1] mb-4 text-center">
                    Honest answers.
                </h2>
                <h3 className="font-fira text-[#7B2FFF] text-[0.75rem] tracking-[0.12em] uppercase mb-12 md:mb-16 text-center">
                    // NO MARKETING COPY. JUST FACTS.
                </h3>

                <div className="flex flex-col gap-[8px] w-full">
                    {FAQS.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className="w-full bg-[#1A1A1F] transition-all duration-200 cursor-pointer overflow-hidden rounded-[14px]"
                                style={{
                                    border: isOpen ? '1px solid rgba(123,47,255,0.4)' : '1px solid #2A2A35'
                                }}
                                onClick={() => toggle(index)}
                            >
                                <div className="flex items-center justify-between p-[24px]">
                                    <h3 className="font-sora font-bold text-[17px] text-white">
                                        {item.q}
                                    </h3>
                                    <div className={`transition-colors duration-200 ml-4 flex-shrink-0 ${isOpen ? 'text-white' : 'text-[#888888]'}`}>
                                        {isOpen ? <X size={20} /> : <Plus size={20} />}
                                    </div>
                                </div>
                                <div
                                    className="accordion-content"
                                    style={{
                                        maxHeight: isOpen ? '500px' : '0px',
                                        opacity: isOpen ? 1 : 0,
                                        overflow: 'hidden',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    <div className="p-[0_24px_24px_24px] font-sora font-normal text-[15px] text-[#A0A0A0] leading-[1.7]">
                                        {item.a}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
