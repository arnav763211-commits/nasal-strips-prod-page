import { useState, useEffect } from 'react';

export default function StickyBuyBar({ buyBoxRef }) {
    const [isVisible, setIsVisible] = useState(false);
    const [addingToCart, setAddingToCart] = useState(false);
    const [cartAdded, setCartAdded] = useState(false);

    useEffect(() => {
        if (!buyBoxRef || !buyBoxRef.current) return;

        const observer = new IntersectionObserver(
            (entries) => {
                // Show sticky bar only when the main buy box is out of view
                const [entry] = entries;
                setIsVisible(!entry.isIntersecting);
            },
            { threshold: 0 }
        );

        const currentRef = buyBoxRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, [buyBoxRef]);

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

    return (
        <div
            className={`fixed bottom-0 left-0 right-0 z-[90] md:hidden bg-[rgba(10,10,20,0.95)] backdrop-blur-[20px] border-t border-[rgba(123,97,255,0.2)] p-4 flex justify-between items-center transition-transform duration-400 ease-[power3.out] ${isVisible ? 'translate-y-0' : 'translate-y-full'}`}
        >
            <div className="flex flex-col">
                <span className="font-sora font-semibold text-white text-sm">Premium Nose Strips</span>
                <span className="font-sora font-bold text-[#7B61FF] text-base">₹499</span>
            </div>

            <button
                onClick={handleAddToCart}
                className={`px-6 py-3 rounded-full font-sora font-bold text-sm transition-all duration-300 magnetic-button ${cartAdded ? 'bg-green-500 text-white' : 'bg-[#7B61FF] text-white hover:scale-[1.03]'}`}
            >
                {addingToCart ? "Adding..." : cartAdded ? "Added ✓" : "Add to Cart"}
            </button>
        </div>
    );
}
