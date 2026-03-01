import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Shield, Loader2, Truck, Banknote, Zap, X, ChevronLeft, ChevronRight } from 'lucide-react';

const IMAGES = [
    "https://www.elevair.in/cdn/shop/files/b0223d23-6c7d-4a23-b9df-4e87b65a6fe7.png?v=1767530091&width=1946",
    "https://www.elevair.in/cdn/shop/files/Gemini_Generated_Image_akgknoakgknoakgk_1_15312552-5e07-4833-beda-5785c59f7c42.png?v=1767530091&width=1946",
    "https://www.elevair.in/cdn/shop/files/Gemini_Generated_Image_xfrubjxfrubjxfru_1.png?v=1767530091&width=1946",
    "https://www.elevair.in/cdn/shop/files/nasal_strip_upgraded.png?v=1767530091&width=1946",
    "https://www.elevair.in/cdn/shop/files/ICON_and_Bundle-17f1b0.jpg?v=1767530091&width=1946",
    "https://www.elevair.in/cdn/shop/files/1759319600.png?v=1767530091&width=1946"
];

const THUMBNAILS = IMAGES.map(img => img.replace('width=1946', 'width=416'));

export default function ProductHero() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [addingToCart, setAddingToCart] = useState(false);
    const [cartAdded, setCartAdded] = useState(false);
    const [pin, setPin] = useState('');
    const [deliveryEst, setDeliveryEst] = useState(false);

    const mainImageRef = useRef(null);
    const titleBoxRef = useRef(null);
    const lightboxRef = useRef(null);
    const lightboxContentRef = useRef(null);

    useEffect(() => {
        // Reveal animation
        const ctx = gsap.context(() => {
            gsap.fromTo(".hero-title-elem",
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.2, ease: "power3.out" }
            );
        }, titleBoxRef);
        return () => ctx.revert();
    }, []);

    const handleImageChange = (index) => {
        if (index === activeIndex) return;
        setActiveIndex(index);
        gsap.fromTo(mainImageRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.4, ease: "power2.out" }
        );
    };

    const openLightbox = () => {
        setLightboxOpen(true);
    };

    const closeLightbox = useCallback(() => {
        gsap.to(lightboxRef.current, {
            opacity: 0,
            duration: 0.3,
            onComplete: () => setLightboxOpen(false)
        });
        gsap.to(lightboxContentRef.current, {
            scale: 0.95,
            duration: 0.3
        });
    }, []);

    useEffect(() => {
        if (lightboxOpen) {
            gsap.fromTo(lightboxRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.3 }
            );
            gsap.fromTo(lightboxContentRef.current,
                { scale: 0.95 },
                { scale: 1, duration: 0.3, ease: "power2.out" }
            );

            const handleKeyDown = (e) => {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') setActiveIndex((prev) => (prev + 1) % IMAGES.length);
                if (e.key === 'ArrowLeft') setActiveIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length);
            };
            window.addEventListener('keydown', handleKeyDown);
            return () => window.removeEventListener('keydown', handleKeyDown);
        }
    }, [lightboxOpen, closeLightbox]);

    const handleAddToCart = () => {
        setAddingToCart(true);
        setTimeout(() => {
            setAddingToCart(false);
            setCartAdded(true);
            setTimeout(() => {
                // Opens real Shopify product page for checkout
                window.location.href = "https://www.elevair.in/products/premium-nose-strips";
            }, 1500);
        }, 1000);
    };

    const checkPin = () => {
        setTimeout(() => {
            setDeliveryEst(true);
        }, 600);
    };

    return (
        <section className="min-h-[100dvh] bg-[#0A0A14] pt-[5rem] px-6 lg:px-12 pb-16 flex items-center justify-center">
            <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">

                {/* INVISIBLE PRELOAD DIV */}
                <div className="hidden">
                    {IMAGES.map((src, i) => <img key={i} src={src} alt="preload" />)}
                </div>

                {/* LEFT: Image Gallery */}
                <div className="flex flex-col gap-6">
                    <div
                        className="w-full aspect-[4/3] md:aspect-square bg-[#18181B] rounded-[2rem] overflow-hidden cursor-zoom-in relative select-none shadow-[0_0_30px_rgba(123,97,255,0.05)] border border-[rgba(123,97,255,0.4)] plasma-glow"
                        style={{ boxShadow: "0 0 20px rgba(123,97,255,0.15)" }}
                        onClick={openLightbox}
                    >
                        <img
                            ref={mainImageRef}
                            src={IMAGES[activeIndex]}
                            alt="Premium Adhesive Nose Strips"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex justify-start gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {THUMBNAILS.map((src, i) => (
                            <button
                                key={i}
                                onClick={() => handleImageChange(i)}
                                className={`flex-shrink-0 w-16 h-16 rounded-[0.75rem] overflow-hidden transition-all duration-300 ${activeIndex === i
                                        ? 'border-2 border-[#7B61FF] scale-105 shadow-[0_0_15px_rgba(123,97,255,0.3)]'
                                        : 'border border-[rgba(123,97,255,0.1)] hover:border-[rgba(123,97,255,0.3)] hover:scale-105 opacity-70 hover:opacity-100'
                                    }`}
                            >
                                <img src={src} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover pointer-events-none" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* RIGHT: Buy Box */}
                <div ref={titleBoxRef} className="bg-[#12121b99] backdrop-blur-[20px] rounded-[2rem] border border-[rgba(123,97,255,0.1)] p-8 lg:p-10 flex flex-col gap-6">
                    {/* Breadcrumb */}
                    <div className="hero-title-elem text-[0.7rem] font-fira tracking-[0.08em] text-white/50 uppercase">
                        <Link to="/" className="hover:text-white transition-colors">Home</Link> &nbsp;/&nbsp; <Link to="/products" className="hover:text-white transition-colors">Products</Link> &nbsp;/&nbsp; <span className="text-white/80">Nose Strips</span>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h1 className="hero-title-elem font-sora font-bold text-[clamp(1.6rem,2.5vw,2.2rem)] text-[#E8E6F0] tracking-[-0.02em] leading-[1.1]">
                            Premium Adhesive Nose Strips
                        </h1>
                        <div className="hero-title-elem flex flex-wrap gap-4 items-center mt-1">
                            <div className="flex items-center gap-1.5 text-[#7B61FF]">
                                <Shield size={14} />
                                <span className="font-fira text-[0.7rem] uppercase tracking-wider">CE Certified</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[#7B61FF]">
                                <Shield size={14} />
                                <span className="font-fira text-[0.7rem] uppercase tracking-wider">RoHS Certified</span>
                            </div>
                        </div>
                    </div>

                    {/* Price Block */}
                    <div className="hero-title-elem flex items-end gap-3 mt-2">
                        <span className="font-sora font-bold text-3xl text-[#7B61FF] plasma-glow" style={{ textShadow: "0 0 10px rgba(123,97,255,0.5)" }}>₹499</span>
                        <span className="font-sora text-base text-[#E8E6F0]/30 line-through mb-1">₹899</span>
                        <span className="font-fira text-[0.7rem] bg-[#7B61FF]/15 border border-[#7B61FF]/30 text-[#7B61FF] rounded-full px-2.5 py-0.5 mb-1.5 uppercase font-medium">Save ₹400</span>
                    </div>

                    <p className="hero-title-elem font-sora text-[0.9rem] text-[#E8E6F0]/60 leading-[1.6]">
                        Spring-flex bands that mechanically widen your nasal passages — more O₂ in, more performance out. Wears through sweat, sleep, and sprints.
                    </p>

                    {/* Delivery Estimate */}
                    <div className="hero-title-elem flex flex-col gap-2 mt-2">
                        <div className="flex gap-2 w-full max-w-[300px]">
                            <input
                                type="text"
                                placeholder="Enter PIN code"
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                                className="font-fira bg-white/5 border border-[#7B61FF]/20 rounded-[1rem] px-4 py-2 text-sm text-white focus:outline-none focus:border-[#7B61FF]/60 flex-1 min-w-0"
                            />
                            <button
                                onClick={checkPin}
                                className="font-sora font-semibold text-sm border border-[#7B61FF] text-[#7B61FF] rounded-[1rem] px-5 hover:bg-[#7B61FF] hover:text-white transition-colors"
                                style={{ boxShadow: "0 0 8px rgba(123,97,255,0.2) inset" }}
                            >
                                Check
                            </button>
                        </div>
                        {deliveryEst && (
                            <span className="font-fira text-[0.75rem] text-[#7B61FF] mt-1 opacity-0 animate-[fadeIn_0.3s_forwards]">
                                Estimated delivery: 1–3 business days ✓
                            </span>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="hero-title-elem flex flex-col gap-3 mt-4">
                        <button
                            onClick={handleAddToCart}
                            className={`w-full relative overflow-hidden font-sora font-bold text-base rounded-[1.5rem] p-4 transition-all duration-300 magnetic-button ${cartAdded ? 'bg-green-500 text-white' : 'bg-[#7B61FF] text-white hover:scale-[1.03]'}`}
                            style={{ boxShadow: cartAdded ? "0 0 15px rgba(34,197,94,0.4)" : "0 0 15px rgba(123,97,255,0.4)" }}
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {addingToCart ? (
                                    <><Loader2 size={18} className="animate-spin" /> Adding...</>
                                ) : cartAdded ? (
                                    "Added ✓"
                                ) : (
                                    "Add to Cart — ₹499"
                                )}
                            </span>
                        </button>
                        <a href="https://www.elevair.in/products/premium-nose-strips" target="_blank" rel="noreferrer" className="font-sora text-[0.8rem] text-[#7B61FF] text-center hover:underline transition-all">
                            View on Elevair Store →
                        </a>
                    </div>

                    {/* Trust Trifecta */}
                    <div className="hero-title-elem flex justify-between items-center px-2 mt-2 gap-2 text-[0.75rem] font-sora text-[#E8E6F0]/50 border-t border-white/5 pt-6">
                        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left"><Truck size={16} className="text-[#7B61FF] opacity-80" /> <span>Swift Delivery</span></div>
                        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left"><Banknote size={16} className="text-[#7B61FF] opacity-80" /> <span>COD Available</span></div>
                        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left"><Zap size={16} className="text-[#7B61FF] opacity-80" /> <span>Instant Airflow</span></div>
                    </div>

                    {/* Wear Time Indicator */}
                    <div className="hero-title-elem mt-2 bg-black/20 p-4 rounded-[1rem] border border-white/5">
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-fira text-[0.65rem] uppercase tracking-wider text-white/50">Recommended Wear Time</span>
                            <span className="font-fira text-[0.7rem] text-[#7B61FF]">8–10 hrs</span>
                        </div>
                        <div className="flex gap-[2px] w-full">
                            {[...Array(20)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`flex-1 h-3 rounded-[1px] ${i < 16 ? 'bg-[#7B61FF] shadow-[0_0_5px_rgba(123,97,255,0.4)]' : 'bg-white/10'}`}
                                ></div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* Lightbox */}
            {lightboxOpen && (
                <div ref={lightboxRef} className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center opacity-0">
                    <button onClick={closeLightbox} className="absolute top-6 right-6 text-white/50 hover:text-white p-2">
                        <X size={32} />
                    </button>

                    <button onClick={() => setActiveIndex((prev) => (prev - 1 + IMAGES.length) % IMAGES.length)} className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 text-white/30 hover:text-white p-4">
                        <ChevronLeft size={48} />
                    </button>

                    <div ref={lightboxContentRef} className="relative w-full max-w-[85vw] max-h-[85vh] flex justify-center items-center scale-95">
                        <img src={IMAGES[activeIndex]} className="max-w-full max-h-[85vh] object-contain select-none" alt="Product Zoom" />
                    </div>

                    <button onClick={() => setActiveIndex((prev) => (prev + 1) % IMAGES.length)} className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 text-white/30 hover:text-white p-4">
                        <ChevronRight size={48} />
                    </button>
                </div>
            )}
        </section>
    );
}
