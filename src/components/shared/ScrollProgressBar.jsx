import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollProgressBar() {
    useEffect(() => {
        gsap.to(".scroll-progress", {
            width: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "bottom bottom",
                scrub: true
            }
        });
        ScrollTrigger.refresh();
    }, []);

    return (
        <div className="scroll-progress fixed top-0 left-0 h-[2px] bg-[#7B61FF] w-0 z-[1000] pointer-events-none" style={{ boxShadow: '0 0 10px rgba(123,97,255,0.5)' }}></div>
    );
}
