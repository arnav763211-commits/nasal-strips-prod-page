import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Shield, Zap, Truck } from 'lucide-react';

const products = [
    {
        id: 1,
        name: "Premium Adhesive Nose Strips",
        price: "₹499",
        oldPrice: "₹899",
        image: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=800&q=80",
        link: "/products/premium-nose-strips"
    },
    {
        id: 2,
        name: "Premium Mouth Tape",
        price: "₹499",
        oldPrice: "₹899",
        image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80",
        link: "/products/premium-mouth-tape"
    }
];

function ProductCard({ product }) {
    const cardRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;

        const xTo = gsap.quickSetter(card, "rotateY", "deg");
        const yTo = gsap.quickSetter(card, "rotateX", "deg");

        const handleMouseMove = (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const multiplier = 0.05;
            xTo(x * multiplier);
            yTo(-y * multiplier);
        };

        const handleMouseLeave = () => {
            gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: "power2.out" });
        };

        if (card) {
            card.addEventListener("mousemove", handleMouseMove);
            card.addEventListener("mouseleave", handleMouseLeave);
            card.parentElement.style.perspective = "800px";
        }

        return () => {
            if (card) {
                card.removeEventListener("mousemove", handleMouseMove);
                card.removeEventListener("mouseleave", handleMouseLeave);
            }
        };
    }, []);

    return (
        <div style={{ perspective: "800px" }} className="w-full">
            <div
                ref={cardRef}
                className="bg-[#18181B] rounded-[2rem] overflow-hidden hover:shadow-[0_0_40px_rgba(123,97,255,0.4)] transition-shadow duration-300 transform-style-preserve-3d will-change-transform flex flex-col h-full border border-white/5"
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[220px] object-cover rounded-t-[2rem]"
                />
                <div className="p-8 flex-1 flex flex-col text-left">
                    <h3 className="font-sora font-semibold text-2xl text-[#E8E6F0] mb-3">{product.name}</h3>

                    <div className="flex items-center gap-3 mb-8">
                        <span className="font-sora font-semibold text-[#7B61FF] text-xl">From {product.price}</span>
                        <span className="font-sora text-[#E8E6F0]/40 line-through text-sm">{product.oldPrice}</span>
                    </div>

                    <Link to={product.link} className="block w-full text-center bg-[#7B61FF] text-white font-sora font-semibold py-4 rounded-full plasma-glow magnetic-button mb-8 mt-auto">
                        Add to Cart
                    </Link>

                    <div className="flex justify-between items-center border-t border-white/10 pt-6">
                        <div className="flex flex-col items-center gap-2">
                            <Shield size={18} className="text-[#E8E6F0]/60" />
                            <span className="font-fira text-[0.7rem] text-[#E8E6F0]/50 uppercase">CE Certified</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Zap size={18} className="text-[#E8E6F0]/60" />
                            <span className="font-fira text-[0.7rem] text-[#E8E6F0]/50 uppercase">Instant Effect</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <Truck size={18} className="text-[#E8E6F0]/60" />
                            <span className="font-fira text-[0.7rem] text-[#E8E6F0]/50 uppercase">1–3 Day Delivery</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ProductShowcase() {
    const [data, setData] = useState(products);

    useEffect(() => {
        fetch('https://www.elevair.in/collections/all.json')
            .then(res => res.json())
            .then(json => {
                if (json.products && json.products.length >= 2) {
                    console.log("Fetched actual products");
                }
            })
            .catch(() => { });
    }, []);

    return (
        <section className="py-24 px-6 md:px-20 bg-[#0A0A14] w-full">
            <div className="max-w-[1200px] mx-auto text-center">
                <h2 className="font-sora font-semibold text-3xl md:text-5xl text-[#E8E6F0] mb-16">Pick your protocol.</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {data.map(p => (
                        <ProductCard key={p.id} product={p} />
                    ))}
                </div>
            </div>
        </section>
    );
}
