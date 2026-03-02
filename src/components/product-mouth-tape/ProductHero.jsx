import { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ShieldCheck, Loader2, CheckCircle, Truck, ChevronDown, CheckCircle2, AlertCircle, X, ChevronLeft, ChevronRight, Check, Leaf, Heart } from 'lucide-react';
import { getDeliveryEstimate, formatDeliveryRange } from '../../utils/deliveryEstimate';
import { useViewerCount } from '../../utils/viewerCount';

const IMAGES = [
    "https://www.elevair.in/cdn/shop/files/Gemini_Generated_Image_rt3g9rrt3g9rrt3g_1_83af7d4f-ad86-4f02-a066-30790f49df66.png?v=1767525674&width=1946",
    "https://www.elevair.in/cdn/shop/files/Gemini_Generated_Image_brr7xkbrr7xkbrr7_1.png?v=1767525674&width=1946",
    "https://www.elevair.in/cdn/shop/files/mouthtapebenefitsgraphic.png?v=1767525674&width=1946",
    "https://www.elevair.in/cdn/shop/files/mouth_tape_upgraded.png?v=1767525674&width=1946",
    "https://www.elevair.in/cdn/shop/files/mouthtapehowtouse.png?v=1767525674&width=1946"
];

const THUMBNAILS = IMAGES.map(img => img.replace('width=1946', 'width=416'));

const PACKS = {
    pack10: { label: "Pack of 10", original: "₹899", price: "₹499", savings: "You save ₹400" },
    pack20: { label: "Pack of 20", original: "₹1,299", price: "₹669", savings: "You save ₹550" },
    pack30: { label: "Pack of 30", original: "₹1,549", price: "₹799", savings: "You save ₹600" }
};

export default function ProductHero() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    // Buy Box States
    const [selectedPack, setSelectedPack] = useState('pack10');
    const [addingToCart, setAddingToCart] = useState(false);
    const [cartAdded, setCartAdded] = useState(false);

    const viewerCount = useViewerCount();

    const [pin, setPin] = useState('');
    const [checkingPin, setCheckingPin] = useState(false);
    const [deliveryResult, setDeliveryResult] = useState(null);

    const [openAccordion, setOpenAccordion] = useState(null);

    // Refs
    const mainImageRef = useRef(null);
    const lightboxRef = useRef(null);
    const lightboxContentRef = useRef(null);
    const viewerCountRef = useRef(null);

    const buyBoxRef = useRef(null);
    const breadcrumbRef = useRef(null);
    const titleRef = useRef(null);
    const badgesRef = useRef(null);
    const packHeaderRef = useRef(null);
    const packCardsRef = useRef([]);
    const addToCartRef = useRef(null);
    const viewerContainerRef = useRef(null);
    const deliveryWidgetRef = useRef(null);
    const accordionsRef = useRef([]);
    const trustIconsRef = useRef([]);

    // Hover refs
    const tapeRectRef = useRef(null);
    const floatingZRef = useRef(null);

    useEffect(() => {
        if (viewerCountRef.current) {
            gsap.fromTo(viewerCountRef.current,
                { scale: 1.15 },
                { scale: 1, duration: 0.2, ease: "back.out(1.5)" }
            );
        }
    }, [viewerCount]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ ease: "power3.out" });

            tl.fromTo(breadcrumbRef.current, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0);
            tl.fromTo(titleRef.current, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.1);
            tl.fromTo(badgesRef.current?.children || [], { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.1 }, 0.2);
            tl.fromTo(packHeaderRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, 0.35);
            tl.fromTo(packCardsRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.45);
            tl.fromTo(addToCartRef.current, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.2)" }, 0.65);
            tl.fromTo(viewerContainerRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.75);
            tl.fromTo(deliveryWidgetRef.current, { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.85);
            tl.fromTo(accordionsRef.current, { opacity: 0, x: -5 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.06 }, 0.95);
            tl.fromTo(trustIconsRef.current, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.5)" }, 1.1);
        }, buyBoxRef);

        return () => ctx.revert();
    }, []);

    const handleImageChange = (index) => {
        if (index === activeIndex) return;
        setActiveIndex(index);
        gsap.fromTo(mainImageRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
    };

    const openLightbox = () => setLightboxOpen(true);
    const closeLightbox = useCallback(() => {
        gsap.to(lightboxRef.current, { opacity: 0, duration: 0.3, onComplete: () => setLightboxOpen(false) });
        gsap.to(lightboxContentRef.current, { scale: 0.95, duration: 0.3 });
    }, []);

    useEffect(() => {
        if (lightboxOpen) {
            gsap.fromTo(lightboxRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
            gsap.fromTo(lightboxContentRef.current, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: "power2.out" });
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
                setCartAdded(false);
                window.open("https://www.elevair.in/products/premium-mouth-tape", "_blank");
            }, 1200);
        }, 300);
    };

    const handleCheckPin = () => {
        if (!pin) return;
        setCheckingPin(true);
        setDeliveryResult(null);
        setTimeout(() => {
            setCheckingPin(false);
            const est = getDeliveryEstimate(pin);
            if (!est) {
                setDeliveryResult('invalid');
            } else {
                setDeliveryResult({
                    range: formatDeliveryRange(est.days),
                    zone: est.zone
                });
            }
        }, 500);
    };

    const toggleAccordion = (index) => {
        if (openAccordion === index) {
            setOpenAccordion(null);
        } else {
            setOpenAccordion(index);
        }
    };

    const renderPackRadio = (packKey, index) => {
        const pack = PACKS[packKey];
        const isSelected = selectedPack === packKey;
        const isMostPopular = packKey === 'pack30';

        return (
            <div
                key={packKey}
                className={`relative flex items-center p-[1rem] md:p-[1rem_1.2rem] rounded-[1.2rem] border transition-all duration-200 cursor-pointer ${isSelected
                    ? 'bg-[rgba(123,97,255,0.08)] border-[#7B61FF] shadow-[0_0_16px_rgba(123,97,255,0.2)]'
                    : 'bg-[rgba(240,239,244,0.03)] border-[rgba(232,230,240,0.1)] hover:border-[rgba(123,97,255,0.35)] hover:bg-[rgba(123,97,255,0.04)]'
                    } ${isMostPopular ? 'mt-[0.8rem]' : ''} mb-[0.6rem]`}
                onClick={() => setSelectedPack(packKey)}
                ref={el => { packCardsRef.current[index] = el; }}
            >
                {isMostPopular && (
                    <div className="absolute top-[-11px] left-1/2 -translate-x-1/2 bg-[#7B61FF] text-[#F0EFF4] font-fira font-medium text-[0.6rem] tracking-[0.1em] uppercase py-[3px] px-[12px] rounded-full plasma-glow whitespace-nowrap">
                        Most Popular
                    </div>
                )}

                <div className={`flex-shrink-0 w-[18px] h-[18px] rounded-full flex items-center justify-center transition-colors duration-200 border-2 ${isSelected ? 'border-[#7B61FF]' : 'border-[rgba(232,230,240,0.2)] bg-transparent'}`}>
                    {isSelected && (
                        <div className="w-[8px] h-[8px] rounded-full bg-[#7B61FF] plasma-glow animate-[scaleIn_0.2s_backwards_cubic-bezier(0.175,0.885,0.32,1.275)]"></div>
                    )}
                </div>

                <div className="ml-[1.2rem] flex flex-col items-start w-full gap-0.5">
                    <div className={`font-sora font-bold text-[0.95rem] ${isSelected ? 'text-[#E8E6F0]' : 'text-[#E8E6F0]'} transition-colors duration-200 mb-0.5`}>
                        {pack.label}
                    </div>
                    <div className="font-sora font-normal text-[0.75rem] text-[rgba(232,230,240,0.45)]">
                        {pack.savings}
                    </div>
                </div>

                <div className="ml-auto flex flex-col items-end flex-shrink-0">
                    <div className="font-sora font-bold text-[1rem] text-[#E8E6F0]">
                        {pack.price}
                    </div>
                    <div className="font-sora font-normal text-[0.8rem] text-[rgba(232,230,240,0.3)] line-through">
                        {pack.original}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <section className="min-h-[100dvh] bg-[#0A0A14] pt-[5rem] px-6 lg:px-12 pb-16 flex items-center justify-center">
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes scaleIn {
                    from { transform: scale(0); }
                    to { transform: scale(1); }
                }
            `}} />

            <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start pt-8">

                {/* Preload */}
                <div className="hidden">
                    {IMAGES.map((src, i) => <img key={i} src={src} alt="preload" />)}
                </div>

                {/* Left: Gallery */}
                <div className="flex flex-col gap-6 md:sticky md:top-24">
                    <div
                        className="w-full aspect-[4/3] md:aspect-square bg-[#18181B] rounded-[2rem] overflow-hidden cursor-zoom-in relative select-none shadow-[0_0_30px_rgba(123,97,255,0.05)] border border-[rgba(123,97,255,0.4)] plasma-glow"
                        style={{ boxShadow: "0 0 20px rgba(123,97,255,0.15)" }}
                        onClick={openLightbox}
                    >
                        <img
                            ref={mainImageRef}
                            src={IMAGES[activeIndex]}
                            alt="Premium Mouth Tape"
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

                {/* Right: Buy Box */}
                <div ref={buyBoxRef} className="bg-[rgba(18,18,27,0.6)] backdrop-blur-[20px] rounded-[2rem] border border-[rgba(123,97,255,0.1)] p-[1.5rem] md:p-[1.6rem] lg:p-[2rem] flex flex-col relative w-full overflow-hidden">

                    <div ref={breadcrumbRef} className="font-fira text-[0.68rem] text-[rgba(232,230,240,0.35)] tracking-[0.06em]">
                        <Link to="/" className="hover:text-[rgba(232,230,240,0.6)] transition-colors">Home</Link> &nbsp;/&nbsp; <Link to="/products" className="hover:text-[rgba(232,230,240,0.6)] transition-colors">Products</Link> &nbsp;/&nbsp; <span className="text-[rgba(232,230,240,0.55)]">Mouth Tape</span>
                    </div>

                    <h1 ref={titleRef} className="font-sora font-bold text-[clamp(1.4rem,2.2vw,2rem)] text-[#E8E6F0] tracking-[-0.02em] mt-[0.5rem] leading-[1.2]">
                        Premium Mouth Tape
                    </h1>

                    <div ref={badgesRef} className="flex flex-wrap items-center mt-[0.6rem] gap-[0.5rem]">
                        <div className="bg-[rgba(123,97,255,0.08)] border border-[rgba(123,97,255,0.25)] rounded-full px-[10px] py-[3px] flex items-center justify-center gap-1.5 plasma-glow" style={{ boxShadow: '0 0 8px rgba(123,97,255,0.15)' }}>
                            <ShieldCheck size={14} className="text-[#7B61FF]" />
                            <span className="font-fira text-[0.68rem] text-[#7B61FF] uppercase py-0.5">CE Certified</span>
                        </div>
                        <div className="bg-[rgba(123,97,255,0.08)] border border-[rgba(123,97,255,0.25)] rounded-full px-[10px] py-[3px] flex items-center justify-center gap-1.5 plasma-glow" style={{ boxShadow: '0 0 8px rgba(123,97,255,0.15)' }}>
                            <ShieldCheck size={14} className="text-[#7B61FF]" />
                            <span className="font-fira text-[0.68rem] text-[#7B61FF] uppercase py-0.5">RoHS Certified</span>
                        </div>
                        <div className="bg-[rgba(123,97,255,0.08)] border border-[rgba(123,97,255,0.25)] rounded-full px-[10px] py-[3px] flex items-center justify-center gap-1.5 plasma-glow" style={{ boxShadow: '0 0 8px rgba(123,97,255,0.15)' }}>
                            <Leaf size={14} className="text-[#7B61FF]" />
                            <span className="font-fira text-[0.68rem] text-[#7B61FF] uppercase py-0.5">Latex-Free</span>
                        </div>
                        <div className="bg-[rgba(123,97,255,0.08)] border border-[rgba(123,97,255,0.25)] rounded-full px-[10px] py-[3px] flex items-center justify-center gap-1.5 plasma-glow" style={{ boxShadow: '0 0 8px rgba(123,97,255,0.15)' }}>
                            <Heart size={14} className="text-[#7B61FF]" />
                            <span className="font-fira text-[0.68rem] text-[#7B61FF] uppercase py-0.5">Hypoallergenic</span>
                        </div>
                    </div>

                    <div ref={packHeaderRef} className="flex items-center w-full mt-[1.2rem] mb-[0.8rem]">
                        <div className="flex-1 border-t border-[rgba(123,97,255,0.2)]"></div>
                        <span className="font-sora font-semibold text-[0.8rem] text-[#E8E6F0] tracking-[0.04em] px-3 whitespace-nowrap">Buy More, Save More 🛒</span>
                        <div className="flex-1 border-t border-[rgba(123,97,255,0.2)]"></div>
                    </div>

                    <div className="flex flex-col">
                        {Object.keys(PACKS).map((packKey, index) => renderPackRadio(packKey, index))}
                    </div>

                    <button
                        ref={addToCartRef}
                        onClick={handleAddToCart}
                        className={`w-full mt-[1rem] rounded-[1.5rem] py-[1rem] px-[1.5rem] font-sora font-bold text-[1rem] group relative overflow-hidden flex items-center justify-center transition-all duration-300
                            ${cartAdded ? 'bg-[rgba(123,97,255,0.7)] text-[#F0EFF4]' : 'bg-[#7B61FF] text-[#F0EFF4]'}
                            plasma-glow magnetic-button
                        `}
                        disabled={addingToCart || cartAdded}
                    >
                        <span className="absolute inset-0 w-full h-full bg-[#8F78FF] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 ease-in-out pointer-events-none"></span>
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            {addingToCart ? (
                                <><Loader2 size={20} className="animate-spin" /> Adding...</>
                            ) : cartAdded ? (
                                <><CheckCircle size={20} /> Added ✓</>
                            ) : (
                                `Add to Cart \u2014 ${PACKS[selectedPack].price}`
                            )}
                        </span>
                    </button>

                    <div ref={viewerContainerRef} className="mt-[1rem] w-full flex items-center justify-center gap-2">
                        <div className="w-[8px] h-[8px] rounded-full bg-[#22c55e] animate-[viewer-pulse_2s_ease-in-out_infinite]"></div>
                        <span className="font-fira font-normal text-[0.82rem] text-[rgba(232,230,240,0.65)] pl-0.5">
                            <span ref={viewerCountRef} className="inline-block text-[#E8E6F0]">{viewerCount}</span> people are viewing this product
                        </span>
                    </div>

                    {/* Delivery Widget */}
                    <div ref={deliveryWidgetRef} className="mt-[1.2rem] bg-[rgba(240,239,244,0.03)] border border-[rgba(232,230,240,0.08)] rounded-[1.5rem] p-[1.2rem_1.4rem] flex flex-col md:flex-row md:items-start gap-4 w-full">
                        <div className="flex-shrink-0 pt-0.5 mt-1 sm:mt-0">
                            <Truck size={28} className="text-[rgba(232,230,240,0.4)]" />
                        </div>
                        <div className="flex flex-col w-full flex-1">
                            <h3 className="font-sora font-bold text-[0.85rem] text-[#E8E6F0]">Estimated delivery</h3>
                            <p className="font-sora font-normal text-[0.78rem] text-[rgba(232,230,240,0.45)] mb-[0.6rem]">Enter your PIN to check</p>

                            <div className="flex items-center w-full">
                                <input
                                    type="tel"
                                    inputMode="numeric"
                                    maxLength={6}
                                    placeholder="Enter 6-digit PIN"
                                    value={pin}
                                    onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, ''))}
                                    className="flex-1 min-w-0 font-fira text-[0.85rem] bg-[rgba(255,255,255,0.04)] border border-[rgba(232,230,240,0.12)] rounded-[0.75rem] py-[0.6rem] px-[1rem] text-[#E8E6F0] placeholder:text-[rgba(232,230,240,0.3)] focus:outline-none focus:border-[rgba(123,97,255,0.5)] focus:shadow-[0_0_0_2px_rgba(123,97,255,0.15)] transition-all duration-200"
                                />
                                <button
                                    onClick={handleCheckPin}
                                    disabled={checkingPin || pin.length < 6}
                                    className="ml-[0.5rem] font-sora font-semibold text-[0.8rem] bg-[rgba(123,97,255,0.15)] border border-[rgba(123,97,255,0.4)] text-[#7B61FF] rounded-[0.75rem] py-[0.6rem] px-[1.1rem] hover:bg-[#7B61FF] hover:text-[#F0EFF4] hover:shadow-[0_0_20px_rgba(123,97,255,0.35)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[70px]"
                                >
                                    {checkingPin ? <Loader2 size={16} className="animate-spin" /> : "Check"}
                                </button>
                            </div>

                            <div className="mt-[0.5rem] min-h-[20px] overflow-hidden">
                                {deliveryResult === null && !checkingPin && (
                                    <p className="font-fira text-[0.68rem] text-[rgba(232,230,240,0.25)]">For India PINs only</p>
                                )}
                                {deliveryResult === 'invalid' && (
                                    <div className="flex items-center gap-1.5 text-[#f59e0b] animate-[fadeIn_0.3s_forwards]">
                                        <AlertCircle size={14} className="flex-shrink-0" />
                                        <p className="font-sora font-normal text-[0.8rem]">Please enter a valid 6-digit Indian PIN code.</p>
                                    </div>
                                )}
                                {deliveryResult && deliveryResult !== 'invalid' && (
                                    <div className="flex flex-col gap-1 text-[#22c55e] animate-[fadeIn_0.3s_forwards]">
                                        <div className="flex items-start gap-1.5">
                                            <CheckCircle2 size={14} className="flex-shrink-0 mt-0.5" />
                                            <p className="font-sora font-normal text-[0.8rem]">Estimated delivery: {deliveryResult.range}</p>
                                        </div>
                                        <p className="font-sora font-normal text-[0.75rem] text-[rgba(232,230,240,0.5)] ml-[20px]">
                                            Delivering from Bengaluru \u00B7 {deliveryResult.zone}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Accordions */}
                    <div className="mt-[1.2rem] flex flex-col">

                        {/* 1. Description */}
                        <div
                            ref={el => { if (el && !accordionsRef.current.includes(el)) accordionsRef.current.push(el); }}
                            className="border-b border-[rgba(232,230,240,0.06)] overflow-hidden"
                        >
                            <div className="flex items-center justify-between py-[1rem] cursor-pointer group" onClick={() => toggleAccordion(0)}>
                                <div className="flex items-center gap-[0.9rem] text-[#E8E6F0] group-hover:text-[#7B61FF] transition-colors duration-200">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0 border border-transparent">
                                        <path d="M2 4 L10 6 L10 17 L2 15 Z" stroke="currentColor" strokeWidth="1.4" fill="rgba(123,97,255,0.06)" strokeLinejoin="round" />
                                        <path d="M10 6 L18 4 L18 15 L10 17 Z" stroke="currentColor" strokeWidth="1.4" fill="rgba(123,97,255,0.06)" strokeLinejoin="round" />
                                        <line x1="10" y1="6" x2="10" y2="17" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                        <path d="M6 3.5 Q8 1.5, 10 3.5 Q12 5.5, 14 3.5" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round">
                                            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite" />
                                        </path>
                                    </svg>
                                    <span className="font-sora font-semibold text-[0.88rem]">Description</span>
                                </div>
                                <ChevronDown size={18} className={`text-[rgba(232,230,240,0.3)] transition-transform duration-300 ${openAccordion === 0 ? 'rotate-180' : ''}`} />
                            </div>
                            <div className="accordion-content pl-0 md:pl-[2.8rem]" style={{
                                height: openAccordion === 0 ? 'auto' : 0,
                                opacity: openAccordion === 0 ? 1 : 0,
                                paddingBottom: openAccordion === 0 ? '1rem' : 0,
                                overflow: 'hidden',
                                transition: 'all 0.35s cubic-bezier(0.86, 0, 0.07, 1)'
                            }}>
                                <p className="font-sora font-normal text-[0.82rem] text-[rgba(232,230,240,0.6)] leading-[1.75] mb-3">
                                    Better breathing starts with better sleep. Elevair Mouth Tape is engineered to gently encourage nasal breathing overnight, helping reduce snoring, improve oxygen flow, and support deeper recovery.
                                </p>
                                <p className="font-sora font-normal text-[0.82rem] text-[rgba(232,230,240,0.6)] leading-[1.75] mb-3">
                                    Made with a <span className="text-[#7B61FF]">hypoallergenic</span>, skin-safe adhesive, it stays secure all night yet peels off easily without irritation. The <span className="text-[#7B61FF]">ultra-light</span>, breathable design ensures maximum comfort, while the ergonomic cut adapts seamlessly to different face shapes.
                                </p>
                                <p className="font-sora font-normal text-[0.82rem] text-[rgba(232,230,240,0.6)] leading-[1.75]">
                                    For athletes, performers, or anyone chasing peak recovery, Elevair Mouth Tape helps you wake up <span className="text-[#7B61FF]">clearer, calmer, and more energized</span> \u2014 night after night.
                                </p>
                            </div>
                        </div>

                        {/* 2. How to apply? */}
                        <div
                            ref={el => { if (el && !accordionsRef.current.includes(el)) accordionsRef.current.push(el); }}
                            className="border-b border-[rgba(232,230,240,0.06)] overflow-hidden"
                            onMouseEnter={() => {
                                if (tapeRectRef.current) gsap.to(tapeRectRef.current, { scaleX: 1.05, duration: 0.4, transformOrigin: 'center', yoyo: true, repeat: 1 });
                            }}
                        >
                            <div className="flex items-center justify-between py-[1rem] cursor-pointer group" onClick={() => toggleAccordion(1)}>
                                <div className="flex items-center gap-[0.9rem] text-[#E8E6F0] group-hover:text-[#7B61FF] transition-colors duration-200">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
                                        <path d="M3 9 Q6 6, 10 9 Q14 6, 17 9" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                                        <path d="M3 9 Q10 16, 17 9" stroke="currentColor" strokeWidth="1.4" fill="rgba(123,97,255,0.06)" strokeLinecap="round" />
                                        <rect ref={tapeRectRef} x="5" y="8" width="10" height="3.5" rx="1.75" stroke="currentColor" strokeWidth="1.2" fill="rgba(123,97,255,0.15)">
                                            <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
                                        </rect>
                                    </svg>
                                    <span className="font-sora font-semibold text-[0.88rem]">How to apply?</span>
                                </div>
                                <ChevronDown size={18} className={`text-[rgba(232,230,240,0.3)] transition-transform duration-300 ${openAccordion === 1 ? 'rotate-180' : ''}`} />
                            </div>
                            <div className="accordion-content pl-0 md:pl-[2.8rem]" style={{
                                height: openAccordion === 1 ? 'auto' : 0,
                                opacity: openAccordion === 1 ? 1 : 0,
                                paddingBottom: openAccordion === 1 ? '1rem' : 0,
                                overflow: 'hidden',
                                transition: 'all 0.35s cubic-bezier(0.86, 0, 0.07, 1)'
                            }}>
                                <div className="flex flex-col">
                                    {[
                                        { num: '01', title: 'Clean & Dry', text: 'Wash your lips and surrounding skin, then dry thoroughly.' },
                                        { num: '02', title: 'Peel & Prep', text: 'Break the protective liner in the center and peel off from the middle.' },
                                        { num: '03', title: 'Align & Apply', text: 'Slightly fold lips inwards, keep your mouth relaxed and closed.' },
                                        { num: '04', title: 'Seal & Smooth', text: 'Apply PeakFlow Skin⁺ Mouth Tape evenly and gently press for a secure fit.', highlight: true }
                                    ].map((step, idx, arr) => (
                                        <div key={idx} className="flex items-start gap-4 mb-3 last:mb-0" style={{ opacity: openAccordion === 1 ? 1 : 0, transform: openAccordion === 1 ? 'scale(1)' : 'scale(0)', transition: openAccordion === 1 ? `transform 0.5s cubic-bezier(0.175,0.885,0.32,1.275) ${idx * 0.08}s, opacity 0.3s ease ${idx * 0.08}s` : 'none' }}>
                                            <div className="flex flex-col items-center">
                                                <div className="w-[20px] h-[20px] rounded-full bg-[rgba(123,97,255,0.12)] border border-[rgba(123,97,255,0.3)] flex items-center justify-center font-fira text-[0.65rem] text-[#7B61FF] flex-shrink-0 z-10">
                                                    {step.num}
                                                </div>
                                                {idx < arr.length - 1 && (
                                                    <div className="w-[1px] h-[30px] bg-[rgba(123,97,255,0.15)] -mt-1 -mb-2"></div>
                                                )}
                                            </div>
                                            <div className={`font-sora ${step.highlight ? 'font-semibold text-[#7B61FF]' : 'font-normal text-[rgba(232,230,240,0.6)'} text-[0.82rem] leading-[1.6] pt-[1px]`}>
                                                <span className="font-semibold">{step.title}</span> \u2014 {step.text}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* 3. When should I wear it? */}
                        <div
                            ref={el => { if (el && !accordionsRef.current.includes(el)) accordionsRef.current.push(el); }}
                            className="border-b border-[rgba(232,230,240,0.06)] overflow-hidden"
                            onMouseEnter={() => {
                                if (floatingZRef.current) gsap.fromTo(floatingZRef.current, { y: 0, opacity: 0.8 }, { y: -2, opacity: 1, duration: 0.4, ease: "power1.inOut", yoyo: true, repeat: 1 });
                            }}
                        >
                            <div className="flex items-center justify-between py-[1rem] cursor-pointer group" onClick={() => toggleAccordion(2)}>
                                <div className="flex items-center gap-[0.9rem] text-[#E8E6F0] group-hover:text-[#7B61FF] transition-colors duration-200">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
                                        <path d="M14 10 A6 6 0 1 1 10 4 A4 4 0 1 0 14 10 Z" stroke="currentColor" strokeWidth="1.4" fill="rgba(123,97,255,0.06)" />
                                        <text ref={floatingZRef} x="13.5" y="6" fontFamily="Fira Code, monospace" fontSize="5" fontWeight="600" fill="currentColor" opacity="0.8">z</text>
                                    </svg>
                                    <span className="font-sora font-semibold text-[0.88rem]">When should I wear it?</span>
                                </div>
                                <ChevronDown size={18} className={`text-[rgba(232,230,240,0.3)] transition-transform duration-300 ${openAccordion === 2 ? 'rotate-180' : ''}`} />
                            </div>
                            <div className="accordion-content pl-0 md:pl-[2.8rem]" style={{
                                height: openAccordion === 2 ? 'auto' : 0,
                                opacity: openAccordion === 2 ? 1 : 0,
                                paddingBottom: openAccordion === 2 ? '1rem' : 0,
                                overflow: 'hidden',
                                transition: 'all 0.35s cubic-bezier(0.86, 0, 0.07, 1)'
                            }}>
                                <ul className="flex flex-col gap-2.5">
                                    {[
                                        "While sleeping \u2014 prevents mouth breathing and improves sleep quality.",
                                        "During yoga or meditation \u2014 promotes calm, controlled breathing.",
                                        "Anytime you want to support healthier nasal breathing and more restful recovery."
                                    ].map((item, idx) => (
                                        <li key={idx} className="flex items-start" style={{ opacity: openAccordion === 2 ? 1 : 0, transform: openAccordion === 2 ? 'translateY(0)' : 'translateY(6px)', transition: openAccordion === 2 ? `all 0.4s ease ${idx * 0.07}s` : 'none' }}>
                                            <span className="font-fira text-[#7B61FF] text-[0.9rem] flex-shrink-0 mr-[0.5rem] leading-[1.4] -translate-y-[1px]">›</span>
                                            <span className="font-sora font-normal text-[0.82rem] text-[rgba(232,230,240,0.6)] leading-[1.6]">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* 4. Material used */}
                        <div
                            ref={el => { if (el && !accordionsRef.current.includes(el)) accordionsRef.current.push(el); }}
                            className="border-b border-[rgba(232,230,240,0.06)] overflow-hidden"
                            onMouseEnter={(e) => {
                                const nodes = e.currentTarget.querySelectorAll('.molecule-node');
                                gsap.fromTo(nodes, { scale: 1 }, { scale: 1.5, duration: 0.2, stagger: 0.1, yoyo: true, repeat: 1, transformOrigin: "center" });
                            }}
                        >
                            <div className="flex items-center justify-between py-[1rem] cursor-pointer group" onClick={() => toggleAccordion(3)}>
                                <div className="flex items-center gap-[0.9rem] text-[#E8E6F0] group-hover:text-[#7B61FF] transition-colors duration-200">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
                                        <polygon points="10,3 15.2,6 15.2,12 10,15 4.8,12 4.8,6" stroke="currentColor" strokeWidth="1.4" fill="rgba(123,97,255,0.06)" />
                                        <line x1="10" y1="3" x2="10" y2="0.5" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                                        <circle cx="10" cy="0" r="1.2" fill="currentColor" opacity="0.6" className="molecule-node" style={{ transformOrigin: "10px 0px" }} />
                                        <line x1="15.2" y1="12" x2="17.2" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                                        <circle cx="17.8" cy="14.8" r="1.2" fill="currentColor" opacity="0.6" className="molecule-node" style={{ transformOrigin: "17.8px 14.8px" }} />
                                        <line x1="4.8" y1="12" x2="2.8" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                                        <circle cx="2.2" cy="14.8" r="1.2" fill="currentColor" opacity="0.6" className="molecule-node" style={{ transformOrigin: "2.2px 14.8px" }} />
                                    </svg>
                                    <span className="font-sora font-semibold text-[0.88rem]">Material used</span>
                                </div>
                                <ChevronDown size={18} className={`text-[rgba(232,230,240,0.3)] transition-transform duration-300 ${openAccordion === 3 ? 'rotate-180' : ''}`} />
                            </div>
                            <div className="accordion-content pl-0 md:pl-[2.8rem]" style={{
                                height: openAccordion === 3 ? 'auto' : 0,
                                opacity: openAccordion === 3 ? 1 : 0,
                                paddingBottom: openAccordion === 3 ? '1rem' : 0,
                                overflow: 'hidden',
                                transition: 'all 0.35s cubic-bezier(0.86, 0, 0.07, 1)'
                            }}>
                                <div className="space-y-4">
                                    <div>
                                        <span className="font-fira text-[0.65rem] text-[rgba(232,230,240,0.4)] tracking-wider">FABRIC</span>
                                        <div className="font-sora text-[0.82rem] text-[#E8E6F0] mt-1">Nylon 88% + Spandex 12%</div>
                                    </div>

                                    <div>
                                        <span className="font-fira text-[0.65rem] text-[rgba(232,230,240,0.4)] tracking-wider">SKIN⁺ ACTIVE</span>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {['Collagen', 'Vitamin E', 'Vitamin B5', 'Vitamin B7 (Biotin)', 'Aloe Vera Extract', 'CoQ10'].map((ingredient, i) => (
                                                <div
                                                    key={i}
                                                    className="font-sora text-[0.7rem] px-[8px] py-[2px] rounded-full border border-[rgba(123,97,255,0.3)] text-[#7B61FF] bg-[rgba(123,97,255,0.05)]"
                                                    style={{
                                                        opacity: openAccordion === 3 ? 1 : 0,
                                                        transform: openAccordion === 3 ? 'scale(1)' : 'scale(0.7)',
                                                        transition: openAccordion === 3 ? `all 0.4s cubic-bezier(0.175,0.885,0.32,1.275) ${i * 0.05}s` : 'none'
                                                    }}
                                                >
                                                    {ingredient}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <span className="font-fira text-[0.65rem] text-[rgba(232,230,240,0.4)] tracking-wider">ADHESIVE</span>
                                        <div className="font-sora text-[0.82rem] text-[#E8E6F0] mt-1 flex items-center gap-1.5"><ShieldCheck size={14} className="text-[#7B61FF]" /> Medical Grade</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Trust Icons Strip */}
                    <div className="mt-[1.4rem] pt-[1.2rem] border-t border-[rgba(232,230,240,0.07)] flex justify-around items-center">
                        {/* Swift Delivery */}
                        <div
                            ref={el => { if (el && !trustIconsRef.current.includes(el)) trustIconsRef.current.push(el); }}
                            className="flex flex-col items-center gap-[0.5rem] group"
                            onMouseEnter={(e) => {
                                const truck = e.currentTarget.querySelector('.truck-svg-group');
                                const lines = e.currentTarget.querySelector('.truck-speed-lines');
                                gsap.fromTo(truck, { x: 0 }, { x: 3, yoyo: true, repeat: 1, duration: 0.3, ease: "power1.inOut" });
                                gsap.to(lines, { opacity: 1, yoyo: true, repeat: 1, duration: 0.3 });
                            }}
                            onMouseLeave={(e) => {
                                gsap.to(e.currentTarget.querySelector('.truck-speed-lines'), { opacity: 0.4, duration: 0.3 });
                            }}
                        >
                            <svg width="40" height="32" viewBox="0 0 40 32" fill="none" className="transform origin-center sm:scale-100 scale-[0.85]">
                                <g className="truck-svg-group">
                                    <rect x="22" y="8" width="14" height="16" rx="2" stroke="rgba(232,230,240,0.7)" strokeWidth="1.5" fill="none" />
                                    <rect x="24" y="10" width="7" height="6" rx="1" stroke="rgba(232,230,240,0.4)" strokeWidth="1" fill="none" />
                                    <rect x="4" y="6" width="20" height="18" rx="2" stroke="rgba(232,230,240,0.7)" strokeWidth="1.5" fill="none" />
                                    <circle cx="10" cy="26" r="3.5" stroke="rgba(232,230,240,0.7)" strokeWidth="1.5" fill="none" />
                                    <circle cx="30" cy="26" r="3.5" stroke="rgba(232,230,240,0.7)" strokeWidth="1.5" fill="none" />
                                </g>
                                <g className="truck-speed-lines" opacity="0.4">
                                    <line x1="0" y1="12" x2="5" y2="12" stroke="#7B61FF" strokeWidth="1.5" strokeLinecap="round" />
                                    <line x1="0" y1="16" x2="4" y2="16" stroke="#7B61FF" strokeWidth="1.2" strokeLinecap="round" />
                                    <line x1="0" y1="20" x2="3" y2="20" stroke="#7B61FF" strokeWidth="1" strokeLinecap="round" />
                                </g>
                            </svg>
                            <span className="font-sora font-semibold text-[0.65rem] sm:text-[0.72rem] text-[rgba(232,230,240,0.65)] tracking-[0.04em] mt-[-2px]">Swift Delivery</span>
                        </div>

                        {/* COD Available */}
                        <div
                            ref={el => { if (el && !trustIconsRef.current.includes(el)) trustIconsRef.current.push(el); }}
                            className="flex flex-col items-center gap-[0.5rem] group"
                            onMouseEnter={(e) => {
                                const rupeeText = e.currentTarget.querySelector('.rupee-text');
                                gsap.fromTo(rupeeText, { scale: 1 }, { scale: 1.2, yoyo: true, repeat: 1, duration: 0.15, transformOrigin: 'center', ease: "back.out(2)" });
                            }}
                        >
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="transform origin-center sm:scale-100 scale-[0.85]">
                                <path d="M8 4 L30 4 L30 28 L8 28 L4 20 Z" stroke="rgba(232,230,240,0.7)" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
                                <circle cx="18" cy="8" r="2" stroke="rgba(232,230,240,0.7)" strokeWidth="1.3" fill="none" />
                                <text x="18" y="21" textAnchor="middle" fontFamily="Sora, sans-serif" fontSize="10" fontWeight="600" fill="#7B61FF" className="rupee-text" style={{ transformOrigin: "18px 18px", textShadow: "0 0 8px rgba(123,97,255,0.4)" }}>₹</text>
                            </svg>
                            <span className="font-sora font-semibold text-[0.65rem] sm:text-[0.72rem] text-[rgba(232,230,240,0.65)] tracking-[0.04em] mt-[-2px]">COD Available</span>
                        </div>

                        {/* Quick Support */}
                        <div
                            ref={el => { if (el && !trustIconsRef.current.includes(el)) trustIconsRef.current.push(el); }}
                            className="flex flex-col items-center gap-[0.5rem] group"
                            onMouseEnter={(e) => {
                                const dots = e.currentTarget.querySelectorAll('.support-dot');
                                gsap.fromTo(dots, { scale: 1 }, { scale: 1.5, yoyo: true, repeat: 1, duration: 0.2, stagger: 0.15, transformOrigin: 'center', ease: "power2.inOut" });
                            }}
                        >
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="transform origin-center sm:scale-100 scale-[0.85]">
                                <path d="M4 6 Q4 4 6 4 L30 4 Q32 4 32 6 L32 24 Q32 26 30 26 L14 26 L8 32 L8 26 L6 26 Q4 26 4 24 Z" stroke="rgba(232,230,240,0.7)" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
                                <circle cx="12" cy="15" r="1.8" fill="rgba(232,230,240,0.7)" className="support-dot" style={{ transformOrigin: "12px 15px" }} />
                                <circle cx="18" cy="15" r="1.8" fill="rgba(232,230,240,0.7)" className="support-dot" style={{ transformOrigin: "18px 15px" }} />
                                <circle cx="24" cy="15" r="1.8" fill="rgba(232,230,240,0.7)" className="support-dot" style={{ transformOrigin: "24px 15px" }} />
                            </svg>
                            <span className="font-sora font-semibold text-[0.65rem] sm:text-[0.72rem] text-[rgba(232,230,240,0.65)] tracking-[0.04em] mt-[-2px]">Quick Support</span>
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
